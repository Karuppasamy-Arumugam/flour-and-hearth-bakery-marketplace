import React from 'react';
import { Leaf, ShieldCheck, Sparkles } from 'lucide-react';

export default function DietaryBadge({ dietary, compact = false }) {
  if (!dietary) return null;

  const badges = [];

  if (dietary.isVegan) {
    badges.push({ label: 'Vegan', type: 'vegan', icon: Leaf });
  } else if (dietary.isVegetarian) {
    badges.push({ label: 'Vegetarian', type: 'veg', icon: Leaf });
  }

  if (dietary.isGlutenFree) {
    badges.push({ label: 'Gluten-Free', type: 'gluten-free', icon: ShieldCheck });
  }

  if (dietary.isNutFree) {
    badges.push({ label: 'Nut-Free', type: 'nut-free', icon: null });
  }

  if (dietary.isEggless) {
    badges.push({ label: 'Eggless', type: 'eggless', icon: null });
  }

  if (dietary.isSugarFree) {
    badges.push({ label: 'Sugar-Free', type: 'sugar-free', icon: Sparkles });
  }

  if (compact) {
    // Show only the top 2 badges in compact mode
    return (
      <div className="d-flex flex-wrap gap-1">
        {badges.slice(0, 2).map((b, idx) => (
          <span key={idx} className={`bakery-badge badge-dietary ${b.type}`}>
            {b.icon && <b.icon size={11} />}
            {b.label}
          </span>
        ))}
        {badges.length > 2 && (
          <span className="bakery-badge badge-dietary" title={badges.slice(2).map(x => x.label).join(', ')}>
            +{badges.length - 2}
          </span>
        )}
      </div>
    );
  }

  return (
    <div className="d-flex flex-wrap gap-1">
      {badges.map((b, idx) => (
        <span key={idx} className={`bakery-badge badge-dietary ${b.type}`}>
          {b.icon && <b.icon size={12} />}
          {b.label}
        </span>
      ))}
    </div>
  );
}
