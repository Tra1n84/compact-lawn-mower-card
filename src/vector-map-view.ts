import { LitElement, html, nothing, PropertyValues } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { HomeAssistant, fireEvent } from 'custom-card-helpers';
import type { HassEntity } from 'home-assistant-js-websocket';
import {
  JOB_STATES,
  REPORT_REQUEST_MIN_GAP,
  REPORT_STREAM_KEEPALIVE,
  VECTOR_MAP_BASE_TTL,
  VECTOR_MAP_HEADING_MIN_DISTANCE,
  VECTOR_MAP_INSETS,
  VECTOR_MAP_REPORT_MAX_AGE,
  VECTOR_MAP_SMOOTH_MAX_DISTANCE,
  VECTOR_MAP_STUCK_MINUTES,
  VECTOR_MAP_TRAIL_INTERVAL,
  VECTOR_MAP_TRAIL_MIN_INTERVAL,
  ZONE_START_FOLLOW_UP,
} from './constants';
import { localize } from './localize';
import { LonLat, MowTrail, distanceMeters, findJobStart, getTrail, offsetMeters, setTrail } from './mow-trail';
import { PanZoomController, renderZoomControls } from './pan-zoom';
import type { CompactLawnMowerCardConfig } from './types';
import {
  GeoJsonCollection,
  MAMMOTION_DOMAIN,
  VectorMapLayers,
  VectorMapModel,
  VectorMapRenderOptions,
  displayZoneName,
  fetchGeoJson,
  findSiblingSensor,
  findSiblingTracker,
  getCachedBase,
  isMammotionEntity,
  setCachedBase,
  siblingEntities,
} from './vector-map';

type MowerAlert = { level: 'error' | 'warning'; text: string };
type MowerView = Pick<
  VectorMapRenderOptions,
  | 'mower'
  | 'mowerActive'
  | 'mowerDocked'
  | 'mowerJump'
  | 'mowerHeading'
  | 'mowerAlert'
  | 'activeZone'
  | 'activeProgress'
>;

// 0/0 is the integration's "no fix"
const trackerPosition = (tracker: HassEntity | undefined): LonLat | null => {
  const lat = Number(tracker?.attributes?.latitude);
  const lon = Number(tracker?.attributes?.longitude);
  return Number.isFinite(lat) && Number.isFinite(lon) && (lat !== 0 || lon !== 0) ? { lat, lon } : null;
};

const parsePercentage = (value: string | undefined): number | null => {
  const n = parseFloat(String(value ?? '').replace(',', '.'));
  return Number.isFinite(n) ? Math.round(Math.max(0, Math.min(100, n))) : null;
};

// Shared by all cards showing the same mower, so they renew the stream only once
const reportStreamStartedAt = new Map<string, number>();

@customElement('clm-vector-map')
export class VectorMapView extends LitElement {
  @property({ attribute: false }) hass!: HomeAssistant;
  @property({ attribute: false }) config!: CompactLawnMowerCardConfig;
  @property({ type: Boolean }) charging = false;

  @state() private _layers: VectorMapLayers = { base: null, trail: null };
  @state() private _status: 'loading' | 'ready' | 'empty' | 'error' = 'loading';
  @state() private _size = { width: 0, height: 0 };
  @state() private _follow = false;
  @state() private _zoneDialog?: { name: string; hash: number | null; area: number };

  private _view = new PanZoomController(this, {
    layer: () => this.querySelector<HTMLElement>('.map-image-transform-layer'),
    container: () => this.querySelector<HTMLElement>('.map-container'),
    storageKey: () =>
      this.config?.entity && this.config.map_keep_view !== false ? `clm_vec_${this.config.entity}` : undefined,
  });

  private _entityId?: string;
  private _model?: VectorMapModel;
  private _mowerView?: MowerView;
  private _trailTimer?: number;
  private _followUpTimers: number[] = [];
  private _baseBusy = false;
  private _trailBusy = false;
  private _trailRefreshedAt = 0;
  private _drawnMower?: LonLat & { docked: boolean };
  private _mowerHeading: number | null = null;
  private _headingFrom?: LonLat;
  private _displayHeading?: number;
  private _lastMovedAt = Date.now();
  private _lastReportAt = 0;
  private _lastReportPos?: LonLat;
  private _tapStart?: { x: number; y: number; t: number };
  private _resizeObserver?: ResizeObserver;
  private _observed?: Element;

