import Image from 'next/image'
import Link from 'next/link'

interface LogoProps {
  variant?: 'default' | 'white' | 'icon'
  size?: 'sm' | 'md' | 'lg'
  className?: string
  href?: string
}

export default function Logo({ 
  variant = 'default', 
  size = 'md',
  className = '',
  href = '/dashboard'
}: LogoProps) {
  const sizeClasses = {
    sm: 'h-8 w-auto',
    md: 'h-12 w-auto',
    lg: 'h-16 w-auto'
  }

  const logoPath = variant === 'white' 
    ? '/images/logo/logo-white.svg'
    : variant === 'icon'
    ? '/images/logo/logo-icon.svg'
    : '/images/logo/logo.svg'

  const logoElement = (
    <div className={`${sizeClasses[size]} ${className} relative`}>
      <Image
        src={logoPath}
        alt="Prospere Consórcios"
        fill
        className="object-contain"
        priority
        onError={(e) => {
          // Fallback se a imagem não existir
          const target = e.target as HTMLImageElement
          target.style.display = 'none'
          if (target.parentElement) {
            target.parentElement.innerHTML = `
              <span class="text-2xl font-bold text-prospere-red">PROSPERE</span>
            `
          }
        }}
      />
    </div>
  )

  if (href) {
    return (
      <Link href={href} className="inline-block">
        {logoElement}
      </Link>
    )
  }

  return logoElement
}
