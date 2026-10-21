import mongoose, { Schema, Document } from "mongoose";

export interface IAuthor extends Document {
  name: string;
  profilePic: {
    publicId: string,
    url: string
  };
  bio: string;
}

const authorSchema = new Schema<IAuthor>({
  name: {
    type: String,
    required: true
  },
  bio: {
    type: String
  },
  profilePic: {
    publicId: String,
    url: String
  }
}, { timestamps: true });

export const Author = mongoose.model<IAuthor>("Author", authorSchema);
