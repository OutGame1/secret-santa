import { Schema, models, model } from 'mongoose'
import type { IUserSchema, IUserModel } from '@/types/models/user.model'

const userSchema: IUserSchema = new Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  }
}, { versionKey: false, timestamps: true })

const UserModel: IUserModel = models.User as IUserModel ?? model('User', userSchema)

export default UserModel
