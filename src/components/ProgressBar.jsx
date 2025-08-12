import React from 'react'
import { cn } from '../lib/utils'

const ProgressBar = ({ value, max, className, showLabel = true, color = 'primary' }) => {
  const percentage = Math.min((value / max) * 100, 100)
  
  const colorClasses = {
    primary: 'bg-primary',
    accent: 'bg-accent',
    warning: 'bg-yellow-500',
    danger: 'bg-red-500',
  }

  return (
    <div className={cn('w-full', className)}>
      <div className="flex justify-between items-center mb-2">
        {showLabel && (
          <span className="text-sm text-text-secondary">
            {value.toLocaleString()} / {max.toLocaleString()}
          </span>
        )}
        <span className="text-sm text-text-secondary">
          {percentage.toFixed(1)}%
        </span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className={cn('h-2 rounded-full transition-all duration-300', colorClasses[color])}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  )
}

export default ProgressBar