import React from 'react';

const baseProps = (size = 16, className = '') => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: '1.5',
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  className: `luxury-svg-icon ${className}`.trim(),
  'aria-hidden': 'true',
});

export const RingsCrestIcon = ({ size = 18, className = '' }) => (
  <svg {...baseProps(size, className)} viewBox="0 0 28 24">
    <circle cx="10.5" cy="13.5" r="6" />
    <circle cx="17.5" cy="13.5" r="6" />
    <path d="M14 5.2L15.4 3.4L14 2L12.6 3.4L14 5.2Z" />
  </svg>
);

export const DiamondSparkIcon = ({ size = 14, className = '' }) => (
  <svg {...baseProps(size, className)}>
    <path d="M12 3L14.5 9.5L21 12L14.5 14.5L12 21L9.5 14.5L3 12L9.5 9.5L12 3Z" />
  </svg>
);

export const CalendarIcon = ({ size = 16, className = '' }) => (
  <svg {...baseProps(size, className)}>
    <rect x="3.5" y="5" width="17" height="15.5" rx="1.5" />
    <path d="M3.5 9.5H20.5M8 3.2V6.4M16 3.2V6.4" />
  </svg>
);

export const ClockIcon = ({ size = 16, className = '' }) => (
  <svg {...baseProps(size, className)}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5V12.2L15.2 14" />
  </svg>
);

export const MapPinIcon = ({ size = 16, className = '' }) => (
  <svg {...baseProps(size, className)}>
    <path d="M12 21C12 21 18.5 14.8 18.5 9.8C18.5 6.2 15.6 3.5 12 3.5C8.4 3.5 5.5 6.2 5.5 9.8C5.5 14.8 12 21 12 21Z" />
    <circle cx="12" cy="9.8" r="2.3" />
  </svg>
);

export const MapFoldIcon = ({ size = 16, className = '' }) => (
  <svg {...baseProps(size, className)}>
    <path d="M3.5 6L9 3.8L15 6.2L20.5 4V18L15 20.2L9 17.8L3.5 20V6Z" />
    <path d="M9 3.8V17.8M15 6.2V20.2" />
  </svg>
);

export const ManorArchIcon = ({ size = 20, className = '' }) => (
  <svg {...baseProps(size, className)}>
    <path d="M3 20.5H21" />
    <path d="M5 20.5V10.5M19 20.5V10.5M9 20.5V13.5C9 11.8 10.3 10.5 12 10.5C13.7 10.5 15 11.8 15 13.5V20.5" />
    <path d="M3.5 10.5L12 4L20.5 10.5H3.5Z" />
  </svg>
);

export const PhoneIcon = ({ size = 14, className = '' }) => (
  <svg {...baseProps(size, className)}>
    <path d="M6.6 4.2H9.2L10.4 7.6L8.7 9C9.8 11.2 11.6 13 13.8 14.1L15.2 12.4L18.6 13.6V16.2C18.6 17.1 17.8 17.9 16.9 17.9C10.5 17.5 5.3 12.3 4.9 5.9C4.9 5 5.7 4.2 6.6 4.2Z" />
  </svg>
);

export const EnvelopeIcon = ({ size = 16, className = '' }) => (
  <svg {...baseProps(size, className)}>
    <rect x="3" y="5.5" width="18" height="13" rx="1.5" />
    <path d="M3.5 6.2L12 13L20.5 6.2" />
  </svg>
);

export const QuillIcon = ({ size = 16, className = '' }) => (
  <svg {...baseProps(size, className)}>
    <path d="M18.8 4.2C14.8 4.2 10.4 7 7.6 11.8L5.2 18.8L12.2 16.4C17 13.6 19.8 9.2 19.8 5.2L18.8 4.2Z" />
    <path d="M5.2 18.8L12.5 11.5" />
  </svg>
);

export const CameraIcon = ({ size = 16, className = '' }) => (
  <svg {...baseProps(size, className)}>
    <path d="M4 8.5H7.2L8.8 6H15.2L16.8 8.5H20V18.5H4V8.5Z" />
    <circle cx="12" cy="13.2" r="3.2" />
  </svg>
);

export const GiftBoxIcon = ({ size = 18, className = '' }) => (
  <svg {...baseProps(size, className)}>
    <rect x="4" y="9" width="16" height="11.5" rx="1" />
    <path d="M3 9H21M12 9V20.5" />
    <path d="M12 9C9.5 9 7.5 7.5 7.5 5.8C7.5 4.6 8.5 3.8 9.7 4.2C11 4.6 12 6.8 12 9ZM12 9C14.5 9 16.5 7.5 16.5 5.8C16.5 4.6 15.5 3.8 14.3 4.2C13 4.6 12 6.8 12 9Z" />
  </svg>
);

