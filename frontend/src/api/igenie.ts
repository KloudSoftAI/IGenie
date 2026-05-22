import axios from 'axios'

const api = axios.create({ baseURL: import.meta.env.VITE_API_BASE_URL || '' })

export interface Message {
  role: 'user' | 'assistant'
  content: string
}

export interface ChatMessage extends Message {
  id: string
  timestamp: string
}

export interface ChatResponse {
  reply: string
  history_truncated: boolean
}

export interface DpiaStepResponse {
  step: number
  title: string
  content: string | null
  locked: boolean
  lock_reason: string | null
}

export interface DsaPreviewResponse {
  content: string
  read_only: boolean
}

export interface DsptItem {
  id: number
  title: string
  description: string
  evidence_required: string
  category: string
}

export interface DsptAssertionsResponse {
  assertions: DsptItem[]
}

export interface RagSourceSummary {
  id: string
  title: string
  authority: string
  url: string
}

export interface RagStatusResponse {
  sources_count: number
  cache_exists: boolean
  cache_stale: boolean
  refreshed_at: string | null
  sources: RagSourceSummary[]
}

export const login = (username: string, password: string) =>
  api.post<{ access_token: string; token_type: string }>('/api/auth/login', {
    username,
    password,
  })

export const sendChat = (message: string, history: Message[], token: string) =>
  api.post<ChatResponse>(
    '/api/chat',
    { message, history },
    { headers: { Authorization: `Bearer ${token}` } },
  )

export const getDpiaStep = (step: number, token: string) =>
  api.get<DpiaStepResponse>(`/api/dpia/step/${step}`, {
    headers: { Authorization: `Bearer ${token}` },
  })

export const getDsaPreview = (token: string) =>
  api.get<DsaPreviewResponse>('/api/dsa/preview', {
    headers: { Authorization: `Bearer ${token}` },
  })

export const getDsptAssertions = (token: string) =>
  api.get<DsptAssertionsResponse>('/api/dspt/assertions', {
    headers: { Authorization: `Bearer ${token}` },
  })

export const getRagStatus = () => api.get<RagStatusResponse>('/api/rag/status')

export const refreshRagCache = () => api.post<{ message: string }>('/api/rag/refresh')
