import { ArrowDownRight } from 'lucide-react'

export default function StatsCard({ label, value, icon: Icon, tone, helper }) {
  return (
    <article className="stat-card">
      <div className="stat-card-top">
        <span className={`stat-icon ${tone}`}><Icon size={19} strokeWidth={2} /></span>
        <span className="stat-trend">Live data</span>
      </div>
      <div className="stat-value">{value}</div>
      <div className="stat-label">{label}</div>
      <div className="stat-helper"><ArrowDownRight size={13} /> {helper}</div>
    </article>
  )
}
