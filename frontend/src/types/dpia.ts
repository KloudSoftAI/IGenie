export interface DpiaStep1Data {
  org_name: string
  ico_ref: string
  dpo_name: string
  dpo_email: string
  caldicott_guardian: string
  processing_description: string
  project_name: string
  dpia_ref: string
  dpia_date: string
}

export type ControllerRole = 'controller' | 'processor' | 'joint_controller' | ''
export type IntlTransfer = 'no' | 'yes' | ''

export interface DpiaStep2Data {
  purpose: string
  controller_role: ControllerRole
  data_categories: string[]
  minimisation: Record<string, boolean>
  data_subjects: string
  volume_estimate: string
  lawful_basis_6: string
  lawful_basis_9: string
  retention_value: string
  retention_unit: 'years' | 'months' | 'weeks' | 'indefinitely'
  intl_transfer: IntlTransfer
  intl_transfer_detail: string
}

export interface DpiaStep3Data {
  necessity: string
  proportionality: string
  minimisation_measures: string[]
  alternatives: string
  caldicott_alignment: string
}

export type RiskLevel = 'Low' | 'Med' | 'High'

export interface RiskRow {
  id: string
  description: string
  likelihood: RiskLevel
  impact: RiskLevel
  mitigation: string
  owner: string
  target_date: string
}

export interface DpiaStep4Data {
  risks: RiskRow[]
}

export interface DpiaStep5Data {
  dpo_consultation_date: string
  dpo_comments: string
  data_subject_consultation: string
  ico_prior_consultation: string
  signoff_name: string
  signoff_role: string
  signoff_date: string
  version_number: string
  review_date: string
}

export interface DpiaDraft {
  step1: DpiaStep1Data
  step2: DpiaStep2Data
  step3: DpiaStep3Data
  step4: DpiaStep4Data
  step5: DpiaStep5Data
}

export interface DataCategoryItem {
  id: string
  label: string
  group: string
  specialCategory?: boolean
}

export interface LawfulBasisOption {
  value: string
  label: string
  hint: string
}

export interface Article9Option {
  value: string
  label: string
  hint?: string
}

export interface MinimisationCheckbox {
  id: string
  label: string
}

/** NHS England universal DPIA template — Data (Use and Access) Act 2025 */
export const DATA_CATEGORY_ITEMS: DataCategoryItem[] = [
  { id: 'nhs_number', label: 'NHS number', group: 'Identifiers' },
  { id: 'name_address', label: 'Name and address', group: 'Identifiers' },
  { id: 'date_of_birth', label: 'Date of birth', group: 'Identifiers' },
  { id: 'contact_details', label: 'Contact details (phone/email)', group: 'Identifiers' },
  { id: 'clinical_diagnosis', label: 'Clinical diagnosis / condition', group: 'Clinical' },
  { id: 'medication_records', label: 'Medication records', group: 'Clinical' },
  {
    id: 'mental_health',
    label: 'Mental health data',
    group: 'Clinical (Special Category)',
    specialCategory: true,
  },
  {
    id: 'genetic_data',
    label: 'Genetic data',
    group: 'Clinical (Special Category)',
    specialCategory: true,
  },
  {
    id: 'biometric_data',
    label: 'Biometric data',
    group: 'Clinical (Special Category)',
    specialCategory: true,
  },
  {
    id: 'ethnicity',
    label: 'Ethnicity / racial origin',
    group: 'Demographic (Special Category)',
    specialCategory: true,
  },
  { id: 'images_scans', label: 'Images / scans / recordings', group: 'Clinical' },
  { id: 'staff_identifiers', label: 'Staff identifiers', group: 'Staff' },
  { id: 'financial_data', label: 'Financial data', group: 'Sensitive' },
  { id: 'location_data', label: 'Location / geolocation data', group: 'Sensitive' },
  {
    id: 'children_data',
    label: "Children's data (under 18)",
    group: 'Sensitive',
    specialCategory: true,
  },
  { id: 'pseudonymised', label: 'Pseudonymised data', group: 'Other' },
  {
    id: 'criminal_convictions',
    label: 'Criminal convictions data',
    group: 'Sensitive',
    specialCategory: true,
  },
]

export const HEALTH_DATA_CATEGORY_IDS = new Set([
  'clinical_diagnosis',
  'medication_records',
  'mental_health',
  'genetic_data',
  'biometric_data',
  'images_scans',
])

export const ARTICLE_6_BASIS: LawfulBasisOption[] = [
  {
    value: '6(1)(a)',
    label: 'Article 6(1)(a) — Consent',
    hint: 'Individual has given clear consent. Note: consent is rarely appropriate for NHS processing of health data.',
  },
  {
    value: '6(1)(b)',
    label: 'Article 6(1)(b) — Contract',
    hint: 'Processing necessary for a contract with the data subject, e.g. employment contract.',
  },
  {
    value: '6(1)(c)',
    label: 'Article 6(1)(c) — Legal obligation',
    hint: 'Processing necessary to comply with a legal obligation, e.g. mandatory reporting.',
  },
  {
    value: '6(1)(d)',
    label: 'Article 6(1)(d) — Vital interests',
    hint: 'Processing necessary to protect life. Rarely used — only when consent cannot be obtained.',
  },
  {
    value: '6(1)(e)',
    label: 'Article 6(1)(e) — Public task',
    hint: 'Most common NHS basis. Processing necessary for a task in the public interest or official authority. Covers most NHS clinical and operational processing.',
  },
  {
    value: '6(1)(f)',
    label: 'Article 6(1)(f) — Legitimate interests',
    hint: 'Cannot be used by public authorities for tasks performed in their official capacity. Rarely applicable to NHS core activities.',
  },
]

