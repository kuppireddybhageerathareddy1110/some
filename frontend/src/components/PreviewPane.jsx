import { useEffect, useRef, useState } from "react"
import { apiUrl, readError } from "../api"

export default function PreviewPane({ code, trigger, onStatusChange, onLogs, addToast }) {
  const [url, setUrl] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const prevUrlRef = useRef(null)

  useEffect(() => {
    if (!trigger) return undefined

    const controller = new AbortController()

    const compile = async () => {
      setLoading(true)
      setError(null)
      onStatusChange("compiling")

      try {
        const form = new FormData()
        form.append("latex_code", code)

        const res = await fetch(apiUrl("/preview"), {
          method: "POST",
          body: form,
          signal: controller.signal,
        })

        if (!res.ok) {
          const message = await readError(res, "Compilation failed")
          setError(message)
          onStatusChange("error")
          onLogs([{ type: "error", message, line: null }])
          addToast("error", "Compilation failed; check logs")
          return
        }

        const blob = await res.blob()

        if (prevUrlRef.current) {
          URL.revokeObjectURL(prevUrlRef.current)
        }

        const pdfUrl = URL.createObjectURL(blob)
        prevUrlRef.current = pdfUrl
        setUrl(`${pdfUrl}#view=Fit&toolbar=0`)
        setError(null)
        onStatusChange("success")
        onLogs([{ type: "info", message: "Compilation successful", line: null }])
        addToast("success", "Compiled successfully")
      } catch (err) {
        if (err.name === "AbortError") return

        setError(`Network error: ${err.message}`)
        onStatusChange("error")
        onLogs([{ type: "error", message: err.message, line: null }])
        addToast("error", "Could not reach the server")
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    compile()

    return () => controller.abort()
  }, [addToast, code, onLogs, onStatusChange, trigger])

  useEffect(() => {
    return () => {
      if (prevUrlRef.current) {
        URL.revokeObjectURL(prevUrlRef.current)
      }
    }
  }, [])

  return (
    <div className="preview-container">
      {loading && (
        <div className="preview-loading">
          <div className="spinner" />
          <span className="preview-loading-text">Compiling LaTeX...</span>
        </div>
      )}

      {!loading && error && (
        <div className="preview-error">
          <span className="preview-error-icon">!</span>
          <span className="preview-error-title">Compilation Error</span>
          <div className="preview-error-msg">{error}</div>
        </div>
      )}

      {!loading && !error && !url && (
        <div className="preview-empty">
          <span className="preview-empty-icon">PDF</span>
          <div className="preview-empty-text">
            Click <strong>Compile</strong> or press<br />
            <span className="preview-empty-kbd">Ctrl</span> + <span className="preview-empty-kbd">S</span><br />
            to preview your document
          </div>
        </div>
      )}

      {!loading && !error && url && (
        <iframe
          src={url}
          className="preview-pdf"
          title="PDF Preview"
        />
      )}
    </div>
  )
}
