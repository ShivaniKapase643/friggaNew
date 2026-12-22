import { useCallback, useEffect, useMemo, useState } from 'react'
import { applicationService, getErrorMessage } from '../services/applicationService'
import AppContext from './app-context'

export function AppProvider({ children }) {
  const [applications, setApplications] = useState([])
  const [stats, setStats] = useState({ total: 0, applied: 0, interview: 0, selected: 0, rejected: 0 })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const refresh = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const [applicationResponse, statsResponse] = await Promise.all([
        applicationService.list(),
        applicationService.stats(),
      ])
      setApplications(applicationResponse.data)
      setStats(statsResponse.data)
    } catch (requestError) {
      setError(getErrorMessage(requestError))
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    let active = true
    Promise.all([applicationService.list(), applicationService.stats()])
      .then(([applicationResponse, statsResponse]) => {
        if (!active) return
        setApplications(applicationResponse.data)
        setStats(statsResponse.data)
      })
      .catch((requestError) => { if (active) setError(getErrorMessage(requestError)) })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [])

  const value = useMemo(() => ({ applications, stats, loading, error, refresh }), [applications, stats, loading, error, refresh])
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}
