import express from "express";
import { db, pool } from "./database/db.js";
import productRouter from "./routes/productRoute.js";
import categoryRouter from "./routes/categoryRouter.js";
import cors from "cors";

const app = express();
const port = 4000;
app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  }),
);
// Middleware to parse JSON
app.use(express.json());

// Initialize DB connection
db();
app.use("/api", productRouter);

app.use("/api", categoryRouter);

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
