"""DSPT mandatory assertions — 10 National Data Guardian data security standards."""

from models.dspt_models import DsptItem

DSPT_ITEMS: list[DsptItem] = [
    DsptItem(
        id=1,
        title="Personal Confidentiality",
        description=(
            "All staff ensure that personal confidential data is handled, "
            "stored and transmitted securely."
        ),
        evidence_required="Training completion records, policy acknowledgements",
        category="People",
    ),
    DsptItem(
        id=2,
        title="Staff Responsibilities",
        description=(
            "All staff understand their responsibilities for handling "
            "information and receive appropriate training."
        ),
        evidence_required="Role descriptions, IG policy sign-off records",
        category="People",
    ),
    DsptItem(
        id=3,
        title="Training",
        description=(
            "All staff complete annual information governance training "
            "and understand data security policies."
        ),
        evidence_required="LMS completion reports, training matrix",
        category="People",
    ),
    DsptItem(
        id=4,
        title="Managing Data Access",
        description=(
            "Access to personal confidential data is controlled and limited "
            "to staff who require it for their role."
        ),
        evidence_required="Access control reviews, RBAC audit logs",
        category="Process",
    ),
    DsptItem(
        id=5,
        title="Process Reviews",
        description=(
            "Processes are in place to ensure data security is reviewed "
            "when changes are made to systems or ways of working."
        ),
        evidence_required="Change management records, IG impact assessments",
        category="Process",
    ),
    DsptItem(
        id=6,
        title="Responding to Incidents",
        description=(
            "There are effective processes in place to identify and respond "
            "to data security incidents and near misses."
        ),
        evidence_required="Incident register, breach notification procedures",
        category="Process",
    ),
    DsptItem(
        id=7,
        title="Continuity Planning",
        description=(
            "Business continuity plans include arrangements for protecting "
            "and restoring access to personal confidential data."
        ),
        evidence_required="BCP documentation, DR test results",
        category="Process",
    ),
    DsptItem(
        id=8,
        title="Unsupported Systems",
        description=(
            "No unsupported operating systems, software or internet browsers "
            "are used to access or process personal confidential data."
        ),
        evidence_required="Asset inventory, end-of-life system register",
        category="Technology",
    ),
    DsptItem(
        id=9,
        title="IT Protection",
        description=(
            "A range of effective technical measures are applied to protect "
            "IT systems and personal confidential data."
        ),
        evidence_required="Penetration test reports, encryption policies",
        category="Technology",
    ),
    DsptItem(
        id=10,
        title="Accountable Suppliers",
        description=(
            "Suppliers who process personal confidential data on the "
            "organisation's behalf meet data security requirements."
        ),
        evidence_required="Supplier DPIAs, contract clauses, DTAC evidence",
        category="Technology",
    ),
]


def get_dspt_items() -> list[DsptItem]:
    return DSPT_ITEMS
