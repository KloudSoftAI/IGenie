"""Read-only Data Sharing Agreement preview template."""

DSA_PREVIEW = """# Data Sharing Agreement — Preview Template

**Between:** [Data Controller A — e.g. NHS Trust name]
**And:** [Data Controller B / Processor — e.g. partner organisation]
**Effective date:** [Date]
**Review date:** [Date + 12 months]

---

## 1. Purpose of sharing

Describe the lawful purpose for sharing personal data between the parties, including the specific care pathway, research objective, or operational need.

## 2. Categories of data shared

- Direct identifiers: name, NHS number, date of birth
- Special category data: health records, diagnoses, medications
- Technical metadata: audit logs, system identifiers

## 3. Legal basis

| Party | Article 6 basis | Article 9 condition |
|---|---|---|
| Controller A | Public task (6(1)(e)) | Health/social care (9(2)(h)) |
| Controller B | [Basis] | [Condition] |

## 4. Data subjects

Describe the population whose data is shared (e.g. patients registered with GP practices in [ICB area]).

## 5. Recipients and onward sharing

List all recipients who may access the shared data. Onward sharing is **not permitted** without prior written agreement unless required by law.

## 6. Security measures

- Encryption in transit (TLS 1.2+) and at rest (AES-256)
- Role-based access control with least privilege
- Audit logging of all access
- Secure deletion on termination

## 7. Retention and deletion

Data retained for [period] in accordance with the NHS Records Management Code. On termination, all copies destroyed or returned within [30] days.

## 8. Data subject rights

Both parties shall cooperate to respond to data subject access requests, rectification, erasure, and objection within statutory timeframes.

## 9. Breach notification

Any personal data breach must be reported to the other party within **24 hours** of discovery, with full details for ICO notification assessment.

## 10. Signatures

| Role | Organisation | Name | Date |
|---|---|---|---|
| Accountable Officer | [Org A] | | |
| DPO | [Org A] | | |
| Accountable Officer | [Org B] | | |
| DPO | [Org B] | | |

---

*This is a read-only preview template. Export and formal sign-off require the premium IGenie product.*
"""


def get_dsa_preview() -> str:
    return DSA_PREVIEW
