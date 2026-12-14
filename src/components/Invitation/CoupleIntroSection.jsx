import React from 'react';
import { PhoneIcon } from './LuxuryIcons';

/**
 * CoupleIntroSection: Inspired by "Nét Ký Yêu Thương" editorial template:
 * - Warm paper negative space (no heavy borders or boxy overlays on photos)
 * - Handwritten couple signature + minimalist bow flourish
 * - True staggered side-by-side checkerboard: Groom photo left + open-paper family details right,
 *   followed by Bride family details left + Bride photo right (always hips-up framing).
 */
const CoupleIntroSection = ({ groom, bride, sideMode = 'all' }) => {
  const groomRow = (
    <div key="groom" className="nk-row nk-row-groom">
      <div className="nk-photo-frame" data-aos="fade-right">
        <img
          src={groom.avatar || process.env.PUBLIC_URL + '/photos/HUY00652.jpg'}
          alt={groom.fullName || 'Nguyễn Việt Cường'}
          className="nk-portrait-img"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = process.env.PUBLIC_URL + '/photos/HUY00652.jpg';
          }}
        />
      </div>

      <div className="nk-family-info" data-aos="fade-left" data-aos-delay="120">
        <h3 className="nk-house-heading">NHÀ TRAI</h3>
        <span className="nk-dotted-rule" aria-hidden="true" />
        <div className="nk-parents-lines">
          <p>Ông: <strong>{groom.father || 'Nguyễn Xuân Tường'}</strong></p>
          <p>Bà: <strong>{groom.mother || 'Nguyễn Thị Cương'}</strong></p>
        </div>
        <p className="nk-house-location">{groom.address || 'Thôn Viên Nội, Phúc Thịnh, Hà Nội'}</p>
        <div className="nk-child-name-block">
          <span className="nk-role-caption">Chú Rể</span>
          <strong className="nk-person-script">{groom.fullName || 'Nguyễn Việt Cường'}</strong>
        </div>
        {groom.phone && (
          <a href={`tel:${groom.phone.replace(/\s+/g, '')}`} className="nk-phone-link">
            <PhoneIcon size={13} />
            <span>{groom.phone}</span>
          </a>
        )}
      </div>
    </div>
  );

  const brideRow = (
    <div key="bride" className="nk-row nk-row-bride">
      <div className="nk-family-info align-right" data-aos="fade-right" data-aos-delay="120">
        <h3 className="nk-house-heading">NHÀ GÁI</h3>
        <span className="nk-dotted-rule" aria-hidden="true" />
        <div className="nk-parents-lines">
          <p>Ông: <strong>{bride.father || 'Lê Hồng Minh'}</strong></p>
          <p>Bà: <strong>{bride.mother || 'Lê Thị Mừng'}</strong></p>
        </div>
        <p className="nk-house-location">{bride.address || 'Thôn Bầu, Thiên Lộc, Hà Nội'}</p>
        <div className="nk-child-name-block">
          <span className="nk-role-caption">Cô Dâu</span>
          <strong className="nk-person-script">{bride.fullName || 'Lê Minh Hồng'}</strong>
        </div>
        {bride.phone && (
          <a href={`tel:${bride.phone.replace(/\s+/g, '')}`} className="nk-phone-link">
            <PhoneIcon size={13} />
            <span>{bride.phone}</span>
          </a>
        )}
      </div>

      <div className="nk-photo-frame" data-aos="fade-left">
        <img
          src={bride.avatar || process.env.PUBLIC_URL + '/photos/HUY00367.jpg'}
          alt={bride.fullName || 'Lê Minh Hồng'}
          className="nk-portrait-img"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = process.env.PUBLIC_URL + '/photos/HUY00367.jpg';
          }}
        />
      </div>
    </div>
  );

  return (
    <section className="invitation-section couple-intro-section nk-couple-section" id="about" data-aos="fade-up">
      {/* Minimalist Bow + Editorial Family Announcement Header */}
      <div className="nk-signature-header">
        <div className="nk-bow-wrap" data-aos="zoom-in" aria-hidden="true">
          <svg width="46" height="24" viewBox="0 0 46 24" fill="none">
            <path
              d="M21 11.2C16.2 5.4 6.2 3.4 4.8 9.2C3.8 13.4 11.8 15.2 21 12.6"
              fill="#C5A36A"
              fillOpacity="0.14"
              stroke="#A37E49"
              strokeWidth="1.35"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M25 11.2C29.8 5.4 39.8 3.4 41.2 9.2C42.2 13.4 34.2 15.2 25 12.6"
              fill="#C5A36A"
              fillOpacity="0.14"
              stroke="#A37E49"
              strokeWidth="1.35"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M21.4 13.4C19.6 16.4 17.2 19.2 14.8 21.4M24.6 13.4C26.4 16.4 28.8 19.2 31.2 21.4"
              stroke="#A37E49"
              strokeWidth="1.25"
              strokeLinecap="round"
            />
            <rect
              x="20.6"
              y="9.7"
              width="4.8"
              height="4.6"
              rx="1.8"
              fill="#FAF6F0"
              stroke="#A37E49"
              strokeWidth="1.35"
            />
          </svg>
        </div>

        <span className="nk-family-eyebrow">GIA ĐÌNH HAI BÊN</span>
        <h2 className="nk-family-heading">Trân Trọng Báo Tin Hôn Lễ</h2>
        <p className="nk-journey-sub">
          Một hành trình mới lại bắt đầu dưới sự chúc phúc của hai bên gia đình
        </p>
      </div>

      {/* True Side-by-Side Staggered Editorial Checkerboard (shows inviting side first) */}
      <div className="nk-staggered-grid">
        {sideMode === 'gai' ? [brideRow, groomRow] : [groomRow, brideRow]}
      </div>
    </section>
  );
};

export default CoupleIntroSection;
