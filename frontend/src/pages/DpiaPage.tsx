import { useCallback, useEffect, useRef, useState } from 'react'
import { DPIAStep1 } from '../components/dpia/DPIAStep1'
import { DPIAStep2 } from '../components/dpia/DPIAStep2'
import { DPIAStep3 } from '../components/dpia/DPIAStep3'
import { DPIAStep4 } from '../components/dpia/DPIAStep4'
import { DPIAStep5 } from '../components/dpia/DPIAStep5'
import {
  assembleDpiaText,
  emptyDraft,
  type DpiaDraft,
  type DpiaStep1Data,
  type DpiaStep2Data,
  type DpiaStep3Data,
  type DpiaStep5Data,
  type RiskRow,
} from '../types/dpia'
import type { Step2FieldValue } from '../components/dpia/DPIAStep2'
import { hasDraftData, loadDpiaDraft, saveDpiaDraft } from '../utils/dpiaStorage'

const STEP_TITLES = [
  'Data Controller Information',
  'Nature and Purpose of Processing',
  'Necessity and Proportionality',
  'Risk Assessment and Mitigation',
  'Consultation and Sign-off',
]

function DemoWatermark({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ position: 'relative' }}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          pointerEvents: 'none',
          zIndex: 1,
          opacity: 0.08,
          fontSize: '48px',
          fontWeight: 700,
          color: '#534AB7',
          transform: 'rotate(-25deg)',
        }}
      >
        DEMO
      </div>
      <div style={{ position: 'relative', zIndex: 2 }}>{children}</div>
    </div>
  )
}

export default function DpiaPage() {
  const [step, setStep] = useState(1)
  const [draft, setDraft] = useState<DpiaDraft>(() => loadDpiaDraft())
  const [saved, setSaved] = useState(false)
  const [copied, setCopied] = useState(false)
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const persist = useCallback((next: DpiaDraft) => {
    setDraft(next)
    if (saveTimer.current) clearTimeout(saveTimer.current)
    saveTimer.current = setTimeout(() => {
      saveDpiaDraft(next)
      setSaved(true)
      setTimeout(() => setSaved(false), 2000)
    }, 500)
  }, [])

  useEffect(() => {
    return () => {
      if (saveTimer.current) clearTimeout(saveTimer.current)
    }
  }, [])

  const updateStep1 = (field: keyof DpiaStep1Data, value: string) =>
    persist({ ...draft, step1: { ...draft.step1, [field]: value } })

  const updateStep2 = (field: keyof DpiaStep2Data, value: Step2FieldValue) =>
    persist({ ...draft, step2: { ...draft.step2, [field]: value } })

  const updateStep3 = (field: keyof DpiaStep3Data, value: string | string[]) =>
    persist({ ...draft, step3: { ...draft.step3, [field]: value } })

  const updateStep4 = (risks: RiskRow[]) =>
    persist({ ...draft, step4: { risks } })

  const updateStep5 = (field: keyof DpiaStep5Data, value: string) =>
    persist({ ...draft, step5: { ...draft.step5, [field]: value } })

  const step4Valid = draft.step4.risks.some((r) => r.description.trim() && r.mitigation.trim())

  const step5Complete =
    draft.step5.signoff_name.trim() &&
    draft.step5.signoff_role.trim() &&
    draft.step1.org_name.trim() &&
    draft.step1.processing_description.trim()

  const handleCopy = async () => {
    await navigator.clipboard.writeText(assembleDpiaText(draft))
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div style={{ maxWidth: '800px' }}>
      <div style={{ marginBottom: '20px' }}>
        <h1 style={{ fontSize: '22px', fontWeight: 500, color: '#534AB7' }}>DPIA Wizard</h1>
        <p style={{ fontSize: '14px', color: '#6B6880', marginTop: '4px' }}>
          Complete all five steps. Fields auto-save to your browser. Review with your DPO before
          formal sign-off.
        </p>
      </div>

      <div
        style={{
          display: 'flex',
          gap: '8px',
          flexWrap: 'wrap',
          marginBottom: '16px',
          alignItems: 'center',
        }}
      >
        {[1, 2, 3, 4, 5].map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setStep(s)}
            style={{
              padding: '8px 14px',
              borderRadius: '8px',
              fontSize: '13px',
              fontWeight: 500,
              border: step === s ? 'none' : '1px solid #E8E6FA',
              background: step === s ? '#534AB7' : '#fff',
              color: step === s ? '#fff' : '#534AB7',
              cursor: 'pointer',
            }}
          >
            Step {s}
          </button>
        ))}
        {(saved || hasDraftData(draft)) && (
          <span style={{ fontSize: '11px', color: '#1D9E75', marginLeft: '8px' }}>
            {saved ? '✓ Draft saved' : 'Draft in progress'}
          </span>
        )}
      </div>

      <DemoWatermark>
        <div
          style={{
            background: '#fff',
            border: '0.5px solid #E8E6FA',
            borderRadius: '12px',
            padding: '24px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
          }}
        >
          <h2 style={{ fontSize: '16px', fontWeight: 500, marginBottom: '16px', color: '#0f0c1a' }}>
            Step {step}: {STEP_TITLES[step - 1]}
          </h2>

          {step === 1 && <DPIAStep1 data={draft.step1} onChange={updateStep1} />}
          {step === 2 && <DPIAStep2 data={draft.step2} onChange={updateStep2} />}
          {step === 3 && <DPIAStep3 data={draft.step3} onChange={updateStep3} />}
          {step === 4 && <DPIAStep4 data={draft.step4} onChange={updateStep4} />}
          {step === 5 && (
            <DPIAStep5
              data={draft.step5}
              onChange={updateStep5}
              onCopyComplete={handleCopy}
              canComplete={!!step5Complete}
            />
          )}

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginTop: '24px',
              paddingTop: '16px',
              borderTop: '0.5px solid #E8E6FA',
            }}
          >
            <button
              type="button"
              disabled={step === 1}
              onClick={() => setStep((s) => s - 1)}
              style={{
                padding: '8px 16px',
                borderRadius: '8px',
                border: '1px solid #E8E6FA',
                background: '#fff',
                cursor: step === 1 ? 'default' : 'pointer',
                opacity: step === 1 ? 0.5 : 1,
              }}
            >
              ← Previous
            </button>
            {step < 5 ? (
              <button
                type="button"
                disabled={step === 4 && !step4Valid}
                onClick={() => setStep((s) => s + 1)}
                style={{
                  padding: '8px 16px',
                  borderRadius: '8px',
                  border: 'none',
                  background: step === 4 && !step4Valid ? '#EEEDFE' : '#534AB7',
                  color: step === 4 && !step4Valid ? '#AFA9EC' : '#fff',
                  cursor: step === 4 && !step4Valid ? 'default' : 'pointer',
                }}
              >
                Next →
              </button>
            ) : (
              copied && (
                <span style={{ fontSize: '12px', color: '#1D9E75' }}>Copied to clipboard!</span>
              )
            )}
          </div>
        </div>
      </DemoWatermark>

      <button
        type="button"
        onClick={() => {
          const fresh = emptyDraft()
          setDraft(fresh)
          saveDpiaDraft(fresh)
          setStep(1)
        }}
        style={{
          marginTop: '12px',
          fontSize: '12px',
          color: '#6B6880',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          textDecoration: 'underline',
        }}
      >
        Clear draft and start over
      </button>
    </div>
  )
}
