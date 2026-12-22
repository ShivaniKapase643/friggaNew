import { useState } from 'react'
import useAppData from '../context/useAppData'
import useNotify from '../context/useNotify'
import { applicationService, getErrorMessage } from '../services/applicationService'

export default function useApplicationActions() {
  const { refresh } = useAppData()
  const notify = useNotify()
  const [editing, setEditing] = useState(null)
  const [deleting, setDeleting] = useState(null)
  const [deleteBusy, setDeleteBusy] = useState(false)

  const save = async (id, values) => {
    try {
      const response = await applicationService.update(id, values)
      setEditing(null)
      await refresh()
      notify(response.message || 'Application updated successfully.')
    } catch (error) { notify(getErrorMessage(error), 'error') }
  }

  const confirmDelete = async () => {
    if (!deleting) return
    setDeleteBusy(true)
    try {
      const response = await applicationService.remove(deleting._id)
      setDeleting(null)
      await refresh()
      notify(response.message || 'Application deleted successfully.')
    } catch (error) { notify(getErrorMessage(error), 'error') }
    finally { setDeleteBusy(false) }
  }

  return { editing, setEditing, deleting, setDeleting, deleteBusy, save, confirmDelete }
}
