import type { Request, Response } from "express";
import { ErrorResponse } from "../utils/errorResponse";

export function notFound(_: Request, res: Response) {

  res.status(404).json(new ErrorResponse(404, "Route Not Found"));
}
