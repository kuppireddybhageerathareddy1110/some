import { useState, useCallback, useEffect, useRef } from "react"
import LatexEditor from "./components/Editor"
import PreviewPane from "./components/PreviewPane"
import Toolbar from "./components/Toolbar"
import Sidebar from "./components/Sidebar"
import LogPanel from "./components/LogPanel"
import TemplateModal from "./components/TemplateModal"
import ToastContainer from "./components/Toast"
import FormatToolbar from "./components/FormatToolbar"
import "./App.css"

const DEFAULT_CODE = `\\documentclass[12pt]{article}
\\usepackage[utf8]{inputenc}
\\usepackage[T1]{fontenc}
\\usepackage{amsmath, amssymb}
\\usepackage{graphicx}
\\usepackage{hyperref}
\\usepackage[margin=1in]{geometry}

\\title{Welcome to TeXFlow}
\\author{Your Name}
\\date{\\today}

\\begin{document}

\\maketitle

\\section{Introduction}
Welcome to \\textbf{TeXFlow} --- your premium LaTeX editor.

Write your LaTeX code on the left, and see the compiled PDF on the right.

\\section{Features}
\\begin{itemize}
    \\item Real-time PDF preview
    \\item Export to PDF and DOCX
    \\item Rich template gallery
    \\item LaTeX formatting toolbar
    \\item Syntax highlighting with Monaco editor
\\end{itemize}

\\section{Mathematics}
TeXFlow handles beautiful math:

\\begin{equation}
    E = mc^2
\\end{equation}

\\begin{equation}
    \\int_{-\\infty}^{\\infty} e^{-x^2} \\, dx = \\sqrt{\\pi}
\\end{equation}

\\end{document}`

export default function App() {
  const [code, setCode] = useState(DEFAULT_CODE)
  const [trigger, setTrigger] = useState(0)
  const [compileStatus, setCompileStatus] = useState("idle") // idle | compiling | success | error
  const [logs, setLogs] = useState([])
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [templateModalOpen, setTemplateModalOpen] = useState(false)
  const [toasts, setToasts] = useState([])
  const [splitPos, setSplitPos] = useState(50) // percentage

  const editorRef = useRef(null)

  const addToast = useCallback((type, message) => {
    const id = Date.now()
    setToasts(prev => [...prev, { id, type, message }])
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id))
    }, 4000)
  }, [])

  const recompile = useCallback(() => {
    setTrigger(t => t + 1)
  }, [])

  const handleTemplateSelect = useCallback((templateCode) => {
    setCode(templateCode)
    setTemplateModalOpen(false)
    addToast("success", "Template loaded successfully")
    // Auto-compile after loading template
    setTimeout(() => setTrigger(t => t + 1), 300)
  }, [addToast])

  const insertSnippet = useCallback((before, after = "") => {
    if (editorRef.current) {
      editorRef.current.insertSnippet(before, after)
    }
  }, [])

  // Keyboard shortcuts
  useEffect(() => {
    const handler = (e) => {
      // Ctrl+S or Cmd+S -> Compile
      if ((e.ctrlKey || e.metaKey) && e.key === "s") {
        e.preventDefault()
        recompile()
      }
      // Ctrl+B -> Bold
      if ((e.ctrlKey || e.metaKey) && e.key === "b") {
        e.preventDefault()
        insertSnippet("\\textbf{", "}")
      }
      // Ctrl+I -> Italic
      if ((e.ctrlKey || e.metaKey) && e.key === "i") {
        e.preventDefault()
        insertSnippet("\\textit{", "}")
      }
    }
    window.addEventListener("keydown", handler)
    return () => window.removeEventListener("keydown", handler)
  }, [recompile, insertSnippet])

  return (
    <div className="app-layout">

      {/* HEADER */}
      <Toolbar
        code={code}
        onCompile={recompile}
        compileStatus={compileStatus}
        sidebarOpen={sidebarOpen}
        onToggleSidebar={() => setSidebarOpen(s => !s)}
        onOpenTemplates={() => setTemplateModalOpen(true)}
        addToast={addToast}
      />

      {/* BODY */}
      <div className="app-body">

        <Sidebar
          open={sidebarOpen}
          onOpenTemplates={() => setTemplateModalOpen(true)}
        />

        <div className="editor-area">

          <div className="split-container">

            {/* LEFT: Editor */}
            <div className="pane" style={{ flex: `0 0 ${splitPos}%` }}>
              <FormatToolbar onInsert={insertSnippet} />
              <div className="pane-header">
                <span className="pane-header-icon">TEX</span>
                <span>Editor</span>
                <span style={{ marginLeft: 'auto', fontSize: 11, color: 'var(--text-muted)' }}>
                  Ctrl+S to compile
                </span>
              </div>
              <div className="pane-body">
                <LatexEditor ref={editorRef} value={code} onChange={setCode} />
              </div>
            </div>

            {/* RESIZER */}
            <Resizer onResize={setSplitPos} />

            {/* RIGHT: Preview */}
            <div className="pane" style={{ flex: 1 }}>
              <div className="pane-header">
                <span className="pane-header-icon">PDF</span>
                <span>PDF Preview</span>
              </div>
              <div className="pane-body">
                <PreviewPane
                  code={code}
                  trigger={trigger}
                  onStatusChange={setCompileStatus}
                  onLogs={setLogs}
                  addToast={addToast}
                />
              </div>
            </div>

          </div>

          {/* LOG PANEL */}
          <LogPanel logs={logs} />

        </div>

      </div>

      {/* TEMPLATE MODAL */}
      {templateModalOpen && (
        <TemplateModal
          onSelect={handleTemplateSelect}
          onClose={() => setTemplateModalOpen(false)}
        />
      )}

      {/* TOASTS */}
      <ToastContainer toasts={toasts} />

    </div>
  )
}


/* ----- Resizer Component ----- */
function Resizer({ onResize }) {
  const resizerRef = useRef(null)

  const handleMouseDown = (e) => {
    e.preventDefault()
    const container = resizerRef.current?.parentElement
    if (!container) return

    const onMouseMove = (e) => {
      const rect = container.getBoundingClientRect()
      const pct = ((e.clientX - rect.left) / rect.width) * 100
      const clamped = Math.max(20, Math.min(80, pct))
      onResize(clamped)
    }

    const onMouseUp = () => {
      document.removeEventListener("mousemove", onMouseMove)
      document.removeEventListener("mouseup", onMouseUp)
      resizerRef.current?.classList.remove("active")
    }

    resizerRef.current?.classList.add("active")
    document.addEventListener("mousemove", onMouseMove)
    document.addEventListener("mouseup", onMouseUp)
  }

  return <div ref={resizerRef} className="resizer" onMouseDown={handleMouseDown} />
}
