import React from 'react';

const baseProps = (size = 16, className = '') => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: '1.55',
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  className: `luxury-svg-icon ${className}`.trim(),
  'aria-hidden': 'true',
});

/**
 * True woven interlocking wedding bands with faceted solitaire diamond.
 * Back segments are explicitly broken at weave crossings for real 3D depth.
 */
export const RingsCrestIcon = ({ size = 18, className = '' }) => (
  <svg {...baseProps(size, className)}>
    <circle cx="9.2" cy="14.4" r="5.2" fill="currentColor" fillOpacity="0.09" stroke="none" />
    <circle cx="14.8" cy="14.4" r="5.2" fill="currentColor" fillOpacity="0.09" stroke="none" />
    <path
      d="M12 8.1L9.4 5.3L10.5 3.6H13.5L14.6 5.3L12 8.1Z"
      fill="currentColor"
      fillOpacity="0.22"
    />
    <path d="M10.6 19.41A5.2 5.2 0 1 1 13.16 17.77" />
    <path d="M13.4 9.39A5.2 5.2 0 1 1 10.84 11.03" />
  </svg>
);

export const DiamondSparkIcon = ({ size = 14, className = '' }) => (
  <svg {...baseProps(size, className)}>
    <path
      d="M12 2.5C12.7 8.4 15.6 11.3 21.5 12C15.6 12.7 12.7 15.6 12 21.5C11.3 15.6 8.4 12.7 2.5 12C8.4 11.3 11.3 8.4 12 2.5Z"
      fill="currentColor"
      fillOpacity="0.18"
    />
  </svg>
);

export const CalendarIcon = ({ size = 16, className = '' }) => (
  <svg {...baseProps(size, className)}>
    <path
      d="M3 7C3 5.9 3.9 5 5 5H19C20.1 5 21 5.9 21 7V9.5H3V7Z"
      fill="currentColor"
      fillOpacity="0.16"
      stroke="none"
    />
    <rect x="3" y="5" width="18" height="15.5" rx="2" />
    <path d="M3 9.5H21M8 3.2V6.4M16 3.2V6.4" />
    <path d="M9.4 15L11.2 16.8L14.8 13.2" />
  </svg>
);

export const ClockIcon = ({ size = 16, className = '' }) => (
  <svg {...baseProps(size, className)}>
    <circle cx="12" cy="12" r="8.6" fill="currentColor" fillOpacity="0.11" />
    <path d="M12 7.2V12L15.2 13.8" />
    <circle cx="12" cy="12" r="0.9" fill="currentColor" stroke="none" />
  </svg>
);

export const MapPinIcon = ({ size = 16, className = '' }) => (
  <svg {...baseProps(size, className)}>
    <path
      d="M12 21.2C12 21.2 18.5 15.1 18.5 9.8C18.5 6.2 15.6 3.3 12 3.3C8.4 3.3 5.5 6.2 5.5 9.8C5.5 15.1 12 21.2 12 21.2Z"
      fill="currentColor"
      fillOpacity="0.14"
    />
    <circle cx="12" cy="9.8" r="2.3" />
  </svg>
);

export const MapFoldIcon = ({ size = 16, className = '' }) => (
  <svg {...baseProps(size, className)}>
    <path
      d="M8.8 3.8L15.2 6.2V20.2L8.8 17.8V3.8Z"
      fill="currentColor"
      fillOpacity="0.16"
      stroke="none"
    />
    <path d="M3 6.2L8.8 3.8L15.2 6.2L21 3.8V17.8L15.2 20.2L8.8 17.8L3 20.2V6.2Z" />
    <path d="M8.8 3.8V17.8M15.2 6.2V20.2" />
  </svg>
);

export const ManorArchIcon = ({ size = 20, className = '' }) => (
  <svg {...baseProps(size, className)}>
    <path
      d="M3.6 10L12 3.8L20.4 10H3.6Z"
      fill="currentColor"
      fillOpacity="0.14"
      stroke="none"
    />
    <path
      d="M9 20.5V14.2C9 12.5 10.3 11.2 12 11.2C13.7 11.2 15 12.5 15 14.2V20.5H9Z"
      fill="currentColor"
      fillOpacity="0.16"
      stroke="none"
    />
    <path d="M3 20.5H21" />
    <path d="M5 20.5V10M19 20.5V10" />
    <path d="M9 20.5V14.2C9 12.5 10.3 11.2 12 11.2C13.7 11.2 15 12.5 15 14.2V20.5" />
    <path d="M3.4 10L12 3.8L20.6 10H3.4Z" />
    <circle cx="12" cy="7.6" r="0.85" fill="currentColor" stroke="none" />
  </svg>
);

