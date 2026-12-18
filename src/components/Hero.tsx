import { ArrowRight, ArrowDown, ArrowUpRight, Database, Users, Brain, } from 'lucide-react';
import HeroBackground from './HeroBackground';

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="accueil" className="theme-dark relative pt-28 sm:pt-32 pb-20 sm:pb-24 min-h-screen flex items-center overflow-hidden">
      {/* Image de fond avec overlay */}
      <div className="absolute inset-0 z-0 hero-bg">
        <img
          src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1280&h=720&fit=crop&q=60"
          alt="Data Analytics Background"
          decoding="async"
          className="w-full h-full object-cover opacity-[0.06] mix-blend-screen"
        />
        <svg className="hero-waves" viewBox="0 0 1440 900" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="hw1" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0" stopColor="#2563EB" stopOpacity="0" />
              <stop offset=".5" stopColor="#079DEB" stopOpacity=".9" />
              <stop offset="1" stopColor="#00E5FF" stopOpacity=".6" />
            </linearGradient>
            <linearGradient id="hwFill" x1="0" x2="1" y1="1" y2="0">
              <stop offset="0" stopColor="#2563EB" stopOpacity=".55" />
              <stop offset="1" stopColor="#079DEB" stopOpacity=".15" />
            </linearGradient>
            <filter id="hwGlow"><feGaussianBlur stdDeviation="6" /></filter>
          </defs>
          <path className="hw-fill" d="M0 900 L0 760 C 300 820 620 640 900 560 C 1150 490 1300 260 1440 60 L1440 900 Z" fill="url(#hwFill)" />
          <g className="hw-lines" fill="none" stroke="url(#hw1)">
            <path d="M-40 720 C 320 800 640 620 920 540 C 1160 470 1310 250 1480 40" strokeWidth="3" filter="url(#hwGlow)" />
            <path d="M-40 720 C 320 800 640 620 920 540 C 1160 470 1310 250 1480 40" strokeWidth="1.5" />
            <path d="M-40 790 C 360 860 700 700 980 640 C 1210 590 1340 420 1480 230" strokeWidth="1" opacity=".6" />
            <path d="M-40 640 C 260 700 560 560 860 470 C 1100 400 1280 180 1480 -20" strokeWidth="1" opacity=".35" />
          </g>
        </svg>
        <HeroBackground />
        <div className="hero-scan"></div>
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-deep to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Texte principal */}
          <div className="space-y-6 sm:space-y-8 text-center lg:text-left">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-white leading-[1.05] tracking-tight animate-fade-in">
              Data & IA au service de vos{' '}
              <span className="relative inline-block text-gradient pb-2">Décisions<svg className="absolute left-0 -bottom-1 w-full h-3" viewBox="0 0 300 12" preserveAspectRatio="none" aria-hidden="true"><path d="M2 9 C 80 2 200 2 298 7" fill="none" stroke="url(#ul)" strokeWidth="3" strokeLinecap="round" /><defs><linearGradient id="ul" x1="0" x2="1"><stop offset="0" stopColor="#00E5FF" /><stop offset="1" stopColor="#2563EB" stopOpacity=".2" /></linearGradient></defs></svg></span>
            </h1>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-[#C5D3E6] leading-relaxed max-w-xl mx-auto lg:mx-0">
              EchoData conçoit et déploie des solutions data sur-mesure
              (tableaux de bord, modèles prédictifs, pipelines) et forme vos équipes.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-2 sm:pt-4 justify-center lg:justify-start">
              <button
                onClick={() => scrollToSection('formation')}
                className="group btn-brand shadow-[0_0_30px_rgba(0,229,255,0.35)] px-6 sm:px-8 py-3 sm:py-4 flex items-center justify-center gap-2 font-bold text-base sm:text-lg"
              >
                Découvrir nos formations
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform sm:w-5 sm:h-5" />
              </button>
              <button
                onClick={() => scrollToSection('services')}
                className="border border-white/60 bg-transparent text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl hover:bg-white/10 backdrop-blur-md transition-all duration-300 font-semibold text-base sm:text-lg hover:border-teal-400/60 hover:-translate-y-0.5"
              >
                Nos services
              </button>
            </div>
          </div>

          {/* Cartes */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4 sm:gap-6 mt-8 lg:mt-0">
            <div className="group hero-card relative overflow-hidden backdrop-blur-xl p-5 sm:p-6 lg:p-8">
              <div className="data-bars" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span></div>
              <div className="w-12 h-12 sm:w-14 sm:h-14 neon-icon rounded-xl flex items-center justify-center mb-3 sm:mb-4 group-hover:rotate-6 transition-transform">
                <Database className="text-brand-cyan w-6 h-6 sm:w-7 sm:h-7" />
              </div>
              <h3 className="font-bold text-brand-fg mb-2 text-base sm:text-lg">Data Science</h3>
              <p className="text-brand-muted text-xs sm:text-sm leading-relaxed">
                Obtenir des compétences clés en analyse et intelligence artificielle
              </p>
            </div>
            <div className="group hero-card relative overflow-hidden backdrop-blur-xl p-5 sm:p-6 lg:p-8">
              <div className="data-nodes" aria-hidden="true"><span></span><span></span><span></span><span></span></div>
              <div className="w-12 h-12 sm:w-14 sm:h-14 neon-icon rounded-xl flex items-center justify-center mb-3 sm:mb-4 group-hover:rotate-6 transition-transform">
                <Users className="text-brand-cyan w-6 h-6 sm:w-7 sm:h-7" />
              </div>
              <h3 className="font-bold text-brand-fg mb-2 text-base sm:text-lg">Préparation Académique</h3>
              <p className="text-brand-muted text-xs sm:text-sm leading-relaxed">
                Parcours d'accès aux écoles d'excellence
              </p>
            </div>
            <div className="group hero-card relative overflow-hidden backdrop-blur-xl p-5 sm:p-6 lg:p-8">
              <ArrowUpRight className="data-arrow" aria-hidden="true" />
              <div className="w-12 h-12 sm:w-14 sm:h-14 neon-icon rounded-xl flex items-center justify-center mb-3 sm:mb-4 group-hover:rotate-6 transition-transform">
                <Brain className="text-brand-cyan w-6 h-6 sm:w-7 sm:h-7" />
              </div>
              <h3 className="font-bold text-brand-fg mb-2 text-base sm:text-lg">Projets Data</h3>
              <p className="text-brand-muted text-xs sm:text-sm leading-relaxed">
                Nous concevons et déployons vos solutions data
              </p>
            </div>
          </div>
        </div>
      </div>

      <button
        onClick={() => scrollToSection('formation')}
        aria-label="Défiler vers la suite"
        className="hidden sm:flex absolute bottom-6 left-1/2 -translate-x-1/2 z-10 w-9 h-14 rounded-full border border-white/50 items-start justify-center pt-3 text-white/80 hover:text-brand-cyan hover:border-brand-cyan transition-colors"
      >
        <ArrowDown size={16} className="animate-bounce" />
      </button>
    </section>
  );
}
