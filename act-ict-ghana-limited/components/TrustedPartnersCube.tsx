import React from 'react';
import { useContent } from '../context/ContentContext';

/**
 * Footer "Trusted Partners" block.
 * The Motorola Solutions Platinum Channel Partner badge is shown on its own, full width;
 * the other partner logos sit in an even grid of white tiles so every logo has the same
 * room and reads well in both light and dark mode.
 */
const TrustedPartnersCube: React.FC = () => {
  const { partners } = useContent();
  const badge = partners.find((p) => p.logoUrl.includes('motorola-platinum'));
  const others = partners.filter((p) => p !== badge);

  return (
    <div>
      {badge && (
        <img
          src={badge.logoUrl}
          alt={`${badge.name} ${badge.tier}`}
          loading="lazy"
          decoding="async"
          width={640}
          height={271}
          style={{ display: 'block', width: '100%', maxWidth: '260px', height: 'auto', marginBottom: '14px' }}
        />
      )}
      <ul
        style={{
          listStyle: 'none',
          margin: 0,
          padding: 0,
          display: 'grid',
          gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
          gap: '10px',
          maxWidth: '260px',
        }}
      >
        {others.map((partner) => (
          <li
            key={partner.id}
            title={partner.name}
            style={{
              height: '44px',
              backgroundColor: '#ffffff',
              border: '1px solid var(--border-color)',
              borderRadius: '8px',
              padding: '6px 12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <img
              src={partner.logoUrl}
              alt={partner.name}
              loading="lazy"
              decoding="async"
              style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
            />
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TrustedPartnersCube;
