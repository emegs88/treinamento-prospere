'use client'

import Logo from '@/components/Logo'
import Link from 'next/link'

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-prospere-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-prospere-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Logo size="md" />
            <nav className="flex items-center gap-6">
              <Link href="/trilhas" className="text-prospere-gray-700 hover:text-prospere-red transition">
                Trilhas
              </Link>
              <Link href="/revisoes" className="text-prospere-gray-700 hover:text-prospere-red transition">
                Revisões
              </Link>
              <Link href="/notas" className="text-prospere-gray-700 hover:text-prospere-red transition">
                Notas
              </Link>
              <button className="text-prospere-gray-700 hover:text-prospere-red transition">
                Sair
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-prospere-black mb-2">
            Bem-vindo ao Treinamento
          </h1>
          <p className="text-prospere-gray-600">
            Continue seu aprendizado sobre consórcios
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="text-prospere-gray-600 text-sm mb-1">Nível</div>
            <div className="text-3xl font-bold text-prospere-red">1</div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="text-prospere-gray-600 text-sm mb-1">Pontos</div>
            <div className="text-3xl font-bold text-prospere-red">0</div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="text-prospere-gray-600 text-sm mb-1">Progresso</div>
            <div className="text-3xl font-bold text-prospere-red">0%</div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="text-prospere-gray-600 text-sm mb-1">Badges</div>
            <div className="text-3xl font-bold text-prospere-red">0</div>
          </div>
        </div>

        {/* Trilhas */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-prospere-black mb-4">Trilhas de Aprendizado</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: 'Fundamentos', color: 'bg-blue-500', progress: 0 },
              { name: 'Lances & Contemplação', color: 'bg-green-500', progress: 0 },
              { name: 'Regras por Segmento', color: 'bg-yellow-500', progress: 0 },
              { name: 'Operação & Pós-venda', color: 'bg-purple-500', progress: 0 },
              { name: 'Compliance', color: 'bg-red-500', progress: 0 },
            ].map((trilha) => (
              <Link
                key={trilha.name}
                href="/trilhas"
                className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition cursor-pointer"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className={`w-12 h-12 ${trilha.color} rounded-lg flex items-center justify-center text-white font-bold`}>
                    {trilha.name[0]}
                  </div>
                  <h3 className="text-lg font-semibold text-prospere-black">{trilha.name}</h3>
                </div>
                <div className="w-full bg-prospere-gray-200 rounded-full h-2">
                  <div
                    className={`${trilha.color} h-2 rounded-full`}
                    style={{ width: `${trilha.progress}%` }}
                  />
                </div>
                <p className="text-sm text-prospere-gray-600 mt-2">{trilha.progress}% concluído</p>
              </Link>
            ))}
          </div>
        </div>

        {/* Revisões Pendentes */}
        <div>
          <h2 className="text-2xl font-bold text-prospere-black mb-4">Revisões Pendentes</h2>
          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-prospere-gray-600">
              Você não tem revisões pendentes no momento.
            </p>
            <p className="text-sm text-prospere-gray-500 mt-2">
              As revisões aparecerão aqui quando você errar questões nos quizzes.
            </p>
          </div>
        </div>
      </main>
    </div>
  )
}
