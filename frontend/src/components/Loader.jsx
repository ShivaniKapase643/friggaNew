export default function Loader({ label = 'Loading applications…', compact = false }) {
  return (
    <div className={`loader-wrap${compact ? ' loader-compact' : ''}`} role="status" aria-live="polite">
      <span className="spinner" aria-hidden="true" />
      <span>{label}</span>
    </div>
  )
}
