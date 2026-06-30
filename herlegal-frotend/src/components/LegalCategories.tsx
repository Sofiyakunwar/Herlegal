import { motion } from 'framer-motion'
import { Heart, ShieldCheck, House, Users, FileText, Briefcase, Monitor, ArrowRight } from '@phosphor-icons/react'
import { legalTopics } from '../lib/utils'

const iconMap: Record<string, typeof Heart> = {
  heart: Heart, shield: ShieldCheck, home: House, users: Users,
  file: FileText, briefcase: Briefcase, monitor: Monitor, 'file-text': FileText,
}

export function LegalCategories() {
  return (
    <section id="topics" className="py-20 md:py-28 bg-white relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-[#fef2f2]/30 blur-3xl" />
      </div>

      <div className="section-container relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.4 }}
          className="max-w-2xl mx-auto mb-14"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#E5E7EB]" />
            <span className="text-xs font-semibold text-[#C8102E] uppercase tracking-[0.12em]">Legal Topics</span>
            <div className="h-px flex-1 bg-gradient-to-r from-[#E5E7EB] to-transparent" />
          </div>
          <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-bold text-[#111827] text-center mb-4">
            Find Guidance by Topic
          </h2>
          <p className="text-[15px] text-[#4B5563] leading-relaxed text-center max-w-xl mx-auto">
            Select a legal area to get plain-language explanations, procedures, and document templates relevant to Nepali law.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {legalTopics.map((topic, i) => {
            const Icon = iconMap[topic.icon] || FileText
            const isGold = topic.title === 'Property & Inheritance'
            const isDark = ['Citizenship', 'Employment Rights', 'Police & Complaints'].includes(topic.title)
            const from = isGold ? '#F5B301' : isDark ? '#4B5563' : '#C8102E'
            const to = isGold ? '#d99a00' : isDark ? '#111827' : '#8F0E20'
            return (
              <motion.a
                key={topic.title}
                href="#"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.35, delay: i * 0.04 }}
                className="card-tinted group p-6 block relative"
              >
                <div className="absolute top-0 left-6 right-6 h-1 rounded-full bg-gradient-to-r from-[#C8102E] to-[#8F0E20] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br shadow-md`} style={{ background: `linear-gradient(145deg, ${from}, ${to})` }}>
                  <Icon size={20} weight="fill" className="text-white" />
                </div>
                <h3 className="text-[17px] font-semibold text-[#111827] mb-2">{topic.title}</h3>
                <p className="text-sm text-[#4B5563] leading-relaxed mb-4">{topic.description}</p>
                <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#C8102E] group-hover:text-[#8F0E20] transition-colors">
                  Learn more
                  <ArrowRight size={14} weight="bold" />
                </span>
              </motion.a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
