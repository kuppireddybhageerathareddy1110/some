import { useState } from "react"

export default function LogPanel({ logs }) {
  const [collapsed, setCollapsed] = useState(true)

  const errorCount = logs.filter((entry) => entry.type === "error").length
  const warnCount = logs.filter((entry) => entry.type === "warning").length

  return (
    <div className={`log-panel ${collapsed ? "collapsed" : ""}`}>
      <button
        className="log-header"
        onClick={() => setCollapsed((current) => !current)}
        type="button"
      >
        <span>Compile Logs</span>
        {errorCount > 0 && <span className="log-badge">{errorCount} error{errorCount !== 1 ? "s" : ""}</span>}
        {warnCount > 0 && <span className="log-badge warn">{warnCount} warning{warnCount !== 1 ? "s" : ""}</span>}
        <span className="log-toggle">v</span>
      </button>

      {!collapsed && (
        <div className="log-body">
          {logs.length === 0 ? (
            <div className="log-empty">No compilation logs yet. Click Compile to see output.</div>
          ) : (
            logs.map((entry, i) => (
              <div key={i} className={`log-entry ${entry.type}`}>
                {entry.line !== null && entry.line !== undefined && (
                  <span className="log-line-num">L{entry.line}</span>
                )}
                <span>
                  {entry.type === "error" && "x "}
                  {entry.type === "warning" && "! "}
                  {entry.type === "info" && "ok "}
                  {entry.message}
                </span>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  )
}
