import { BarChart3, Brain, Check, Cloud, Code, Database, LayoutGrid, LineChart } from 'lucide-react';


export default function Services() {
  const services = [
    {
      icon: Database,
      title: 'Analyse & traitement des données',
      description: 'Nous Explorons, nettoyons et analysons vos données pour en extraire des informations pertinentes.',
      features: ['Analyse exploratoire (EDA)', 'Gestion des données manquantes / anomalies', 'Statistiques descriptives et inférentielles'],
      image: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=600&h=400&fit=crop'
    },
    {
      icon: BarChart3,
      title: 'Cybersécurité & Protection des Données',
      description: 'Nous sécurisons vos systèmes et vos données contre les risques numériques et les accès non autorisés.',
      features: ['Audit de sécurité des systèmes', 'Protection des données sensibles', 'Bonnes pratiques et sensibilisation des équipes'],
      image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&h=400&fit=crop'
    },
    {
      icon: Brain,
      title: 'Machine Learning',
      description: 'Nous développons et déployons des modèles de machine learning pour automatiser vos décisions.',
      features: ['Modélisation supervisée & non supervisée (classification, régression, clustering, réduction de dimension)', 'Évaluation des modèles (métriques, validation croisée)', 'Déploiement de modèles'],
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop'
    },
    {
      icon: LineChart,
      title: 'Business Intelligence',
      description: 'Solutions complètes de BI pour piloter votre activité avec des données en temps réel.',
      features: ['Power BI & Tableau', 'KPIs personnalisés', 'Reporting automatisé'],
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop'
    },
    {
      icon: Cloud,
      title: 'Data Engineering',
      description: 'Nous construisons des pipelines de données robustes et scalables pour gérer vos flux de données.',
      features: ['Orchestration de pipelines : Airflow', 'Traitement de données à grande échelle : Spark, Databricks', 'Gestion des données : Data Lakes, Data Warehouses (BigQuery, Snowflake, Redshift)'],
      image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&h=400&fit=crop'
    },
    {
      icon: Code,
      title: 'Développement Web',
      description: 'Nous créons des applications web modernes et performantes pour digitaliser votre activité.',
      features: ['Applications sur mesure', 'APIs REST', 'Interfaces utilisateur'],
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&h=400&fit=crop'
    }
  ];

  return (
    <section id="services" className="training-bg relative overflow-hidden py-16 sm:py-20 lg:py-24">
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute -top-24 -left-32 w-[32rem] h-[20rem] rounded-full bg-teal-400/15 dark:bg-teal-400/10 blur-3xl"></div>
        <div className="absolute -bottom-32 -right-24 w-[32rem] h-[26rem] rounded-full bg-cyan-500/15 dark:bg-cyan-600/15 blur-3xl"></div>
        <div className="dot-pattern absolute top-6 right-6 w-48 h-40 hidden md:block"></div>
        <div className="dot-pattern absolute top-1/4 left-2 w-28 h-40 hidden md:block"></div>
        <div className="dot-pattern absolute bottom-10 right-4 w-32 h-40 hidden md:block"></div>
        <div className="float-tile absolute top-[52%] left-[2%] w-14 h-14 hidden lg:block [animation-delay:1s]"></div>
        <div className="float-tile absolute top-[18%] right-[6%] w-10 h-10 hidden lg:block [animation-delay:2s]"></div>
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-14">
          <div className="flex items-center justify-center gap-4 sm:gap-6 mb-4">
            <span className="h-px w-12 sm:w-44 bg-gradient-to-r from-transparent to-cyan-600"></span>
            <span className="inline-flex items-center gap-2 bg-teal-400/20 dark:bg-teal-400/10 dark:border dark:border-teal-400/30 text-cyan-700 dark:text-brand-cyan px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold font-display tracking-wide">
              <LayoutGrid size={15} />
              NOS SERVICES
            </span>
            <span className="h-px w-12 sm:w-44 bg-gradient-to-l from-transparent to-cyan-600"></span>
          </div>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl xl:text-6xl font-extrabold text-brand-fg mb-4 tracking-tight px-2">
            Nos Services <span className="text-gradient">Digitaux</span>
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-brand-muted max-w-2xl mx-auto leading-relaxed px-2">
            Nous proposons un accompagnement complet pour la digitalisation de votre projet
            à travers des solutions data.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="service-card group relative flex flex-col bg-brand-card rounded-3xl overflow-hidden border border-white/80 dark:border-brand-line shadow-[0_20px_50px_-25px_rgba(37,99,235,0.35)] hover:shadow-[0_28px_60px_-20px_rgba(37,99,235,0.5)] dark:hover:border-teal-400/40 transition-all duration-500 hover:-translate-y-1.5"
              >
                {/* Image */}
                <div className="relative h-36 sm:h-40 overflow-hidden">
                  <img
                    loading="lazy"
                    decoding="async"
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-deep/40 to-transparent"></div>
                  <div className="neon-icon absolute top-3 right-3 sm:top-4 sm:right-4 w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center">
                    <Icon className="text-brand-cyan w-6 h-6 sm:w-7 sm:h-7" />
                  </div>
                </div>

                <div className="relative -mt-5 flex-1 bg-brand-card rounded-t-3xl px-5 sm:px-6 pt-5 sm:pt-6 pb-8">
                  <h3 className="text-lg sm:text-xl lg:text-[1.35rem] font-extrabold text-brand-fg mb-2 leading-snug tracking-tight group-hover:text-cyan-600 dark:group-hover:text-brand-cyan transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-sm sm:text-[0.95rem] text-brand-muted mb-4 leading-relaxed">
                    {service.description}
                  </p>

                  <ul className="space-y-2.5">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="text-xs sm:text-sm text-brand-light flex items-start gap-2.5">
                        <span className="mt-0.5 flex-shrink-0 w-[18px] h-[18px] rounded-full bg-brand-gradient flex items-center justify-center shadow-[0_2px_6px_rgba(37,99,235,0.4)]">
                          <Check size={11} strokeWidth={3} className="text-white" />
                        </span>
                        <span className="font-medium">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="corner-wave" aria-hidden="true"></div>
              </div>
            );
          })}
        </div>

        {/* <div className="mt-20 bg-brand-card rounded-3xl overflow-hidden shadow-2xl border border-brand-line">
          <div className="grid md:grid-cols-2 gap-0 items-center">
            <div className="p-12 lg:p-16">
              <h3 className="text-4xl md:text-5xl font-extrabold text-brand-fg mb-6 leading-tight">
                Pourquoi choisir <span className="text-gradient">EchoData</span> ?
              </h3>
              <p className="text-lg text-brand-muted mb-8 leading-relaxed">
                Nous combinons expertise technique, innovation et approche personnalisée pour
                offrir des solutions qui répondent précisément à vos besoins.
              </p>
              <ul className="space-y-6">
                <li className="flex items-start gap-4 group hover:translate-x-2 transition-transform">
                  <div className="w-12 h-12 bg-brand-gradient rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform">
                    <div className="w-3 h-3 bg-brand-card rounded-full"></div>
                  </div>
                  <div>
                    <div className="font-bold text-brand-fg mb-2 text-lg">Expertise Locale</div>
                    <div className="text-brand-muted">Connaissance approfondie du marché ivoirien et africain</div>
                  </div>
                </li>
                <li className="flex items-start gap-4 group hover:translate-x-2 transition-transform">
                  <div className="w-12 h-12 bg-brand-gradient rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform">
                    <div className="w-3 h-3 bg-brand-card rounded-full"></div>
                  </div>
                  <div>
                    <div className="font-bold text-brand-fg mb-2 text-lg">Technologies Modernes</div>
                    <div className="text-brand-muted">Utilisation des dernières innovations technologiques</div>
                  </div>
                </li>
                <li className="flex items-start gap-4 group hover:translate-x-2 transition-transform">
                  <div className="w-12 h-12 bg-brand-gradient rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform">
                    <div className="w-3 h-3 bg-brand-card rounded-full"></div>
                  </div>
                  <div>
                    <div className="font-bold text-brand-fg mb-2 text-lg">Accompagnement Continu</div>
                    <div className="text-brand-muted">Support et maintenance pour garantir votre succès</div>
                  </div>
                </li>
              </ul>
            </div>

            <div className="relative h-full min-h-[500px] overflow-hidden">
              <img
                loading="lazy"
                decoding="async"
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop"
                alt="Team collaboration"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-teal-600/95 via-cyan-600/95 to-sky-600/95 flex items-center justify-center p-12">
                <div className="text-white text-center">
                  <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-full mx-auto mb-6 flex items-center justify-center">
                    <div className="w-10 h-10 bg-brand-card rounded-full"></div>
                  </div>
                  <h4 className="text-3xl md:text-4xl font-extrabold mb-6">Démarrez votre projet</h4>
                  <p className="mb-10 text-white/95 text-lg max-w-md mx-auto">
                    Discutons de vos besoins et trouvons ensemble la solution idéale pour votre entreprise.
                  </p>
                  <button className="bg-brand-card text-brand-accent py-4 px-10 rounded-xl hover:bg-white/5 transition-all font-bold shadow-2xl hover:scale-105 transform duration-300 text-lg">
                    Demander un devis gratuit
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div> */}
      </div>
    </section>
  );
}
