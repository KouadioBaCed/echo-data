import { Clock, Award, Check, ChevronRight, GraduationCap, Users } from 'lucide-react';
import { useNavigate } from 'react-router';

export default function Training() {
  const programs = [
    {
      title: 'Préparation concours International Data Science Institute - INPHB',
      duration: '3 mois',
      level: 'Formation intensive',
      description: 'Formation intensive pour intégrer l’Internationnal Data Science Institute-INPHB',
      image: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=800&h=600&fit=crop',
      features: [
        'Orientation professionnelle',
        'Annales',
        'Correction des anciens sujets',
        'Devoirs',
        'Examens'
      ],
      have_button: true
    },
    {
      title: 'Formation aux compétences clés des métiers de la data',
      duration: '',
      level: 'Tous niveaux',
      description: 'Des outils et méthodes d’analyse de données utilisés en entreprise.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
      features: [
        'Analyse de données pour éclairer les décisions',
        'Tableaux de bord clairs pour le pilotage',
        'Prédiction et automatisation par l’intelligence artificielle',
        'Traitement des données métiers (SQL & Python)',
        'Organisation et fiabilité des données',
        'Reporting et suivi de la performance'
      ],
      have_button: false
    }
  ];
  
  const navigate = useNavigate();



  return (
    <section id="formation" className="training-bg relative overflow-hidden py-16 sm:py-20 lg:py-24">
      {/* Décor */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute -top-24 -left-24 w-[30rem] h-[22rem] rounded-full bg-teal-400/15 dark:bg-teal-400/10 blur-3xl"></div>
        <div className="absolute -bottom-32 -right-24 w-[32rem] h-[24rem] rounded-full bg-cyan-500/15 dark:bg-cyan-600/15 blur-3xl"></div>
        <div className="dot-pattern absolute top-10 right-6 w-40 h-40 hidden md:block"></div>
        <div className="dot-pattern absolute top-1/3 left-4 w-32 h-40 hidden md:block"></div>
        <div className="float-tile absolute top-24 right-[12%] w-10 h-10 hidden lg:block"></div>
        <div className="float-tile absolute top-[45%] left-[5%] w-9 h-9 hidden lg:block [animation-delay:1.5s]"></div>
        <div className="float-tile absolute bottom-24 left-[2%] w-16 h-16 hidden lg:block [animation-delay:.8s]"></div>
        <div className="float-tile absolute top-[38%] right-[2%] w-14 h-14 hidden lg:block [animation-delay:2.2s]"></div>
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-14">
          <div className="flex items-center justify-center gap-4 sm:gap-6 mb-6">
            <span className="h-px w-16 sm:w-48 bg-gradient-to-r from-transparent to-cyan-600"></span>
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-teal-200 via-teal-300 to-teal-400 dark:from-teal-400/30 dark:to-cyan-600/30 dark:border dark:border-teal-400/40 flex items-center justify-center shadow-[0_10px_30px_-5px_rgba(0,229,255,0.55)]">
              <GraduationCap className="text-cyan-900 dark:text-brand-cyan w-8 h-8 sm:w-10 sm:h-10" />
            </div>
            <span className="h-px w-16 sm:w-48 bg-gradient-to-l from-transparent to-cyan-600"></span>
          </div>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-brand-fg mb-4 tracking-tight">
            Parcours de formation et de <span className="text-gradient">préparation</span>
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-brand-muted max-w-2xl mx-auto px-2">
            Des parcours conçus pour allier réussite académique et compétences
            pratiques dans les métiers du digital et de la data.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 mb-10 sm:mb-12 lg:mb-16 items-stretch">
          {programs.map((program, index) => (
            <div
              key={index}
              className="group flex flex-col bg-brand-card rounded-3xl overflow-hidden border border-white/70 dark:border-brand-line shadow-[0_25px_60px_-25px_rgba(37,99,235,0.35)] hover:shadow-[0_30px_70px_-20px_rgba(37,99,235,0.5)] dark:hover:border-teal-400/40 transition-all duration-500 hover:-translate-y-1.5"
            >
              {/* Image de la formation */}
              <div className="relative h-44 sm:h-52 overflow-hidden">
                <img
                  loading="lazy"
                  decoding="async"
                  src={program.image}
                  alt={program.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-deep/90 via-deep/50 to-deep/10"></div>
                <span className="absolute top-4 left-4 sm:top-5 sm:left-6 inline-flex items-center gap-1.5 bg-brand-gradient text-white text-xs sm:text-sm font-semibold font-display px-3 py-1.5 rounded-full shadow-lg">
                  <GraduationCap size={15} />
                  Formation
                </span>
                <div className="absolute bottom-4 sm:bottom-5 left-4 sm:left-6 right-4 sm:right-6">
                  <h3 className="text-lg sm:text-xl lg:text-2xl font-extrabold text-white leading-tight tracking-tight">
                    {program.title}
                  </h3>
                </div>
              </div>

              <div className="flex flex-col flex-1 p-5 sm:p-7">
                <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs sm:text-sm mb-4">
                  {program.duration && (
                    <>
                      <span className="flex items-center gap-1.5 bg-teal-400/15 px-3 py-1.5 rounded-full text-cyan-700 dark:text-brand-cyan font-medium">
                        <Clock size={15} />
                        {program.duration}
                      </span>
                      <span className="text-brand-line">|</span>
                    </>
                  )}
                  <span className="flex items-center gap-1.5 bg-cyan-500/10 px-3 py-1.5 rounded-full text-cyan-600 dark:text-cyan-300 font-medium">
                    {program.duration ? <Users size={15} /> : <Award size={15} />}
                    {program.level}
                  </span>
                </div>

                <p className="text-sm sm:text-base text-brand-light mb-4 leading-relaxed">
                  {program.description}
                </p>

                <ul className="space-y-2.5 mb-6 sm:mb-8">
                  {program.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full bg-brand-gradient flex items-center justify-center shadow-[0_2px_8px_rgba(37,99,235,0.4)]">
                        <Check size={12} strokeWidth={3} className="text-white" />
                      </span>
                      <span className="text-sm sm:text-base text-brand-light">{feature}</span>
                    </li>
                  ))}
                </ul>

                {program.have_button && (
                  <button
                    onClick={() => navigate("/login")}
                    className="mt-auto w-full btn-brand py-3 sm:py-3.5 text-sm sm:text-base inline-flex items-center justify-center gap-2 shadow-[0_10px_25px_-8px_rgba(37,99,235,0.6)]"
                  >
                    S'inscrire maintenant
                    <ChevronRight size={18} className="transition-transform group-hover:translate-x-1" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* <div className="bg-brand-gradient rounded-2xl p-12 text-white">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <BookOpen className="mx-auto mb-4" size={40} />
              <div className="text-4xl font-bold mb-2">500+</div>
              <p className="text-teal-100">Heures de cours</p>
            </div>
            <div>
              <Award className="mx-auto mb-4" size={40} />
              <div className="text-4xl font-bold mb-2">95%</div>
              <p className="text-teal-100">Taux de réussite</p>
            </div>
            <div>
              <GraduationCap className="mx-auto mb-4" size={40} />
              <div className="text-4xl font-bold mb-2">50+</div>
              <p className="text-teal-100">Admis à l'INPHB</p>
            </div>
          </div>
        </div> */}
      </div>
    </section>
  );
}
