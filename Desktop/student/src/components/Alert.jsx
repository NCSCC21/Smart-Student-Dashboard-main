import React from 'react'

export default function Alert({ type = 'info', title, message, onClose }) {
  const colors = {
    success: 'bg-green-100 border-green-400 text-green-700',
    error: 'bg-red-100 border-red-400 text-red-700',
    warning: 'bg-yellow-100 border-yellow-400 text-yellow-700',
    info: 'bg-blue-100 border-blue-400 text-blue-700',
  }

  return (
    <div className={`border-l-4 p-4 mb-4 ${colors[type]}`}>
      <div className="flex justify-between items-start">
        <div>
          {title && <p className="font-bold">{title}</p>}
          {message && <p className="text-sm">{message}</p>}
        </div>
        {onClose && (
          <button onClick={onClose} className="text-xl font-bold">
            ×
          </button>
        )}
      </div>
    </div>
  )
}
