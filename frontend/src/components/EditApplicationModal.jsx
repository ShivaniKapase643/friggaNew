import { useEffect, useState } from 'react'
import { X } from 'lucide-react'
import ApplicationForm from './ApplicationForm'
import Loader from './Loader'
import { applicationService, getErrorMessage } from '../services/applicationService'

export default function EditApplicationModal({ application, onSave, onClose }) {
  const [record, setRecord] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    let mounted = true
    applicationService.get(application._id)
      .then((response) => { if (mounted) setRecord(response.data) })
      .catch((requestError) => { if (mounted) setError(getErrorMessage(requestError)) })
    return () => { mounted = false }
  }, [application._id])

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="edit-modal" role="dialog" aria-modal="true" aria-labelledby="edit-title">
        <div className="modal-heading"><div><span className="eyebrow">APPLICATION DETAILS</span><h2 id="edit-title">Edit application</h2></div><button className="icon-button" type="button" onClick={onClose} aria-label="Close edit form"><X size={20} /></button></div>
        {error ? <div className="inline-error">{error}</div> : record ? <ApplicationForm initialData={record} onSubmit={(values) => onSave(record._id, values)} onCancel={onClose} submitLabel="Save changes" /> : <Loader label="Loading application…" compact />}
      </section>
    </div>
  )
}
