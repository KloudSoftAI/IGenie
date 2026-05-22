import { useEffect, useState } from 'react'
import { getRagStatus, refreshRagCache, type RagStatusResponse } from '../../api/igenie'

export default function RAGStatusPanel() {
  const [status, setStatus] = useState<RagStatusResponse | null>(null)
  const [refreshing, setRefreshing] = useState(false)

  const loadStatus = () => getRagStatus().then((r) => setStatus(r.data))

  useEffect(() => {
    loadStatus().catch(() => setStatus(null))
  }, [])

  const triggerRefresh = async () => {
    setRefreshing(true)
    try {
      await refreshRagCache()
      setTimeout(() => {
        loadStatus().finally(() => setRefreshing(false))
      }, 3000)
    } catch {
      setRefreshing(false)
    }
  }

  return (
    <div
      className="border-t bg-white"
      style={{ borderColor: '#E8E6FA', padding: '16px', fontSize: '12px' }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          marginBottom: '12px',
          alignItems: 'center',
        }}
      >
        <span style={{ fontWeight: 500, color: '#534AB7' }}>NHS/ICO Knowledge Sources</span>
        <button
          type="button"
          onClick={triggerRefresh}
          disabled={refreshing}
          style={{
            fontSize: '11px',
            padding: '4px 10px',
            borderRadius: '6px',
            border: '1px solid #AFA9EC',
            background: refreshing ? '#EEEDFE' : '#fff',
            color: '#534AB7',
            cursor: refreshing ? 'default' : 'pointer',
          }}
        >
          {refreshing ? 'Refreshing…' : '↻ Refresh sources'}
        </button>
      </div>
      <p style={{ color: '#6B6880', marginBottom: '10px' }}>
        Last refreshed:{' '}
        {status?.refreshed_at
          ? new Date(status.refreshed_at).toLocaleDateString('en-GB')
          : 'Never — click refresh'}
        {status?.cache_stale && ' · ⚠ Cache is stale (&gt;30 days)'}
      </p>
      <div style={{ fontSize: '11px', maxHeight: '160px', overflowY: 'auto' }}>
        {status?.sources?.map((s) => (
          <div
            key={s.id}
            style={{
              padding: '4px 0',
              borderBottom: '0.5px solid #E8E6FA',
              display: 'flex',
              gap: '8px',
            }}
          >
            <span style={{ color: '#6B6880', minWidth: '80px' }}>{s.authority}</span>
            <a
              href={s.url}
              target="_blank"
              rel="noreferrer"
              style={{ color: '#534AB7', textDecoration: 'none' }}
            >
              {s.title}
            </a>
          </div>
        ))}
      </div>
    </div>
  )
}
