import React, { useState } from 'react'
import { cn } from '../../lib/utils'

const Tabs = ({ defaultValue, children, className, variant = 'default' }) => {
  const [activeTab, setActiveTab] = useState(defaultValue)

  const variantClasses = {
    default: 'border-b border-gray-200',
    vertical: 'flex space-x-8',
  }

  return (
    <div className={cn(variantClasses[variant], className)}>
      {React.Children.map(children, child =>
        React.cloneElement(child, { activeTab, setActiveTab })
      )}
    </div>
  )
}

const TabsList = ({ children, activeTab, setActiveTab, className }) => {
  return (
    <div className={cn('flex space-x-1', className)}>
      {React.Children.map(children, child =>
        React.cloneElement(child, { activeTab, setActiveTab })
      )}
    </div>
  )
}

const TabsTrigger = ({ value, children, activeTab, setActiveTab, className }) => {
  const isActive = activeTab === value
  
  return (
    <button
      onClick={() => setActiveTab(value)}
      className={cn(
        'px-4 py-2 text-sm font-medium rounded-md transition-colors',
        isActive
          ? 'bg-primary text-white'
          : 'text-text-secondary hover:text-text-primary hover:bg-gray-100',
        className
      )}
    >
      {children}
    </button>
  )
}

const TabsContent = ({ value, children, activeTab, className }) => {
  if (activeTab !== value) return null

  return (
    <div className={cn('animate-fade-in', className)}>
      {children}
    </div>
  )
}

export { Tabs, TabsList, TabsTrigger, TabsContent }