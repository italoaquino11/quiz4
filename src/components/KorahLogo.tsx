import React, { useState } from 'react';

export default function KorahLogo({ className = 'h-11' }: { className?: string }) {
  const [imgIndex, setImgIndex] = useState(0);
  const sources = [
    'https://i.ibb.co/tTsg21hr/Logo-korah.png',
    'https://i.ibb.co/Jw7VpSdJ/korah-logo.png'
  ];

  const handleImgError = () => {
    if (imgIndex < sources.length - 1) {
      setImgIndex(prev => prev + 1);
    } else {
      setImgIndex(-1); // show fallback SVG
    }
  };

  return (
    <div className="flex items-center gap-2 select-none" id="korah-logo-wrapper">
      {imgIndex !== -1 ? (
        <img
          src={sources[imgIndex]}
          onError={handleImgError}
          className={`${className} object-contain transition-opacity duration-200`}
          alt="Korah.ia"
          referrerPolicy="no-referrer"
          id="img-logo-korah"
        />
      ) : null}

      {/* Fallback designed to look EXACTLY like the corporate logo on korah.fit (using Plus Jakarta Sans/Sora) */}
      {imgIndex === -1 && (
        <div className="flex items-center gap-2.5" id="fallback-logo">
          {/* Stylized premium running "K" athletic icon inspired by korah.fit */}
          <div className="relative w-9 h-9 flex items-center justify-center shrink-0" id="logo-icon-container">
            <svg
              className="w-8 h-8 filter drop-shadow-[0_2px_8px_rgba(255,93,34,0.3)] text-[#FF5D22]"
              viewBox="0 0 100 100"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Dynamic athletic runner character composing a modern 'K' shape */}
              <path
                d="M32 20 L48 45 L30 80"
                stroke="#FF5D22"
                strokeWidth="11"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M68 20 C60 35 52 45 48 45 L65 75"
                stroke="#FF5D22"
                strokeWidth="11"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="48" cy="12" r="5.5" fill="#FF5D22" />
              {/* Speed streaks */}
              <line x1="15" y1="35" x2="24" y2="35" stroke="#FF5D22" strokeWidth="4.5" strokeLinecap="round" />
              <line x1="12" y1="55" x2="20" y2="55" stroke="#FF5D22" strokeWidth="4.5" strokeLinecap="round" />
            </svg>
          </div>
          
          <span className="font-sans font-extrabold text-2xl tracking-normal text-white leading-none">
            Korah<span className="text-[#FF5D22] font-semibold">.ia</span>
          </span>
        </div>
      )}
    </div>
  );
}
