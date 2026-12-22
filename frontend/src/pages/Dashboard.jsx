import { Link } from 'react-router-dom'
import { ArrowRight, BriefcaseBusiness, CheckCircle2, CircleX, Clock3, Plus, Send, Sparkles } from 'lucide-react'
import useAppData from '../context/useAppData'
import ApplicationTable from '../components/ApplicationTable'
import ConfirmDialog from '../components/ConfirmDialog'
import EditApplicationModal from '../components/EditApplicationModal'
import Loader from '../components/Loader'
import StatsCard from '../components/StatsCard'
import useApplicationActions from '../hooks/useApplicationActions'

const statItems = [
  { key: 'total', label: 'Total applications', icon: BriefcaseBusiness, tone: 'tone-indigo', helper: 'Across all your roles' },
  { key: 'applied', label: 'Applied', icon: Send, tone: 'tone-blue', helper: 'Waiting to hear back' },
  { key: 'interview', label: 'Interview', icon: Clock3, tone: 'tone-amber', helper: 'Conversations in progress' },
  { key: 'selected', label: 'Selected', icon: CheckCircle2, tone: 'tone-green', helper: 'Offers and wins' },
  { key: 'rejected', label: 'Rejected', icon: CircleX, tone: 'tone-rose', helper: 'On to the next one' },
]

export default function Dashboard() {
  const { applications, stats, loading, error, refresh } = useAppData()
  const actions = useApplicationActions()
  const recent = applications.slice(0, 5)

  return (
    <>
      <section className="welcome-banner">
        <div className="welcome-copy"><span className="eyebrow eyebrow-light"><Sparkles size={13} /> YOUR CAREER DASHBOARD</span><h1>A little progress,<br /><span>a lot of momentum.</span></h1><p>Keep your job search moving. Every application is a step closer.</p><Link className="button button-white" to="/new"><Plus size={17} /> Track an application</Link></div>
        <div className="welcome-art" aria-hidden="true"><div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" /><div className="art-card"><span className="art-card-icon"><BriefcaseBusiness size={19} /></span><span className="art-card-copy"><b>Your next chapter</b><small>is taking shape</small></span><span className="art-check"><CheckCircle2 size={17} /></span></div><div className="art-spark spark-a">✦</div><div className="art-spark spark-b">✧</div></div>
      </section>

      <section className="stats-grid" aria-label="Application statistics">
        {statItems.map((item) => <StatsCard key={item.key} {...item} value={loading ? '—' : stats[item.key]} />)}
      </section>

      {error && <div className="error-banner" role="alert"><span>{error}</span><button type="button" className="text-button" onClick={refresh}>Try again</button></div>}
      <section className="panel recent-panel">
        <div className="panel-heading"><div><span className="eyebrow">YOUR PIPELINE</span><h2>Recent applications</h2><p>A quick look at the opportunities you’re pursuing.</p></div><Link to="/applications" className="button button-quiet">View all <ArrowRight size={16} /></Link></div>
        {loading ? <Loader label="Syncing your applications…" /> : recent.length ? <ApplicationTable applications={recent} compact onEdit={actions.setEditing} onDelete={actions.setDeleting} /> : <div className="dashboard-empty"><span className="empty-icon"><BriefcaseBusiness size={23} /></span><div><strong>No applications yet</strong><p>Add your first role to start building your job search pipeline.</p></div><Link className="button button-primary" to="/new">Add application <ArrowRight size={15} /></Link></div>}
      </section>

      {actions.editing && <EditApplicationModal application={actions.editing} onSave={actions.save} onClose={() => actions.setEditing(null)} />}
      {actions.deleting && <ConfirmDialog message={`This will permanently remove your ${actions.deleting.jobRole} application at ${actions.deleting.companyName}. This action cannot be undone.`} onCancel={() => actions.setDeleting(null)} onConfirm={actions.confirmDelete} busy={actions.deleteBusy} />}
    </>
  )
}
