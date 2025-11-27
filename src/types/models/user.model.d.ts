import type { Document, Model, Schema, Types } from 'mongoose'

/**
 * Interface du document mongoose représentant un utilisateur.
 */
export interface IUserDocument extends Document<Types.ObjectId> {
  name: string
  email: string
  password: string
  createdAt: Date
  updatedAt: Date
}

/**
 * Type du modèle mongoose pour les utilisateurs.
 */
export type IUserModel = Model<IUserDocument>

/**
 * Type mongoose pour le schéma d'un utilisateur.
 */
export type IUserSchema = Schema<IUserDocument, IUserModel>
