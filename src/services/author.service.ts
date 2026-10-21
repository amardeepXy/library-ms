import type { HydratedDocument } from "mongoose";
import { create } from "../repositories";
import type { CreateAuthorInput } from "../schemas";
import type { IAuthor } from "../models";

export async function createAuthorSer(authorData: CreateAuthorInput): Promise<HydratedDocument<IAuthor>> {
  return await create(authorData);
}
