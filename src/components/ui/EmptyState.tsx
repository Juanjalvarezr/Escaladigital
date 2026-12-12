/** Estado vacío reutilizable con las ilustraciones por pilar ya construidas. */

import React from 'react';
import AreaIllustration, { AreaIllustrationId } from './AreaIllustration';

const AREA_COLORS: Record<AreaIllustrationId, string> = {
  management: '#8B5CF6',
  sales: '#38BDF8',
  marketing: '#F472B6',
  operations: '#F59E0B',
  finance: '#34D399',
  technology: '#60A5FA',
  talent: '#A78BFA',
  customer: '#FB7185'
};

interface EmptyStateProps {
  areaId?: AreaIllustrationId;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  areaId = 'management',
  title,
  description,
  actionLabel,
  onAction
}) => (
  <div className="flex flex-col items-center text-center py-8 px-4 space-y-3">
    <AreaIllustration areaId={areaId} color={AREA_COLORS[areaId]} size={96} />
    <div className="text-sm font-bold text-white">{title}</div>
    <p className="text-xs text-gray-400 max-w-sm leading-relaxed">{description}</p>
    {actionLabel && onAction && (
      <button
        onClick={onAction}
        className="mt-1 px-4 py-2 rounded-xl border border-electric-blue/50 text-electric-blue text-xs font-bold hover:bg-electric-blue/10"
      >
        {actionLabel}
      </button>
    )}
  </div>
);
