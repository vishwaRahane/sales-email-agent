import express from "express";
import cors from "cors";
import emailRoutes from "./routes/email.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("API is running 🚀");
});

app.use("/", emailRoutes);

export default app;