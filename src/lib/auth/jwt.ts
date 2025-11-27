import jwt from 'jsonwebtoken'
import env from '@/lib/env'

export interface JWTPayload {
  userId: string
  email: string
}

/**
 * Génère un token JWT pour un utilisateur
 */
export function generateToken(payload: JWTPayload): string {
  return jwt.sign(payload, env.JWT_SECRET, {
    expiresIn: '7d' // Le token expire dans 7 jours
  })
}

/**
 * Vérifie et décode un token JWT
 */
export function verifyToken(token: string): JWTPayload | null {
  try {
    const decoded = jwt.verify(token, env.JWT_SECRET) as JWTPayload
    return decoded
  } catch (error) {
    console.error('Token verification failed:', error)
    return null
  }
}

/**
 * Extrait le token du header Authorization
 */
export function extractTokenFromHeader(authHeader: string | null): string | null {
  if (authHeader === null || !authHeader.startsWith('Bearer ')) {
    return null
  }
  return authHeader.substring(7)
}
