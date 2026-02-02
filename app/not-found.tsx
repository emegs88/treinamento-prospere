import Link from 'next/link'
import Logo from '@/components/Logo'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-prospere-gray-50 flex items-center justify-center p-4">
      <div className="text-center">
        <Logo size="lg" className="mx-auto mb-8" />
        <h1 className="text-9xl font-bold text-prospere-red mb-4">404</h1>
        <h2 className="text-2xl font-semibold text-prospere-black mb-4">
          Página não encontrada
        </h2>
        <p className="text-prospere-gray-600 mb-8 max-w-md mx-auto">
          A página que você está procurando não existe ou foi movida.
        </p>
        <div className="flex gap-4 justify-center">
          <Link
            href="/dashboard"
            className="bg-prospere-red text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition"
          >
            Ir para Dashboard
          </Link>
          <Link
            href="/trilhas"
            className="bg-prospere-gray-200 text-prospere-black px-6 py-3 rounded-lg font-semibold hover:bg-prospere-gray-300 transition"
          >
            Ver Trilhas
          </Link>
        </div>
      </div>
    </div>
  )
}
