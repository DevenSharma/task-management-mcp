import { Router } from "express";
import { taskService } from "../services/task.service.js";

const router = Router();

router.get("/", (_req, res) => {
  res.json(taskService.getAllTasks());
});

router.get("/:id", (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: "id must be a positive integer" });
  }

  const task = taskService.getTaskById(id);
  if (!task) return res.status(404).json({ error: "Task not found" });
  return res.json(task);
});

router.post("/", (req, res) => {
  const { title, description } = req.body ?? {};
  if (typeof title !== "string" || !title.trim() ||
      typeof description !== "string") {
    return res.status(400).json({
      error: "title (non-empty string) and description (string) are required"
    });
  }

  const task = taskService.createTask(title, description);
  return res.status(201).json(task);
});

router.patch("/:id/complete", (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: "id must be a positive integer" });
  }

  const task = taskService.completeTask(id);
  if (!task) return res.status(404).json({ error: "Task not found" });
  return res.json(task);
});

router.delete("/:id", (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: "id must be a positive integer" });
  }

  if (!taskService.deleteTask(id)) {
    return res.status(404).json({ error: "Task not found" });
  }
  return res.json({ message: "Task deleted successfully" });
});

export default router;
