import { useEffect } from "react";
import type { RemoteCommand } from "../remote/protocol";
import { REMOTE } from "../remote/connection";

export function useRemoteCommand(onCommand: (command: RemoteCommand) => void) {
  useEffect(() => REMOTE.subscribe(onCommand), [onCommand]);
}
