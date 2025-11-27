'use server'

import { connectMongooseToDatabase } from '@/db'
import UserModel from '@/db/models/user.model'
import { hashPassword, comparePassword } from '@/lib/auth/password'
import { generateToken, verifyToken } from '@/lib/auth/jwt'
import { serializeUser, type ISerializedUser } from '@/lib/serializers/user.serializer'
import type { AuthResponse } from '@/types/user'

interface RegisterInput {
  name: string
  email: string
  password: string
}

interface LoginInput {
  email: string
  password: string
}

export async function registerAction(input: RegisterInput): Promise<AuthResponse> {
  try {
    const { name, email, password } = input

    // Validation des champs
    if (!name || !email || !password) {
      throw new Error('Tous les champs sont requis')
    }

    if (password.length < 8) {
      throw new Error('Le mot de passe doit contenir au moins 8 caractères')
    }

    // Connexion à la base de données
    await connectMongooseToDatabase()

    // Vérifier si l'utilisateur existe déjà
    const existingUser = await UserModel.findOne({ email })
    if (existingUser !== null) {
      throw new Error('Un utilisateur avec cet email existe déjà')
    }

    // Hasher le mot de passe
    const hashedPassword = await hashPassword(password)

    // Créer l'utilisateur
    const user = await UserModel.create({
      name,
      email,
      password: hashedPassword
    })

    // Générer un token JWT
    const token = generateToken({
      userId: user._id.toString(),
      email: user.email
    })

    return {
      token,
      user: serializeUser(user)
    }
  } catch (error) {
    console.error('Register error:', error)
    throw error
  }
}

export async function loginAction(input: LoginInput): Promise<AuthResponse> {
  try {
    const { email, password } = input

    // Validation des champs
    if (!email || !password) {
      throw new Error('Email et mot de passe requis')
    }

    // Connexion à la base de données
    await connectMongooseToDatabase()

    // Trouver l'utilisateur
    const user = await UserModel.findOne({ email })
    if (user === null) {
      throw new Error('Email ou mot de passe incorrect')
    }

    // Vérifier le mot de passe
    const isPasswordValid = await comparePassword(password, user.password)
    if (!isPasswordValid) {
      throw new Error('Email ou mot de passe incorrect')
    }

    // Générer un token JWT
    const token = generateToken({
      userId: user._id.toString(),
      email: user.email
    })

    return {
      token,
      user: serializeUser(user)
    }
  } catch (error) {
    console.error('Login error:', error)
    throw error
  }
}

export async function getMeAction(token: string): Promise<ISerializedUser> {
  try {
    // Vérifier le token
    const payload = verifyToken(token)
    if (payload === null) {
      throw new Error('Token invalide ou expiré')
    }

    // Connexion à la base de données
    await connectMongooseToDatabase()

    // Récupérer l'utilisateur
    const user = await UserModel.findById(payload.userId).select('-password')
    if (user === null) {
      throw new Error('Utilisateur non trouvé')
    }

    return serializeUser(user)
  } catch (error) {
    console.error('Get user error:', error)
    throw error
  }
}
