import { useMemo, useState } from 'react'
import { BriefcaseBusiness, Filter, Plus, Search, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import useAppData from '../context/useAppData'
import ApplicationTable from '../components/ApplicationTable'
import ConfirmDialog from '../components/ConfirmDialog'
import EditApplicationModal from '../components/EditApplicationModal'
import EmptyState from '../components/EmptyState'
import Loader from '../components/Loader'
import useApplicationActions from '../hooks/useApplicationActions'

export default function Applications() {
  const { applications, loading, error, refresh } = useAppData()
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('')
  const [jobType, setJobType] = useState('')
  const actions = useApplicationActions()
  const filtersActive = Boolean(query.trim() || status || jobType)

  const filtered = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase()
    return applications.filter((application) => {
      const matchesSearch = !normalized || application.companyName.toLocaleLowerCase().includes(normalized) || application.jobRole.toLocaleLowerCase().includes(normalized)
      return matchesSearch && (!status || application.status === status) && (!jobType || application.jobType === jobType)
    })
  }, [applications, query, status, jobType])

  const clearFilters = () => { setQuery(''); setStatus(''); setJobType('') }

  return (
    <>
      <section className="page-intro"><div><span className="eyebrow">YOUR OPPORTUNITIES</span><h1>All applications</h1><p>Stay on top of every role, conversation, and next step.</p></div><Link className="button button-primary" to="/new"><Plus size={17} /> Add application</Link></section>
      <section className="panel applications-panel">
        <div className="list-toolbar"><div className="list-count"><span className="count-icon"><BriefcaseBusiness size={17} /></span><div><strong>{filtersActive ? filtered.length : applications.length} <span>application{(filtersActive ? filtered.length : applications.length) === 1 ? '' : 's'}</span></strong><small>{filtersActive ? `of ${applications.length} total` : 'in your pipeline'}</small></div></div><div className="filter-controls">
          <label className="search-box"><Search size={17} /><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search companies or roles" aria-label="Search company or job role" />{query && <button className="search-clear" type="button" onClick={() => setQuery('')} aria-label="Clear search"><X size={15} /></button>}</label>
          <label className="select-filter"><Filter size={15} /><select value={status} onChange={(event) => setStatus(event.target.value)} aria-label="Filter by status"><option value="">All statuses</option><option>Applied</option><option>Interview</option><option>Selected</option><option>Rejected</option></select></label>
          <label className="select-filter job-filter"><Filter size={15} /><select value={jobType} onChange={(event) => setJobType(event.target.value)} aria-label="Filter by job type"><option value="">All job types</option><option>Full-time</option><option>Internship</option><option>Part-time</option></select></label>
          {filtersActive && <button type="button" className="clear-filter" onClick={clearFilters}>Clear</button>}
        </div></div>
        {error && <div className="error-banner" role="alert"><span>{error}</span><button type="button" className="text-button" onClick={refresh}>Try again</button></div>}
        {loading ? <Loader /> : filtered.length ? <ApplicationTable applications={filtered} onEdit={actions.setEditing} onDelete={actions.setDeleting} /> : <EmptyState filtered={filtersActive} onClear={clearFilters} />}
      </section>
      {actions.editing && <EditApplicationModal application={actions.editing} onSave={actions.save} onClose={() => actions.setEditing(null)} />}
      {actions.deleting && <ConfirmDialog message={`This will permanently remove your ${actions.deleting.jobRole} application at ${actions.deleting.companyName}. This action cannot be undone.`} onCancel={() => actions.setDeleting(null)} onConfirm={actions.confirmDelete} busy={actions.deleteBusy} />}
    </>
  )
}
