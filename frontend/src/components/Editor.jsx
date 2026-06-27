import { forwardRef, useImperativeHandle, useRef } from "react"
import Editor from "@monaco-editor/react"

const LatexEditor = forwardRef(function LatexEditor({ value, onChange }, ref) {
  const editorInstance = useRef(null)
  const monacoInstance = useRef(null)

  useImperativeHandle(ref, () => ({
    insertSnippet(before, after = "") {
      const editor = editorInstance.current
      if (!editor) return

      const selection = editor.getSelection()
      const model = editor.getModel()
      if (!selection || !model) return

      const selectedText = model.getValueInRange(selection)
      const newText = before + selectedText + after

      editor.executeEdits("snippet", [{
        range: selection,
        text: newText,
        forceMoveMarkers: true
      }])

      // Place cursor after the inserted text (before the 'after' part)
      if (after && selectedText === "") {
        const pos = editor.getPosition()
        if (pos) {
          const newPos = { lineNumber: pos.lineNumber, column: pos.column - after.length }
          editor.setPosition(newPos)
        }
      }

      editor.focus()
    }
  }))

  const handleMount = (editor, monaco) => {
    editorInstance.current = editor
    monacoInstance.current = monaco

    // Register LaTeX language if not present
    if (!monaco.languages.getLanguages().some(l => l.id === 'latex')) {
      monaco.languages.register({ id: 'latex' })

      monaco.languages.setMonarchTokensProvider('latex', {
        tokenizer: {
          root: [
            [/\\[a-zA-Z@]+/, 'keyword'],
            [/\{/, 'delimiter.curly'],
            [/\}/, 'delimiter.curly'],
            [/\[/, 'delimiter.square'],
            [/\]/, 'delimiter.square'],
            [/%.*$/, 'comment'],
            [/\$\$/, 'string.math'],
            [/\$/, 'string.math'],
            [/\\\\/, 'keyword'],
            [/&/, 'operator'],
          ]
        }
      })

      monaco.editor.defineTheme('texflow-dark', {
        base: 'vs-dark',
        inherit: true,
        rules: [
          { token: 'keyword', foreground: '818cf8', fontStyle: 'bold' },
          { token: 'comment', foreground: '6b7280', fontStyle: 'italic' },
          { token: 'string.math', foreground: '34d399' },
          { token: 'delimiter.curly', foreground: 'fbbf24' },
          { token: 'delimiter.square', foreground: '60a5fa' },
          { token: 'operator', foreground: 'f472b6' },
        ],
        colors: {
          'editor.background': '#0f172a',
          'editor.foreground': '#e2e8f0',
          'editor.lineHighlightBackground': '#1e293b',
          'editor.selectionBackground': '#6366f133',
          'editorCursor.foreground': '#818cf8',
          'editorLineNumber.foreground': '#475569',
          'editorLineNumber.activeForeground': '#94a3b8',
          'editor.selectionHighlightBackground': '#6366f122',
        }
      })
    }

    monaco.editor.setTheme('texflow-dark')

    // Auto-closing pairs for LaTeX
    monaco.languages.setLanguageConfiguration('latex', {
      autoClosingPairs: [
        { open: '{', close: '}' },
        { open: '[', close: ']' },
        { open: '(', close: ')' },
        { open: '$', close: '$' },
      ],
      surroundingPairs: [
        { open: '{', close: '}' },
        { open: '[', close: ']' },
        { open: '(', close: ')' },
        { open: '$', close: '$' },
      ],
      brackets: [
        ['{', '}'],
        ['[', ']'],
        ['(', ')'],
      ]
    })
  }

  const handleChange = (v) => {
    if (v !== undefined) {
      onChange(v)
    }
  }

  return (
    <Editor
      height="100%"
      language="latex"
      theme="texflow-dark"
      value={value}
      onChange={handleChange}
      onMount={handleMount}
      options={{
        minimap: { enabled: false },
        wordWrap: "on",
        fontSize: 14,
        fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
        fontLigatures: true,
        lineNumbers: "on",
        renderLineHighlight: "all",
        scrollBeyondLastLine: false,
        smoothScrolling: true,
        cursorBlinking: "smooth",
        cursorSmoothCaretAnimation: "on",
        bracketPairColorization: { enabled: true },
        autoClosingBrackets: "always",
        autoClosingQuotes: "always",
        tabSize: 4,
        padding: { top: 12 },
        suggest: {
          showWords: false,
        }
      }}
    />
  )
})

export default LatexEditor