  // Rendered into the card's shadow root, so the card styles and their container queries apply
  protected createRenderRoot() {
    return this;
  }

  connectedCallback(): void {
    super.connectedCallback();
    if (this.hass && this.config?.entity) this._start();
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this._stop();
    this._resizeObserver?.disconnect();
    this._observed = undefined;
  }

  protected willUpdate(changed: PropertyValues<this>): void {
    if (!this.hass || !this.config?.entity) return;

    if (this._entityId !== this.config.entity) {
      this._start();
    } else if (changed.has('hass')) {
      if (this._status === 'loading' && !this._layers.base) this._fetchBase();
      this._onHassUpdate(changed.get('hass') as HomeAssistant | undefined);
    }

    if (changed.has('hass') || changed.has('config') || changed.has('charging')) {
      this._mowerView = this._computeMowerView();
    }
    if (this._status === 'ready') {
      this._model = this._getModel();
      this._followMower();
    }
  }

  updated(): void {
    this._observeContainer();
  }

  private _start(): void {
    this._stop();
    const entityId = this.config.entity;
    this._entityId = entityId;
    this._model = undefined;
    this._drawnMower = undefined;
    this._headingFrom = undefined;
    this._mowerHeading = null;
    this._displayHeading = undefined;
    this._view.restore();

    const cached = getCachedBase(entityId);
    const trail = getTrail(entityId);
    if (cached?.base) {
      this._layers = { base: cached.base, trail: trail ? this._trailLayer(trail) : null };
      this._status = cached.base.features.length ? 'ready' : 'empty';
    } else {
      this._layers = { base: null, trail: null };
      this._status = 'loading';
    }

    if (!cached?.base || Date.now() - cached.at > VECTOR_MAP_BASE_TTL) {
      this._fetchBase();
    }
    // A trail kept from an earlier visit may belong to a finished job, so its start is checked again
    this._refreshMowTrail(true);
    this._trailTimer = window.setInterval(() => this._refreshMowTrail(), VECTOR_MAP_TRAIL_INTERVAL);
  }

  private _stop(): void {
    if (this._trailTimer) {
      clearInterval(this._trailTimer);
      this._trailTimer = undefined;
    }
    this._clearFollowUps();
    this._entityId = undefined;
  }

  private get _behavior(): string {
    const state = this.hass.states[this.config.entity]?.state ?? '';
    return this._resolveState(state);
  }

  private _resolveState(state: string): string {
    return this.config.state_map?.[state] ?? state;
  }

  private get _isDocked(): boolean {
    return this.charging || this._behavior === 'docked';
  }

  // A job is running or interrupted: not docked, not idle after a finished job, not charging
  private get _isWorking(): boolean {
    return !this.charging && JOB_STATES.has(this._behavior);
  }

  private _trackerEntity(): string | undefined {
    return this.config.map_entity || findSiblingTracker(this.hass, this.config.entity);
  }

  // The configured entity, otherwise the Mammotion sensor of the mower's device with that translation key
  private _mowerSensor(key: 'work_area' | 'error_1_message' | 'progress'): string | undefined {
    const configured = {
      work_area: this.config.work_zone_entity,
      error_1_message: this.config.error_entity,
      progress: this.config.progress_entity,
    }[key];
    const entityId =
      configured ||
      (isMammotionEntity(this.hass, this.config.entity)
        ? findSiblingSensor(this.hass, this.config.entity, key)
        : undefined);
    const value = entityId ? this.hass.states[entityId]?.state : undefined;
    return value === undefined || value === 'unknown' || value === 'unavailable' ? undefined : value;
  }

  private _onHassUpdate(oldHass: HomeAssistant | undefined): void {
    this._trackMovement();
    const trackerId = this._trackerEntity();
    const tracker = trackerId ? this.hass.states[trackerId] : undefined;
    if (oldHass && oldHass.states[this.config.entity]?.state !== this.hass.states[this.config.entity]?.state) {
      this._refreshMowTrail();
    } else if (tracker && trackerId && oldHass?.states[trackerId] !== tracker) {
      // The history is only read to fill in what was missed between two updates
      this._pushLivePosition(tracker);
      if (Date.now() - this._trailRefreshedAt > VECTOR_MAP_TRAIL_MIN_INTERVAL) this._refreshMowTrail();
    }
  }

