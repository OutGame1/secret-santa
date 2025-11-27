'use client'

import { useAuth } from '@/contexts/AuthContext'
import Link from 'next/link'

export default function Home() {
  const { user, isLoading, logout } = useAuth()

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-700">Chargement...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-900">Secret Santa 🎅</h1>
            <div className="flex items-center gap-4">
              {user !== null ? (
                <>
                  <span className="text-gray-800">Bonjour, {user.name}</span>
                  <button
                    onClick={logout}
                    className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
                  >
                    Se déconnecter
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/login"
                    className="text-gray-800 hover:text-gray-900 font-medium"
                  >
                    Se connecter
                  </Link>
                  <Link
                    href="/register"
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    S'inscrire
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Bienvenue sur Secret Santa ! 🎄
          </h2>
          <p className="text-xl text-gray-700 mb-8">
            Organisez facilement vos échanges de cadeaux entre amis, famille ou collègues
          </p>

          {user === null ? (
            <div className="bg-white p-8 rounded-lg shadow-md max-w-2xl mx-auto">
              <h3 className="text-2xl font-semibold mb-4 text-gray-900">Commencez dès maintenant</h3>
              <p className="text-gray-700 mb-6">
                Créez un compte gratuit pour organiser votre premier Secret Santa
              </p>
              <Link
                href="/register"
                className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors text-lg font-medium"
              >
                Créer un compte
              </Link>
            </div>
          ) : (
            <div className="bg-white p-8 rounded-lg shadow-md max-w-2xl mx-auto">
              <h3 className="text-2xl font-semibold mb-4 text-gray-900">Prêt à commencer ?</h3>
              <p className="text-gray-700 mb-6">
                Créez votre premier groupe Secret Santa et invitez vos participants
              </p>
              <button
                className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors text-lg font-medium"
              >
                Créer un groupe
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
