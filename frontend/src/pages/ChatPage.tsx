import { useRef, useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { sendChat, type ChatMessage } from '../api/igenie'
import RAGStatusPanel from '../components/chat/RAGStatusPanel'

interface ChatEmptyStateProps {
  onSuggestion: (text: string) => void
}

function ChatEmptyState({ onSuggestion }: ChatEmptyStateProps) {
  const suggestions = [
    'What lawful basis applies to clinical audit?',
    'Explain the 8 Caldicott Principles',
    'When is a DPIA legally required?',
  ]

  return (
    <div style={{ textAlign: 'center', paddingTop: '60px' }}>
      <div style={{ fontSize: '40px', marginBottom: '16px', opacity: 0.3 }}>🛡</div>
      <p
        style={{
          fontSize: '15px',
          fontWeight: 500,
          color: '#0f0c1a',
          marginBottom: '8px',
        }}
      >
        Ask me anything about NHS IG
      </p>
      <p style={{ fontSize: '13px', color: '#6B6880', marginBottom: '24px' }}>
        Powered by local AI · UK GDPR · NHS IG Framework · Caldicott Principles
      </p>
      <div
        style={{
          display: 'flex',
          gap: '8px',
          justifyContent: 'center',
          flexWrap: 'wrap',
        }}
      >
        {suggestions.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => onSuggestion(s)}
            style={{
              background: '#EEEDFE',
              border: '1px solid #AFA9EC',
              borderRadius: '20px',
              padding: '8px 14px',
              fontSize: '12px',
              color: '#3C3489',
              cursor: 'pointer',
            }}
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  )
}

interface MessageBubbleProps {
  message: ChatMessage
}

function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === 'user'
  const time = new Date(message.timestamp).toLocaleTimeString('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
  })

  return (
    <div
      style={{
        display: 'flex',
        gap: '10px',
        marginBottom: '16px',
        flexDirection: isUser ? 'row-reverse' : 'row',
        alignItems: 'flex-start',
      }}
    >
      <div
        style={{
          width: '28px',
          height: '28px',
          borderRadius: '50%',
          background: isUser ? '#534AB7' : '#E8E6FA',
          color: isUser ? '#fff' : '#534AB7',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '12px',
          fontWeight: 600,
          flexShrink: 0,
        }}
      >
        {isUser ? 'U' : 'AI'}
      </div>
      <div style={{ maxWidth: '75%' }}>
        <div
          style={{
            padding: '10px 14px',
            fontSize: '14px',
            lineHeight: 1.5,
            background: isUser ? '#534AB7' : '#F4F3F8',
            color: isUser ? '#fff' : '#0f0c1a',
            borderRadius: isUser ? '12px 2px 12px 12px' : '2px 12px 12px 12px',
          }}
        >
          {message.content}
        </div>
        <p style={{ fontSize: '10px', color: '#6B6880', marginTop: '4px' }}>{time}</p>
        {!isUser && (
          <div
            style={{
              fontSize: '11px',
              color: '#6B6880',
              marginTop: '4px',
              display: 'flex',
              gap: '4px',
            }}
          >
            <span>⚠</span>
            <span>
              AI-generated guidance only. Not legal advice. Review with your DPO before acting.
            </span>
          </div>
        )}
      </div>
    </div>
  )
}

function ThinkingIndicator() {
  return (
    <div style={{ display: 'flex', gap: '10px', alignItems: 'center', padding: '8px 0' }}>
      <div
        style={{
          width: '28px',
          height: '28px',
          borderRadius: '50%',
          background: '#E8E6FA',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '11px',
          color: '#534AB7',
        }}
      >
        AI
      </div>
      <span style={{ fontSize: '13px', color: '#6B6880', animation: 'pulse 1.5s infinite' }}>
        Thinking…
      </span>
    </div>
  )
}

