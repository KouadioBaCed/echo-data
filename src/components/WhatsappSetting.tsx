import { CheckCircle, AlertCircle, Loader2, MessageCircle, Pencil } from 'lucide-react';
import { useEffect, useState } from 'react';
import { profileService } from '../config/firebase';

/** Bloc "Numéro WhatsApp" des paramètres du compte (ajout / modification). */
export default function WhatsappSetting({ userId }: { userId: string }) {
  const [saved, setSaved] = useState('');
  const [value, setValue] = useState('');
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error'; msg: string } | null>(null);

  useEffect(() => {
    profileService.getWhatsapp(userId).then((w) => {
      setSaved(w); setValue(w); setEditing(!w); setLoading(false);
    });
  }, [userId]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const clean = value.replace(/[^\d+]/g, '');
    if (clean.replace(/\D/g, '').length < 8) {
      return setStatus({ type: 'error', msg: "Veuillez saisir un numéro WhatsApp valide (avec l'indicatif, ex. +225)" });
    }
    setSaving(true); setStatus(null);
    const ok = await profileService.updateWhatsapp(userId, clean);
    setSaving(false);
    if (ok) {
      setSaved(clean); setValue(clean); setEditing(false);
      setStatus({ type: 'success', msg: 'Numéro WhatsApp enregistré.' });
    } else {
      setStatus({ type: 'error', msg: 'Une erreur est survenue. Veuillez réessayer.' });
    }
  };

  return (
    <div className="border-t border-brand-line pt-6">
      <label htmlFor="settings-whatsapp" className="text-sm font-medium text-brand-muted uppercase tracking-wide">
        Numéro WhatsApp
      </label>

      {loading ? (
        <p className="mt-2 text-brand-muted inline-flex items-center gap-2 text-sm">
          <Loader2 size={16} className="animate-spin" /> Chargement...
        </p>
      ) : editing ? (
        <form onSubmit={handleSave} className="mt-2 flex flex-col sm:flex-row gap-3 max-w-xl">
          <div className="relative flex-1">
            <MessageCircle className="field-icon top-1/2 -translate-y-1/2 w-5 h-5" />
            <input
              id="settings-whatsapp"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              required
              pattern="[+0-9 ().-]{8,20}"
              className="field"
              placeholder="+225 07 XX XX XX XX"
            />
          </div>
          <div className="flex gap-2">
            <button type="submit" disabled={saving} className="btn-brand px-5 py-3 inline-flex items-center gap-2 disabled:opacity-50">
              {saving ? <Loader2 size={18} className="animate-spin" /> : <CheckCircle size={18} />}
              Enregistrer
            </button>
            {saved && (
              <button
                type="button"
                onClick={() => { setValue(saved); setEditing(false); setStatus(null); }}
                className="px-4 py-3 rounded-xl border border-brand-line text-brand-muted hover:text-brand-fg font-display font-semibold transition-colors"
              >
                Annuler
              </button>
            )}
          </div>
        </form>
      ) : (
        <div className="mt-1 flex items-center gap-3 flex-wrap">
          <p className="text-lg text-brand-fg inline-flex items-center gap-2">
            <MessageCircle size={18} className="text-green-500" />
            {saved}
          </p>
          <button
            type="button"
            onClick={() => { setEditing(true); setStatus(null); }}
            className="inline-flex items-center gap-1.5 text-sm font-semibold font-display text-brand-accent hover:underline"
          >
            <Pencil size={14} /> Modifier
          </button>
        </div>
      )}

      {!loading && !saved && (
        <p className="mt-2 text-sm text-brand-muted">
          Ajoutez votre numéro pour que l'équipe EchoData puisse vous contacter.
        </p>
      )}

      {status && (
        <p className={`mt-3 text-sm inline-flex items-center gap-2 ${status.type === 'success' ? 'text-green-500' : 'text-red-500'}`}>
          {status.type === 'success' ? <CheckCircle size={16} /> : <AlertCircle size={16} />}
          {status.msg}
        </p>
      )}
    </div>
  );
}
