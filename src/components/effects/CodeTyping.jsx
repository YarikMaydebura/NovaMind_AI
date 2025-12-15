import { useEffect, useState } from 'react'
import { useInView } from 'react-intersection-observer'

const codeSnippets = [
  {
    lines: [
      { text: '// Analyzing your business data...', type: 'comment' },
      { text: 'const ', type: 'keyword' },
      { text: 'insights', type: 'variable' },
      { text: ' = ', type: 'operator' },
      { text: 'await ', type: 'keyword' },
      { text: 'novamind', type: 'function' },
      { text: '.', type: 'operator' },
      { text: 'analyze', type: 'method' },
      { text: '({', type: 'bracket' },
      { text: '  source: ', type: 'property' },
      { text: '"sales_2024"', type: 'string' },
      { text: ',', type: 'operator' },
      { text: '  model: ', type: 'property' },
      { text: '"gpt-4-turbo"', type: 'string' },
      { text: '});', type: 'bracket' },
    ],
  },
  {
    lines: [
      { text: '// Generating weekly report...', type: 'comment' },
      { text: 'const ', type: 'keyword' },
      { text: 'report', type: 'variable' },
      { text: ' = ', type: 'operator' },
      { text: 'novamind', type: 'function' },
      { text: '.', type: 'operator' },
      { text: 'generate', type: 'method' },
      { text: '({', type: 'bracket' },
      { text: '  type: ', type: 'property' },
      { text: '"executive_summary"', type: 'string' },
      { text: ',', type: 'operator' },
      { text: '  format: ', type: 'property' },
      { text: '"markdown"', type: 'string' },
      { text: '});', type: 'bracket' },
    ],
  },
]

// Light theme syntax colors
const syntaxColors = {
  comment: 'text-[#6b7280]',
  keyword: 'text-[#8b5cf6]',
  variable: 'text-[#0891b2]',
  operator: 'text-[#64748b]',
  function: 'text-[#4f46e5]',
  method: 'text-[#d97706]',
  bracket: 'text-[#64748b]',
  property: 'text-[#db2777]',
  string: 'text-[#059669]',
}

export default function CodeTyping({ className = '' }) {
  const [displayedCode, setDisplayedCode] = useState([])
  const [currentSnippet, setCurrentSnippet] = useState(0)
  const [isTyping, setIsTyping] = useState(false)
  const [ref, inView] = useInView({ triggerOnce: false, threshold: 0.3 })

  useEffect(() => {
    if (!inView) return

    setIsTyping(true)
    setDisplayedCode([])

    const snippet = codeSnippets[currentSnippet]
    let lineIndex = 0
    let charIndex = 0
    let currentLine = ''

    const typeInterval = setInterval(() => {
      if (lineIndex >= snippet.lines.length) {
        clearInterval(typeInterval)
        setIsTyping(false)

        // Switch to next snippet after delay
        setTimeout(() => {
          setCurrentSnippet((prev) => (prev + 1) % codeSnippets.length)
        }, 3000)
        return
      }

      const line = snippet.lines[lineIndex]
      if (charIndex < line.text.length) {
        currentLine += line.text[charIndex]
        charIndex++

        setDisplayedCode((prev) => {
          const newCode = [...prev]
          newCode[lineIndex] = { text: currentLine, type: line.type }
          return newCode
        })
      } else {
        lineIndex++
        charIndex = 0
        currentLine = ''
      }
    }, 30)

    return () => clearInterval(typeInterval)
  }, [inView, currentSnippet])

  return (
    <div
      ref={ref}
      className={`font-mono text-sm leading-relaxed ${className}`}
    >
      <div className="flex items-center gap-2 mb-3 pb-3 border-b border-black/5">
        <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
        <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
        <div className="w-3 h-3 rounded-full bg-[#27c93f]" />
        <span className="ml-2 text-xs text-muted-foreground">novamind.js</span>
      </div>

      <div className="space-y-1">
        {displayedCode.map((line, index) => (
          <div key={index} className="flex">
            <span className="text-muted-foreground/50 w-6 select-none">
              {index + 1}
            </span>
            <span className={syntaxColors[line.type] || 'text-foreground'}>
              {line.text}
            </span>
          </div>
        ))}

        {isTyping && (
          <span className="inline-block w-2 h-4 bg-primary cursor-blink ml-6" />
        )}
      </div>
    </div>
  )
}
