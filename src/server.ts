import express from "express";
import taskRoutes from "./routes/task.routes.js";

const app = express();
const port = Number(process.env.PORT ?? 3000);

app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({
    status: "ok",
    message: "Task Management REST API is running"
  });
});

app.use("/tasks", taskRoutes);

app.listen(port, () => {
  console.log(`REST API listening at http://localhost:${port}`);
});