  private _computeMowerView(): MowerView {
    const trackerId = this._trackerEntity();
    const tracker = trackerId ? this.hass.states[trackerId] : undefined;
    const mower = trackerPosition(tracker);
    const docked = this._isDocked;
    this._updateMowerHeading(mower, docked);
    // Mammotion reports the heading clockwise from north (east = 90); without it the direction of travel is used
    const direction = Number(tracker?.attributes?.direction);
    const heading = Number.isFinite(direction) ? direction : this._mowerHeading;
    const progress = parsePercentage(this._mowerSensor('progress'));

    return {
      mower,
      mowerActive: this._behavior === 'mowing',
      mowerDocked: docked,
      mowerJump: this._isMowerJump(mower, docked),
      mowerHeading: heading === null ? null : this._continuousHeading(heading),
      mowerAlert: this._mowerAlert(),
      activeZone: this._workZone() ?? null,
      activeProgress: this._isWorking ? progress : null,
    };
  }

  private async _fetchBase(): Promise<void> {
    const entityId = this.config.entity;
    if (this._baseBusy) return;

    this._baseBusy = true;
    try {
      const base = await this._requestReport(entityId);
      if (entityId !== this._entityId) return;
      this._layers = { ...this._layers, base };
      this._status = base?.features.length ? 'ready' : 'empty';
    } catch (err) {
      console.warn('Compact Lawn Mower Card: Failed to load Mammotion map.', err);
      if (!this._layers.base) {
        this._status = 'error';
      }
    } finally {
      this._baseBusy = false;
    }
  }

  /**
   * The integration reports status and position every few seconds only while its report stream is
   * running, and `get_geojson` is the service that starts it (for five minutes). It answers with the
   * zones, which are cached for the map view.
   */
  private async _requestReport(entityId: string): Promise<GeoJsonCollection | null> {
    reportStreamStartedAt.set(entityId, Date.now());
    const base = await fetchGeoJson(this.hass, 'get_geojson', entityId);
    setCachedBase(entityId, base);
    return base;
  }

  private _keepReportStream(entityId: string, renewAfter = REPORT_STREAM_KEEPALIVE): void {
    if (Date.now() - (reportStreamStartedAt.get(entityId) ?? 0) < renewAfter) return;
    this._requestReport(entityId).catch(() => undefined);
  }

  /**
   * Away from mowing the integration answers get_geojson with a single report instead of a stream,
   * so after a zone start the map asks again until the mower has switched and its stream runs.
   */
  private _followUpZoneStart(): void {
    const entityId = this.config.entity;
    this._clearFollowUps();
    this._followUpTimers = ZONE_START_FOLLOW_UP.map(delay =>
      window.setTimeout(() => this._keepReportStream(entityId, REPORT_REQUEST_MIN_GAP), delay)
    );
  }

  private _clearFollowUps(): void {
    this._followUpTimers.forEach(timer => clearTimeout(timer));
    this._followUpTimers = [];
  }

  private _trailLayer(trail: MowTrail): VectorMapLayers['trail'] {
    return { lines: trail.lines(), head: trail.head };
  }

  private _pushLivePosition(tracker: HassEntity): void {
    const trail = getTrail(this.config.entity);
    const pos = trackerPosition(tracker);
    if (!trail || !pos || !this._isWorking) return;
    if (trail.pushLive(pos.lon, pos.lat, tracker.last_updated)) {
      this._layers = { ...this._layers, trail: this._trailLayer(trail) };
    }
  }

  // Positions from the recorder history since the job started, the mower's own recent line on top
  private async _refreshMowTrail(verifyStart = false): Promise<void> {
    const entityId = this.config.entity;
    if (this._trailBusy || this.config.map_show_path === false) return;

    if (!this._isWorking) {
      setTrail(entityId, undefined);
      if (this._layers.trail) this._layers = { ...this._layers, trail: null };
      return;
    }

    this._trailBusy = true;
    this._trailRefreshedAt = Date.now();
    try {
      let trail = getTrail(entityId);
      if (!trail || verifyStart) {
        const start = await findJobStart(this.hass, entityId, state => JOB_STATES.has(this._resolveState(state)));
        if (!trail || Math.abs(trail.jobStart - start) > 1000) {
          trail = new MowTrail(start);
          setTrail(entityId, trail);
        }
      }

      // The open map keeps the stream running during a job, otherwise the lanes have gaps
      this._keepReportStream(entityId);
      const trackerId = this._trackerEntity();
      const [head, extended] = await Promise.all([
        fetchGeoJson(this.hass, 'get_mow_progress_geojson', entityId).catch(() => null),
        trackerId ? trail.extend(this.hass, trackerId).catch(() => false) : false,
      ]);
      const line = head?.features.find(f => f.properties?.type_name === 'dynamics_line');
      const headChanged = trail.setHead(line?.geometry?.type === 'LineString' ? line.geometry.coordinates : []);

      if (entityId !== this._entityId || !this._isWorking) return;
      if (extended || headChanged || !this._layers.trail) {
        this._layers = { ...this._layers, trail: this._trailLayer(trail) };
      }
    } finally {
      this._trailBusy = false;
    }
  }

