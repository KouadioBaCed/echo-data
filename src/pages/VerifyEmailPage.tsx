import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, CheckCircle, RefreshCw, ArrowLeft, Loader2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function VerifyEmailPage() {
  const { currentUser, sendVerificationEmail, refreshUser, logout } = useAuth();
  const [loading, setLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [cooldown, setCooldown] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    if (!currentUser) {
      navigate('/login');
    } else if (currentUser.emailVerified) {
      navigate('/dashboard');
    }
  }, [currentUser, navigate]);

  useEffect(() => {
    if (cooldown > 0) {
      const timer = setTimeout(() => setCooldown(cooldown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [cooldown]);

  const handleCheckVerification = async () => {
    setLoading(true);
    setError('');
    setMessage('');

    try {
      await refreshUser();
      if (currentUser?.emailVerified) {
        setMessage('Email vérifié avec succès !');
        setTimeout(() => navigate('/dashboard'), 1500);
      } else {
        setError("L'email n'est pas encore vérifié. Vérifiez votre boîte de réception.");
      }
    } catch (err) {
      setError('Erreur lors de la vérification. Veuillez réessayer.');
    }

    setLoading(false);
  };

  const handleResendEmail = async () => {
    if (cooldown > 0) return;

    setResendLoading(true);
    setError('');
    setMessage('');

    try {
      await sendVerificationEmail();
      setMessage('Email de vérification renvoyé !');
      setCooldown(60);
    } catch (err: any) {
      if (err.code === 'auth/too-many-requests') {
        setError('Trop de tentatives. Veuillez patienter quelques minutes.');
      } else {
        setError("Erreur lors de l'envoi de l'email.");
      }
    }

    setResendLoading(false);
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  if (!currentUser) {
    return null;
  }

  return (
    <div className="min-h-screen auth-page flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        <Link
          to="/"
          className="inline-flex items-center text-brand-muted hover:text-brand-accent mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Retour au site
        </Link>

        <div className="auth-card p-6 sm:p-9 text-center">
          <div className="w-20 h-20 bg-teal-400/15 rounded-full flex items-center justify-center mx-auto mb-6">
            <Mail className="w-10 h-10 text-brand-accent" />
          </div>

          <h1 className="text-2xl font-bold text-brand-fg mb-2">
            Vérification de l'email
          </h1>
          <p className="text-brand-muted mb-6">
            Un email de vérification a été envoyé à{' '}
            <strong className="text-brand-accent">{currentUser.email}</strong>
          </p>

          <div className="bg-brand-night rounded-lg p-4 mb-6">
            <h3 className="font-medium text-brand-fg mb-2">Instructions :</h3>
            <ol className="text-sm text-brand-muted text-left space-y-2">
              <li>1. Ouvrez votre boîte email</li>
              <li>2. Cherchez l'email de EchoData</li>
              <li>3. Cliquez sur le lien de vérification</li>
              <li>4. Revenez ici et cliquez sur "Vérifier"</li>
            </ol>
          </div>

          {message && (
            <div className="bg-green-500/10 border border-green-500/30 text-green-400 px-4 py-3 rounded-lg mb-4 flex items-center justify-center">
              <CheckCircle className="w-5 h-5 mr-2" />
              {message}
            </div>
          )}

          {error && (
            <div className="bg-red-500/10 border border-red-500/30 text-red-400 px-4 py-3 rounded-lg mb-4 text-sm">
              <span>{error}</span>
            </div>
          )}

          <div className="space-y-3">
            <button
              onClick={handleCheckVerification}
              disabled={loading}
              className="w-full btn-brand py-3.5 shadow-[0_0_25px_rgba(0,229,255,0.3)] disabled:opacity-50 flex items-center justify-center"
            >
              {loading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  <CheckCircle className="w-5 h-5 mr-2" />
                  <span>J'ai vérifié mon email</span>
                </>
              )}
            </button>

            <button
              onClick={handleResendEmail}
              disabled={resendLoading || cooldown > 0}
              className="w-full border border-brand-line text-brand-fg py-3.5 rounded-xl font-semibold font-display hover:border-teal-400/60 hover:text-brand-accent transition-all duration-300 disabled:opacity-50 flex items-center justify-center"
            >
              {resendLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : cooldown > 0 ? (
                `Renvoyer dans ${cooldown}s`
              ) : (
                <>
                  <RefreshCw className="w-5 h-5 mr-2" />
                  Renvoyer l'email
                </>
              )}
            </button>
          </div>

          <div className="mt-6 pt-6 border-t border-brand-line">
            <p className="text-sm text-brand-muted mb-3">
              Mauvaise adresse email ?
            </p>
            <button
              onClick={handleLogout}
              className="text-brand-accent hover:underline font-medium text-sm"
            >
              Se déconnecter et réessayer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
