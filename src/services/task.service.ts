export interface Task {
  id: number;
  title: string;
  description: string;
  completed: boolean;
  createdAt: string;
}

class TaskService {
  private tasks: Task[] = [
    {
      id: 1,
      title: "Learn Node.js",
      description: "Understand Node.js fundamentals",
      completed: false,
      createdAt: new Date().toISOString()
    },
    {
      id: 2,
      title: "Learn MCP",
      description: "Build my first MCP server",
      completed: false,
      createdAt: new Date().toISOString()
    }
  ];

  private nextId = 3;

  getAllTasks(): Task[] {
    return this.tasks.map((task) => ({ ...task }));
  }

  getTaskById(id: number): Task | undefined {
    const task = this.tasks.find((item) => item.id === id);
    return task ? { ...task } : undefined;
  }

  createTask(title: string, description: string): Task {
    const task: Task = {
      id: this.nextId++,
      title: title.trim(),
      description: description.trim(),
      completed: false,
      createdAt: new Date().toISOString()
    };
    this.tasks.push(task);
    return { ...task };
  }

  completeTask(id: number): Task | undefined {
    const task = this.tasks.find((item) => item.id === id);
    if (!task) return undefined;
    task.completed = true;
    return { ...task };
  }

  deleteTask(id: number): boolean {
    const index = this.tasks.findIndex((item) => item.id === id);
    if (index < 0) return false;
    this.tasks.splice(index, 1);
    return true;
  }
}

// Each process gets its own in-memory instance.
// Use a database when REST and MCP processes need shared data.
export const taskService = new TaskService();
