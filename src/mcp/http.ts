
import express from "express";
import { StreamableHTTPServerTransport } from
  "@modelcontextprotocol/sdk/server/streamableHttp.js";

import { createMcpServer } from "./task.mcp.js";

const app = express();
const PORT = Number(process.env.MCP_PORT || 3001);

app.use(express.json());

// MCP Streamable HTTP endpoint
app.post("/mcp", async (req, res) => {
  const mcpServer = createMcpServer();

  // Stateless mode: a fresh transport for each request.
  const transport = new StreamableHTTPServerTransport({
    sessionIdGenerator: undefined,
  });

  res.on("close", () => {
    void transport.close();
    void mcpServer.close();
  });

  try {
    await mcpServer.connect(transport);

    await transport.handleRequest(req, res, req.body);
  } catch (error) {
    console.error("MCP HTTP error:", error);

    if (!res.headersSent) {
      res.status(500).json({
        error: "Internal MCP server error",
      });
    }
  }
});

// GET is optional for Streamable HTTP.
// This example uses stateless request/response mode.
app.get("/mcp", (_req, res) => {
  res.status(405).set("Allow", "POST").json({
    error: "GET is not supported in this stateless configuration",
  });
});

app.delete("/mcp", (_req, res) => {
  res.status(405).set("Allow", "POST").json({
    error: "Session management is not enabled",
  });
});

app.listen(PORT, () => {
  console.error(`MCP HTTP server running on http://localhost:${PORT}/mcp`);
});
