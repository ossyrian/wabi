import { createServer } from "node:http";

import { PROTOCOL_VERSION } from "@wabi/core";

const port = Number(process.env["PORT"] ?? 8787);

const server = createServer((request, response) => {
  if (request.url === "/health") {
    response.writeHead(200, { "content-type": "application/json" });
    response.end(JSON.stringify({ protocolVersion: PROTOCOL_VERSION }));
    return;
  }
  response.writeHead(404).end();
});

server.listen(port, () => {
  console.log(`wabi server listening on http://localhost:${port}`);
});
