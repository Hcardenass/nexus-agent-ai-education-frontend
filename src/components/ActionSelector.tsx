'use client'

import { FileText, Presentation, BookOpen, MessageSquare } from 'lucide-react'

interface ActionSelectorProps {
  onSelectAction: (action: 'chat' | 'presentation') => void
  selectedAction: 'chat' | 'presentation'
}

export default function ActionSelector({ onSelectAction, selectedAction }: ActionSelectorProps) {
  const actions = [
    {
      id: 'chat' as const,
      icon: MessageSquare,
      label: 'Chat Normal',
      description: 'Preguntas y respuestas',
      color: 'blue'
    },
    {
      id: 'presentation' as const,
      icon: Presentation,
      label: 'Crear Presentación',
      description: 'Genera slides PowerPoint',
      color: 'purple'
    }
  ]

  return (
    <div className="flex gap-3 mb-4">
      {actions.map((action) => {
        const Icon = action.icon
        const isSelected = selectedAction === action.id
        
        return (
          <button
            key={action.id}
            onClick={() => onSelectAction(action.id)}
            className={`
              flex-1 p-4 rounded-xl border-2 transition-all
              ${isSelected
                ? `border-${action.color}-500 bg-${action.color}-50 dark:bg-${action.color}-900/20`
                : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
              }
            `}
          >
            <div className="flex items-center gap-3">
              <div className={`
                w-10 h-10 rounded-lg flex items-center justify-center
                ${isSelected
                  ? `bg-gradient-to-br from-${action.color}-500 to-${action.color}-600`
                  : 'bg-slate-100 dark:bg-slate-800'
                }
              `}>
                <Icon className={`w-5 h-5 ${isSelected ? 'text-white' : 'text-slate-600 dark:text-slate-400'}`} />
              </div>
              <div className="text-left">
                <div className={`font-semibold text-sm ${isSelected ? `text-${action.color}-700 dark:text-${action.color}-300` : 'text-slate-900 dark:text-white'}`}>
                  {action.label}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  {action.description}
                </div>
              </div>
            </div>
          </button>
        )
      })}
    </div>
  )
}
