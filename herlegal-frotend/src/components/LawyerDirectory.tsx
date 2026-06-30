import { useState } from 'react'
import { motion } from 'framer-motion'
import { MagnifyingGlass, Calendar, Translate, ArrowRight } from '@phosphor-icons/react'

const lawyers = [
  { name: 'Adv. Anjali Sharma', practice: "Women's Rights & Family Law", experience: '12 years', languages: ['Nepali', 'English', 'Maithili'], available: true },
  { name: 'Adv. Priya Thapa', practice: 'Property & Land Law', experience: '8 years', languages: ['Nepali', 'English', 'Tamang'], available: true },
  { name: 'Adv. Sushma Adhikari', practice: 'Criminal Law & Human Rights', experience: '15 years', languages: ['Nepali', 'English', 'Hindi'], available: false },
  { name: 'Adv. Meera Koirala', practice: 'Cyber Law & Digital Rights', experience: '6 years', languages: ['Nepali', 'English'], available: true },
]

const filters = ['All', "Women's Rights & Family Law", 'Property & Land Law', 'Criminal Law & Human Rights', 'Cyber Law & Digital Rights']

export function LawyerDirectory() {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')

  const filtered = lawyers.filter((l) => {
    const match = l.name.toLowerCase().includes(search.toLowerCase()) || l.practice.toLowerCase().includes(search.toLowerCase())
    const f = filter === 'All' || l.practice === filter
    return match && f
  })

  return (
    <section className="py-20 md:py-28 bg-[#FAFAFA]">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.4 }}
        >
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-xs font-semibold text-[#C8102E] uppercase tracking-[0.08em] mb-3">Legal Professionals</p>
            <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-bold text-[#111827] mb-4">Connect with Legal Experts</h2>
            <p className="text-[15px] text-[#4B5563] leading-relaxed">Find experienced lawyers who specialize in the legal area you need help with.</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 mb-8 max-w-2xl mx-auto">
            <div className="relative flex-1">
              <MagnifyingGlass className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9CA3AF]" size={16} />
              <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search lawyers or practice areas..." className="input-field pl-10" />
            </div>
            <select value={filter} onChange={(e) => setFilter(e.target.value)} className="input-field sm:max-w-[220px]">
              {filters.map((f) => <option key={f} value={f}>{f}</option>)}
            </select>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {filtered.map((lawyer, i) => (
              <motion.div
                key={lawyer.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.05 }}
                className="card-bordered p-5"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#fef2f2] text-[#C8102E] text-lg font-bold mb-3">
                  {lawyer.name.split(' ').map((n) => n[0]).join('')}
                </div>
                <h3 className="text-[15px] font-semibold text-[#111827] mb-1">{lawyer.name}</h3>
                <p className="text-sm text-[#C8102E] mb-3">{lawyer.practice}</p>
                <div className="space-y-1.5 mb-4">
                  <div className="flex items-center gap-2 text-xs text-[#4B5563]"><Calendar size={14} /> {lawyer.experience} experience</div>
                  <div className="flex items-center gap-2 text-xs text-[#4B5563]"><Translate size={14} /> {lawyer.languages.join(', ')}</div>
                </div>
                <div className="flex items-center justify-between">
                  <span className={`text-xs font-semibold ${lawyer.available ? 'text-green-600' : 'text-[#9CA3AF]'}`}>{lawyer.available ? 'Available' : 'Unavailable'}</span>
                  <a href="#" className="inline-flex items-center gap-1 text-sm font-semibold text-[#C8102E] hover:text-[#8F0E20] transition-colors">Contact <ArrowRight size={14} /></a>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
