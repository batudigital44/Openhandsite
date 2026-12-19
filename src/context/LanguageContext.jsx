import { createContext, useContext, useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { parsePath, localizedPath, DEFAULT_LANG } from '../i18n/routes'

const translations = {
  tr: {
    // Navigation
    nav: {
      home: 'Ana Sayfa',
      about: 'Hakkımda',
      portfolio: 'Portfolyo',
      education: 'Eğitim',
      mediaPress: 'Medya & Basın',
      contact: 'İletişim',
      contactBtn: 'İletişime Geç'
    },
    // Footer
    footer: {
      ctaTitle: 'Hadi Beraber Çalışalım',
      ctaDesc: 'Dijital pazarlama eğitimi, marka konumlandırma ya da iş birliği için bana yazın, birlikte planlayalım.',
      copyright: 'Batuhan Ateş. Tüm hakları saklıdır.',
      subtitle: 'Dijital Pazarlama & Yapay Zekâ Uzmanı | Uluslararası Medya Danışmanı | Gazeteci',
      quickLinks: 'Hızlı Linkler',
      contactTitle: 'İletişim'
    },
    // AboutPreview Component
    aboutPreview: {
      title: 'Beni Tanıyın',
      subtitle: 'Dijitalin sınırı yok,',
      subtitleHighlight: 'benim çalışma alanım da',
      description1: "Gazetecilik ve medya geçmişimi dijital pazarlama, pazarlama teknolojileri ve yapay zekâ otomasyonu alanlarıyla birleştiriyorum.",
      description2: "Turizm, teknoloji ve medya sektörlerinde Türkiye ve farklı uluslararası pazarlardaki projelerde görev aldım. Performans pazarlaması, CRM ve otomasyon, SEO, dijital iletişim ve yapay zekâ destekli iş akışları üzerine çalışıyorum.",
      stats: {
        brands: 'Çalışılan marka ve kurum',
        international: 'Uluslararası iş birliği',
        success: 'Çalışma dili',
        engagement: 'İçerik görüntülenmesi'
      },
      cta: 'Hakkımda Sayfası'
    },
    // Services Component
    services: {
      title: 'Hizmetlerim',
      subtitle: 'Kreatif ve',
      subtitleHighlight: 'Performans',
      description: 'Güçlü mesleki alanlarım',
      items: {
        martech: {
          title: 'Pazarlama Teknolojileri (MarTech) & Otomasyon',
          desc: 'HubSpot, Mautic ve otomasyon araçlarıyla CRM, lead takibi ve pazarlama süreçlerinin daha verimli çalışmasına yardımcı oluyorum.'
        },
        webdev: {
          title: 'Web Geliştirme & Teknik SEO',
          desc: 'WordPress, web teknolojileri ve teknik SEO çalışmalarıyla web sitelerinin arama görünürlüğünü ve dijital altyapısını geliştirmeye yönelik çalışmalar yürütüyorum.'
        },
        ai: {
          title: 'Üretken Yapay Zeka (Generative AI)',
          desc: 'Claude API ve üretken yapay zekâ araçlarıyla içerik, analiz ve pazarlama süreçlerine yönelik iş akışları tasarlıyorum.'
        },
        performance: {
          title: 'Performans Pazarlaması',
          desc: 'Meta, Google ve Yandex kampanyalarını hedef, ölçümleme ve performans verilerine göre yönetiyor; test ve optimizasyon çalışmaları yürütüyorum.'
        },
        pr: {
          title: 'Dijital Görünürlük & PR',
          desc: 'Dijital içerik, marka iletişimi ve medya ilişkileri çalışmalarını bir araya getirerek markaların çevrim içi görünürlüğünü destekliyorum.'
        },
        training: {
          title: 'Eğitim & Danışmanlık',
          desc: 'Dijital pazarlama, yapay zekâ araçları ve pazarlama otomasyonu alanlarında kurumlara ve profesyonellere eğitim ve danışmanlık sunuyorum.'
        }
      }
    },
    // Home
    home: {
      hero: {
        title: 'Dijital Dünyayı Dönüştürüyorum',
        subtitle: 'Dijital Pazarlama & Yapay Zekâ Uzmanı | Uluslararası Medya Danışmanı | Gazeteci',
        badge: 'Antalya · Stockholm · Uzaktan',
        summary: 'Dijital pazarlama ve yapay zekâ uzmanıyım. Uluslararası basın kurumlarının Türkiye temsilcisiyim. Turizm, teknoloji, gayrimenkul ve medya alanlarında markaların dijital pazarlama, otomasyon, SEO ve performans süreçleri üzerinde çalışıyorum. Türkiye ve farklı uluslararası pazarlardaki proje deneyimimi, ölçülebilir ve uygulanabilir dijital çözümler geliştirmek için kullanıyorum.',
        cta: 'Projelerimi İncele',
        ctaSecondary: 'İletişime Geç'
      },
      services: {
        title: 'Hizmetlerim',
        subtitle: 'Marka ve işletmeler için dijital çözümler',
        digitalMarketing: {
          title: 'Dijital Pazarlama',
          desc: 'Veri odaklı pazarlama stratejileri ile markanızı büyütün'
        },
        socialMedia: {
          title: 'Sosyal Medya Yönetimi',
          desc: 'Etkili sosyal medya stratejileri ile hedef kitlenize ulaşın'
        },
        content: {
          title: 'İçerik Üretimi',
          desc: 'Yaratıcı ve viral içeriklerle dijital varlığınızı güçlendirin'
        },
        media: {
          title: 'Medya Prodüksiyonu',
          desc: 'Profesyonel video ve fotoğraf içerikleri'
        }
      }
    },
    // Common
    common: {
      loading: 'Yükleniyor...',
      error: 'Bir hata oluştu',
      close: 'Kapat',
      scrollDown: 'Aşağı kaydır'
    },
    // Contact
    contact: {
      heroTitle: 'Hadi ', heroTitleSpan: 'Başlayalım',
      heroSubtitle: 'Eğitimlere Başlayalım',
      formDescription: 'Aklınızda bir proje mi var? Fikirlerinizi dinlemek ve birlikte anlamlı bir şey yaratmak isterim.',
      googleFormTitle: 'Başvuru Formu',
      googleFormCta: 'Google Formu Aç',
      googleFormNote: 'Form yeni sekmede açılır. Dilerseniz digital@batuhanates.com adresine de yazabilirsiniz.',
      formSubmitted: 'Mesajınız alındı, en kısa sürede dönüş yapacağım.',
      formSubmittedDesc: 'En kısa sürede dönüş yapacağım.',
      formNote: 'Eğitimlerim ve danışmanlıklarım için lütfen ön başvuru formunu doldurunuz.',
      submitting: 'Gönderiliyor...',
      submit: 'Gönder',
      sending: 'Gönderiliyor...',
      emailSubject: 'Yeni Form Başvurusu',
      form: {
        name: 'İsim', namePlaceholder: 'Adınız Soyadınız',
        phone: 'Numara', email: 'Mail', emailPlaceholder: 'ornek@mail.com',
        subjectLabel: 'Konu', message: 'Mesaj', messagePlaceholder: 'Mesajınızı yazın...'
      },
      errors: {
        name: 'Lütfen adınızı girin',
        phone: 'Lütfen telefon numaranızı girin',
        email: 'Lütfen e-posta adresinizi girin',
        emailInvalid: 'Geçerli bir e-posta adresi girin',
        subject: 'Lütfen bir konu seçin',
        sendFailed: 'Mesaj gönderilemedi. Lütfen digital@batuhanates.com adresine doğrudan yazın.'
      },
      feature1: 'Yapay zeka ile profesyonel içerik üretimi',
      feature2: 'Mobil içerik üretimi',
      feature3: 'Nokta atışı Meta reklam stratejileri',
      feature4: 'CRM ve otomatik müşteri yönetimi',
      upcomingTraining: 'Gelecek Eğitimler',
      trainingTitle: 'Emlak Danışmanları için Dijital Dönüşüm Atölyesi',
      trainingDesc: 'Neler Kazanacaksınız?',
      limitedSlots: 'Kontenjan Kısıtlı: Sadece 10 kişi kabul edilecektir.',
      contactNote: 'Formu doldur ya da DM\'den mesaj gönder',
      location: 'Teus Group Ofisi, Muratpaşa/Antalya',
      contactInfo: 'İletişim Bilgileri',
      emailLabel: 'E-posta',
      locationLabel: 'Konum',
      locationValue: 'Antalya, Türkiye',
      socialMedia: 'Sosyal Medya',
      summary: 'Dijital pazarlama, pazarlama otomasyonu, yapay zekâ ve iletişim projeleri için benimle iletişime geçebilirsiniz. Projenizden kısaca bahsedin; size uygun sonraki adımı birlikte değerlendirelim.'
    },
    // Portfolio
    portfolio: {
      certificates: 'Sertifikalar ve Başarılar',
      certificatesDesc: 'Aldığım eğitimler ve sertifikalar',
      summary: 'PMA Partner, TEUS Group, Conti Group ve Dubai emlak projelerinde ölçülebilir sonuçlar ürettim: satış dönüşümü, SEO büyümesi ve reklam performansı.',
      // 1. PMA Partner
      pma: {
        title: 'PMA Partner — Uluslararası Pazarlama, Medya & Teknoloji',
        description: 'Turizm ve teknoloji projelerinde dijital pazarlama, SEO, içerik, performans takibi ve pazarlama otomasyonu çalışmalarında görev alıyorum. Uluslararası ekiplerle koordinasyon içinde dijital büyüme ve pazarlama süreçlerini destekliyorum.',
        tag: 'Turizm & Teknoloji',
        metric1: '4 Farklı Ülke',
        metric2: 'Uluslararası Koordinasyon',
        metric3: 'Dijital Büyüme'
      },
      // 2. Conti Group
      conti: {
        title: 'Conti Group — Satış, SEO & Performans Pazarlaması',
        description: 'Conti Group için SEO, Meta reklamları ve dijital içerik çalışmalarında görev aldım. Kampanyalarla satış hacmi, organik görünürlük ve içerik performansını geliştirmeye odaklandım.',
        tag: 'Satış & SEO',
        metric1: 'En Yüksek Satış Hacmi',
        metric2: 'SEO Hacmi Artışı',
        metric3: 'Meta Reklam Performansı'
      },
      // 3. Istanbul Airlines
      istanbulAirlines: {
        title: 'Istanbul Airlines — Pazarlama & Dijital Büyüme',
        description: 'Istanbul Airlines\'ta pazarlama operasyonları, dijital medya, kampanya yönetimi, içerik stratejisi, marka görünürlüğü, SEO ve performans pazarlaması alanlarında aktif rol aldım. Satış, rezervasyon, lead, web trafiği, sosyal medya erişimi ve kampanya dönüşümü KPI\'larını takip ettim.',
        tag: 'Havacılık & Pazarlama',
        metric1: 'Dijital Medya',
        metric2: 'Kampanya Yönetimi',
        metric3: 'Marka Görünürlüğü'
      },
      // 4. DNA Hotels Egypt
      dna: {
        title: 'DNA Hotels — Mısır (Teknoloji × Pazarlama × Medya)',
        description: 'DNA Hotels Mısır\'da Technology × Marketing × Media üçlüsüyle çalıştım. Yazılım süreçleri, dijital sistemler, dijital pazarlama, SEO, performans, içerik stratejisi, medya stratejisi ve dijital görünürlük alanlarında kapsamlı hizmet verdim.',
        tag: 'Teknoloji × Pazarlama × Medya',
        metric1: 'Yazılım Süreçleri',
        metric2: 'Dijital Pazarlama',
        metric3: 'Medya Stratejisi'
      },
      // 5. Dubai Real Estate
      dubai: {
        title: 'Dubai Emlak — $800K+ Dönüşüm',
        description: 'Dubai gayrimenkul projesinde, 14 günlük kampanya döneminde 800.000 ABD doları tutarında satış dönüşümü raporlandı.',
        tag: 'Gayrimenkul & ROI',
        metric1: '$800K+ Atfedilen Satış',
        metric2: '5.000 TL Reklam Harcaması',
        metric3: 'Yüksek ROAS'
      },
      // 6. Yunexia SaaS
      yunexia: {
        title: 'Yunexia — SaaS & AI Otomasyonu',
        description: 'Yunexia\'nın bulut tabanlı muhasebe SaaS ürününün pazarlaması, AI otomasyonları, lead generation ve müşteri edinme süreçlerinde rol aldım. SaaS go-to-market, dijital pazarlama, AI otomasyonu, sales funnel ve customer acquisition alanlarında çalıştım.',
        tag: 'SaaS & AI',
        metric1: 'SaaS Pazarlama Stratejisi',
        metric2: 'AI Otomasyonu',
        metric3: 'Lead & Conversion'
      },
      // 7. PPG All in One
      ppg: {
        title: 'PPG All in One — Turizm Teknolojisi',
        description: 'PMA Partner tarafından geliştirilen turizm panelinde yazılım testleri, IT bağlantıları, kullanıcı deneyimi, pazarlama otomasyonları ve satış stratejilerinde rol aldım. Yazılım test kontrolü, kullanıcı deneyimi optimizasyonu ve turizm sektörüne özel çözümlerin tanıtımı alanlarında çalıştım.',
        tag: 'Turizm & Yazılım',
        metric1: 'Yazılım Testleri',
        metric2: 'Pazarlama Otomasyonu',
        metric3: 'Satış Stratejisi'
      },
      // 8. Orange County Hotels
      orangeCounty: {
        title: 'Orange County Hotels — Veri Odaklı Pazarlama',
        description: 'Orange County Hotels\'ta foto galeri sayfasını en çok ziyaret edilen sayfa haline getirdim. Instagram\'da Türkiye otel kategorisinde 3., Facebook\'ta 6. sıraya ulaştım. SEO, içerik stratejisi ve data-driven pazarlama ile ölçülebilir sonuçlar elde ettim.',
        tag: 'Otel & Turizm',
        metric1: 'Instagram 3. Sıra',
        metric2: 'Facebook 6. Sıra',
        metric3: 'En Çok Ziyaret Edilen Sayfa',
        photoLink: 'Foto Galeri'
      },
      // 9. Teus Group
      teus: {
        title: 'Teus Group — Uluslararası PR & Medya',
        description: 'Teus Group\'un Antalya (Desire), Bali ve Maldivler projeleri için ulusal ve uluslararası basında stratejik medya görünürlüğü sağladım. PR stratejisi, medya ilişkileri, uluslararası medya, içerik ve marka görünürlüğü alanlarında çalıştım. Desire Antalya\'nın "Avrupa\'nın En İyi Otel İnşaat ve Tasarım Ödülü" kazanma sürecinde iletişim koordinasyonu yürüttüm.',
        tag: 'PR & Medya',
        metric1: 'Ulusal Basın PR',
        metric2: 'Uluslararası Medya',
        metric3: 'Avrupa Ödülü'
      },
      // 10. Mediawirt Germany
      mediawirt: {
        title: 'Mediawirt — Almanya / Dijital Dönüşüm',
        description: 'Almanya merkezli enerji şirketinin web, sosyal medya, B2B lead generation ve e-ticaret uyumlu dijital ekosisteminin yeniden yapılandırılmasında rol aldım. Dijital ekosistem, website, sosyal medya, B2B lead generation, içerik stratejisi ve dijital konumlandırma alanlarında çalıştım.',
        tag: 'Dijital Dönüşüm',
        metric1: 'Dijital Ekosistem',
        metric2: 'B2B Lead Generation',
        metric3: 'E-Ticaret'
      },
      // 11. EMO Optik
      emo: {
        title: 'EMO Optik — Türkiye Pazar Girişi',
        description: '7 uluslararası optik markasının (Trussardi, Ana Hickmann vb.) Türkiye dijital pazarına giriş ve konumlandırma süreçlerini yönettim. Pazar girişi, dijital konumlandırma, Meta ekosistem, e-ticaret, marka yerelleştirme alanlarında çalıştım.',
        tag: 'E-Ticaret & Moda',
        metric1: '7 Uluslararası Marka',
        metric2: 'Pazar Girişi',
        metric3: 'E-Ticaret Altyapısı'
      },
      // 12. Kyrgyzstan
      kyrgyz: {
        title: 'Türkiye – Kırgızistan — Diplomatik Dijital Dönüşüm',
        description: 'T.C. Bişkek Büyükelçiliği bünyesindeki TTEÖMER için ilk kurumsal dijital medya stratejisini tasarladım. Dijital strateji, kurumsal iletişim, medya stratejisi, multimedya ve prodüksiyon alanlarında çalıştım. Dijital görünürlük, içerik erişimi ve kurumsal iletişim çıktıları elde ettim.',
        tag: 'Diplomasi & Eğitim',
        metric1: 'Kurumsal Dijital Strateji',
        metric2: 'Multimedya Prodüksiyon',
        metric3: 'Uluslararası Kurum'
      },
      // 13. ASMAN Media Group
      asman: {
        title: 'ASMAN Media Group — Kurucu / Uluslararası Medya',
        description: 'Kurucu olarak ASMAN Medya Grubu\'nu hayata geçirdim. Orta Asya ve Türkiye arasında köprü kuran çok dilli ve çok uluslu bir medya platformu geliştirdim. 130 ülkede geçerli IFJ basın akreditasyonuyla uluslararası düzeyde teknoloji ve diplomasi haberciliği yürütmekteyim.',
        tag: 'Kurucu & Medya',
        metric1: '130 Ülke IFJ Akreditasyonu',
        metric2: 'ASMAN Medya Grubu',
        metric3: 'Diplomasi Haberciliği'
      },
      // 14. Belconti Resort Hotel
      belconti: {
        title: 'Belconti Resort Hotel — 90 Bin İzlenme Rekoru',
        description: 'Belconti Resort Hotel için ürettiğim mobil içerik 90.000 izlenmeye ulaşarak son 2 yılın en çok izlenen içeriği oldu. İçerik, otelin en yüksek takipçi kazanımını sağladı ve dijital görünürlüğünü zirveye taşıdı.',
        tag: 'Otel & Viral İçerik',
        metric1: '90.000+ İzlenme',
        metric2: 'Son 2 Yılın Rekoru',
        metric3: 'En Yüksek Takipçi Kazanımı',
        articleLink: 'LinkedIn Makalesi',
        videoLink: 'Instagram Videosu'
      },
      // 15. Belek Üniversitesi × Türk Hava Yolları
      belekUni: {
        title: 'Belek Üniversitesi × Türk Hava Yolları — Rekor Marka İşbirliği',
        description: 'Belek Üniversitesi için hazırladığım Türk Hava Yolları temalı içerik, üniversitenin açılışından bu yana en çok izlenen video oldu ve ilk büyük marka işbirliğini temsil etti. Başarı, Antalya Vali Yardımcısı tarafından bizzat tebrik ve teşekkürle taçlandırıldı.',
        tag: 'Üniversite & Havacılık',
        metric1: 'Tüm Zamanların Rekoru',
        metric2: 'THY Marka İşbirliği',
        metric3: 'Vali Yardımcısı Teşekkürü',
        videoLink: 'Instagram Videosu'
      }
    },
    portfolioPreview: {
      subtitle: 'Seçili Projeler',
      title: 'Öne Çıkan Çalışmalarım',
      viewAll: 'Tümünü Gör'
    },
    about: {
      heroTitle: 'Dijital Dünyayı Keşfet',
      heroSubtitle: 'Benimle',
      aboutMe: 'Batuhan Ateş Kimdir?',
      bio1: 'Kariyerime gazetecilik ve medya alanında başladım; ardından dijital pazarlama, pazarlama teknolojileri ve yapay zekâ otomasyonu alanlarına yöneldim. Bu geçmiş, markaların dijital iletişim ve büyüme süreçlerine hem içerik hem de veri tarafından bakmamı sağlıyor.',
      bio2: 'Turizm, teknoloji, medya ve gayrimenkul sektörlerinde Türkiye ve farklı uluslararası pazarlarda projelerde görev aldım. Uluslararası ekiplerle koordinasyon, performans pazarlaması, CRM ve otomasyon, SEO ve dijital iletişim alanlarında çalışmalar yürüttüm.',
      bio3: 'Pazarlama teknolojileri ve yapay zekâ araçlarını, tekrarlayan işleri azaltan ve ekiplerin daha verimli çalışmasını destekleyen iş akışları tasarlamak için kullanıyorum. Farklı disiplinleri bir araya getirerek markaların hedeflerine uygun, ölçülebilir çözümler geliştirmeye odaklanıyorum.',
      bio4: 'Türkçe ana dilim; Kırgızca C1, Kazakça B2 ve İngilizce B1 seviyesinde. Farklı kültür ve pazarlardaki deneyimimi, yerel dinamikleri anlayan ve uygulanabilir dijital stratejiler geliştirmek için kullanıyorum.',
      expertiseTitle: 'Uzmanlık Alanlarım',
      expertiseSubtitle: 'Neler Yapıyorum?',
      expertise1Title: 'Dijital Strateji',
      expertise1Desc: 'Markaların hedeflerine ve mevcut verilerine göre dijital pazarlama ve büyüme çalışmalarını planlıyorum.',
      expertise2Title: 'İçerik Üretimi',
      expertise2Desc: 'Markaların dijital kanalları için video, görsel ve metin içerikleri hazırlıyor; içerik süreçlerini pazarlama hedefleriyle uyumlu hâle getiriyorum.',
      expertise3Title: 'Uluslararası İletişim',
      expertise3Desc: 'Farklı pazar ve ekiplerle yürütülen dijital iletişim, medya ve marka görünürlüğü çalışmalarını destekliyorum.',
      expertise4Title: 'Mobil Prodüksiyon',
      expertise4Desc: 'Mobil cihazlar ve dijital platformlar için video ve fotoğraf içerikleri üretiyorum.',
      jobRefs: 'İş Referanslarım',
      successMetrics: 'Başarı Ölçütlerim',
      skills: 'Yeteneklerim',
      tools: 'Kullandığım Araçlar',
      languages: 'Diller',
      gallery: 'Galeri',
      photos: 'Fotoğraflarım',
      brandsTitle: 'Kurucu Olduğum Markalar',
      brandsSubtitle: 'Girişimlerim ve Projelerim',
      brandAsmanDesc: 'Orta Asya ve Türkiye arasında köprü kuran çok dilli medya ağı. IFJ akreditasyonu ile diplomasi haberciliği.',
      brandItronyDesc: 'Antalya merkezli dijital pazarlama ve sosyal medya ajansı.',
      brandYarinigezDesc: 'Antalya\'da kurulan seyahat acentası ve gezi platformu.',
      partnersTitle: 'Referanslar ve Ortaklar',
      partnersSubtitle: 'Çalıştığım Firmalar ve İş Ortaklarım',
      partnersDesc: 'Uluslararası turizm teknolojileri, otomasyon ve dijital dönüşüm alanlarında küresel çapta faaliyet gösteren firmalarla işbirliği içindeyim.',
      partnersNote: 'Tüm referanslar ve ortaklarım ile gizlilik sözleşmesi kapsamında çalışmaktayım.',
      partnerPmaDesc: 'Münih merkezli TravelTech şirketi. Yapay zeka tabanlı turizm çözümleri, yazılımlar ve dijital stratejiler.',
      partnerDnaDesc: 'Avrupa\'da faaliyet gösteren premium otel zinciri. Turizm sektöründe lider konumda.',
      partnerContiDesc: 'Avrupa genelinde butik otel ve rezidans işletmeleri. Konukseverlik sektöründe yenilikçi yaklaşımlar.',
      partnerTypeTech: 'TravelTech',
      partnerTypeHotel: 'Otel Grubu',
      summary: 'Gazetecilikten dijital pazarlamaya uzanan kariyerimde; turizm, teknoloji, medya ve gayrimenkul alanlarında çalıştım. Pazarlama teknolojileri, performans pazarlaması, SEO, dijital iletişim ve yapay zekâ destekli otomasyon üzerine projeler yürütüyorum. Farklı disiplinleri bir araya getirerek markaların dijital hedeflerine uygun çözümler geliştirmeye odaklanıyorum.',
      experienceTitle: 'Deneyim',
      experienceSubtitle: 'Profesyonel geçmişim',
      experience: [
        { period: '2026', role: 'Dijital Pazarlama ve Yapay Zekâ Uzmanı', org: 'PMA Partner', desc: 'Stockholm (uzaktan). MarTech/TravelTech, büyüme pazarlaması, pazarlamada yapay zekâ entegrasyonları (analitik, raporlama, içerik), PR ve marka iletişimi.' },
        { period: '2024–2026', role: 'Türkiye Bölge PR/Pazarlama Danışmanı', org: 'TEUS Group', desc: 'Kurumsal web siteleri, sosyal medya ve dijital pazarlama, CRM lead yönetimi, içerik ve metin yazarlığı, kurumsal iletişim.' },
        { period: '2023–2024', role: 'Kurumsal İletişim Müdür Yardımcısı', org: 'Antalya Belek Üniversitesi', desc: 'Web sitesi, sosyal medya, protokol, basın ve medya ilişkileri.' },
        { period: '2023', role: 'DACH Bölgesi Sosyal Medya ve Dijital Pazarlama Sorumlusu', org: 'Mediawirt Consulting (Almanya)', desc: '' },
        { period: '2022', role: 'Cluster Dijital Medya Sorumlusu', org: 'Orange County Hotels', desc: '' },
        { period: '2021', role: 'Cluster Sosyal Medya Asistanı', org: 'Sueno Hotels', desc: 'Video prodüksiyon: Premiere Pro, After Effects.' },
        { period: '2020–2021', role: 'Avrasya Bölge Muhabiri / Haber Editörü', org: 'Qırım Haber Ajansı (QHA)', desc: '' },
        { period: '2019–2020', role: 'Kurucu Ortak', org: 'Asman Digital Media Agency', desc: 'Orta Asya ve Türkiye\'de dijital pazarlama ve gazetecilik hizmetleri.' },
        { period: '2016–2019', role: 'Gazetecilik ve basın stajları', org: 'Manavgat Medya Grubu ve Manas Üniversitesi', desc: '' }
      ],
      certificatesTitle: 'Sertifikalar',
      certificatesSubtitle: 'Eğitimler ve sertifikalar',
      certificatesList: [
        { name: 'Generative AI Fundamentals', issuer: 'Databricks', year: '2026' },
        { name: 'Konaklamada Yapay Zekâ Uygulamaları / RecepAI', issuer: 'Hotel Linkage', year: '2026' },
        { name: 'ChatGPT 2026: Prompt Mühendisliği, İçerik ve Görsel Üretme', issuer: 'Udemy', year: '2026' },
        { name: 'Uluslararası Basın Akreditasyonu', issuer: 'CamerapixoPress', year: '2025' },
        { name: 'HTML CSS', issuer: 'BTK Akademi', year: '2025' },
        { name: 'SEO Eğitimi 2025: Sıfırdan Uzmanlığa', issuer: 'Udemy', year: '2025' }
      ],
      languagesTitle: 'Diller',
      languagesValue: 'Türkçe (Ana dil), Kırgızca (C1), Kazakça (B2), İngilizce (B1)',
      educationTitle: 'Eğitim',
      educationValue: 'Kırgızistan-Türkiye Manas Üniversitesi',
      faqTitle: 'SSS',
      faqSubtitle: 'Sıkça Sorulan Sorular',
      faq: [
        { q: 'Batuhan Ateş kimdir?', a: 'Antalya merkezli dijital pazarlama ve yapay zekâ pazarlama uzmanı, uluslararası medya danışmanı ve gazeteci. Türkiye, Almanya, İsveç, Kırgızistan ve BAE\'de medya, turizm ve teknoloji markalarıyla çalıştı.' },
        { q: 'Hangi hizmetleri veriyor?', a: 'Performans pazarlaması (Meta, Google, Yandex Ads), SEO, pazarlama otomasyonu ve CRM (HubSpot, Mautic, Zapier), yapay zekâ ile içerik üretimi, PR ve kurumsal iletişim, eğitim ve danışmanlık.' },
        { q: 'Eğitimlere nasıl başvurulur?', a: 'Eğitimler sayfasındaki Google Formu doldurarak ya da digital@batuhanates.com adresine e-posta göndererek.' },
        { q: 'Hangi dillerde çalışıyor?', a: 'Türkçe (ana dil), Kırgızca (C1), Kazakça (B2) ve İngilizce (B1).' }
      ]
    },
    education: {
      summary: 'Emlak danışmanları, otelciler ve markalar için uygulamalı dijital pazarlama ve yapay zekâ eğitimleri veriyorum. İçerik üretimi, Meta reklamları, CRM ve otomasyon konularında butik atölyeler düzenliyorum.',
      pastEventsTitle: 'Geçmiş Etkinlikler',
      pastEventsSubtitle: 'Gerçekleştirdiğim atölyeler',
      pastEvents: [
        {
          title: 'Emlak Danışmanları için Yüz Yüze Dijital Dönüşüm Atölyesi',
          location: 'Teus Group ofisi, Muratpaşa · Antalya',
          topics: [
            'Yapay zekâ ile profesyonel içerik üretimi',
            'Mobil içerik üretimi',
            'Meta reklam stratejileri',
            'CRM ve otomatik müşteri yönetimi'
          ],
          quota: 'Kontenjan: 8 kişilik butik atölye'
        }
      ]
    },
    press: {
      title: 'Medya & Basın',
      subtitle: 'Medyada Yer Alan Çalışmalarım ve Yazılarım',
      mediaContent: 'Medya İçeriklerim',
      mediaPlatforms: 'Basında ve Dijital Platformlarda',
      publications: 'Yayınlarım ve Makalelerim',
      publicationsDesc: 'Dijital pazarlama, medya ve uluslararası ilişkiler üzerine yazılar',
      newsArticles: 'Haber & Makale',
      platforms: 'Farklı Platform',
      reach: 'Erişim',
      open: 'Aç',
      summary: 'Uluslararası basın akreditasyonlu gazeteci olarak haber, röportaj ve analizlerim ulusal ve uluslararası medyada yayımlandı.'
    }
  },
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      portfolio: 'Portfolio',
      education: 'Education',
      mediaPress: 'Media & Press',
      contact: 'Contact',
      contactBtn: 'Contact'
    },
    footer: {
      ctaTitle: "Let's Work Together",
      ctaDesc: "Write to me about digital marketing training, brand positioning, or a partnership, and let's plan it together.",
      copyright: "Batuhan Ateş. All rights reserved.",
      subtitle: 'Digital Marketing & AI Expert | International Media Consultant | Journalist',
      quickLinks: 'Quick Links',
      contactTitle: 'Contact'
    },
    // AboutPreview Component
    aboutPreview: {
      title: 'Get to Know Me',
      subtitle: 'Digital has no limits,',
      subtitleHighlight: 'and neither does my field of work',
      description1: 'I combine my background in journalism and media with digital marketing, marketing technologies and AI automation.',
      description2: 'I have worked on projects in tourism, technology and media in Turkey and different international markets. I work on performance marketing, CRM and automation, SEO, digital communication and AI-supported workflows.',
      stats: {
        brands: 'Brands and institutions worked with',
        international: 'International collaborations',
        success: 'Working languages',
        engagement: 'Content impressions'
      },
      cta: 'About Page'
    },
    // Services Component
    services: {
      title: 'My Services',
      subtitle: 'Creative and',
      subtitleHighlight: 'Performance',
      description: 'My strong professional areas',
      items: {
        martech: {
          title: 'Marketing Technology (MarTech) & Automation',
          desc: 'With HubSpot, Mautic and automation tools, I help CRM, lead tracking and marketing processes work more efficiently.'
        },
        webdev: {
          title: 'Web Development & Technical SEO',
          desc: 'I work on improving websites\' search visibility and digital infrastructure through WordPress, web technologies and technical SEO.'
        },
        ai: {
          title: 'Generative AI',
          desc: 'I design workflows for content, analysis and marketing processes using the Claude API and generative AI tools.'
        },
        performance: {
          title: 'Performance Marketing',
          desc: 'I manage Meta, Google and Yandex campaigns based on goals, measurement and performance data, and run testing and optimization work.'
        },
        pr: {
          title: 'Digital Visibility & PR',
          desc: 'I bring together digital content, brand communication and media relations to support brands\' online visibility.'
        },
        training: {
          title: 'Training & Consulting',
          desc: 'I provide training and consulting to organizations and professionals in digital marketing, AI tools and marketing automation.'
        }
      }
    },
    home: {
      hero: {
        title: 'Transforming the Digital World',
        subtitle: 'Digital Marketing & AI Expert | International Media Consultant | Journalist',
        badge: 'Antalya · Stockholm · Remote',
        summary: 'I am a digital marketing and AI expert. I represent international press institutions in Turkey. I work on brands\' digital marketing, automation, SEO and performance processes in tourism, technology, real estate and media. I use my project experience in Turkey and different international markets to develop measurable and practical digital solutions.',
        cta: 'View Projects',
        ctaSecondary: 'Contact'
      },
      services: {
        title: 'My Services',
        subtitle: 'Digital solutions for brands and businesses',
        digitalMarketing: {
          title: 'Digital Marketing',
          desc: 'Grow your brand with data-driven marketing strategies'
        },
        socialMedia: {
          title: 'Social Media Management',
          desc: 'Reach your target audience with effective social media strategies'
        },
        content: {
          title: 'Content Production',
          desc: 'Strengthen your digital presence with creative and viral content'
        },
        media: {
          title: 'Media Production',
          desc: 'Professional video and photo content'
        }
      }
    },
    common: {
      loading: 'Loading...',
      error: 'An error occurred',
      close: 'Close',
      scrollDown: 'Scroll Down'
    },
    contact: {
      heroTitle: 'Let\'s ', heroTitleSpan: 'Get Started',
      heroSubtitle: "Let's Start With Training",
      formDescription: 'Do you have a project in mind? I would love to listen to your ideas and create something meaningful together.',
      googleFormTitle: 'Application Form',
      googleFormCta: 'Open Google Form',
      googleFormNote: 'The form opens in a new tab. You can also write to digital@batuhanates.com.',
      formSubmitted: 'Your message has been received. I will get back to you as soon as possible.',
      formSubmittedDesc: 'I will get back to you as soon as possible.',
      formNote: 'Please fill out the pre-application form for my trainings and consultations.',
      submitting: 'Sending...',
      submit: 'Send',
      sending: 'Sending...',
      emailSubject: 'New Form Application',
      form: {
        name: 'Name', namePlaceholder: 'Your Full Name',
        phone: 'Phone', email: 'Email', emailPlaceholder: 'example@mail.com',
        subjectLabel: 'Subject', message: 'Message', messagePlaceholder: 'Write your message...'
      },
      errors: {
        name: 'Please enter your name',
        phone: 'Please enter your phone number',
        email: 'Please enter your email address',
        emailInvalid: 'Please enter a valid email address',
        subject: 'Please select a subject',
        sendFailed: 'The message could not be sent. Please write directly to digital@batuhanates.com.'
      },
      feature1: 'Professional content production with AI',
      feature2: 'Mobile content production',
      feature3: 'Precision Meta advertising strategies',
      feature4: 'CRM and automatic customer management',
      upcomingTraining: 'Upcoming Training',
      trainingTitle: 'Digital Transformation Workshop for Real Estate Consultants',
      trainingDesc: 'What Will You Gain?',
      limitedSlots: 'Limited Slots: Only 10 people will be accepted.',
      contactNote: 'Fill out the form or send me a DM',
      location: 'Teus Group Office, Muratpaşa/Antalya',
      contactInfo: 'Contact Information',
      emailLabel: 'Email',
      locationLabel: 'Location',
      locationValue: 'Antalya, Turkey',
      socialMedia: 'Social Media',
      summary: 'You can contact me for digital marketing, marketing automation, AI and communication projects. Tell me briefly about your project, and we can evaluate the next step together.'
    },
    portfolio: {
      certificates: 'Certificates and Achievements',
      certificatesDesc: 'Trainings and certificates I have obtained',
      summary: 'I have produced measurable results for PMA Partner, TEUS Group, Conti Group, and Dubai real estate projects: sales conversion, SEO growth, and ad performance.',
      // 1. PMA Partner
      pma: {
        title: 'PMA Partner — International Marketing, Media & Technology',
        description: 'I work on digital marketing, SEO, content, performance tracking and marketing automation for tourism and technology projects. I support digital growth and marketing processes in coordination with international teams.',
        tag: 'Tourism & Technology',
        metric1: '4 Different Countries',
        metric2: 'International Coordination',
        metric3: 'Digital Growth'
      },
      // 2. Conti Group
      conti: {
        title: 'Conti Group — Sales, SEO & Performance Marketing',
        description: 'I worked on SEO, Meta ads and digital content for Conti Group. I focused on improving sales volume, organic visibility and content performance through campaigns.',
        tag: 'Sales & SEO',
        metric1: 'Highest Sales Volume',
        metric2: 'SEO Volume Increase',
        metric3: 'Meta Ad Performance'
      },
      // 3. Istanbul Airlines
      istanbulAirlines: {
        title: 'Istanbul Airlines — Marketing & Digital Growth',
        description: 'At Istanbul Airlines, I took an active role in marketing operations, digital media, campaign management, content strategy, brand visibility, SEO, and performance marketing. I tracked KPIs such as sales, reservations, leads, web traffic, social media reach, and campaign conversions.',
        tag: 'Aviation & Marketing',
        metric1: 'Digital Media',
        metric2: 'Campaign Management',
        metric3: 'Brand Visibility'
      },
      // 4. DNA Hotels Egypt
      dna: {
        title: 'DNA Hotels — Egypt (Technology × Marketing × Media)',
        description: 'At DNA Hotels Egypt, I worked with the Technology × Marketing × Media trio. I provided comprehensive services in software processes, digital systems, digital marketing, SEO, performance, content strategy, media strategy, and digital visibility.',
        tag: 'Technology × Marketing × Media',
        metric1: 'Software Processes',
        metric2: 'Digital Marketing',
        metric3: 'Media Strategy'
      },
      // 5. Dubai Real Estate
      dubai: {
        title: 'Dubai Real Estate — $800K+ Conversion',
        description: 'For the Dubai real estate project, sales conversion of USD 800,000 was reported during the 14-day campaign period.',
        tag: 'Real Estate & ROI',
        metric1: '$800K+ Attributed Sales',
        metric2: '5,000 TL Ad Spend',
        metric3: 'High ROAS'
      },
      // 6. Yunexia SaaS
      yunexia: {
        title: 'Yunexia — SaaS & AI Automation',
        description: 'I took a role in marketing Yunexia\'s cloud-based accounting SaaS product, AI automations, lead generation, and customer acquisition processes. I worked in areas such as SaaS go-to-market, digital marketing, AI automation, sales funnel, and customer acquisition.',
        tag: 'SaaS & AI',
        metric1: 'SaaS Marketing Strategy',
        metric2: 'AI Automation',
        metric3: 'Lead & Conversion'
      },
      // 7. PPG All in One
      ppg: {
        title: 'PPG All in One — Tourism Technology',
        description: 'At the tourism panel developed by PMA Partner, I played a role in software testing, IT connections, user experience, marketing automations, and sales strategies. I worked in software testing control, user experience optimization, and promotion of tourism-specific solutions.',
        tag: 'Tourism & Software',
        metric1: 'Software Testing',
        metric2: 'Marketing Automation',
        metric3: 'Sales Strategy'
      },
      // 8. Orange County Hotels
      orangeCounty: {
        title: 'Orange County Hotels — Data-Driven Marketing',
        description: 'At Orange County Hotels, I turned the photo gallery page into the most visited page. I reached 3rd place on Instagram and 6th place on Facebook in Turkey\'s hotel category. I achieved measurable results with SEO, content strategy, and data-driven marketing.',
        tag: 'Hotel & Tourism',
        metric1: 'Instagram 3rd Place',
        metric2: 'Facebook 6th Place',
        metric3: 'Most Visited Page',
        photoLink: 'Photo Gallery'
      },
      // 9. Teus Group
      teus: {
        title: 'Teus Group — International PR & Media',
        description: 'I provided strategic media visibility in national and international press for Teus Group\'s Antalya (Desire), Bali, and Maldives projects. I worked in PR strategy, media relations, international media, content, and brand visibility. I coordinated communication during Desire Antalya\'s process of winning the "Europe\'s Best Hotel Construction and Design Award".',
        tag: 'PR & Media',
        metric1: 'National Press PR',
        metric2: 'International Media',
        metric3: 'Europe Award'
      },
      // 10. Mediawirt Germany
      mediawirt: {
        title: 'Mediawirt — Germany / Digital Transformation',
        description: 'I played a role in restructuring the web, social media, B2B lead generation, and e-commerce-compatible digital ecosystem of a Germany-based energy company. I worked in digital ecosystem, website, social media, B2B lead generation, content strategy, and digital positioning.',
        tag: 'Digital Transformation',
        metric1: 'Digital Ecosystem',
        metric2: 'B2B Lead Generation',
        metric3: 'E-Commerce'
      },
      // 11. EMO Optik
      emo: {
        title: 'EMO Optic — Turkey Market Entry',
        description: 'I managed international market entry and positioning processes for 7 international optical brands (Trussardi, Ana Hickmann, etc.). I worked in market entry, digital positioning, Meta ecosystem, e-commerce, and brand localization.',
        tag: 'E-Commerce & Fashion',
        metric1: '7 International Brands',
        metric2: 'Market Entry',
        metric3: 'E-Commerce Infrastructure'
      },
      // 12. Kyrgyzstan
      kyrgyz: {
        title: 'Turkey – Kyrgyzstan — Diplomatic Digital Transformation',
        description: 'I designed the first institutional digital media strategy for TTEÖMER under the T.C. Embassy in Bishkek. I worked in digital strategy, institutional communication, media strategy, multimedia, and production. I achieved digital visibility, content reach, and institutional communication outputs.',
        tag: 'Diplomacy & Education',
        metric1: 'Institutional Digital Strategy',
        metric2: 'Multimedia Production',
        metric3: 'International Institution'
      },
      // 13. ASMAN Media Group
      asman: {
        title: 'ASMAN Media Group — Founder / International Media',
        description: 'As founder, I launched ASMAN Media Group. I developed a multilingual and multinational media platform bridging Central Asia and Turkey. With IFJ press accreditation valid in 130 countries, I conduct international technology and diplomacy journalism.',
        tag: 'Founder & Media',
        metric1: '130 Countries IFJ Accreditation',
        metric2: 'ASMAN Media Group',
        metric3: 'Diplomacy Journalism'
      },
      // 14. Belconti Resort Hotel
      belconti: {
        title: 'Belconti Resort Hotel — 90K Views Record',
        description: 'The mobile content I produced for Belconti Resort Hotel reached 90,000 views, becoming the most-viewed content of the last 2 years. It delivered the hotel\'s highest follower gain and took its digital visibility to the top.',
        tag: 'Hotel & Viral Content',
        metric1: '90,000+ Views',
        metric2: 'Last 2 Years Record',
        metric3: 'Highest Follower Gain',
        articleLink: 'LinkedIn Article',
        videoLink: 'Instagram Video'
      },
      // 15. Belek University × Turkish Airlines
      belekUni: {
        title: 'Belek University × Turkish Airlines — Record Brand Collaboration',
        description: 'The Turkish Airlines-themed content I created for Belek University became the most-viewed video since the university\'s opening and represented its first major brand collaboration. The achievement was crowned with personal congratulations and thanks from the Antalya Deputy Governor.',
        tag: 'University & Aviation',
        metric1: 'All-Time Record',
        metric2: 'Turkish Airlines Collaboration',
        metric3: 'Deputy Governor\'s Thanks',
        videoLink: 'Instagram Video'
      }
    },
    portfolioPreview: {
      subtitle: 'Selected Projects',
      title: 'My Featured Work',
      viewAll: 'View All'
    },
    about: {
      heroTitle: 'Explore the Digital World',
      heroSubtitle: 'With Me',
      aboutMe: 'Who is Batuhan Ateş?',
      bio1: 'I started my career in journalism and media, then moved into digital marketing, marketing technologies and AI automation. This background allows me to look at brands\' digital communication and growth processes from both a content and a data perspective.',
      bio2: 'I have worked on projects in tourism, technology, media and real estate in Turkey and different international markets. I have worked on international team coordination, performance marketing, CRM and automation, SEO and digital communication.',
      bio3: 'I use marketing technologies and AI tools to design workflows that reduce repetitive work and help teams work more efficiently. I focus on bringing different disciplines together to develop measurable solutions that fit brands\' goals.',
      bio4: 'Turkish is my native language; I have C1 Kyrgyz, B2 Kazakh and B1 English. I use my experience across different cultures and markets to develop practical digital strategies that understand local dynamics.',
      expertiseTitle: 'My Expertise',
      expertiseSubtitle: 'What Do I Do?',
      expertise1Title: 'Digital Strategy',
      expertise1Desc: 'I plan digital marketing and growth work based on brands\' goals and existing data.',
      expertise2Title: 'Content Production',
      expertise2Desc: 'I produce video, visual and text content for brands\' digital channels and align content processes with marketing goals.',
      expertise3Title: 'International Communication',
      expertise3Desc: 'I support digital communication, media and brand visibility work carried out with different markets and teams.',
      expertise4Title: 'Mobile Production',
      expertise4Desc: 'I produce video and photo content for mobile devices and digital platforms.',
      jobRefs: 'Job References',
      successMetrics: 'Success Metrics',
      skills: 'My Skills',
      tools: 'Tools I Use',
      languages: 'Languages',
      gallery: 'Gallery',
      photos: 'My Photos',
      brandsTitle: 'Brands I Founded',
      brandsSubtitle: 'My Ventures and Projects',
      brandAsmanDesc: 'Multilingual media network bridging Central Asia and Turkey. Diplomacy journalism with IFJ accreditation.',
      brandItronyDesc: 'Antalya-based digital marketing and social media agency.',
      brandYarinigezDesc: 'Travel agency and travel platform established in Antalya.',
      partnersTitle: 'References & Partners',
      partnersSubtitle: 'Companies I Work With & Business Partners',
      partnersDesc: 'I collaborate with global firms in international tourism technology, automation and digital transformation.',
      partnersNote: 'All references and partners are covered under confidentiality agreements.',
      partnerPmaDesc: 'Munich-based TravelTech company. AI-powered tourism solutions, software and digital strategies.',
      partnerDnaDesc: 'Premium hotel chain operating in Europe. Leader in the tourism sector.',
      partnerContiDesc: 'Boutique hotels and residences across Europe. Innovative approaches in hospitality industry.',
      partnerTypeTech: 'TravelTech',
      partnerTypeHotel: 'Hotel Group',
      summary: 'Across my career, from journalism to digital marketing, I have worked in tourism, technology, media and real estate. I run projects on marketing technologies, performance marketing, SEO, digital communication and AI-supported automation. I focus on bringing different disciplines together to develop solutions that fit brands\' digital goals.',
      experienceTitle: 'Experience',
      experienceSubtitle: 'My professional background',
      experience: [
        { period: '2026', role: 'Digital Marketing and AI Expert', org: 'PMA Partner', desc: 'Stockholm (remote). MarTech/TravelTech, growth marketing, AI integrations in marketing (analytics, reporting, content), PR and brand communication.' },
        { period: '2024–2026', role: 'Türkiye Regional PR/Marketing Consultant', org: 'TEUS Group', desc: 'Corporate websites, social media and digital marketing, CRM lead management, content and copywriting, corporate communication.' },
        { period: '2023–2024', role: 'Assistant Corporate Communication Manager', org: 'Antalya Belek University', desc: 'Website, social media, protocol, press and media relations.' },
        { period: '2023', role: 'DACH Region Social Media and Digital Marketing Lead', org: 'Mediawirt Consulting (Germany)', desc: '' },
        { period: '2022', role: 'Cluster Digital Media Lead', org: 'Orange County Hotels', desc: '' },
        { period: '2021', role: 'Cluster Social Media Assistant', org: 'Sueno Hotels', desc: 'Video production: Premiere Pro, After Effects.' },
        { period: '2020–2021', role: 'Eurasia Regional Reporter / News Editor', org: 'Qırım News Agency (QHA)', desc: '' },
        { period: '2019–2020', role: 'Co-Founder', org: 'Asman Digital Media Agency', desc: 'Digital marketing and journalism services across Central Asia and Türkiye.' },
        { period: '2016–2019', role: 'Journalism and press internships', org: 'Manavgat Media Group and Manas University', desc: '' }
      ],
      certificatesTitle: 'Certificates',
      certificatesSubtitle: 'Trainings and certificates',
      certificatesList: [
        { name: 'Generative AI Fundamentals', issuer: 'Databricks', year: '2026' },
        { name: 'AI Applications in Hospitality / RecepAI', issuer: 'Hotel Linkage', year: '2026' },
        { name: 'ChatGPT 2026: Prompt Engineering, Content and Image Generation', issuer: 'Udemy', year: '2026' },
        { name: 'International Press Accreditation', issuer: 'CamerapixoPress', year: '2025' },
        { name: 'HTML CSS', issuer: 'BTK Akademi', year: '2025' },
        { name: 'SEO Training 2025: From Beginner to Expert', issuer: 'Udemy', year: '2025' }
      ],
      languagesTitle: 'Languages',
      languagesValue: 'Turkish (Native), Kyrgyz (C1), Kazakh (B2), English (B1)',
      educationTitle: 'Education',
      educationValue: 'Kyrgyzstan-Türkiye Manas University',
      faqTitle: 'FAQ',
      faqSubtitle: 'Frequently Asked Questions',
      faq: [
        { q: 'Who is Batuhan Ateş?', a: 'A digital marketing and AI marketing expert, international media consultant, and journalist based in Antalya. He has worked with media, tourism, and technology brands in Türkiye, Germany, Sweden, Kyrgyzstan, and the UAE.' },
        { q: 'What services does he provide?', a: 'Performance marketing (Meta, Google, Yandex Ads), SEO, marketing automation and CRM (HubSpot, Mautic, Zapier), AI content production, PR and corporate communication, training and consulting.' },
        { q: 'How can I apply for the trainings?', a: 'By filling in the Google Form on the Trainings page or by sending an email to digital@batuhanates.com.' },
        { q: 'Which languages does he work in?', a: 'Turkish (native), Kyrgyz (C1), Kazakh (B2) and English (B1).' }
      ]
    },
    education: {
      summary: 'I deliver hands-on digital marketing and AI training for real estate agents, hoteliers, and brands. I run boutique workshops on content production, Meta ads, CRM, and automation.',
      pastEventsTitle: 'Past Events',
      pastEventsSubtitle: 'Workshops I have delivered',
      pastEvents: [
        {
          title: 'In-Person Digital Transformation Workshop for Real Estate Agents',
          location: 'Teus Group office, Muratpaşa · Antalya',
          topics: [
            'Professional content production with AI',
            'Mobile content production',
            'Meta ad strategies',
            'CRM and automated customer management'
          ],
          quota: 'Capacity: boutique workshop for 8 people'
        }
      ]
    },
    press: {
      title: 'Media & Press',
      subtitle: 'My Media Appearances and Writings',
      mediaContent: 'My Media Content',
      mediaPlatforms: 'In Media and Digital Platforms',
      publications: 'My Publications',
      publicationsDesc: 'Articles on digital marketing, media and international relations',
      newsArticles: 'News & Articles',
      platforms: 'Different Platforms',
      reach: 'Reach',
      open: 'Open',
      summary: 'As an internationally press-accredited journalist, my news, interviews, and analyses have been published in national and international media.'
    }
  },
  de: {
    nav: {
      home: 'Startseite',
      about: 'Über mich',
      portfolio: 'Portfolio',
      education: 'Bildung',
      mediaPress: 'Medien & Presse',
      contact: 'Kontakt',
      contactBtn: 'Kontakt'
    },
    footer: {
      ctaTitle: 'Lassen Sie uns zusammenarbeiten',
      ctaDesc: 'Schreiben Sie mir zu Digitalmarketing-Schulungen, Markenpositionierung oder einer Partnerschaft, und wir planen es gemeinsam.',
      copyright: 'Batuhan Ateş. Alle Rechte vorbehalten.',
      subtitle: 'Digitalmarketing- & KI-Experte | Internationaler Medienberater | Journalist',
      quickLinks: 'Schnelle Links',
      contactTitle: 'Kontakt'
    },
    // AboutPreview Component
    aboutPreview: {
      title: 'Lernen Sie mich kennen',
      subtitle: 'Das Digitale kennt keine Grenzen,',
      subtitleHighlight: 'mein Arbeitsfeld ebenso wenig',
      description1: 'Ich verbinde meinen Hintergrund in Journalismus und Medien mit Digitalmarketing, Marketing-Technologien und KI-Automatisierung.',
      description2: 'Ich habe an Projekten in den Bereichen Tourismus, Technologie und Medien in der Türkei und in verschiedenen internationalen Märkten gearbeitet. Ich arbeite an Performance-Marketing, CRM und Automatisierung, SEO, digitaler Kommunikation und KI-gestützten Workflows.',
      stats: {
        brands: 'Marken und Institutionen',
        international: 'Internationale Kooperationen',
        success: 'Arbeitssprachen',
        engagement: 'Content-Impressionen'
      },
      cta: 'Über-mich-Seite'
    },
    // Services Component
    services: {
      title: 'Meine Dienste',
      subtitle: 'Kreativ und',
      subtitleHighlight: 'Performance',
      description: 'Meine starken beruflichen Bereiche',
      items: {
        martech: {
          title: 'Marketing-Technologie (MarTech) & Automation',
          desc: 'Mit HubSpot, Mautic und Automatisierungstools helfe ich dabei, CRM-, Lead-Tracking- und Marketingprozesse effizienter zu gestalten.'
        },
        webdev: {
          title: 'Webentwicklung & Technisches SEO',
          desc: 'Ich arbeite mit WordPress, Webtechnologien und technischem SEO daran, die Suchsichtbarkeit und die digitale Infrastruktur von Websites zu verbessern.'
        },
        ai: {
          title: 'Generative KI',
          desc: 'Mit der Claude API und generativen KI-Tools gestalte ich Workflows für Content-, Analyse- und Marketingprozesse.'
        },
        performance: {
          title: 'Performance-Marketing',
          desc: 'Ich manage Meta-, Google- und Yandex-Kampagnen anhand von Zielen, Messung und Performance-Daten und führe Tests und Optimierungen durch.'
        },
        pr: {
          title: 'Digitale Sichtbarkeit & PR',
          desc: 'Ich verbinde digitale Inhalte, Markenkommunikation und Medienbeziehungen, um die Online-Sichtbarkeit von Marken zu unterstützen.'
        },
        training: {
          title: 'Schulung & Beratung',
          desc: 'Ich biete Schulungen und Beratung für Organisationen und Fachleute in Digitalmarketing, KI-Tools und Marketing-Automatisierung an.'
        }
      }
    },
    home: {
      hero: {
        title: 'Die digitale Welt transformieren',
        subtitle: 'Digitalmarketing- & KI-Experte | Internationaler Medienberater | Journalist',
        badge: 'Antalya · Stockholm · Remote',
        summary: 'Ich bin Experte für Digitalmarketing und KI. Ich vertrete internationale Presseinstitutionen in der Türkei. Ich arbeite an digitalen Marketing-, Automatisierungs-, SEO- und Performance-Prozessen von Marken in den Bereichen Tourismus, Technologie, Immobilien und Medien. Meine Projekterfahrung in der Türkei und in verschiedenen internationalen Märkten nutze ich, um messbare und praktikable digitale Lösungen zu entwickeln.',
        cta: 'Projekte ansehen',
        ctaSecondary: 'Kontakt'
      },
      services: {
        title: 'Meine Dienste',
        subtitle: 'Digitale Lösungen für Marken und Unternehmen',
        digitalMarketing: {
          title: 'Digitales Marketing',
          desc: 'Wachsen Sie mit datengesteuerten Marketingstrategien'
        },
        socialMedia: {
          title: 'Social Media Management',
          desc: 'Erreichen Sie Ihre Zielgruppe mit effektiven Social-Media-Strategien'
        },
        content: {
          title: 'Inhaltsproduktion',
          desc: 'Stärken Sie Ihre digitale Präsenz mit kreativen Inhalten'
        },
        media: {
          title: 'Medienproduktion',
          desc: 'Professionelle Video- und Fotoinhalte'
        }
      }
    },
    common: {
      loading: 'Laden...',
      error: 'Ein Fehler ist aufgetreten',
      close: 'Schließen',
      scrollDown: 'Nach unten scrollen'
    },
    contact: {
      heroTitle: 'Legen wir ', heroTitleSpan: 'los',
      heroSubtitle: 'Lassen Sie uns mit der Schulung beginnen',
      formDescription: 'Haben Sie ein Projekt im Sinn? Ich würde gerne Ihre Ideen hören und gemeinsam etwas Bedeutungsvolles schaffen.',
      googleFormTitle: 'Bewerbungsformular',
      googleFormCta: 'Google Formular öffnen',
      googleFormNote: 'Das Formular öffnet sich in einem neuen Tab. Sie können auch an digital@batuhanates.com schreiben.',
      formSubmitted: 'Ihre Nachricht ist eingegangen. Ich melde mich so schnell wie möglich bei Ihnen.',
      formSubmittedDesc: 'Ich werde mich so schnell wie möglich bei Ihnen melden.',
      formNote: 'Bitte füllen Sie das Vorantragsformular für meine Schulungen und Beratungen aus.',
      submitting: 'Senden...',
      submit: 'Senden',
      sending: 'Senden...',
      emailSubject: 'Neue Formularbewerbung',
      form: {
        name: 'Name', namePlaceholder: 'Ihr vollständiger Name',
        phone: 'Telefon', email: 'E-Mail', emailPlaceholder: 'beispiel@mail.com',
        subjectLabel: 'Betreff', message: 'Nachricht', messagePlaceholder: 'Schreiben Sie Ihre Nachricht...'
      },
      errors: {
        name: 'Bitte geben Sie Ihren Namen ein',
        phone: 'Bitte geben Sie Ihre Telefonnummer ein',
        email: 'Bitte geben Sie Ihre E-Mail-Adresse ein',
        emailInvalid: 'Bitte geben Sie eine gültige E-Mail-Adresse ein',
        subject: 'Bitte wählen Sie einen Betreff',
        sendFailed: 'Die Nachricht konnte nicht gesendet werden. Bitte schreiben Sie direkt an digital@batuhanates.com.'
      },
      feature1: 'Professionelle Inhaltsproduktion mit KI',
      feature2: 'Mobile Inhaltsproduktion',
      feature3: 'Präzise Meta-Werbestrategien',
      feature4: 'CRM und automatische Kundenverwaltung',
      upcomingTraining: 'Kommende Schulung',
      trainingTitle: 'Digitaler Transformations-Workshop für Immobilienberater',
      trainingDesc: 'Was werden Sie gewinnen?',
      limitedSlots: 'Begrenzte Plätze: Es werden nur 10 Personen akzeptiert.',
      contactNote: 'Formular ausfüllen oder DM senden',
      location: 'Teus Group Büro, Muratpaşa/Antalya',
      contactInfo: 'Kontaktinformationen',
      emailLabel: 'E-Mail',
      locationLabel: 'Standort',
      locationValue: 'Antalya, Türkei',
      socialMedia: 'Soziale Medien',
      summary: 'Sie können mich für Projekte in den Bereichen Digitalmarketing, Marketing-Automatisierung, KI und Kommunikation kontaktieren. Erzählen Sie mir kurz von Ihrem Projekt; gemeinsam können wir den nächsten passenden Schritt bewerten.'
    },
    portfolio: {
      certificates: 'Zertifikate und Erfolge',
      certificatesDesc: 'Schulungen und Zertifikate, die ich erworben habe',
      summary: 'Für PMA Partner, TEUS Group, Conti Group und Dubai-Immobilienprojekte habe ich messbare Ergebnisse erzielt: Verkaufskonversion, SEO-Wachstum und Anzeigenleistung.',
      // 1. PMA Partner
      pma: {
        title: 'PMA Partner — Internationales Marketing, Medien & Technologie',
        description: 'Ich arbeite an Digitalmarketing, SEO, Content, Performance-Tracking und Marketing-Automatisierung für Tourismus- und Technologieprojekte. In Abstimmung mit internationalen Teams unterstütze ich digitale Wachstums- und Marketingprozesse.',
        tag: 'Tourismus & Technologie',
        metric1: '4 Verschiedene Länder',
        metric2: 'Internationale Koordination',
        metric3: 'Digitales Wachstum'
      },
      // 2. Conti Group
      conti: {
        title: 'Conti Group — Vertrieb, SEO & Performance-Marketing',
        description: 'Für Conti Group war ich in den Bereichen SEO, Meta-Anzeigen und digitale Inhalte tätig. Mit Kampagnen konzentrierte ich mich auf die Verbesserung von Verkaufsvolumen, organischer Sichtbarkeit und Content-Performance.',
        tag: 'Vertrieb & SEO',
        metric1: 'Höchstes Verkaufsvolumen',
        metric2: 'SEO-Volumensteigerung',
        metric3: 'Meta-Anzeigenleistung'
      },
      // 3. Istanbul Airlines
      istanbulAirlines: {
        title: 'Istanbul Airlines — Marketing & Digitales Wachstum',
        description: 'Bei Istanbul Airlines war ich aktiv an Marketing-Operationen, digitalen Medien, Kampagnenmanagement, Content-Strategie, Markensichtbarkeit, SEO und Performance-Marketing beteiligt. Ich verfolgte KPIs wie Verkäufe, Reservierungen, Leads, Web-Traffic, Social-Media-Reichweite und Kampagnenkonversionen.',
        tag: 'Luftfahrt & Marketing',
        metric1: 'Digitale Medien',
        metric2: 'Kampagnenmanagement',
        metric3: 'Markensichtbarkeit'
      },
      // 4. DNA Hotels Egypt
      dna: {
        title: 'DNA Hotels — Ägypten (Technologie × Marketing × Medien)',
        description: 'Bei DNA Hotels Ägypten arbeitete ich mit dem Technologie × Marketing × Medien-Trio. Ich bot umfassende Dienstleistungen in Softwareprozessen, digitalen Systemen, digitalem Marketing, SEO, Performance, Content-Strategie, Medienstrategie und digitaler Sichtbarkeit an.',
        tag: 'Technologie × Marketing × Medien',
        metric1: 'Softwareprozesse',
        metric2: 'Digitales Marketing',
        metric3: 'Medienstrategie'
      },
      // 5. Dubai Real Estate
      dubai: {
        title: 'Dubai Immobilien — $800K+ Konversion',
        description: 'Für das Dubai-Immobilienprojekt wurde während der 14-tägigen Kampagnenphase eine Verkaufskonversion von 800.000 USD gemeldet.',
        tag: 'Immobilien & ROI',
        metric1: '$800K+ Zugeschriebener Umsatz',
        metric2: '5.000 TL Werbeausgaben',
        metric3: 'Hohe ROAS'
      },
      // 6. Yunexia SaaS
      yunexia: {
        title: 'Yunexia — SaaS & KI-Automatisierung',
        description: 'Ich war am Marketing von Yunexias Cloud-basiertem Buchhaltungs-SaaS-Produkt, KI-Automatisierungen, Lead-Generierung und Kundenakquisitionsprozessen beteiligt. Ich arbeitete in Bereichen wie SaaS Go-to-Market, digitalem Marketing, KI-Automatisierung, Sales-Funnel und Kundenakquisition.',
        tag: 'SaaS & KI',
        metric1: 'SaaS-Marketing-Strategie',
        metric2: 'KI-Automatisierung',
        metric3: 'Lead & Konversion'
      },
      // 7. PPG All in One
      ppg: {
        title: 'PPG All in One — Tourismustechnologie',
        description: 'Im von PMA Partner entwickelten Tourismus-Panel war ich an Softwaretests, IT-Verbindungen, Benutzererfahrung, Marketing-Automatisierungen und Vertriebsstrategien beteiligt. Ich arbeitete in Softwaretest-Kontrolle, Benutzererfahrungs-Optimierung und Promotion von tourismusspezifischen Lösungen.',
        tag: 'Tourismus & Software',
        metric1: 'Softwaretests',
        metric2: 'Marketing-Automatisierung',
        metric3: 'Vertriebsstrategie'
      },
      // 8. Orange County Hotels
      orangeCounty: {
        title: 'Orange County Hotels — Datengesteuertes Marketing',
        description: 'Bei Orange County Hotels habe ich die Fotogalerie-Seite zur meistbesuchten Seite gemacht. Ich erreichte den 3. Platz auf Instagram und den 6. Platz auf Facebook in der türkischen Hotelkategorie. Ich erzielte messbare Ergebnisse mit SEO, Content-Strategie und datengesteuertem Marketing.',
        tag: 'Hotel & Tourismus',
        metric1: 'Instagram 3. Platz',
        metric2: 'Facebook 6. Platz',
        metric3: 'Meistbesuchte Seite',
        photoLink: 'Fotogalerie'
      },
      // 9. Teus Group
      teus: {
        title: 'Teus Group — Internationales PR & Medien',
        description: 'Ich bot strategische Medienpräsenz in nationaler und internationaler Presse für Teus Groups Projekte in Antalya (Desire), Bali und Malediven. Ich arbeitete in PR-Strategie, Medienbeziehungen, internationalen Medien, Content und Markensichtbarkeit. Ich koordinierte die Kommunikation während Desire Antalyas Prozess zur Erlangung des "Europas besten Hotelbau- und Designpreises".',
        tag: 'PR & Medien',
        metric1: 'Nationale Pressearbeit',
        metric2: 'Internationale Medien',
        metric3: 'Europa Preis'
      },
      // 10. Mediawirt Germany
      mediawirt: {
        title: 'Mediawirt — Deutschland / Digitale Transformation',
        description: 'Ich war an der Neustrukturierung des Web-, Social-Media-, B2B-Lead-Generierungs- und E-Commerce-kompatiblen digitalen Ökosystems eines deutschen Energieunternehmens beteiligt. Ich arbeitete in digitalem Ökosystem, Website, Social Media, B2B-Lead-Generierung, Content-Strategie und digitaler Positionierung.',
        tag: 'Digitale Transformation',
        metric1: 'Digitales Ökosystem',
        metric2: 'B2B Lead Generation',
        metric3: 'E-Commerce'
      },
      // 11. EMO Optik
      emo: {
        title: 'EMO Optik — Türkei Markteintritt',
        description: 'Ich leitete internationale Markteintritts- und Positionierungsprozesse für 7 internationale Optikmarken (Trussardi, Ana Hickmann usw.). Ich arbeitete in Markteintritt, digitaler Positionierung, Meta-Ökosystem, E-Commerce und Markenlokalisierung.',
        tag: 'E-Commerce & Mode',
        metric1: '7 Internationale Marken',
        metric2: 'Markteintritt',
        metric3: 'E-Commerce Infrastruktur'
      },
      // 12. Kyrgyzstan
      kyrgyz: {
        title: 'Türkei – Kirgisistan — Diplomatische Digitale Transformation',
        description: 'Ich entwickelte die erste institutionelle digitale Medienstrategie für TTEÖMER unter der Botschaft der Republik Türkei in Bischkek. Ich arbeitete in digitaler Strategie, institutioneller Kommunikation, Medienstrategie, Multimedia und Produktion. Ich erzielte digitale Sichtbarkeit, Content-Reichweite und institutionelle Kommunikationsergebnisse.',
        tag: 'Diplomatie & Bildung',
        metric1: 'Institutionelle Digitale Strategie',
        metric2: 'Multimedia-Produktion',
        metric3: 'Internationale Institution'
      },
      // 13. ASMAN Media Group
      asman: {
        title: 'ASMAN Mediengruppe — Gründer / Internationale Medien',
        description: 'Als Gründer habe ich die ASMAN Mediengruppe gegründet. Ich entwickelte eine mehrsprachige und multinationale Medienplattform, die Zentralasien und Türkei verbindet. Mit IFJ-Pressakkreditierung, die in 130 Ländern gültig ist, betreibe ich internationalen Technologie- und Diplomatie-Journalismus.',
        tag: 'Gründer & Medien',
        metric1: '130 Länder IFJ Akkreditierung',
        metric2: 'ASMAN Mediengruppe',
        metric3: 'Diplomatie-Journalismus'
      },
      // 14. Belconti Resort Hotel
      belconti: {
        title: 'Belconti Resort Hotel — Rekord mit 90.000 Aufrufen',
        description: 'Der mobile Content, den ich für das Belconti Resort Hotel produzierte, erreichte 90.000 Aufrufe und wurde damit zum meistgesehenen Inhalt der letzten 2 Jahre. Er sorgte für das höchste Follower-Wachstum des Hotels und brachte dessen digitale Sichtbarkeit auf ein neues Niveau.',
        tag: 'Hotel & Viraler Content',
        metric1: '90.000+ Aufrufe',
        metric2: 'Rekord der letzten 2 Jahre',
        metric3: 'Höchstes Follower-Wachstum',
        articleLink: 'LinkedIn-Artikel',
        videoLink: 'Instagram-Video'
      },
      // 15. Belek Universität × Turkish Airlines
      belekUni: {
        title: 'Belek Universität × Turkish Airlines — Rekord-Markenkooperation',
        description: 'Der Turkish-Airlines-Content, den ich für die Belek Universität erstellte, wurde zum meistgesehenen Video seit der Eröffnung der Universität und stellte ihre erste große Markenkooperation dar. Der Erfolg wurde mit persönlichen Glückwünschen und Dank des Vize-Gouverneurs von Antalya gekrönt.',
        tag: 'Universität & Luftfahrt',
        metric1: 'Allzeitrekord',
        metric2: 'Turkish Airlines Kooperation',
        metric3: 'Dank des Vize-Gouverneurs',
        videoLink: 'Instagram-Video'
      }
    },
    portfolioPreview: {
      subtitle: 'Ausgewählte Projekte',
      title: 'Meine ausgewählten Arbeiten',
      viewAll: 'Alle ansehen'
    },
    about: {
      heroTitle: 'Entdecken Sie die digitale Welt',
      heroSubtitle: 'Mit mir',
      aboutMe: 'Wer ist Batuhan Ateş?',
      bio1: 'Meine Laufbahn begann im Journalismus und Medienbereich; anschließend wechselte ich in Digitalmarketing, Marketing-Technologien und KI-Automatisierung. Dieser Hintergrund ermöglicht es mir, digitale Kommunikations- und Wachstumsprozesse von Marken sowohl aus Inhalts- als auch aus Datenperspektive zu betrachten.',
      bio2: 'Ich habe an Projekten in den Bereichen Tourismus, Technologie, Medien und Immobilien in der Türkei und in verschiedenen internationalen Märkten gearbeitet. Ich war in internationaler Teamkoordination, Performance-Marketing, CRM und Automatisierung, SEO und digitaler Kommunikation tätig.',
      bio3: 'Ich nutze Marketing-Technologien und KI-Tools, um Workflows zu gestalten, die repetitive Arbeit reduzieren und Teams effizienter arbeiten lassen. Mein Fokus liegt darauf, verschiedene Disziplinen zu verbinden und messbare Lösungen zu entwickeln, die zu den Zielen von Marken passen.',
      bio4: 'Türkisch ist meine Muttersprache; ich spreche Kirgisisch auf C1, Kasachisch auf B2 und Englisch auf B1. Ich nutze meine Erfahrung in verschiedenen Kulturen und Märkten, um praktische digitale Strategien zu entwickeln, die lokale Dynamiken verstehen.',
      expertiseTitle: 'Meine Expertise',
      expertiseSubtitle: 'Was ich mache?',
      expertise1Title: 'Digitale Strategie',
      expertise1Desc: 'Ich plane Digitalmarketing- und Wachstumsarbeit auf Basis der Ziele und vorhandenen Daten von Marken.',
      expertise2Title: 'Inhaltsproduktion',
      expertise2Desc: 'Ich erstelle Video-, Bild- und Textinhalte für die digitalen Kanäle von Marken und bringe Content-Prozesse mit den Marketingzielen in Einklang.',
      expertise3Title: 'Internationale Kommunikation',
      expertise3Desc: 'Ich unterstütze digitale Kommunikations-, Medien- und Markensichtbarkeitsarbeit mit verschiedenen Märkten und Teams.',
      expertise4Title: 'Mobile Produktion',
      expertise4Desc: 'Ich produziere Video- und Fotoinhalte für mobile Geräte und digitale Plattformen.',
      jobRefs: 'Arbeitsreferenzen',
      successMetrics: 'Erfolgsmetriken',
      skills: 'Meine Fähigkeiten',
      tools: 'Werkzeuge, die ich verwende',
      languages: 'Sprachen',
      gallery: 'Galerie',
      photos: 'Meine Fotos',
      brandsTitle: 'Von mir gegründete Marken',
      brandsSubtitle: 'Meine Unternehmungen und Projekte',
      brandAsmanDesc: 'Mehrsprachiges Mediennetzwerk, das Zentralasien und die Türkei verbindet. Diplomatie-Journalismus mit IFJ-Akkreditierung.',
      brandItronyDesc: 'Antalya-basierte Digitalmarketing- und Social-Media-Agentur.',
      brandYarinigezDesc: 'Reisebüro und Reiseplattform in Antalya gegründet.',
      partnersTitle: 'Referenzen & Partner',
      partnersSubtitle: 'Firmen und Geschäftspartner',
      partnersDesc: 'Ich arbeite mit globalen Unternehmen in internationaler Tourismustechnologie, Automatisierung und digitaler Transformation zusammen.',
      partnersNote: 'Alle Referenzen und Partner unterliegen Vertraulichkeitsvereinbarungen.',
      partnerPmaDesc: 'München-basierte TravelTech-Unternehmen. KI-gestützte Tourismuslösungen, Software und digitale Strategien.',
      partnerDnaDesc: 'Premium-Hotelkette in Europa. Führend im Tourismussektor.',
      partnerContiDesc: 'Boutique-Hotels und Residenzen in ganz Europa. Innovative Ansätze in der Gastfreundschaft.',
      partnerTypeTech: 'TravelTech',
      partnerTypeHotel: 'Hotelgruppe',
      summary: 'In meiner Laufbahn vom Journalismus zum Digitalmarketing habe ich in den Bereichen Tourismus, Technologie, Medien und Immobilien gearbeitet. Ich leite Projekte zu Marketing-Technologien, Performance-Marketing, SEO, digitaler Kommunikation und KI-gestützter Automatisierung. Mein Fokus liegt darauf, verschiedene Disziplinen zu verbinden und Lösungen zu entwickeln, die zu den digitalen Zielen von Marken passen.',
      experienceTitle: 'Erfahrung',
      experienceSubtitle: 'Mein beruflicher Werdegang',
      experience: [
        { period: '2026', role: 'Experte für Digitalmarketing und KI', org: 'PMA Partner', desc: 'Stockholm (remote). MarTech/TravelTech, Growth-Marketing, KI-Integrationen im Marketing (Analytik, Reporting, Content), PR und Markenkommunikation.' },
        { period: '2024–2026', role: 'PR-/Marketingberater Region Türkei', org: 'TEUS Group', desc: 'Unternehmenswebsites, Social Media und Digitalmarketing, CRM-Lead-Management, Content und Texten, Unternehmenskommunikation.' },
        { period: '2023–2024', role: 'Stellvertretender Leiter der Unternehmenskommunikation', org: 'Antalya Belek Universität', desc: 'Website, Social Media, Protokoll, Presse- und Medienbeziehungen.' },
        { period: '2023', role: 'Leiter Social Media und Digitalmarketing Region DACH', org: 'Mediawirt Consulting (Deutschland)', desc: '' },
        { period: '2022', role: 'Cluster-Leiter Digitale Medien', org: 'Orange County Hotels', desc: '' },
        { period: '2021', role: 'Cluster-Assistent Social Media', org: 'Sueno Hotels', desc: 'Videoproduktion: Premiere Pro, After Effects.' },
        { period: '2020–2021', role: 'Reporter / Nachrichtenredakteur Region Eurasien', org: 'Qırım Nachrichtenagentur (QHA)', desc: '' },
        { period: '2019–2020', role: 'Mitgründer', org: 'Asman Digital Media Agency', desc: 'Digitalmarketing- und Journalismus-Dienstleistungen in Zentralasien und der Türkei.' },
        { period: '2016–2019', role: 'Journalismus- und Pressepraktika', org: 'Manavgat Mediengruppe und Manas Universität', desc: '' }
      ],
      certificatesTitle: 'Zertifikate',
      certificatesSubtitle: 'Schulungen und Zertifikate',
      certificatesList: [
        { name: 'Generative AI Fundamentals', issuer: 'Databricks', year: '2026' },
        { name: 'KI-Anwendungen im Gastgewerbe / RecepAI', issuer: 'Hotel Linkage', year: '2026' },
        { name: 'ChatGPT 2026: Prompt Engineering, Content und Bildgenerierung', issuer: 'Udemy', year: '2026' },
        { name: 'Internationale Presseakkreditierung', issuer: 'CamerapixoPress', year: '2025' },
        { name: 'HTML CSS', issuer: 'BTK Akademi', year: '2025' },
        { name: 'SEO-Schulung 2025: Vom Anfänger zum Experten', issuer: 'Udemy', year: '2025' }
      ],
      languagesTitle: 'Sprachen',
      languagesValue: 'Türkisch (Muttersprache), Kirgisisch (C1), Kasachisch (B2), Englisch (B1)',
      educationTitle: 'Ausbildung',
      educationValue: 'Kirgisistan-Türkei Manas Universität',
      faqTitle: 'FAQ',
      faqSubtitle: 'Häufig gestellte Fragen',
      faq: [
        { q: 'Wer ist Batuhan Ateş?', a: 'Ein Experte für Digitalmarketing und KI-Marketing, internationaler Medienberater und Journalist mit Sitz in Antalya. Er hat mit Medien-, Tourismus- und Technologiemarken in der Türkei, Deutschland, Schweden, Kirgisistan und den VAE gearbeitet.' },
        { q: 'Welche Leistungen bietet er an?', a: 'Performance-Marketing (Meta, Google, Yandex Ads), SEO, Marketing-Automatisierung und CRM (HubSpot, Mautic, Zapier), KI-Content-Produktion, PR und Unternehmenskommunikation, Schulung und Beratung.' },
        { q: 'Wie kann man sich für die Schulungen bewerben?', a: 'Indem man das Google-Formular auf der Schulungsseite ausfüllt oder eine E-Mail an digital@batuhanates.com sendet.' },
        { q: 'In welchen Sprachen arbeitet er?', a: 'Türkisch (Muttersprache), Kirgisisch (C1), Kasachisch (B2) und Englisch (B1).' }
      ]
    },
    education: {
      summary: 'Ich biete praxisnahe Digitalmarketing- und KI-Schulungen für Immobilienmakler, Hoteliers und Marken an. Ich veranstalte Boutique-Workshops zu Content-Produktion, Meta-Anzeigen, CRM und Automatisierung.',
      pastEventsTitle: 'Vergangene Veranstaltungen',
      pastEventsSubtitle: 'Workshops, die ich durchgeführt habe',
      pastEvents: [
        {
          title: 'Präsenz-Workshop zur digitalen Transformation für Immobilienmakler',
          location: 'Teus Group Büro, Muratpaşa · Antalya',
          topics: [
            'Professionelle Content-Produktion mit KI',
            'Mobile Content-Produktion',
            'Meta-Anzeigenstrategien',
            'CRM und automatisiertes Kundenmanagement'
          ],
          quota: 'Kapazität: Boutique-Workshop für 8 Personen'
        }
      ]
    },
    press: {
      title: 'Medien & Presse',
      subtitle: 'Meine Medienauftritte und Schriften',
      mediaContent: 'Meine Medieninhalte',
      mediaPlatforms: 'In Medien und digitalen Plattformen',
      publications: 'Meine Veröffentlichungen',
      publicationsDesc: 'Artikel über digitales Marketing, Medien und internationale Beziehungen',
      newsArticles: 'Nachrichten & Artikel',
      platforms: 'Verschiedene Plattformen',
      reach: 'Reichweite',
      open: 'Öffnen',
      summary: 'Als international presseakkreditierter Journalist wurden meine Nachrichten, Interviews und Analysen in nationalen und internationalen Medien veröffentlicht.'
    }
  }
}

