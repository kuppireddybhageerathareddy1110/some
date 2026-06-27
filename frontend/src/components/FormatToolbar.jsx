export default function FormatToolbar({ onInsert }) {
  const buttons = [
    { label: "B", title: "Bold (Ctrl+B)", action: () => onInsert("\\textbf{", "}") },
    { label: "I", title: "Italic (Ctrl+I)", action: () => onInsert("\\textit{", "}") },
    { label: "U", title: "Underline", action: () => onInsert("\\underline{", "}") },
    { label: "TT", title: "Typewriter", action: () => onInsert("\\texttt{", "}") },
    "sep",
    { label: "Sec", title: "Section", action: () => onInsert("\\section{", "}") },
    { label: "Sub", title: "Subsection", action: () => onInsert("\\subsection{", "}") },
    { label: "SSub", title: "Subsubsection", action: () => onInsert("\\subsubsection{", "}") },
    "sep",
    { label: "$", title: "Inline Math", action: () => onInsert("$", "$") },
    { label: "$$", title: "Display Math", action: () => onInsert("\\[\n", "\n\\]") },
    { label: "Eq", title: "Equation environment", action: () => onInsert("\\begin{equation}\n  ", "\n\\end{equation}") },
    "sep",
    { label: "List", title: "Itemize (bullet list)", action: () => onInsert("\\begin{itemize}\n  \\item ", "\n\\end{itemize}") },
    { label: "1.", title: "Enumerate (numbered list)", action: () => onInsert("\\begin{enumerate}\n  \\item ", "\n\\end{enumerate}") },
    "sep",
    {
      label: "Tbl",
      title: "Table",
      action: () => onInsert(
        "\\begin{table}[h]\n\\centering\n\\begin{tabular}{|c|c|c|}\n\\hline\nA & B & C \\\\\\\\\n\\hline\n1 & 2 & 3 \\\\\\\\\n\\hline\n\\end{tabular}\n\\caption{",
        "}\n\\end{table}",
      ),
    },
    {
      label: "Fig",
      title: "Figure",
      action: () => onInsert(
        "\\begin{figure}[h]\n\\centering\n% \\includegraphics[width=0.8\\textwidth]{filename}\n\\caption{",
        "}\n\\end{figure}",
      ),
    },
    "sep",
    { label: "Fn", title: "Footnote", action: () => onInsert("\\footnote{", "}") },
    { label: "Link", title: "Hyperlink", action: () => onInsert("\\href{url}{", "}") },
    { label: "Cite", title: "Citation", action: () => onInsert("\\cite{", "}") },
  ]

  return (
    <div className="format-toolbar">
      {buttons.map((btn, i) => {
        if (btn === "sep") {
          return <div key={i} className="fmt-sep" />
        }

        return (
          <button
            key={i}
            className="fmt-btn"
            title={btn.title}
            onClick={btn.action}
            type="button"
          >
            {btn.label}
          </button>
        )
      })}
    </div>
  )
}
