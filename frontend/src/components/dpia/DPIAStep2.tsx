import { useMemo } from 'react'
import {
  ARTICLE_6_BASIS,
  ARTICLE_9_CONDITIONS,
  DATA_CATEGORY_ITEMS,
  HEALTH_DATA_CATEGORY_IDS,
  STEP2_MINIMISATION_CHECKBOXES,
  hasSpecialCategorySelected,
  type DpiaStep2Data,
} from '../../types/dpia'
import { Field, inputStyle, textareaStyle } from './Field'
import { DPIAApprovalBanner } from './DPIAApprovalBanner'

export type Step2FieldValue = string | string[] | Record<string, boolean>

interface Props {
  data: DpiaStep2Data
  onChange: (field: keyof DpiaStep2Data, value: Step2FieldValue) => void
}

const CONTROLLER_ROLES = [
  {
    value: 'controller' as const,
    label: 'Data Controller',
    hint: 'You determine the purpose and means of processing. Most NHS trusts are controllers for their clinical data.',
  },
  {
    value: 'processor' as const,
    label: 'Data Processor',
    hint: 'You process data on behalf of another controller. Requires a written contract under UK GDPR Article 28.',
  },
  {
    value: 'joint_controller' as const,
    label: 'Joint Controller',
    hint: 'Two or more organisations jointly determine purpose and means. Requires a joint controller arrangement.',
  },
]

