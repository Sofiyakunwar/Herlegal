import { useState } from 'react'
import { motion } from 'framer-motion'
import { Sparkle, PaperPlaneRight, BookOpen, FileText, Translate, Scales, ChatCircleDots } from '@phosphor-icons/react'

const capabilities = [
  { icon: BookOpen, label: 'Explain legal terms', desc: 'Plain-language definitions of legal jargon' },
  { icon: FileText, label: 'Summarize laws', desc: 'Quick overviews of relevant Nepali laws' },
  { icon: Translate, label: 'Translate concepts', desc: 'Legal concepts in Nepali and English' },
  { icon: Scales, label: 'Draft documents', desc: 'AI-assisted document preparation' },
]

export function AIAssistant() {
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState<{ role: string; text: string }[]>([])
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return
    const q = input
    setInput('')
    setMessages((prev) => [...prev, { role: 'user', text: q }])
    setLoading(true)
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', text: "Thank you for your question. Based on Nepali law, I can help you understand the relevant legal provisions and procedures. Would you like a step-by-step guide or help preparing a document?" },
      ])
      setLoading(false)
    }, 1200)
  }

  return (
    <section id="assistant" className="py-20 md:py-28 bg-[#FAFAFA] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#C8102E]/[0.02] rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#F5B301]/[0.02] rounded-full blur-3xl" />
        <svg className="absolute inset-0 w-full h-full opacity-[0.015]">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#C8102E" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="section-container relative">
        <div className="divider-gradient mb-12" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.4 }}
          className="grid lg:grid-cols-2 gap-12 items-start"
        >
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#C8102E]">
                <Sparkle size={12} weight="fill" className="text-white" />
              </span>
              <span className="text-xs font-semibold text-[#C8102E] uppercase tracking-[0.08em]">AI Legal Assistant</span>
            </div>
            <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-bold text-[#111827] mb-4 leading-[1.15]">
              Your AI Legal Guide
            </h2>
            <p className="text-[15px] text-[#4B5563] leading-relaxed mb-8">
              Ask any legal question and get clear, actionable guidance. Our AI understands Nepali law and explains everything in simple, understandable language.
            </p>

            <div className="grid sm:grid-cols-2 gap-3">
              {capabilities.map((cap) => {
                const Icon = cap.icon
                return (
                  <div key={cap.label} className="card-accent-left p-4">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#fef2f2] mb-2.5">
                      <Icon size={16} weight="fill" className="text-[#C8102E]" />
                    </div>
                    <p className="text-sm font-semibold text-[#111827] mb-0.5">{cap.label}</p>
                    <p className="text-xs text-[#4B5563]">{cap.desc}</p>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-br from-[#C8102E]/5 via-transparent to-[#F5B301]/5 rounded-[32px] blur-xl" />

            <div className="relative bg-white rounded-[24px] shadow-[0_4px_24px_rgba(17,24,39,0.08),0_1px_4px_rgba(17,24,39,0.04)] border border-[#E5E7EB]/80 overflow-hidden">
              <div className="flex items-center gap-3 px-5 py-4 border-b border-[#E5E7EB] bg-gradient-to-r from-[#FAFAFA] to-white">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#C8102E] shadow-sm">
                  <Sparkle size={16} weight="fill" className="text-white" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#111827]">Her Legal Assistant</p>
                  <p className="text-xs text-[#4B5563]">AI-powered · Legal guidance</p>
                </div>
              </div>

              <div className="h-[360px] overflow-y-auto space-y-3 p-4 scrollbar-thin bg-[#FAFAFA]/50">
                {messages.length === 0 && (
                  <div className="flex flex-col items-center justify-center h-full text-center px-8">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#fef2f2] to-[#fffdf0] flex items-center justify-center mb-4 shadow-sm">
                      <ChatCircleDots size={28} weight="fill" className="text-[#C8102E]" />
                    </div>
                    <p className="text-sm font-semibold text-[#111827] mb-1">Ask me anything about Nepali law</p>
                    <p className="text-xs text-[#9CA3AF] mt-1">Try &ldquo;What are my rights during divorce?&rdquo; or &ldquo;How to file an FIR?&rdquo;</p>
                  </div>
                )}
                {messages.map((msg, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[88%] px-4 py-3 text-sm leading-relaxed ${
                        msg.role === 'user'
                          ? 'bg-[#C8102E] text-white rounded-[18px] rounded-br-[4px]'
                          : 'bg-white text-[#111827] rounded-[18px] rounded-bl-[4px] shadow-sm border border-[#E5E7EB]/60'
                      }`}
                    >
                      {msg.text}
                    </div>
                  </motion.div>
                ))}
                {loading && (
                  <div className="flex justify-start">
                    <div className="bg-white rounded-[18px] rounded-bl-[4px] px-4 py-3 shadow-sm border border-[#E5E7EB]/60">
                      <div className="flex gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-[#9CA3AF] animate-bounce" style={{ animationDelay: '0ms' }} />
                        <span className="h-2 w-2 rounded-full bg-[#9CA3AF] animate-bounce" style={{ animationDelay: '150ms' }} />
                        <span className="h-2 w-2 rounded-full bg-[#9CA3AF] animate-bounce" style={{ animationDelay: '300ms' }} />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <form onSubmit={handleSubmit} className="border-t border-[#E5E7EB] p-4 bg-white">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask a legal question..."
                    className="w-full rounded-[16px] border border-[#E5E7EB] bg-[#FAFAFA] px-4 py-3 text-[15px] text-[#111827] placeholder:text-[#9CA3AF] transition-all duration-150 focus:border-[#C8102E] focus:outline-none focus:ring-2 focus:ring-[#C8102E]/10"
                  />
                  <button type="submit" className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-[#C8102E] text-white shadow-[0_1px_3px_rgba(200,16,46,0.3)] hover:bg-[#8F0E20] transition-all duration-150">
                    <PaperPlaneRight size={16} weight="fill" />
                  </button>
                </div>
                <p className="mt-2 text-[11px] text-[#9CA3AF] text-center">Her Legal provides informational guidance, not legal advice</p>
              </form>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
