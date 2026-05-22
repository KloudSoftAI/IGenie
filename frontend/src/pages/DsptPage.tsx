import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { getDsptAssertions, type DsptItem } from '../api/igenie'

const DSPT_STORAGE_KEY = 'igenie_dspt_checked'

function loadCheckedState(): Record<number, boolean> {
  try {
    const saved = localStorage.getItem(DSPT_STORAGE_KEY)
    return saved ? (JSON.parse(saved) as Record<number, boolean>) : {}
  } catch {
    return {}
  }
}

export default function DsptPage() {
  const { token } = useAuth()
  const [assertions, setAssertions] = useState<DsptItem[]>([])
  const [checked, setChecked] = useState<Record<number, boolean>>(loadCheckedState)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!token) {
      setLoading(false)
      return
    }
    let cancelled = false
    getDsptAssertions(token)
      .then((r) => {
        if (!cancelled) setAssertions(r.data.assertions || [])
      })
      .catch(() => {
        if (!cancelled) setError('Failed to load DSPT standards. Please refresh the page.')
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [token])

  const toggle = (id: number) => {
    setChecked((prev) => {
      const next = { ...prev, [id]: !prev[id] }
      localStorage.setItem(DSPT_STORAGE_KEY, JSON.stringify(next))
      return next
    })
  }

  const completed = assertions.filter((a) => checked[a.id]).length

  return (
    <div style={{ maxWidth: '800px' }}>
      <div style={{ marginBottom: '20px' }}>
        <h1 style={{ fontSize: '22px', fontWeight: 500, color: '#534AB7' }}>
          DSPT Assessment
        </h1>
        <p style={{ fontSize: '14px', color: '#6B6880', marginTop: '4px' }}>
          Review the 10 mandatory National Data Guardian data security standards. Check off items
          as you review evidence — progress saves to your browser.
        </p>
      </div>

      {loading && <p style={{ fontSize: '14px', color: '#6B6880' }}>Loading checklist…</p>}
      {error && (
        <p style={{ fontSize: '14px', color: '#DC2626', marginBottom: '12px' }}>{error}</p>
      )}

      {!loading && !error && (
        <>
          <div
            style={{
              borderRadius: '8px',
              padding: '12px 16px',
              fontSize: '14px',
              fontWeight: 500,
              background: '#E1F5EE',
              color: '#0F6E56',
              marginBottom: '16px',
            }}
          >
            {completed} of {assertions.length} standards reviewed
          </div>

          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {assertions.map((item) => (
              <li
                key={item.id}
                style={{
                  background: '#fff',
                  border: '0.5px solid #E8E6FA',
                  borderRadius: '10px',
                  padding: '16px',
                  display: 'flex',
                  gap: '14px',
                  alignItems: 'flex-start',
                  boxShadow: '0 1px 2px rgba(0,0,0,0.04)',
                }}
              >
                <input
                  type="checkbox"
                  id={`dspt-${item.id}`}
                  checked={!!checked[item.id]}
                  onChange={() => toggle(item.id)}
                  style={{ marginTop: '4px', width: '16px', height: '16px', accentColor: '#1D9E75' }}
                />
                <label htmlFor={`dspt-${item.id}`} style={{ flex: 1, cursor: 'pointer' }}>
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '4px' }}>
                    <span style={{ fontWeight: 600, fontSize: '14px', color: '#0f0c1a' }}>
                      {item.id}. {item.title}
                    </span>
                    <span
                      style={{
                        fontSize: '10px',
                        padding: '2px 6px',
                        borderRadius: '4px',
                        background: '#EEEDFE',
                        color: '#534AB7',
                      }}
                    >
                      {item.category}
                    </span>
                  </div>
                  <p style={{ fontSize: '13px', color: '#6B6880', margin: '0 0 6px', lineHeight: 1.5 }}>
                    {item.description}
                  </p>
                  <p style={{ fontSize: '11px', color: '#534AB7', margin: 0 }}>
                    Evidence required: {item.evidence_required}
                  </p>
                </label>
              </li>
            ))}
          </ul>

          <p style={{ fontSize: '11px', color: '#6B6880', marginTop: '16px' }}>
            This checklist is a self-assessment aid only. Official DSPT submission is via{' '}
            <a
              href="https://www.dsptoolkit.nhs.uk/"
              target="_blank"
              rel="noreferrer"
              style={{ color: '#534AB7' }}
            >
              dsptoolkit.nhs.uk ↗
            </a>
          </p>
        </>
      )}
    </div>
  )
}
