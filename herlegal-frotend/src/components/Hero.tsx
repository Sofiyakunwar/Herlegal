import { motion } from 'framer-motion'
import { ArrowRight, Sparkle, PaperPlaneRight } from '@phosphor-icons/react'
import { useState } from 'react'
import { KineticGrid } from './KineticGrid'

const quickQuestions = [
  'How do I file a domestic violence complaint?',
  'What are my property rights after marriage?',
  'How do I apply for a citizenship certificate?',
]

export function Hero() {
  const [chat, setChat] = useState<{ role: 'user' | 'ai'; text: string }[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)

  const askQuestion = (q: string) => {
    setChat((prev) => [...prev, { role: 'user', text: q }])
    setLoading(true)
    setTimeout(() => {
      setChat((prev) => [
        ...prev,
        { role: 'ai', text: "I can guide you through this. Based on Nepali law, here are the steps you can take. Would you like me to explain the process in detail or help prepare the required documents?" },
      ])
      setLoading(false)
    }, 1200)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return
    askQuestion(input.trim())
    setInput('')
  }

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-16 bg-white">
      <KineticGrid />
      <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 1 }}>
        <svg className="absolute bottom-0 left-0 w-full h-32 text-[#C8102E]/5" preserveAspectRatio="none" viewBox="0 0 1440 120" fill="none">
          <path d="M0 120L1440 0V120H0Z" fill="currentColor" />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 py-20 md:py-32 w-full">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="inline-flex items-center gap-3 mb-6">
              <span className="decorative-dot bg-[#C8102E]" />
              <span className="text-[13px] font-medium text-[#4B5563] tracking-wide">AI-Powered Legal Guidance</span>
              <span className="decorative-dot bg-[#F5B301]" />
            </div>

            <h1 className="text-[clamp(2.8rem,5.5vw,5rem)] font-bold text-[#111827] leading-[1.02] tracking-tight text-balance mb-6">
              Understand Your Rights.
              <br />
              <span className="relative">
                <span className="text-[#C8102E]">Get Legal Help.</span>
                <svg className="absolute -bottom-1 left-0 w-full h-3 text-[#F5B301]/30" viewBox="0 0 100 12" preserveAspectRatio="none">
                  <path d="M0 6 Q25 12 50 6 Q75 0 100 6" stroke="currentColor" strokeWidth="3" fill="none" />
                </svg>
              </span>
              <br />
              Stay Protected.
            </h1>

            <p className="text-[17px] text-[#4B5563] leading-relaxed max-w-lg mb-8">
              AI-powered legal guidance and documentation support for women and citizens of Nepal. Understand your rights, prepare documents, and get clear answers — in simple language.
            </p>

            <div className="flex flex-wrap gap-3">
              <a href="#assistant" className="btn-primary">
                Start Legal Assistant
                <ArrowRight size={16} weight="bold" />
              </a>
              <a href="#topics" className="btn-secondary">
                Explore Legal Topics
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-2.5">
              {quickQuestions.map((q, i) => (
                <button
                  key={q}
                  onClick={() => askQuestion(q)}
                  className={`pill-tag ${i === 0 ? 'ring-1 ring-[#C8102E]/20' : ''}`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${i === 0 ? 'bg-[#C8102E]' : i === 1 ? 'bg-[#F5B301]' : 'bg-[#4B5563]'}`} />
                  <span className="truncate max-w-[200px] sm:max-w-[220px]">{q}</span>
                </button>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-gradient-to-br from-[#C8102E]/5 via-transparent to-[#F5B301]/5 rounded-[32px] blur-xl" />

            <div className="relative bg-white rounded-[24px] shadow-[0_4px_24px_rgba(17,24,39,0.08),0_1px_4px_rgba(17,24,39,0.04)] border border-[#E5E7EB]/80 overflow-hidden">
              <div className="flex items-center gap-3 px-5 py-4 border-b border-[#E5E7EB] bg-gradient-to-r from-[#FAFAFA] to-white">
                <Sparkle size={16} weight="fill" className="text-[#C8102E]" />
                <div className="flex-1">
                  <p className="text-sm font-semibold text-[#111827]">Her Legal Assistant</p>
                  <p className="text-xs text-[#4B5563]">Online · Ask me anything</p>
                </div>
                <span className="flex items-center gap-1.5 text-[11px] text-green-600 font-medium bg-green-50 px-2.5 py-1 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse-soft" />
                  Active
                </span>
              </div>

              <div className="h-[320px] overflow-y-auto space-y-3 p-4 scrollbar-thin bg-[#FAFAFA]/50">
                {chat.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-center px-8">
                    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-[#C8102E] to-[#8F0E20] shadow-lg">
                      <Sparkle size={24} weight="fill" className="text-white" />
                    </div>
                    <p className="text-sm font-semibold text-[#111827] mb-1">Ask a legal question</p>
                    <p className="text-xs text-[#9CA3AF] leading-relaxed max-w-[200px]">
                      Tap a question above or type yours. I&apos;m here to help.
                    </p>
                  </div>
                ) : (
                  chat.map((msg, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25 }}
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
                  ))
                )}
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
                  <button
                    type="submit"
                    className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-[#C8102E] text-white shadow-[0_1px_3px_rgba(200,16,46,0.3)] hover:bg-[#8F0E20] hover:shadow-[0_4px_12px_rgba(200,16,46,0.35)] transition-all duration-150"
                  >
                    <PaperPlaneRight size={16} weight="fill" />
                  </button>
                </div>
                <p className="mt-2 text-[11px] text-[#9CA3AF] text-center">
                  Her Legal provides legal guidance, not legal advice. Consult a qualified attorney for specific cases.
                </p>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
