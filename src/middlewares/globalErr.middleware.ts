import type { Response, Request, NextFunction } from "express";
import mongoose from "mongoose";
import { ErrorResponse } from "../utils/errorResponse.ts";

export function globalErrHandler(err: any, _: Request, res: Response, _next: NextFunction) {
  if (err instanceof mongoose.Error) {
    console.log("DB ERROR: ", err);
    return res.status(500).json(new ErrorResponse(500, "Database Error", [err]))
  }

  console.log("Application Error: \n", err);
  res.status(500).json(new ErrorResponse(err.statusCode ?? 500, "Internal server Error", [err]));
}
