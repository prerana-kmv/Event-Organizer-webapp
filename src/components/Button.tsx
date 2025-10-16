import React from 'react'

type ButtonProps = { 
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'sm' | 'md'
  disabled?: boolean
  onClick?: () => void
  children: React.ReactNode
  className?: string
  type?: 'button' | 'submit' | 'reset'
}

export default function Button({ variant = 'primary', size = 'md', disabled, onClick, children, className = '', type = 'button' }: ButtonProps) {
  const base = 'rounded-md font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed'
  const sizes = { sm: 'px-3 py-1 text-sm', md: 'px-4 py-2 text-base' }
  const variants = {
    primary: 'bg-gradient-to-br from-primaryStart to-primaryEnd text-white hover:brightness-110',
    secondary: 'bg-white/10 text-white hover:bg-white/15',
    ghost: 'bg-transparent text-slate-300 hover:bg-white/5'
  }
  return (
    <button type={type} disabled={disabled} onClick={onClick} className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}>
      {children}
    </button>
  )
}
