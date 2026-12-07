import React, { useState } from 'react';
import {
  GiftBoxIcon,
  GroomBowtieIcon,
  BrideBlossomIcon,
  CopyIcon,
  CheckIcon,
  DressCodeIcon,
} from './LuxuryIcons';

/**
 * GiftBoxSection: Respectful wedding gift box & VietQR transfer
 * (Hộp Mừng Cưới & Gửi Mừng Hạnh Phúc)
 */
const GiftBoxSection = ({ groom, bride, dressCode, sideMode = 'all' }) => {
  const [copiedKey, setCopiedKey] = useState(null);

  const handleCopy = (text, key) => {
    if (!text) return;
    navigator.clipboard?.writeText(text).then(() => {
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2500);
    }).catch(() => {
      // Fallback
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2500);
    });
  };

  const giftProfiles = [
    {
      key: 'groom',
      cardClass: 'groom-card',
      badge: 'CHÚ RỂ',
      alt: 'Mã QR Chú rể',
      icon: <GroomBowtieIcon size={14} />,
      person: groom,
    },
    {
      key: 'bride',
      cardClass: 'bride-card',
      badge: 'CÔ DÂU',
      alt: 'Mã QR Cô dâu',
      icon: <BrideBlossomIcon size={14} />,
      person: bride,
    },
  ];

  const orderedProfiles = sideMode === 'gai' ? [giftProfiles[1], giftProfiles[0]] : giftProfiles;

  return (
    <section className="invitation-section gift-box-section" id="gift">
      <div className="section-header" data-aos="fade-up">
        <span className="section-badge">HỘP MỪNG CƯỚI</span>
        <h2 className="section-title">Gửi Mừng Hạnh Phúc</h2>
        <div className="section-ornament-line">
          <span className="line" />
          <span className="knot"><GiftBoxIcon size={20} /></span>
          <span className="line" />
        </div>
        <p className="section-desc">
          Sự hiện diện và lời chúc phúc của quý khách là niềm vinh hạnh lớn nhất của chúng mình.
          Dành cho những người thân, bạn bè ở xa không thể tham dự trực tiếp:
        </p>
      </div>

      <div className="gift-cards-row">
        {orderedProfiles.map((entry, idx) => (
          <div
            key={entry.key}
            className={`gift-account-card ${entry.cardClass}`}
            data-aos="fade-up"
            data-aos-delay={(idx + 1) * 100}
          >
            <div className="gift-card-badge">
              {entry.icon}
              <span>{entry.badge}</span>
            </div>
            <h3 className="gift-person-name">{entry.person.fullName}</h3>

            <div className="gift-qr-wrapper">
              <img
                src={entry.person.qrUrl}
                alt={entry.alt}
                className="gift-qr-img"
                loading="lazy"
              />
            </div>

            <div className="gift-bank-details">
              <p className="bank-name">Ngân hàng: <strong>{entry.person.bank}</strong></p>
              <p className="account-number">
                STK: <strong className="stk-highlight">{entry.person.accountNumber}</strong>
              </p>
              <p className="account-holder">Chủ TK: {entry.person.accountName}</p>
            </div>

            <button
              type="button"
              className={`copy-stk-btn ${copiedKey === entry.key ? 'copied' : ''}`}
              onClick={() => handleCopy(entry.person.accountNumber, entry.key)}
            >
              {copiedKey === entry.key ? (
                <>
                  <CheckIcon size={14} />
                  <span>Đã sao chép STK!</span>
                </>
              ) : (
                <>
                  <CopyIcon size={14} />
                  <span>Sao Chép Số Tài Khoản</span>
                </>
              )}
            </button>
          </div>
        ))}
      </div>

      {/* Dress Code Section */}
      {dressCode && dressCode.length > 0 && (
        <div className="dress-code-box" data-aos="fade-up" data-aos-delay="150">
          <div className="dress-code-header">
            <span className="dress-code-eyebrow">
              <DressCodeIcon size={14} />
              <span>DRESS CODE</span>
            </span>
            <h4 className="dress-code-title">Gợi Ý Màu Sắc Trang Phục</h4>
            <p className="dress-code-subtitle">
              Để có những bức ảnh kỷ niệm tuyệt đẹp và đồng điệu cùng concept đám cưới
            </p>
          </div>
          <div className="dress-palette-row">
            {dressCode.map((item, idx) => (
              <div key={idx} className="palette-item">
                <span
                  className="palette-color-circle"
                  style={{ backgroundColor: item.color }}
                  aria-hidden="true"
                />
                <span className="palette-color-name">{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default GiftBoxSection;
