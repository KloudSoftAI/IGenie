interface DsaField {
  label: string
  placeholder: string
}

interface DsaSectionData {
  title: string
  description: string
  fields: DsaField[]
  guidance: string
}

const DSA_SECTIONS: DsaSectionData[] = [
  {
    title: '1. Parties to this agreement',
    description:
      'Identifies the Data Controller(s) and Processor(s). Each party must be a legal entity.',
    fields: [
      { label: 'Data Controller', placeholder: '[Organisation name — from your DPIA Step 1]' },
      { label: 'Data Processor / Recipient', placeholder: '[Receiving organisation name]' },
      { label: 'Agreement reference', placeholder: '[DSA-YYYY-NNN]' },
      { label: 'Effective date', placeholder: '[Date]' },
    ],
    guidance:
      'Under UK GDPR Article 28, where a processor acts on behalf of a controller, a written contract is mandatory.',
  },
  {
    title: '2. Purpose and lawful basis',
    description:
      'Defines exactly why the data is being shared. Must match the purpose in the DPIA.',
    fields: [
      { label: 'Purpose of data sharing', placeholder: '[From DPIA Step 2 — purpose description]' },
      {
        label: 'UK GDPR Article 6 lawful basis',
        placeholder: '[e.g. Article 6(1)(e) — public task]',
      },
      {
        label: 'Article 9 condition (if health data)',
        placeholder: '[e.g. Article 9(2)(h) — medical treatment]',
      },
      { label: 'Caldicott Principle alignment', placeholder: '[Principles 1–8 addressed]' },
    ],
    guidance:
      'The purpose stated here must be identical to the purpose in the associated DPIA. Any deviation requires a new DPIA.',
  },
  {
    title: '3. Data items shared',
    description:
      'Specifies exactly which personal data fields are shared. Granularity matters.',
    fields: [
      {
        label: 'Data categories',
        placeholder: '[e.g. NHS number, date of birth, diagnosis codes — from DPIA Step 2]',
      },
      {
        label: 'Special category data',
        placeholder: '[Yes/No — if Yes, specify Article 9 condition]',
      },
      {
        label: 'Volume and frequency',
        placeholder: '[e.g. Monthly extract of approx. 50,000 records]',
      },
      {
        label: 'Format and transfer mechanism',
        placeholder: '[e.g. Encrypted SFTP, NHS MESH, N3/HSCN]',
      },
    ],
    guidance:
      'Data minimisation principle (UK GDPR Article 5(1)(c)): only share what is strictly necessary for the stated purpose.',
  },
  {
    title: '4. Security measures',
    description: 'Technical and organisational measures both parties must maintain.',
    fields: [
      { label: 'Encryption standard', placeholder: '[e.g. AES-256 at rest and in transit]' },
      { label: 'Access controls', placeholder: '[e.g. Role-based access, MFA required]' },
      {
        label: 'DSPT compliance',
        placeholder: '[Both parties: DSPT Standards Met or approaching]',
      },
      { label: 'Penetration testing', placeholder: '[Frequency and last date]' },
    ],
    guidance:
      'Both parties must be able to evidence DSPT compliance. Healthtech suppliers: see DTAC requirements.',
  },
  {
    title: '5. Breach notification',
    description: 'Obligations if a data breach occurs. ICO must be notified within 72 hours.',
    fields: [
      {
        label: 'Notification timeline',
        placeholder: '[Processor notifies Controller within 24 hours of awareness]',
      },
      {
        label: 'Controller ICO notification',
        placeholder: '[Controller notifies ICO within 72 hours per UK GDPR Article 33]',
      },
      {
        label: 'Individual notification',
        placeholder: '[If high risk to individuals — UK GDPR Article 34]',
      },
      { label: 'Breach contact', placeholder: '[Name and contact details for both parties]' },
    ],
    guidance:
      'UK GDPR Article 33: controllers must notify the ICO of a breach within 72 hours unless unlikely to result in risk.',
  },
  {
    title: '6. Retention and destruction',
    description: 'How long data is held and how it is destroyed at end of agreement.',
    fields: [
      {
        label: 'Retention period',
        placeholder: '[e.g. 8 years per NHS Records Management Code of Practice 2021]',
      },
      {
        label: 'Destruction method',
        placeholder: '[e.g. Secure deletion to HMG IA Standard No. 5]',
      },
      {
        label: 'Destruction certification',
        placeholder: '[Certificate of destruction required? Yes/No]',
      },
    ],
    guidance:
      'Refer to NHS Records Management Code of Practice 2021 for NHS-specific retention schedules.',
  },
  {
    title: '7. DPO / IG sign-off',
    description: "Both parties' DPOs or authorised IG leads must sign.",
    fields: [
      {
        label: 'Controller DPO signature',
        placeholder: '[Name, role, date — must be DPO or nominated IG lead]',
      },
      { label: 'Processor DPO signature', placeholder: '[Name, role, date]' },
      {
        label: 'Associated DPIA reference',
        placeholder: '[DPIA reference — a DSA cannot be executed without a completed DPIA]',
      },
      { label: 'Review date', placeholder: '[Recommend 12 months from effective date]' },
    ],
    guidance:
      'A DSA must not be executed without a completed and DPO-approved DPIA. The DPIA reference must be recorded here.',
  },
]

