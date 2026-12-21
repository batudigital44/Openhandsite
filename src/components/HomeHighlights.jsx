import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ExternalLink, Youtube, Newspaper, Briefcase, GraduationCap, User, Mail } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { localizedPath } from '../i18n/routes'
import { educationContent, homeHighlights, pressChannels } from '../i18n/content'
import youtubePreview from '../assets/images/youtube-preview.webp'

const HomeHighlights = () => {
  const { t, language } = useLanguage()
  const h = homeHighlights[language] || homeHighlights.tr
  const channels = pressChannels[language] || pressChannels.tr
  const education = educationContent[language] || educationContent.tr
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })

  const cardMotion = (index) => ({
    initial: { opacity: 0, y: 30 },
    animate: isInView ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.5, delay: index * 0.08 }
  })

  return (
    <section className="section-padding bg-dark-800" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-sm font-semibold text-primary mb-2 uppercase tracking-wider">{h.label}</h2>
          <h3 className="text-3xl md:text-4xl font-display font-bold mb-4">{h.title}</h3>
          <p className="text-gray-400 max-w-2xl mx-auto">{h.subtitle}</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* About */}
          <motion.div {...cardMotion(0)} className="glass-card p-6 flex flex-col">
            <div className="flex items-center gap-2 text-primary mb-3">
              <User size={18} />
              <span className="text-sm font-semibold">{h.aboutLabel}</span>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed line-clamp-4 mb-4">{t('about.summary')}</p>
            <Link to={localizedPath('about', language)} className="mt-auto inline-flex items-center gap-1 text-primary text-sm font-semibold hover:underline">
              {h.aboutCta} <ArrowRight size={14} />
            </Link>
          </motion.div>

          {/* YouTube */}
          <motion.a
            href="https://www.youtube.com/@ba2travel"
            target="_blank"
            rel="noopener noreferrer"
            {...cardMotion(1)}
            className="glass-card overflow-hidden group flex flex-col"
          >
            <div className="relative aspect-video overflow-hidden">
              <img
                loading="lazy"
                decoding="async"
                src={youtubePreview}
                alt={channels.youtubePreviewAlt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-900/85 via-dark-900/20 to-transparent" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="w-14 h-14 rounded-full bg-red-600 text-white flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                  <Youtube className="w-6 h-6" />
                </span>
              </div>
              <span className="absolute bottom-3 left-4 px-2.5 py-1 bg-black/60 backdrop-blur-sm text-white text-xs font-semibold rounded-md">YouTube</span>
            </div>
            <div className="p-5 flex flex-col flex-1">
              <h4 className="font-bold mb-1 group-hover:text-red-400 transition-colors">{channels.youtubeTitle}</h4>
              <p className="text-gray-400 text-sm mb-4">{channels.youtubeDesc}</p>
              <span className="mt-auto inline-flex items-center gap-1 text-red-400 text-sm font-semibold">
                {channels.youtubeCta} <ExternalLink size={14} />
              </span>
            </div>
          </motion.a>

          {/* Media & Press */}
          <motion.div {...cardMotion(2)} className="glass-card p-6 flex flex-col">
            <div className="flex items-center gap-2 text-primary mb-3">
              <Newspaper size={18} />
              <span className="text-sm font-semibold">{h.pressLabel}</span>
            </div>
            <ul className="space-y-3 mb-4">
              {h.news.map((item, index) => (
                <li key={index}>
                  <a href={item.url} target="_blank" rel="noopener noreferrer" className="group/news block">
                    <p className="text-sm font-medium text-gray-200 group-hover/news:text-primary transition-colors line-clamp-2">{item.title}</p>
                    <span className="text-xs text-gray-500">{item.source}</span>
                  </a>
                </li>
              ))}
            </ul>
            <Link to={localizedPath('press', language)} className="mt-auto inline-flex items-center gap-1 text-primary text-sm font-semibold hover:underline">
              {h.pressCta} <ArrowRight size={14} />
            </Link>
          </motion.div>

          {/* Portfolio */}
          <motion.div {...cardMotion(3)} className="glass-card p-6 flex flex-col">
            <div className="flex items-center gap-2 text-primary mb-3">
              <Briefcase size={18} />
              <span className="text-sm font-semibold">{h.portfolioLabel}</span>
            </div>
            <ul className="space-y-3 mb-4">
              {['pma', 'conti', 'dubai'].map((key) => (
                <li key={key} className="border-b border-white/5 pb-2 last:border-0 last:pb-0">
                  <p className="text-sm font-medium text-gray-200 line-clamp-1">{t(`portfolio.${key}.title`)}</p>
                  <span className="text-xs text-primary">{t(`portfolio.${key}.metric1`)}</span>
                </li>
              ))}
            </ul>
            <Link to={localizedPath('portfolio', language)} className="mt-auto inline-flex items-center gap-1 text-primary text-sm font-semibold hover:underline">
              {h.portfolioCta} <ArrowRight size={14} />
            </Link>
          </motion.div>

          {/* Education */}
          <motion.div {...cardMotion(4)} className="glass-card p-6 flex flex-col">
            <div className="flex items-center gap-2 text-primary mb-3">
              <GraduationCap size={18} />
              <span className="text-sm font-semibold">{h.educationLabel}</span>
            </div>
            <ul className="space-y-3 mb-4">
              {education.trainings.slice(0, 3).map((training) => (
                <li key={training.id} className="border-b border-white/5 pb-2 last:border-0 last:pb-0">
                  <p className="text-sm font-medium text-gray-200 line-clamp-2">{training.title}</p>
                </li>
              ))}
            </ul>
            <Link to={localizedPath('education', language)} className="mt-auto inline-flex items-center gap-1 text-primary text-sm font-semibold hover:underline">
              {h.educationCta} <ArrowRight size={14} />
            </Link>
          </motion.div>

          {/* Contact */}
          <motion.div {...cardMotion(5)} className="glass-card p-6 flex flex-col">
            <div className="flex items-center gap-2 text-primary mb-3">
              <Mail size={18} />
              <span className="text-sm font-semibold">{h.contactLabel}</span>
            </div>
            <h4 className="text-lg font-bold mb-2">{h.contactTitle}</h4>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">{h.contactDesc}</p>
            <Link to={localizedPath('contact', language)} className="mt-auto inline-flex items-center gap-1 text-primary text-sm font-semibold hover:underline">
              {h.contactCta} <ArrowRight size={14} />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default HomeHighlights
