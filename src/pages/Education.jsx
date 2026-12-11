import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Mail, MapPin, Send, Smartphone, TrendingUp, Target, Check, Calendar, Users, Award, Globe, MessageCircle, DollarSign, Bot, ExternalLink } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { educationContent } from '../i18n/content'

const GOOGLE_FORM_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSfTJ3knX9vsv3eYInjV8d2QZGKJF_-oabf5iVlPSkig-kDDkg/viewform'

const Education = () => {
  const { t, language } = useLanguage()
  const c = educationContent[language] || educationContent.tr
  const scrollRef = useRef(null)
  const isInView = useInView(scrollRef, { once: true, amount: 0.1 })

  const trainingMeta = [
    { id: 1, icon: Target, color: 'from-orange-500/20 to-red-500/20' },
    { id: 2, icon: TrendingUp, color: 'from-green-500/20 to-emerald-500/20' },
    { id: 3, icon: Smartphone, color: 'from-blue-500/20 to-cyan-500/20' },
    { id: 4, icon: Globe, color: 'from-purple-500/20 to-pink-500/20' },
    { id: 5, icon: MessageCircle, color: 'from-yellow-500/20 to-amber-500/20' },
    { id: 6, icon: Bot, color: 'from-indigo-500/20 to-violet-500/20' }
  ]
  const trainings = trainingMeta.map((meta, index) => ({ ...meta, ...(c.trainings[index] || {}) }))

  const stats = [
    { number: '800.000$+', label: c.stats.sales },
    { number: '20+', label: c.stats.consulting },
    { number: '1M+', label: c.stats.engagement },
    { number: '5M TL+', label: c.stats.ads }
  ]

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="section-padding relative overflow-hidden min-h-[60vh] flex items-center">
        <div className="absolute inset-0 bg-gradient-to-b from-dark-800 via-dark-900 to-dark-900" />
        <div className="absolute top-1/4 right-1/4 w-72 h-72 bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-3xl" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-block px-4 py-2 bg-primary/20 text-primary text-sm font-medium rounded-full mb-4">
                {c.badge}
              </span>
              <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
                <span className="gradient-text">{c.heroTitle}</span><br />
                {c.heroTitleHighlight}
              </h1>
              <p className="text-xl text-gray-300 mb-6">
                {c.heroLead}
              </p>
              <p className="text-lg text-gray-300 mb-8">{t('education.summary')}</p>
              <div className="flex flex-wrap gap-4">
                <a href="#egitimler" className="btn-primary">
                  {c.browseTrainings}
                </a>
                <a href={GOOGLE_FORM_URL} target="_blank" rel="noopener noreferrer" className="btn-secondary inline-flex items-center gap-2">
                  {c.applicationForm}
                  <ExternalLink size={16} />
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="glass-card p-8"
            >
              <div className="text-center mb-6">
                <span className="text-6xl font-bold gradient-text">837.000$</span>
                <p className="text-gray-400 mt-2">{c.salesStatLabel}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {stats.map((stat, i) => (
                  <div key={i} className="text-center p-4 bg-dark-700/50 rounded-xl">
                    <div className="text-2xl font-bold text-white">{stat.number}</div>
                    <div className="text-sm text-gray-400">{stat.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="section-padding bg-dark-800">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-sm font-semibold text-primary mb-2">{c.successTitle}</h2>
            <h3 className="text-3xl font-display font-bold">{c.successSubtitle}</h3>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="glass-card p-6"
            >
              <div className="text-3xl font-bold gradient-text mb-2">800.000$+</div>
              <h4 className="font-semibold mb-2">{c.success1Title}</h4>
              <p className="text-gray-400 text-sm">{c.success1Desc}</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="glass-card p-6"
            >
              <div className="text-3xl font-bold gradient-text mb-2">21x ROAS</div>
              <h4 className="font-semibold mb-2">{c.success2Title}</h4>
              <p className="text-gray-400 text-sm">{c.success2Desc}</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="glass-card p-6"
            >
              <div className="text-3xl font-bold gradient-text mb-2">#3 Instagram</div>
              <h4 className="font-semibold mb-2">{c.success3Title}</h4>
              <p className="text-gray-400 text-sm">{c.success3Desc}</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trainings List */}
      <section id="egitimler" className="section-padding" ref={scrollRef}>
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-sm font-semibold text-primary mb-2">{c.topicsTitle}</h2>
            <h3 className="text-3xl md:text-4xl font-display font-bold">
              {c.topicsSubtitle} <span className="gradient-text">{c.topicsSubtitleHighlight}</span>
            </h3>
          </motion.div>

          <div className="space-y-6">
            {trainings.map((training, index) => (
              <motion.div
                key={training.id}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: index * 0.1 }}
                className={`glass-card p-8 bg-gradient-to-r ${training.color} border border-transparent hover:border-primary/30 transition-all`}
              >
                <div className="flex flex-col lg:flex-row gap-8">
                  <div className="lg:w-1/3">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-14 h-14 bg-dark-800 rounded-xl flex items-center justify-center">
                        <training.icon size={28} className="text-primary" />
                      </div>
                      <div>
                        <span className="text-sm text-primary">{c.trainingLabel} {String(training.id).padStart(2, '0')}</span>
                        <h3 className="text-xl font-bold">{training.title}</h3>
                      </div>
                    </div>
                    <p className="text-gray-300">{training.description}</p>
                  </div>
                  <div className="lg:w-2/3">
                    <h4 className="text-sm font-semibold text-gray-400 mb-4">{c.whatYouLearn}</h4>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {training.topics.map((topic, i) => (
                        <div key={i} className="flex items-center gap-3 bg-dark-800/50 p-3 rounded-lg">
                          <Check size={18} className="text-primary flex-shrink-0" />
                          <span className="text-sm">{topic}</span>
                        </div>
                      ))}
                    </div>
                    <a
                      href={GOOGLE_FORM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary mt-6 inline-flex items-center gap-2"
                    >
                      {c.apply}
                      <Send size={16} />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="section-padding bg-gradient-to-r from-primary/20 via-dark-900 to-secondary/20">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <DollarSign size={48} className="mx-auto mb-6 text-primary" />
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              {c.ctaTitle1}<br />
              <span className="gradient-text">{c.ctaTitle2}</span>
            </h2>
            <div className="flex flex-wrap justify-center gap-4 mt-8">
              <a href={GOOGLE_FORM_URL} target="_blank" rel="noopener noreferrer" className="btn-primary inline-flex items-center gap-2">
                {c.ctaApply}
                <ExternalLink size={16} />
              </a>
              <a href="mailto:digital@batuhanates.com" className="btn-secondary">
                {c.ctaUnsure}
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Application Form Section */}
      <section id="basvuru-formu" className="section-padding bg-dark-800">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <div className="glass-card p-8">
                <h3 className="text-2xl font-bold mb-2">{c.formTitle}</h3>
                <p className="text-gray-400 mb-8">
                  {c.formDesc}
                </p>
                <a
                  href={GOOGLE_FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full flex items-center justify-center gap-2"
                >
                  {c.formCta}
                  <ExternalLink size={18} />
                </a>
                <p className="text-sm text-gray-400 mt-4 text-center">
                  {c.formNote}
                </p>
              </div>
            </motion.div>

            {/* Info */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-6"
            >
              <div className="glass-card p-8">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center">
                    <Mail size={24} className="text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold">{c.emailLabel}</h4>
                    <a href="mailto:digital@batuhanates.com" className="text-primary hover:underline">
                      digital@batuhanates.com
                    </a>
                  </div>
                </div>
              </div>

              <div className="glass-card p-8 bg-gradient-to-br from-primary/10 to-secondary/10 border border-primary/30">
                <div className="flex items-center gap-4 mb-4">
                  <Award size={24} className="text-primary" />
                  <h4 className="font-semibold">{c.whyTitle}</h4>
                </div>
                <ul className="space-y-2 text-gray-300">
                  <li className="flex items-center gap-2">
                    <span className="text-primary">✓</span> {c.why1}
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-primary">✓</span> {c.why2}
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-primary">✓</span> {c.why3}
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-primary">✓</span> {c.why4}
                  </li>
                </ul>
              </div>

              <div className="glass-card p-8">
                <h4 className="font-semibold mb-4">{c.socialTitle}</h4>
                <div className="flex gap-4">
                  <a 
                    href="https://www.instagram.com/batu.digital/" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-dark-700 rounded-xl flex items-center justify-center hover:bg-primary/20 transition-colors"
                  >
                    <span className="text-xl">📷</span>
                  </a>
                  <a 
                    href="https://www.linkedin.com/in/batuhan-ate%C5%9F/" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-dark-700 rounded-xl flex items-center justify-center hover:bg-primary/20 transition-colors"
                  >
                    <span className="text-xl">💼</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Past Events Section */}
      <section className="section-padding bg-dark-900">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-sm font-semibold text-primary mb-2 uppercase tracking-wider">{t('education.pastEventsTitle')}</h2>
            <h3 className="text-3xl md:text-4xl font-display font-bold">{t('education.pastEventsSubtitle')}</h3>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {t('education.pastEvents').map((event, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass-card p-8"
              >
                <div className="flex items-center gap-3 mb-4">
                  <Calendar size={24} className="text-primary" />
                  <h4 className="text-xl font-bold">{event.title}</h4>
                </div>
                <p className="text-gray-400 text-sm mb-4 flex items-center gap-2">
                  <MapPin size={16} className="text-primary" /> {event.location}
                </p>
                <div className="grid sm:grid-cols-2 gap-3 mb-4">
                  {event.topics.map((topic, i) => (
                    <div key={i} className="flex items-center gap-3 bg-dark-800/50 p-3 rounded-lg">
                      <Check size={18} className="text-primary flex-shrink-0" />
                      <span className="text-sm">{topic}</span>
                    </div>
                  ))}
                </div>
                <p className="text-sm text-secondary font-medium flex items-center gap-2">
                  <Users size={16} /> {event.quota}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-sm font-semibold text-primary mb-2">{c.faqTitle}</h2>
            <h3 className="text-3xl font-display font-bold">{c.faqSubtitle}</h3>
          </motion.div>

          <div className="space-y-4">
            {c.faq.map((question, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass-card p-6"
              >
                <h4 className="font-semibold flex items-center gap-3">
                  <span className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center text-primary text-sm">
                    {i + 1}
                  </span>
                  {question}
                </h4>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Education