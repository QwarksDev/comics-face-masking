import { queryParam } from "../../utils/dom";
import type { ConnectionFactory, RemoteListener } from "../connection";
import {
  RELAY_PING,
  RELAY_PONG,
  REMOTE_ROUTE,
  type RemoteCommand,
} from "../protocol";

const ROOM_PARAM = "room";
const PING_INTERVAL_MS = 30_000;
const RECONNECT_DELAY_MS = 2_000;

function relayUrl(room: string) {
  const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
  const path = `${REMOTE_ROUTE}/${encodeURIComponent(room)}/ws`;
  return `${protocol}//${window.location.host}${path}`;
}

export const cloudflareConnection: ConnectionFactory = () => {
  const room = queryParam(ROOM_PARAM);
  if (!room) return null;

  const listeners = new Set<RemoteListener>();
  const pending: string[] = [];
  let socket: WebSocket | null = null;

  const connect = () => {
    const ws = new WebSocket(relayUrl(room));
    ws.onopen = () => {
      socket = ws;
      pending.splice(0).forEach((message) => ws.send(message));
    };
    ws.onmessage = ({ data }) => {
      if (data === RELAY_PONG) return;
      const command = JSON.parse(data) as RemoteCommand;
      listeners.forEach((listener) => listener(command));
    };
    ws.onclose = () => {
      socket = null;
      setTimeout(connect, RECONNECT_DELAY_MS);
    };
  };

  connect();
  setInterval(() => socket?.send(RELAY_PING), PING_INTERVAL_MS);

  return {
    send(command) {
      const message = JSON.stringify(command);
      if (socket) socket.send(message);
      else pending.push(message);
    },
    subscribe(listener) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
  };
};
