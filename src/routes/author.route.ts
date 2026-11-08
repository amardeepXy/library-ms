import { Router } from "express";
import { createAuthor } from "../controllers";
import { validateReq } from "../middlewares/validate.middleware";
import { createAuthorSchema } from "../schemas";

export const authorRouter = Router();

authorRouter.post("/", validateReq({ body: createAuthorSchema }), createAuthor);
