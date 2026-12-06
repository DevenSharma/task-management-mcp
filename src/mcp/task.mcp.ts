
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";

import { taskService } from "../services/task.service.js";

export function createMcpServer(): McpServer {
  const server = new McpServer({
    name: "task-management-server",
    version: "1.0.0",
  });

  // --------------------------------------------------
  // TOOL 1: Get all tasks
  // --------------------------------------------------

  server.registerTool(
    "get_tasks",
    {
      title: "Get tasks",
      description: "Return all tasks in the task management system.",
      inputSchema: {},
    },
    async () => ({
      content: [
        {
          type: "text",
          text: JSON.stringify(taskService.getAllTasks(), null, 2),
        },
      ],
    })
  );

  // --------------------------------------------------
  // TOOL 2: Get task by ID
  // --------------------------------------------------

  server.registerTool(
    "get_task",
    {
      title: "Get task by ID",
      description: "Return one task by its numeric ID.",
      inputSchema: {
        id: z.number().int().positive().describe("The task ID"),
      },
    },
    async ({ id }) => {
      const task = taskService.getTaskById(id);

      if (!task) {
        return {
          isError: true,
          content: [
            {
              type: "text",
              text: `Task ${id} was not found.`,
            },
          ],
        };
      }

      return {
        content: [
          {
            type: "text",
            text: JSON.stringify(task, null, 2),
          },
        ],
      };
    }
  );

  // --------------------------------------------------
  // TOOL 3: Create task
  // --------------------------------------------------

  server.registerTool(
    "create_task",
    {
      title: "Create task",
      description: "Create a task with a title and description.",
      inputSchema: {
        title: z.string().trim().min(1).describe("Short task title"),
        description: z.string().describe("Task details"),
      },
    },
    async ({ title, description }) => {
      const task = taskService.createTask(title, description);

      return {
        content: [
          {
            type: "text",
            text: `Task created successfully:\n${JSON.stringify(
              task,
              null,
              2
            )}`,
          },
        ],
      };
    }
  );

  // --------------------------------------------------
  // TOOL 4: Complete task
  // --------------------------------------------------

  server.registerTool(
    "complete_task",
    {
      title: "Complete task",
      description: "Mark a task as completed using its numeric ID.",
      inputSchema: {
        id: z.number().int().positive().describe("The task ID"),
      },
    },
    async ({ id }) => {
      const task = taskService.completeTask(id);

      if (!task) {
        return {
          isError: true,
          content: [
            {
              type: "text",
              text: `Task ${id} was not found.`,
            },
          ],
        };
      }

      return {
        content: [
          {
            type: "text",
            text: `Task marked complete:\n${JSON.stringify(
              task,
              null,
              2
            )}`,
          },
        ],
      };
    }
  );

  // --------------------------------------------------
  // TOOL 5: Delete task
  // --------------------------------------------------

  server.registerTool(
    "delete_task",
    {
      title: "Delete task",
      description: "Delete a task using its numeric ID.",
      inputSchema: {
        id: z.number().int().positive().describe("The task ID"),
      },
    },
    async ({ id }) => {
      const deleted = taskService.deleteTask(id);

      if (!deleted) {
        return {
          isError: true,
          content: [
            {
              type: "text",
              text: `Task ${id} was not found.`,
            },
          ],
        };
      }

      return {
        content: [
          {
            type: "text",
            text: `Task ${id} deleted successfully.`,
          },
        ],
      };
    }
  );

  // --------------------------------------------------
  // RESOURCE: All tasks
  // --------------------------------------------------

  server.registerResource(
    "all-tasks",
    "tasks://all",
    {
      title: "All tasks",
      description: "A JSON snapshot of all tasks.",
      mimeType: "application/json",
    },
    async (uri) => ({
      contents: [
        {
          uri: uri.href,
          mimeType: "application/json",
          text: JSON.stringify(taskService.getAllTasks(), null, 2),
        },
      ],
    })
  );

  // --------------------------------------------------
  // PROMPT: Daily task summary
  // --------------------------------------------------

  server.registerPrompt(
    "daily-task-summary",
    {
      title: "Daily task summary",
      description:
        "Prepare a summary of completed and pending tasks.",
    },
    async () => ({
      messages: [
        {
          role: "user",
          content: {
            type: "text",
            text:
              "Use the available task resource or get_tasks tool. " +
              "Summarize completed tasks, pending tasks, and " +
              "recommend the three most useful next actions.",
          },
        },
      ],
    })
  );

  return server;
}
