import { BriefcaseBusiness, Search } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function EmptyState({ filtered = false, onClear }) {
  return (
    <div className="empty-state">
      <span className="empty-icon">{filtered ? <Search size={25} /> : <BriefcaseBusiness size={25} />}</span>
      <h3>{filtered ? 'No matching applications' : 'Your next opportunity starts here'}</h3>
      <p>{filtered ? 'Try a different search or clear your filters to see more results.' : 'Keep your job search organized by adding your first application.'}</p>
      {filtered ? <button className="button button-secondary" type="button" onClick={onClear}>Clear filters</button> : <Link className="button button-primary" to="/new">Add an application</Link>}
    </div>
  )
}
