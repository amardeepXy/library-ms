import type { Response, Request, NextFunction } from "express";
import mongoose, { MongooseError } from "mongoose";
import { ErrorResponse } from "../utils/errorResponse.ts";
import { AppError } from "../errors/AppError.ts";

export function globalErrHandler(err: any, _: Request, res: Response, _next: NextFunction) {

  // HANDLING MONGOOSE ERRORS
  if (err instanceof MongooseError) {
    console.log(err.name);

    if (err instanceof mongoose.Error.ValidationError) {

      return res.status(400).json(new ErrorResponse(400, err.message, [err.errors['name']]));
    }


    return res.status(500).json(new ErrorResponse(500, err.message, [err]));
  }

  // Generic Application Error
  if (err instanceof AppError) {
    return res.status(err.status).json(new ErrorResponse(err.status, err.message, err.issues));
  }

  // UNKNOWN ERRORS
  console.log("Application Error: \n", err);
  res.status(500).json(new ErrorResponse(err.statusCode ?? 500, "Internal server Error", [err]));
}
