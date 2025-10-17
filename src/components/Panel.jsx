import React from 'react'

export default function Panel({ children, className = '' }) {
  return <div className={`glass rounded-xl p-6 shadow-glass ${className}`}>{children}</div>
}
