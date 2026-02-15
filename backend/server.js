import express from "express";
import cors from "cors";
import connectDB from "./db/db.js";
import taskRouter from "./routes/tasks.route.js";
const app = express();
app.use(cors());
app.use(express.json());
const PORT = 8000;
app.use("/api/task", taskRouter);
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running at ${PORT}`);
  });
});