export const PhoneIcon = ({ size = 14, className = '' }) => (
  <svg {...baseProps(size, className)}>
    <path
      d="M6.5 3.8H9.4C9.9 3.8 10.3 4.1 10.5 4.6L11.5 7.4C11.7 7.9 11.5 8.5 11.1 8.8L9.4 10C10.4 12.1 11.9 13.6 14 14.6L15.2 12.9C15.5 12.5 16.1 12.3 16.6 12.5L19.4 13.5C19.9 13.7 20.2 14.1 20.2 14.6V17.5C20.2 18.8 19.1 19.8 17.8 19.7C10.4 19.1 4.9 13.6 4.3 6.2C4.2 4.9 5.2 3.8 6.5 3.8Z"
      fill="currentColor"
      fillOpacity="0.14"
    />
  </svg>
);

export const EnvelopeIcon = ({ size = 16, className = '' }) => (
  <svg {...baseProps(size, className)}>
    <path
      d="M3.2 6.2L12 12.6L20.8 6.2C20.4 5.6 19.9 5.2 19.2 5.2H4.8C4.1 5.2 3.6 5.6 3.2 6.2Z"
      fill="currentColor"
      fillOpacity="0.15"
      stroke="none"
    />
    <rect x="2.5" y="5.2" width="19" height="13.6" rx="2" />
    <path d="M3.3 6.3L12 12.6L20.7 6.3" />
    <path d="M3.5 17.6L8.6 13.4M20.5 17.6L15.4 13.4" strokeWidth="1.25" strokeOpacity="0.45" />
  </svg>
);

/**
 * Wax-sealed wedding blessing letter for sending wishes from afar.
 */
export const BlessingEnvelopeIcon = ({ size = 18, className = '' }) => (
  <svg {...baseProps(size, className)}>
    <path
      d="M3.2 6.2L12 12.4L20.8 6.2C20.4 5.6 19.9 5.2 19.2 5.2H4.8C4.1 5.2 3.6 5.6 3.2 6.2Z"
      fill="currentColor"
      fillOpacity="0.13"
      stroke="none"
    />
    <rect x="2.5" y="5.2" width="19" height="13.6" rx="2" />
    <path d="M3.3 6.3L8.6 10.1M20.7 6.3L15.4 10.1" />
    <path d="M3.5 17.6L8.3 13.8M20.5 17.6L15.7 13.8" strokeWidth="1.2" strokeOpacity="0.38" />
    <path
      d="M12 15.1C12 15.1 9 13.1 9 11.2C9 10.1 9.8 9.3 10.8 9.3C11.4 9.3 11.8 9.65 12 10.15C12.2 9.65 12.6 9.3 13.2 9.3C14.2 9.3 15 10.1 15 11.2C15 13.1 12 15.1 12 15.1Z"
      fill="currentColor"
      stroke="none"
    />
  </svg>
);

export const QuillIcon = ({ size = 16, className = '' }) => (
  <svg {...baseProps(size, className)}>
    <path
      d="M20.2 3.8C16.4 3.6 12.2 5.4 9.2 8.8C7.3 11 6.2 13.6 5.8 16.2L7.8 18.2C10.4 17.8 13 16.7 15.2 14.8C18.6 11.8 20.4 7.6 20.2 3.8Z"
      fill="currentColor"
      fillOpacity="0.16"
    />
    <path d="M3.8 20.2L15.5 8.5" />
    <path d="M12.2 16.6H18.2" strokeWidth="1.3" strokeOpacity="0.55" />
  </svg>
);

export const CameraIcon = ({ size = 16, className = '' }) => (
  <svg {...baseProps(size, className)}>
    <path
      d="M3.5 8.8C3.5 7.9 4.2 7.2 5.1 7.2H7.6L9.1 5.2H14.9L16.4 7.2H18.9C19.8 7.2 20.5 7.9 20.5 8.8V17.4C20.5 18.3 19.8 19 18.9 19H5.1C4.2 19 3.5 18.3 3.5 17.4V8.8Z"
      fill="currentColor"
      fillOpacity="0.12"
    />
    <circle cx="12" cy="13" r="3.1" />
  </svg>
);

