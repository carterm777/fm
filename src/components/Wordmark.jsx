export default function Wordmark({ tone = 'dark', size = 'md', href = '#top' }) {
  return (
    <a
      className={`wordmark wordmark--${tone} wordmark--${size}`}
      href={href}
      aria-label="FM Lighting and Electrical — back to top"
    >
      <span className="wordmark__fm" aria-hidden="true">
        FM
        <span className="lume wordmark__lume" />
      </span>
      <span className="wordmark__text" aria-hidden="true">
        <span className="wordmark__line1">Lighting &amp; Electrical</span>
        <span className="wordmark__line2 t-label">Master Electricians</span>
      </span>
    </a>
  );
}
