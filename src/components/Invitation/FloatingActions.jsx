import React, { useState } from 'react';
import {
  MusicNoteIcon,
  RefreshIcon,
  GiftBoxIcon,
  CalendarIcon,
  QuillIcon,
  GroomBowtieIcon,
  BrideBlossomIcon,
  CopyIcon,
  CheckIcon,
  DownloadIcon,
} from './LuxuryIcons';

/**
 * FloatingActions:
 * 1. Fixed floating spinning music disc (top right)
 * 2. Fixed floating action dock (bottom right): Xác nhận tham dự, Gửi lời chúc, Mừng cưới
 * 3. Modal Gift with VietQR & 1-click copy STK
 */
const FloatingActions = ({
  audioPlaying,
  onToggleAudio,
  onScrollTo,
  groom,
  bride,
  songTitle = 'Dắt Anh Về Nhà - ICM x Thoại Nghi x Trung Đức',
  songShortTitle = 'Dắt Anh Về Nhà',
  hasPlaylist = false,
  onNextTrack,
  defaultGiftTab = 'groom',
}) => {
  const [isGiftModalOpen, setIsGiftModalOpen] = useState(false);
  const [activeGiftTab, setActiveGiftTab] = useState(defaultGiftTab || 'groom'); // 'groom' or 'bride'
  const [copiedKey, setCopiedKey] = useState(null);

  const handleCopy = (text, key) => {
    if (!text) return;
    navigator.clipboard?.writeText(text).then(() => {
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2500);
    }).catch(() => {
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2500);
    });
  };

  const currentPerson = activeGiftTab === 'groom' ? groom : bride;

  return (
    <>
      {/* 1. Floating Music Disc & Track Switcher (Fixed Top-Right) */}
      <div className="floating-music-module">
        {hasPlaylist && onNextTrack && (
          <button
            type="button"
            className="floating-track-btn"
            onClick={onNextTrack}
            title={`Đang phát: ${songTitle} — Chạm để đổi bài`}
            aria-label="Đổi bài nhạc nền"
          >
            <span className="track-name-short">{songShortTitle}</span>
            <RefreshIcon size={11} />
          </button>
        )}

        <button
          type="button"
          className={`floating-music-disc-btn ${audioPlaying ? 'is-playing' : 'is-paused'}`}
          onClick={onToggleAudio}
          title={audioPlaying ? `Tắt nhạc: ${songTitle}` : `Bật nhạc: ${songTitle}`}
          aria-label="Bật/Tắt nhạc nền"
        >
          {/* Vinyl Grooves & Spinning Center with Antique Gold Emblem */}
          <div className="vinyl-disc-face">
            <span className="vinyl-groove" />
            <span className="vinyl-groove-2" />
            <div className="vinyl-center-label royal-vinyl-center">
              <span className={`vinyl-hy-center ${audioPlaying ? '' : 'is-muted'}`}>
                <MusicNoteIcon size={13} />
              </span>
            </div>
          </div>
          {audioPlaying && (
            <>
              <span className="music-pulse-ring ring-1" />
              <span className="music-pulse-ring ring-2" />
            </>
          )}
        </button>
      </div>

      {/* 2. Floating Action Dock (Fixed Bottom-Right: Xác nhận tham dự, Gửi lời chúc, Mừng cưới) */}
      <div className="floating-gift-module floating-actions-dock" role="navigation" aria-label="Thao tác nhanh">
        <button
          type="button"
          className="floating-quick-btn"
          onClick={() => onScrollTo && onScrollTo('rsvp')}
          title="Xác nhận tham dự"
          aria-label="Đi tới phần xác nhận tham dự"
        >
          <span className="floating-quick-icon"><CalendarIcon size={14} /></span>
          <span className="floating-quick-label">Xác nhận tham dự</span>
        </button>

        <button
          type="button"
          className="floating-quick-btn"
          onClick={() => onScrollTo && onScrollTo('wishes')}
          title="Gửi lời chúc"
          aria-label="Đi tới phần gửi lời chúc"
        >
          <span className="floating-quick-icon"><QuillIcon size={14} /></span>
          <span className="floating-quick-label">Gửi lời chúc</span>
        </button>

        <button
          type="button"
          className="floating-gift-btn"
          onClick={() => setIsGiftModalOpen(true)}
          title="Hộp mừng cưới (Gửi quà & QR)"
          aria-label="Mở hộp mừng cưới"
        >
          <span className="gift-btn-icon"><GiftBoxIcon size={20} /></span>
          <span className="gift-btn-tooltip">Mừng Cưới</span>
        </button>
      </div>

      {/* 3. Gift Modal Popup */}
      {isGiftModalOpen && (
        <div
          className="gift-modal-backdrop"
          onClick={() => setIsGiftModalOpen(false)}
        >
          <div
            className="gift-modal-dialog"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              className="gift-modal-close-btn"
              onClick={() => setIsGiftModalOpen(false)}
              aria-label="Đóng hộp mừng cưới"
            >
              ✕
            </button>

            {/* Modal Header */}
            <div className="gift-modal-header">
              <span className="modal-gift-icon"><GiftBoxIcon size={30} /></span>
              <h3 className="gift-modal-title">Hộp Mừng Cưới</h3>
              <p className="gift-modal-desc">
                Cảm ơn tình cảm và lời chúc phúc của quý khách dành cho hai vợ chồng!
              </p>
            </div>

            {/* Groom / Bride Switcher Tabs */}
            <div className="gift-modal-tabs">
              <button
                type="button"
                className={`modal-tab-btn ${activeGiftTab === 'groom' ? 'active' : ''}`}
                onClick={() => setActiveGiftTab('groom')}
              >
                <span className="modal-tab-title">
                  <GroomBowtieIcon size={14} />
                  <span>Chú Rể</span>
                </span>
                <span className="tab-person-name">({groom?.shortName || 'Việt Cường'})</span>
              </button>
              <button
                type="button"
                className={`modal-tab-btn ${activeGiftTab === 'bride' ? 'active' : ''}`}
                onClick={() => setActiveGiftTab('bride')}
              >
                <span className="modal-tab-title">
                  <BrideBlossomIcon size={14} />
                  <span>Cô Dâu</span>
                </span>
                <span className="tab-person-name">({bride?.shortName || 'Minh Hồng'})</span>
              </button>
            </div>

            {/* QR Code & Banking Card Details */}
            <div className="gift-modal-body">
              <div className="gift-modal-qr-frame">
                <img
                  src={currentPerson?.qrUrl}
                  alt={`VietQR ${currentPerson?.fullName}`}
                  className="gift-modal-qr-img"
                  loading="lazy"
                />
              </div>

              <div className="gift-modal-bank-info">
                <p className="modal-bank-line">
                  Ngân hàng: <strong>{currentPerson?.bank}</strong>
                </p>
                <p className="modal-stk-line">
                  Số tài khoản: <strong className="stk-number">{currentPerson?.accountNumber}</strong>
                </p>
                <p className="modal-holder-line">
                  Chủ tài khoản: <strong>{currentPerson?.accountName}</strong>
                </p>
              </div>

              {/* Action Buttons: 1-Click Copy STK & Download QR */}
              <div className="gift-modal-actions">
                <button
                  type="button"
                  className={`modal-copy-btn ${copiedKey === activeGiftTab ? 'copied' : ''}`}
                  onClick={() => handleCopy(currentPerson?.accountNumber, activeGiftTab)}
                >
                  {copiedKey === activeGiftTab ? (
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

                {currentPerson?.qrUrl && (
                  <a
                    href={currentPerson.qrUrl}
                    download={`VietQR_MungCuoi_${currentPerson.shortName}.jpg`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="modal-download-qr-btn"
                  >
                    <DownloadIcon size={14} />
                    <span>Tải Mã QR Về Máy</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default FloatingActions;
