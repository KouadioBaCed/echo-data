import { Check, Copy } from 'lucide-react';
import { useState } from 'react';

type Props = { text: string; label?: string; copiedLabel?: string; className?: string; title?: string };

/** Bouton "copier dans le presse-papiers" avec retour visuel. */
export default function CopyButton({ text, label, copiedLabel = 'Copié !', className = '', title = 'Copier' }: Props) {
  const [copied, setCopied] = useState(false);

  const copy = async (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Repli pour les navigateurs sans API Clipboard (ex. http non sécurisé)
      const ta = document.createElement('textarea');
      ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <button
      type="button"
      onClick={copy}
      title={copied ? copiedLabel : title}
      aria-label={copied ? copiedLabel : title}
      className={`inline-flex items-center gap-1.5 rounded-lg transition-all duration-200 ${copied ? 'text-green-500' : 'text-brand-muted hover:text-brand-accent'} ${className}`}
    >
      {copied ? <Check size={14} /> : <Copy size={14} />}
      {label && <span>{copied ? copiedLabel : label}</span>}
    </button>
  );
}