export default function ChatPage() {
  const { token } = useAuth()
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [showSources, setShowSources] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const lastUserMessageRef = useRef('')

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  const handleSend = async (text?: string) => {
    const content = (text ?? input).trim()
    if (!token || !content || loading) return

    setError(null)
    setLoading(true)
    lastUserMessageRef.current = content

    const userMsg: ChatMessage = {
      id: crypto.randomUUID(),
      role: 'user',
      content,
      timestamp: new Date().toISOString(),
    }
    const historyForApi = messages.map(({ role, content: c }) => ({ role, content: c }))
    setMessages((prev) => [...prev, userMsg])
    setInput('')

    try {
      const { data } = await sendChat(content, historyForApi, token)
      const assistantMsg: ChatMessage = {
        id: crypto.randomUUID(),
        role: 'assistant',
        content: data.reply,
        timestamp: new Date().toISOString(),
      }
      setMessages((prev) => [...prev, assistantMsg])
    } catch {
      setError('Failed to get a response. Please retry.')
      setMessages((prev) => prev.filter((m) => m.id !== userMsg.id))
      setInput(content)
    } finally {
      setLoading(false)
    }
  }

  const handleRetry = () => {
    if (lastUserMessageRef.current) {
      handleSend(lastUserMessageRef.current)
    }
  }

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: 'calc(100vh - 120px)',
        maxWidth: '900px',
      }}
    >
      <div style={{ marginBottom: '12px' }}>
        <h1 style={{ fontSize: '22px', fontWeight: 500, color: '#534AB7' }}>
          IG Chat Assistant
        </h1>
        <p style={{ fontSize: '14px', color: '#6B6880', marginTop: '4px' }}>
          Ask questions about UK GDPR, data protection, and NHS information governance.
          Answers are grounded in cached NHS/ICO sources via RAG.
        </p>
      </div>

      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          background: '#fff',
          border: '0.5px solid #E8E6FA',
          borderRadius: '12px',
          overflow: 'hidden',
          boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
        }}
      >
        <div style={{ flex: 1, overflowY: 'auto', padding: '20px' }}>
          {messages.length === 0 && !loading && (
            <ChatEmptyState onSuggestion={(s) => handleSend(s)} />
          )}
          {messages.map((msg) => (
            <MessageBubble key={msg.id} message={msg} />
          ))}
          {loading && <ThinkingIndicator />}
          <div ref={messagesEndRef} />
        </div>

        {messages.length >= 15 && (
          <div
            style={{
              padding: '8px 20px',
              background: '#FAEEDA',
              fontSize: '11px',
              color: '#633806',
              borderTop: '0.5px solid #EF9F27',
            }}
          >
            Session history resets when you close this tab. Premium IGenie saves history
            permanently →
          </div>
        )}

        {error && (
          <div
            style={{
              padding: '8px 20px',
              background: '#FEE2E2',
              fontSize: '12px',
              color: '#991B1B',
              display: 'flex',
              gap: '8px',
              alignItems: 'center',
            }}
          >
            <span>{error}</span>
            <button
              type="button"
              onClick={handleRetry}
              style={{ textDecoration: 'underline', background: 'none', border: 'none', cursor: 'pointer', color: '#991B1B' }}
            >
              Retry
            </button>
          </div>
        )}

        <div
          style={{
            padding: '16px 20px',
            borderTop: '0.5px solid #E8E6FA',
            display: 'flex',
            gap: '8px',
            alignItems: 'flex-end',
          }}
        >
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault()
                handleSend()
              }
            }}
            placeholder="Ask about UK GDPR, Caldicott Principles, DPIAs, NHS IG…"
            rows={2}
            disabled={loading}
            style={{
              flex: 1,
              resize: 'none',
              border: '1px solid #E8E6FA',
              borderRadius: '8px',
              padding: '10px 12px',
              fontSize: '14px',
              fontFamily: 'inherit',
              outline: 'none',
            }}
          />
          <button
            type="button"
            onClick={() => handleSend()}
            disabled={!input.trim() || loading}
            style={{
              background: input.trim() && !loading ? '#534AB7' : '#EEEDFE',
              color: input.trim() && !loading ? '#fff' : '#AFA9EC',
              border: 'none',
              borderRadius: '8px',
              width: '36px',
              height: '36px',
              cursor: input.trim() && !loading ? 'pointer' : 'default',
              fontSize: '16px',
            }}
          >
            →
          </button>
        </div>

        <div
          style={{
            padding: '8px 20px',
            borderTop: '0.5px solid #E8E6FA',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: '11px',
            color: '#6B6880',
          }}
        >
          <span>RAG-grounded · Local Ollama · Not legal advice</span>
          <button
            type="button"
            onClick={() => setShowSources((v) => !v)}
            style={{
              background: 'none',
              border: 'none',
              color: '#534AB7',
              cursor: 'pointer',
              fontSize: '11px',
              textDecoration: 'underline',
            }}
          >
            {showSources ? 'Hide sources' : 'View NHS/ICO sources'}
          </button>
        </div>

        {showSources && <RAGStatusPanel />}
      </div>
    </div>
  )
}