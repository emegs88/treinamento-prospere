'use client'

import { useState, useEffect } from 'react'
import Logo from '@/components/Logo'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'

const modulesData = [
  { id: 'mod_01', code: 'INTRO', title: 'Introdução e Base Legal', track: 'fundamentos', order: 1 },
  { id: 'mod_02', code: 'CONCEITOS', title: 'Conceitos Fundamentais', track: 'fundamentos', order: 2 },
  { id: 'mod_03', code: 'PARCELAS', title: 'Parcelas e Composição', track: 'fundamentos', order: 3 },
  { id: 'mod_04', code: 'LANCES', title: 'Lances: Conceito e Tipos', track: 'lances', order: 4 },
  { id: 'mod_05', code: 'CONTEMPLACAO', title: 'Contemplação', track: 'lances', order: 5 },
  { id: 'mod_06', code: 'AUTO', title: 'Segmento Auto', track: 'segmentos', order: 6 },
  { id: 'mod_07', code: 'IMOVEL', title: 'Segmento Imóvel', track: 'segmentos', order: 7 },
  { id: 'mod_08', code: 'OUTROS', title: 'Outros Bens e Serviços', track: 'segmentos', order: 8 },
  { id: 'mod_09', code: 'INDICES', title: 'Índices de Correção', track: 'operacao', order: 9 },
  { id: 'mod_10', code: 'OPCOES', title: 'Opções Adicionais', track: 'operacao', order: 10 },
  { id: 'mod_11', code: 'FATURAMENTO', title: 'Faturamento e Análise', track: 'operacao', order: 11 },
  { id: 'mod_12', code: 'TRANSFERENCIA', title: 'Transferência de Cotas', track: 'operacao', order: 12 },
  { id: 'mod_13', code: 'SUBSTITUICAO', title: 'Substituição de Bens e Garantia', track: 'operacao', order: 13 },
  { id: 'mod_14', code: 'TAXAS', title: 'Taxas e Custos', track: 'operacao', order: 14 },
  { id: 'mod_15', code: 'LANCE_CREDITO', title: 'Lances e Crédito', track: 'operacao', order: 15 },
  { id: 'mod_16', code: 'FGTS', title: 'FGTS', track: 'operacao', order: 16 },
  { id: 'mod_17', code: 'QUITACAO', title: 'Quitação de Financiamento', track: 'operacao', order: 17 },
  { id: 'mod_18', code: 'DESISTENCIA', title: 'Desistência e Inadimplência', track: 'operacao', order: 18 },
  { id: 'mod_19', code: 'VEDACOES', title: 'Vedações ao Representante', track: 'compliance', order: 19 },
]

const trackColors: Record<string, string> = {
  fundamentos: 'bg-blue-500',
  lances: 'bg-green-500',
  segmentos: 'bg-yellow-500',
  operacao: 'bg-purple-500',
  compliance: 'bg-red-500',
}

export default function ModulosPage() {
  const searchParams = useSearchParams()
  const trilhaFilter = searchParams.get('trilha')
  const [modules, setModules] = useState(modulesData)

  useEffect(() => {
    if (trilhaFilter) {
      setModules(modulesData.filter(m => m.track === trilhaFilter))
    } else {
      setModules(modulesData)
    }
  }, [trilhaFilter])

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
          <Link href="/trilhas" className="text-prospere-gray-600 hover:text-prospere-red mb-4 inline-block">
            ← Voltar para Trilhas
          </Link>
          <h1 className="text-3xl font-bold text-prospere-black mb-2">
            {trilhaFilter ? `Módulos - ${modules[0]?.track || ''}` : 'Todos os Módulos'}
          </h1>
          <p className="text-prospere-gray-600">
            Escolha um módulo para começar a estudar
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {modules.map((module) => (
            <Link
              key={module.id}
              href={`/modulos/${module.id}`}
              className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition cursor-pointer border-2 border-transparent hover:border-prospere-red"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className={`w-12 h-12 ${trackColors[module.track]} rounded-lg flex items-center justify-center text-white font-bold flex-shrink-0`}>
                  {module.order}
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-prospere-black mb-1">{module.title}</h3>
                  <p className="text-sm text-prospere-gray-600">Código: {module.code}</p>
                </div>
              </div>
              <div className="flex items-center justify-between mt-4">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold text-white ${trackColors[module.track]}`}>
                  {module.track}
                </span>
                <span className="text-prospere-red font-semibold">Estudar →</span>
              </div>
            </Link>
          ))}
        </div>

        {modules.length === 0 && (
          <div className="text-center py-12">
            <p className="text-prospere-gray-600">Nenhum módulo encontrado para esta trilha.</p>
            <Link href="/trilhas" className="text-prospere-red hover:underline mt-4 inline-block">
              Ver todas as trilhas
            </Link>
          </div>
        )}
      </main>
    </div>
  )
}
