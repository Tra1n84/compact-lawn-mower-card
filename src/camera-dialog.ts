import { LitElement, html, nothing, TemplateResult } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { HomeAssistant, fireEvent } from 'custom-card-helpers';
import { localize } from './localize';
import { cameraDialogStyles } from './styles';
import { CAMERA_LOADING_DELAY } from './constants';

export const CAMERA_DIALOG_TAG = 'compact-lawn-mower-camera-dialog';

export interface CameraDialogParams {
  entityId: string;
  isReachable: () => boolean;
  onClose: () => void;
}

// HA preloads its more-info dialog, which brings ha-adaptive-dialog, right after the first render
const ADAPTIVE_DIALOG_TIMEOUT = 5000;

// Time for HA to load its camera more-info chunk, which defines ha-camera-player
const CAMERA_PLAYER_TIMEOUT = 3000;

interface CardHelpers {
  importMoreInfoControl?: (domain: string) => void;
}

// ha-camera-player (HA 2026.12+) only comes with the camera more-info, older versions fall back to ha-camera-stream
const loadCameraPlayer = async (): Promise<void> => {
  if (customElements.get('more-info-camera')) return;
  try {
    const helpers = (await window.loadCardHelpers?.()) as unknown as CardHelpers | undefined;
    helpers?.importMoreInfoControl?.('camera');
    await Promise.race([
      customElements.whenDefined('more-info-camera'),
      new Promise(resolve => setTimeout(resolve, CAMERA_PLAYER_TIMEOUT)),
    ]);
  } catch {}
};

export const showCameraDialog = async (element: HTMLElement, params: CameraDialogParams): Promise<boolean> => {
  const [defined] = await Promise.all([
    Promise.race([
      customElements.whenDefined('ha-adaptive-dialog').then(() => true),
      new Promise<boolean>(resolve => setTimeout(() => resolve(false), ADAPTIVE_DIALOG_TIMEOUT)),
    ]),
    loadCameraPlayer(),
  ]);
  if (!defined) {
    console.warn('Compact Lawn Mower Card: ha-adaptive-dialog is not available, cannot open the camera.');
    return false;
  }
  fireEvent(element, 'show-dialog', {
    dialogTag: CAMERA_DIALOG_TAG,
    dialogImport: () => Promise.resolve(),
    dialogParams: params,
  });
  return true;
};

@customElement(CAMERA_DIALOG_TAG)
export class CameraDialog extends LitElement {
  @property({ attribute: false }) hass?: HomeAssistant;
  @state() private _params?: CameraDialogParams;
  @state() private _open = false;
  @state() private _isLoading = true;

  static styles = cameraDialogStyles;

  private _loadingTimeout?: number;
  private _hasStreamStatus = false;

  public showDialog(params: CameraDialogParams): void {
    this._params = params;
    this._open = true;
    this._isLoading = true;
    this._hasStreamStatus = false;
    this._clearLoadingTimeout();
    // Fallback for HA versions whose ha-camera-stream does not report its status yet
    this._loadingTimeout = window.setTimeout(() => {
      if (!this._hasStreamStatus) {
        this._isLoading = false;
      }
    }, CAMERA_LOADING_DELAY);
  }

  public closeDialog(): boolean {
    this._open = false;
    return true;
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this._clearLoadingTimeout();
  }

  private _clearLoadingTimeout() {
    if (this._loadingTimeout) {
      clearTimeout(this._loadingTimeout);
      this._loadingTimeout = undefined;
    }
  }

  private _dialogClosed() {
    this._clearLoadingTimeout();
    const onClose = this._params?.onClose;
    this._params = undefined;
    fireEvent(this, 'dialog-closed', { dialog: this.localName });
    onClose?.();
  }

  private _streamStatusChanged(e: CustomEvent<{ connecting: boolean }>) {
    this._hasStreamStatus = true;
    this._isLoading = e.detail.connecting;
  }

  private _renderError(icon: string, key: string): TemplateResult {
    return html`
      <div class="stream-container camera-error">
        <ha-icon icon=${icon}></ha-icon>
        <span>${localize(key, { hass: this.hass })}</span>
      </div>
    `;
  }

  private _renderContent(): TemplateResult | typeof nothing {
    const stateObj = this.hass?.states[this._params!.entityId];
    if (!stateObj) {
      return nothing;
    }
    if (stateObj.state === 'unavailable') {
      return this._renderError('mdi:camera-off', 'camera.not_available');
    }
    if (!this._params!.isReachable()) {
      return this._renderError('mdi:lan-disconnect', 'camera.not_reachable');
    }
    if (customElements.get('ha-camera-player')) {
      return html`<ha-camera-player .stateObj=${stateObj} allow-exoplayer keep-awake></ha-camera-player>`;
    }
    return html`
      <div class="stream-container">
        ${
          this._isLoading
            ? html`
                <div class="loading-indicator">
                  <div class="loader"></div>
                </div>
              `
            : nothing
        }
        <ha-camera-stream
          .hass=${this.hass}
          .stateObj=${stateObj}
          controls
          muted
          class=${this._isLoading ? 'is-loading' : ''}
          @camera-stream-status-changed=${this._streamStatusChanged}
        ></ha-camera-stream>
      </div>
    `;
  }

  render() {
    if (!this._params || !this.hass) {
      return nothing;
    }
    return html`
      <ha-adaptive-dialog
        .open=${this._open}
        width="large"
        header-title=${localize('camera.camera_title', { hass: this.hass })}
        @closed=${this._dialogClosed}
      >
        ${this._renderContent()}
      </ha-adaptive-dialog>
    `;
  }
}

declare global {
  interface HASSDomEvents {
    'dialog-closed': { dialog: string };
  }
  interface HTMLElementTagNameMap {
    'compact-lawn-mower-camera-dialog': CameraDialog;
  }
}
