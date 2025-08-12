import React from 'react'
import { cn } from '../../lib/utils'

const Input = React.forwardRef(({ className, type, ...props }, ref) => {
  return (
    <input
      type={type}
      className={cn('input', className)}
      ref={ref}
      {...props}
    />
  )
})
Input.displayName = 'Input'

const InputGroup = ({ label, error, children, className }) => {
  return (
    <div className={cn('space-y-2', className)}>
      {label && <label className="label">{label}</label>}
      {children}
      {error && <p className="text-sm text-red-600">{error}</p>}
    </div>
  )
}

export { Input, InputGroup }