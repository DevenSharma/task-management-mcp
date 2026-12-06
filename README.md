# Task Management REST + MCP Server

A beginner-friendly Node.js + TypeScript sample containing:
- Express REST API
- MCP server over stdio
- Shared task-service implementation
- Five MCP tools, one resource, and one prompt

## Requirements

- Node.js 20 or newer (Node.js 22 LTS recommended)
- npm

## 1. Install

Open Terminal and enter the project directory:

```bash
cd /path/to/task-management-mcp
npm install
```

## 2. Run the REST API

```bash
npm run dev
```

Test in another terminal:

```bash
curl http://localhost:3000/health
curl http://localhost:3000/tasks
```

Create a task:

```bash
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Learn MCP","description":"Build my first MCP server"}'
```

Other endpoints:

| Method | URL | Purpose |
|---|---|---|
| GET | `/health` | Health check |
| GET | `/tasks` | List tasks |
| GET | `/tasks/:id` | Get one task |
| POST | `/tasks` | Create task |
| PATCH | `/tasks/:id/complete` | Complete task |
| DELETE | `/tasks/:id` | Delete task |

## 3. Run the MCP server

The MCP server is a separate process from Express:

```bash
npm run dev:mcp
```

It waits for an MCP client. It does not open an HTTP port. Press Ctrl+C to stop it.

## 4. Test with MCP Inspector

In a separate terminal, from the project directory, run:

```bash
npx @modelcontextprotocol/inspector node ./node_modules/tsx/dist/cli.mjs src/mcp/task.mcp.ts
```

If your installed `tsx` package has a different CLI path, use the simpler command:

```bash
npx @modelcontextprotocol/inspector npx tsx src/mcp/task.mcp.ts
```

The Inspector prints a local browser URL. Open it.

In Inspector, select **STDIO**. If launching the server manually through the form, use:

- Command: absolute path to Node.js, obtained with `which node`
- Arguments: `./node_modules/tsx/dist/cli.mjs` and `src/mcp/task.mcp.ts` as two separate arguments
- Working directory: absolute path to this project folder

Do not put `npx tsx src/mcp/task.mcp.ts` into the Command field as one string.

For a robust configuration that avoids `npx`, first build:

```bash
npm run build
```

Then in Inspector use:

- Command: output of `which node`, for example `/opt/homebrew/bin/node`
- Argument: absolute path to `dist/mcp/task.mcp.js`
- Working directory: absolute project directory

Use your actual paths; do not copy the examples blindly.

## 5. Available MCP capabilities

### Tools

- `get_tasks` — list all tasks
- `get_task` — retrieve a task by ID
- `create_task` — create a task
- `complete_task` — mark a task complete
- `delete_task` — delete a task

### Resource

- `tasks://all` — JSON snapshot of all tasks

### Prompt

- `daily-task-summary` — reusable task-summary instruction

## 6. Build and run compiled code

```bash
npm run build
npm start
```

Run compiled MCP server:

```bash
npm run start:mcp
```

## Important notes

1. The sample uses in-memory storage. Data resets when a process restarts.
2. REST and MCP run as separate processes, so each has its own in-memory task list. They do not share changes. Add PostgreSQL or another shared database to share state.
3. MCP stdio is not an HTTP server. Do not test its port in a browser.
4. Do not use `console.log()` in an stdio MCP server. Use `console.error()` for diagnostic messages.
5. This is a learning sample, not a production deployment. Add authentication, authorization, persistent storage, rate limiting, and audit logging before production use.
