import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  PauseCircle,
  Scale,
  Wrench,
  XCircle
} from 'lucide-react';
import { PromiseStatus } from '../types';

interface StatusBadgeProps {
  status: PromiseStatus;
  label: string;
}

const STATUS_STYLE_MAP: Record<
  PromiseStatus,
  { classes: string; Icon: typeof CheckCircle2 }
> = {
  'Not Started': {
    classes:
      'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700',
    Icon: Clock
  },
  'In the Works': {
    classes:
      'bg-sky-50 text-sky-800 border-sky-200 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800/80',
    Icon: Wrench
  },
  Compromised: {
    classes:
      'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800/80',
    Icon: AlertTriangle
  },
  Stalled: {
    classes:
      'bg-orange-50 text-orange-800 border-orange-200 dark:bg-orange-950/60 dark:text-orange-300 dark:border-orange-800/80',
    Icon: PauseCircle
  },
  Kept: {
    classes:
      'bg-teal-50 text-teal-800 border-teal-200 dark:bg-teal-950/60 dark:text-teal-300 dark:border-teal-800/80',
    Icon: CheckCircle2
  },
  Broken: {
    classes:
      'bg-rose-50 text-rose-800 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800/80',
    Icon: XCircle
  },
  Disputed: {
    classes:
      'bg-indigo-50 text-indigo-800 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800/80',
    Icon: Scale
  }
};

export function StatusBadge({ status, label }: StatusBadgeProps) {
  const { classes, Icon } = STATUS_STYLE_MAP[status];

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs sm:text-sm font-semibold rounded-md border whitespace-nowrap shrink-0 ${classes}`}
    >
      <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}
