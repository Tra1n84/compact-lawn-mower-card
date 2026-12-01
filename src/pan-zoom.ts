import { ReactiveController, ReactiveControllerHost, TemplateResult, html, nothing } from 'lit';
import { IMG_ZOOM_MAX, IMG_ZOOM_MIN, IMG_ZOOM_STEP_BUTTON, IMG_ZOOM_STEP_WHEEL } from './constants';

export interface PanZoomOptions {
  layer: () => HTMLElement | null | undefined;
  container: () => HTMLElement | null | undefined;
  storageKey: () => string | undefined;
}

const clampScale = (scale: number): number => Math.max(IMG_ZOOM_MIN, Math.min(IMG_ZOOM_MAX, scale));

const distance = (p1: PointerEvent, p2: PointerEvent): number =>
  Math.hypot(p1.clientX - p2.clientX, p1.clientY - p2.clientY);

export class PanZoomController implements ReactiveController {
  scale = 1;
  x = 0;
  y = 0;
  isDragging = false;
  isPinching = false;

  private _container?: HTMLElement;
  private _pointers = new Map<number, PointerEvent>();
  private _dragStart = { x: 0, y: 0, translateX: 0, translateY: 0 };
  private _pinchStart = { distance: 0, scale: 1, midX: 0, midY: 0, translateX: 0, translateY: 0 };

  constructor(
    host: ReactiveControllerHost,
    private readonly _options: PanZoomOptions
  ) {
    host.addController(this);
  }

  hostDisconnected(): void {
    this._pointers.clear();
    this.isDragging = false;
    this.isPinching = false;
  }

  get transformStyle(): string {
    return `transform: translate(${this.x}px, ${this.y}px) scale(${this.scale}); transform-origin: 0 0; --clm-zoom: ${this.scale};`;
  }

  // Applied to the DOM directly, so dragging and pinching do not re-render the whole card
  apply(): void {
    const layer = this._options.layer();
    if (!layer) return;
    layer.style.transform = `translate(${this.x}px, ${this.y}px) scale(${this.scale})`;
    layer.style.setProperty('--clm-zoom', String(this.scale));
  }

  set(scale: number, x: number, y: number): void {
    this.scale = clampScale(scale);
    this.x = x;
    this.y = y;
  }

  reset(): void {
    this.set(1, 0, 0);
    this.apply();
    this.save();
  }

  save(): void {
    const key = this._options.storageKey();
    if (!key) return;
    try {
      localStorage.setItem(key, JSON.stringify({ scale: this.scale, x: this.x, y: this.y }));
    } catch {}
  }

  restore(): void {
    this.set(1, 0, 0);
    const key = this._options.storageKey();
    if (!key) return;
    try {
      const stored = localStorage.getItem(key);
      if (stored) {
        const { scale, x, y } = JSON.parse(stored);
        if (typeof scale === 'number') this.scale = clampScale(scale);
        if (typeof x === 'number') this.x = x;
        if (typeof y === 'number') this.y = y;
      }
    } catch {}
  }

  zoomStep(direction: 'in' | 'out'): void {
    const container = this._options.container();
    if (!container) return;
    this._container = container;
    this._zoomAt(
      direction === 'in' ? 1 + IMG_ZOOM_STEP_BUTTON : 1 - IMG_ZOOM_STEP_BUTTON,
      container.clientWidth / 2,
      container.clientHeight / 2
    );
    this.apply();
    this.save();
  }

  onWheel = (e: WheelEvent): void => {
    if (!e.ctrlKey) return;
    e.preventDefault();
    e.stopPropagation();
    this._container = e.currentTarget as HTMLElement;
    const rect = this._container.getBoundingClientRect();
    this._zoomAt(1 + (e.deltaY < 0 ? 1 : -1) * IMG_ZOOM_STEP_WHEEL, e.clientX - rect.left, e.clientY - rect.top);
    this.apply();
    this.save();
  };

