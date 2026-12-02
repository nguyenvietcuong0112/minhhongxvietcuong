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
const GiftBoxSection = ({ groom, bride, dressCode }) => {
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
        {/* Groom Card */}
        <div className="gift-account-card groom-card" data-aos="fade-up" data-aos-delay="100">
          <div className="gift-card-badge">
            <GroomBowtieIcon size={14} />
            <span>CHÚ RỂ</span>
          </div>
          <h3 className="gift-person-name">{groom.fullName}</h3>

          <div className="gift-qr-wrapper">
            <img
              src={groom.qrUrl}
              alt="Mã QR Chú rể"
              className="gift-qr-img"
              loading="lazy"
            />
          </div>

          <div className="gift-bank-details">
            <p className="bank-name">Ngân hàng: <strong>{groom.bank}</strong></p>
            <p className="account-number">
              STK: <strong className="stk-highlight">{groom.accountNumber}</strong>
            </p>
            <p className="account-holder">Chủ TK: {groom.accountName}</p>
          </div>

          <button
            type="button"
            className={`copy-stk-btn ${copiedKey === 'groom' ? 'copied' : ''}`}
            onClick={() => handleCopy(groom.accountNumber, 'groom')}
          >
            {copiedKey === 'groom' ? (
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

        {/* Bride Card */}
        <div className="gift-account-card bride-card" data-aos="fade-up" data-aos-delay="200">
          <div className="gift-card-badge">
            <BrideBlossomIcon size={14} />
            <span>CÔ DÂU</span>
          </div>
          <h3 className="gift-person-name">{bride.fullName}</h3>

          <div className="gift-qr-wrapper">
            <img
              src={bride.qrUrl}
              alt="Mã QR Cô dâu"
              className="gift-qr-img"
              loading="lazy"
            />
          </div>

          <div className="gift-bank-details">
            <p className="bank-name">Ngân hàng: <strong>{bride.bank}</strong></p>
            <p className="account-number">
              STK: <strong className="stk-highlight">{bride.accountNumber}</strong>
            </p>
            <p className="account-holder">Chủ TK: {bride.accountName}</p>
          </div>

          <button
            type="button"
            className={`copy-stk-btn ${copiedKey === 'bride' ? 'copied' : ''}`}
            onClick={() => handleCopy(bride.accountNumber, 'bride')}
          >
            {copiedKey === 'bride' ? (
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
