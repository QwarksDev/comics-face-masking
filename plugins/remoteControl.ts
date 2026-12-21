import type { Plugin } from "vite";
import {
  parseCommandPath,
  pathSegments,
  REMOTE_EVENT,
  REMOTE_ROUTE,
  type RemoteCommand,
} from "../src/remote/protocol";

export function remoteControl(): Plugin {
  return {
    name: "remote-control",
    apply: "serve",
    configureServer(server) {
      server.ws.on(REMOTE_EVENT, (command: RemoteCommand) =>
        server.ws.send(REMOTE_EVENT, command),
      );
      server.middlewares.use(REMOTE_ROUTE, (req, res) => {
        const command = parseCommandPath(pathSegments(req.url ?? ""));
        if (command) server.ws.send(REMOTE_EVENT, command);
        res.statusCode = command ? 204 : 404;
        res.end();
      });
    },
  };
}
