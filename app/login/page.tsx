'use client'

import { useState } from 'react'
import Logo from '@/components/Logo'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: Implementar autenticação
    console.log('Login:', { email, password })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-prospere-black via-prospere-gray-900 to-prospere-black flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          <div className="text-center mb-8">
            <Logo size="lg" className="mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-prospere-black mt-4">
              Treinamento Prospere
            </h1>
            <p className="text-prospere-gray-600 mt-2">
              Faça login para continuar
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-prospere-gray-700 mb-2">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 border border-prospere-gray-300 rounded-lg focus:ring-2 focus:ring-prospere-red focus:border-transparent outline-none transition"
                placeholder="seu@email.com"
                required
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-prospere-gray-700 mb-2">
                Senha
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border border-prospere-gray-300 rounded-lg focus:ring-2 focus:ring-prospere-red focus:border-transparent outline-none transition"
                placeholder="••••••••"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-prospere-red text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors focus:ring-2 focus:ring-prospere-red focus:ring-offset-2"
            >
              Entrar
            </button>
          </form>

          <div className="mt-6 text-center text-sm text-prospere-gray-600">
            <p>Usuários de teste:</p>
            <p className="mt-2">
              <strong>Aluno:</strong> aluno@prospere.com / 123456<br />
              <strong>Gestor:</strong> gestor@prospere.com / 123456
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
