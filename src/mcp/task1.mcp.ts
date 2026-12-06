import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { taskService } from "../services/task.service.js";


const server = new McpServer({
  name: "task-management-server",
  version: "1.0.0"
});


server.registerTool(
  "get_tasks",
  {
    title: "Get tasks",
    description: "Return all tasks in the task management system.",
    inputSchema: {}
  },
  async () => ({
    content: [{
      type: "text",
      text: JSON.stringify(taskService.getAllTasks(), null, 2)
    }]
  })
);

server.registerTool(
  "get_task",
  {
    title: "Get task by ID",
    description: "Return one task by its numeric ID.",
    inputSchema: {
      id: z.number().int().positive().describe("The task ID")
    }
  },
  async ({ id }) => {
    const task = taskService.getTaskById(id);
    if (!task) {
      return {
        isError: true,
        content: [{ type: "text", text: `Task ${id} was not found.` }]
      };
    }
    return {
      content: [{ type: "text", text: JSON.stringify(task, null, 2) }]
    };
  }
);

server.registerTool(
  "create_task",
  {
    title: "Create task",
    description: "Create a task with a title and description.",
    inputSchema: {
      title: z.string().trim().min(1).describe("Short task title"),
      description: z.string().describe("Task details")
    }
  },
  async ({ title, description }) => {
    const task = taskService.createTask(title, description);
    return {
      content: [{
        type: "text",
        text: `Task created successfully:\n${JSON.stringify(task, null, 2)}`
      }]
    };
  }
);

server.registerTool(
  "complete_task",
  {
    title: "Complete task",
    description: "Mark a task as completed using its numeric ID.",
    inputSchema: {
      id: z.number().int().positive().describe("The task ID")
    }
  },
  async ({ id }) => {
    const task = taskService.completeTask(id);
    if (!task) {
      return {
        isError: true,
        content: [{ type: "text", text: `Task ${id} was not found.` }]
      };
    }
    return {
      content: [{
        type: "text",
        text: `Task marked complete:\n${JSON.stringify(task, null, 2)}`
      }]
    };
  }
);

server.registerTool(
  "delete_task",
  {
    title: "Delete task",
    description: "Delete a task using its numeric ID.",
    inputSchema: {
      id: z.number().int().positive().describe("The task ID")
    }
  },
  async ({ id }) => {
    const deleted = taskService.deleteTask(id);
    if (!deleted) {
      return {
        isError: true,
        content: [{ type: "text", text: `Task ${id} was not found.` }]
      };
    }
    return {
      content: [{ type: "text", text: `Task ${id} deleted successfully.` }]
    };
  }
);

server.registerResource(
  "all-tasks",
  "tasks://all",
  {
    title: "All tasks",
    description: "A JSON snapshot of all tasks.",
    mimeType: "application/json"
  },
  async (uri) => ({
    contents: [{
      uri: uri.href,
      mimeType: "application/json",
      text: JSON.stringify(taskService.getAllTasks(), null, 2)
    }]
  })
);

server.registerPrompt(
  "daily-task-summary",
  {
    title: "Daily task summary",
    description: "Prepare a summary of completed and pending tasks."
  },
  async () => ({
    messages: [{
      role: "user",
      content: {
        type: "text",
        text: "Use the available task resource or get_tasks tool. Summarize completed tasks, pending tasks, and recommend the three most useful next actions."
      }
    }]
  })
);

async function main(): Promise<void> {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  // Do not write logs to stdout: stdout carries MCP protocol messages.
  console.error("Task Management MCP server connected over stdio.");
}

main().catch((error: unknown) => {
  console.error("MCP server failed to start:", error);
  process.exitCode = 1;
});
