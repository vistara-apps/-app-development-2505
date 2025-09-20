import React from 'react'
import { BarChart3, Settings, Zap, Home } from 'lucide-react'

const AppShell = ({ children, currentView, onViewChange }) => {
  const navItems = [
    { id: 'focus', label: 'Focus', icon: Home },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'integrations', label: 'Integrations', icon: Zap },
  ]

  return (
    <div className="min-h-screen bg-bg">
      {/* Navigation */}
      <nav className="border-b border-surface/50 glass">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-8">
              <div className="text-xl font-bold text-accent">FocusWave</div>
              <div className="hidden md:flex space-x-6">
                {navItems.map((item) => {
                  const Icon = item.icon
                  return (
                    <button
                      key={item.id}
                      onClick={() => onViewChange(item.id)}
                      className={`flex items-center space-x-2 px-3 py-2 rounded-md transition-colors ${
                        currentView === item.id
                          ? 'bg-accent/20 text-accent'
                          : 'text-muted hover:text-text hover:bg-surface/50'
                      }`}
                    >
                      <Icon size={16} />
                      <span>{item.label}</span>
                    </button>
                  )
                })}
              </div>
            </div>
            
            <button className="p-2 rounded-md hover:bg-surface/50 transition-colors">
              <Settings size={20} />
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {children}
      </main>

      {/* Mobile Navigation */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 glass border-t border-surface/50">
        <div className="flex items-center justify-around py-2">
          {navItems.map((item) => {
            const Icon = item.icon
            return (
              <button
                key={item.id}
                onClick={() => onViewChange(item.id)}
                className={`flex flex-col items-center space-y-1 p-3 rounded-md transition-colors ${
                  currentView === item.id
                    ? 'text-accent'
                    : 'text-muted'
                }`}
              >
                <Icon size={20} />
                <span className="text-xs">{item.label}</span>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default AppShell