  // Large position changes are drawn at once, only small steps are animated
  private _isMowerJump(pos: LonLat | null, docked: boolean): boolean {
    const prev = this._drawnMower;
    this._drawnMower = pos ? { ...pos, docked } : undefined;
    if (!prev || !pos || prev.docked !== docked) return true;
    return !docked && distanceMeters(prev, pos) > VECTOR_MAP_SMOOTH_MAX_DISTANCE;
  }

  private _trackMovement(): void {
    const trackerId = this._trackerEntity();
    const tracker = trackerId ? this.hass.states[trackerId] : undefined;
    const pos = trackerPosition(tracker);
    const reportAt = tracker ? Date.parse(tracker.last_updated) : NaN;
    if (!pos || !Number.isFinite(reportAt) || reportAt === this._lastReportAt) return;
    this._lastReportAt = reportAt;
    const prev = this._lastReportPos;
    const moved = !prev || distanceMeters(prev, pos) >= VECTOR_MAP_HEADING_MIN_DISTANCE;
    if (moved || this._behavior !== 'mowing') {
      this._lastMovedAt = reportAt;
      this._lastReportPos = pos;
    }
  }

  private _updateMowerHeading(pos: LonLat | null, docked: boolean): void {
    if (!pos || docked) {
      this._mowerHeading = null;
      this._headingFrom = pos ?? undefined;
      return;
    }
    const from = this._headingFrom;
    if (!from) {
      this._headingFrom = pos;
      return;
    }
    const [dx, dy] = offsetMeters(from, pos);
    if (Math.hypot(dx, dy) < VECTOR_MAP_HEADING_MIN_DISTANCE) return;
    this._mowerHeading = (Math.atan2(dx, dy) * 180) / Math.PI;
    this._headingFrom = pos;
  }

  // Keeps the rotation continuous (350° → 10° turns by 20°, not back by 340°) so the transition looks right
  private _continuousHeading(heading: number): number {
    const prev = this._displayHeading;
    if (prev === undefined) {
      this._displayHeading = heading;
      return heading;
    }
    let delta = ((((heading - prev) % 360) + 540) % 360) - 180;
    if (Math.abs(delta) < 0.01) delta = 0;
    this._displayHeading = prev + delta;
    return this._displayHeading;
  }

  private _mowerAlert(): MowerAlert | null {
    if (this._behavior === 'error') {
      const message = this._mowerSensor('error_1_message');
      return { level: 'error', text: message || localize('status.error', { hass: this.hass }) };
    }
    // Standing still is only known while positions keep coming in (the report stream is running)
    if (this._behavior === 'mowing' && Date.now() - this._lastReportAt < VECTOR_MAP_REPORT_MAX_AGE) {
      const minutes = Math.floor((Date.now() - this._lastMovedAt) / 60000);
      if (minutes >= VECTOR_MAP_STUCK_MINUTES) {
        return {
          level: 'warning',
          text: localize('map.not_moving', { hass: this.hass }).replace('{n}', String(minutes)),
        };
      }
    }
    return null;
  }

  private _workZone(): string | undefined {
    if (!this._isWorking) return undefined;
    const current = this._mowerSensor('work_area')?.trim();
    // The sensor also reports "path", "unknown" and "Not working" (its state when the hash is 0)
    return current && !['path', 'unknown', 'not working'].includes(current.toLowerCase()) ? current : undefined;
  }

  // When the integration does not say which zone is being mown, every zone counts as busy
  private _isZoneInWork(name: string): boolean {
    if (!this._isWorking) return false;
    const current = this._workZone();
    return !current || current.toLowerCase() === name.trim().toLowerCase();
  }

  private _getModel(): VectorMapModel {
    const rotation = Number(this.config.map_rotation) || 0;
    const model = this._model;
    if (
      model &&
      model.rotation === rotation &&
      model.layers.base === this._layers.base &&
      model.layers.trail === this._layers.trail
    ) {
      return model;
    }
    return new VectorMapModel(this._layers, rotation);
  }

