import React, { useState, useMemo } from 'react';

/**
 * CoverPreloadSection: Brown Luxury Editorial Envelope Opening Experience
 * - Deep Chocolate Brown (#35231F) parting curtains & textured paper surface
 * - Warm Ivory (#EDE3D5 / #F7F2EA) bespoke cardstock framed in Antique Gold (#C5A36A)
 * - Embossed Antique Gold & Mocha Wax Seal displaying couple initials (VC ♥ MH)
 * - Delicate sepia-tinted botanical foliage corners
 * - Champagne gold stardust & graceful curtain parting + petal burst animation
 */
const CoverPreloadSection = ({
  data,
  onStartOpening,
  onOpen,
  isOpened,
  guestName = '',
  sideMode = 'all',
  brideSession = '16h30',
}) => {
  const [opening, setOpening] = useState(false);

  // Delicate gold petals for curtain-opening burst
  const burstPetals = useMemo(() => {
    return Array.from({ length: 24 }).map((_, i) => {
      const angle = (i / 24) * Math.PI * 2 + (i % 2) * 0.12;
      const dist = 110 + (i % 4) * 55;
      const variant = i % 2 === 0 ? 'petal-gold' : 'petal-champagne';
      return {
        tx: `${Math.round(Math.cos(angle) * dist)}px`,
        ty: `${Math.round(Math.sin(angle) * dist - 24)}px`,
        rot: `${(i * 53) % 360}deg`,
        delay: `${(i % 6) * 40}ms`,
        variant,
      };
    });
  }, []);

  const handleOpen = (e) => {
    if (e) e.stopPropagation();
    if (opening || isOpened) return;
    setOpening(true);
    if (onStartOpening) onStartOpening();
    setTimeout(() => {
      onOpen();
    }, 1420);
  };

  const groom = data?.groom || {};
  const bride = data?.bride || {};

  return (
    <div className={`preload-cover-screen ${isOpened ? 'preload-hidden' : ''} ${opening ? 'preload-opening' : ''}`}>
      {/* 1. Parting Espresso-Brown Curtains (Left & Right) */}
      <div className="imperial-curtain-panel curtain-left" aria-hidden="true">
        <div className="curtain-bg-photo">
          <img
            src={process.env.PUBLIC_URL + '/photos/HUY01351.jpg'}
            alt=""
            className="preload-kenburns-img"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = process.env.PUBLIC_URL + '/photos/HUY01786.jpg';
            }}
          />
          <div className="preload-chocolate-overlay" />
        </div>
        <div className="curtain-gold-trim trim-right" />
      </div>

      <div className="imperial-curtain-panel curtain-right" aria-hidden="true">
        <div className="curtain-bg-photo">
          <img
            src={process.env.PUBLIC_URL + '/photos/HUY01351.jpg'}
            alt=""
            className="preload-kenburns-img"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = process.env.PUBLIC_URL + '/photos/HUY01786.jpg';
            }}
          />
          <div className="preload-chocolate-overlay" />
        </div>
        <div className="curtain-gold-trim trim-left" />
      </div>

      {/* 2. Opening Curtain Light Veil & Burst */}
      {opening && (
        <div className="opening-burst-layer" aria-hidden="true">
          <div className="opening-light-veil" />
          <div className="opening-golden-ripple" />
          {burstPetals.map((p, idx) => (
            <span
              key={idx}
              className={`burst-petal ${p.variant}`}
              style={{
                '--tx': p.tx,
                '--ty': p.ty,
                '--rot': p.rot,
                animationDelay: p.delay,
              }}
            />
          ))}
        </div>
      )}

      {/* 3. Minimalist Quiet-Luxury Cotton Letterpress Cover Card */}
      <div className="preload-container" onClick={handleOpen}>
        <div className="preload-royal-card minimal-luxury-cover" onClick={handleOpen}>
          <div className="minimal-inset-frame" aria-hidden="true" />

          <div className="minimal-cover-body">
            <span className="minimal-cover-kicker">
              {sideMode === 'trai'
                ? 'THE WEDDING INVITATION • NHÀ TRAI'
                : sideMode === 'gai'
                ? 'THE WEDDING INVITATION • NHÀ GÁI'
                : 'THE WEDDING INVITATION'}
            </span>

            <div className="minimal-cover-names">
              <span className="cover-text-mask">
                <h1 className="minimal-person-name">{groom.fullName || 'Nguyễn Việt Cường'}</h1>
              </span>
              <span className="minimal-cover-amp">&amp;</span>
              <span className="cover-text-mask">
                <h1 className="minimal-person-name">{bride.fullName || 'Lê Minh Hồng'}</h1>
              </span>
            </div>

            <div className="minimal-cover-date-band">
              <span className="minimal-date-weekday">THỨ BẢY &amp; CHỦ NHẬT</span>
              <div className="minimal-date-display">
                <span className="date-days">26 — 27</span>
                <span className="date-month-year"> . 12 . 2026</span>
              </div>
              <p className="minimal-cover-place">
                {sideMode === 'trai'
                  ? 'Tư Gia Nhà Trai • Phúc Thịnh, Hà Nội'
                  : sideMode === 'gai' && brideSession === '10h'
                  ? '10:00 Trưa Thứ Bảy • Tư Gia Nhà Gái, Hà Nội'
                  : sideMode === 'gai'
                  ? 'Tư Gia Nhà Gái • Thiên Lộc, Hà Nội'
                  : 'Tư Gia Nhà Gái & Nhà Trai • Hà Nội'}
              </p>
            </div>

            <div className="minimal-cover-guest">
              <span className="minimal-guest-label">TRÂN TRỌNG KÍNH MỜI</span>
              <strong className="minimal-guest-name">
                {guestName ? guestName : 'Quý Khách & Gia Đình'}
              </strong>
            </div>

            <div className="minimal-cover-cta-wrap">
              <button
                type="button"
                className="minimal-cover-open-btn"
                onClick={handleOpen}
                aria-label="Mở thiệp cưới"
              >
                <span>{opening ? 'ĐANG MỞ THIỆP...' : 'MỞ THIỆP MỜI'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CoverPreloadSection;
