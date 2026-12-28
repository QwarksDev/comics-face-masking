import { useEffect, useState } from "react";
import { videoInputs } from "../camera/findCamera";

export function useCameras(activeId: string | null): MediaDeviceInfo[] {
  const [cameras, setCameras] = useState<MediaDeviceInfo[]>([]);

  useEffect(() => {
    let cancelled = false;
    const refresh = () => {
      videoInputs()
        .then((found) => {
          if (!cancelled) setCameras(found);
        })
        .catch((err: Error) =>
          console.error(`Camera listing failed: ${err.message}`),
        );
    };

    refresh();
    navigator.mediaDevices?.addEventListener("devicechange", refresh);
    return () => {
      cancelled = true;
      navigator.mediaDevices?.removeEventListener("devicechange", refresh);
    };
  }, [activeId]);

  return cameras.filter((camera) => camera.deviceId);
}
