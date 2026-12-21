import { motion, useInView } from 'framer-motion'
import { useLanguage } from '../context/LanguageContext'
import { portfolioLabels } from '../i18n/content'
import { useRef, useState } from 'react'
import { Target, Users, TrendingUp, Award, Award as Certificate, ExternalLink, Globe, MapPin, Building, MessageSquare } from 'lucide-react'
import portfolioBanner from '../assets/images/portfolio-banner.webp'
import dubaiSkyline from '../assets/images/dubai-skyline.webp'
import hotelPool from '../assets/images/hotel-pool.webp'
import hotelResort from '../assets/images/hotel-resort.webp'
import germanyBerlin from '../assets/images/germany-berlin.webp'
import opticStore from '../assets/images/optic-store.webp'
import centralAsia from '../assets/images/central-asia.webp'
import diplomaticMeeting from '../assets/images/diplomatic-meeting.webp'
import globalNetwork from '../assets/images/global-network.webp'
import belcontiResort from '../assets/images/belconti-resort.webp'
import thyAirplane from '../assets/images/thy-airplane.webp'
import istanbulAirlinesJet from '../assets/images/istanbul-airlines-jet.webp'
import orangeCountyKemer from '../assets/images/orange-county-kemer.webp'

const Portfolio = () => {
  const { t, language } = useLanguage()
  const labels = portfolioLabels[language] || portfolioLabels.tr
  const [sector, setSector] = useState('all')
  const [showAllCerts, setShowAllCerts] = useState(false)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })

  const achievements = [
    // 1. PMA Partner — International Marketing, Media & Technology
    {
      image: globalNetwork,
      title: t('portfolio.pma.title'),
      description: t('portfolio.pma.description'),
      tag: t('portfolio.pma.tag'),
      type: 'digital',
      metrics: [t('portfolio.pma.metric1'), t('portfolio.pma.metric2'), t('portfolio.pma.metric3')]
    },
    // 2. Conti Group — Sales, SEO & Performance Marketing
    {
      image: hotelResort,
      title: t('portfolio.conti.title'),
      description: t('portfolio.conti.description'),
      tag: t('portfolio.conti.tag'),
      type: 'tourism',
      metrics: [t('portfolio.conti.metric1'), t('portfolio.conti.metric2'), t('portfolio.conti.metric3')]
    },
    // 3. Istanbul Airlines — Marketing & Digital Growth
    {
      image: istanbulAirlinesJet,
      title: t('portfolio.istanbulAirlines.title'),
      description: t('portfolio.istanbulAirlines.description'),
      tag: t('portfolio.istanbulAirlines.tag'),
      type: 'digital',
      metrics: [t('portfolio.istanbulAirlines.metric1'), t('portfolio.istanbulAirlines.metric2'), t('portfolio.istanbulAirlines.metric3')]
    },
    // 4. DNA Hotels — Egypt (Technology × Marketing × Media)
    {
      image: hotelPool,
      title: t('portfolio.dna.title'),
      description: t('portfolio.dna.description'),
      tag: t('portfolio.dna.tag'),
      type: 'tourism',
      metrics: [t('portfolio.dna.metric1'), t('portfolio.dna.metric2'), t('portfolio.dna.metric3')]
    },
    // 5. PPG All in One — Tourism Technology
    {
      image: centralAsia,
      title: t('portfolio.ppg.title'),
      description: t('portfolio.ppg.description'),
      tag: t('portfolio.ppg.tag'),
      type: 'tourism',
      metrics: [t('portfolio.ppg.metric1'), t('portfolio.ppg.metric2'), t('portfolio.ppg.metric3')]
    },
    // 6. Yunexia — SaaS & AI Automation
    {
      image: diplomaticMeeting,
      title: t('portfolio.yunexia.title'),
      description: t('portfolio.yunexia.description'),
      tag: t('portfolio.yunexia.tag'),
      type: 'tech',
      metrics: [t('portfolio.yunexia.metric1'), t('portfolio.yunexia.metric2'), t('portfolio.yunexia.metric3')]
    },
    // 7. Orange County Hotels — Data-Driven Marketing
    {
      image: orangeCountyKemer,
      title: t('portfolio.orangeCounty.title'),
      description: t('portfolio.orangeCounty.description'),
      tag: t('portfolio.orangeCounty.tag'),
      type: 'tourism',
      metrics: [t('portfolio.orangeCounty.metric1'), t('portfolio.orangeCounty.metric2'), t('portfolio.orangeCounty.metric3')],
      links: [{ name: t('portfolio.orangeCounty.photoLink'), url: 'https://www.orangecounty.com.tr/kemer/tr/foto-galeri' }]
    },
    // 8. Dubai Real Estate — $800K+ Conversion
    {
      image: dubaiSkyline,
      title: t('portfolio.dubai.title'),
      description: t('portfolio.dubai.description'),
      tag: t('portfolio.dubai.tag'),
      type: 'realestate',
      metrics: [t('portfolio.dubai.metric1'), t('portfolio.dubai.metric2'), t('portfolio.dubai.metric3')]
    },
    // 9. Teus Group — International PR & Media
    {
      image: hotelResort,
      title: t('portfolio.teus.title'),
      description: t('portfolio.teus.description'),
      tag: t('portfolio.teus.tag'),
      type: 'pr',
      metrics: [t('portfolio.teus.metric1'), t('portfolio.teus.metric2'), t('portfolio.teus.metric3')],
      links: [
        { name: 'Desire Antalya', url: 'https://www.desire-antalya.com/tr/#gallery' },
        { name: 'Tourism Today', url: 'https://www.instagram.com/tourismtoday_official/p/DGz0SUbI7fv/' }
      ]
    },
    // 10. Mediawirt — Germany / Digital Transformation
    {
      image: germanyBerlin,
      title: t('portfolio.mediawirt.title'),
      description: t('portfolio.mediawirt.description'),
      tag: t('portfolio.mediawirt.tag'),
      type: 'digital',
      metrics: [t('portfolio.mediawirt.metric1'), t('portfolio.mediawirt.metric2'), t('portfolio.mediawirt.metric3')]
    },
    // 11. EMO Optik — Turkey Market Entry
    {
      image: opticStore,
      title: t('portfolio.emo.title'),
      description: t('portfolio.emo.description'),
      tag: t('portfolio.emo.tag'),
      type: 'ecommerce',
      metrics: [t('portfolio.emo.metric1'), t('portfolio.emo.metric2'), t('portfolio.emo.metric3')]
    },
    // 12. Türkiye–Kırgızistan — Diplomatic Digital Transformation
    {
      image: diplomaticMeeting,
      title: t('portfolio.kyrgyz.title'),
      description: t('portfolio.kyrgyz.description'),
      tag: t('portfolio.kyrgyz.tag'),
      type: 'pr',
      metrics: [t('portfolio.kyrgyz.metric1'), t('portfolio.kyrgyz.metric2'), t('portfolio.kyrgyz.metric3')],
      links: [{ name: 'Video', url: 'https://www.facebook.com/BiskekTTEOMER/videos/1323158961190017/' }]
    },
    // 13. ASMAN Media Group — Founder / International Media
    {
      image: centralAsia,
      title: t('portfolio.asman.title'),
      description: t('portfolio.asman.description'),
      tag: t('portfolio.asman.tag'),
      type: 'pr',
      metrics: [t('portfolio.asman.metric1'), t('portfolio.asman.metric2'), t('portfolio.asman.metric3')]
    },
    // 14. Belconti Resort Hotel — 90K Views Viral Content
    {
      image: belcontiResort,
      title: t('portfolio.belconti.title'),
      description: t('portfolio.belconti.description'),
      tag: t('portfolio.belconti.tag'),
      type: 'tourism',
      metrics: [t('portfolio.belconti.metric1'), t('portfolio.belconti.metric2'), t('portfolio.belconti.metric3')],
      links: [
        { name: t('portfolio.belconti.articleLink'), url: 'https://www.linkedin.com/pulse/mobil-i%C3%A7erikle-90-bin-izlenme-batuhan-ate%C5%9F-vyc6f/' },
        { name: t('portfolio.belconti.videoLink'), url: 'https://www.instagram.com/p/DcJDPBrIOCK/' }
      ]
    },
    // 15. Belek Üniversitesi × Türk Hava Yolları — Record Brand Collaboration
    {
      image: thyAirplane,
      title: t('portfolio.belekUni.title'),
      description: t('portfolio.belekUni.description'),
      tag: t('portfolio.belekUni.tag'),
      type: 'digital',
      metrics: [t('portfolio.belekUni.metric1'), t('portfolio.belekUni.metric2'), t('portfolio.belekUni.metric3')],
      links: [
        { name: t('portfolio.belekUni.videoLink'), url: 'https://www.instagram.com/p/C13erk5oGBJ/' }
      ]
    }
  ]

  const certificates = [
    // Google & LinkedIn
    { name: 'Google Dijital Pazarlama Sertifikası', issuer: 'Google', year: '2021' },
    { name: 'Google Marketing Expert (SEO, E-Ticaret, Sosyal Medya)', issuer: 'Google', year: '2024' },
    { name: 'Dijital Pazarlamanın Esasları', issuer: 'LinkedIn Learning', year: '2023' },
    { name: 'Sosyal Medya Pazarlama Sertifikası', issuer: 'LinkedIn Learning', year: '2023' },
    { name: 'Hotel & Turizm Dijital Pazarlama', issuer: 'LinkedIn Learning', year: '2026' },
    // BTK & MEB
    { name: 'BTK SEO Sertifikası', issuer: 'BTK Akademi', year: '2021' },
    { name: 'BTK E-Ticaret Sertifikası', issuer: 'BTK Akademi', year: '2021' },
    { name: 'BTK Sosyal Medya Uzmanlığı', issuer: 'BTK Akademi', year: '2023' },
    { name: 'MEB Emlak Danışmanlığı Dijital Eğitimi', issuer: 'MEB', year: '2026' },
    { name: 'MEB İş Yaşamında Sosyal Medya', issuer: 'MEB', year: '2026' },
    // ODTÜ & Boğaziçi
    { name: 'Adobe After Effects Temel Eğitimi', issuer: 'Boğaziçi Enstitüsü', year: '2021' },
    { name: 'Etkili İletişim Teknikleri', issuer: 'Boğaziçi Enstitüsü', year: '2021' },
    { name: 'Adobe Lightroom CC Temel', issuer: 'ODTÜ', year: '2021' },
    { name: 'Kurumsal Sosyal Medya Kullanımı', issuer: 'ODTÜ', year: '2022' },
    { name: 'İşiniz İçin Sosyal Medya', issuer: 'ODTÜ', year: '2022' },
    // Udemy & Özel
    { name: '360° Dijital Pazarlama Sertifikası', issuer: 'Udemy', year: '2022' },
    { name: 'Grafik Tasarım Sertifikası', issuer: 'Udemy', year: '2022' },
    { name: 'SEO 2025 Eğitimi', issuer: 'Udemy', year: '2025' },
    { name: 'AI Prompt Mühendisliği', issuer: 'Udemy', year: '2025' },
    { name: 'Dijital Pazarlama Ahmet Balat', issuer: 'Özel Eğitim', year: '2022' },
    // Yazılım & AI
    { name: 'HTML5 ile Web Geliştirme', issuer: 'Udemy', year: '2025' },
    { name: 'CSS Temelleri', issuer: 'Udemy', year: '2025' },
    { name: 'Databricks AI Fundamentals', issuer: 'Databricks', year: '2026' },
    { name: 'Yapay Zeka Mühendisliği 2026', issuer: 'Özel Eğitim', year: '2026' },
    // Medya & Gazetecilik
    { name: 'Reuters Meta Gazetecilik Sertifikası', issuer: 'Reuters - Meta', year: '2022' },
    { name: 'Sosyal Medya Gazeteciliği', issuer: 'Al Jazeera', year: '2024' },
    { name: 'Diplomasi Haberciliği', issuer: 'Türkiye Gazeteciler Cemiyeti', year: '2021' },
    { name: 'TGC İngiltere Medya Okuryazarlığı', issuer: 'İngiltere Ankara Büyükelçiliği', year: '2024' },
    { name: 'Habitat Facebook Gazetecilik', issuer: 'Habitat Derneği', year: '2021' },
    { name: 'Habitat Siber Zorbalık Eğitmenliği', issuer: 'Habitat Derneği', year: '2023' },
    // Uluslararası
    { name: 'Uluslararası Basın Kartı (IFJ)', issuer: 'IFJ - European Union', year: '2024' },
    { name: 'ASMAN Medya Sosyal Medya Sertifikası', issuer: 'ASMAN Medya Grubu', year: '2024' },
    { name: 'Youthpass Sertifikası', issuer: 'ESC Avrupa Birliği', year: '2021' },
    { name: 'RE Code Freelancer Sertifikası', issuer: 'RE Code', year: '2023' },
    { name: 'Genç Liderler Eğitimi', issuer: 'Rusya Ankara Büyükelçiliği', year: '2021' },
    { name: 'B1 Seviye İngilizce Sertifikası', issuer: 'Dil Eğitimi', year: '2025' },
    { name: 'AI Engineering Certificate', issuer: 'Özel Eğitim', year: '2026' },
  ]

  const awards = [
    {
      name: 'Avrupa\'nın En İyi Otel İnşaat ve Tasarım Ödülü',
      project: 'Teus Group - Desire Antalya',
      year: '2025',
      description: 'Ulusal ve uluslararası basın PR çalışmalarıyla desteklenen iletişim stratejisi'
    },
    {
      name: '800.000$+ Dubai Gayrimenkul Satış Dönüşümü',
      project: 'Dubai Emlak Firması',
      year: '2025',
      description: '14 günde, 5.000 TL reklam harcamasıyla 800.000$+ satış konversiyonu'
    },
    {
      name: '90 Bin İzlenme Rekoru',
      project: 'Belconti Resort Hotel',
      year: '2026',
      description: 'Ürettiğim mobil içerik 90.000 izlenmeye ulaşarak son 2 yılın en çok izlenen içeriği oldu; otelin en yüksek takipçi kazanımını sağladı'
    }
  ]

  const associations = [
    {
      name: 'IFJ - Uluslararası Gazeteciler Federasyonu',
      role: 'Akredite Gazeteci',
      country: '130+ Ülke',
      description: 'Uluslararası geçerliliğe sahip IFJ Basın Kartı ile diplomasi haberciliği'
    },
    {
      name: 'TGC - Türkiye Gazeteciler Cemiyeti',
      role: 'Üye Gazeteci',
      country: 'Türkiye',
      description: 'Diplomasi haberciliği ve medya alanında profesyonel üyelik'
    },
    {
      name: 'ASMAN Medya Grubu',
      role: 'Kurucu & Genel Koordinatör',
      country: 'Türkiye - Orta Asya',
      description: '130 ülkede geçerli IFJ akreditasyonuyla çok dilli gençlik medya ağı'
    },
    {
      name: 'Avrupa Gazeteciler Federasyonu',
      role: 'Partner Üye',
      country: 'Avrupa',
      description: 'Avrupa genelinde medya işbirliği ve networking'
    },
    {
      name: 'Reuters - Meta Journalist Program',
      role: 'Sertifikalı Gazeteci',
      country: 'Küresel',
      description: 'Dijital gazetecilik ve içerik üretimi sertifikası'
    },
    {
      name: 'IEP - International Ambassador Program',
      role: 'Büyükelçi (Ambassador)',
      country: 'Uluslararası',
      description: 'Uluslararası Ekonomi ve Diplomasi alanında Büyükelçi Programı başarıyla tamamlandı'
    },
    {
      name: 'Camerapixo Press',
      role: 'Diplomasi Basın Kartlı Gazeteci',
      country: 'Avrupa Merkezli - Türkiye Üyesi',
      description: 'Avrupa merkezli diplomasi haberciliği yapan uluslararası basın ajansı üyesi'
    }
  ]

  const conferences = [
    {
      name: 'Dijital Pazarlama Zirvesi 2024',
      location: 'İstanbul, Türkiye',
      year: '2024',
      type: 'Konferans'
    },
    {
      name: 'Uluslararası Medya ve İletişim Forumu',
      location: 'Bişkek, Kırgızistan',
      year: '2023',
      type: 'Forum'
    },
    {
      name: 'Dijital Dönüşüm ve Diplomasi Semineri',
      location: 'Ankara, Türkiye',
      year: '2022',
      type: 'Seminer'
    },
    {
      name: 'Avrupa Gençlik Değişim Programı',
      location: 'Brüksel, Belçika',
      year: '2021',
      type: 'Eğitim Programı'
    },
    {
      name: 'Turizm Teknolojileri Konferansı',
      location: 'Antalya, Türkiye',
      year: '2024',
      type: 'Konferans'
    },
    {
      name: 'Münih Güvenlik Konferansı',
      location: 'Münih, Almanya',
      year: '',
      type: 'Konferans'
    },
    {
      name: 'Antalya Diplomasi Zirvesi',
      location: 'Antalya, Türkiye',
      year: '',
      type: 'Zirve'
    },
    {
      name: 'COP31 İklim Zirvesi – Birleşmiş Milletler',
      location: 'Antalya, Türkiye',
      year: '',
      type: 'Zirve'
    },
    {
      name: 'Hollanda Yapay Zekâ Zirvesi',
      location: 'Amsterdam, Hollanda',
      year: '',
      type: 'Zirve'
    },
    {
      name: 'IBC – Uluslararası Yayıncılık Konvansiyonu',
      location: 'Amsterdam, Hollanda',
      year: '',
      type: 'Konferans'
    }
  ]

  const linkedinRecommendations = [
    {
      name: 'Vladyslav Kramarenko',
      title: 'Platform & Automation Engineer @ Teus Group',
      recommendation: 'Batuhan, proaktif ve güvenilirliğiyle öne çıkan bir profesyonel. Her zaman görevini yerine getireceğinden emin olabileceğiniz biri. Güçlü bir gelişim zihniyetine sahip ve teknik sistemlerle pazarlama çalışmalarını uyumlu hale getirmek için aktif olarak işbirliği yaptı. İşine sahip çıkan, özverili bir profesyonel.'
    },
    {
      name: 'Mehmet Kutlay',
      title: 'Director of Sales & Marketing @ Queen\'s Park Göynük & Le jardin Resort',
      recommendation: 'İşine hakim, severek çalışan, profesyonelce düşünebilen, ekip çalışmalarına yatkın ve çok düzgün bir profesyonel.'
    },
    {
      name: 'Ayşe Pektaş',
      title: 'Human Resources Manager',
      recommendation: 'Dijital Pazarlama, Sosyal Medya Yönetimi ve Kurumsal İletişim çalışmalarının tüm süreçlerinde görev aldı. Yenilikleri takip eden, proaktif ve iletişimi güçlü. Her takıma katma değer sağlayacak biridir.'
    },
    {
      name: 'Nilüfer Akduman',
      title: 'Satış ve Pazarlama Müdürü',
      recommendation: 'Güvenilir, çalışkan, yenilikçi, girişken, güncel teknolojiyi takip edip kendini geliştiren, saygılı, takım çalışmasına yatkın, çok yönlü, işine ve sözüne sadık, işini en iyi şekilde yapmayı hedefleyen, tavsiye edebileceğim nadir insanlardan biri.'
    },
    {
      name: 'Selin Uzuner Güneş',
      title: 'TechTransfer | IPR | Project Management',
      recommendation: 'Üniversite yıllarından günümüze dijital ortamda içerik üretmeye devam etmektedir. Öğrenme isteği ve artan tecrübesiyle, sektöründe fark yaratacağına inanıyorum.'
    }
  ]


  const FILTERS = {
    tr: {
      options: [
        { key: 'all', label: 'Tümü' },
        { key: 'tourism', label: 'Oteller & Turizm' },
        { key: 'realestate', label: 'Gayrimenkul' },
        { key: 'tech', label: 'Teknoloji / SaaS' },
        { key: 'pr', label: 'PR & Medya' },
        { key: 'digital', label: 'Dijital Pazarlama' },
        { key: 'ecommerce', label: 'E-Ticaret' },
      ],
      more: 'Tümünü Göster', less: 'Daha Az Göster'
    },
    en: {
      options: [
        { key: 'all', label: 'All' },
        { key: 'tourism', label: 'Hotels & Tourism' },
        { key: 'realestate', label: 'Real Estate' },
        { key: 'tech', label: 'Technology / SaaS' },
        { key: 'pr', label: 'PR & Media' },
        { key: 'digital', label: 'Digital Marketing' },
        { key: 'ecommerce', label: 'E-Commerce' },
      ],
      more: 'Show All', less: 'Show Less'
    },
    de: {
      options: [
        { key: 'all', label: 'Alle' },
        { key: 'tourism', label: 'Hotels & Tourismus' },
        { key: 'realestate', label: 'Immobilien' },
        { key: 'tech', label: 'Technologie / SaaS' },
        { key: 'pr', label: 'PR & Medien' },
        { key: 'digital', label: 'Digitalmarketing' },
        { key: 'ecommerce', label: 'E-Commerce' },
      ],
      more: 'Alle anzeigen', less: 'Weniger anzeigen'
    }
  }
  const L = FILTERS[language] || FILTERS.tr
  const labelOf = (key) => (L.options.find((o) => o.key === key) || {}).label || key
  const filteredAchievements = sector === 'all' ? achievements : achievements.filter((a) => a.type === sector)
  const visibleCerts = showAllCerts ? certificates : certificates.slice(0, 6)

  const partners = [
    { 
      name: 'Teus Group', 
      icon: '🏢',
      category: 'Uluslararası İnşaat & Gayrimenkul',
      link: 'https://www.instagram.com/desire_antalya/'
    },
    { 
      name: 'Orange County Otelleri', 
      icon: '🏨',
      category: 'Otel & Turizm',
      link: 'https://www.instagram.com/orangecountyhotels/'
    },
    { 
      name: 'Sueno Otelleri', 
      icon: '🏖️',
      category: 'Otel & Turizm',
      link: 'https://www.instagram.com/sueno_hotels/'
    },
    { 
      name: 'Prana Doğan Hotel', 
      icon: '🏝️',
      category: 'Otel & Turizm',
      link: 'https://www.instagram.com/pranaresortdogan/'
    },
    {
      name: 'Blue Dreams Resort',
      icon: '🏖️',
      category: 'Otel & Turizm',
      link: 'https://www.instagram.com/bluedreamsresort/'
    },
    {
      name: 'Belconti Resort',
      icon: '🏨',
      category: 'Otel & Turizm',
      link: 'https://www.instagram.com/belcontiresort/'
    },
    { 
      name: 'Antalya Belek Üniversitesi', 
      icon: '🎓',
      category: 'Eğitim & Akademi',
      link: 'https://www.instagram.com/belekuni/'
    },
    { 
      name: 'İtrony Dijital Medya Akademisi', 
      icon: '💻',
      category: 'Dijital Medya & Eğitim',
      link: 'https://www.instagram.com/itronyacademy/'
    },
    { 
      name: 'Yarınıgez Seyahat Platformu', 
      icon: '✈️',
      category: 'Seyahat & Turizm',
      link: 'https://www.instagram.com/yarinigez/'
    },
    { 
      name: 'Çıra Tur Acente', 
      icon: '🧳',
      category: 'Turizm & Seyahat',
      link: 'https://www.instagram.com/ciratur/'
    },
    {
      name: 'Istanbul Airlines',
      icon: '✈️',
      category: 'Havacılık & Turizm',
      link: 'https://www.instagram.com/istairlines/'
    },
    {
      name: 'UAE Grand Tour',
      icon: '🧳',
      category: 'Seyahat & Turizm',
      link: 'https://www.instagram.com/uaegrandtour/'
    },
    { 
      name: 'Mediawirt Enerji Danışmanlık', 
      icon: '⚡',
      category: 'Enerji & B2B (Almanya)',
      link: 'https://www.instagram.com/mediawirt/'
    },
    { 
      name: 'Tente Üretim Fabrikası', 
      icon: '🏭',
      category: 'Üretim (Almanya)',
      link: 'https://www.instagram.com/tente24.de/'
    },
    { 
      name: 'TTEÖMER Kırgızistan', 
      icon: '🌏',
      category: 'Eğitim & Diplomasi',
      link: 'https://www.facebook.com/BiskekTTEOMER/videos/1323158961190017/'
    },
    { 
      name: 'VSM Sport', 
      icon: '🏃',
      category: 'Spor & Ekipman',
      link: 'https://www.instagram.com/vsm_yapi/'
    },
    { 
      name: 'Pink Aksesuar', 
      icon: '💍',
      category: 'Aksesuar & Moda',
      link: 'https://www.instagram.com/pinkbujiteri07/'
    },
    { 
      name: 'Keyf Hamam Spa & Wellness', 
      icon: '🧖',
      category: 'Wellness & Spa',
      link: 'https://www.instagram.com/keyfwellnessclub/'
    }
  ]

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="section-padding relative overflow-hidden min-h-[60vh] flex items-center">
        <div className="absolute inset-0 bg-gradient-to-b from-dark-800 via-dark-900 to-dark-900" />
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-3xl" />

        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl font-display font-bold mb-4">
              {labels.heroTitle} <span className="gradient-text">{labels.heroTitleHighlight}</span>
            </h1>
            <p className="text-xl text-gray-300 mb-6">{labels.subtitle}</p>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto mb-8">{t('portfolio.summary')}</p>
            <img decoding="async" src={portfolioBanner} alt="Batuhan Ateş kreatif portfolyo" className="mx-auto max-w-md mt-8" />
          </motion.div>
        </div>
      </section>

      {/* KPI Stats Section */}
      <section className="py-12 bg-dark-800">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: Target, number: '800K$+', label: labels.kpi.sales, sublabel: labels.kpi.salesSub },
              { icon: TrendingUp, number: '160x', label: labels.kpi.roas, sublabel: labels.kpi.roasSub },
              { icon: Users, number: '25+', label: labels.kpi.brands, sublabel: labels.kpi.brandsSub },
              { icon: Award, number: '1M+', label: labels.kpi.engagement, sublabel: labels.kpi.engagementSub },
              { icon: Award, number: '130+', label: labels.kpi.countries, sublabel: labels.kpi.countriesSub },
              { icon: Target, number: '95%', label: labels.kpi.successRate, sublabel: labels.kpi.successRateSub },
              { icon: TrendingUp, number: language === 'de' ? '14 Tage' : language === 'en' ? '14 days' : '14 gün', label: labels.kpi.fast, sublabel: labels.kpi.fastSub },
              { icon: Award, number: '40+', label: labels.kpi.certificates, sublabel: labels.kpi.certificatesSub },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center p-4 glass-card hover:border-primary/30 transition-all"
              >
                <stat.icon className="w-6 h-6 text-primary mx-auto mb-2" />
                <div className="text-2xl md:text-3xl font-bold gradient-text">{stat.number}</div>
                <div className="text-sm font-medium text-white mt-1">{stat.label}</div>
                <div className="text-sm text-gray-400 mt-1">{stat.sublabel}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="section-padding" ref={ref}>
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <p className="text-sm font-semibold text-primary mb-2">{t('portfolioPreview.subtitle')}</p>
            <h2 className="text-3xl font-display font-bold">{t('portfolioPreview.title')}</h2>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {L.options.map((f) => (
              <button
                key={f.key}
                type="button"
                onClick={() => setSector(f.key)}
                className={
                  sector === f.key
                    ? 'px-4 py-2 rounded-full text-sm font-semibold bg-primary text-white transition-colors'
                    : 'px-4 py-2 rounded-full text-sm font-semibold bg-white/5 text-gray-300 hover:bg-white/10 transition-colors'
                }
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="space-y-16">
            {filteredAchievements.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: index * 0.15 }}
                className="glass-card overflow-hidden"
              >
                <div className="grid lg:grid-cols-2">
                  <div className="relative h-64 lg:h-auto">
                    <img loading="lazy" decoding="async"
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent to-dark-800 lg:block hidden" />
                    {/* Tag overlay */}
                    <div className="absolute top-4 left-4">
                      <span className="px-4 py-2 bg-primary/90 backdrop-blur-sm text-white text-sm font-semibold rounded-full">
                        {labelOf(item.type)}
                      </span>
                    </div>
                  </div>
                  <div className="p-8 lg:p-12 flex flex-col justify-center">
                    <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                    <p className="text-gray-300 leading-relaxed mb-6">{item.description}</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {item.metrics.map((metric, i) => (
                        <span key={i} className="px-3 py-1 bg-gradient-to-r from-primary/20 to-secondary/20 text-primary text-sm rounded-full">
                          {metric}
                        </span>
                      ))}
                    </div>
                    {/* Additional gallery images for hotel section */}
                    {item.gallery && (
                      <div className="flex gap-3 mt-4">
                        {item.gallery.map((img, i) => (
                          <img loading="lazy" decoding="async" key={i} src={img} alt={`${item.title} galeri görseli ${i + 1}`} className="w-24 h-16 object-cover rounded-lg" />
                        ))}
                      </div>
                    )}
                    {/* Project links */}
                    {item.links && item.links.length > 0 && (
                      <div className="flex flex-wrap gap-3 mt-4">
                        {item.links.map((link, i) => (
                          <a
                            key={i}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-4 py-2 bg-primary/20 hover:bg-primary/30 text-primary text-sm rounded-full transition-colors"
                          >
                            <ExternalLink size={14} />
                            {link.name}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Yönettiğim Firmalar */}
      <section className="section-padding bg-dark-800">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-display font-bold mb-4">
              {labels.companiesTitle} <span className="gradient-text">{labels.companiesHighlight}</span>
            </h2>
            <p className="text-gray-400">{labels.companiesDesc}</p>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {partners.map((partner, index) => (
              <motion.a
                key={index}
                href={partner.link}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="glass-card p-5 hover:border-primary/30 transition-all text-center group"
              >
                <div className="w-14 h-14 bg-primary/20 rounded-xl flex items-center justify-center mb-4 mx-auto group-hover:bg-primary/30 transition-colors">
                  <span className="text-2xl">{partner.icon}</span>
                </div>
                <h3 className="font-semibold mb-2 text-sm">{partner.name}</h3>
                <p className="text-gray-400 text-sm mb-3">{partner.category}</p>
                <span className="inline-flex items-center gap-1 text-primary text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                  Instagram
                </span>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Ödüller ve Başarılar */}
      <section className="section-padding bg-dark-800">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-display font-bold mb-4">
              {labels.awardsTitle} <span className="gradient-text">{labels.awardsHighlight}</span>
            </h2>
            <p className="text-gray-400">{labels.awardsDesc}</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {awards.map((award, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-card p-6 hover:border-primary/30 transition-all relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-bl-full" />
                <div className="relative">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="px-3 py-1 bg-primary/20 text-primary text-sm font-semibold rounded-full">
                      {award.year}
                    </span>
                  </div>
                  <h3 className="font-bold text-lg mb-2">{award.name}</h3>
                  <p className="text-secondary text-sm mb-2">{award.project}</p>
                  <p className="text-gray-400 text-sm">{award.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Sertifikalar */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-display font-bold mb-4">
              {t('portfolio.certificates')}
            </h2>
            <p className="text-gray-400">{t('portfolio.certificatesDesc')}</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {visibleCerts.map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: index * 0.03 }}
                className="glass-card p-4 hover:border-primary/30 transition-all flex items-center gap-3"
              >
                <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Certificate className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-sm mb-1 line-clamp-2">{cert.name}</h3>
                  <p className="text-gray-400 text-sm">{cert.issuer} • {cert.year}</p>
                </div>
              </motion.div>
            ))}
          </div>
          {certificates.length > 6 && (
            <div className="text-center mt-8">
              <button
                type="button"
                onClick={() => setShowAllCerts((v) => !v)}
                className="px-6 py-3 rounded-full text-sm font-semibold bg-white/5 text-gray-300 hover:bg-white/10 transition-colors"
              >
                {showAllCerts ? L.less : L.more} ({certificates.length})
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Dernek Üyelikleri */}
      <section className="section-padding bg-dark-800">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-display font-bold mb-4">
              {labels.associationsTitle} <span className="gradient-text">{labels.associationsHighlight}</span>
            </h2>
            <p className="text-gray-400">{labels.associationsDesc}</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {associations.map((assoc, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-card p-6 hover:border-primary/30 transition-all"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Globe className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold mb-1">{assoc.name}</h3>
                    <p className="text-secondary text-sm mb-2">{assoc.role}</p>
                    <div className="flex items-center gap-2 text-gray-400 text-sm mb-2">
                      <MapPin size={12} />
                      <span>{assoc.country}</span>
                    </div>
                    <p className="text-gray-400 text-sm">{assoc.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Konferanslar ve Etkinlikler */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-display font-bold mb-4">
              {labels.conferencesTitle} <span className="gradient-text">{labels.conferencesHighlight}</span>
            </h2>
            <p className="text-gray-400">{labels.conferencesDesc}</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {conferences.map((conf, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="glass-card p-5 hover:border-primary/30 transition-all"
              >
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-3 py-1 bg-secondary/20 text-secondary text-sm font-semibold rounded-full">
                    {conf.type}
                  </span>
                  {conf.year && <span className="text-gray-400 text-sm">{conf.year}</span>}
                </div>
                <h3 className="font-bold mb-2">{conf.name}</h3>
                <div className="flex items-center gap-2 text-gray-400 text-sm">
                  <MapPin size={14} />
                  <span>{conf.location}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Referanslar ve Tavsiyeler */}
      <section className="section-padding bg-dark-800">
        <div className="max-w-7xl mx-auto">
          
          {/* LinkedIn Tavsiyeleri */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-display font-bold mb-4">
              {labels.recommendationsTitle} <span className="gradient-text">{labels.recommendationsHighlight}</span>
            </h2>
            <p className="text-gray-400">{labels.recommendationsDesc}</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {linkedinRecommendations.map((rec, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-card p-6 hover:border-primary/30 transition-all"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                    {rec.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold mb-1">{rec.name}</h3>
                    <p className="text-secondary text-sm">{rec.title}</p>
                  </div>
                </div>
                <div className="relative pl-4 border-l-2 border-primary/30">
                  <svg className="absolute -left-2 -top-2 w-4 h-4 text-primary/40" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
                  </svg>
                  <p className="text-gray-300 text-sm italic leading-relaxed">"{rec.recommendation}"</p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* CTA removed - using Footer CTA instead */}
    </div>
  )
}

export default Portfolio