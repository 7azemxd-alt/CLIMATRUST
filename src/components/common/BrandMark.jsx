import React from 'react';

/**
 * CLIMATRUST Unified Geometric CT Brand Mark
 * - C: Climate & Earth globe arc with subtle meridian
 * - T: Trust satellite with solar panel wings & communication signals
 * Adapts automatically to Light and Dark modes via CSS variables.
 */
export default function BrandMark({ size = 36, forceDark = false }) {
  const cStroke = forceDark ? '#43A66C' : 'var(--ct-logo-c, #43A66C)';
  const meridianStroke = forceDark ? '#83A98B' : 'var(--ct-logo-meridian, #168C91)';
  const tFill = forceDark ? '#168C91' : 'var(--ct-logo-t, #075747)';
  const panelFill = forceDark ? '#DCEFE3' : 'var(--ct-logo-panel, #DCEFE3)';
  const panelBorder = forceDark ? '#43A66C' : 'var(--ct-logo-c, #123D32)';
  const signalColor = forceDark ? '#43A66C' : 'var(--ct-logo-signal, #168C91)';
  const beaconColor = '#E5A63B';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="CLIMATRUST CT Satellite Logo"
      style={{ display: 'block', flexShrink: 0 }}
    >
      {/* Subtle orbital ring */}
      <circle
        cx="30"
        cy="34"
        r="24"
        stroke={meridianStroke}
        strokeOpacity="0.22"
        strokeWidth="1.2"
        strokeDasharray="3 3"
      />

      {/* C = Climate / Earth Globe Arc */}
      <path
        d="M36 14.5C23.8 13.8 14 22.8 14 34.2C14 45.2 22.8 53 33.8 53C41.2 53 47.6 49 50.8 43"
        stroke={cStroke}
        strokeWidth="4.4"
        strokeLinecap="round"
      />
      {/* Earth Equator & Meridian inside C */}
      <path
        d="M15.5 34.2H36.5"
        stroke={meridianStroke}
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.72"
      />
      <path
        d="M26 17.5C21 24 21 44.5 26 50.5"
        stroke={meridianStroke}
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.72"
      />

      {/* T = Trust Satellite (Solar wings + central bus + signal waves) */}
      <g transform="translate(32, 11)">
        {/* Left & Right Solar Panels (crossbar of T) */}
        <rect x="0" y="5" width="9.5" height="5" rx="1.2" fill={panelFill} stroke={panelBorder} strokeWidth="1.2" />
        <rect x="18.5" y="5" width="9.5" height="5" rx="1.2" fill={panelFill} stroke={panelBorder} strokeWidth="1.2" />
        <line x1="9.5" y1="7.5" x2="18.5" y2="7.5" stroke={panelBorder} strokeWidth="2.2" />

        {/* Satellite Vertical Bus (stem of T) */}
        <rect x="11" y="3.5" width="6" height="13" rx="1.5" fill={tFill} stroke={panelBorder} strokeWidth="1.2" />

        {/* Signal Dish & Communication Waves */}
        <circle cx="14" cy="19.5" r="1.8" fill={beaconColor} />
        <path
          d="M9.5 23.5C12 25.5 16 25.5 18.5 23.5"
          stroke={signalColor}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M7 27C11.2 30.2 16.8 30.2 21 27"
          stroke={signalColor}
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.75"
        />
      </g>
    </svg>
  );
}
