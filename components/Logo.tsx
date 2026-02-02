'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'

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
  const [imageError, setImageError] = useState(false)
  
  const sizeClasses = {
    sm: 'h-8 w-auto',
    md: 'h-12 w-auto',
    lg: 'h-16 w-auto'
  }

  const logoPath = variant === 'white' 
    ? '/images/logo/Camada 3.png'
    : variant === 'icon'
    ? '/images/logo/Camada 3.png'
    : '/images/logo/Camada 3.png'

  const logoElement = (
    <div className={`${sizeClasses[size]} ${className} relative`}>
      {imageError ? (
        <span className="text-2xl font-bold text-prospere-red">PROSPERE</span>
      ) : (
        <Image
          src={logoPath}
          alt="Prospere Consórcios"
          fill
          className="object-contain"
          priority
          onError={() => setImageError(true)}
        />
      )}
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
