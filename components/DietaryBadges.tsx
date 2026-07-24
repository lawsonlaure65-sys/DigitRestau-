import React from 'react';

interface DietaryBadgesProps {
  tags?: string[];
  allergens?: string[];
  compact?: boolean;
}

export const DietaryBadges: React.FC<DietaryBadgesProps> = ({ tags = [], allergens = [], compact = false }) => {
  const badgeConfig: Record<string, { label: string; icon: string; bg: string; text: string; border: string }> = {
    'Végétarien': { label: 'Végétarien', icon: '🌿', bg: 'bg-emerald-50', text: 'text-emerald-800', border: 'border-emerald-200' },
    'Halal': { label: 'Halal', icon: '🌙', bg: 'bg-emerald-100/70', text: 'text-emerald-900', border: 'border-emerald-300' },
    'Sans Gluten': { label: 'Sans Gluten', icon: '🌾', bg: 'bg-amber-50', text: 'text-amber-800', border: 'border-amber-200' },
    'Épicé': { label: 'Épicé', icon: '🌶️', bg: 'bg-red-50', text: 'text-red-700', border: 'border-red-200' },
    'Light': { label: 'Light', icon: '🥗', bg: 'bg-teal-50', text: 'text-teal-800', border: 'border-teal-200' },
    'Spécialité': { label: 'Spécialité', icon: '⭐', bg: 'bg-purple-50', text: 'text-purple-800', border: 'border-purple-200' },
  };

  if ((!tags || tags.length === 0) && (!allergens || allergens.length === 0)) {
    return null;
  }

  return (
    <div className={`flex flex-wrap items-center gap-1.5 ${compact ? 'my-1' : 'my-2'}`}>
      {tags.map((tag) => {
        const config = badgeConfig[tag] || {
          label: tag,
          icon: '🏷️',
          bg: 'bg-stone-100',
          text: 'text-stone-700',
          border: 'border-stone-200',
        };

        return (
          <span
            key={tag}
            className={`inline-flex items-center gap-1 font-semibold border rounded-full ${config.bg} ${config.text} ${config.border} ${
              compact ? 'px-2 py-0.5 text-[10px]' : 'px-2.5 py-1 text-xs shadow-xs'
            }`}
          >
            <span>{config.icon}</span>
            <span>{config.label}</span>
          </span>
        );
      })}

      {allergens.length > 0 && (
        <span
          className={`inline-flex items-center gap-1 font-semibold border rounded-full bg-rose-50 text-rose-800 border-rose-200 ${
            compact ? 'px-2 py-0.5 text-[10px]' : 'px-2.5 py-1 text-xs shadow-xs'
          }`}
          title={`Allergènes présents: ${allergens.join(', ')}`}
        >
          <span>⚠️</span>
          <span>{allergens.join(', ')}</span>
        </span>
      )}
    </div>
  );
};

export default DietaryBadges;
