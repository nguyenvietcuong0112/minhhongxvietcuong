import React, { useState, useEffect, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';

/**
 * PhotoGallerySection: Curated Preview & Interactive Album Lightbox
 * - Shows a curated preview of 5 signature moments on the page (no long scroll)
 * - Clicking any photo or "Xem Chi Tiết Album" opens the full Lightbox with swipe, keyboard arrows & thumbnail strip
 */
const PhotoGallerySection = ({ gallery }) => {
  const [selectedIdx, setSelectedIdx] = useState(null);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const swipeRef = useRef({ startX: 0, startY: 0, startTime: 0, axis: null });
  const dragOffsetRef = useRef(0);
  const thumbsStripRef = useRef(null);

  const photos = gallery || [];
  const previewLimit = 5;
  const previewPhotos = photos.slice(0, previewLimit);

  const selectedPhoto = selectedIdx !== null ? photos[selectedIdx] : null;

  const handlePrev = useCallback((e) => {
    if (e) e.stopPropagation();
    if (!photos.length) return;
    setSelectedIdx((prev) => (prev > 0 ? prev - 1 : photos.length - 1));
  }, [photos.length]);

  const handleNext = useCallback((e) => {
    if (e) e.stopPropagation();
    if (!photos.length) return;
    setSelectedIdx((prev) => (prev < photos.length - 1 ? prev + 1 : 0));
  }, [photos.length]);

  const resetDrag = () => {
    swipeRef.current.axis = null;
    dragOffsetRef.current = 0;
    setIsDragging(false);
    setDragOffset(0);
  };

  const handleTouchStart = (e) => {
    if (e.touches.length !== 1) return;
    const touch = e.touches[0];
    swipeRef.current = {
      startX: touch.clientX,
      startY: touch.clientY,
      startTime: Date.now(),
      axis: null,
    };
    dragOffsetRef.current = 0;
    setIsDragging(true);
  };

  const handleTouchMove = (e) => {
    if (e.touches.length !== 1 || !isDragging) return;
    const touch = e.touches[0];
    const dx = touch.clientX - swipeRef.current.startX;
    const dy = touch.clientY - swipeRef.current.startY;

    if (!swipeRef.current.axis) {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
      swipeRef.current.axis = Math.abs(dx) >= Math.abs(dy) ? 'x' : 'y';
    }

    if (swipeRef.current.axis === 'x') {
      dragOffsetRef.current = dx;
      setDragOffset(dx);
    }
  };

  const handleTouchEnd = () => {
    const dx = dragOffsetRef.current;
    const elapsed = Date.now() - swipeRef.current.startTime;
    const isSwipe =
      swipeRef.current.axis === 'x' &&
      (Math.abs(dx) > 42 || (Math.abs(dx) > 18 && elapsed < 260));

    if (isSwipe) {
      if (dx < 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
    resetDrag();
  };

  useEffect(() => {
    if (selectedIdx === null) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedIdx(null);
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIdx, handlePrev, handleNext]);

  useEffect(() => {
    if (selectedIdx === null || !thumbsStripRef.current) return;
    const activeThumb = thumbsStripRef.current.children[selectedIdx];
    if (activeThumb && activeThumb.scrollIntoView) {
      activeThumb.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  }, [selectedIdx]);

  return (
    <section className="invitation-section gallery-section" id="gallery">
      <div className="section-header" data-aos="fade-up">
        <span className="section-badge">ALBUM ẢNH CƯỚI</span>
        <h2 className="section-title">Khoảnh Khắc Ngọt Ngào</h2>
        <div className="section-ornament-line">
          <span className="line" />
          <span className="knot">✦</span>
          <span className="line" />
        </div>
        <p className="section-desc">
          Lưu giữ những khung hình hạnh phúc nhất trên hành trình chung đôi của Việt Cường &amp; Minh Hồng. Chạm vào từng bức ảnh để ngắm trọn bộ album.
        </p>
      </div>

      {/* Staggered Asymmetric 5-Photo Editorial Collage (Nét Ký Style) */}
      <div className="nk-gallery-collage">
        {previewPhotos.map((photo, i) => (
          <div
            key={photo.id || i}
            className={`nk-collage-tile tile-${i}`}
            onClick={() => setSelectedIdx(i)}
            data-aos={i % 2 === 0 ? 'fade-up' : 'fade-left'}
            data-aos-delay={i * 75}
          >
            <img
              src={photo.url}
              alt={photo.title || 'Ảnh cưới'}
              className="nk-collage-img"
              loading="lazy"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = process.env.PUBLIC_URL + '/photos/HUY01786.jpg';
              }}
            />
            <div className="nk-tile-hover">
              <span className="nk-tile-title">{photo.title}</span>
              <span className="nk-tile-hint">✦ Phóng to</span>
            </div>
          </div>
        ))}
      </div>

      {/* Editorial CTA Button to Open Full Album Detail Lightbox */}
      {photos.length > 0 && (
        <div className="gallery-cta-wrap" data-aos="fade-up" data-aos-delay="120">
          <button
            type="button"
            className="gallery-open-album-btn"
            onClick={() => setSelectedIdx(0)}
          >
            <span>Xem Chi Tiết Album ({photos.length} Ảnh)</span>
            <span className="btn-sparkle">✦</span>
          </button>
        </div>
      )}

      {/* Fullscreen Lightbox Detail Viewer with Thumbnail Strip */}
      {selectedPhoto && createPortal(
        <div className="gallery-lightbox-backdrop" onClick={() => setSelectedIdx(null)}>
          <div className="lightbox-content-box" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="lightbox-close-btn"
              onClick={() => setSelectedIdx(null)}
              aria-label="Đóng"
            >
              ✕
            </button>

            <div
              className="lightbox-stage"
              onTouchStart={(e) => {
                if (e.target.closest && e.target.closest('button')) return;
                handleTouchStart(e);
              }}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
              onTouchCancel={resetDrag}
            >
              <button
                type="button"
                className="lightbox-nav-btn prev"
                onClick={handlePrev}
                title="Ảnh trước"
                aria-label="Ảnh trước"
              >
                ‹
              </button>

              <div
                className="lightbox-swipe-track"
                style={{
                  transform: dragOffset ? `translate3d(${dragOffset}px, 0, 0)` : undefined,
                  transition: isDragging ? 'none' : 'transform 0.24s cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              >
                <img
                  key={selectedIdx}
                  src={selectedPhoto.url}
                  alt={selectedPhoto.title}
                  className="lightbox-full-img"
                  draggable={false}
                />
              </div>

              <button
                type="button"
                className="lightbox-nav-btn next"
                onClick={handleNext}
                title="Ảnh sau"
                aria-label="Ảnh sau"
              >
                ›
              </button>
            </div>

            <div className="lightbox-info-bar">
              <span className="lightbox-counter">
                {selectedIdx + 1} / {photos.length} {selectedPhoto.category ? `• ${selectedPhoto.category}` : ''}
              </span>
              <p className="lightbox-caption-text">{selectedPhoto.title}</p>
              {selectedPhoto.caption && (
                <p className="lightbox-sub-text">{selectedPhoto.caption}</p>
              )}
            </div>

            {/* Scrollable Thumbnail Strip for Quick Jumping */}
            <div ref={thumbsStripRef} className="lightbox-thumbs-strip" aria-label="Danh sách ảnh trong album">
              {photos.map((thumb, idx) => (
                <button
                  key={thumb.id || idx}
                  type="button"
                  className={`lightbox-thumb-btn ${idx === selectedIdx ? 'active' : ''}`}
                  onClick={() => setSelectedIdx(idx)}
                  aria-label={thumb.title || `Ảnh ${idx + 1}`}
                >
                  <img
                    src={thumb.url}
                    alt=""
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = process.env.PUBLIC_URL + '/photos/HUY01786.jpg';
                    }}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>,
        document.body
      )}
    </section>
  );
};

export default PhotoGallerySection;
