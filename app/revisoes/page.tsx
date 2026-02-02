'use client'

import Logo from '@/components/Logo'
import Link from 'next/link'

export default function RevisoesPage() {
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
              <Link href="/notas" className="text-prospere-gray-700 hover:text-prospere-red transition">
                Notas
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-prospere-black mb-2">
            Revisões Pendentes
          </h1>
          <p className="text-prospere-gray-600">
            Revise questões que você errou para reforçar o aprendizado
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8 text-center">
          <div className="text-6xl mb-4">📚</div>
          <h2 className="text-2xl font-semibold text-prospere-black mb-2">
            Nenhuma revisão pendente
          </h2>
          <p className="text-prospere-gray-600 mb-6">
            As revisões aparecerão aqui quando você errar questões nos quizzes.
            <br />
            O sistema usa repetição espaçada para ajudar na memorização.
          </p>
          <Link
            href="/trilhas"
            className="inline-block bg-prospere-red text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition"
          >
            Começar Treinamento
          </Link>
        </div>

        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="font-semibold text-blue-900 mb-2">Como funciona a revisão espaçada?</h3>
          <ul className="text-blue-800 space-y-2 text-sm">
            <li>• Quando você erra uma questão, ela é agendada para revisão</li>
            <li>• Primeira revisão: após 1 dia</li>
            <li>• Segunda revisão: após 3 dias</li>
            <li>• Terceira revisão: após 7 dias</li>
            <li>• Quarta revisão: após 14 dias</li>
            <li>• Se acertar, o intervalo aumenta. Se errar, diminui.</li>
          </ul>
        </div>
      </main>
    </div>
  )
}
