import type { ConnectionFactory } from "../connection";
import { REMOTE_EVENT } from "../protocol";

export const devServerConnection: ConnectionFactory = () => {
  const hot = import.meta.hot;
  if (!hot) return null;
  return {
    send: (command) => hot.send(REMOTE_EVENT, command),
    subscribe(listener) {
      hot.on(REMOTE_EVENT, listener);
      return () => hot.off(REMOTE_EVENT, listener);
    },
  };
};
