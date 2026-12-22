import { AlertTriangle, X } from 'lucide-react'

export default function ConfirmDialog({ title = 'Delete application?', message, onConfirm, onCancel, busy = false }) {
  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onCancel()}>
      <section className="dialog-card" role="alertdialog" aria-modal="true" aria-labelledby="confirm-title" aria-describedby="confirm-message">
        <button className="icon-button modal-close" type="button" onClick={onCancel} aria-label="Close dialog"><X size={18} /></button>
        <span className="dialog-warning"><AlertTriangle size={22} /></span>
        <h2 id="confirm-title">{title}</h2><p id="confirm-message">{message}</p>
        <div className="dialog-actions"><button className="button button-secondary" type="button" onClick={onCancel} disabled={busy}>Keep it</button><button className="button button-danger" type="button" onClick={onConfirm} disabled={busy}>{busy ? 'Deleting…' : 'Delete application'}</button></div>
      </section>
    </div>
  )
}