function DSASection({ title, description, fields, guidance }: DsaSectionData) {
  return (
    <div
      style={{
        border: '0.5px solid #E8E6FA',
        borderRadius: '10px',
        marginBottom: '12px',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          padding: '12px 16px',
          background: '#FAFAF9',
          borderBottom: '0.5px solid #E8E6FA',
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          gap: '12px',
        }}
      >
        <div>
          <p style={{ fontSize: '13px', fontWeight: 500, color: '#0f0c1a', marginBottom: '2px' }}>
            {title}
          </p>
          <p style={{ fontSize: '12px', color: '#6B6880' }}>{description}</p>
        </div>
        <span
          style={{
            background: '#EEEDFE',
            color: '#534AB7',
            fontSize: '10px',
            padding: '2px 8px',
            borderRadius: '4px',
            fontWeight: 500,
            whiteSpace: 'nowrap',
            flexShrink: 0,
          }}
        >
          PREVIEW
        </span>
      </div>
      <div style={{ padding: '14px 16px' }}>
        {fields.map((f) => (
          <div key={f.label} style={{ marginBottom: '10px' }}>
            <p
              style={{
                fontSize: '11px',
                fontWeight: 500,
                color: '#6B6880',
                marginBottom: '4px',
                textTransform: 'uppercase',
                letterSpacing: '0.3px',
              }}
            >
              {f.label}
            </p>
            <div
              style={{
                background: '#FAEEDA',
                border: '1px dashed #EF9F27',
                borderRadius: '6px',
                padding: '7px 10px',
                fontSize: '12px',
                color: '#854F0B',
                fontStyle: 'italic',
              }}
            >
              {f.placeholder}
            </div>
          </div>
        ))}
        <div
          style={{
            marginTop: '10px',
            padding: '8px 10px',
            background: '#E1F5EE',
            borderRadius: '6px',
            fontSize: '11px',
            color: '#0F6E56',
            lineHeight: '1.5',
          }}
        >
          <strong>Guidance: </strong>
          {guidance}
        </div>
      </div>
    </div>
  )
}

export default function DsaPage() {
  return (
    <div style={{ maxWidth: '800px' }}>
      <div style={{ marginBottom: '20px' }}>
        <h1 style={{ fontSize: '22px', fontWeight: 500, color: '#534AB7' }}>
          DSA Generator
        </h1>
        <p style={{ fontSize: '14px', color: '#6B6880', marginTop: '4px' }}>
          Read-only preview of the NHS Data Sharing Agreement structure. Premium IGenie generates
          a completed DSA from your DPIA data in minutes.
        </p>
        <div
          style={{
            background: '#FAEEDA',
            border: '1px solid #EF9F27',
            borderRadius: '8px',
            padding: '10px 14px',
            marginTop: '12px',
            fontSize: '12px',
            color: '#633806',
            display: 'flex',
            gap: '8px',
          }}
        >
          <span>⚠</span>
          <span>
            <strong>A DSA is a legal document.</strong> This preview is for information only. Any
            DSA used by an NHS organisation must be drafted or reviewed by a qualified legal/IG
            professional and approved by the organisation&apos;s DPO or Caldicott Guardian before
            signing. A completed DPIA should be in place before a DSA is executed. Source:{' '}
            <a
              href="https://transform.england.nhs.uk/information-governance/guidance/universal-ig-templates-faqs/"
              target="_blank"
              rel="noreferrer"
              style={{ color: '#854F0B' }}
            >
              NHS England Universal IG Templates ↗
            </a>
          </span>
        </div>
      </div>

      {DSA_SECTIONS.map((section) => (
        <DSASection key={section.title} {...section} />
      ))}

      <div
        style={{
          marginTop: '24px',
          border: '1px solid rgba(83,74,183,0.25)',
          borderRadius: '12px',
          padding: '20px',
          background: 'rgba(83,74,183,0.04)',
        }}
      >
        <p style={{ fontSize: '14px', fontWeight: 500, marginBottom: '8px' }}>
          Premium IGenie generates this DSA automatically from your DPIA data
        </p>
        <p
          style={{
            fontSize: '12px',
            color: '#6B6880',
            lineHeight: '1.6',
            marginBottom: '14px',
          }}
        >
          All [PLACEHOLDER] fields are populated from your completed DPIA sections. The generated
          DSA follows the NHS England universal DSPA template, updated for the Data (Use and Access)
          Act 2025, and approved by the ICO, HRA, and NDG.
        </p>
        <a
          href="https://strategic-ai.co.uk/igenie"
          target="_blank"
          rel="noreferrer"
          style={{
            display: 'inline-block',
            background: '#534AB7',
            color: '#fff',
            fontSize: '13px',
            fontWeight: 500,
            padding: '9px 18px',
            borderRadius: '7px',
            textDecoration: 'none',
          }}
        >
          Generate your DSA → IGenie premium
        </a>
      </div>
    </div>
  )
}
