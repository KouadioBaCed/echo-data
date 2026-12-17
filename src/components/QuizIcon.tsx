import { BarChart3, Cpu, FileText, Sigma } from 'lucide-react';

const ICONS = { info: Cpu, proba: BarChart3, mathgen: Sigma } as const;

type Props = { type: string; size?: number; tile?: boolean; className?: string };

/** Icône vectorielle d'un type de quiz (remplace les emojis). */
export default function QuizIcon({ type, size = 20, tile = false, className = '' }: Props) {
  const Icon = ICONS[type as keyof typeof ICONS] ?? FileText;
  if (!tile) return <Icon size={size} className={className} aria-hidden="true" />;
  return (
    <span
      className={`neon-icon inline-flex items-center justify-center rounded-xl text-brand-cyan ${className}`}
      style={{ width: size * 2.2, height: size * 2.2 }}
      aria-hidden="true"
    >
      <Icon size={size} />
    </span>
  );
}