export const ARTICLE_9_CONDITIONS: Article9Option[] = [
  { value: 'not_applicable', label: 'Not applicable — no special category data' },
  {
    value: '9(2)(a)',
    label: 'Article 9(2)(a) — Explicit consent',
    hint: 'Data subject has given explicit consent. Note: not permitted where prohibited by law.',
  },
  {
    value: '9(2)(b)',
    label: 'Article 9(2)(b) — Employment, social security, social protection',
    hint: 'Processing necessary for employment law obligations.',
  },
  {
    value: '9(2)(c)',
    label: 'Article 9(2)(c) — Vital interests',
    hint: 'Processing necessary to protect vital interests and subject cannot give consent.',
  },
  {
    value: '9(2)(g)',
    label: 'Article 9(2)(g) — Substantial public interest',
    hint: 'Processing necessary for substantial public interest under UK law. Requires Schedule 1 DPA 2018 condition.',
  },
  {
    value: '9(2)(h)',
    label: 'Article 9(2)(h) — Health or social care',
    hint: 'Most common NHS condition. Processing for medical diagnosis, treatment, health or social care management. Requires professional secrecy obligation.',
  },
  {
    value: '9(2)(i)',
    label: 'Article 9(2)(i) — Public health',
    hint: 'Processing necessary for public health reasons, e.g. communicable disease management.',
  },
  {
    value: '9(2)(j)',
    label: 'Article 9(2)(j) — Archiving, research, statistics',
    hint: 'Processing necessary for scientific/historical research or statistical purposes with appropriate safeguards.',
  },
  {
    value: '9(2)(f)',
    label: 'Article 9(2)(f) — Legal claims',
    hint: 'Processing necessary for establishment, exercise or defence of legal claims.',
  },
]

export const STEP2_MINIMISATION_CHECKBOXES: MinimisationCheckbox[] = [
  { id: 'pseudonymisation', label: 'Pseudonymisation applied' },
  { id: 'anonymisation', label: 'Anonymisation where possible' },
  { id: 'aggregation', label: 'Aggregated data used instead of individual records' },
  { id: 'rbac', label: 'Access limited by role (RBAC)' },
  { id: 'retention_enforced', label: 'Retention periods enforced technically' },
  { id: 'audit_logs', label: 'Audit logs in place' },
  { id: 'minimum_fields', label: 'Only minimum necessary fields collected' },
  { id: 'no_direct_id', label: 'No direct identifiers where possible' },
]

export const MINIMISATION_MEASURES = [
  'Pseudonymisation',
  'Anonymisation',
  'Role-based access control (RBAC)',
  'Retention schedule enforcement',
  'Data masking in non-production',
  'Minimum necessary field collection',
]

const defaultMinimisation = (): Record<string, boolean> =>
  Object.fromEntries(STEP2_MINIMISATION_CHECKBOXES.map((item) => [item.id, false]))

export const emptyDraft = (): DpiaDraft => ({
  step1: {
    org_name: '',
    ico_ref: '',
    dpo_name: '',
    dpo_email: '',
    caldicott_guardian: '',
    processing_description: '',
    project_name: '',
    dpia_ref: '',
    dpia_date: new Date().toISOString().slice(0, 10),
  },
  step2: {
    purpose: '',
    controller_role: '',
    data_categories: [],
    minimisation: defaultMinimisation(),
    data_subjects: '',
    volume_estimate: '',
    lawful_basis_6: '',
    lawful_basis_9: '',
    retention_value: '',
    retention_unit: 'years',
    intl_transfer: '',
    intl_transfer_detail: '',
  },
  step3: {
    necessity: '',
    proportionality: '',
    minimisation_measures: [],
    alternatives: '',
    caldicott_alignment: '',
  },
  step4: {
    risks: [
      {
        id: crypto.randomUUID(),
        description: '',
        likelihood: 'Med',
        impact: 'Med',
        mitigation: '',
        owner: '',
        target_date: '',
      },
    ],
  },
  step5: {
    dpo_consultation_date: '',
    dpo_comments: '',
    data_subject_consultation: '',
    ico_prior_consultation: '',
    signoff_name: '',
    signoff_role: '',
    signoff_date: '',
    version_number: '1.0',
    review_date: '',
  },
})

export function hasSpecialCategorySelected(categoryIds: string[]): boolean {
  const specialIds = new Set(
    DATA_CATEGORY_ITEMS.filter((c) => c.specialCategory).map((c) => c.id),
  )
  return categoryIds.some((id) => specialIds.has(id))
}

