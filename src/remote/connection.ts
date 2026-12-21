import { cloudflareConnection } from "./connections/cloudflare";
import { devServerConnection } from "./connections/devServer";
import type { RemoteCommand } from "./protocol";

export type RemoteListener = (command: RemoteCommand) => void;

export interface RemoteConnection {
  send(command: RemoteCommand): void;
  subscribe(listener: RemoteListener): () => void;
}

export type ConnectionFactory = () => RemoteConnection | null;

const CONNECTIONS: ConnectionFactory[] = [
  devServerConnection,
  cloudflareConnection,
];

const OFFLINE: RemoteConnection = {
  send: () => {},
  subscribe: () => () => {},
};

function connect() {
  for (const create of CONNECTIONS) {
    const connection = create();
    if (connection) return connection;
  }
  return OFFLINE;
}

export const REMOTE = connect();

export const REMOTE_AVAILABLE = REMOTE !== OFFLINE;
