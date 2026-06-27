export default function Sidebar({ open, onOpenTemplates }) {
  const files = [
    { name: "main.tex", icon: "TEX", active: true },
    { name: "references.bib", icon: "BIB", active: false },
    { name: "figures/", icon: "DIR", active: false },
    { name: "sections/", icon: "DIR", active: false },
  ]

  return (
    <aside className={`sidebar ${open ? "" : "collapsed"}`}>
      <div className="sidebar-header">
        <span className="sidebar-title">Project Files</span>
      </div>

      <div className="sidebar-content">
        {files.map((file) => (
          <div
            key={file.name}
            className={`file-item ${file.active ? "active" : ""}`}
          >
            <span className="file-icon">{file.icon}</span>
            <span className="file-name">{file.name}</span>
          </div>
        ))}

        <div className="sidebar-divider" />

        <div className="sidebar-header sidebar-subheader">
          <span className="sidebar-title">Quick Start</span>
        </div>

        <button className="file-item file-button" onClick={onOpenTemplates} type="button">
          <span className="file-icon">TPL</span>
          <span className="file-name">Template Gallery</span>
        </button>

        <div className="file-item">
          <span className="file-icon">REF</span>
          <span className="file-name">LaTeX Reference</span>
        </div>

        <div className="sidebar-divider" />

        <div className="sidebar-header sidebar-subheader">
          <span className="sidebar-title">Shortcuts</span>
        </div>

        <div className="shortcut-list">
          <div><kbd>Ctrl+S</kbd> Compile</div>
          <div><kbd>Ctrl+B</kbd> Bold</div>
          <div><kbd>Ctrl+I</kbd> Italic</div>
        </div>
      </div>
    </aside>
  )
}
