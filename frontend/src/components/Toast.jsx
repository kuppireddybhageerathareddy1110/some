export default function ToastContainer({ toasts }) {
  const icons = {
    success: "ok",
    error: "x",
    info: "i",
    warning: "!",
  }

  return (
    <div className="toast-container" aria-live="polite" aria-atomic="true">
      {toasts.map((toast) => (
        <div key={toast.id} className={`toast ${toast.type}`}>
          <span className="toast-icon">{icons[toast.type] || "i"}</span>
          <span>{toast.message}</span>
        </div>
      ))}
    </div>
  )
}
