import { DurableObject } from "cloudflare:workers";
import {
  parseCommandPath,
  pathSegments,
  RELAY_PING,
  RELAY_PONG,
} from "../src/remote/protocol";

interface Env {
  REMOTE_ROOMS: DurableObjectNamespace<RemoteRoom>;
}

const ROOM_PATTERN = /^[\w-]{1,64}$/;

export class RemoteRoom extends DurableObject<Env> {
  constructor(ctx: DurableObjectState, env: Env) {
    super(ctx, env);
    ctx.setWebSocketAutoResponse(
      new WebSocketRequestResponsePair(RELAY_PING, RELAY_PONG),
    );
  }

  fetch(): Response {
    const [client, server] = Object.values(new WebSocketPair());
    this.ctx.acceptWebSocket(server);
    return new Response(null, { status: 101, webSocket: client });
  }

  broadcast(message: string, sender?: WebSocket) {
    for (const socket of this.ctx.getWebSockets())
      if (socket !== sender) socket.send(message);
  }

  webSocketMessage(sender: WebSocket, message: string | ArrayBuffer) {
    if (typeof message === "string") this.broadcast(message, sender);
  }
}

function status(code: number) {
  return new Response(null, { status: code });
}

export default {
  async fetch(request, env) {
    const [, room, ...rest] = pathSegments(new URL(request.url).pathname);
    if (!room || !ROOM_PATTERN.test(room)) return status(404);
    const relay = env.REMOTE_ROOMS.getByName(room);

    if (rest.length === 1 && rest[0] === "ws") {
      if (request.headers.get("Upgrade") !== "websocket") return status(426);
      return relay.fetch(request);
    }

    const command = parseCommandPath(rest);
    if (!command) return status(404);
    await relay.broadcast(JSON.stringify(command));
    return status(204);
  },
} satisfies ExportedHandler<Env>;
