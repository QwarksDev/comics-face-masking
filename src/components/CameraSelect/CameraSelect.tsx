import { useCameras } from "../../hooks/useCameras";
import styles from "./CameraSelect.module.css";

const NONE = "";

interface CameraSelectProps {
  activeId: string | null;
  onSelect: (camera: MediaDeviceInfo) => void;
}

export function CameraSelect({
  activeId,
  onSelect,
}: Readonly<CameraSelectProps>) {
  const cameras = useCameras(activeId);
  const active = cameras.find((camera) => camera.deviceId === activeId);

  const selectById = (deviceId: string) => {
    const camera = cameras.find((camera) => camera.deviceId === deviceId);
    if (camera) onSelect(camera);
  };

  return (
    <label className={styles.camera}>
      <span>Camera</span>
      <select
        value={active?.deviceId ?? NONE}
        onChange={(e) => selectById(e.target.value)}
      >
        {!active && (
          <option value={NONE} disabled>
            {cameras.length ? "Select a camera" : "No camera available"}
          </option>
        )}
        {cameras.map((camera, i) => (
          <option key={camera.deviceId} value={camera.deviceId}>
            {camera.label || `Camera ${i + 1}`}
          </option>
        ))}
      </select>
    </label>
  );
}
