import { ChevronRight, GraduationCap, Phone, Settings } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="theme-dark footer-bg text-white relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <svg className="footer-network" viewBox="0 0 300 200" fill="none">
          <g stroke="rgba(0,229,255,0.35)" strokeWidth="0.6">
            <path d="M40 30 L110 55 L180 20 L250 60 L210 120 L130 100 L110 55 M180 20 L210 120 M250 60 L290 15 M130 100 L170 170 L210 120 M250 60 L290 110" />
          </g>
          <g fill="#00E5FF">
            <circle cx="40" cy="30" r="2" /><circle cx="110" cy="55" r="2.5" /><circle cx="180" cy="20" r="2" />
            <circle cx="250" cy="60" r="3" /><circle cx="210" cy="120" r="2.5" /><circle cx="130" cy="100" r="2" />
            <circle cx="290" cy="15" r="2" /><circle cx="170" cy="170" r="2" /><circle cx="290" cy="110" r="2.5" />
          </g>
        </svg>
        <div className="dot-pattern absolute top-0 left-0 w-56 h-64 opacity-50"></div>
        <div className="dot-pattern absolute bottom-16 right-0 w-48 h-48 opacity-40"></div>
        <div className="footer-wave footer-wave-l"></div>
        <div className="footer-wave footer-wave-r"></div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-20 pb-8 relative">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 mb-10 sm:mb-14">
          <div className="sm:col-span-2 lg:col-span-1 flex flex-col items-center sm:items-start lg:pr-10">
            <img
              loading="lazy"
              decoding="async"
              src="/logos/echodata-nav@3x.png"
              alt="EchoData Logo"
              className="h-11 sm:h-14 w-auto mb-4 mt-2"
            />
            {/* <p className="text-brand-muted mb-4 leading-relaxed">
              Votre partenaire de confiance pour la formation et la transformation digitale en Côte d'Ivoire.
            </p> */}
            {/* <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 bg-brand-card rounded-full flex items-center justify-center hover:bg-teal-600 transition-colors"
              >
                <Facebook size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-brand-card rounded-full flex items-center justify-center hover:bg-teal-600 transition-colors"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-brand-card rounded-full flex items-center justify-center hover:bg-teal-600 transition-colors"
              >
                <Twitter size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-brand-card rounded-full flex items-center justify-center hover:bg-teal-600 transition-colors"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://wa.me/2250719231074?text=Bonjour%20EchoData%2C%20je%20souhaite%20avoir%20plus%20d%27informations."
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-brand-card rounded-full flex items-center justify-center hover:bg-green-500 transition-colors"
                aria-label="WhatsApp"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-5 h-5"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              </a>
            </div> */}
          </div>

          <div className="footer-col">
            <h4 className="text-white font-display font-bold text-lg sm:text-xl mb-5 flex items-center gap-3">
              <GraduationCap className="text-brand-cyan drop-shadow-[0_0_6px_rgba(0,229,255,0.7)]" size={24} />
              Formations
            </h4>
            <ul className="space-y-3 text-[#C5D3E6] text-sm sm:text-base">
              <li>
                <a href="#formation" className="footer-link">
                  Préparation concours INPHB
                  <ChevronRight size={15} className="footer-chevron" />
                </a>
              </li>
              <li>
                <a href="#formation" className="footer-link">
                  Analyse des données
                  <ChevronRight size={15} className="footer-chevron" />
                </a>
              </li>
              <li>
                <a href="#formation" className="footer-link">
                  Visualisation
                  <ChevronRight size={15} className="footer-chevron" />
                </a>
              </li>
              <li>
                <a href="#formation" className="footer-link">
                  Machine Learning
                  <ChevronRight size={15} className="footer-chevron" />
                </a>
              </li>
              <li>
                <a href="#formation" className="footer-link">
                  SQL/Python
                  <ChevronRight size={15} className="footer-chevron" />
                </a>
              </li>
              <li>
                <a href="#formation" className="footer-link">
                  Data Engineering
                  <ChevronRight size={15} className="footer-chevron" />
                </a>
              </li>
              <li>
                <a href="#formation" className="footer-link">
                  Business Intelligence
                  <ChevronRight size={15} className="footer-chevron" />
                </a>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="text-white font-display font-bold text-lg sm:text-xl mb-5 flex items-center gap-3">
              <Settings className="text-brand-cyan drop-shadow-[0_0_6px_rgba(0,229,255,0.7)]" size={24} />
              Services
            </h4>
            <ul className="space-y-3 text-[#C5D3E6] text-sm sm:text-base">
              <li>
                <a href="#services" className="footer-link">
                  Analyse & traitement
                  <ChevronRight size={15} className="footer-chevron" />
                </a>
              </li>
              <li>
                <a href="#services" className="footer-link">
                  Visualisation des données
                  <ChevronRight size={15} className="footer-chevron" />
                </a>
              </li>
              <li>
                <a href="#services" className="footer-link">
                  Machine Learning
                  <ChevronRight size={15} className="footer-chevron" />
                </a>
              </li>
              <li>
                <a href="#services" className="footer-link">
                  Business Intelligence
                  <ChevronRight size={15} className="footer-chevron" />
                </a>
              </li>
              <li>
                <a href="#services" className="footer-link">
                  Data Engineering
                  <ChevronRight size={15} className="footer-chevron" />
                </a>
              </li>
              <li>
                <a href="#services" className="footer-link">
                  Développement Web
                  <ChevronRight size={15} className="footer-chevron" />
                </a>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="text-white font-display font-bold text-lg sm:text-xl mb-5 flex items-center gap-3">
              <Phone className="text-brand-cyan drop-shadow-[0_0_6px_rgba(0,229,255,0.7)]" size={24} />
              Contact
            </h4>
            <ul className="space-y-3 text-[#C5D3E6] text-sm sm:text-base">
              <li className="flex items-center gap-2">
                <Phone size={14} className="flex-shrink-0 sm:w-4 sm:h-4" />
                <span>+225 07 19 23 10 74</span>
              </li>
              {/* <li className="flex items-center gap-2">
                <Mail size={14} className="flex-shrink-0 sm:w-4 sm:h-4" />
                <span>contact@echodata.ci</span>
              </li>
              <li className="flex items-start gap-2">
                <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
                <span>Abidjan, Cocody<br />Côte d'Ivoire</span>
              </li> */}
            </ul>
          </div>
        </div>

        <div className="divider-glow footer-divider mb-6 sm:mb-8"></div>
        <div>
          <div className="flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4">
            <p className="text-[#C5D3E6] text-xs sm:text-sm text-center sm:text-left">
              © {currentYear} <span className="text-brand-cyan font-semibold">EchoData</span>. Tous droits réservés.
            </p>
            <div className="footer-legal flex flex-wrap justify-center items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-[#C5D3E6]">
              <a href="#" className="hover:text-brand-accent transition-colors">
                Mentions légales
              </a>
              <a href="#" className="hover:text-brand-accent transition-colors">
                Politique de confidentialité
              </a>
              <a href="#" className="hover:text-brand-accent transition-colors">
                CGV
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
