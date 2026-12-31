import React, { useState } from 'react';

export default function CollegeBrand({ inverse = false, subtitle = 'College Management System' }) {
  const [showImg, setShowImg] = useState(true);

  return (
    <span className={`brand ${inverse ? 'inverse' : ''}`}>
      {showImg ? (
        <img
          src="/college-logo.png"
          alt="Vishnu Engineering College Logo"
          className="brand-logo-img"
          onError={() => setShowImg(false)}
        />
      ) : (
        <span className="brand-logo-placeholder" title="Drop official logo at public/college-logo.png">
          <span>VEC</span>
        </span>
      )}
      <span className="brand-text">
        <span className="brand-title">Vishnu Engineering College</span>
        <span className="brand-subtitle">{subtitle}</span>
      </span>
    </span>
  );
}
