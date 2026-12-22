import { BarChart3, Database, HeartHandshake, Layers3, SearchCheck, ShieldCheck } from 'lucide-react'

const features = [
  { icon: BarChart3, title: 'See the bigger picture', copy: 'A live dashboard brings your application totals and pipeline status into focus.' },
  { icon: SearchCheck, title: 'Find what you need', copy: 'Search companies and roles, then combine status and job-type filters.' },
  { icon: Database, title: 'Your data, persisted', copy: 'Applications are stored in MongoDB through a REST API—not browser-only demo state.' },
  { icon: ShieldCheck, title: 'Thoughtful validation', copy: 'Required fields, allowed statuses, and application URLs are checked before saving.' },
]

export default function About() {
  return (
    <div className="about-page"><section className="page-intro"><div><span className="eyebrow">ABOUT JOBTRACK</span><h1>Make the search feel manageable.</h1><p>JobTrack is a simple workspace for keeping every job application in one clear, dependable place.</p></div></section>
      <section className="about-hero panel"><div className="about-hero-mark"><Layers3 size={28} /></div><div><span className="eyebrow">BUILT FOR YOUR NEXT STEP</span><h2>Less juggling. More forward motion.</h2><p>From the first application to the final conversation, JobTrack helps students and job seekers remember where they applied, what happened, and what to do next.</p></div></section>
      <section className="about-feature-grid">{features.map(({ icon: Icon, title, copy }) => <article className="about-feature panel" key={title}><span className="feature-icon"><Icon size={20} /></span><h3>{title}</h3><p>{copy}</p></article>)}</section>
      <section className="stack-panel panel"><div><span className="eyebrow">THE STACK</span><h2>Built as a full-stack application</h2><p>React and Vite power the client, Express provides the REST API, and MongoDB persists application records.</p></div><div className="stack-pills"><span>React</span><span>Vite</span><span>Axios</span><span>React Router</span><span>Node.js</span><span>Express</span><span>Mongoose</span><span>MongoDB</span></div></section>
      <div className="honesty-note"><HeartHandshake size={17} /><p><strong>Development notes:</strong> Code0 activity entries are intentionally not invented. Record actual prompts and independent verification in the README after Code0 is used.</p></div>
    </div>
  )
}
