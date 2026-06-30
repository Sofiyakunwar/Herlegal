import { motion } from 'framer-motion'
import { Phone, Heart } from '@phosphor-icons/react'
import { emergencyContacts } from '../lib/utils'

export function EmergencyHelp() {
  return (
    <section className="relative bg-[#C8102E] overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="h-full w-full" style={{ backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 24px, white 24px, white 48px)` }} />
      </div>

      <div className="section-container relative z-10 py-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-30px' }}
          transition={{ duration: 0.4 }}
        >
          <div className="flex flex-wrap items-center gap-4 mb-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm">
              <Heart size={18} weight="fill" className="text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Need Immediate Help?</h2>
              <p className="text-sm text-white/70">Free, confidential support — available 24/7</p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {emergencyContacts.map((c) => (
              <a key={c.name} href={`tel:${c.number}`} className="group flex items-center gap-4 rounded-[24px] bg-white/10 backdrop-blur-sm border border-white/10 p-4 transition-all hover:bg-white/20">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/15">
                  <Phone size={16} weight="fill" className="text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-white">{c.name}</p>
                  <p className="text-lg font-extrabold text-white">{c.number}</p>
                  <p className="text-xs text-white/60 truncate">{c.desc}</p>
                </div>
              </a>
            ))}
          </div>

          <p className="text-xs text-white/40 text-center mt-4">Calls are confidential. Help is available 24/7.</p>
        </motion.div>
      </div>
    </section>
  )
}
