import { useState } from 'react'
import { ArrowLeft, ArrowRight, BriefcaseBusiness, CalendarDays, Link2, MapPin, StickyNote } from 'lucide-react'
import { Link } from 'react-router-dom'

const emptyForm = {
  companyName: '', jobRole: '', location: '', jobType: 'Full-time',
  appliedDate: new Date().toISOString().slice(0, 10), status: 'Applied',
  description: '', applicationLink: '', notes: '',
}

function toFormValues(application) {
  if (!application) return emptyForm
  return {
    ...emptyForm,
    ...application,
    appliedDate: application.appliedDate ? new Date(application.appliedDate).toISOString().slice(0, 10) : '',
  }
}

export default function ApplicationForm({ initialData, onSubmit, onCancel, submitLabel = 'Save application' }) {
  const [form, setForm] = useState(() => toFormValues(initialData))
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)

  const change = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '' }))
  }

  const submit = async (event) => {
    event.preventDefault()
    const nextErrors = {}
    if (!form.companyName.trim()) nextErrors.companyName = 'Company name is required.'
    if (!form.jobRole.trim()) nextErrors.jobRole = 'Job role is required.'
    if (!form.appliedDate) nextErrors.appliedDate = 'Application date is required.'
    if (form.applicationLink.trim()) {
      try {
        const url = new URL(form.applicationLink)
        if (!['http:', 'https:'].includes(url.protocol)) throw new Error('Invalid protocol')
      } catch { nextErrors.applicationLink = 'Enter a valid URL beginning with http:// or https://.' }
    }
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return

    setSubmitting(true)
    try {
      await onSubmit({ ...form, companyName: form.companyName.trim(), jobRole: form.jobRole.trim(), appliedDate: new Date(`${form.appliedDate}T00:00:00`).toISOString() })
    } finally { setSubmitting(false) }
  }

  return (
    <form className="application-form" onSubmit={submit} noValidate>
      <div className="form-section-title"><span className="form-section-icon"><BriefcaseBusiness size={17} /></span><div><h3>Role details</h3><p>Start with the essentials of this opportunity.</p></div></div>
      <div className="form-grid">
        <label className="field"><span>Company name <i>*</i></span><input name="companyName" value={form.companyName} onChange={change} maxLength="120" placeholder="e.g. Northstar Labs" aria-invalid={Boolean(errors.companyName)} />{errors.companyName && <small className="field-error">{errors.companyName}</small>}</label>
        <label className="field"><span>Job role <i>*</i></span><input name="jobRole" value={form.jobRole} onChange={change} maxLength="120" placeholder="e.g. Product Designer" aria-invalid={Boolean(errors.jobRole)} />{errors.jobRole && <small className="field-error">{errors.jobRole}</small>}</label>
        <label className="field"><span>Location</span><span className="input-icon"><MapPin size={16} /><input name="location" value={form.location} onChange={change} maxLength="120" placeholder="City, state or remote" /></span></label>
        <label className="field"><span>Job type</span><select name="jobType" value={form.jobType} onChange={change}><option>Full-time</option><option>Internship</option><option>Part-time</option></select></label>
      </div>

      <div className="form-section-title form-section-spaced"><span className="form-section-icon"><CalendarDays size={17} /></span><div><h3>Application details</h3><p>Track when you applied and where things stand.</p></div></div>
      <div className="form-grid">
        <label className="field"><span>Application date <i>*</i></span><input type="date" name="appliedDate" value={form.appliedDate} onChange={change} aria-invalid={Boolean(errors.appliedDate)} />{errors.appliedDate && <small className="field-error">{errors.appliedDate}</small>}</label>
        <label className="field"><span>Current status</span><select name="status" value={form.status} onChange={change}><option>Applied</option><option>Interview</option><option>Selected</option><option>Rejected</option></select></label>
        <label className="field field-full"><span>Application link</span><span className="input-icon"><Link2 size={16} /><input type="url" name="applicationLink" value={form.applicationLink} onChange={change} maxLength="2048" placeholder="https://company.com/careers/role" aria-invalid={Boolean(errors.applicationLink)} /></span>{errors.applicationLink && <small className="field-error">{errors.applicationLink}</small>}</label>
        <label className="field field-full"><span>Job description</span><textarea name="description" value={form.description} onChange={change} maxLength="5000" rows="3" placeholder="A few details about the role…" /></label>
      </div>

      <div className="form-section-title form-section-spaced"><span className="form-section-icon"><StickyNote size={17} /></span><div><h3>Personal notes</h3><p>Save a reminder or prep notes for later.</p></div></div>
      <label className="field"><span>Notes</span><textarea name="notes" value={form.notes} onChange={change} maxLength="5000" rows="3" placeholder="Recruiter contact, follow-up date, interview prep…" /></label>
      <div className="form-actions">
        {onCancel ? <button className="button button-secondary" type="button" onClick={onCancel}><ArrowLeft size={16} /> Cancel</button> : <Link className="button button-secondary" to="/applications"><ArrowLeft size={16} /> Cancel</Link>}
        <button className="button button-primary" type="submit" disabled={submitting}>{submitting ? 'Saving…' : submitLabel}<ArrowRight size={16} /></button>
      </div>
    </form>
  )
}
