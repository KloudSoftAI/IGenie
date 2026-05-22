import type { DpiaStep5Data } from '../../types/dpia'
import { Field, inputStyle, textareaStyle } from './Field'
import { DPIAApprovalBanner } from './DPIAApprovalBanner'

interface Props {
  data: DpiaStep5Data
  onChange: (field: keyof DpiaStep5Data, value: string) => void
  onCopyComplete: () => void
  canComplete: boolean
}

const YES_NO = ['Yes', 'No', 'Not yet determined']

export function DPIAStep5({ data, onChange, onCopyComplete, canComplete }: Props) {
  return (
    <div>
      <Field label="DPO consultation date">
        <input
          type="date"
          value={data.dpo_consultation_date}
          onChange={(e) => onChange('dpo_consultation_date', e.target.value)}
          style={inputStyle}
        />
      </Field>

      <Field label="DPO comments">
        <textarea
          rows={3}
          value={data.dpo_comments}
          onChange={(e) => onChange('dpo_comments', e.target.value)}
          style={textareaStyle}
        />
      </Field>

      <Field label="Data subject consultation undertaken?">
        <div style={{ display: 'flex', gap: '12px' }}>
          {YES_NO.map((opt) => (
            <label key={opt} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px' }}>
              <input
                type="radio"
                name="data_subject_consultation"
                checked={data.data_subject_consultation === opt}
                onChange={() => onChange('data_subject_consultation', opt)}
              />
              {opt}
            </label>
          ))}
        </div>
      </Field>

      <Field label="ICO prior consultation required?">
        <div style={{ display: 'flex', gap: '12px' }}>
          {YES_NO.map((opt) => (
            <label key={opt} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px' }}>
              <input
                type="radio"
                name="ico_prior_consultation"
                checked={data.ico_prior_consultation === opt}
                onChange={() => onChange('ico_prior_consultation', opt)}
              />
              {opt}
            </label>
          ))}
        </div>
      </Field>

      <Field label="Sign-off name" required>
        <input
          type="text"
          value={data.signoff_name}
          onChange={(e) => onChange('signoff_name', e.target.value)}
          style={inputStyle}
        />
      </Field>

      <Field label="Sign-off role" required>
        <input
          type="text"
          value={data.signoff_role}
          onChange={(e) => onChange('signoff_role', e.target.value)}
          placeholder="e.g. DPO, IG Lead, Caldicott Guardian"
          style={inputStyle}
        />
      </Field>

      <Field label="Sign-off date">
        <input
          type="date"
          value={data.signoff_date}
          onChange={(e) => onChange('signoff_date', e.target.value)}
          style={inputStyle}
        />
      </Field>

      <Field label="Version number">
        <input
          type="text"
          value={data.version_number}
          onChange={(e) => onChange('version_number', e.target.value)}
          style={inputStyle}
        />
      </Field>

      <Field label="Review date">
        <input
          type="date"
          value={data.review_date}
          onChange={(e) => onChange('review_date', e.target.value)}
          style={inputStyle}
        />
      </Field>

      {canComplete && (
        <div
          style={{
            background: '#E1F5EE',
            border: '1px solid #1D9E75',
            borderRadius: '10px',
            padding: '16px',
            marginTop: '16px',
          }}
        >
          <p style={{ fontSize: '14px', fontWeight: 500, color: '#0F6E56', marginBottom: '12px' }}>
            ✓ Your DPIA draft is ready to review.
          </p>
          <button
            type="button"
            onClick={onCopyComplete}
            style={{
              background: '#1D9E75',
              color: '#fff',
              border: 'none',
              borderRadius: '8px',
              padding: '10px 18px',
              fontSize: '13px',
              fontWeight: 500,
              cursor: 'pointer',
            }}
          >
            Copy complete DPIA as text
          </button>
        </div>
      )}

      <DPIAApprovalBanner />
    </div>
  )
}
