import { Router } from "express";
import { getHealth } from "../controllers";

export const healthRouter = Router();

healthRouter.get("", getHealth);
