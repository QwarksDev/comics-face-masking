export const ZOOM = {
  key: "z",
  maxScale: 4,
  smoothingMs: 100,
} as const;

export interface ZoomParams {
  strength: number;
}

export const ZOOM_DEFAULTS: ZoomParams = { strength: 1 };
