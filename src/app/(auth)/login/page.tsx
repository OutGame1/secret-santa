import type { Metadata } from 'next'
import LoginForm from '@/components/auth/LoginForm'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Connexion - Secret Santa',
  description: 'Connectez-vous à votre compte Secret Santa'
}

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Connexion
          </h1>
          <p className="text-gray-700">
            Connectez-vous pour accéder à vos Secret Santa
          </p>
        </div>

        <div className="bg-white p-8 rounded-lg shadow-md">
          <LoginForm />

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-700">
              Pas encore de compte ?{' '}
              <Link href="/register" className="text-blue-600 hover:text-blue-700 font-medium">
                S'inscrire
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
