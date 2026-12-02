import React from 'react';

export default function BrandMark({ size = 34 }) {
  return (
    <img
      src="/icons/climatrust-mark.svg"
      alt="CLIMATRUST Mark"
      width={size}
      height={size}
      style={{ display: 'block', flexShrink: 0 }}
    />
  );
}
