import type { CSSProperties, ReactNode } from 'react'

interface FieldProps {
  label: string
  required?: boolean
  hint?: string
  children: ReactNode
}

export function Field({ label, required, hint, children }: FieldProps) {
  return (
    <div style={{ marginBottom: '16px' }}>
      <label style={{ display: 'block', fontSize: '13px', fontWeight: 500, color: '#0f0c1a', marginBottom: '4px' }}>
        {label}
        {required && <span style={{ color: '#DC2626' }}> *</span>}
      </label>
      {hint && (
        <p style={{ fontSize: '11px', color: '#6B6880', marginBottom: '6px' }}>{hint}</p>
      )}
      {children}
    </div>
  )
}

export const inputStyle: CSSProperties = {
  width: '100%',
  border: '1px solid #E8E6FA',
  borderRadius: '8px',
  padding: '8px 12px',
  fontSize: '14px',
  fontFamily: 'inherit',
  boxSizing: 'border-box',
}

export const textareaStyle: React.CSSProperties = {
  ...inputStyle,
  resize: 'vertical',
  minHeight: '80px',
}
