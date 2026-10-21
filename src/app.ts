import express from "express";
import cors from "cors";
import { healthRouter } from "./routes/health.route";
import { authorRouter } from "./routes/author.route";
import { globalErrHandler } from "./middlewares";
import { notFound } from "./middlewares/notFound.middleware.ts";

export const app = express();


app.use(express.urlencoded({}))
app.use(express.json());
app.use(cors());

app.use("/health", healthRouter);
app.use("/api/v1/authors", authorRouter);
app.use(notFound);

app.use(globalErrHandler)
