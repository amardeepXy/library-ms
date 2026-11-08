import type { RequestHandler } from "express";
import { ValidationError } from "../errors/validationErr";
import type { AnyZodObject } from "zod/v3";
import type { ZodObject } from "zod";

interface RequestValiationSchema {
  body?: ZodObject;
  query?: AnyZodObject;
}


export function validateReq(schemas: RequestValiationSchema) {
  const middlware: RequestHandler = (req, _, next) => {

    // RUN BODY SCHEMA
    if (schemas.body) {
      const parsedRes = schemas.body.safeParse(req.body);
      if (!parsedRes.success) {
        next(new ValidationError("Invalid request data", parsedRes.error.issues));
        return;
      }
      if (parsedRes.success) {
        req.data = parsedRes.data;
      }
    }

    // RUN QUERY SCHEMA
    if (schemas.query) {
      const result = schemas.query.safeParse(req.query);
      if (!result.success) {
        next(new ValidationError("Invalid query params", result.error.issues));
        return;
      }

      req.query = result.data;
    }
    next();
  }

  return middlware;
}
