import React from 'react'
import { X } from 'lucide-react'
import { cn } from '../../lib/utils'

const Modal = ({ 
  isOpen, 
  onClose, 
  title, 
  children, 
  variant = 'default',
  className 
}) => {
  if (!isOpen) return null

  const variantClasses = {
    default: 'max-w-md',
    confirmation: 'max-w-sm',
    settings: 'max-w-2xl',
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black bg-opacity-50" onClick={onClose} />
      <div className={cn(
        'relative bg-surface rounded-lg shadow-modal w-full animate-fade-in',
        variantClasses[variant],
        className
      )}>
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold">{title}</h2>
          <button
            onClick={onClose}
            className="text-text-secondary hover:text-text-primary"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="p-6">
          {children}
        </div>
      </div>
    </div>
  )
}

export default Modal