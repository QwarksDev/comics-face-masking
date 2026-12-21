export const REMOTE_EVENT = "remote:command";
export const REMOTE_ROUTE = "/remote";
export const RELAY_PING = "ping";
export const RELAY_PONG = "pong";

export type PageRole = "control" | "output";

export type RemoteCommand =
  | { type: "zoom" }
  | { type: "preset"; name: string }
  | { type: "cyclePreset"; step: 1 | -1 }
  | { type: "config"; config: unknown; preset: string | null; from: PageRole }
  | { type: "requestConfig"; from: PageRole };

export function pathSegments(url: string) {
  return url.split("?")[0].split("/").filter(Boolean).map(decodeURIComponent);
}

export function parseCommandPath([action, arg]: string[]): RemoteCommand | null {
  switch (action) {
    case "zoom":
      return { type: "zoom" };
    case "next-preset":
      return { type: "cyclePreset", step: 1 };
    case "previous-preset":
      return { type: "cyclePreset", step: -1 };
    case "preset":
      return arg ? { type: "preset", name: arg } : null;
    default:
      return null;
  }
}