  // Keeps the mower in the middle of the free map area while "follow" is on
  private _followMower(): void {
    const view = this._view;
    const { width, height } = this._size;
    if (!this._follow || !this._model || view.isDragging || view.isPinching || !width || !height) return;
    const point = this._model.mowerPoint(this._mowerView?.mower, !!this._mowerView?.mowerDocked);
    if (!point) return;
    const [x, y] = this._model.toScreen(point, width, height, VECTOR_MAP_INSETS);
    const centerY = (VECTOR_MAP_INSETS.top + height - VECTOR_MAP_INSETS.bottom) / 2;
    view.set(view.scale, width / 2 - view.scale * x, centerY - view.scale * y);
  }

  // The map is fitted to the size of its own container, which can differ from the display area
  private _observeContainer(): void {
    const el = this.querySelector('.map-container.vector');
    if (el === this._observed) return;
    this._resizeObserver?.disconnect();
    this._observed = el ?? undefined;
    if (!el) return;
    this._resizeObserver ??= new ResizeObserver(entries => {
      const rect = entries[entries.length - 1].contentRect;
      const width = Math.round(rect.width);
      const height = Math.round(rect.height);
      if (width > 0 && height > 0 && (width !== this._size.width || height !== this._size.height)) {
        this._size = { width, height };
      }
    });
    this._resizeObserver.observe(el);
  }

  private _onPointerDown = (e: PointerEvent): void => {
    this._follow = false;
    this._tapStart = this._view.activePointers === 0 ? { x: e.clientX, y: e.clientY, t: Date.now() } : undefined;
    this._view.onPointerDown(e);
  };

  private _onPointerUp = (e: PointerEvent): void => {
    const tap = this._tapStart;
    this._tapStart = undefined;
    if (
      tap &&
      e.type === 'pointerup' &&
      Math.hypot(e.clientX - tap.x, e.clientY - tap.y) < 6 &&
      Date.now() - tap.t < 500
    ) {
      this._onZoneTap(e);
    }
    this._view.onPointerUp(e);
  };

  private _onReset = (e: Event): void => {
    e.stopPropagation();
    this._follow = false;
    this._view.reset();
  };

  private _toggleFollow = (e: Event): void => {
    e.stopPropagation();
    this._follow = !this._follow;
    if (this._follow && this._view.scale < 2) {
      this._view.scale = 2.5;
    }
  };

  // A tap on a zone offers to mow just that zone, unless the mower is working on it right now
  private _onZoneTap(e: PointerEvent): void {
    const model = this._model;
    const container = this.querySelector('.map-container.vector');
    if (!model || !container) return;
    const rect = container.getBoundingClientRect();
    const px: [number, number] = [
      (e.clientX - rect.left - this._view.x) / this._view.scale,
      (e.clientY - rect.top - this._view.y) / this._view.scale,
    ];
    const { width, height } = this._size;
    const zone = model.zoneAt(model.fromScreen(px, width, height, VECTOR_MAP_INSETS));
    this._zoneDialog =
      zone && !this._isZoneInWork(zone.name) ? { name: zone.name, hash: zone.hash, area: zone.area } : undefined;
  }

  /**
   * The integration starts a job for selected zones via their area switches. They carry the zone's
   * hash as an attribute; when that does not match (hashes above 2^53 lose precision on the way to
   * the browser) the switch named after the zone is taken.
   */
  private _zoneSwitch(zone: { name: string; hash: number | null }): string | undefined {
    // Only switches that surely belong to this mower, a wrong match would start another mower
    const configured = this.config.zone_switches?.filter(Boolean) ?? [];
    const ids = configured.length
      ? configured
      : siblingEntities(this.hass, this.config.entity, 'switch').map(([id]) => id);
    const candidates = ids
      .map(id => ({ id, state: this.hass.states[id] }))
      .filter(c => c.state && c.state.attributes?.hash !== undefined);
    const byHash = candidates.find(c => zone.hash !== null && Number(c.state.attributes.hash) === zone.hash);
    if (byHash) return byHash.id;
    const name = zone.name.trim().toLowerCase();
    const byName = candidates.find(c => {
      const friendly = String(c.state.attributes.friendly_name ?? '')
        .trim()
        .toLowerCase();
      return !!name && (friendly === name || friendly.endsWith(` ${name}`));
    });
    if (byName) return byName.id;
    // One zone on the map and one configured switch: no ambiguity
    return configured.length === 1 && this._model?.zones.length === 1 ? configured[0] : undefined;
  }