export const GroomBowtieIcon = ({ size = 16, className = '' }) => (
  <svg {...baseProps(size, className)}>
    <path d="M4 8.5L10.5 12L4 15.5V8.5ZM20 8.5L13.5 12L20 15.5V8.5Z" />
    <circle cx="12" cy="12" r="1.8" />
  </svg>
);

export const BrideBlossomIcon = ({ size = 16, className = '' }) => (
  <svg {...baseProps(size, className)}>
    <path d="M12 4.5C9.5 7.4 9.5 12 12 14.6C14.5 12 14.5 7.4 12 4.5Z" />
    <path d="M11.2 14.6C7.5 13.8 5.2 10.8 5.6 7.8C8.1 8.4 10.2 10.8 11.2 14.6Z" />
    <path d="M12.8 14.6C16.5 13.8 18.8 10.8 18.4 7.8C15.9 8.4 13.8 10.8 12.8 14.6Z" />
    <path d="M12 14.6V20M9.2 17.8H14.8" />
  </svg>
);

export const HeartIcon = ({ size = 15, filled = false, className = '' }) => (
  <svg
    {...baseProps(size, className)}
    fill={filled ? 'currentColor' : 'none'}
  >
    <path d="M12 19.6C12 19.6 4.2 14.4 4.2 8.9C4.2 6.3 6.2 4.4 8.6 4.4C10.1 4.4 11.4 5.2 12 6.5C12.6 5.2 13.9 4.4 15.4 4.4C17.8 4.4 19.8 6.3 19.8 8.9C19.8 14.4 12 19.6 12 19.6Z" />
  </svg>
);

export const DoubleHeartsIcon = ({ size = 16, className = '' }) => (
  <svg {...baseProps(size, className)}>
    <path d="M9.6 18.6C9.6 18.6 3.6 14.4 3.6 9.9C3.6 7.8 5.2 6.2 7.1 6.2C8.2 6.2 9.1 6.9 9.6 7.9C10.1 6.9 11 6.2 12.1 6.2C14 6.2 15.6 7.8 15.6 9.9C15.6 14.4 9.6 18.6 9.6 18.6Z" />
    <path d="M14.7 7.4C15.3 6.1 16.4 5.3 17.7 5.3C19.5 5.3 20.8 6.8 20.8 8.9C20.8 12.6 16.6 15.7 15.5 16.5" />
  </svg>
);

export const DressCodeIcon = ({ size = 16, className = '' }) => (
  <svg {...baseProps(size, className)}>
    <path d="M12 6.2C12 4.9 13 4 14.1 4C15.1 4 15.8 4.8 15.5 5.7C15.2 6.5 13.8 7 12 7.5V9L4.2 14.8C3.6 15.2 3.9 16.2 4.7 16.2H19.3C20.1 16.2 20.4 15.2 19.8 14.8L12 9" />
  </svg>
);

export const CopyIcon = ({ size = 15, className = '' }) => (
  <svg {...baseProps(size, className)}>
    <rect x="8" y="8" width="11.5" height="12" rx="1.2" />
    <path d="M15.5 8V5.5C15.5 4.7 14.8 4 14 4H5.5C4.7 4 4 4.7 4 5.5V14.5C4 15.3 4.7 16 5.5 16H8" />
  </svg>
);

export const CheckIcon = ({ size = 15, className = '' }) => (
  <svg {...baseProps(size, className)}>
    <path d="M5 12.5L9.8 17.2L19 7" />
  </svg>
);

export const DownloadIcon = ({ size = 15, className = '' }) => (
  <svg {...baseProps(size, className)}>
    <path d="M12 4V15.5M7.5 11.2L12 15.8L16.5 11.2M4.5 19.5H19.5" />
  </svg>
);

export const MusicNoteIcon = ({ size = 16, muted = false, className = '' }) => (
  <svg {...baseProps(size, className)}>
    <path d="M10 17.5V6.2L18.5 4.5V15.5" />
    <circle cx="7.5" cy="17.5" r="2.5" />
    <circle cx="16" cy="15.5" r="2.5" />
    {muted && <path d="M4 4L20 20" />}
  </svg>
);

export const RefreshIcon = ({ size = 14, className = '' }) => (
  <svg {...baseProps(size, className)}>
    <path d="M19 8C17.4 5.6 14.9 4.2 12 4.2C7.7 4.2 4.2 7.7 4.2 12C4.2 16.3 7.7 19.8 12 19.8C15.6 19.8 18.6 17.3 19.5 14" />
    <path d="M19.5 4.5V8.5H15.5" />
  </svg>
);
