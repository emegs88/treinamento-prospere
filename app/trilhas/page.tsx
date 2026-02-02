'use client'

import Logo from '@/components/Logo'
import Link from 'next/link'

const trilhas = [
  {
    id: 'fundamentos',
    name: 'Fundamentos',
    description: 'Introdução, conceitos básicos e parcelas',
    color: 'bg-blue-500',
    modules: 3,
    progress: 0
  },
  {
    id: 'lances',
    name: 'Lances & Contemplação',
    description: 'Tipos de lances e como funciona a contemplação',
    color: 'bg-green-500',
    modules: 2,
    progress: 0
  },
  {
    id: 'segmentos',
    name: 'Regras por Segmento',
    description: 'Auto, Imóvel, Outros bens e Serviços',
    color: 'bg-yellow-500',
    modules: 3,
    progress: 0
  },
  {
    id: 'operacao',
    name: 'Operação & Pós-venda',
    description: 'Faturamento, transferências, taxas, FGTS',
    color: 'bg-purple-500',
    modules: 8,
    progress: 0
  },
  {
    id: 'compliance',
    name: 'Compliance',
    description: 'Vedações ao representante',
    color: 'bg-red-500',
    modules: 1,
    progress: 0
  },
]

export default function TrilhasPage() {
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
              <Link href="/revisoes" className="text-prospere-gray-700 hover:text-prospere-red transition">
                Revisões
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
            Trilhas de Aprendizado
          </h1>
          <p className="text-prospere-gray-600">
            Escolha uma trilha para começar seu treinamento
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {trilhas.map((trilha) => (
            <Link
              key={trilha.id}
              href={`/modulos?trilha=${trilha.id}`}
              className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition cursor-pointer border-2 border-transparent hover:border-prospere-red"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className={`w-16 h-16 ${trilha.color} rounded-lg flex items-center justify-center text-white font-bold text-2xl`}>
                  {trilha.name[0]}
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-prospere-black">{trilha.name}</h3>
                  <p className="text-sm text-prospere-gray-600">{trilha.modules} módulos</p>
                </div>
              </div>
              <p className="text-prospere-gray-700 mb-4">{trilha.description}</p>
              <div className="w-full bg-prospere-gray-200 rounded-full h-3 mb-2">
                <div
                  className={`${trilha.color} h-3 rounded-full transition-all`}
                  style={{ width: `${trilha.progress}%` }}
                />
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-prospere-gray-600">{trilha.progress}% concluído</span>
                <span className="text-prospere-red font-semibold">Começar →</span>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  )
}
