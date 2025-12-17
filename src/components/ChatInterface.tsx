'use client';

import { useState, useRef, useEffect } from 'react';
import { Bot, User, Send, Trash2, Loader2, BookOpen, Plus, Presentation } from 'lucide-react';
import { cn } from '@/lib/utils';
import { sendMessage, clearHistory, getSyllabi, switchSyllabus, type ChatMessage, type Syllabus } from '@/lib/api';
import UploadSyllabusModal from './UploadSyllabusModal';
import PresentationModal from './PresentationModal';

export default function ChatInterface() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [sessionId] = useState(() => `session_${Date.now()}`);
  const [syllabi, setSyllabi] = useState<Syllabus[]>([]);
  const [currentSyllabus, setCurrentSyllabus] = useState<string>('');
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [isPresentationModalOpen, setIsPresentationModalOpen] = useState(false);
  const [selectedModel, setSelectedModel] = useState<'standard' | 'tuned'>('standard');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Load syllabi on mount
  const loadSyllabi = async () => {
    try {
      const data = await getSyllabi();
      setSyllabi(data.syllabi);
      setCurrentSyllabus(data.current);
    } catch (error) {
      console.error('Error loading syllabi:', error);
    }
  };

  useEffect(() => {
    loadSyllabi();
  }, []);

  // Handle upload success
  const handleUploadSuccess = async () => {
    await loadSyllabi(); // Reload syllabi list
  };

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    
    // Add user message
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      // Determinar endpoint según modelo seleccionado
      const endpoint = selectedModel === 'tuned' ? '/chat-tuned' : '/chat';
      // HuggingFace usa el mismo endpoint /chat, solo cambia el LLM_PROVIDER en backend
      
      const response = await sendMessage(101, sessionId, userMessage, endpoint);
      
      // Add bot response
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: response.bot_response 
      }]);
    } catch (error) {
      console.error('Error sending message:', error);
      
      // Mensaje de error específico según el modelo
      const errorMsg = selectedModel === 'tuned'
        ? '⚠️ El modelo LoRA no está disponible. Intenta con el modelo estándar o verifica que el backend esté corriendo.'
        : '❌ Error al conectar con el servidor. Verifica que el backend esté corriendo en http://localhost:8000';
      
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: errorMsg
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClear = async () => {
    try {
      await clearHistory(sessionId);
      setMessages([]);
    } catch (error) {
      console.error('Error clearing history:', error);
    }
  };

  const handleSyllabusChange = async (syllabusId: string) => {
    try {
      await switchSyllabus(syllabusId);
      setCurrentSyllabus(syllabusId);
      // Optionally clear messages when switching
      setMessages([]);
    } catch (error) {
      console.error('Error switching syllabus:', error);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      {/* Header */}
      <header className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 shadow-sm">
        {/* Logo Section - Top Left */}
        <div className="px-6 py-3 border-b border-slate-100 dark:border-slate-700/50">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
              <Bot className="w-7 h-7 text-white" />
            </div>
            <div className="flex flex-col">
              <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                Edu-Nexus
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Asistente Virtual Educativo
              </p>
            </div>
          </div>
        </div>
        
        {/* Controls Section - Centered */}
        <div className="px-6 py-3">
          <div className="max-w-4xl mx-auto flex items-center justify-center gap-3 flex-wrap">
            {/* Syllabus Selector */}
            {syllabi.length > 0 && (
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-slate-500 dark:text-slate-400" />
                <select
                  value={currentSyllabus}
                  onChange={(e) => handleSyllabusChange(e.target.value)}
                  className="px-3 py-2 text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900 dark:text-white cursor-pointer"
                >
                  {syllabi.map((syllabus) => (
                    <option key={syllabus.id} value={syllabus.id}>
                      {syllabus.name}
                    </option>
                  ))}
                </select>
              </div>
            )}
            
            {/* Model Selector */}
            <div className="flex items-center gap-2 px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg">
              <span className="text-xs font-medium text-slate-600 dark:text-slate-400">Modelo:</span>
              <select
                value={selectedModel}
                onChange={(e) => setSelectedModel(e.target.value as 'standard' | 'tuned')}
                className="text-sm bg-transparent border-none focus:outline-none focus:ring-0 text-slate-700 dark:text-slate-300 cursor-pointer font-medium [&>option]:bg-white [&>option]:dark:bg-slate-800 [&>option]:text-slate-900 [&>option]:dark:text-slate-100"
              >
                <option value="standard">Estándar (Gemini 2.5 Flash)</option>
                <option value="tuned">LoRA Pedagógico (Llama-3.2-1B)</option>
              </select>
              {selectedModel === 'tuned' && (
                <span className="text-xs px-2 py-0.5 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded">
                  🔧
                </span>
              )}
            </div>
            
            {/* Presentation Button */}
            <button
              onClick={() => setIsPresentationModalOpen(true)}
              className="px-4 py-2 text-sm font-medium bg-gradient-to-r from-purple-500 to-pink-600 text-white hover:from-purple-600 hover:to-pink-700 rounded-lg transition-all flex items-center gap-2"
              title="Generar presentación PowerPoint"
            >
              <Presentation className="w-4 h-4" />
              <span className="hidden sm:inline">Presentación</span>
            </button>
            
            {/* Upload Button */}
            <button
              onClick={() => setIsUploadModalOpen(true)}
              className="px-4 py-2 text-sm font-medium bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:from-blue-600 hover:to-purple-700 rounded-lg transition-all flex items-center gap-2"
              title="Agregar nuevo sílabo"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">Agregar Sílabo</span>
            </button>
            
            <button
              onClick={handleClear}
              className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors flex items-center gap-2"
            >
              <Trash2 className="w-4 h-4" />
              <span className="hidden sm:inline">Limpiar</span>
            </button>
          </div>
        </div>
      </header>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-6">
        <div className="max-w-4xl mx-auto space-y-6">
          {messages.length === 0 && (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Bot className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                ¡Hola! Soy tu asistente educativo
              </h2>
              <p className="text-slate-600 dark:text-slate-400 max-w-md mx-auto">
                Puedo ayudarte a crear rúbricas, exámenes, planes de clase y más,
                basándome en tu sílabo. ¿En qué te ayudo hoy?
              </p>
              <div className="mt-6 flex flex-wrap gap-2 justify-center">
                <button
                  onClick={() => setInput('Genera una rúbrica para evaluar la unidad 1')}
                  className="px-4 py-2 text-sm bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                >
                  Generar rúbrica
                </button>
                <button
                  onClick={() => setInput('Crea un examen sobre la unidad 2')}
                  className="px-4 py-2 text-sm bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                >
                  Crear examen
                </button>
                <button
                  onClick={() => setInput('¿Cuáles son las unidades del curso?')}
                  className="px-4 py-2 text-sm bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                >
                  Ver unidades
                </button>
              </div>
            </div>
          )}

          {messages.map((message, index) => (
            <div
              key={index}
              className={cn(
                'flex gap-3',
                message.role === 'user' ? 'justify-end' : 'justify-start'
              )}
            >
              {message.role === 'assistant' && (
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Bot className="w-5 h-5 text-white" />
                </div>
              )}
              <div
                className={cn(
                  'max-w-[70%] rounded-2xl px-4 py-3 shadow-sm',
                  message.role === 'user'
                    ? 'bg-gradient-to-br from-blue-500 to-purple-600 text-white'
                    : 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700'
                )}
              >
                <p className="whitespace-pre-wrap text-sm leading-relaxed">
                  {message.content}
                </p>
              </div>
              {message.role === 'user' && (
                <div className="w-8 h-8 bg-slate-300 dark:bg-slate-700 rounded-lg flex items-center justify-center flex-shrink-0">
                  <User className="w-5 h-5 text-slate-600 dark:text-slate-300" />
                </div>
              )}
            </div>
          ))}

          {isLoading && (
            <div className="flex gap-3 justify-start">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div className="bg-white dark:bg-slate-800 rounded-2xl px-4 py-3 shadow-sm border border-slate-200 dark:border-slate-700">
                <Loader2 className="w-5 h-5 animate-spin text-blue-500" />
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input */}
      <div className="bg-white dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700 px-4 py-4 shadow-lg">
        <div className="max-w-4xl mx-auto flex gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Escribe tu pregunta..."
            disabled={isLoading}
            className="flex-1 px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 disabled:opacity-50 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="px-6 py-3 bg-gradient-to-br from-blue-500 to-purple-600 text-white rounded-xl hover:from-blue-600 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md hover:shadow-lg flex items-center gap-2 font-medium"
          >
            {isLoading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <Send className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Upload Modal */}
      <UploadSyllabusModal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
        onSuccess={handleUploadSuccess}
      />

      {/* Presentation Modal */}
      <PresentationModal
        isOpen={isPresentationModalOpen}
        onClose={() => setIsPresentationModalOpen(false)}
        currentSyllabus={currentSyllabus}
      />
    </div>
  );
}
