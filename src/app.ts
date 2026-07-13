import express from "express";
import cors from "cors";
import helmet from "helmet";
import compression from "compression";
import cookieParser from "cookie-parser";
import morgan from "morgan";
import contactRoutes from "./routes/contact.routes.js";

const app = express();

app.use(helmet());

app.use(cors());

app.use(compression());

app.use(cookieParser());

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use(morgan("dev"));

app.use("/api", contactRoutes);

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "🚀 SKE Contact API Running",
  });
});

export default app;