export function DPIAStep2({ data, onChange }: Props) {
  const groupedCategories = useMemo(() => {
    const groups = new Map<string, typeof DATA_CATEGORY_ITEMS>()
    for (const item of DATA_CATEGORY_ITEMS) {
      const list = groups.get(item.group) ?? []
      list.push(item)
      groups.set(item.group, list)
    }
    return groups
  }, [])

  const showArticle9 = hasSpecialCategorySelected(data.data_categories)
  const hasHealthData = data.data_categories.some((id) => HEALTH_DATA_CATEGORY_IDS.has(id))
  const suggestArt9h =
    hasHealthData && data.lawful_basis_6 === '6(1)(e)' && data.lawful_basis_9 !== '9(2)(h)'

  const toggleCategory = (id: string) => {
    const next = data.data_categories.includes(id)
      ? data.data_categories.filter((c) => c !== id)
      : [...data.data_categories, id]
    onChange('data_categories', next)
  }

  const applySuggestedArt9 = () => onChange('lawful_basis_9', '9(2)(h)')

  return (
    <div>
      <Field label="Purpose of processing" required hint="Why is this processing necessary?">
        <textarea
          rows={3}
          value={data.purpose}
          onChange={(e) => onChange('purpose', e.target.value)}
          style={textareaStyle}
        />
      </Field>

      <Field
        label="Role in this processing activity"
        required
        hint="Your organisation's legal role determines your UK GDPR obligations"
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '6px' }}>
          {CONTROLLER_ROLES.map((opt) => (
            <label
              key={opt.value}
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '10px',
                padding: '10px 12px',
                border: `1px solid ${data.controller_role === opt.value ? '#7F77DD' : '#E8E6FA'}`,
                borderRadius: '8px',
                background: data.controller_role === opt.value ? '#EEEDFE' : 'transparent',
                cursor: 'pointer',
              }}
            >
              <input
                type="radio"
                name="controller_role"
                value={opt.value}
                checked={data.controller_role === opt.value}
                onChange={() => onChange('controller_role', opt.value)}
                style={{ marginTop: '3px' }}
              />
              <div>
                <p style={{ fontSize: '13px', fontWeight: 500, margin: 0 }}>{opt.label}</p>
                <p style={{ fontSize: '11px', color: '#6B6880', margin: 0, marginTop: '2px' }}>
                  {opt.hint}
                </p>
              </div>
            </label>
          ))}
        </div>
      </Field>

      <Field label="Categories of personal data" required hint="Select all that apply">
        <div style={{ marginTop: '8px' }}>
          {[...groupedCategories.entries()].map(([group, items]) => (
            <div key={group} style={{ marginBottom: '14px' }}>
              <p
                style={{
                  fontSize: '11px',
                  fontWeight: 600,
                  color: '#534AB7',
                  textTransform: 'uppercase',
                  letterSpacing: '0.4px',
                  marginBottom: '8px',
                  paddingBottom: '4px',
                  borderBottom: '1px solid #E8E6FA',
                }}
              >
                {group}
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                {items.map((cat) => (
                  <label
                    key={cat.id}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '8px',
                      fontSize: '13px',
                      cursor: 'pointer',
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={data.data_categories.includes(cat.id)}
                      onChange={() => toggleCategory(cat.id)}
                      style={{ marginTop: '3px', accentColor: '#534AB7' }}
                    />
                    <span>
                      {cat.label}
                      {cat.specialCategory && (
                        <span
                          style={{
                            display: 'inline-block',
                            marginLeft: '6px',
                            fontSize: '9px',
                            fontWeight: 600,
                            padding: '1px 6px',
                            borderRadius: '4px',
                            background: '#FAEEDA',
                            color: '#854F0B',
                            border: '1px solid #EF9F27',
                            verticalAlign: 'middle',
                          }}
                        >
                          SPECIAL CATEGORY — Article 9 applies
                        </span>
                      )}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Field>

      <Field
        label="Data minimisation measures"
        hint="UK GDPR Article 5(1)(c): data must be adequate, relevant and limited to what is necessary"
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '6px',
            marginTop: '6px',
          }}
        >
          {STEP2_MINIMISATION_CHECKBOXES.map((item) => (
            <label
              key={item.id}
              style={{
                display: 'flex',
                gap: '8px',
                alignItems: 'center',
                fontSize: '13px',
                cursor: 'pointer',
              }}
            >
              <input
                type="checkbox"
                checked={data.minimisation[item.id] ?? false}
                onChange={(e) =>
                  onChange('minimisation', {
                    ...data.minimisation,
                    [item.id]: e.target.checked,
                  })
                }
                style={{ accentColor: '#534AB7' }}
              />
              {item.label}
            </label>
          ))}
        </div>
      </Field>

      <Field label="Data subjects" required hint="Whose data is being processed?">
        <input
          type="text"
          value={data.data_subjects}
          onChange={(e) => onChange('data_subjects', e.target.value)}
          placeholder="e.g. NHS patients, staff, service users"
          style={inputStyle}
        />
      </Field>

      <Field label="Volume estimate" required>
        <input
          type="text"
          value={data.volume_estimate}
          onChange={(e) => onChange('volume_estimate', e.target.value)}
          placeholder="e.g. Approx. 12,000 records per year"
          style={inputStyle}
        />
      </Field>

      <Field label="Lawful basis — UK GDPR Article 6" required>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '6px' }}>
          {ARTICLE_6_BASIS.map((basis) => {
            const selected = data.lawful_basis_6 === basis.value
            return (
              <label
                key={basis.value}
                style={{
                  display: 'block',
                  padding: '10px 12px',
                  borderRadius: '8px',
                  border: selected ? '1px solid #7F77DD' : '1px solid #E8E6FA',
                  borderLeft: selected ? '4px solid #534AB7' : '1px solid #E8E6FA',
                  background: selected ? '#EEEDFE' : '#fff',
                  cursor: 'pointer',
                }}
              >
                <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                  <input
                    type="radio"
                    name="lawful_basis_6"
                    checked={selected}
                    onChange={() => onChange('lawful_basis_6', basis.value)}
                    style={{ marginTop: '3px' }}
                  />
                  <div>
                    <p style={{ fontSize: '13px', fontWeight: 500, margin: 0 }}>{basis.label}</p>
                    <p style={{ fontSize: '11px', color: '#6B6880', margin: '4px 0 0', lineHeight: 1.5 }}>
                      {basis.hint}
                    </p>
                  </div>
                </div>
              </label>
            )
          })}
        </div>
        {data.lawful_basis_6 === '6(1)(a)' && (
          <div
            style={{
              marginTop: '10px',
              padding: '10px 12px',
              background: '#FAEEDA',
              border: '1px solid #EF9F27',
              borderRadius: '6px',
              fontSize: '12px',
              color: '#633806',
              lineHeight: 1.5,
            }}
          >
            Consent is rarely the appropriate lawful basis for NHS processing. The ICO guidance
            notes that Article 6(1)(e) (public task) is the most appropriate basis for most NHS
            activities.
          </div>
        )}
      </Field>

      {(showArticle9 || data.lawful_basis_9) && (
        <Field
          label="Special category condition — Article 9"
          required={showArticle9}
          hint="Required when special category data is selected above"
        >
          {suggestArt9h && (
            <button
              type="button"
              onClick={applySuggestedArt9}
              style={{
                display: 'inline-block',
                marginBottom: '10px',
                padding: '6px 12px',
                fontSize: '11px',
                background: '#E1F0FF',
                border: '1px solid #6BA3D6',
                borderRadius: '16px',
                color: '#1E4D7B',
                cursor: 'pointer',
              }}
            >
              Suggested: Article 9(2)(h) — Health or social care
            </button>
          )}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {ARTICLE_9_CONDITIONS.map((condition) => {
              const selected = data.lawful_basis_9 === condition.value
              return (
                <label
                  key={condition.value}
                  style={{
                    display: 'block',
                    padding: '10px 12px',
                    borderRadius: '8px',
                    border: selected ? '1px solid #7F77DD' : '1px solid #E8E6FA',
                    background: selected ? '#EEEDFE' : '#fff',
                    cursor: 'pointer',
                  }}
                >
                  <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                    <input
                      type="radio"
                      name="lawful_basis_9"
                      checked={selected}
                      onChange={() => onChange('lawful_basis_9', condition.value)}
                      style={{ marginTop: '3px' }}
                    />
                    <div>
                      <p style={{ fontSize: '13px', fontWeight: 500, margin: 0 }}>
                        {condition.label}
                      </p>
                      {condition.hint && (
                        <p
                          style={{
                            fontSize: '11px',
                            color: '#6B6880',
                            margin: '4px 0 0',
                            lineHeight: 1.5,
                          }}
                        >
                          {condition.hint}
                        </p>
                      )}
                    </div>
                  </div>
                </label>
              )
            })}
          </div>
        </Field>
      )}

      <Field label="Retention period" required>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginTop: '6px' }}>
          <input
            type="number"
            min={1}
            max={99}
            value={data.retention_value}
            onChange={(e) => onChange('retention_value', e.target.value)}
            style={{ ...inputStyle, width: '80px' }}
            placeholder="e.g. 8"
            disabled={data.retention_unit === 'indefinitely'}
          />
          <select
            value={data.retention_unit}
            onChange={(e) =>
              onChange(
                'retention_unit',
                e.target.value as DpiaStep2Data['retention_unit'],
              )
            }
            style={{ ...inputStyle, width: 'auto', flex: 1 }}
          >
            <option value="years">years</option>
            <option value="months">months</option>
            <option value="weeks">weeks</option>
            <option value="indefinitely">indefinitely (justify below)</option>
          </select>
        </div>
        <p style={{ fontSize: '11px', color: '#6B6880', marginTop: '8px', lineHeight: 1.5 }}>
          NHS Records Management Code of Practice 2021 sets retention schedules. Adult clinical
          records: 8 years from last treatment. Mental health: 20 years. Children&apos;s records:
          until age 25 or 8 years after last treatment.{' '}
          <a
            href="https://transform.england.nhs.uk/information-governance/guidance/records-management-code/"
            target="_blank"
            rel="noreferrer"
            style={{ color: '#534AB7' }}
          >
            Records Management Code ↗
          </a>
        </p>
      </Field>

      <Field label="Is personal data transferred outside the UK?" required>
        <div style={{ display: 'flex', gap: '16px', marginTop: '6px' }}>
          <label style={{ display: 'flex', gap: '6px', cursor: 'pointer', fontSize: '13px' }}>
            <input
              type="radio"
              name="intl_transfer"
              checked={data.intl_transfer === 'no'}
              onChange={() => onChange('intl_transfer', 'no')}
            />
            No — all processing within the UK
          </label>
          <label style={{ display: 'flex', gap: '6px', cursor: 'pointer', fontSize: '13px' }}>
            <input
              type="radio"
              name="intl_transfer"
              checked={data.intl_transfer === 'yes'}
              onChange={() => onChange('intl_transfer', 'yes')}
            />
            Yes — data transferred outside UK
          </label>
        </div>
        {data.intl_transfer === 'yes' && (
          <div
            style={{
              marginTop: '10px',
              padding: '10px 12px',
              background: '#FAEEDA',
              border: '1px solid #EF9F27',
              borderRadius: '6px',
              fontSize: '12px',
              color: '#633806',
            }}
          >
            ⚠ International transfers require an adequacy decision, appropriate safeguards (e.g.
            standard contractual clauses), or a derogation under UK GDPR Article 46–49. Document
            the transfer mechanism below.
            <textarea
              style={{ ...textareaStyle, display: 'block', marginTop: '8px' }}
              rows={2}
              placeholder="Describe the transfer mechanism and recipient country..."
              value={data.intl_transfer_detail}
              onChange={(e) => onChange('intl_transfer_detail', e.target.value)}
            />
          </div>
        )}
      </Field>

      <DPIAApprovalBanner />
    </div>
  )
}
