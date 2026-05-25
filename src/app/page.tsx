'use client';

import { useLayoutEffect, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// ─── TRANSLATIONS ───────────────────────────────────────────────
const t = {
  en: {
    nav: { home: 'Home', pricing: 'Pricing', howItWorks: 'How it works', contact: 'Contact', getStarted: 'Get Started' },
    badge: 'ORGANICASO · Organic App Growth',
    heroH1a: 'Scale apps.',
    heroH1b: 'Naturally.',
    heroSub: 'Premium ASO infrastructure and organic growth systems designed for modern mobile products.',
    featureLabel: 'Growth Infrastructure',
    featureH2: 'Built for sustainable scale.',
    featureDesc: 'Advanced systems designed to increase rankings, installs and retention.',
    features: ['Organic installs', 'ASO optimization', 'Retention scaling', 'Geo targeting', 'Behavior analytics', 'Store ranking growth'],
    ticker: ['Organic installs', 'ASO optimization', 'Retention growth', 'Premium acquisition', 'Visibility acceleration', 'App Store ranking'],
    whyLabel: 'Why choose us',
    whyH2a: 'We are app owners',
    whyH2b: 'ourselves.',
    whySub: 'We grow and monetize 15+ of our own mobile apps, so every strategy we use for our clients is tested in real conditions.',
    whyItems: [
      { icon: '🚀', stat: '2M+', label: 'Installs generated' },
      { icon: '📱', stat: '120+', label: 'Apps promoted' },
      { icon: '📈', stat: '98%', label: 'Campaigns boosted rankings' },
      { icon: '🌍', stat: '15+', label: 'Countries served' },
      { icon: '⚡', stat: '5–10', label: 'Days to ranking growth' },
      { icon: '💰', stat: '$0.10', label: 'Lowest market price' },
    ],
    whatLabel: 'What we do',
    whatH2a: 'We grow apps organically.',
    whatH2b: 'Not artificially.',
    whatSub: 'ORGANICASO combines ASO intelligence, behavioral traffic systems and retention-focused acquisition — all tested on our own 15+ live apps.',
    whatCards: ['Organic installs from real physical devices', 'Keyword & metadata optimization', 'Retention-focused visibility growth'],
    whatCardDesc: 'Precision-crafted acquisition systems designed for scalable App Store performance. Each install uses a unique IDFA.',
    pricingLabel: 'Services & Prices',
    pricingH2a: 'Transparent,',
    pricingH2b: 'affordable pricing.',
    pricingSub: 'No hidden fees. Lowest market prices with bulk discounts.',
    installsTitle: 'MOTIVATED MACHINE INSTALLS',
    installsH3: 'Keyword-targeted installs',
    installsDesc: 'Real physical devices · Unique IDFAs · All keywords & locales · Predictable & scalable',
    installsPlans: [
      { range: '1 000 – 50 000 installs', price: '$0.15', per: 'per install' },
      { range: '50 000 – 200 000 installs', price: '$0.12', per: 'per install' },
      { range: '200 000+ installs', price: '$0.10', per: 'per install' },
    ],
    installsBulk: 'Bulk discounts available for large campaigns',
    asoTitle: 'COMPLETE ASO SUPPORT',
    asoH3: 'Full ASO management',
    asoItems: ['Keyword research & optimization', 'App Store listing (texts, icons, screenshots)', 'Conversion rate optimization (CRO)', 'Competitor analysis', 'Multi-locale campaigns', 'Performance monitoring & reporting'],
    asoPlans: [
      { name: 'Localization', price: 'from $80', per: 'per language' },
      { name: 'Monthly Management', price: 'from $450', per: 'per month' },
    ],
    promoText: 'Use promo code',
    promoSub: 'Contact us on Telegram to redeem',
    promoCtaNote: '– 15% on your first order!',
    testimonialsLabel: 'Client Results',
    testimonialsH2a: 'Trusted by teams',
    testimonialsH2b: 'scaling organically.',
    testimonialsSub: 'Real app growth partnerships focused on sustainable rankings, retention and visibility.',
    processLabel: 'Process',
    processH2: 'How it works.',
    processSub: 'Simple 5-step process to boost your app\'s ranking',
    processSteps: [
      { step: 'Contact us on Telegram', desc: 'Start a conversation and share your app details.' },
      { step: 'We analyze your app and goals', desc: 'Comprehensive analysis of your current position and objectives.' },
      { step: 'Create growth plan', desc: 'Individual strategy tailored to your needs and target keywords.' },
      { step: 'Campaign launches within 24 hours', desc: 'Quick setup and immediate start of your promotion.' },
      { step: 'Your app rises in rankings', desc: 'Sustainable growth — you get organic users and extract profit.' },
    ],
    casesLabel: 'Case Studies',
    casesH2: 'Real growth results.',
    cases: [
      { title: 'FINTECH APP', result: '+240% installs', text: 'Scaled category visibility while maintaining premium retention metrics.' },
      { title: 'HEALTH APP', result: '+410% visibility', text: 'Improved App Store rankings with long-term engagement signals.' },
    ],
    ctaH2: 'Ready to scale organically?',
    ctaSub: 'Build sustainable app growth with premium ASO systems and organic acquisition. Get in touch on Telegram.',
    ctaBtn1: 'Contact on Telegram',
    ctaBtn2: 'Get Free Audit',
    footerDesc: 'Affordable, predictable and effective machine-motivated installs for iOS and Android.',
    footerServices: 'Services',
    footerResources: 'Resources',
    footerContact: 'Contact',
    footerKb: 'Knowledge Base',
    footerChannel: 'Telegram Channel',
    footerPromo: 'Use code ORGANIC15 for −15%',
    footerCopy: '© 2025 Organic Boost. All rights reserved.',
    footerLegal: 'GEARSEVEN OÜ (17256264) · Harju maakond, Kesklinna linnaosa, Vesivärava tn 50-201, 10152, Tallinn, Estonia',
    privacy: 'Privacy Policy',
    terms: 'Terms of Service',
    testimonials: [
      { name: "Alex Moreno", role: "CMO · ShadeWear", result: "+283%", quote: "ORGANICASO scaled our acquisition beyond expectations." },
      { name: "Sophie Laurent", role: "Growth Lead · NOUR", result: "+217%", quote: "Their ASO strategy dramatically improved retention metrics." },
      { name: "Daniel Kim", role: "Founder · Elevate", result: "+176%", quote: "Transparent, fast and deeply data-driven team." },
      { name: "Maya Johnson", role: "Marketing Director", result: "+340%", quote: "Best organic acquisition partner we have worked with." },
      { name: "Chris Walker", role: "Product Lead · Nova", result: "+412%", quote: "Visibility growth started within the first weeks." },
      { name: "Emma Brooks", role: "UA Manager · Pulse", result: "+198%", quote: "Finally an agency focused on long-term growth." },
      { name: "Ryan Chen", role: "CEO · Atlas", result: "+254%", quote: "The quality of installs completely changed our metrics." },
      { name: "Liam Carter", role: "Founder · Bloom", result: "+301%", quote: "Premium execution and insanely smooth communication." },
      { name: "Olivia Reed", role: "Growth Strategist", result: "+229%", quote: "Retention and rankings improved simultaneously." },
      { name: "Noah Bennett", role: "CMO · Horizon", result: "+387%", quote: "Their organic systems outperform paid acquisition." },
    ],
  },
  ru: {
    nav: { home: 'Главная', pricing: 'Цены', howItWorks: 'Как работает', contact: 'Контакт', getStarted: 'Начать' },
    badge: 'ORGANICASO · Органический рост приложений',
    heroH1a: 'Рост приложений.',
    heroH1b: 'Органически.',
    heroSub: 'Премиальная ASO-инфраструктура и системы органического роста для современных мобильных продуктов.',
    featureLabel: 'Инфраструктура роста',
    featureH2: 'Создан для устойчивого масштабирования.',
    featureDesc: 'Продвинутые системы для повышения позиций, установок и удержания.',
    features: ['Органические установки', 'ASO-оптимизация', 'Масштабирование удержания', 'Гео-таргетинг', 'Поведенческая аналитика', 'Рост позиций в сторе'],
    ticker: ['Органические установки', 'ASO-оптимизация', 'Рост удержания', 'Премиальное привлечение', 'Ускорение видимости', 'Позиции в App Store'],
    whyLabel: 'Почему мы',
    whyH2a: 'Мы сами',
    whyH2b: 'владельцы приложений.',
    whySub: 'Мы развиваем и монетизируем 15+ собственных мобильных приложений, поэтому каждая стратегия проверена в реальных условиях.',
    whyItems: [
      { icon: '🚀', stat: '2M+', label: 'Установок сгенерировано' },
      { icon: '📱', stat: '120+', label: 'Продвинутых приложений' },
      { icon: '📈', stat: '98%', label: 'Кампаний улучшили позиции' },
      { icon: '🌍', stat: '15+', label: 'Стран охвата' },
      { icon: '⚡', stat: '5–10', label: 'Дней до роста позиций' },
      { icon: '💰', stat: '$0.10', label: 'Минимальная цена рынка' },
    ],
    whatLabel: 'Что мы делаем',
    whatH2a: 'Растим приложения органически.',
    whatH2b: 'Не искусственно.',
    whatSub: 'ORGANICASO сочетает ASO-интеллект, поведенческий трафик и удержание — всё проверено на наших 15+ live-приложениях.',
    whatCards: ['Органические установки с реальных устройств', 'Оптимизация ключевых слов и метаданных', 'Рост видимости с фокусом на удержание'],
    whatCardDesc: 'Системы привлечения, разработанные для масштабируемой производительности в App Store. Каждая установка с уникальным IDFA.',
    pricingLabel: 'Услуги и цены',
    pricingH2a: 'Прозрачные,',
    pricingH2b: 'доступные цены.',
    pricingSub: 'Без скрытых платежей. Минимальные цены на рынке с оптовыми скидками.',
    installsTitle: 'МОТИВИРОВАННЫЕ УСТАНОВКИ',
    installsH3: 'Установки по ключевым словам',
    installsDesc: 'Реальные устройства · Уникальные IDFA · Все ключи и локали · Предсказуемо и масштабируемо',
    installsPlans: [
      { range: '1 000 – 50 000 установок', price: '$0.15', per: 'за установку' },
      { range: '50 000 – 200 000 установок', price: '$0.12', per: 'за установку' },
      { range: '200 000+ установок', price: '$0.10', per: 'за установку' },
    ],
    installsBulk: 'Оптовые скидки для крупных кампаний',
    asoTitle: 'ПОЛНАЯ ASO-ПОДДЕРЖКА',
    asoH3: 'Полное ASO-управление',
    asoItems: ['Исследование и оптимизация ключевых слов', 'Оформление страницы в App Store (тексты, иконки, скриншоты)', 'Оптимизация конверсии (CRO)', 'Анализ конкурентов', 'Мультилокальные кампании', 'Мониторинг и отчётность'],
    asoPlans: [
      { name: 'Локализация', price: 'от $80', per: 'за язык' },
      { name: 'Ежемесячное управление', price: 'от $450', per: 'в месяц' },
    ],
    promoText: 'Используй промокод',
    promoSub: 'Напиши нам в Telegram для активации',
    promoCtaNote: '– 15% на первый заказ!',
    testimonialsLabel: 'Результаты клиентов',
    testimonialsH2a: 'Нам доверяют команды,',
    testimonialsH2b: 'которые растут органически.',
    testimonialsSub: 'Реальные партнёрства по росту приложений с фокусом на устойчивые позиции и удержание.',
    processLabel: 'Процесс',
    processH2: 'Как это работает.',
    processSub: 'Простой 5-шаговый процесс для роста позиций вашего приложения',
    processSteps: [
      { step: 'Напишите нам в Telegram', desc: 'Начните разговор и поделитесь деталями вашего приложения.' },
      { step: 'Мы анализируем ваше приложение', desc: 'Комплексный анализ текущих позиций и целей.' },
      { step: 'Разрабатываем план роста', desc: 'Индивидуальная стратегия под ваши потребности и ключевые слова.' },
      { step: 'Запуск кампании в течение 24 часов', desc: 'Быстрая настройка и немедленный старт продвижения.' },
      { step: 'Приложение поднимается в рейтинге', desc: 'Устойчивый рост — вы получаете органических пользователей и прибыль.' },
    ],
    casesLabel: 'Кейсы',
    casesH2: 'Реальные результаты роста.',
    cases: [
      { title: 'FINTECH ПРИЛОЖЕНИЕ', result: '+240% установок', text: 'Масштабировали видимость категории, сохраняя премиальные метрики удержания.' },
      { title: 'HEALTH ПРИЛОЖЕНИЕ', result: '+410% видимости', text: 'Улучшили позиции в App Store с долгосрочными сигналами вовлечённости.' },
    ],
    ctaH2: 'Готовы расти органически?',
    ctaSub: 'Создайте устойчивый рост приложения с премиальными ASO-системами. Свяжитесь с нами в Telegram.',
    ctaBtn1: 'Написать в Telegram',
    ctaBtn2: 'Бесплатный аудит',
    footerDesc: 'Доступные, предсказуемые и эффективные мотивированные установки для iOS и Android.',
    footerServices: 'Услуги',
    footerResources: 'Ресурсы',
    footerContact: 'Контакт',
    footerKb: 'База знаний',
    footerChannel: 'Telegram-канал',
    footerPromo: 'Код ORGANIC15 даёт −15%',
    footerCopy: '© 2025 Organic Boost. Все права защищены.',
    footerLegal: 'GEARSEVEN OÜ (17256264) · Harju maakond, Kesklinna linnaosa, Vesivärava tn 50-201, 10152, Tallinn, Estonia',
    privacy: 'Политика конфиденциальности',
    terms: 'Условия использования',
    testimonials: [
      { name: "Alex Moreno", role: "CMO · ShadeWear", result: "+283%", quote: "ORGANICASO вышли за пределы наших ожиданий по привлечению." },
      { name: "Sophie Laurent", role: "Growth Lead · NOUR", result: "+217%", quote: "Их ASO-стратегия существенно улучшила метрики удержания." },
      { name: "Daniel Kim", role: "Founder · Elevate", result: "+176%", quote: "Прозрачная, быстрая и глубоко ориентированная на данные команда." },
      { name: "Maya Johnson", role: "Marketing Director", result: "+340%", quote: "Лучший партнёр по органическому привлечению из тех, с кем мы работали." },
      { name: "Chris Walker", role: "Product Lead · Nova", result: "+412%", quote: "Рост видимости начался уже в первые недели." },
      { name: "Emma Brooks", role: "UA Manager · Pulse", result: "+198%", quote: "Наконец-то агентство, сфокусированное на долгосрочном росте." },
      { name: "Ryan Chen", role: "CEO · Atlas", result: "+254%", quote: "Качество установок полностью изменило наши метрики." },
      { name: "Liam Carter", role: "Founder · Bloom", result: "+301%", quote: "Премиальное исполнение и отличная коммуникация." },
      { name: "Olivia Reed", role: "Growth Strategist", result: "+229%", quote: "Удержание и позиции улучшились одновременно." },
      { name: "Noah Bennett", role: "CMO · Horizon", result: "+387%", quote: "Их органические системы превосходят платное привлечение." },
    ],
  },
} as const;

type Lang = 'en' | 'ru';

// ─── FEATURE CARD SHAPES ────────────────────────────────────────
const featureShapes = [
  // Floating circle + diagonal line
  <svg key="s0" className="absolute inset-0 w-full h-full" viewBox="0 0 260 240" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="200" cy="40" r="60" stroke="rgba(52,211,153,0.12)" strokeWidth="1.5" />
    <circle cx="200" cy="40" r="40" stroke="rgba(52,211,153,0.08)" strokeWidth="1" />
    <line x1="0" y1="240" x2="260" y2="0" stroke="rgba(52,211,153,0.06)" strokeWidth="1" />
    <circle cx="200" cy="40" r="4" fill="rgba(52,211,153,0.25)" />
  </svg>,
  // Grid dots
  <svg key="s1" className="absolute inset-0 w-full h-full" viewBox="0 0 260 240" fill="none" xmlns="http://www.w3.org/2000/svg">
    {[0,1,2,3,4].flatMap(row => [0,1,2,3].map(col => (
      <circle key={`${row}-${col}`} cx={20 + col * 40} cy={20 + row * 40} r="1.5" fill="rgba(52,211,153,0.15)" />
    )))}
    <rect x="140" y="140" width="80" height="80" rx="12" stroke="rgba(52,211,153,0.1)" strokeWidth="1.5" />
    <rect x="155" y="155" width="50" height="50" rx="8" stroke="rgba(52,211,153,0.07)" strokeWidth="1" />
  </svg>,
  // Hexagon outline
  <svg key="s2" className="absolute inset-0 w-full h-full" viewBox="0 0 260 240" fill="none" xmlns="http://www.w3.org/2000/svg">
    <polygon points="190,20 230,42 230,86 190,108 150,86 150,42" stroke="rgba(52,211,153,0.14)" strokeWidth="1.5" fill="none" />
    <polygon points="190,35 218,50 218,80 190,95 162,80 162,50" stroke="rgba(52,211,153,0.07)" strokeWidth="1" fill="none" />
    <line x1="0" y1="200" x2="100" y2="240" stroke="rgba(52,211,153,0.08)" strokeWidth="1" />
    <circle cx="30" cy="210" r="2" fill="rgba(52,211,153,0.2)" />
  </svg>,
  // Rising bars
  <svg key="s3" className="absolute inset-0 w-full h-full" viewBox="0 0 260 240" fill="none" xmlns="http://www.w3.org/2000/svg">
    {[60,90,50,110,80].map((h, i) => (
      <rect key={i} x={170 + i * 16} y={240 - h} width="10" height={h} rx="3" fill={`rgba(52,211,153,${0.04 + i * 0.025})`} />
    ))}
    <polyline points="170,180 186,150 202,170 218,130 234,110" stroke="rgba(52,211,153,0.2)" strokeWidth="1.5" fill="none" />
    {[170,186,202,218,234].map((x, i) => (
      <circle key={i} cx={x} cy={[180,150,170,130,110][i]} r="2.5" fill="rgba(52,211,153,0.3)" />
    ))}
  </svg>,
  // Target rings
  <svg key="s4" className="absolute inset-0 w-full h-full" viewBox="0 0 260 240" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="210" cy="180" r="55" stroke="rgba(52,211,153,0.1)" strokeWidth="1" strokeDasharray="4 6" />
    <circle cx="210" cy="180" r="35" stroke="rgba(52,211,153,0.14)" strokeWidth="1" />
    <circle cx="210" cy="180" r="15" stroke="rgba(52,211,153,0.2)" strokeWidth="1.5" />
    <circle cx="210" cy="180" r="4" fill="rgba(52,211,153,0.4)" />
    <line x1="155" y1="180" x2="265" y2="180" stroke="rgba(52,211,153,0.06)" strokeWidth="1" />
    <line x1="210" y1="125" x2="210" y2="235" stroke="rgba(52,211,153,0.06)" strokeWidth="1" />
  </svg>,
  // Diagonal slash + corner triangle
  <svg key="s5" className="absolute inset-0 w-full h-full" viewBox="0 0 260 240" fill="none" xmlns="http://www.w3.org/2000/svg">
    <polygon points="260,0 260,80 180,0" fill="rgba(52,211,153,0.05)" />
    <polygon points="260,0 260,60 200,0" fill="rgba(52,211,153,0.05)" />
    <line x1="20" y1="240" x2="240" y2="20" stroke="rgba(52,211,153,0.07)" strokeWidth="1" strokeDasharray="8 8" />
    <circle cx="50" cy="200" r="25" stroke="rgba(52,211,153,0.1)" strokeWidth="1" fill="none" />
    <circle cx="50" cy="200" r="3" fill="rgba(52,211,153,0.25)" />
  </svg>,
];

function VideoBg() {
  return (
    <div className="hero-video absolute inset-0 overflow-hidden pointer-events-none">
      <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover scale-110 opacity-80 will-change-transform translate-z-0">
        <source src="/videos/hero.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-black/55" />
    </div>
  );
}

export default function Home() {
  const worldRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const featureRef = useRef<HTMLDivElement>(null);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const [lang, setLang] = useState<Lang>('en');
  const [headerVisible, setHeaderVisible] = useState(false);
  const tr = t[lang];

  // Show header only after scrolling past the hero scene
  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;
    const observer = new IntersectionObserver(
      ([entry]) => setHeaderVisible(entry.isIntersecting || entry.boundingClientRect.top < 0),
      { threshold: 0, rootMargin: '0px' }
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  // Smooth scroll to section (works with Lenis)
  const scrollTo = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const hero = heroRef.current;
      const feature = featureRef.current;
      if (!hero || !feature) return;

      gsap.set(feature, { opacity: 0, scale: 1.6, z: -1800, rotateX: 18 });

      gsap.to('.hero-video', {
        opacity: 0,
        scrollTrigger: { trigger: '.scene-world', start: 'top top', end: 'bottom top', scrub: true },
      });

      gsap.from('.timeline-item', {
        opacity: 0, x: -60, stagger: 0.2, duration: 1,
        scrollTrigger: { trigger: '.timeline', start: 'top 70%' },
      });

      gsap.utils.toArray('.reveal-up').forEach((el: any) => {
        gsap.from(el, {
          opacity: 0, y: 120, filter: 'blur(20px)', duration: 1.4, ease: 'power4.out',
          scrollTrigger: { trigger: el, start: 'top 92%' },
          clearProps: 'filter',
        });
      });

      gsap.from('.why-card', {
        opacity: 0, y: 50, scale: 0.95, stagger: 0.1, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: '.why-grid', start: 'top 78%' },
      });

      gsap.from('.pricing-card', {
        opacity: 0, y: 60, stagger: 0.12, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: '.pricing-section', start: 'top 75%' },
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: '.scene-world', start: 'top top', end: '+=2600', scrub: 1.4, pin: '.viewport',
        }
      });

      tl.to(hero, { scale: 0.55, z: -1400, opacity: 0, rotateX: 10, ease: 'none' }, 0)
        .to(feature, { opacity: 1, scale: 1, z: 0, rotateX: 0, ease: 'none' }, 0.08);
    }, worldRef);

    return () => ctx.revert();
  }, []);

  return (
    <main ref={worldRef} className="bg-black text-white overflow-x-hidden selection:bg-emerald-300 selection:text-black">

      {/* ─── HEADER ─── */}
      <header className={`fixed top-0 left-0 right-0 z-[100] flex items-center justify-between px-4 md:px-8 py-4 bg-black/70 backdrop-blur-md border-b border-white/5 transition-all duration-500 ease-out ${headerVisible ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-full pointer-events-none'}`}>
        <a href="/" className="text-xl font-semibold tracking-tight">
          <span className="text-emerald-400">Organic</span>Boost
        </a>

        <nav className="hidden md:flex items-center gap-8 text-sm text-zinc-400">
          <a href="#why" onClick={scrollTo('why')} className="hover:text-white transition-colors">{tr.nav.home}</a>
          <a href="#pricing" onClick={scrollTo('pricing')} className="hover:text-white transition-colors">{tr.nav.pricing}</a>
          <a href="#how-it-works" onClick={scrollTo('how-it-works')} className="hover:text-white transition-colors">{tr.nav.howItWorks}</a>
          <a href="#contact" onClick={scrollTo('contact')} className="hover:text-white transition-colors">{tr.nav.contact}</a>
        </nav>

        <div className="flex items-center gap-4">
          {/* Toggle switch EN / RU */}
          <button
            onClick={() => setLang(lang === 'en' ? 'ru' : 'en')}
            className="relative flex items-center gap-0 rounded-full border border-white/15 bg-white/5 p-1 select-none hover:border-white/25 transition-colors duration-200"
            aria-label="Toggle language"
          >
            {/* Sliding pill */}
            <div className={`absolute top-1 h-6 w-8 rounded-full bg-emerald-400 transition-all duration-300 ease-[cubic-bezier(.4,0,.2,1)] ${lang === 'ru' ? 'left-[calc(100%-2.25rem)]' : 'left-1'}`} />
            <span className={`relative z-10 w-8 h-6 flex items-center justify-center text-xs font-semibold transition-colors duration-300 ${lang === 'en' ? 'text-black' : 'text-zinc-400'}`}>EN</span>
            <span className={`relative z-10 w-8 h-6 flex items-center justify-center text-xs font-semibold transition-colors duration-300 ${lang === 'ru' ? 'text-black' : 'text-zinc-400'}`}>RU</span>
          </button>

          <a
            href="https://t.me/organic_aso"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-emerald-400 text-black px-5 py-2 text-sm font-semibold hover:bg-emerald-300 transition-colors"
          >
            {tr.nav.getStarted}
          </a>
        </div>
      </header>

      {/* ─── HERO + FEATURE 3D SCROLL ─── */}
      <div className="scene-world relative h-[320vh] isolate bg-black">
        <div className="viewport sticky top-0 h-screen overflow-hidden will-change-transform transform-gpu [perspective:3000px] [transform-style:preserve-3d]">
          <VideoBg />

          {/* Hero — no buttons, no metrics */}
          <section className="absolute inset-0 z-10 flex items-center justify-center px-6">
            <div ref={heroRef} className="max-w-6xl text-center will-change-transform [transform-style:preserve-3d]">
              <div className="mb-6 inline-flex rounded-full border border-white/10 bg-white/5 px-5 py-2 backdrop-blur-sm text-sm text-zinc-300">
                {tr.badge}
              </div>

              <h1 className="text-5xl md:text-7xl lg:text-[170px] font-semibold tracking-[-0.08em] leading-[0.86]">
                {tr.heroH1a}
                <br />
                {tr.heroH1b}
              </h1>

              <p className="mt-8 text-xl text-zinc-300 max-w-2xl mx-auto leading-relaxed">
                {tr.heroSub}
              </p>
            </div>
          </section>

          {/* Feature panel — enhanced cards */}
          <section className="absolute inset-0 z-20 flex items-center justify-center px-6 pointer-events-none">
            <div ref={featureRef} className="pointer-events-auto w-full max-w-7xl rounded-[42px] border border-white/10 bg-[#050505]/92 p-12 shadow-[0_0_120px_rgba(16,185,129,.15)]">
              <div className="text-center mb-16">
                <div className="text-emerald-400 uppercase text-sm tracking-[0.3em] mb-6">{tr.featureLabel}</div>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight">{tr.featureH2}</h2>
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                {tr.features.map((item, idx) => (
                  <div key={item} className="relative rounded-[24px] md:rounded-[32px] border border-white/10 bg-white/[0.03] p-8 min-h-[240px] overflow-hidden hover:border-emerald-500/30 transition-all duration-500 group">
                    {/* Geometric background shape */}
                    <div className="absolute inset-0 opacity-100 pointer-events-none">
                      {featureShapes[idx]}
                    </div>
                    {/* Subtle radial glow on hover */}
                    <div className="absolute inset-0 rounded-[24px] md:rounded-[32px] bg-radial-[at_80%_20%] from-emerald-500/[0.06] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                    <div className="relative z-10">
                      <div className="w-12 h-12 rounded-xl border border-emerald-500/30 bg-emerald-500/10 mb-8 flex items-center justify-center">
                        <div className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
                      </div>
                      <h3 className="text-2xl font-semibold mb-3 tracking-tight">{item}</h3>
                      <p className="text-zinc-500 leading-relaxed text-sm">
                        {tr.featureDesc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* Sentinel — header appears when this enters viewport */}
      <div ref={sentinelRef} className="h-0 w-full" />
      <section className="relative z-50 border-y border-white/10 bg-[#050505] py-6 overflow-hidden">
        <div className="flex gap-10 md:gap-20 whitespace-nowrap text-zinc-500 text-lg animate-pulse px-4 md:px-8">
          {tr.ticker.map((s) => <span key={s}>{s}</span>)}
        </div>
      </section>

      {/* ─── WHY CHOOSE US ─── */}
      <section id="why" className="px-6 py-16 md:py-28 bg-black reveal-up overflow-hidden">
        <div className="max-w-7xl mx-auto">

          {/* Header row */}
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-20">
            <div>
              <div className="text-emerald-400 uppercase tracking-[0.3em] text-sm mb-5">{tr.whyLabel}</div>
              <h2 className="text-5xl md:text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight leading-[0.95]">
                {tr.whyH2a}<br />{tr.whyH2b}
              </h2>
            </div>
            <p className="text-zinc-500 text-lg max-w-sm leading-relaxed md:text-right">{tr.whySub}</p>
          </div>

          {/* Stats — editorial grid */}
          <div className="grid grid-cols-3 border-t border-white/10">
            {tr.whyItems.map((item, i) => (
              <div
                key={item.label}
                className={`why-card group relative py-10 px-4 md:px-8 border-b border-white/10 transition-all duration-500 cursor-default overflow-hidden
                  ${i % 3 !== 2 ? 'border-r border-white/10' : ''}
                `}
              >
                {/* Always-on emerald glow line on top */}
                <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent" />

                {/* Radial emerald glow in corner — always on, brightens on hover */}
                <div className="absolute -top-10 -left-10 w-40 h-40 rounded-full bg-emerald-500/10 blur-2xl group-hover:bg-emerald-500/20 transition-all duration-500 pointer-events-none" />

                {/* Big number */}
                <div className="relative z-10 text-[3.5rem] md:text-[4.5rem] font-bold tracking-[-0.05em] leading-none text-white group-hover:text-emerald-300 transition-colors duration-400 mb-3">
                  {item.stat}
                </div>

                {/* Label */}
                <div className="relative z-10 text-zinc-500 text-sm uppercase tracking-[0.15em] group-hover:text-zinc-300 transition-colors duration-400">
                  {item.label}
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ─── WHAT WE DO ─── */}
      <section className="px-6 py-20 md:py-32 bg-[#050505]">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-1 grid-cols-1 lg:grid-cols-2 gap-24 items-start reveal-up">
          <div className="lg:sticky top-20">
            <div className="text-emerald-400 uppercase tracking-[0.3em] text-sm mb-6">{tr.whatLabel}</div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl leading-[0.95] tracking-tight font-semibold mb-8">
              {tr.whatH2a}
              <br />
              {tr.whatH2b}
            </h2>
            <p className="text-zinc-400 text-xl leading-relaxed max-w-full md:max-w-xl">{tr.whatSub}</p>

            <div className="relative mt-10 w-full max-w-full md:max-w-[680px]">
              <div className="group relative overflow-hidden rounded-[24px] md:rounded-[32px] border border-white/10 bg-white/[0.03] shadow-[0_0_80px_rgba(255,255,255,0.04)]">

                <video
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  className="h-[264px] md:h-[384px] w-full object-cover transition-transform duration-700 group-hover:scale-[1.01]"
                >
                  <source src="/videos/25fps.mp4" type="video/mp4" />
                </video>

                <div className="absolute inset-0 bg-black/35" />

                <div className="absolute left-4 top-4 rounded-full border border-white/10 bg-black/50 px-3 py-1 text-xs text-white backdrop-blur-md">
                  15+ live apps tested
                </div>

                <div className="pointer-events-none absolute inset-0 rounded-[24px] md:rounded-[32px] ring-1 ring-white/10" />
              </div>
            </div>

          </div>

          <div className="space-y-8">
            {tr.whatCards.map((card) => (
              <div key={card} className="rounded-[40px] border border-white/10 bg-gradient-to-b from-white/[0.05] to-white/[0.02] p-12">
                <div className="text-4xl font-semibold tracking-tight mb-6">{card}</div>
                <p className="text-zinc-400 text-lg leading-relaxed">{tr.whatCardDesc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PRICING ─── */}
      <section id="pricing" className="pricing-section px-6 py-20 md:py-32 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 reveal-up">
            <div className="text-emerald-400 uppercase tracking-[0.3em] text-sm mb-6">{tr.pricingLabel}</div>
            <h2 className="text-5xl md:text-4xl md:text-4xl md:text-5xl lg:text-6xl lg:text-7xl font-semibold tracking-tight leading-[0.95]">
              {tr.pricingH2a}
              <br />
              {tr.pricingH2b}
            </h2>
            <p className="mt-8 text-zinc-400 text-xl max-w-full md:max-w-xl mx-auto">{tr.pricingSub}</p>
          </div>

          <div className="grid lg:grid-cols-1 grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="pricing-card rounded-[48px] border border-white/10 bg-[#050505] p-12 flex flex-col">
              <div className="text-zinc-500 tracking-[0.25em] text-sm mb-4">{tr.installsTitle}</div>
              <h3 className="text-4xl font-semibold tracking-tight mb-6">{tr.installsH3}</h3>
              <p className="text-zinc-400 mb-10 leading-relaxed">{tr.installsDesc}</p>
              <div className="space-y-4 mb-10">
                {tr.installsPlans.map((p) => (
                  <div key={p.range} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-4">
                    <span className="text-zinc-400">{p.range}</span>
                    <div className="text-right">
                      <span className="text-2xl font-bold text-emerald-400">{p.price}</span>
                      <span className="text-zinc-500 text-sm ml-1">{p.per}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-auto rounded-2xl border border-emerald-500/20 bg-emerald-500/5 px-6 py-4 text-sm text-emerald-300 text-center">
                {tr.installsBulk}
              </div>
            </div>

            <div className="pricing-card rounded-[48px] border border-white/10 bg-[#050505] p-12 flex flex-col">
              <div className="text-zinc-500 tracking-[0.25em] text-sm mb-4">{tr.asoTitle}</div>
              <h3 className="text-4xl font-semibold tracking-tight mb-6">{tr.asoH3}</h3>
              <ul className="space-y-3 text-zinc-400 mb-10">
                {tr.asoItems.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="text-emerald-400 mt-0.5">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="space-y-4 mt-auto">
                {tr.asoPlans.map((p) => (
                  <div key={p.name} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-4">
                    <span className="text-zinc-400">{p.name}</span>
                    <div className="text-right">
                      <span className="text-2xl font-bold text-emerald-400">{p.price}</span>
                      <span className="text-zinc-500 text-sm ml-1">{p.per}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-12 rounded-[24px] md:rounded-[32px] border border-emerald-500/30 bg-emerald-500/5 p-8 text-center reveal-up">
            <div className="text-2xl font-semibold mb-3">
              {tr.promoText} <span className="text-emerald-400 font-mono tracking-wider">ORGANIC15</span> {tr.promoCtaNote}
            </div>
            <a
              href="https://t.me/organic_aso"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-1 px-5 py-2 rounded-full border border-emerald-500/40 bg-emerald-500/10 text-emerald-300 text-sm font-medium hover:bg-emerald-500/20 hover:border-emerald-400/70 hover:text-emerald-200 hover:scale-105 active:scale-95 transition-all duration-200 group"
            >
              <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8l-1.68 7.92c-.12.56-.46.7-.92.44l-2.56-1.88-1.24 1.2c-.14.14-.26.26-.52.26l.18-2.6 4.7-4.24c.2-.18-.04-.28-.32-.1L7.46 14.5l-2.52-.78c-.54-.18-.56-.54.12-.8l9.84-3.8c.46-.16.86.1.74.68z"/>
              </svg>
              {tr.promoSub}
              <svg className="w-3 h-3 opacity-60 group-hover:translate-x-0.5 transition-transform duration-200" viewBox="0 0 16 16" fill="currentColor">
                <path d="M3 8a.5.5 0 0 1 .5-.5h7.793L9.146 5.354a.5.5 0 1 1 .708-.708l3 3a.5.5 0 0 1 0 .708l-3 3a.5.5 0 0 1-.708-.708L11.293 8.5H3.5A.5.5 0 0 1 3 8z"/>
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS ─── */}
      <section className="relative px-6 py-20 md:py-32 bg-[#050505] overflow-hidden">
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#050505] to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#050505] to-transparent z-10 pointer-events-none" />

        <div className="max-w-7xl mx-auto mb-16 reveal-up">
          <div className="text-emerald-400 uppercase tracking-[0.3em] text-sm mb-6">{tr.testimonialsLabel}</div>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
            <h2 className="text-5xl md:text-4xl md:text-4xl md:text-5xl lg:text-6xl lg:text-7xl font-semibold tracking-tight leading-[0.95] max-w-4xl">
              {tr.testimonialsH2a}
              <br />
              {tr.testimonialsH2b}
            </h2>
            <p className="text-zinc-400 text-xl max-w-full md:max-w-xl leading-relaxed">{tr.testimonialsSub}</p>
          </div>
        </div>

        <div className="overflow-hidden relative">
          <div className="flex gap-8 w-max px-2 testimonials-track">
            {[...tr.testimonials, ...tr.testimonials].map((item, index) => (
              <div key={index} className="w-[420px] shrink-0 rounded-[40px] border border-white/10 bg-black p-10 hover:border-emerald-400/30 transition-all duration-500">
                <div className="flex gap-1 text-emerald-300 text-2xl mb-8">★★★★★</div>
                <p className="text-2xl leading-[1.5] text-white/90 font-light mb-16 max-w-sm">"{item.quote}"</p>
                <div className="border-t border-white/10 pt-8">
                  <div className="text-5xl font-semibold tracking-[-0.06em] text-emerald-300 mb-5">{item.result}</div>
                  <div className="text-xl font-medium mb-1">{item.name}</div>
                  <div className="text-zinc-500">{item.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── HOW IT WORKS ─── */}
      <section id="how-it-works" className="timeline px-6 py-20 md:py-32 bg-black">
        <div className="max-w-5xl mx-auto reveal-up">
          <div className="text-center mb-24">
            <div className="text-emerald-400 uppercase tracking-[0.3em] text-sm mb-6">{tr.processLabel}</div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight">{tr.processH2}</h2>
            <p className="mt-6 text-zinc-400 text-xl">{tr.processSub}</p>
          </div>

          <div className="space-y-10 border-l border-white/10 ml-6">
            {tr.processSteps.map((item, index) => (
              <div key={item.step} className="timeline-item relative pl-12 pb-8">
                <div className="absolute -left-[11px] top-2 w-5 h-5 rounded-full bg-emerald-400 shadow-[0_0_40px_rgba(52,211,153,.7)]" />
                <div className="text-zinc-500 mb-2">0{index + 1}</div>
                <div className="text-3xl font-semibold tracking-tight mb-3">{item.step}</div>
                <p className="text-zinc-400 text-lg leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>



      {/* ─── CTA ─── */}
      <section id="contact" className="px-6 py-40 bg-black text-center reveal-up">
        <div className="max-w-4xl mx-auto">
          <div className="text-4xl md:text-4xl md:text-5xl lg:text-6xl lg:text-7xl md:text-5xl md:text-4xl md:text-4xl md:text-5xl lg:text-6xl lg:text-7xl lg:text-8xl font-semibold tracking-[-0.08em] leading-[0.9] mb-10">
            {tr.ctaH2}
          </div>
          <p className="text-zinc-400 text-xl mb-12 max-w-2xl mx-auto">{tr.ctaSub}</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a href="https://t.me/organic_aso" target="_blank" rel="noopener noreferrer"
              className="rounded-full bg-emerald-300 text-black px-5 md:px-10 py-5 text-lg font-semibold hover:scale-105 hover:bg-emerald-200 transition-all duration-300">
              {tr.ctaBtn1}
            </a>
            <a href="https://t.me/organic_aso_support" target="_blank" rel="noopener noreferrer"
              className="rounded-full border border-white/20 text-white px-5 md:px-10 py-5 text-lg font-semibold hover:border-white/50 hover:scale-105 transition-all duration-300">
              {tr.ctaBtn2}
            </a>
          </div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer className="border-t border-white/10 bg-[#050505] px-4 md:px-8 py-16">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">
          <div className="md:col-span-1">
            <div className="text-xl font-semibold tracking-tight mb-4">
              <span className="text-emerald-400">Organic</span>Boost
            </div>
            <p className="text-zinc-500 text-sm leading-relaxed max-w-xs">{tr.footerDesc}</p>
            <a href="https://t.me/organic_aso" target="_blank" rel="noopener noreferrer"
              className="inline-block mt-4 text-emerald-400 text-sm hover:text-emerald-300 transition-colors">
              t.me/organic_aso →
            </a>
          </div>

          <div>
            <div className="text-white font-medium mb-4">{tr.footerServices}</div>
            <ul className="space-y-2 text-zinc-500 text-sm">
              <li><a href="#pricing" className="hover:text-white transition-colors">{tr.nav.pricing}</a></li>
              <li><a href="#how-it-works" className="hover:text-white transition-colors">{tr.nav.howItWorks}</a></li>
            </ul>
          </div>

          <div>
            <div className="text-white font-medium mb-4">{tr.footerResources}</div>
            <ul className="space-y-2 text-zinc-500 text-sm">
              <li><a href="https://organicaso.com/knowledge-base" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">{tr.footerKb}</a></li>
              <li><a href="https://t.me/organic_aso_support" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">{tr.footerChannel}</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">{tr.nav.contact}</a></li>
            </ul>
          </div>

          <div>
            <div className="text-white font-medium mb-4">{tr.footerContact}</div>
            <ul className="space-y-2 text-zinc-500 text-sm">
              <li><a href="https://t.me/organic_aso" target="_blank" rel="noopener noreferrer" className="hover:text-emerald-400 transition-colors">t.me/organic_aso</a></li>
              <li><a href="https://t.me/organic_aso_support" target="_blank" rel="noopener noreferrer" className="hover:text-emerald-400 transition-colors">t.me/organic_aso_support</a></li>
            </ul>
            <div className="mt-6 rounded-xl border border-emerald-500/20 bg-emerald-500/5 px-4 py-3 text-xs text-emerald-300 text-center">
              {tr.footerPromo}
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-zinc-600">
          <span>{tr.footerCopy}</span>
          <span className="text-center">{tr.footerLegal}</span>
          <div className="flex gap-4">
            <a href="#" className="hover:text-zinc-400 transition-colors">{tr.privacy}</a>
            <a href="#" className="hover:text-zinc-400 transition-colors">{tr.terms}</a>
          </div>
        </div>
      </footer>

      <style jsx>{`
        .testimonials-track {
          animation: scrollX 45s linear infinite;
        }
        .testimonials-track:hover {
          animation-play-state: paused;
        }
        @keyframes scrollX {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </main>
  );
}
