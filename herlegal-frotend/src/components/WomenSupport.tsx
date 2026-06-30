import { motion } from 'framer-motion'
import { Heart, ShieldCheck, Phone, BookOpen, CaretRight } from '@phosphor-icons/react'

const supportItems = [
  {
    icon: ShieldCheck,
    title: 'Know Your Rights',
    desc: 'Understand the legal protections available to women under Nepali law — from property rights to protection from violence.',
    action: 'Learn your rights',
  },
  {
    icon: Heart,
    title: 'Get Support',
    desc: 'Access helplines, legal aid resources, and support services designed to help women in difficult situations.',
    action: 'Find support',
  },
  {
    icon: BookOpen,
    title: 'File a Complaint',
    desc: 'Step-by-step guidance on filing complaints related to domestic violence, harassment, discrimination, and more.',
    action: 'Start guidance',
  },
  {
    icon: Phone,
    title: 'Emergency Help',
    desc: 'Immediate access to helplines and emergency contacts when you need urgent assistance.',
    action: 'Get help now',
  },
]

export function WomenSupport() {
  return (
    <section className="py-20 md:py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#fef2f2] via-white to-[#fffdf0]" />
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#C8102E]/20 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#F5B301]/20 to-transparent" />
        <svg className="absolute top-10 right-10 w-32 h-32 text-[#C8102E]/[0.03]" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" strokeWidth="2" />
          <circle cx="50" cy="50" r="35" fill="none" stroke="currentColor" strokeWidth="1" />
        </svg>
        <svg className="absolute bottom-10 left-10 w-24 h-24 text-[#F5B301]/[0.04]" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" strokeWidth="2" />
        </svg>
      </div>

      <div className="section-container relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.4 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <div className="inline-flex items-center gap-2.5 bg-[#C8102E] text-white px-5 py-2 rounded-full mb-5 shadow-lg shadow-[#C8102E]/20">
            <Heart size={14} weight="fill" />
            <span className="text-xs font-bold uppercase tracking-[0.08em]">Women's Legal Support</span>
          </div>
          <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-bold text-[#111827] mb-4">
            You Are Not Alone. <span className="text-[#C8102E]">We're Here to Help.</span>
          </h2>
          <p className="text-[15px] text-[#4B5563] leading-relaxed">
            Specialized legal guidance and support for women in Nepal. Know your rights, find help, and take action with confidence.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {supportItems.map((item, i) => {
            const Icon = item.icon
            return (
              <motion.a
                key={item.title}
                href="#"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.35, delay: i * 0.06 }}
                className="card-accent-top group p-6 block bg-white"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#C8102E] to-[#8F0E20] shadow-md shadow-[#C8102E]/20">
                  <Icon size={22} weight="fill" className="text-white" />
                </div>
                <h3 className="text-[17px] font-semibold text-[#111827] mb-2">{item.title}</h3>
                <p className="text-sm text-[#4B5563] leading-relaxed mb-4">{item.desc}</p>
                <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#C8102E] group-hover:text-[#8F0E20] transition-colors">
                  {item.action}
                  <CaretRight size={14} weight="bold" />
                </span>
              </motion.a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
