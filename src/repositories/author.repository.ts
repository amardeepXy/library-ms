import type { ObjectId } from "mongoose";
import { Author } from "../models";
import type { UpdateAuthorInput, CreateAuthorInput } from "../schemas";

export async function create(data: CreateAuthorInput) {
  return await Author.create(data);
}

export async function updateAndReturn(authorId: ObjectId, data: UpdateAuthorInput) {
  return await Author.findByIdAndUpdate(authorId, { $set: data }, { new: true });
}
