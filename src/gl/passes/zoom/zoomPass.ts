import type { Pass } from "../../types";
import { shaderPass } from "../shaderPass";
import { ZOOM_FS } from "./zoom.frag";

export function zoomPass(): Pass {
  return shaderPass(ZOOM_FS, { u_view: (frame) => frame.view });
}
