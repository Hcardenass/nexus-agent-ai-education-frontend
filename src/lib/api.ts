// API Configuration
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

// Types
export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface ChatRequest {
  user_id: number;
  session_id: string;
  message: string;
}

export interface ChatResponse {
  session_id: string;
  user_message: string;
  bot_response: string;
  cached_in_redis: boolean;
  logged_in_postgres: boolean;
  rag_used: boolean;
}

export interface Syllabus {
  id: string;
  name: string;
  file: string;
}

export interface SyllabiResponse {
  syllabi: Syllabus[];
  current: string;
  total: number;
}

// API Functions
export async function sendMessage(
  userId: number,
  sessionId: string,
  message: string,
  endpoint: string = '/chat'  // Nuevo parámetro opcional
): Promise<ChatResponse> {
  const response = await fetch(`${API_URL}${endpoint}`, {  // Usar endpoint dinámico
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      user_id: userId,
      session_id: sessionId,
      message: message,
    } as ChatRequest),
  });

  if (!response.ok) {
    throw new Error(`API Error: ${response.statusText}`);
  }

  return response.json();
}

export async function getHistory(sessionId: string): Promise<ChatMessage[]> {
  const response = await fetch(`${API_URL}/history/${sessionId}`);
  
  if (!response.ok) {
    throw new Error(`API Error: ${response.statusText}`);
  }

  const data = await response.json();
  return data.history || [];
}

export async function clearHistory(sessionId: string): Promise<boolean> {
  const response = await fetch(`${API_URL}/history/${sessionId}`, {
    method: 'DELETE',
  });

  if (!response.ok) {
    throw new Error(`API Error: ${response.statusText}`);
  }

  const data = await response.json();
  return data.deleted;
}

export async function checkHealth(): Promise<any> {
  const response = await fetch(`${API_URL}/health`);
  
  if (!response.ok) {
    throw new Error(`API Error: ${response.statusText}`);
  }

  return response.json();
}

// Syllabi Management
export async function getSyllabi(): Promise<SyllabiResponse> {
  const response = await fetch(`${API_URL}/syllabi`);
  
  if (!response.ok) {
    throw new Error(`API Error: ${response.statusText}`);
  }

  return response.json();
}

export async function switchSyllabus(syllabusId: string): Promise<any> {
  const response = await fetch(`${API_URL}/syllabi/switch/${syllabusId}`, {
    method: 'POST',
  });

  if (!response.ok) {
    throw new Error(`API Error: ${response.statusText}`);
  }

  return response.json();
}
