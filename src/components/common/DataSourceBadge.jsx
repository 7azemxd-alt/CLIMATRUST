import React from 'react';
import { Radio, FlaskConical } from 'lucide-react';

export default function DataSourceBadge({ isLive, label }) {
  return (
    <span className={`data-badge ${isLive ? 'data-badge--live' : 'data-badge--demo'}`}>
      {isLive ? (
        <>
          <span className="pulse-dot" />
          <span>{label || 'Live Public API'}</span>
        </>
      ) : (
        <>
          <FlaskConical size={12} />
          <span>{label || 'Demonstration Data'}</span>
        </>
      )}
    </span>
  );
}
