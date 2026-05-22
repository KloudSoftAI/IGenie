import { MINIMISATION_MEASURES, type DpiaStep3Data } from '../../types/dpia'
import { Field, textareaStyle } from './Field'
import { DPIAApprovalBanner } from './DPIAApprovalBanner'

interface Props {
  data: DpiaStep3Data
  onChange: (field: keyof DpiaStep3Data, value: string | string[]) => void
}

export function DPIAStep3({ data, onChange }: Props) {
  const toggleMeasure = (m: string) => {
    const next = data.minimisation_measures.includes(m)
      ? data.minimisation_measures.filter((x) => x !== m)
      : [...data.minimisation_measures, m]
    onChange('minimisation_measures', next)
  }

  return (
    <div>
      <Field
        label="Necessity justification"
        required
        hint="Why is this processing necessary? Could the objective be achieved another way?"
      >
        <textarea
          rows={4}
          value={data.necessity}
          onChange={(e) => onChange('necessity', e.target.value)}
          style={textareaStyle}
        />
      </Field>

      <Field label="Proportionality assessment" required hint="Is the processing proportionate to the aim?">
        <textarea
          rows={4}
          value={data.proportionality}
          onChange={(e) => onChange('proportionality', e.target.value)}
          style={textareaStyle}
        />
      </Field>

      <Field label="Data minimisation measures" required hint="Select all measures in place or planned">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
          {MINIMISATION_MEASURES.map((m) => (
            <label
              key={m}
              style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px' }}
            >
              <input
                type="checkbox"
                checked={data.minimisation_measures.includes(m)}
                onChange={() => toggleMeasure(m)}
              />
              {m}
            </label>
          ))}
        </div>
      </Field>

      <Field label="Alternatives considered" required hint="What less intrusive alternatives were evaluated?">
        <textarea
          rows={3}
          value={data.alternatives}
          onChange={(e) => onChange('alternatives', e.target.value)}
          style={textareaStyle}
        />
      </Field>

      <Field
        label="Caldicott Principle 2 & 3 alignment"
        required
        hint="Purpose justification and minimum necessary use"
      >
        <textarea
          rows={3}
          value={data.caldicott_alignment}
          onChange={(e) => onChange('caldicott_alignment', e.target.value)}
          placeholder="Explain how processing aligns with Caldicott Principles 2 (Purpose) and 3 (Minimum necessary)"
          style={textareaStyle}
        />
      </Field>

      <DPIAApprovalBanner />
    </div>
  )
}
