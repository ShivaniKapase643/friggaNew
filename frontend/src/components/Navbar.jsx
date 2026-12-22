import { useLocation } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

const pageNames = { '/': 'Dashboard', '/applications': 'All applications', '/new': 'Add application', '/about': 'About project' }

export default function Navbar() {
  const { pathname } = useLocation()
  const title = pageNames[pathname] || 'JobTrack'
  return (
    <header className="topbar">
      <div className="breadcrumbs"><span>Workspace</span><ChevronRight size={14} /><strong>{title}</strong></div>
      <div className="topbar-right"><span className="today-label">Your job search, at a glance</span><span className="topbar-divider" /><span className="avatar" aria-label="JobTrack user">JT</span></div>
    </header>
  )
}
