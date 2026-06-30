import { motion } from 'framer-motion'
import { FileText, ChatCircleDots, Bookmark, Bell, ArrowRight, Clock, TrendUp } from '@phosphor-icons/react'
import { dashboardStats } from '../lib/utils'

const iconMap: Record<string, typeof FileText> = {
  'file-text': FileText, 'message-circle': ChatCircleDots, bookmark: Bookmark, bell: Bell,
}

const recentActivity = [
  { action: 'You asked: "What are my property rights?"', time: '2 hours ago', icon: ChatCircleDots },
  { action: 'Document drafted: Complaint Letter', time: 'Yesterday', icon: FileText },
  { action: 'Saved guide: Filing Domestic Violence Cases', time: '2 days ago', icon: Bookmark },
]

export function DashboardPreview() {
  return (
    <section className="py-20 md:py-28 bg-[#FAFAFA] relative">
      <div className="absolute inset-0 pointer-events-none">
        <svg className="absolute top-0 left-0 w-full h-[1px]" aria-hidden="true">
          <defs>
            <linearGradient id="dashFade" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="transparent" />
              <stop offset="50%" stopColor="#E5E7EB" />
              <stop offset="100%" stopColor="transparent" />
            </linearGradient>
          </defs>
          <rect width="100%" height="1" fill="url(#dashFade)" />
        </svg>
      </div>

      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.4 }}
        >
          <div className="flex items-center justify-between mb-10">
            <div>
              <div className="flex items-center gap-2.5 mb-2">
                <TrendUp size={16} weight="fill" className="text-[#C8102E]" />
                <span className="text-xs font-semibold text-[#C8102E] uppercase tracking-[0.08em]">Dashboard</span>
              </div>
              <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-bold text-[#111827]">Your Legal Hub</h2>
              <p className="text-[15px] text-[#4B5563] mt-1">Save documents, track questions, and pick up where you left off.</p>
            </div>
            <a href="#" className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold text-[#C8102E] hover:text-[#8F0E20] transition-colors">
              Go to Dashboard <ArrowRight size={16} />
            </a>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {dashboardStats.map((stat, i) => {
              const Icon = iconMap[stat.icon] || FileText
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                  className="card-bordered p-5 hover:border-[#C8102E]/20"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#C8102E] to-[#8F0E20] shadow-md shadow-[#C8102E]/20">
                      <Icon size={20} weight="fill" className="text-white" />
                    </div>
                    <span className="text-[clamp(1.5rem,2.5vw,2rem)] font-bold text-[#111827]">{stat.value}</span>
                  </div>
                  <p className="text-sm text-[#4B5563] font-medium">{stat.label}</p>
                  <div className="mt-2 h-1 w-full bg-[#F3F4F6] rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-[#C8102E] to-[#F5B301] rounded-full" style={{ width: `${Math.min(100, parseInt(stat.value) * 15)}%` }} />
                  </div>
                </motion.div>
              )
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="card-bordered overflow-hidden"
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#E5E7EB] bg-white">
              <div className="flex items-center gap-2.5">
                <Clock size={16} className="text-[#4B5563]" />
                <span className="text-sm font-semibold text-[#111827]">Recent Activity</span>
              </div>
              <a href="#" className="text-sm font-medium text-[#C8102E] hover:text-[#8F0E20] flex items-center gap-1 transition-colors">
                View all <ArrowRight size={14} />
              </a>
            </div>
            <div className="divide-y divide-[#E5E7EB]">
              {recentActivity.map((item, i) => {
                const Icon = item.icon
                return (
                  <div key={i} className="flex items-center gap-3.5 px-6 py-3.5 hover:bg-[#FAFAFA] transition-colors duration-150">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#fef2f2]">
                      <Icon size={16} weight="fill" className="text-[#C8102E]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-[#111827] truncate">{item.action}</p>
                    </div>
                    <span className="text-xs text-[#9CA3AF] flex-shrink-0">{item.time}</span>
                    <div className="w-1.5 h-1.5 rounded-full bg-[#C8102E]/30" />
                  </div>
                )
              })}
            </div>
          </motion.div>

          <a href="#" className="sm:hidden flex items-center justify-center gap-1.5 mt-4 text-sm font-semibold text-[#C8102E] py-3 border border-[#E5E7EB] rounded-[16px]">
            Go to Dashboard <ArrowRight size={14} />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
