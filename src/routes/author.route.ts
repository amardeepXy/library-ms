import { Router } from "express";
import { createAuthor } from "../controllers";

export const authorRouter = Router();

authorRouter.post("/", createAuthor);
