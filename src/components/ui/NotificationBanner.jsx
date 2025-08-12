import React from 'react'
import { AlertCircle, CheckCircle, Info, X } from 'lucide-react'
import { cn } from '../../lib/utils'

const NotificationBanner = ({ 
  type = 'info', 
  title, 
  message, 
  onClose, 
  className 
}) => {
  const icons = {
    info: Info,
    warning: AlertCircle,
    success: CheckCircle,
  }

  const variantClasses = {
    info: 'notification-info',
    warning: 'notification-warning',
    success: 'notification-success',
  }

  const Icon = icons[type]

  return (
    <div className={cn(variantClasses[type], className)}>
      <div className="flex">
        <div className="flex-shrink-0">
          <Icon className="h-5 w-5" />
        </div>
        <div className="ml-3 flex-1">
          {title && <h3 className="text-sm font-medium">{title}</h3>}
          {message && (
            <div className={cn('text-sm', title && 'mt-1')}>
              {message}
            </div>
          )}
        </div>
        {onClose && (
          <div className="ml-auto pl-3">
            <div className="-mx-1.5 -my-1.5">
              <button
                onClick={onClose}
                className="inline-flex rounded-md p-1.5 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-offset-2"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default NotificationBanner