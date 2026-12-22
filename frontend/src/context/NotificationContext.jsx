import { useCallback, useState } from 'react'
import { CheckCircle2, X, XCircle } from 'lucide-react'
import NotificationContext from './notification-context'

export function NotificationProvider({ children }) {
  const [notifications, setNotifications] = useState([])
  const notify = useCallback((message, type = 'success') => {
    const id = `${Date.now()}-${Math.random()}`
    setNotifications((current) => [...current, { id, message, type }])
    window.setTimeout(() => setNotifications((current) => current.filter((item) => item.id !== id)), 4200)
  }, [])
  const dismiss = (id) => setNotifications((current) => current.filter((item) => item.id !== id))

  return (
    <NotificationContext.Provider value={notify}>
      {children}
      <div className="toast-stack" aria-live="polite" aria-atomic="false">
        {notifications.map((item) => (
          <div className={`toast toast-${item.type}`} key={item.id} role="status">
            {item.type === 'error' ? <XCircle size={19} /> : <CheckCircle2 size={19} />}
            <span>{item.message}</span>
            <button type="button" className="icon-button toast-close" onClick={() => dismiss(item.id)} aria-label="Dismiss notification"><X size={16} /></button>
          </div>
        ))}
      </div>
    </NotificationContext.Provider>
  )
}
