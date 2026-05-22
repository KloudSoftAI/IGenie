import type { DpiaStep1Data } from '../../types/dpia'
import { Field, inputStyle, textareaStyle } from './Field'
import { DPIAApprovalBanner } from './DPIAApprovalBanner'

interface Props {
  data: DpiaStep1Data
  onChange: (field: keyof DpiaStep1Data, value: string) => void
}

export function DPIAStep1({ data, onChange }: Props) {
  return (
    <div>
      <div className="step-intro" style={{ marginBottom: '20px' }}>
        <p style={{ fontSize: '14px', color: '#6B6880', lineHeight: 1.6 }}>
          Required under UK GDPR Article 35. Complete all fields. Review with your DPO
          before formal submission.
        </p>
        <a
          href="https://digital.nhs.uk/data-and-information/information-governance/templates/universal-ig-templates/data-protection-impact-assessment"
          target="_blank"
          rel="noreferrer"
          style={{ fontSize: '12px', color: '#534AB7' }}
        >
          NHS England official DPIA template ↗
        </a>
      </div>

      <Field label="Organisation name" required hint="Full legal name of the NHS Trust, ICB, or organisation">
        <input
          type="text"
          value={data.org_name}
          onChange={(e) => onChange('org_name', e.target.value)}
          placeholder="e.g. Royal Free London NHS Foundation Trust"
          style={inputStyle}
        />
      </Field>

      <Field label="ICO registration number" required hint="Format: Z followed by 7 digits">
        <input
          type="text"
          value={data.ico_ref}
          onChange={(e) => onChange('ico_ref', e.target.value)}
          placeholder="Z1234567"
          pattern="Z\d{7}"
          style={inputStyle}
        />
      </Field>

      <Field label="Data Protection Officer (DPO) name" required>
        <input
          type="text"
          value={data.dpo_name}
          onChange={(e) => onChange('dpo_name', e.target.value)}
          placeholder="Full name of your DPO"
          style={inputStyle}
        />
      </Field>

      <Field label="DPO contact email" required>
        <input
          type="email"
          value={data.dpo_email}
          onChange={(e) => onChange('dpo_email', e.target.value)}
          placeholder="dpo@trust.nhs.uk"
          style={inputStyle}
        />
      </Field>

      <Field
        label="Caldicott Guardian name (if applicable)"
        hint="Required for processing of patient-identifiable data"
      >
        <input
          type="text"
          value={data.caldicott_guardian}
          onChange={(e) => onChange('caldicott_guardian', e.target.value)}
          style={inputStyle}
        />
      </Field>

      <Field
        label="Processing activity — brief description"
        required
        hint="What are you doing with personal data? Be specific."
      >
        <textarea
          rows={3}
          value={data.processing_description}
          onChange={(e) => onChange('processing_description', e.target.value)}
          placeholder="e.g. Deploying an AI-assisted triage tool that processes GP referral letters..."
          style={textareaStyle}
        />
      </Field>

      <Field label="Project/system name">
        <input
          type="text"
          value={data.project_name}
          onChange={(e) => onChange('project_name', e.target.value)}
          style={inputStyle}
        />
      </Field>

      <Field label="DPIA reference number (if your organisation uses one)">
        <input
          type="text"
          value={data.dpia_ref}
          onChange={(e) => onChange('dpia_ref', e.target.value)}
          placeholder="e.g. DPIA-2026-047"
          style={inputStyle}
        />
      </Field>

      <Field label="Date of this version">
        <input
          type="date"
          value={data.dpia_date}
          onChange={(e) => onChange('dpia_date', e.target.value)}
          style={inputStyle}
        />
      </Field>

      <DPIAApprovalBanner />
    </div>
  )
}
