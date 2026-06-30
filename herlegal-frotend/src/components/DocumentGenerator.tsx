import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FileText, House, ShieldCheck, Pencil, Envelope, Scroll, CheckCircle, Download, Sparkle, Pen } from '@phosphor-icons/react'
import { documentTemplates } from '../lib/utils'

const iconMap: Record<string, typeof FileText> = {
  'file-text': FileText, home: House, shield: ShieldCheck, edit: Pencil, mail: Envelope, scroll: Scroll,
}

const steps = ['Choose Type', 'Answer Questions', 'Review Draft', 'Export']

export function DocumentGenerator() {
  const [step, setStep] = useState(0)
  const [selected, setSelected] = useState<string | null>(null)

  const selectTemplate = (name: string) => {
    setSelected(name)
    setStep(1)
    setTimeout(() => { setStep(2) }, 1800)
    setTimeout(() => { setStep(3) }, 3200)
  }

  const reset = () => { setStep(0); setSelected(null) }

  return (
    <section id="documents" className="py-20 md:py-28 bg-white relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[300px] h-[300px] bg-[#FFFDF0] blur-3xl rounded-full" />
      </div>

      <div className="section-container relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.4 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <div className="flex items-center justify-center gap-2.5 mb-3">
            <Pen size={16} weight="fill" className="text-[#C8102E]" />
            <span className="text-xs font-semibold text-[#C8102E] uppercase tracking-[0.08em]">Document Support</span>
          </div>
          <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-bold text-[#111827] mb-4">Create Legal Documents with Guidance</h2>
          <p className="text-[15px] text-[#4B5563] leading-relaxed">Answer simple questions and get a draft document ready for review. No legal expertise needed.</p>
        </motion.div>

        <div className="flex justify-center mb-12">
          <div className="flex items-center gap-2 sm:gap-4 bg-[#FAFAFA] rounded-full px-4 sm:px-6 py-2.5 shadow-sm border border-[#E5E7EB]/50">
            {steps.map((s, i) => {
              const active = i === step; const done = i < step
              return (
                <div key={s} className="flex items-center gap-2 sm:gap-4">
                  <div className="flex items-center gap-2">
                    <div className={`flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-bold transition-all duration-300 ${active ? 'bg-[#C8102E] text-white shadow-sm scale-110' : done ? 'bg-[#fef2f2] text-[#C8102E]' : 'bg-white text-[#9CA3AF] border border-[#E5E7EB]'}`}>
                      {done ? <CheckCircle size={14} weight="fill" /> : i + 1}
                    </div>
                    <span className={`hidden sm:block text-xs font-medium ${active ? 'text-[#111827]' : 'text-[#9CA3AF]'}`}>{s}</span>
                  </div>
                  {i < steps.length - 1 && (
                    <div className={`h-px w-8 sm:w-12 ${done ? 'bg-[#C8102E]' : 'bg-[#E5E7EB]'}`} />
                  )}
                </div>
              )
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3 }}
            className="max-w-3xl mx-auto"
          >
            {step === 0 && (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {documentTemplates.map((doc) => {
                  const Icon = iconMap[doc.icon] || FileText
                  return (
                    <button key={doc.name} onClick={() => selectTemplate(doc.name)} className="card-tinted group p-5 text-left relative">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white shadow-[0_2px_8px_rgba(17,24,39,0.04)] border border-[#E5E7EB]/50 text-[#C8102E] mb-3 group-hover:scale-110 group-hover:border-[#C8102E]/20 transition-all duration-300">
                        <Icon size={20} weight="fill" />
                      </div>
                      <p className="text-sm font-semibold text-[#111827] mb-1">{doc.name}</p>
                      <p className="text-xs text-[#4B5563]">{doc.desc}</p>
                    </button>
                  )
                })}
              </div>
            )}

            {step === 1 && (
              <div className="rounded-[24px] border border-[#E5E7EB] bg-[#FAFAFA] p-12 text-center glow-gold">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#fef2f2] to-[#fffdf0] flex items-center justify-center mx-auto mb-4 shadow-sm">
                  <Sparkle size={28} weight="fill" className="text-[#C8102E] animate-pulse-soft" />
                </div>
                <p className="text-lg font-semibold text-[#111827] mb-1">Preparing your {selected}...</p>
                <p className="text-sm text-[#4B5563]">Generating questions based on your document type.</p>
                <div className="flex justify-center gap-1.5 mt-6">
                  <span className="h-2 w-2 rounded-full bg-[#C8102E] animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="h-2 w-2 rounded-full bg-[#C8102E] animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="h-2 w-2 rounded-full bg-[#C8102E] animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="rounded-[24px] border border-[#E5E7EB] bg-[#FAFAFA] p-12 text-center glow-gold">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#fffdf0] to-[#fef2f2] flex items-center justify-center mx-auto mb-4 shadow-sm">
                  <Pen size={28} weight="fill" className="text-[#F5B301] animate-pulse" />
                </div>
                <p className="text-lg font-semibold text-[#111827] mb-1">AI is drafting your document...</p>
                <p className="text-sm text-[#4B5563] mb-6">Analyzing information and preparing a draft for review.</p>
                <div className="h-1.5 bg-[#E5E7EB] rounded-full overflow-hidden max-w-xs mx-auto">
                  <motion.div initial={{ width: '0%' }} animate={{ width: '100%' }} transition={{ duration: 1.4, ease: 'easeInOut' }} className="h-full bg-gradient-to-r from-[#C8102E] to-[#F5B301] rounded-full" />
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="rounded-[24px] border border-[#E5E7EB] bg-white p-12 text-center shadow-[0_4px_24px_rgba(17,24,39,0.06)]">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-50 to-emerald-50 flex items-center justify-center mx-auto mb-4 shadow-sm border border-green-100">
                  <CheckCircle size={28} weight="fill" className="text-green-600" />
                </div>
                <p className="text-lg font-semibold text-[#111827] mb-1">Your document draft is ready</p>
                <p className="text-sm text-[#4B5563] mb-6">Review and make any adjustments before saving.</p>
                <div className="flex justify-center gap-3">
                  <button className="btn-primary"><Download size={16} weight="bold" /> Download</button>
                  <button onClick={reset} className="btn-secondary">Create Another</button>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
