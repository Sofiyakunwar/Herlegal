import { useState } from 'react'
import { motion } from 'framer-motion'
import { MagnifyingGlass, CaretDown, ArrowRight, Clock } from '@phosphor-icons/react'
import { faqItems, legalGuides } from '../lib/utils'

export function KnowledgeHub() {
  const [query, setQuery] = useState('')
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  const filteredFaqs = faqItems.filter((f) => f.q.toLowerCase().includes(query.toLowerCase()) || f.a.toLowerCase().includes(query.toLowerCase()))
  const filteredGuides = legalGuides.filter((g) => g.title.toLowerCase().includes(query.toLowerCase()) || g.tag.toLowerCase().includes(query.toLowerCase()))

  return (
    <section id="resources" className="py-20 md:py-28 bg-white relative">
      <div className="absolute inset-0 pointer-events-none">
        <svg className="absolute bottom-0 right-0 w-48 h-48 text-[#C8102E]/[0.02]" viewBox="0 0 100 100">
          <polygon points="0,100 100,100 100,0" fill="currentColor" />
        </svg>
      </div>

      <div className="section-container relative">
        <div className="divider-gold mb-12" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.4 }}
        >
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center gap-3 mb-3">
              <div className="decorative-dot bg-[#F5B301]" />
              <span className="text-xs font-semibold text-[#C8102E] uppercase tracking-[0.08em]">Knowledge Hub</span>
              <div className="decorative-dot bg-[#C8102E]" />
            </div>
            <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-bold text-[#111827] mb-4">Learn Your Rights</h2>
            <p className="text-[15px] text-[#4B5563] leading-relaxed">Articles, guides, and answers to common legal questions — all in plain language.</p>
          </div>

          <div className="relative max-w-xl mx-auto mb-12">
            <MagnifyingGlass className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9CA3AF]" size={16} />
            <input type="text" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search articles, FAQs, guides..." className="w-full rounded-[16px] border border-[#E5E7EB] bg-[#FAFAFA] px-4 py-3.5 pl-11 text-[15px] text-[#111827] placeholder:text-[#9CA3AF] transition-all duration-150 focus:border-[#C8102E] focus:outline-none focus:ring-2 focus:ring-[#C8102E]/10" />
          </div>

          <div className="grid lg:grid-cols-2 gap-10 max-w-5xl mx-auto">
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2.5">
                  <div className="h-5 w-1 rounded-full bg-[#C8102E]" />
                  <h3 className="text-[17px] font-semibold text-[#111827]">Legal Guides</h3>
                </div>
                <a href="#" className="text-sm font-medium text-[#C8102E] hover:text-[#8F0E20] flex items-center gap-1 transition-colors">
                  View all <ArrowRight size={14} />
                </a>
              </div>
              <div className="space-y-2.5">
                {filteredGuides.map((guide) => (
                  <a key={guide.title} href="#" className="group flex items-start gap-4 p-4 rounded-[16px] bg-[#FAFAFA] border border-[#E5E7EB]/50 hover:bg-white hover:border-[#C8102E]/15 hover:shadow-[0_4px_12px_rgba(17,24,39,0.04)] transition-all duration-300">
                    <div className="flex-1 min-w-0">
                      <span className="inline-flex items-center rounded-full bg-[#fef2f2] px-2.5 py-0.5 text-[10px] font-semibold text-[#C8102E] uppercase tracking-wider mb-1.5">
                        {guide.tag}
                      </span>
                      <p className="text-sm font-semibold text-[#111827] group-hover:text-[#C8102E] transition-colors">{guide.title}</p>
                    </div>
                    <span className="flex items-center gap-1 text-xs text-[#9CA3AF] flex-shrink-0 whitespace-nowrap mt-0.5">
                      <Clock size={12} /> {guide.time}
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2.5">
                  <div className="h-5 w-1 rounded-full bg-[#F5B301]" />
                  <h3 className="text-[17px] font-semibold text-[#111827]">Frequently Asked Questions</h3>
                </div>
                <a href="#" className="text-sm font-medium text-[#C8102E] hover:text-[#8F0E20] flex items-center gap-1 transition-colors">
                  View all <ArrowRight size={14} />
                </a>
              </div>
              <div className="space-y-2">
                {filteredFaqs.map((faq, i) => (
                  <div key={i} className="rounded-[16px] border border-[#E5E7EB] overflow-hidden bg-[#FAFAFA] hover:bg-white transition-colors duration-300">
                    <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="flex w-full items-center justify-between gap-4 p-4 text-left">
                      <span className="text-sm font-medium text-[#111827] flex-1">{faq.q}</span>
                      <CaretDown size={14} className={`text-[#9CA3AF] flex-shrink-0 transition-transform duration-200 ${openFaq === i ? 'rotate-180' : ''}`} />
                    </button>
                    {openFaq === i && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} transition={{ duration: 0.2 }} className="px-4 pb-4">
                        <div className="h-px bg-gradient-to-r from-[#C8102E]/20 via-[#F5B301]/20 to-transparent mb-3" />
                        <p className="text-sm text-[#4B5563] leading-relaxed">{faq.a}</p>
                      </motion.div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
