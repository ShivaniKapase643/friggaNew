import { CalendarDays, MapPin, Pencil, Trash2 } from 'lucide-react'
import { formatDate } from '../utils/date'

export function StatusBadge({ status }) {
  const key = (status || 'Applied').toLowerCase()
  return <span className={`status-badge status-${key}`}><span className="status-dot" />{status || 'Applied'}</span>
}

export default function ApplicationTable({ applications, onEdit, onDelete, compact = false }) {
  if (!applications.length) return null
  return (
    <div className={`table-scroll${compact ? ' table-compact' : ''}`}>
      <table className="applications-table">
        <thead><tr><th>Company / role</th><th>Location</th><th>Job type</th><th>Applied on</th><th>Status</th><th className="actions-heading">Actions</th></tr></thead>
        <tbody>{applications.map((application) => (
          <tr key={application._id}>
            <td><div className="company-cell"><span className="company-avatar">{(application.companyName || '?').slice(0, 1).toUpperCase()}</span><div><strong>{application.companyName}</strong><span>{application.jobRole}</span></div></div></td>
            <td><span className="table-subtle"><MapPin size={14} />{application.location || '—'}</span></td>
            <td>{application.jobType}</td>
            <td><span className="table-subtle"><CalendarDays size={14} />{formatDate(application.appliedDate)}</span></td>
            <td><StatusBadge status={application.status} /></td>
            <td><div className="row-actions"><button type="button" className="icon-button" onClick={() => onEdit(application)} aria-label={`Edit ${application.companyName}`} title="Edit application"><Pencil size={16} /></button><button type="button" className="icon-button delete-action" onClick={() => onDelete(application)} aria-label={`Delete ${application.companyName}`} title="Delete application"><Trash2 size={16} /></button></div></td>
          </tr>
        ))}</tbody>
      </table>
    </div>
  )
}
