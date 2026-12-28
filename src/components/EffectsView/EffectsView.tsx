import { useCallback, useRef, useState } from "react";
import Webcam from "react-webcam";
import { FaceCamera } from "../../camera/FaceCamera";
import { ZOOM } from "../../config/zoom";
import { config } from "../../effects/config";
import type { Pass } from "../../gl/types";
import { useFaceLandmarker } from "../../hooks/useFaceLandmarker";
import { useKeyPress } from "../../hooks/useKeyPress";
import { useRemoteCommand } from "../../hooks/useRemoteCommand";
import { useRenderLoop } from "../../hooks/useRenderLoop";
import styles from "./EffectsView.module.css";

interface EffectsViewProps {
  passes: readonly Pass[];
  constraints: MediaTrackConstraints | null;
  cameraError: string | null;
  onCameraStart: (deviceId: string | null) => void;
  showOriginal?: boolean;
}

export function EffectsView({
  passes,
  constraints,
  cameraError,
  onCameraStart,
  showOriginal = false,
}: Readonly<EffectsViewProps>) {
  const webcamRef = useRef<Webcam>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const landmarker = useFaceLandmarker();
  const [camera] = useState(() => new FaceCamera(config.zoom));
  const [mediaError, setMediaError] = useState<string | null>(null);

  useKeyPress(
    ZOOM.key,
    useCallback(() => camera.toggle(), [camera]),
  );
  useRemoteCommand(
    useCallback(
      (command) => {
        if (command.type === "zoom") camera.toggle();
      },
      [camera],
    ),
  );
  useRenderLoop(canvasRef, webcamRef, landmarker, passes, camera);

  return (
    <>
      {constraints && (
        <Webcam
          ref={webcamRef}
          audio={false}
          videoConstraints={constraints}
          onUserMedia={(stream) => {
            setMediaError(null);
            onCameraStart(
              stream.getVideoTracks()[0]?.getSettings().deviceId ?? null,
            );
          }}
          onUserMediaError={(err) => {
            setMediaError(`Webcam unavailable: ${String(err)}`);
            onCameraStart(null);
          }}
          className={showOriginal ? styles.originalVideo : styles.hiddenVideo}
        />
      )}
      {(cameraError ?? mediaError) && (
        <p className={styles.error}>{cameraError ?? mediaError}</p>
      )}
      <canvas ref={canvasRef} className={styles.canvas} />
    </>
  );
}
