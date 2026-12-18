import { Send, CheckCircle, AlertCircle, ChevronDown, LayoutGrid, Mail, MessageCircle, Phone, User } from 'lucide-react';
import { useState } from 'react';
import { contactService } from '../config/firebase';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    const result = await contactService.saveMessage({
      name: formData.name,
      email: formData.email,
      phone: formData.phone || undefined,
      subject: formData.subject,
      message: formData.message
    });

    if (result) {
      setSubmitStatus('success');
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    } else {
      setSubmitStatus('error');
    }

    setIsSubmitting(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="theme-dark relative py-12 sm:py-16 lg:py-24 overflow-hidden">
      {/* Fond : globe de données, réseau, vagues */}
      <div className="absolute inset-0 z-0 hero-bg" aria-hidden="true">
        <img
          loading="lazy"
          decoding="async"
          src="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=1280&h=720&fit=crop&q=60"
          alt="Contact Background"
          className="w-full h-full object-cover opacity-[0.05] mix-blend-screen"
        />
        <div className="data-globe hidden md:block">
          <div className="globe-orbit"></div>
          <div className="globe-orbit globe-orbit-2"></div>
        </div>
        <div className="dot-pattern absolute top-24 right-10 w-56 h-72 opacity-60 hidden md:block"></div>
        <div className="contact-wave contact-wave-l"></div>
        <div className="contact-wave contact-wave-r"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-12">
          <div className="flex items-center justify-center gap-4 sm:gap-6 mb-4">
            <span className="h-px w-12 sm:w-48 bg-gradient-to-r from-transparent to-teal-400/70"></span>
            <span className="inline-flex items-center gap-2 border border-teal-400/40 bg-cyan-600/25 text-white px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold font-display tracking-wide shadow-[0_0_20px_rgba(0,229,255,0.2)]">
              <Mail size={15} className="text-brand-cyan" />
              CONTACTEZ-NOUS
            </span>
            <span className="h-px w-12 sm:w-48 bg-gradient-to-l from-transparent to-teal-400/70"></span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-extrabold text-white mb-4 sm:mb-6 leading-tight tracking-tight px-2">
            Parlons de votre <span className="text-gradient">projet</span>
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-[#C5D3E6] max-w-3xl mx-auto leading-relaxed px-2">
            Une question sur nos formations ou services ? Notre équipe est à votre écoute
            pour vous accompagner dans votre projet.
          </p>
        </div>

        <div className="flex justify-center">
          {/* <div>
            <div className="space-y-6 mb-8">
              <div className="group bg-brand-card/70 backdrop-blur-md rounded-2xl p-6 sm:p-8 border border-brand-line hover:border-teal-400/40 hover:shadow-glow transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-start gap-5">
                  <div className="w-16 h-16 bg-brand-gradient rounded-2xl flex items-center justify-center flex-shrink-0 shadow-xl group-hover:rotate-6 transition-transform">
                    <Phone className="text-white" size={28} />
                  </div>
                  <div>
                    <h3 className="font-bold text-white mb-3 text-lg">Téléphone</h3>
                    <p className="text-brand-muted text-base">+225 07 19 23 10 74</p>
                  </div>
                </div>
              </div>

              <div className="group bg-brand-card/70 backdrop-blur-md rounded-2xl p-6 sm:p-8 border border-brand-line hover:border-teal-400/40 hover:shadow-glow transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-start gap-5">
                  <div className="w-16 h-16 bg-brand-gradient rounded-2xl flex items-center justify-center flex-shrink-0 shadow-xl group-hover:rotate-6 transition-transform">
                    <Mail className="text-white" size={28} />
                  </div>
                  <div>
                    <h3 className="font-bold text-white mb-3 text-lg">Email</h3>
                    <p className="text-brand-muted text-base">contact@echodata.ci</p>
                    <p className="text-brand-muted text-base">formation@echodata.ci</p>
                  </div>
                </div>
              </div>

              <div className="group bg-brand-card/70 backdrop-blur-md rounded-2xl p-6 sm:p-8 border border-brand-line hover:border-teal-400/40 hover:shadow-glow transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-start gap-5">
                  <div className="w-16 h-16 bg-brand-gradient rounded-2xl flex items-center justify-center flex-shrink-0 shadow-xl group-hover:rotate-6 transition-transform">
                    <MapPin className="text-white" size={28} />
                  </div>
                  <div>
                    <h3 className="font-bold text-white mb-3 text-lg">Adresse</h3>
                    <p className="text-brand-muted text-base">Abidjan, Cocody</p>
                    <p className="text-brand-muted text-base">Côte d'Ivoire</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative overflow-hidden bg-brand-gradient rounded-3xl p-6 sm:p-10 text-brand-fg shadow-glow border border-white/20">
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/20 rounded-full blur-3xl"></div>
              <div className="relative">
                <h3 className="text-3xl font-extrabold mb-6 text-white drop-shadow-lg">Horaires d'ouverture</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center pb-4 border-b-2 border-white/30">
                    <span className="text-white font-medium text-lg">Lundi - Vendredi</span>
                    <span className="font-bold text-white text-lg">8h00 - 18h00</span>
                  </div>
                  <div className="flex justify-between items-center pb-4 border-b-2 border-white/30">
                    <span className="text-white font-medium text-lg">Samedi</span>
                    <span className="font-bold text-white text-lg">9h00 - 14h00</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-white font-medium text-lg">Dimanche</span>
                    <span className="font-bold text-white text-lg">Fermé</span>
                  </div>
                </div>
              </div>
            </div>
          </div> */}

          <div className="contact-card w-full max-w-xl p-5 sm:p-8 lg:p-10">
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
              <div>
                <label htmlFor="name" className="block text-sm font-bold text-white font-display mb-2">
                  Nom complet *
                </label>
                <div className="relative">
                  <User className="field-icon top-1/2 -translate-y-1/2" size={18} />
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="field"
                  placeholder="Votre nom"
                />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-bold text-white font-display mb-2">
                  Email *
                </label>
                <div className="relative">
                  <Mail className="field-icon top-1/2 -translate-y-1/2" size={18} />
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="field"
                  placeholder="votre@email.com"
                />
                </div>
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-bold text-white font-display mb-2">
                  Téléphone
                </label>
                <div className="relative">
                  <Phone className="field-icon top-1/2 -translate-y-1/2" size={18} />
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="field"
                  placeholder="+225 XX XX XX XX XX"
                />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-bold text-white font-display mb-2">
                  Sujet *
                </label>
                <div className="relative">
                  <LayoutGrid className="field-icon top-1/2 -translate-y-1/2" size={18} />
                <select
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="field appearance-none pr-11 cursor-pointer"
                >
                  <option value="">Sélectionnez un sujet</option>
                  <option value="formation-inphb">Formation INPHB</option>
                  <option value="formation-data">Formation Data Analytics</option>
                  <option value="services">Services digitaux</option>
                  <option value="partenariat">Partenariat</option>
                  <option value="autre">Autre</option>
                </select>
                  <ChevronDown className="field-chevron" size={18} />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-bold text-white font-display mb-2">
                  Message *
                </label>
                <div className="relative">
                  <MessageCircle className="field-icon top-4" size={18} />
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="field resize-y min-h-[110px]"
                  placeholder="Décrivez votre besoin..."
                />
                </div>
              </div>

              {submitStatus === 'success' && (
                <div className="flex items-center gap-2 p-4 bg-green-500/10 border border-green-500/30 rounded-xl text-green-300">
                  <CheckCircle className="w-5 h-5 flex-shrink-0" />
                  <p className="text-sm font-medium">Votre message a été envoyé avec succès ! Nous vous répondrons dans les plus brefs délais.</p>
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="flex items-center gap-2 p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-red-300">
                  <AlertCircle className="w-5 h-5 flex-shrink-0" />
                  <p className="text-sm font-medium">Une erreur est survenue. Veuillez réessayer plus tard.</p>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full btn-brand py-3.5 sm:py-4 rounded-2xl flex items-center justify-center gap-2 sm:gap-3 shadow-[0_0_30px_rgba(0,229,255,0.35)] text-sm sm:text-base disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    Envoi en cours...
                  </>
                ) : (
                  <>
                    Envoyer le message
                    <Send className="w-4 h-4 sm:w-5 sm:h-5" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