  onPointerDown = (e: PointerEvent): void => {
    const container = e.currentTarget as HTMLElement;
    this._container = container;
    container.setPointerCapture(e.pointerId);
    this._pointers.set(e.pointerId, e);

    if (this._pointers.size === 1) {
      this.isDragging = true;
      this.isPinching = false;
      this._dragStart = { x: e.clientX, y: e.clientY, translateX: this.x, translateY: this.y };
    } else if (this._pointers.size === 2) {
      this.isDragging = false;
      this.isPinching = true;
      const [p1, p2] = [...this._pointers.values()];
      const rect = container.getBoundingClientRect();
      this._pinchStart = {
        distance: distance(p1, p2),
        scale: this.scale,
        midX: (p1.clientX + p2.clientX) / 2 - rect.left,
        midY: (p1.clientY + p2.clientY) / 2 - rect.top,
        translateX: this.x,
        translateY: this.y,
      };
    }
  };

  onPointerMove = (e: PointerEvent): void => {
    if (!this._pointers.has(e.pointerId)) return;
    this._pointers.set(e.pointerId, e);

    if (this.isPinching && this._pointers.size === 2) {
      const [p1, p2] = [...this._pointers.values()];
      const start = this._pinchStart;
      const scale = clampScale(start.scale * (distance(p1, p2) / start.distance));
      const delta = scale / start.scale;
      this.x = start.midX - delta * (start.midX - start.translateX);
      this.y = start.midY - delta * (start.midY - start.translateY);
      this.scale = scale;
      this._constrainPan();
      this.apply();
      return;
    }

    if (this.isDragging) {
      this.x = this._dragStart.translateX + e.clientX - this._dragStart.x;
      this.y = this._dragStart.translateY + e.clientY - this._dragStart.y;
      this._constrainPan();
      this.apply();
    }
  };

  onPointerUp = (e: PointerEvent): void => {
    this._pointers.delete(e.pointerId);
    if (this._pointers.size === 0) {
      this.isDragging = false;
      this.isPinching = false;
      this.save();
    } else if (this._pointers.size === 1) {
      this.isPinching = false;
    }
  };

  get activePointers(): number {
    return this._pointers.size;
  }

  private _zoomAt(factor: number, originX: number, originY: number): void {
    const scale = clampScale(this.scale * factor);
    const actual = scale / this.scale;
    this.x = originX - actual * (originX - this.x);
    this.y = originY - actual * (originY - this.y);
    this.scale = scale;
    this._constrainPan();
  }

  private _constrainPan(): void {
    const container = this._container ?? this._options.container();
    if (!container) return;
    const w = container.clientWidth;
    const h = container.clientHeight;
    this.x = Math.max(-(w * this.scale - w * 0.2), Math.min(w * 0.8, this.x));
    this.y = Math.max(-(h * this.scale - h * 0.2), Math.min(h * 0.8, this.y));
  }
}

const stopPropagation = (e: Event): void => e.stopPropagation();

export const renderZoomControls = (
  view: PanZoomController,
  onReset: (e: Event) => void,
  extra: TemplateResult | typeof nothing = nothing
): TemplateResult => {
  const zoom = (direction: 'in' | 'out') => (e: Event) => {
    e.stopPropagation();
    view.zoomStep(direction);
  };
  return html`<div class="map-controls-wrapper">
    <div class="map-controls">
      <button
        class="map-control-button"
        @pointerdown=${stopPropagation}
        @dblclick=${stopPropagation}
        @click=${zoom('in')}
      >
        <ha-icon icon="mdi:plus"></ha-icon>
      </button>
      <button
        class="map-control-button"
        @pointerdown=${stopPropagation}
        @dblclick=${stopPropagation}
        @click=${zoom('out')}
      >
        <ha-icon icon="mdi:minus"></ha-icon>
      </button>
      <button class="map-control-button" @pointerdown=${stopPropagation} @dblclick=${stopPropagation} @click=${onReset}>
        <ha-icon icon="mdi:fit-to-screen-outline"></ha-icon>
      </button>
      ${extra}
    </div>
  </div>`;
};
