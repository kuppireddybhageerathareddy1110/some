import { apiUrl, readError } from "../api"

export default function Toolbar({
  code,
  onCompile,
  compileStatus,
  sidebarOpen,
  onToggleSidebar,
  onOpenTemplates,
  addToast,
}) {
  const download = async (format) => {
    addToast("info", `Preparing ${format.toUpperCase()} download...`)

    try {
      const form = new FormData()
      form.append("latex_code", code)
      form.append("format", format)

      const res = await fetch(apiUrl("/convert"), {
        method: "POST",
        body: form,
      })

      if (!res.ok) {
        const message = await readError(res, `${format.toUpperCase()} conversion failed`)
        addToast("error", message)
        return
      }

      const blob = await res.blob()
      const url = URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = `document.${format}`
      a.click()
      URL.revokeObjectURL(url)

      addToast("success", `${format.toUpperCase()} downloaded successfully`)
    } catch (err) {
      addToast("error", `Download failed: ${err.message}`)
    }
  }

  const statusLabels = {
    idle: "Ready",
    compiling: "Compiling...",
    success: "Compiled",
    error: "Error",
  }

  return (
    <header className="app-header">
      <button
        className="btn btn-icon"
        onClick={onToggleSidebar}
        title={sidebarOpen ? "Hide sidebar" : "Show sidebar"}
      >
        {sidebarOpen ? "<" : ">"}
      </button>

      <div className="logo">
        <div className="logo-icon">Tx</div>
        <span className="logo-text">TeXFlow</span>
      </div>

      <div className="header-separator" />

      <button className="btn btn-success" onClick={onCompile} title="Ctrl+S">
        Compile
      </button>

      <div className={`status-badge ${compileStatus}`}>
        <span className="status-dot" />
        {statusLabels[compileStatus]}
      </div>

      <div className="spacer" />

      <button className="btn" onClick={onOpenTemplates}>
        Templates
      </button>

      <div className="header-separator" />

      <button className="btn" onClick={() => download("pdf")} title="Download PDF">
        PDF
      </button>

      <button className="btn" onClick={() => download("docx")} title="Download DOCX">
        DOCX
      </button>
    </header>
  )
}