export function formatRetentionPeriod(value: string, unit: string): string {
  if (!value && unit !== 'indefinitely') return ''
  if (unit === 'indefinitely') return 'Indefinitely (justification required)'
  return `${value} ${unit}`
}

export function computeRiskLevel(likelihood: RiskLevel, impact: RiskLevel): RiskLevel {
  const score = { Low: 1, Med: 2, High: 3 }
  const product = score[likelihood] * score[impact]
  if (product >= 6) return 'High'
  if (product >= 3) return 'Med'
  return 'Low'
}

function categoryLabels(ids: string[]): string {
  const byId = new Map(DATA_CATEGORY_ITEMS.map((c) => [c.id, c.label]))
  return ids.map((id) => byId.get(id) ?? id).join(', ')
}

function minimisationLabels(flags: Record<string, boolean>): string {
  return STEP2_MINIMISATION_CHECKBOXES.filter((item) => flags[item.id])
    .map((item) => item.label)
    .join(', ')
}

function roleLabel(role: ControllerRole): string {
  if (role === 'controller') return 'Data Controller'
  if (role === 'processor') return 'Data Processor'
  if (role === 'joint_controller') return 'Joint Controller'
  return 'Not specified'
}

export function assembleDpiaText(draft: DpiaDraft): string {
  const { step1, step2, step3, step4, step5 } = draft
  const art6Label =
    ARTICLE_6_BASIS.find((b) => b.value === step2.lawful_basis_6)?.label ??
    step2.lawful_basis_6
  const art9Label =
    ARTICLE_9_CONDITIONS.find((b) => b.value === step2.lawful_basis_9)?.label ??
    step2.lawful_basis_9

  const lines: string[] = [
    'DATA PROTECTION IMPACT ASSESSMENT — DRAFT',
    '==========================================',
    '',
    'STEP 1 — DATA CONTROLLER INFORMATION',
    `Organisation: ${step1.org_name}`,
    `ICO registration: ${step1.ico_ref}`,
    `DPO: ${step1.dpo_name} (${step1.dpo_email})`,
    `Caldicott Guardian: ${step1.caldicott_guardian || 'N/A'}`,
    `Processing activity: ${step1.processing_description}`,
    `Project/system: ${step1.project_name}`,
    `DPIA reference: ${step1.dpia_ref}`,
    `Date: ${step1.dpia_date}`,
    '',
    'STEP 2 — NATURE AND PURPOSE OF PROCESSING',
    `Purpose: ${step2.purpose}`,
    `Role: ${roleLabel(step2.controller_role)}`,
    `Data categories: ${categoryLabels(step2.data_categories)}`,
    `Data minimisation measures: ${minimisationLabels(step2.minimisation)}`,
    `Data subjects: ${step2.data_subjects}`,
    `Volume estimate: ${step2.volume_estimate}`,
    `Lawful basis (Art 6): ${art6Label}`,
    `Special category (Art 9): ${art9Label}`,
    `Retention: ${formatRetentionPeriod(step2.retention_value, step2.retention_unit)}`,
    `International transfer: ${step2.intl_transfer === 'yes' ? 'Yes' : step2.intl_transfer === 'no' ? 'No' : 'Not specified'}`,
  ]

  if (step2.intl_transfer === 'yes' && step2.intl_transfer_detail) {
    lines.push(`Transfer mechanism: ${step2.intl_transfer_detail}`)
  }

  lines.push(
    '',
    'STEP 3 — NECESSITY AND PROPORTIONALITY',
    `Necessity: ${step3.necessity}`,
    `Proportionality: ${step3.proportionality}`,
    `Minimisation measures: ${step3.minimisation_measures.join(', ')}`,
    `Alternatives considered: ${step3.alternatives}`,
    `Caldicott alignment: ${step3.caldicott_alignment}`,
    '',
    'STEP 4 — RISK ASSESSMENT AND MITIGATION',
  )

  step4.risks.forEach((r, i) => {
    const level = computeRiskLevel(r.likelihood, r.impact)
    lines.push(
      `Risk ${i + 1}: ${r.description}`,
      `  Likelihood: ${r.likelihood} | Impact: ${r.impact} | Level: ${level}`,
      `  Mitigation: ${r.mitigation}`,
      `  Owner: ${r.owner} | Target: ${r.target_date}`,
      '',
    )
  })

  lines.push(
    'STEP 5 — CONSULTATION AND SIGN-OFF',
    `DPO consultation date: ${step5.dpo_consultation_date}`,
    `DPO comments: ${step5.dpo_comments}`,
    `Data subject consultation: ${step5.data_subject_consultation}`,
    `ICO prior consultation required: ${step5.ico_prior_consultation}`,
    `Sign-off: ${step5.signoff_name} (${step5.signoff_role}) — ${step5.signoff_date}`,
    `Version: ${step5.version_number} | Review date: ${step5.review_date}`,
    '',
    '--- END OF DRAFT — REQUIRES DPO REVIEW BEFORE FORMAL SUBMISSION ---',
  )

  return lines.join('\n')
}
