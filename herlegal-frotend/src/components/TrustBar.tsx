import { motion } from 'framer-motion'
import { BookOpen, MapPin, Heart, Lock, Sparkle } from '@phosphor-icons/react'

const items = [
  { icon: BookOpen, label: 'Simplified Legal Guidance', sub: 'Complex laws explained clearly' },
  { icon: MapPin, label: 'Nepal-Focused', sub: 'Built for Nepali legal systems' },
  { icon: Heart, label: 'Women Support', sub: 'Specialized rights & safety' },
  { icon: Lock, label: 'Privacy First', sub: 'Your data stays confidential' },
  { icon: Sparkle, label: 'AI-Powered', sub: 'Smart, fast, accurate guidance' },
]

export function TrustBar() {
  return (
    <section className="relative border-y border-[#E5E7EB] overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#C8102E] via-[#F5B301] to-[#C8102E]" />
      <div className="bg-[#FAFAFA]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 py-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-2 md:grid-cols-5 gap-x-8 gap-y-6"
          >
            {items.map((item) => {
              const Icon = item.icon
              return (
                <div key={item.label} className="flex flex-col items-center text-center gap-2.5 group">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#C8102E] to-[#8F0E20] shadow-md shadow-[#C8102E]/20">
                    <Icon size={20} weight="fill" className="text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#111827]">{item.label}</p>
                    <p className="text-xs text-[#4B5563] mt-0.5">{item.sub}</p>
                  </div>
                </div>
              )
            })}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
