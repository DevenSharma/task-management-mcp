You can integrate your **Task Management MCP Server with Claude Code** directly. Claude Code supports both local STDIO and remote Streamable HTTP MCP servers.

Since we've already converted your project to **Streamable HTTP**, let's connect it using HTTP first.

## **Integration architecture**

**Claude Code**

AI coding agent in your terminal

Streamable HTTP

**Task Management MCP Server**

localhost:3001/mcp

**Task Service**

get · create · complete · delete

## **1. Start your MCP server**

Open Terminal 1:

```
cd /Users/domnic/Documents/Devendra-Codes/sample-mcp

npm run dev:mcp:http
```

Expected output:

```
MCP HTTP server running on http://localhost:3001/mcp
```

Keep this terminal running.

## **2. Register MCP server with Claude Code**

Open Terminal 2 and execute:

```
claude mcp add --transport http task-management --scope user http://localhost:3001/mcp
```

This registers your MCP server for your Claude Code user account.

Claude Code officially supports the `--transport http` option for Streamable HTTP servers.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://t.co\&sz=32)

Claude Code Docs



## **3. Verify connection**

Run:

```
claude mcp list
```

You should see `task-management` in the list with a connected status.

Now launch Claude Code:

```
claude
```

Inside Claude Code, execute:

```
/mcp
```

You should see your Task Management server and its available tools.

## **4. Test your MCP tools**

Try these prompts directly in Claude Code:

**Test 1 — Get tasks**

```
Use task-management MCP to show all available tasks.
```

**Test 2 — Create task**

```
Create a task:
Title: Learn Claude Code
Description: Practice MCP integration.
```

**Test 3 — Complete task**

```
Mark task ID 1 as completed using MCP.
```

**Test 4 — Delete task**

```
Delete task ID 2 using MCP.
```

## **5. Troubleshooting**

| Problem             | Solution                                     |
| ------------------- | -------------------------------------------- |
| Connection refused  | Start HTTP server                            |
| Server disconnected | Check server terminal logs                   |
| Tools unavailable   | Verify `createMcpServer()` exports correctly |
| Invalid transport   | Confirm Streamable HTTP endpoint is `/mcp`   |
| Server not listed   | Run `claude mcp list`                        |

## **6. Useful Claude Code MCP commands**

```
# List all MCP servers
claude mcp list

# Get server details
claude mcp get task-management

# Remove MCP server
claude mcp remove task-management
```

Official documentation: [Claude Code — Connect to tools via MCP](https://t.co/LvscEJwAzr?utm_source=chatgpt.com).

## **Your learning milestone**

Next practical exercise

You now have the opportunity to use the same MCP server with multiple AI clients:

- ChatGPT
- Claude Code
- Claude Desktop
- MCP Inspector

All can connect to the same local HTTP endpoint.

**One important note:** Keep your Node.js server running while using Claude Code. Also, your current in-memory task storage is separate from your REST process and resets when the MCP process restarts.