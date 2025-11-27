import type { ISerializedUser } from "@/lib/serializers/user.serializer"

export interface AuthResponse {
  token: string
  user: ISerializedUser
}
