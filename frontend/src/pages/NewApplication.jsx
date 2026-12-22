import { useNavigate } from 'react-router-dom'
import useAppData from '../context/useAppData'
import useNotify from '../context/useNotify'
import { applicationService, getErrorMessage } from '../services/applicationService'
import ApplicationForm from '../components/ApplicationForm'

export default function NewApplication() {
  const navigate = useNavigate()
  const { refresh } = useAppData()
  const notify = useNotify()

  const submit = async (values) => {
    try {
      const response = await applicationService.create(values)
      await refresh()
      notify(response.message || 'Application created successfully.')
      navigate('/applications')
    } catch (error) { notify(getErrorMessage(error), 'error') }
  }

  return <section className="form-page"><div className="page-intro"><div><span className="eyebrow">GROW YOUR PIPELINE</span><h1>Track a new role</h1><p>Save the important details and keep your search organized.</p></div></div><div className="panel form-panel"><ApplicationForm onSubmit={submit} /></div></section>
}
