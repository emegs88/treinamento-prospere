'use client'

import { useState, useEffect } from 'react'
import Logo from '@/components/Logo'
import Link from 'next/link'
import { useParams, useRouter } from 'next/navigation'

// Banco de questões - será substituído por dados reais do banco
const allQuestions = [
  {
    id: 'q1',
    type: 'MULTIPLE_CHOICE',
    question: 'Em que ano o consórcio chegou ao Brasil?',
    options: ['1960', '1962', '1965', '1970'],
    correctAnswer: '1962',
    explanation: 'O consórcio chegou ao Brasil em 1962.',
    moduleId: 'mod_01',
  },
  {
    id: 'q2',
    type: 'TRUE_FALSE',
    question: 'O BACEN é responsável pela fiscalização dos consórcios.',
    correctAnswer: 'true',
    explanation: 'Sim, o Banco Central do Brasil (BACEN) fiscaliza e autoriza as administradoras de consórcio.',
    moduleId: 'mod_01',
  },
  {
    id: 'q3',
    type: 'MULTIPLE_CHOICE',
    question: 'Qual lei regulamentou os consórcios no Brasil?',
    options: ['Lei 11.795/2008', 'Lei 8.078/1990', 'Lei 10.406/2002', 'Lei 9.514/1997'],
    correctAnswer: 'Lei 11.795/2008',
    explanation: 'A Lei 11.795/2008 regulamenta os consórcios públicos e privados.',
    moduleId: 'mod_01',
  },
  {
    id: 'q4',
    type: 'MULTIPLE_CHOICE',
    question: 'O que é um Grupo de Consórcio?',
    options: [
      'Um conjunto de administradoras',
      'Um conjunto de consorciados com características similares',
      'Um tipo de financiamento',
      'Uma modalidade de seguro'
    ],
    correctAnswer: 'Um conjunto de consorciados com características similares',
    explanation: 'O Grupo é o conjunto de consorciados que participam de um mesmo consórcio, com características similares (mesmo bem, mesmo prazo, mesmo valor).',
    moduleId: 'mod_02',
  },
  {
    id: 'q5',
    type: 'TRUE_FALSE',
    question: 'Um consorciado pode ter mais de uma cota no mesmo grupo.',
    correctAnswer: 'true',
    explanation: 'Sim, um consorciado pode ter mais de uma cota no mesmo grupo. Cada cota tem direito a um bem.',
    moduleId: 'mod_02',
  },
]

// Função para embaralhar array (Fisher-Yates)
function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

