import { Schema, model, Document } from "mongoose";

export interface IUserProfile extends Document {
  name: string;
  email: string;
  phoneNumber: string;
  createdAt: Date;
  updatedAt: Date;
}

const UserProfileSchema = new Schema<IUserProfile>(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    phoneNumber: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

export const UserProfile = model<IUserProfile>("UserProfile", UserProfileSchema);
