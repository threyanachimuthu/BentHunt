import React from 'react';
import { Heart } from 'lucide-react';

export function LivesDisplay({ lives = 3, maxLives = 3, size = 18 }) {
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }} aria-label={`${lives} of ${maxLives} lives remaining`}>
      {Array.from({ length: maxLives }).map((_, idx) => {
        const active = idx < lives;
        return (
          <Heart
            key={idx}
            size={size}
            fill={active ? '#ef4444' : 'transparent'}
            color={active ? '#ef4444' : '#475569'}
            style={{
              transition: 'all 0.25s ease',
              filter: active ? 'drop-shadow(0 0 6px rgba(239,68,68,0.45))' : 'none'
            }}
          />
        );
      })}
    </div>
  );
}
