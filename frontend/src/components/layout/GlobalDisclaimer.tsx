interface GlobalDisclaimerProps {
  children: React.ReactNode
}

export default function GlobalDisclaimer({ children }: GlobalDisclaimerProps) {
  return (
    <>
      <div
        style={{
          background: '#EEEDFE',
          borderBottom: '1px solid #7F77DD',
          padding: '8px 20px',
          fontSize: '12px',
          color: '#3C3489',
          display: 'flex',
          gap: '8px',
          alignItems: 'center',
          marginLeft: '220px',
        }}
      >
        <span>ℹ</span>
        <span>
          <strong>IGenie Free is a drafting assistance tool only.</strong> All outputs
          require review and formal sign-off by a qualified DPO or IG professional. Not
          legal advice. Not a substitute for qualified information governance expertise.{' '}
          <a
            href="https://ico.org.uk"
            target="_blank"
            rel="noreferrer"
            style={{ color: '#534AB7' }}
          >
            ICO guidance ↗
          </a>
        </span>
      </div>
      {children}
    </>
  )
}
