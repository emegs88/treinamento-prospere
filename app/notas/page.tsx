'use client'

import Logo from '@/components/Logo'
import Link from 'next/link'

export default function NotasPage() {
  return (
    <div className="min-h-screen bg-prospere-gray-50">
      <header className="bg-white border-b border-prospere-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Logo size="md" />
            <nav className="flex items-center gap-6">
              <Link href="/dashboard" className="text-prospere-gray-700 hover:text-prospere-red transition">
                Dashboard
              </Link>
              <Link href="/trilhas" className="text-prospere-gray-700 hover:text-prospere-red transition">
                Trilhas
              </Link>
              <Link href="/revisoes" className="text-prospere-gray-700 hover:text-prospere-red transition">
                Revisões
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-prospere-black mb-2">
            Minhas Notas
          </h1>
          <p className="text-prospere-gray-600">
            Anote insights e observações importantes durante o treinamento
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📝</div>
            <h2 className="text-2xl font-semibold text-prospere-black mb-2">
              Nenhuma nota ainda
            </h2>
            <p className="text-prospere-gray-600 mb-6">
              Suas notas aparecerão aqui conforme você estuda os módulos.
              <br />
              Você pode adicionar notas em cada tópico para revisar depois.
            </p>
            <Link
              href="/trilhas"
              className="inline-block bg-prospere-red text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition"
            >
              Começar a Estudar
            </Link>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
            <h3 className="font-semibold text-yellow-900 mb-2">💡 Dica</h3>
            <p className="text-yellow-800 text-sm">
              Use as notas para registrar insights importantes, exemplos práticos e pontos que você quer revisar depois.
            </p>
          </div>
          <div className="bg-green-50 border border-green-200 rounded-lg p-6">
            <h3 className="font-semibold text-green-900 mb-2">✅ Checklist</h3>
            <p className="text-green-800 text-sm">
              No módulo de Vedações, você encontrará um checklist de frases proibidas para consultar sempre que necessário.
            </p>
          </div>
        </div>
      </main>
    </div>
  )
}
