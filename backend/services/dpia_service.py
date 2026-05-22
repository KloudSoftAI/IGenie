from models.dpia_models import DpiaStepResponse

STEP_TITLES = {
    1: "Data Controller Information",
    2: "Nature and Purpose of Processing",
    3: "Necessity and Proportionality",
    4: "Risk Assessment and Mitigation",
    5: "Consultation and Sign-off",
}

STEP_CONTENT: dict[int, str] = {
    1: """## Data Controller Information

**Organisation name:** [NHS Trust / Integrated Care Board name]

**Data Protection Officer (DPO) contact:**
- Name: [DPO name]
- Email: dpo@organisation.nhs.uk
- Telephone: [Contact number]

**Purpose of this DPIA:**
Describe the high-level purpose of the processing activity (e.g. deployment of a new patient portal, analytics on waiting-list data, AI-assisted triage pilot).

**Data controller / joint controller arrangements:**
Identify whether your organisation acts alone or jointly with partners (e.g. shared care record programme).

**Scope:**
List systems, datasets, and user groups in scope for this assessment.""",
    2: """## Nature and Purpose of Processing

**Categories of personal data:**
- Direct identifiers (name, NHS number, date of birth, address)
- Special category data (health data, ethnicity where collected)
- Indirect identifiers (postcode, appointment dates)

**Legal basis for processing (UK GDPR Article 6):**
- [ ] Public task (Article 6(1)(e)) — NHS delivery of care
- [ ] Legitimate interests (Article 6(1)(f)) — with documented LIA
- [ ] Consent (Article 6(1)(a)) — where applicable

**Condition for processing special category data (Article 9):**
- [ ] Health or social care (Article 9(2)(h))
- [ ] Public health (Article 9(2)(i))

**Purpose and intended outcomes:**
Describe what the processing achieves and how it benefits patients or the organisation.

**Data recipients:**
List internal teams and external processors (e.g. cloud hosting, analytics supplier).""",
    3: """## Necessity and Proportionality

**Necessity:**
Explain why the processing is necessary to achieve the stated purpose. Could the outcome be achieved with less data or an alternative approach?

**Proportionality:**
Assess whether the volume, sensitivity, and retention of data are proportionate to the purpose.

**Data minimisation measures:**
- Fields collected limited to [list]
- Pseudonymisation applied where feasible: [Yes/No — describe]
- Retention period: [e.g. 8 years per Records Management Code]

**Alternatives considered:**
| Alternative | Reason not selected |
|---|---|
| Manual process only | [Reason] |
| Aggregated/anonymised data | [Reason] |
| No processing | [Reason] |

**Caldicott Principle alignment:**
Confirm processing aligns with the Seven Caldicott Principles, particularly justification of purpose and minimising access.""",
    4: """## Risk Assessment and Mitigation

**Identified risks to data subjects:**

| Risk | Likelihood | Impact | Mitigation measures |
|---|---|---|---|
| Unauthorised access | [L/M/H] | [L/M/H] | Role-based access, MFA, audit logging |
| Data breach / loss | [L/M/H] | [L/M/H] | Encryption at rest and in transit, backup |
| Inaccurate data | [L/M/H] | [L/M/H] | Validation rules, data quality checks |
| Excessive retention | [L/M/H] | [L/M/H] | Retention schedule, automated deletion |

**Residual risk assessment:**
After mitigations, describe any remaining risks and whether they are acceptable.

**DPO consultation:**
Has the DPO been consulted? [Yes/No — date and outcome]

**ICO consultation required?**
Is the processing likely to result in a high risk requiring prior consultation? [Yes/No — rationale]""",
    5: """## Consultation and Sign-off

**Stakeholder consultation:**
| Stakeholder | Date consulted | Feedback / actions |
|---|---|---|
| Clinical lead | [Date] | [Summary] |
| IG / DPO | [Date] | [Summary] |
| Caldicott Guardian | [Date] | [Summary] |
| Patient / public involvement | [Date] | [Summary] |

**Decision:**
- [ ] Proceed as planned
- [ ] Proceed with modifications (describe below)
- [ ] Do not proceed

**Modifications required:**
[List any changes following consultation]

**Sign-off:**
| Role | Name | Date | Signature |
|---|---|---|---|
| Project sponsor | | | |
| DPO | | | |
| SIRO / Accountable Officer | | | |

**Review date:**
DPIA to be reviewed by: [Date — recommend annually or on significant change]""",
}


def get_step(step: int) -> DpiaStepResponse:
    title = STEP_TITLES.get(step, f"Step {step}")
    content = STEP_CONTENT.get(step, "")
    return DpiaStepResponse(
        step=step,
        title=title,
        content=content,
        locked=False,
        lock_reason=None,
    )


def get_all_steps() -> list[DpiaStepResponse]:
    return [get_step(i) for i in range(1, 6)]
