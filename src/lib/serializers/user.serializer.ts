import type { IUserDocument } from "@/types/models/user.model"

export interface ISerializedUser {
  id: string
  name: string
  email: string
  createdAt: string
  updatedAt: string
}

export function serializeUser(user: IUserDocument): ISerializedUser {
  return {
    id: user._id.toString(),
    name: user.name,
    email: user.email,
    createdAt: user.createdAt.toISOString(),
    updatedAt: user.updatedAt.toISOString()
  }
}
