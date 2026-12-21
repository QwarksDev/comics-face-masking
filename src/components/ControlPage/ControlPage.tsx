import { broadcastConfig, sendRemoteCommand } from "../../remote/sync";
import { REMOTE_AVAILABLE } from "../../remote/connection";
import { throttle } from "../../utils/timing";
import { DebugPanel } from "../DebugPanel/DebugPanel";

const CONFIG_BROADCAST_INTERVAL_MS = 100;

const broadcastConfigThrottled = throttle(
  broadcastConfig,
  CONFIG_BROADCAST_INTERVAL_MS,
);

export function ControlPage() {
  return (
    <main className="app control">
      <DebugPanel
        title="OBS control"
        embedded
        onConfigChange={broadcastConfigThrottled}
      >
        {!REMOTE_AVAILABLE && (
          <p className="control-warning">
            Not connected: add <code>&amp;room=&lt;name&gt;</code> to this URL
            and to the OBS source URL.
          </p>
        )}
        <button
          type="button"
          onClick={() => sendRemoteCommand({ type: "zoom" })}
        >
          Toggle zoom
        </button>
      </DebugPanel>
    </main>
  );
}