export const GiftBoxIcon = ({ size = 18, className = '' }) => (
  <svg {...baseProps(size, className)}>
    <rect x="3" y="8" width="18" height="4" rx="1" fill="currentColor" fillOpacity="0.17" />
    <path d="M4.5 12V19.2C4.5 20 5.1 20.6 5.9 20.6H18.1C18.9 20.6 19.5 20 19.5 19.2V12" />
    <path d="M12 8V20.6" />
    <path
      d="M12 8C11.4 5.2 9.8 3.6 8.2 3.8C6.8 4 6.2 5.4 7 6.6C7.7 7.6 9.8 8 12 8Z"
      fill="currentColor"
      fillOpacity="0.12"
    />
    <path
      d="M12 8C12.6 5.2 14.2 3.6 15.8 3.8C17.2 4 17.8 5.4 17 6.6C16.3 7.6 14.2 8 12 8Z"
      fill="currentColor"
      fillOpacity="0.12"
    />
  </svg>
);

/**
 * Tailored Groom Tuxedo Jacket & Silk Bow Tie (Nhà Trai / Chú Rể).
 */
export const GroomBowtieIcon = ({ size = 16, className = '' }) => (
  <svg {...baseProps(size, className)}>
    <path
      d="M7 4.2L3.8 6.4C3.3 6.8 3 7.4 3 8.1V18.5C3 19.6 3.9 20.5 5 20.5H19C20.1 20.5 21 19.6 21 18.5V8.1C21 7.4 20.7 6.8 20.2 6.4L17 4.2C16.8 9 15 12.4 12 15C9 12.4 7.2 9 7 4.2Z"
      fill="currentColor"
      fillOpacity="0.16"
      stroke="none"
    />
    <path d="M7 4.2L3.8 6.4C3.3 6.8 3 7.4 3 8.1V18.5C3 19.6 3.9 20.5 5 20.5H19C20.1 20.5 21 19.6 21 18.5V8.1C21 7.4 20.7 6.8 20.2 6.4L17 4.2" />
    <path d="M7 4.2C7.2 9 9 12.4 12 15C15 12.4 16.8 9 17 4.2" />
    <path d="M12 15V20.5" />
    <path
      d="M9.4 4.8C9.15 4.68 8.9 4.86 8.9 5.14V7.26C8.9 7.54 9.15 7.72 9.4 7.6L11.4 6.65H12.6L14.6 7.6C14.85 7.72 15.1 7.54 15.1 7.26V5.14C15.1 4.86 14.85 4.68 14.6 4.8L12.6 5.75H11.4L9.4 4.8Z"
      fill="currentColor"
      stroke="none"
    />
    <circle cx="12" cy="10.8" r="0.8" fill="currentColor" stroke="none" />
    <path d="M15.4 15.2H18.2" strokeWidth="1.3" strokeOpacity="0.7" />
  </svg>
);

/**
 * Sweetheart A-Line Bridal Gown (Nhà Gái / Cô Dâu).
 */
export const BrideBlossomIcon = ({ size = 16, className = '' }) => {
  const gownPath =
    'M8.3 5.2C8.7 3.9 10.6 3.9 12 6.3C13.4 3.9 15.3 3.9 15.7 5.2C15.5 7.1 15 8.8 14.4 10.2C16.6 13 18.6 16 19.6 19.1C19.85 19.85 19.3 20.4 18.5 20.5C16.3 20.85 14.2 21 12 21C9.8 21 7.7 20.85 5.5 20.5C4.7 20.4 4.15 19.85 4.4 19.1C5.4 16 7.4 13 9.6 10.2C9 8.8 8.5 7.1 8.3 5.2Z';
  return (
    <svg {...baseProps(size, className)}>
      <path d={gownPath} fill="currentColor" fillOpacity="0.16" stroke="none" />
      <path d={gownPath} />
      <path d="M9.6 10.2H14.4" />
      <circle cx="12" cy="10.2" r="0.85" fill="currentColor" stroke="none" />
      <path
        d="M10.7 12.2C10.3 15 9.7 17.5 9.1 19.8M13.3 12.2C13.7 15 14.3 17.5 14.9 19.8"
        strokeWidth="1.2"
        strokeOpacity="0.45"
      />
    </svg>
  );
};

