import type { Metadata } from 'next'
import RegisterForm from '@/components/auth/RegisterForm'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Inscription - Secret Santa',
  description: 'Créez votre compte Secret Santa'
}

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Inscription
          </h1>
          <p className="text-gray-700">
            Créez votre compte pour organiser vos Secret Santa
          </p>
        </div>

        <div className="bg-white p-8 rounded-lg shadow-md">
          <RegisterForm />

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-700">
              Déjà un compte ?{' '}
              <Link href="/login" className="text-blue-600 hover:text-blue-700 font-medium">
                Se connecter
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
