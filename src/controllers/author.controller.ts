import type { Request, Response } from "express";
import { createAuthorSer } from "../services";
import { ApiResponse } from "../utils/apiResponse";
import type { HydratedDocument } from "mongoose";
import type { IAuthor } from "../models";


export async function createAuthor(req: Request, res: Response) {

  const author = await createAuthorSer(req.body);
  console.log(author.$getPopulatedDocs());
  res.status(201).json(new ApiResponse<HydratedDocument<IAuthor>>(201, "Author created✅", [author]));

}
