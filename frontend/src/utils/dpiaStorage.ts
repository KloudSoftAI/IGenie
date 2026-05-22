const STORAGE_KEY = 'igenie_dpia_draft'

import { emptyDraft, type DpiaDraft } from '../types/dpia'

function mergeDraft(parsed: Partial<DpiaDraft>): DpiaDraft {
  const base = emptyDraft()
  return {
    step1: { ...base.step1, ...parsed.step1 },
    step2: {
      ...base.step2,
      ...parsed.step2,
      minimisation: {
        ...base.step2.minimisation,
        ...parsed.step2?.minimisation,
      },
    },
    step3: { ...base.step3, ...parsed.step3 },
    step4: {
      risks: parsed.step4?.risks?.length ? parsed.step4.risks : base.step4.risks,
    },
    step5: { ...base.step5, ...parsed.step5 },
  }
}

export function loadDpiaDraft(): DpiaDraft {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return emptyDraft()
    return mergeDraft(JSON.parse(raw) as Partial<DpiaDraft>)
  } catch {
    return emptyDraft()
  }
}

export function saveDpiaDraft(draft: DpiaDraft): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(draft))
}

export function hasDraftData(draft: DpiaDraft): boolean {
  const s = JSON.stringify(draft)
  return s !== JSON.stringify(emptyDraft())
}