export default function QuizPage() {
  const params = useParams()
  const router = useRouter()
  const moduleId = params.id as string
  const [questions, setQuestions] = useState<any[]>([])
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<string>('')
  const [showExplanation, setShowExplanation] = useState(false)
  const [score, setScore] = useState(0)
  const [answers, setAnswers] = useState<Record<number, { answer: string; isCorrect: boolean }>>({})
  const [quizCompleted, setQuizCompleted] = useState(false)
  const [nextModule, setNextModule] = useState<string | null>(null)
  const [allModules, setAllModules] = useState<any[]>([])

  useEffect(() => {
    // Filtrar questões do módulo atual e embaralhar (sem repetição)
    const moduleQuestions = allQuestions
      .filter(q => q.moduleId === moduleId)
      .map((q, index) => ({ ...q, uniqueId: `${q.id}_${index}` }))
    
    // Embaralhar para não repetir ordem
    const shuffled = shuffleArray(moduleQuestions)
    
    // Se houver menos de 5 questões, usar todas. Senão, pegar 5 aleatórias
    const selectedQuestions = shuffled.length <= 5 ? shuffled : shuffled.slice(0, 5)
    
    setQuestions(selectedQuestions)
  }, [moduleId])

  useEffect(() => {
    // Carregar lista de módulos para encontrar o próximo
    fetch('/api/modules')
      .then(res => res.json())
      .then(data => {
        setAllModules(data)
        const currentIndex = data.findIndex((m: any) => m.id === moduleId)
        if (currentIndex >= 0 && currentIndex < data.length - 1) {
          setNextModule(data[currentIndex + 1].id)
        }
      })
      .catch(() => {})
  }, [moduleId])

  if (questions.length === 0) {
    return (
      <div className="min-h-screen bg-prospere-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-prospere-red mx-auto mb-4"></div>
          <p className="text-prospere-gray-600">Carregando questões...</p>
        </div>
      </div>
    )
  }

  const question = questions[currentQuestion]
  const isLastQuestion = currentQuestion === questions.length - 1
  const totalQuestions = questions.length
  const correctAnswers = Object.values(answers).filter(a => a.isCorrect).length
  const percentage = totalQuestions > 0 ? Math.round((correctAnswers / totalQuestions) * 100) : 0

  const handleAnswer = () => {
    if (!selectedAnswer) return

    const isCorrect = selectedAnswer === question.correctAnswer
    const newScore = isCorrect ? score + 10 : score

    setAnswers({
      ...answers,
      [currentQuestion]: { answer: selectedAnswer, isCorrect },
    })
    setScore(newScore)
    setShowExplanation(true)
  }

  const handleNext = () => {
    if (isLastQuestion) {
      // Finalizar quiz
      setQuizCompleted(true)
    } else {
      setCurrentQuestion(currentQuestion + 1)
      setSelectedAnswer('')
      setShowExplanation(false)
    }
  }

  const handleGoToNextModule = () => {
    if (nextModule) {
      router.push(`/modulos/${nextModule}`)
    } else {
      router.push('/trilhas')
    }
  }

  return (
    <div className="min-h-screen bg-prospere-gray-50">
      <header className="bg-white border-b border-prospere-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Logo size="md" />
            <Link href={`/modulos/${moduleId}`} className="text-prospere-gray-700 hover:text-prospere-red transition">
              Voltar ao Módulo
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!quizCompleted ? (
          <>
            {/* Progress */}
            <div className="mb-6">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-semibold text-prospere-gray-700">
                  Questão {currentQuestion + 1} de {totalQuestions}
                </span>
                <span className="text-sm font-semibold text-prospere-red">
                  Pontos: {score}
                </span>
              </div>
              <div className="w-full bg-prospere-gray-200 rounded-full h-2">
                <div
                  className="bg-prospere-red h-2 rounded-full transition-all"
                  style={{ width: `${((currentQuestion + 1) / totalQuestions) * 100}%` }}
                />
              </div>
            </div>

        {/* Question Card */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-6">
          <h2 className="text-2xl font-bold text-prospere-black mb-6">
            {question.question}
          </h2>

          {question.type === 'MULTIPLE_CHOICE' && (
            <div className="space-y-3">
              {question.options.map((option: string, index: number) => (
                <button
                  key={index}
                  onClick={() => !showExplanation && setSelectedAnswer(option)}
                  disabled={showExplanation}
                  className={`w-full text-left p-4 rounded-lg border-2 transition ${
                    selectedAnswer === option
                      ? 'border-prospere-red bg-red-50'
                      : 'border-prospere-gray-300 hover:border-prospere-red'
                  } ${showExplanation ? 'opacity-75 cursor-not-allowed' : 'cursor-pointer'}`}
                >
                  {option}
                </button>
              ))}
            </div>
          )}

          {question.type === 'TRUE_FALSE' && (
            <div className="space-y-3">
              <button
                onClick={() => !showExplanation && setSelectedAnswer('true')}
                disabled={showExplanation}
                className={`w-full p-4 rounded-lg border-2 transition ${
                  selectedAnswer === 'true'
                    ? 'border-prospere-red bg-red-50'
                    : 'border-prospere-gray-300 hover:border-prospere-red'
                } ${showExplanation ? 'opacity-75 cursor-not-allowed' : 'cursor-pointer'}`}
              >
                Verdadeiro
              </button>
              <button
                onClick={() => !showExplanation && setSelectedAnswer('false')}
                disabled={showExplanation}
                className={`w-full p-4 rounded-lg border-2 transition ${
                  selectedAnswer === 'false'
                    ? 'border-prospere-red bg-red-50'
                    : 'border-prospere-gray-300 hover:border-prospere-red'
                } ${showExplanation ? 'opacity-75 cursor-not-allowed' : 'cursor-pointer'}`}
              >
                Falso
              </button>
            </div>
          )}

          {showExplanation && (
            <div className={`mt-6 p-4 rounded-lg ${
              answers[currentQuestion]?.isCorrect
                ? 'bg-green-50 border-2 border-green-500'
                : 'bg-red-50 border-2 border-red-500'
            }`}>
              <p className="font-semibold mb-2">
                {answers[currentQuestion]?.isCorrect ? '✅ Correto!' : '❌ Incorreto'}
              </p>
              <p className="text-sm">{question.explanation}</p>
            </div>
          )}
        </div>

            {/* Actions */}
            <div className="flex gap-4">
              {!showExplanation ? (
                <button
                  onClick={handleAnswer}
                  disabled={!selectedAnswer}
                  className="flex-1 bg-prospere-red text-white px-6 py-4 rounded-lg font-semibold hover:bg-red-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Responder
                </button>
              ) : (
                <button
                  onClick={handleNext}
                  className="flex-1 bg-prospere-red text-white px-6 py-4 rounded-lg font-semibold hover:bg-red-700 transition"
                >
                  {isLastQuestion ? 'Finalizar Quiz' : 'Próxima Questão →'}
                </button>
              )}
            </div>
          </>
        ) : (
          /* Results Screen */
          <div className="bg-white rounded-lg shadow-lg p-8 text-center">
            <div className="mb-6">
              <div className={`w-24 h-24 rounded-full mx-auto mb-4 flex items-center justify-center text-4xl font-bold ${
                percentage >= 70 ? 'bg-green-100 text-green-600' : 'bg-yellow-100 text-yellow-600'
              }`}>
                {percentage}%
              </div>
              <h2 className="text-3xl font-bold text-prospere-black mb-2">
                {percentage >= 70 ? 'Parabéns! 🎉' : 'Continue Estudando! 📚'}
              </h2>
              <p className="text-prospere-gray-600 mb-4">
                Você acertou {correctAnswers} de {totalQuestions} questões
              </p>
            </div>

            {/* Score Details */}
            <div className="bg-prospere-gray-50 rounded-lg p-6 mb-6">
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <div className="text-2xl font-bold text-prospere-red">{score}</div>
                  <div className="text-sm text-prospere-gray-600">Pontos</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-green-600">{correctAnswers}</div>
                  <div className="text-sm text-prospere-gray-600">Acertos</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-red-600">{totalQuestions - correctAnswers}</div>
                  <div className="text-sm text-prospere-gray-600">Erros</div>
                </div>
              </div>
            </div>

            {/* Review Wrong Answers */}
            {Object.values(answers).some(a => !a.isCorrect) && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6 text-left">
                <h3 className="font-semibold text-red-900 mb-2">📝 Questões para Revisar:</h3>
                <ul className="text-sm text-red-800 space-y-1">
                  {questions.map((q, idx) => {
                    if (answers[idx] && !answers[idx].isCorrect) {
                      return (
                        <li key={q.uniqueId || idx} className="flex items-start gap-2">
                          <span>•</span>
                          <span>{q.question}</span>
                        </li>
                      )
                    }
                    return null
                  })}
                </ul>
                <p className="text-xs text-red-700 mt-2">
                  Essas questões aparecerão na sua lista de revisões.
                </p>
              </div>
            )}

            {/* Actions */}
            <div className="flex gap-4">
              {nextModule ? (
                <>
                  <Link
                    href={`/modulos/${moduleId}`}
                    className="flex-1 bg-prospere-gray-200 text-prospere-black px-6 py-4 rounded-lg font-semibold hover:bg-prospere-gray-300 transition text-center"
                  >
                    Revisar Módulo
                  </Link>
                  <button
                    onClick={handleGoToNextModule}
                    className="flex-1 bg-prospere-red text-white px-6 py-4 rounded-lg font-semibold hover:bg-red-700 transition"
                  >
                    Próximo Módulo →
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href={`/modulos/${moduleId}`}
                    className="flex-1 bg-prospere-gray-200 text-prospere-black px-6 py-4 rounded-lg font-semibold hover:bg-prospere-gray-300 transition text-center"
                  >
                    Revisar Módulo
                  </Link>
                  <Link
                    href="/trilhas"
                    className="flex-1 bg-prospere-red text-white px-6 py-4 rounded-lg font-semibold hover:bg-red-700 transition text-center"
                  >
                    Ver Trilhas →
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
