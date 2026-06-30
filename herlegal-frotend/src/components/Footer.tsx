const linkGroups = {
  Platform: ['Legal Topics', 'AI Assistant', 'Document Support', 'Lawyer Directory', 'Knowledge Hub'],
  Support: ['Help Center', 'Contact Us', 'Privacy Policy', 'Terms of Service', 'Cookie Policy'],
  Resources: ['Legal Guides', 'FAQs', 'Community Forum', 'Mobile App', 'API Access'],
  Company: ['About Us', 'Our Mission', 'Careers', 'Partners', 'Press Kit'],
}

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-[#111827] text-white">
      <div className="section-container py-12 md:py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          <div className="lg:col-span-1">
            <a href="#" className="flex items-center mb-4">
              <img src="/logo.jpeg" alt="Her Legal" className="h-8 w-auto brightness-0 invert" />
            </a>
            <p className="text-sm text-white/50 leading-relaxed max-w-xs">
              Making legal guidance understandable and accessible for everyone in Nepal.
            </p>
          </div>

          {Object.entries(linkGroups).map(([heading, links]) => (
            <div key={heading}>
              <p className="text-xs font-semibold text-white/40 uppercase tracking-wider mb-3">{heading}</p>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}><a href="#" className="text-sm text-white/70 transition-colors hover:text-white">{link}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/40">&copy; {year} Her Legal. All rights reserved.</p>
          <p className="text-xs text-white/30 text-center sm:text-right max-w-xl">
            Her Legal provides informational legal guidance and document assistance. It is not a substitute for licensed legal counsel. Always consult a qualified attorney for legal advice specific to your situation.
          </p>
        </div>
      </div>
    </footer>
  )
}
