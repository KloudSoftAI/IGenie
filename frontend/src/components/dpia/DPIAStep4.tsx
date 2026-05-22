import {
  computeRiskLevel,
  type DpiaStep4Data,
  type RiskLevel,
  type RiskRow,
} from '../../types/dpia'
import { Field, inputStyle, textareaStyle } from './Field'
import { DPIAApprovalBanner } from './DPIAApprovalBanner'

interface Props {
  data: DpiaStep4Data
  onChange: (risks: RiskRow[]) => void
}

const LEVELS: RiskLevel[] = ['Low', 'Med', 'High']

export function DPIAStep4({ data, onChange }: Props) {
  const updateRisk = (id: string, field: keyof RiskRow, value: string) => {
    onChange(
      data.risks.map((r) => (r.id === id ? { ...r, [field]: value } : r)),
    )
  }

  const addRisk = () => {
    onChange([
      ...data.risks,
      {
        id: crypto.randomUUID(),
        description: '',
        likelihood: 'Med',
        impact: 'Med',
        mitigation: '',
        owner: '',
        target_date: '',
      },
    ])
  }

  const removeRisk = (id: string) => {
    if (data.risks.length <= 1) return
    onChange(data.risks.filter((r) => r.id !== id))
  }

  const hasHighResidual = data.risks.some(
    (r) => computeRiskLevel(r.likelihood, r.impact) === 'High',
  )

  return (
    <div>
      <p style={{ fontSize: '14px', color: '#6B6880', marginBottom: '16px' }}>
        Identify risks to individuals&apos; rights and freedoms. Add at least one risk before
        proceeding.
      </p>

      {data.risks.map((risk, index) => {
        const level = computeRiskLevel(risk.likelihood, risk.impact)
        return (
          <div
            key={risk.id}
            style={{
              border: '1px solid #E8E6FA',
              borderRadius: '10px',
              padding: '16px',
              marginBottom: '12px',
              background: '#FAFAF9',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
              <strong style={{ fontSize: '13px' }}>Risk {index + 1}</strong>
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                <span
                  style={{
                    fontSize: '11px',
                    padding: '2px 8px',
                    borderRadius: '4px',
                    background:
                      level === 'High' ? '#FEE2E2' : level === 'Med' ? '#FAEEDA' : '#E1F5EE',
                    color:
                      level === 'High' ? '#991B1B' : level === 'Med' ? '#633806' : '#0F6E56',
                  }}
                >
                  Residual: {level}
                </span>
                {data.risks.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeRisk(risk.id)}
                    style={{ fontSize: '11px', color: '#6B6880', background: 'none', border: 'none', cursor: 'pointer' }}
                  >
                    Remove
                  </button>
                )}
              </div>
            </div>

            <Field label="Risk description" required>
              <textarea
                rows={2}
                value={risk.description}
                onChange={(e) => updateRisk(risk.id, 'description', e.target.value)}
                style={textareaStyle}
              />
            </Field>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <Field label="Likelihood">
                <select
                  value={risk.likelihood}
                  onChange={(e) => updateRisk(risk.id, 'likelihood', e.target.value)}
                  style={inputStyle}
                >
                  {LEVELS.map((l) => (
                    <option key={l} value={l}>
                      {l}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Impact">
                <select
                  value={risk.impact}
                  onChange={(e) => updateRisk(risk.id, 'impact', e.target.value)}
                  style={inputStyle}
                >
                  {LEVELS.map((l) => (
                    <option key={l} value={l}>
                      {l}
                    </option>
                  ))}
                </select>
              </Field>
            </div>

            <Field label="Mitigation measure" required>
              <textarea
                rows={2}
                value={risk.mitigation}
                onChange={(e) => updateRisk(risk.id, 'mitigation', e.target.value)}
                style={textareaStyle}
              />
            </Field>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <Field label="Mitigation owner">
                <input
                  type="text"
                  value={risk.owner}
                  onChange={(e) => updateRisk(risk.id, 'owner', e.target.value)}
                  style={inputStyle}
                />
              </Field>
              <Field label="Target date">
                <input
                  type="date"
                  value={risk.target_date}
                  onChange={(e) => updateRisk(risk.id, 'target_date', e.target.value)}
                  style={inputStyle}
                />
              </Field>
            </div>
          </div>
        )
      })}

      <button
        type="button"
        onClick={addRisk}
        style={{
          padding: '8px 16px',
          border: '1px dashed #AFA9EC',
          borderRadius: '8px',
          background: '#EEEDFE',
          color: '#534AB7',
          fontSize: '13px',
          cursor: 'pointer',
          marginBottom: '16px',
        }}
      >
        + Add risk
      </button>

      {hasHighResidual && (
        <div
          style={{
            background: '#FEE2E2',
            border: '1px solid #FCA5A5',
            borderRadius: '8px',
            padding: '12px 16px',
            marginBottom: '16px',
            fontSize: '12px',
            color: '#991B1B',
          }}
        >
          A residual risk rated High must be reviewed with your DPO and may require ICO prior
          consultation under UK GDPR Article 36.
        </div>
      )}

      <DPIAApprovalBanner />
    </div>
  )
}
