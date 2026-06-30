import { motion } from 'framer-motion'
import { ArrowRight, ShieldCheck, Heart, Scales } from '@phosphor-icons/react'

export function FinalCTA() {
  return (
    <section className="py-20 md:py-28 bg-[#111827] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 -right-40 h-[500px] w-[500px] rounded-full bg-[#C8102E]/5 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full bg-[#F5B301]/5 blur-3xl" />
      </div>

      <div className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto"
        >
          <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-[#C8102E] to-[#8F0E20] shadow-lg shadow-[#C8102E]/30">
            <Scales size={24} weight="fill" className="text-white" />
          </div>

          <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-bold text-white mb-4">
            Ready to Understand Your Rights?
          </h2>

          <p className="text-[15px] text-white/60 leading-relaxed mb-8 max-w-lg mx-auto">
            Start your legal assistant and get clear, personalized guidance on your legal questions. No appointment needed. It's free to start.
          </p>

          <div className="flex flex-wrap justify-center gap-3">
            <a href="#assistant" className="inline-flex items-center gap-2 rounded-full bg-white text-[#111827] px-7 py-3.5 text-[15px] font-semibold transition-all duration-150 hover:bg-white/90 shadow-sm">
              Start Legal Assistant
              <ArrowRight size={16} weight="bold" />
            </a>
            <a href="#topics" className="inline-flex items-center gap-2 rounded-full border border-white/20 text-white/80 px-7 py-3.5 text-[15px] font-semibold transition-all duration-150 hover:bg-white/10 hover:text-white">
              Explore Legal Topics
            </a>
          </div>

          <div className="flex flex-wrap justify-center gap-6 mt-8 text-xs text-white/40">
            <span className="flex items-center gap-1.5"><ShieldCheck size={14} weight="fill" /> Private & confidential</span>
            <span className="flex items-center gap-1.5"><Heart size={14} weight="fill" /> Free to start</span>
            <span className="flex items-center gap-1.5"><Scales size={14} weight="fill" /> Not a replacement for a lawyer</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
