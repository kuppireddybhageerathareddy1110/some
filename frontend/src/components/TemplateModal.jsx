import { useEffect, useState } from "react"
import { apiUrl, fetchWithTimeout } from "../api"

const fallbackCode = {
  article: `\\documentclass[12pt]{article}
\\usepackage[margin=1in]{geometry}
\\usepackage{amsmath}

\\title{Article Title}
\\author{Your Name}
\\date{\\today}

\\begin{document}
\\maketitle

\\section{Introduction}
Start writing your article here.

\\section{Results}
Add equations, figures, and discussion.

\\end{document}`,
  report: `\\documentclass[12pt]{report}
\\usepackage[margin=1in]{geometry}

\\title{Technical Report}
\\author{Your Name}
\\date{\\today}

\\begin{document}
\\maketitle
\\tableofcontents

\\chapter{Overview}
Describe the background and scope.

\\chapter{Implementation}
Document the technical details.

\\end{document}`,
  beamer: `\\documentclass{beamer}
\\usetheme{Madrid}

\\title{Presentation Title}
\\author{Your Name}
\\date{\\today}

\\begin{document}

\\begin{frame}
  \\titlepage
\\end{frame}

\\begin{frame}{Overview}
  \\begin{itemize}
    \\item First point
    \\item Second point
  \\end{itemize}
\\end{frame}

\\end{document}`,
  letter: `\\documentclass[12pt]{letter}
\\usepackage[margin=1in]{geometry}

\\signature{Your Name}
\\address{Your Address}

\\begin{document}
\\begin{letter}{Recipient Name \\\\ Organization}

\\opening{Dear Sir or Madam,}

Write your letter here.

\\closing{Sincerely,}

\\end{letter}
\\end{document}`,
  resume: `\\documentclass[11pt]{article}
\\usepackage[margin=0.75in]{geometry}
\\pagestyle{empty}

\\begin{document}

\\begin{center}
  {\\Large\\textbf{Your Name}} \\\\
  email@example.com \\quad (555) 123-4567
\\end{center}

\\section*{Experience}
\\textbf{Role, Company} \\hfill 2024--Present
\\begin{itemize}
  \\item Describe your impact.
\\end{itemize}

\\section*{Education}
\\textbf{Degree, University}

\\end{document}`,
  math: `\\documentclass[12pt]{article}
\\usepackage[margin=1in]{geometry}
\\usepackage{amsmath, amssymb, amsthm}

\\title{Math Homework}
\\author{Your Name}
\\date{\\today}

\\begin{document}
\\maketitle

\\section*{Problem 1}
Prove the following statement.

\\begin{proof}
Write your proof here.
\\end{proof}

\\end{document}`,
}

const FALLBACK_TEMPLATES = [
  { id: "article", name: "Article", description: "Standard academic article", icon: "DOC", code: fallbackCode.article },
  { id: "report", name: "Technical Report", description: "Professional report with chapters", icon: "RPT", code: fallbackCode.report },
  { id: "beamer", name: "Presentation", description: "Beamer slide deck", icon: "SLD", code: fallbackCode.beamer },
  { id: "letter", name: "Formal Letter", description: "Professional letter", icon: "LTR", code: fallbackCode.letter },
  { id: "resume", name: "Resume / CV", description: "Clean professional resume", icon: "CV", code: fallbackCode.resume },
  { id: "math", name: "Math Homework", description: "Proofs and problem sets", icon: "MTH", code: fallbackCode.math },
]

export default function TemplateModal({ onSelect, onClose }) {
  const [templates, setTemplates] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchTemplates = async () => {
      try {
        const res = await fetchWithTimeout(apiUrl("/templates"))
        if (!res.ok) throw new Error("Template list is unavailable")

        const data = await res.json()
        setTemplates(data)
        setError(null)
      } catch (err) {
        setTemplates(FALLBACK_TEMPLATES)
        setError("Using local templates until the backend is available.")
      } finally {
        setLoading(false)
      }
    }

    fetchTemplates()
  }, [])

  const handleSelect = async (templateId) => {
    const selectedTemplate = templates.find((template) => template.id === templateId)
    const fallbackTemplate = FALLBACK_TEMPLATES.find((template) => template.id === templateId)

    if (selectedTemplate?.code) {
      onSelect(selectedTemplate.code)
      return
    }

    try {
      const res = await fetchWithTimeout(apiUrl(`/templates/${templateId}`))
      if (!res.ok) throw new Error("Template could not be loaded")

      const data = await res.json()
      onSelect(data.code || fallbackTemplate?.code)
    } catch (err) {
      if (fallbackTemplate?.code) {
        onSelect(fallbackTemplate.code)
        return
      }

      setError(err.name === "AbortError" ? "Template request timed out." : err.message)
    }
  }

  useEffect(() => {
    const handler = (e) => {
      if (e.key === "Escape") onClose()
    }
    window.addEventListener("keydown", handler)
    return () => window.removeEventListener("keydown", handler)
  }, [onClose])

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">Template Gallery</h2>
          <button className="modal-close" onClick={onClose} aria-label="Close templates">x</button>
        </div>

        <div className="modal-body">
          {error && <div className="modal-error">{error}</div>}

          {loading ? (
            <div className="modal-loading">
              <div className="spinner" />
              Loading templates...
            </div>
          ) : (
            templates.map((template) => (
              <button
                key={template.id}
                className="template-card"
                onClick={() => handleSelect(template.id)}
                type="button"
              >
                <span className="template-card-icon">{template.icon}</span>
                <span className="template-card-name">{template.name}</span>
                <span className="template-card-desc">{template.description}</span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
