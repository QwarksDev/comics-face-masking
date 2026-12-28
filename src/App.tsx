import { useEffect, useState } from "react";
import "./App.css";
import { CameraSelect } from "./components/CameraSelect/CameraSelect";
import { ControlPage } from "./components/ControlPage/ControlPage";
import { DebugPanel } from "./components/DebugPanel/DebugPanel";
import { EffectsView } from "./components/EffectsView/EffectsView";
import { applyPreset, cyclePreset } from "./effects/config";
import { EFFECT_STACK } from "./effects/stack";
import { useDebugToggle } from "./hooks/useDebugToggle";
import { useRemoteCommand } from "./hooks/useRemoteCommand";
import { useVideoConstraints } from "./hooks/useVideoConstraints";
import type { RemoteCommand } from "./remote/protocol";
import { PAGE_ROLE, requestConfig, runSyncCommand } from "./remote/sync";
import { hasQueryFlag, queryParam } from "./utils/dom";

const OUTPUT_MODE = hasQueryFlag("output");

function runCommand(command: RemoteCommand) {
  if (command.type === "preset") applyPreset(command.name);
  if (command.type === "cyclePreset") cyclePreset(command.step);
  runSyncCommand(command);
}

function EffectsPage() {
  const { constraints, error, selectCamera } = useVideoConstraints();
  const [activeCameraId, setActiveCameraId] = useState<string | null>(null);
  const [debug, closeDebug] = useDebugToggle();

  const preset = queryParam("preset");

  useEffect(() => {
    if (preset) applyPreset(preset);
  }, [preset]);

  return (
    <main className={OUTPUT_MODE ? "app output" : "app"}>
      <EffectsView
        passes={EFFECT_STACK}
        constraints={constraints}
        cameraError={error}
        onCameraStart={setActiveCameraId}
        showOriginal={debug}
      />
      {debug && (
        <DebugPanel onClose={closeDebug}>
          <CameraSelect activeId={activeCameraId} onSelect={selectCamera} />
        </DebugPanel>
      )}
    </main>
  );
}

export default function App() {
  useRemoteCommand(runCommand);
  useEffect(requestConfig, []);
  return PAGE_ROLE === "control" ? <ControlPage /> : <EffectsPage />;
}
