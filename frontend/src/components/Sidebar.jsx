import { NavLink } from 'react-router-dom'
import { BriefcaseBusiness, ClipboardList, LayoutDashboard, Plus, Sparkles } from 'lucide-react'

const links = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/applications', label: 'All applications', icon: ClipboardList },
  { to: '/new', label: 'Add application', icon: Plus },
  { to: '/about', label: 'About project', icon: Sparkles },
]

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <NavLink to="/" className="brand" aria-label="JobTrack dashboard">
        <span className="brand-mark"><BriefcaseBusiness size={21} strokeWidth={2.2} /></span>
        <span>jobtrack<span className="brand-period">.</span></span>
      </NavLink>
      <div className="nav-caption">WORKSPACE</div>
      <nav className="sidebar-nav" aria-label="Main navigation">
        {links.map(({ to, label, icon: Icon, end }) => (
          <NavLink key={to} to={to} end={end} className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
            <Icon size={18} strokeWidth={1.9} /><span>{label}</span>
            {label === 'Add application' && <span className="nav-plus">+</span>}
          </NavLink>
        ))}
      </nav>
      <div className="sidebar-bottom">
        <div className="sidebar-tip"><span className="tip-icon"><Sparkles size={16} /></span><strong>Small steps add up.</strong><p>Keep every opportunity moving forward.</p></div>
        <div className="sidebar-foot">Your career, organized.</div>
      </div>
    </aside>
  )
}
