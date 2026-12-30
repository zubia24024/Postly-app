import React from 'react';
import { AlertTriangle, CheckCircle2, ShieldAlert, ShieldQuestion } from 'lucide-react';
import type { SecurityStatus } from '../types';

interface SecurityStatusLabelProps {
  status?: SecurityStatus;
  findingsCount?: number;
  compact?: boolean;
}

export const SecurityStatusLabel: React.FC<SecurityStatusLabelProps> = ({
  status = 'unscanned',
  findingsCount,
  compact = false,
}) => {
  if (status === 'red') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-rose-400 whitespace-nowrap">
        <ShieldAlert className="h-3.5 w-3.5 shrink-0" />
        <span>
          {compact
            ? findingsCount
              ? `Flagged (${findingsCount})`
              : 'Flagged'
            : 'Potentially confidential detected'}
        </span>
      </span>
    );
  }

  if (status === 'yellow') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-400 whitespace-nowrap">
        <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
        <span>
          {compact
            ? findingsCount
              ? `Review (${findingsCount})`
              : 'Needs review'
            : 'Content needs further review'}
        </span>
      </span>
    );
  }

  if (status === 'green') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400 whitespace-nowrap">
        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
        <span>{compact ? 'Clear' : 'No issues detected'}</span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#64748B] whitespace-nowrap">
      <ShieldQuestion className="h-3.5 w-3.5 shrink-0" />
      <span>{compact ? 'Unscanned' : 'Not scanned yet'}</span>
    </span>
  );
};
