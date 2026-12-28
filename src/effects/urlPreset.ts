import { queryParam } from "../utils/dom";
import { applyPreset, PRESETS } from "./config";

const REQUESTED = queryParam("preset");

export const URL_PRESET =
  REQUESTED && Object.hasOwn(PRESETS, REQUESTED) ? REQUESTED : null;

export const URL_PRESET_ERROR =
  REQUESTED && !URL_PRESET
    ? `No preset named "${REQUESTED}". Available: ${Object.keys(PRESETS).join(", ")}`
    : null;

export function applyUrlPreset() {
  if (URL_PRESET) applyPreset(URL_PRESET);
}
