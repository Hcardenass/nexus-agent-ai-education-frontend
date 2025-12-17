'use client'

import { useState } from 'react'
import { X, Presentation, Loader2, CheckCircle, Download } from 'lucide-react'

interface PresentationModalProps {
  isOpen: boolean
  onClose: () => void
  currentSyllabus: string
}

export default function PresentationModal({ isOpen, onClose, currentSyllabus }: PresentationModalProps) {
  const [topic, setTopic] = useState('')
  const [numSlides, setNumSlides] = useState(10)
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedFile, setGeneratedFile] = useState<string | null>(null)
  const [error, setError] = useState('')

  if (!isOpen) return null

  const handleGenerate = async () => {
    if (!topic.trim()) {
      setError('Por favor ingresa un tema')
      return
    }

    setIsGenerating(true)
    setError('')
    setGeneratedFile(null)

    try {
      const response = await fetch('http://localhost:8000/generate/presentation', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          user_id: 101,
          topic: topic,
          num_slides: numSlides,
          syllabus_id: currentSyllabus
        }),
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.detail || 'Error al generar presentación')
      }

      const data = await response.json()
      console.log('Presentación generada:', data)
      
      setGeneratedFile(data.download_url)

    } catch (error) {
      console.error('Error:', error)
      setError(error instanceof Error ? error.message : 'Error al generar presentación')
    } finally {
      setIsGenerating(false)
    }
  }

  const handleDownload = () => {
    if (generatedFile) {
      window.open(`http://localhost:8000${generatedFile}`, '_blank')
    }
  }

  const handleClose = () => {
    setTopic('')
    setNumSlides(10)
    setGeneratedFile(null)
    setError('')
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl max-w-lg w-full p-6 relative">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg flex items-center justify-center">
              <Presentation className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              Generar Presentación
            </h2>
          </div>
          <button
            onClick={handleClose}
            className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
            disabled={isGenerating}
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {!generatedFile ? (
          <>
            {/* Form */}
            <div className="space-y-4">
              {/* Topic */}
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Tema de la Presentación
                </label>
                <input
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="Ej: Unidad 2 - Derivadas y Aplicaciones"
                  className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-400"
                  disabled={isGenerating}
                />
              </div>

              {/* Number of Slides */}
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Número de Slides: {numSlides}
                </label>
                <input
                  type="range"
                  min="5"
                  max="20"
                  value={numSlides}
                  onChange={(e) => setNumSlides(parseInt(e.target.value))}
                  className="w-full"
                  disabled={isGenerating}
                />
                <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400 mt-1">
                  <span>5 slides</span>
                  <span>20 slides</span>
                </div>
              </div>

              {/* Error */}
              {error && (
                <div className="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg text-sm text-red-700 dark:text-red-300">
                  {error}
                </div>
              )}

              {/* Info */}
              <div className="p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                <p className="text-xs text-blue-700 dark:text-blue-300">
                  <strong>Nota:</strong> La presentación se generará basándose en el contenido del sílabo actual.
                  El proceso puede tomar 15-30 segundos.
                </p>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex gap-3 mt-6">
              <button
                onClick={handleClose}
                className="flex-1 px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                disabled={isGenerating}
              >
                Cancelar
              </button>
              <button
                onClick={handleGenerate}
                className="flex-1 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-600 text-white rounded-lg hover:from-purple-600 hover:to-pink-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                disabled={isGenerating || !topic.trim()}
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Generando...
                  </>
                ) : (
                  <>
                    <Presentation className="w-4 h-4" />
                    Generar
                  </>
                )}
              </button>
            </div>
          </>
        ) : (
          /* Success State */
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-green-600 dark:text-green-400" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
              ¡Presentación Generada!
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">
              Tu presentación está lista para descargar
            </p>
            <div className="flex gap-3">
              <button
                onClick={handleClose}
                className="flex-1 px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
              >
                Cerrar
              </button>
              <button
                onClick={handleDownload}
                className="flex-1 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-600 text-white rounded-lg hover:from-purple-600 hover:to-pink-700 transition-all flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                Descargar PPTX
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
