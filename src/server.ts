import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connect } from "./database/connect.js";
import taskRouter from "./routes/index.js";

dotenv.config();

const app = express();

await connect();

app.use(cors());

app.use(express.json());

app.use("/tasks", taskRouter);
const PORT = process.env.PORT;

app.get("/", (req, res) => {
  return res.status(200).send("Hello");
});

app.listen(PORT, () => {
  console.log(`Rodando na porta ${PORT}`);
});