const LanguageContext = createContext()

export const LanguageProvider = ({ children }) => {
  const location = useLocation()
  const navigate = useNavigate()
  const { lang: urlLang, pageKey } = parsePath(location.pathname)
  const [language, setLanguage] = useState(urlLang)
  const [isOpen, setIsOpen] = useState(false)

  // URL'deki dil öneki kaynağı belirler; böylece /en ve /de ayrı sayfalardır.
  useEffect(() => {
    setLanguage(urlLang)
    localStorage.setItem('language', urlLang)
  }, [urlLang])

  // Varsayılan dilde doğrudan ziyaret edilen (veya köke düşen) bilinmeyen yollar
  // önceki tercihe göre yerelleştirilmiş karşılığına yönlendirilir.
  useEffect(() => {
    if (urlLang !== DEFAULT_LANG) return
    if (pageKey === null) return
    const saved = localStorage.getItem('language')
    if (!saved || saved === DEFAULT_LANG) return
    navigate(localizedPath(pageKey, saved), { replace: true })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname])

  const changeLanguage = (lang) => {
    if (!lang || lang === language) {
      setIsOpen(false)
      return
    }
    localStorage.setItem('language', lang)
    setLanguage(lang)
    setIsOpen(false)
    if (pageKey) {
      navigate(localizedPath(pageKey, lang))
    }
  }

  const t = (key) => {
    const keys = key.split('.')
    let value = translations[language]
    for (const k of keys) {
      value = value?.[k]
    }
    return value || key
  }

  return (
    <LanguageContext.Provider value={{ language, changeLanguage, t, isOpen, setIsOpen }}>
      {children}
    </LanguageContext.Provider>
  )
}

export const useLanguage = () => useContext(LanguageContext)
export default translations