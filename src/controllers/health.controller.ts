import { ApiResponse } from "../utils/apiResponse";
import type { Request, Response } from "express";

export function getHealth(_: Request, res: Response) {
  console.log(_);
  return res.status(200).json(new ApiResponse(200, "Good✅"));
}
