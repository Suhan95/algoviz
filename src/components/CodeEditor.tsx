import { useEffect, useRef } from 'react'
import Editor, { type Monaco, type OnMount } from '@monaco-editor/react'
import type { editor } from 'monaco-editor'

interface CodeEditorProps {
  code: string
  currentLine: number
}

export default function CodeEditor({ code, currentLine }: CodeEditorProps) {
  const editorRef = useRef<editor.IStandaloneCodeEditor | null>(null)
  const decorationsRef = useRef<editor.IEditorDecorationsCollection | null>(null)

  const handleMount: OnMount = (editorInstance, monaco: Monaco) => {
    editorRef.current = editorInstance
    monaco.editor.defineTheme('algoviz-dark', {
      base: 'vs-dark',
      inherit: true,
      rules: [
        { token: 'comment', foreground: '5B6478', fontStyle: 'italic' },
        { token: 'keyword', foreground: '9B82FF' },
        { token: 'number', foreground: 'FFB454' },
        { token: 'string', foreground: '4ADE80' },
      ],
      colors: {
        'editor.background': '#0F131B',
        'editor.lineHighlightBackground': '#1B202966',
        'editorLineNumber.foreground': '#3A4152',
        'editorLineNumber.activeForeground': '#8B93A7',
        'editor.selectionBackground': '#3D2E8055',
      },
    })
    monaco.editor.setTheme('algoviz-dark')
    decorationsRef.current = editorInstance.createDecorationsCollection([])
  }

  useEffect(() => {
    if (!editorRef.current || !decorationsRef.current) return
    decorationsRef.current.set([
      {
        range: {
          startLineNumber: currentLine,
          startColumn: 1,
          endLineNumber: currentLine,
          endColumn: 1,
        } as never,
        options: {
          isWholeLine: true,
          className: 'current-exec-line',
          linesDecorationsClassName: 'current-exec-line-marker',
        },
      },
    ])
    editorRef.current.revealLineInCenter(currentLine)
  }, [currentLine, code])

  return (
    <div className="relative h-full w-full overflow-hidden">
      <style>{`
        .current-exec-line { background: rgba(124, 92, 255, 0.14); border-left: 2px solid #7C5CFF; }
        .current-exec-line-marker { background: #7C5CFF; width: 3px !important; margin-left: 3px; }
      `}</style>
      <Editor
        height="100%"
        defaultLanguage="cpp"
        language="cpp"
        value={code}
        theme="algoviz-dark"
        onMount={handleMount}
        options={{
          readOnly: true,
          minimap: { enabled: false },
          fontSize: 13,
          fontFamily: '"JetBrains Mono", monospace',
          lineNumbers: 'on',
          scrollBeyondLastLine: false,
          renderLineHighlight: 'none',
          padding: { top: 16 },
          cursorStyle: 'line-thin',
          automaticLayout: true,
          contextmenu: false,
          domReadOnly: true,
        }}
      />
    </div>
  )
}