export const HeartIcon = ({ size = 15, filled = false, className = '' }) => (
  <svg
    {...baseProps(size, className)}
    fill={filled ? 'currentColor' : 'none'}
  >
    <path d="M12 20.2C12 20.2 3.2 14.7 3.2 9.1C3.2 6.2 5.4 4.1 8.1 4.1C9.8 4.1 11.2 4.9 12 6.2C12.8 4.9 14.2 4.1 15.9 4.1C18.6 4.1 20.8 6.2 20.8 9.1C20.8 14.7 12 20.2 12 20.2Z" />
  </svg>
);

export const DoubleHeartsIcon = ({ size = 16, className = '' }) => (
  <svg {...baseProps(size, className)}>
    <path
      d="M9.5 19.6C9.5 19.6 2.8 15.1 2.8 10.7C2.8 8.4 4.5 6.8 6.6 6.8C7.9 6.8 9 7.5 9.5 8.6C10 7.5 11.1 6.8 12.4 6.8C14.5 6.8 16.2 8.4 16.2 10.7C16.2 15.1 9.5 19.6 9.5 19.6Z"
      fill="currentColor"
      fillOpacity="0.16"
    />
    <path
      d="M10.3 7.1C10.9 5.4 12.3 4.4 13.9 4.4C15 4.4 15.9 5 16.4 6C16.9 5 17.8 4.4 18.9 4.4C20.6 4.4 21.8 5.8 21.8 7.7C21.8 11.4 17.6 14.6 14.8 16.2"
      strokeOpacity="0.88"
    />
  </svg>
);

export const DressCodeIcon = ({ size = 16, className = '' }) => (
  <svg {...baseProps(size, className)}>
    <path d="M10.2 5.6C10.2 4.5 11 3.7 12.1 3.7C13.2 3.7 14 4.5 14 5.5C14 6.4 13.3 7 12.3 7.3C12.1 7.4 12 7.6 12 7.8V9" />
    <path
      d="M12 9L3.6 15C2.9 15.5 3.2 16.6 4.1 16.6H19.9C20.8 16.6 21.1 15.5 20.4 15L12 9Z"
      fill="currentColor"
      fillOpacity="0.14"
    />
  </svg>
);

export const CopyIcon = ({ size = 15, className = '' }) => (
  <svg {...baseProps(size, className)}>
    <rect x="8.2" y="8.2" width="11.5" height="12" rx="1.6" fill="currentColor" fillOpacity="0.14" />
    <path d="M15.8 8.2V5.6C15.8 4.7 15.1 4 14.2 4H5.6C4.7 4 4 4.7 4 5.6V14.4C4 15.3 4.7 16 5.6 16H8.2" />
  </svg>
);

export const CheckIcon = ({ size = 15, className = '' }) => (
  <svg {...baseProps(size, className)}>
    <path d="M4.8 12.6L9.6 17.4L19.2 7" strokeWidth="1.8" />
  </svg>
);

export const DownloadIcon = ({ size = 15, className = '' }) => (
  <svg {...baseProps(size, className)}>
    <path d="M12 3.8V15.2M7.6 11L12 15.4L16.4 11" />
    <path d="M4.5 18.2V19.2C4.5 19.9 5.1 20.4 5.8 20.4H18.2C18.9 20.4 19.5 19.9 19.5 19.2V18.2" />
  </svg>
);

export const MusicNoteIcon = ({ size = 16, muted = false, className = '' }) => (
  <svg {...baseProps(size, className)}>
    <path d="M10 17.4V6.2L18.5 4.4V15.4" />
    <path d="M10 9.4L18.5 7.6" strokeWidth="1.25" strokeOpacity="0.65" />
    <circle cx="7.6" cy="17.4" r="2.4" fill="currentColor" fillOpacity="0.22" />
    <circle cx="16.1" cy="15.4" r="2.4" fill="currentColor" fillOpacity="0.22" />
    {muted && <path d="M4 4L20 20" />}
  </svg>
);

export const RefreshIcon = ({ size = 14, className = '' }) => (
  <svg {...baseProps(size, className)}>
    <path d="M19.2 8.2C17.6 5.7 15 4.2 12 4.2C7.7 4.2 4.2 7.7 4.2 12C4.2 16.3 7.7 19.8 12 19.8C15.6 19.8 18.6 17.3 19.5 14" />
    <path d="M19.6 4.4V8.4H15.6" />
  </svg>
);
