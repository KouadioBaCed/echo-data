import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, User, ArrowLeft, Loader2, MessageCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import ThemeToggle from '../components/ThemeToggle';
import HeroBackground from '../components/HeroBackground';

type AuthMode = 'login' | 'register';

export default function LoginPage() {
  const [mode, setMode] = useState<AuthMode>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [verificationSent, setVerificationSent] = useState(false);

  const { signup, login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (mode === 'register' && password !== confirmPassword) {
      return setError('Les mots de passe ne correspondent pas');
    }

    const whatsappClean = whatsapp.replace(/[^\d+]/g, '');
    if (mode === 'register' && whatsappClean.replace(/\D/g, '').length < 8) {
      return setError('Veuillez saisir un numéro WhatsApp valide (avec l\'indicatif, ex. +225)');
    }

    if (password.length < 6) {
      return setError('Le mot de passe doit contenir au moins 6 caractères');
    }

    setLoading(true);

    try {
      if (mode === 'register') {
        await signup(email, password, whatsappClean);
        setVerificationSent(true);
      } else {
        await login(email, password);
        navigate('/dashboard');
      }
    } catch (err: any) {
      console.error("[Auth] Erreur Firebase :", err?.code, err?.message);
      console.error(err);
      switch (err.code) {
        case 'auth/email-already-in-use':
          setError('Cet email est déjà utilisé');
          break;
        case 'auth/invalid-email':
          setError('Email invalide');
          break;
        case 'auth/user-not-found':
          setError('Aucun compte trouvé avec cet email');
          break;
        case 'auth/wrong-password':
          setError('Mot de passe incorrect');
          break;
        case 'auth/invalid-credential':
          setError('Email ou mot de passe incorrect');
          break;
        default:
          setError('Une erreur est survenue. Veuillez réessayer.');
      }
    }

    setLoading(false);
  };

  if (verificationSent) {
    return (
      <div className="min-h-screen auth-page flex items-center justify-center px-4">
        <div className="max-w-md w-full auth-card p-6 sm:p-8 text-center">
          <div className="w-16 h-16 bg-teal-400/15 rounded-full flex items-center justify-center mx-auto mb-6">
            <Mail className="w-8 h-8 text-brand-accent" />
          </div>
          <h2 className="text-2xl font-bold text-brand-fg mb-4">
            Vérifiez votre email
          </h2>
          <p className="text-brand-muted mb-6">
            Un email de vérification a été envoyé à <strong>{email}</strong>.
            Cliquez sur le lien dans l'email pour activer votre compte.
          </p>
          <button
            onClick={() => navigate('/verify-email')}
            className="w-full btn-brand py-3.5 shadow-[0_0_25px_rgba(0,229,255,0.3)]"
          >
            <span>J'ai vérifié mon email</span>
          </button>
          <p className="text-sm text-brand-muted mt-4">
            Vous n'avez pas reçu l'email ?{' '}
            <button
              onClick={() => navigate('/verify-email')}
              className="text-brand-accent hover:underline font-medium"
            >
              Renvoyer
            </button>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex auth-page">
      {/* Panneau de marque */}
      <aside className="theme-dark hidden lg:flex relative w-[46%] overflow-hidden hero-bg flex-col justify-between p-12">
        <HeroBackground />
        <div className="hero-scan"></div>
        <img src="/logos/echodata-nav@3x.png" alt="EchoData" className="relative z-10 h-12 w-auto self-start" />
        <div className="relative z-10 max-w-md">
          <h2 className="text-4xl xl:text-5xl font-extrabold text-white leading-[1.1] tracking-tight mb-5">
            Data & IA au service de vos <span className="text-gradient">Décisions</span>
          </h2>
          <p className="text-[#C5D3E6] text-lg leading-relaxed">
            EchoData conçoit et déploie des solutions data sur-mesure
            (tableaux de bord, modèles prédictifs, pipelines) et forme vos équipes.
          </p>
        </div>
        <p className="relative z-10 text-sm text-brand-muted">© {new Date().getFullYear()} <span className="text-brand-cyan font-semibold">EchoData</span>. Tous droits réservés.</p>
      </aside>

      {/* Formulaire */}
      <div className="flex-1 flex items-center justify-center px-4 py-10 sm:py-12">
      <div className="max-w-md w-full">
        <div className="flex items-center justify-between mb-8">
          <Link
            to="/"
            className="inline-flex items-center text-sm font-display font-semibold text-brand-muted hover:text-brand-accent transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Retour au site
          </Link>
          <ThemeToggle />
        </div>

        <div className="auth-card p-6 sm:p-9">
          <div className="text-center mb-7">
            <img
              src="/logos/echodata-nav@2x.png"
              srcSet="/logos/echodata-nav@2x.png 2x, /logos/echodata-nav@3x.png 3x"
              alt="EchoData Logo"
              className="h-10 sm:h-11 w-auto max-w-full object-contain mx-auto mb-6 lg:hidden drop-shadow-[0_1px_1.5px_rgba(8,13,28,0.45)] dark:drop-shadow-none"
            />
            <div className="grid grid-cols-2 p-1 rounded-xl bg-brand-navy/70 border border-brand-line mb-7 font-display text-sm font-semibold">
              {(['login', 'register'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => { setMode(m); setError(''); }}
                  className={`py-2.5 rounded-lg transition-all duration-300 ${mode === m ? 'bg-brand-gradient text-white shadow-[0_0_20px_rgba(0,229,255,0.3)]' : 'text-brand-muted hover:text-brand-fg'}`}
                >
                  <span>{m === 'login' ? 'Se connecter' : "S'inscrire"}</span>
                </button>
              ))}
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-brand-fg tracking-tight">
              <span>{mode === 'login' ? 'Connexion' : 'Créer un compte'}</span>
            </h1>
            <p className="text-brand-muted mt-2">
              <span>{mode === 'login'
                ? 'Accédez à votre espace personnel'
                : 'Rejoignez EchoData dès maintenant'}</span>
            </p>
          </div>

          {error && (
            <div className="bg-red-500/10 border border-red-500/30 text-red-500 dark:text-red-300 px-4 py-3 rounded-xl mb-6 text-sm">
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-bold font-display text-brand-fg mb-2">
                Email
              </label>
              <div className="relative">
                <Mail className="field-icon top-1/2 -translate-y-1/2 w-5 h-5" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="field"
                  placeholder="votre@email.com"
                />
              </div>
            </div>

            {mode === 'register' && (
              <div>
                <label htmlFor="whatsapp" className="block text-sm font-bold font-display text-brand-fg mb-2">
                  Numéro WhatsApp *
                </label>
                <div className="relative">
                  <MessageCircle className="field-icon top-1/2 -translate-y-1/2 w-5 h-5" />
                  <input
                    id="whatsapp"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    required
                    className="field"
                    placeholder="+225 07 XX XX XX XX"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-sm font-bold font-display text-brand-fg mb-2">
                Mot de passe
              </label>
              <div className="relative">
                <Lock className="field-icon top-1/2 -translate-y-1/2 w-5 h-5" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="field pr-12"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-muted hover:text-brand-accent transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {mode === 'register' && (
              <div>
                <label className="block text-sm font-bold font-display text-brand-fg mb-2">
                  Confirmer le mot de passe
                </label>
                <div className="relative">
                  <Lock className="field-icon top-1/2 -translate-y-1/2 w-5 h-5" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                    className="field"
                    placeholder="••••••••"
                  />
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full btn-brand py-3.5 shadow-[0_0_25px_rgba(0,229,255,0.3)] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            >
              {loading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  <User className="w-5 h-5 mr-2" />
                  <span>{mode === 'login' ? 'Se connecter' : "S'inscrire"}</span>
                </>
              )}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-brand-muted">
              <span>{mode === 'login' ? "Pas encore de compte ?" : "Déjà un compte ?"}</span>
              <button
                onClick={() => {
                  setMode(mode === 'login' ? 'register' : 'login');
                  setError('');
                }}
                className="text-brand-accent hover:underline font-medium ml-1"
              >
                <span>{mode === 'login' ? "S'inscrire" : "Se connecter"}</span>
              </button>
            </p>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
}
