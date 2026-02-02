'use client'

import { useState, useEffect } from 'react'
import Logo from '@/components/Logo'
import Link from 'next/link'
import { useParams } from 'next/navigation'

export default function ModuloPage() {
  const params = useParams()
  const moduleId = params.id as string
  const [module, setModule] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<'aprender' | 'notas'>('aprender')

  useEffect(() => {
    setLoading(true)
    fetch(`/api/modules/${moduleId}`)
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch')
        return res.json()
      })
      .then(data => {
        setModule(data)
        setLoading(false)
      })
      .catch((error) => {
        console.error('Error loading module:', error)
        setModule({
          id: moduleId,
          title: 'Erro ao carregar módulo',
          description: 'Não foi possível carregar o conteúdo do módulo.',
          topics: []
        })
        setLoading(false)
      })
  }, [moduleId])

  if (loading) {
    return (
      <div className="min-h-screen bg-prospere-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-prospere-red mx-auto mb-4"></div>
          <p className="text-prospere-gray-600">Carregando módulo...</p>
        </div>
      </div>
    )
  }

  if (!module) {
    return (
      <div className="min-h-screen bg-prospere-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-prospere-black mb-4">Módulo não encontrado</h1>
          <Link href="/trilhas" className="text-prospere-red hover:underline">
            Voltar para Trilhas
          </Link>
        </div>
      </div>
    )
  }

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
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <Link href="/modulos" className="text-prospere-gray-600 hover:text-prospere-red mb-4 inline-block">
            ← Voltar para Módulos
          </Link>
          <h1 className="text-3xl font-bold text-prospere-black mb-2">{module.title}</h1>
          <p className="text-prospere-gray-600">{module.description}</p>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-lg mb-6">
          <div className="border-b border-prospere-gray-200">
            <div className="flex">
              <button
                onClick={() => setActiveTab('aprender')}
                className={`px-6 py-4 font-semibold transition ${
                  activeTab === 'aprender'
                    ? 'text-prospere-red border-b-2 border-prospere-red'
                    : 'text-prospere-gray-600 hover:text-prospere-red'
                }`}
              >
                Aprender
              </button>
              <button
                onClick={() => setActiveTab('notas')}
                className={`px-6 py-4 font-semibold transition ${
                  activeTab === 'notas'
                    ? 'text-prospere-red border-b-2 border-prospere-red'
                    : 'text-prospere-gray-600 hover:text-prospere-red'
                }`}
              >
                Notas
              </button>
            </div>
          </div>

          <div className="p-6">
            {activeTab === 'aprender' && (
              <div className="space-y-8">
                {module.topics && module.topics.length > 0 ? (
                  module.topics.map((topic: any, index: number) => {
                    // Extrair exemplos do conteúdo
                    const contentLines = topic.content.split('\n')
                    const examples: string[] = []
                    const regularContent: string[] = []
                    let inExample = false
                    
                    contentLines.forEach((line: string) => {
                      if (line.includes('**Exemplo**:') || line.includes('Exemplo:') || line.includes('**Exemplo**')) {
                        inExample = true
                        examples.push(line.replace(/\*\*Exemplo\*\*:?/g, '').trim())
                      } else if (inExample && line.trim() && !line.startsWith('**')) {
                        examples.push(line.trim())
                      } else {
                        regularContent.push(line)
                        inExample = false
                      }
                    })
                    
                    return (
                      <div key={topic.id || index} className="border-b border-prospere-gray-200 pb-8 last:border-0 last:pb-0">
                        {/* Título do Tópico */}
                        <div className="flex items-center gap-3 mb-4">
                          <div className="w-10 h-10 bg-prospere-red text-white rounded-full flex items-center justify-center font-bold text-lg flex-shrink-0">
                            {index + 1}
                          </div>
                          <h3 className="text-2xl font-bold text-prospere-black">
                            {topic.title}
                          </h3>
                        </div>
                        
                        {/* Conteúdo Principal */}
                        <div className="prose max-w-none text-prospere-gray-700 mb-6">
                          {regularContent.join('\n').split('\n\n').map((paragraph: string, pIndex: number) => {
                            if (!paragraph.trim()) return null
                            
                            // Processar markdown básico
                            const processed = paragraph.split('\n').map((line: string, lIndex: number) => {
                              // Negrito
                              let processedLine = line.replace(/\*\*(.*?)\*\*/g, '<strong class="text-prospere-black font-semibold">$1</strong>')
                              
                              // Lista
                              if (line.trim().startsWith('- ')) {
                                const content = processedLine.replace(/^- /, '')
                                return <li key={lIndex} className="ml-6 mb-2 list-disc">{content}</li>
                              }
                              
                              // Títulos
                              if (line.startsWith('**') && line.endsWith('**')) {
                                return <h4 key={lIndex} className="font-semibold text-prospere-black mt-4 mb-2" dangerouslySetInnerHTML={{ __html: processedLine }} />
                              }
                              
                              return <p key={lIndex} className="mb-3 leading-relaxed" dangerouslySetInnerHTML={{ __html: processedLine }} />
                            })
                            
                            return (
                              <div key={pIndex} className="mb-4">
                                {processed}
                              </div>
                            )
                          })}
                        </div>
                        
                        {/* Card de Exemplo */}
                        {examples.length > 0 && (
                          <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-r-lg mb-6">
                            <div className="flex items-start gap-3">
                              <div className="text-2xl">💡</div>
                              <div className="flex-1">
                                <h4 className="font-bold text-blue-900 mb-2">Exemplo Prático:</h4>
                                <div className="text-blue-800 space-y-2">
                                  {examples.map((example, exIndex) => (
                                    <p key={exIndex} className="leading-relaxed">{example}</p>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </div>
                        )}
                        
                        {/* Dica Importante */}
                        {topic.content.includes('**Importante**') && (
                          <div className="bg-yellow-50 border-l-4 border-yellow-500 p-6 rounded-r-lg">
                            <div className="flex items-start gap-3">
                              <div className="text-2xl">⚠️</div>
                              <div className="flex-1">
                                <h4 className="font-bold text-yellow-900 mb-2">Importante:</h4>
                                <p className="text-yellow-800 leading-relaxed">
                                  {topic.content.match(/\*\*Importante\*\*:?\s*(.+)/)?.[1] || 'Informação importante sobre este tópico.'}
                                </p>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    )
                  })
                ) : (
                  <div className="text-center py-12">
                    <p className="text-prospere-gray-600">Este módulo ainda não possui conteúdo disponível.</p>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'notas' && (
              <div>
                <textarea
                  className="w-full h-64 p-4 border border-prospere-gray-300 rounded-lg focus:ring-2 focus:ring-prospere-red focus:border-transparent outline-none"
                  placeholder="Adicione suas notas sobre este módulo aqui..."
                />
                <button className="mt-4 bg-prospere-red text-white px-6 py-2 rounded-lg font-semibold hover:bg-red-700 transition">
                  Salvar Notas
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-4">
          <Link
            href={`/modulos/${moduleId}/quiz`}
            className="flex-1 bg-prospere-red text-white px-6 py-4 rounded-lg font-semibold hover:bg-red-700 transition text-center"
          >
            Fazer Quiz →
          </Link>
        </div>
      </main>
    </div>
  )
}
