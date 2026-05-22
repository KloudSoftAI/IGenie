export function DPIAApprovalBanner() {
  return (
    <div
      style={{
        background: '#EEEDFE',
        border: '1px solid #7F77DD',
        borderRadius: '8px',
        padding: '12px 16px',
        marginTop: '20px',
        fontSize: '12px',
        color: '#3C3489',
        lineHeight: '1.6',
      }}
    >
      <strong>⚠ Important — this is a drafting tool only.</strong> IGenie helps you
      structure your DPIA. The completed draft{' '}
      <strong>must be reviewed and formally approved</strong> by your organisation&apos;s
      Data Protection Officer (DPO), IG lead, or Caldicott Guardian before any processing
      begins. IGenie outputs do not constitute a legally valid DPIA without qualified
      sign-off.{' '}
      <a
        href="https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/accountability-and-governance/data-protection-impact-assessments-dpias/"
        target="_blank"
        rel="noreferrer"
        style={{ color: '#534AB7' }}
      >
        ICO DPIA guidance ↗
      </a>
    </div>
  )
}
