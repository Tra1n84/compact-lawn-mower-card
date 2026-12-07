export const CARD_NAME = 'Compact Lawn Mower Card';
export const CARD_VERSION = '1.6.0';

export const DEFAULT_MAP_ZOOM = 18;
export const MIN_MAP_ZOOM = 1;
export const MAX_MAP_ZOOM = 21;
export const MAX_STATIC_MAP_SIZE = 640;

export const STATUS_BADGE_GAP = 6;
export const STATUS_LABEL_HYSTERESIS = 8;
export const STATUS_TEXT_FONT_SIZE = 12;
export const STATUS_TEXT_FONT_WEIGHT = 600;
export const STATUS_TEXT_LETTER_SPACING = 0.5;

export const MOWER_COLUMN_WIDTH = 120;
export const MIN_SKY_PERCENTAGE = 38;
export const MAX_SKY_PERCENTAGE = 62;

export const CAMERA_RETRY_INTERVAL = 5000;
export const MAP_UPDATE_INTERVAL = 10000;
export const CAMERA_LOADING_DELAY = 1000;
// Same refresh as HA's own picture cards
export const CAMERA_SNAPSHOT_INTERVAL = 10000;

export const CARD_TRANSLATED_STATES = new Set([
  'mowing',
  'docked',
  'charging',
  'paused',
  'returning',
  'error',
  'unavailable',
  'unknown',
]);

export const IMG_ZOOM_MIN = 0.5;
export const IMG_ZOOM_MAX = 8.0;
export const IMG_ZOOM_STEP_BUTTON = 0.25;
export const IMG_ZOOM_STEP_WHEEL = 0.15;