  // Errors from the integration show up as HA's own toast, so the dialog closes at once
  private _startZone = (e: Event): void => {
    e.stopPropagation();
    const dialog = this._zoneDialog;
    this._zoneDialog = undefined;
    if (!dialog) return;
    const area = this._zoneSwitch(dialog);
    if (!area) {
      fireEvent(this, 'hass-notification' as any, { message: localize('map.zone_not_found', { hass: this.hass }) });
      return;
    }
    this.hass
      .callService(MAMMOTION_DOMAIN, 'start_mow', { areas: [area] }, { entity_id: this.config.entity })
      .catch(() => undefined);
    this._followUpZoneStart();
  };

  private _renderZoneDialog() {
    const dialog = this._zoneDialog;
    if (!dialog || this._isZoneInWork(dialog.name)) return nothing;
    const stop = (e: Event) => e.stopPropagation();
    return html`
      <div class="vm-zone-dialog" @pointerdown=${stop} @pointerup=${stop} @dblclick=${stop}>
        <span class="vm-zone-name"
          >${displayZoneName(dialog.name, localize('map.area', { hass: this.hass }))}${dialog.area > 0 ? ` · ${Math.round(dialog.area)} m²` : ''}</span
        >
        <button class="vm-zone-start" @click=${this._startZone}>
          ${localize('map.mow_zone', { hass: this.hass })}
        </button>
        <button
          class="vm-zone-cancel"
          @click=${(e: Event) => {
            e.stopPropagation();
            this._zoneDialog = undefined;
          }}
        >
          ${localize('map.cancel', { hass: this.hass })}
        </button>
      </div>
    `;
  }

  private _renderError(icon: string, message: string) {
    return html`
      <div class="map-container">
        <div class="map-error">
          <ha-icon icon=${icon}></ha-icon>
          <span>${message}</span>
        </div>
      </div>
    `;
  }

  render() {
    if (!this.hass || !this.config?.entity) return nothing;

    if (this._status === 'error') {
      return this._renderError('mdi:map-marker-alert-outline', localize('map.vector_load_error', { hass: this.hass }));
    }
    if (this._status === 'empty') {
      return this._renderError('mdi:map-outline', localize('map.vector_empty', { hass: this.hass }));
    }

    const model = this._status === 'ready' ? this._model : undefined;

    return html`
      <div
        class="map-container pannable vector ${model ? '' : 'is-loading'}"
        style="touch-action: none;"
        @wheel=${this._view.onWheel}
        @pointerdown=${this._onPointerDown}
        @pointermove=${this._view.onPointerMove}
        @pointerup=${this._onPointerUp}
        @pointercancel=${this._onPointerUp}
        @dblclick=${this._onReset}
      >
        ${model ? nothing : html`<div class="loading-indicator"><div class="loader"></div></div>`}
        ${
          model
            ? html`<div class="map-image-transform-layer" style=${this._view.transformStyle}>
                  ${model.render({
                    ...this._size,
                    ...this._mowerView,
                    mowerActive: !!this._mowerView?.mowerActive,
                    mowerDocked: !!this._mowerView?.mowerDocked,
                    showLabels: this.config.map_show_labels !== false,
                    showPath: this.config.map_show_path !== false,
                    showRtk: this.config.map_show_rtk !== false,
                    areaWord: localize('map.area', { hass: this.hass }),
                    pathWidth: Number(this.config.map_path_width) > 0 ? Number(this.config.map_path_width) : undefined,
                    insets: VECTOR_MAP_INSETS,
                  })}
                </div>
                ${renderZoomControls(
                  this._view,
                  this._onReset,
                  html`<button
                    class="map-control-button ${this._follow ? 'active' : ''}"
                    aria-label=${localize('map.follow', { hass: this.hass })}
                    @pointerdown=${(e: PointerEvent) => e.stopPropagation()}
                    @dblclick=${(e: MouseEvent) => e.stopPropagation()}
                    @click=${this._toggleFollow}
                  >
                    <ha-icon icon="mdi:crosshairs-gps"></ha-icon>
                  </button>`
                )}
                ${this._renderZoneDialog()}`
            : nothing
        }
      </div>
    `;
  }
}
