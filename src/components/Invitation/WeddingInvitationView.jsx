import React, { useState, useEffect, useRef, useMemo } from 'react';
import CoverPreloadSection from './CoverPreloadSection';
import FloatingActions from './FloatingActions';
import CoupleIntroSection from './CoupleIntroSection';
import CountdownBannerSection from './CountdownBannerSection';
import SaveTheDateCalendar from './SaveTheDateCalendar';
import ScheduleSection from './ScheduleSection';
import PhotoGallerySection from './PhotoGallerySection';
import RsvpSection from './RsvpSection';
import WishesGuestbookSection from './WishesGuestbookSection';
import GiftBoxSection from './GiftBoxSection';
import ThankYouSection from './ThankYouSection';
import useScrollReveal from './useScrollReveal';
import './Invitation.css';

const TRAI_SLUGS = ['nhatrai', 'nha-trai', 'trai', 'groom', 'chu-re', 'chure'];
const GAI_NOON_SLUGS = ['nhagai10h', 'nha-gai-10h', 'nhagai-10h', 'nhagaitrua', 'nha-gai-trua', 'nhagai-trua', 'gai10h', 'gaitrua'];
const GAI_SLUGS = ['nhagai', 'nha-gai', 'gai', 'bride', 'co-dau', 'codau'];
const GUEST_PREFIX_SLUGS = ['moi', 'guest', 'khach', 'to'];

const decodeSegmentSafe = (segment) => {
  try {
    return decodeURIComponent(segment);
  } catch {
    return segment;
  }
};

const formatGuestSegment = (raw) =>
  raw
    .replace(/[-_+]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

/**
 * Parses URL path & query string for side separation, 10h noon session, and guest name:
 * - /nhatrai/Anh-Nam      -> sideMode: 'trai', brideSession: '16h30', guestName: 'Anh Nam'
 * - /nhagai/Chi-Lan       -> sideMode: 'gai',  brideSession: '16h30', guestName: 'Chi Lan'
 * - /nhagai10h/Anh-Minh   -> sideMode: 'gai',  brideSession: '10h',   guestName: 'Anh Minh'
 * - /nhagai/10h/Anh-Minh  -> sideMode: 'gai',  brideSession: '10h',   guestName: 'Anh Minh'
 * - /moi/Anh-Nam or /Anh-Nam -> sideMode: 'all', guestName: 'Anh Nam'
 */
const parseInvitationRoute = () => {
  if (typeof window === 'undefined') {
    return { sideMode: 'all', brideSession: '16h30', guestName: '' };
  }

  const segments = window.location.pathname
    .split('/')
    .filter(Boolean)
    .map(decodeSegmentSafe);

  const params = new URLSearchParams(window.location.search);
  const queryGuest =
    params.get('to') ||
    params.get('guest') ||
    params.get('k') ||
    params.get('khach') ||
    params.get('name') ||
    '';

  let sideMode = 'all';
  let brideSession = '16h30';
  let pathGuest = '';

  if (segments.length > 0) {
    const first = segments[0].toLowerCase();
    if (TRAI_SLUGS.includes(first)) {
      sideMode = 'trai';
      const rest = segments.slice(1).filter((s) => !s.includes('.'));
      if (rest.length > 0) pathGuest = formatGuestSegment(rest.join(' '));
    } else if (GAI_NOON_SLUGS.includes(first)) {
      sideMode = 'gai';
      brideSession = '10h';
      const rest = segments.slice(1).filter((s) => !s.includes('.'));
      if (rest.length > 0) pathGuest = formatGuestSegment(rest.join(' '));
    } else if (GAI_SLUGS.includes(first)) {
      sideMode = 'gai';
      let rest = segments.slice(1).filter((s) => !s.includes('.'));
      if (rest.length > 0 && ['10h', 'trua', 'noon'].includes(rest[0].toLowerCase())) {
        brideSession = '10h';
        rest = rest.slice(1);
      }
      if (rest.length > 0) pathGuest = formatGuestSegment(rest.join(' '));
    } else if (GUEST_PREFIX_SLUGS.includes(first)) {
      const rest = segments.slice(1).filter((s) => !s.includes('.'));
      if (rest.length > 0) pathGuest = formatGuestSegment(rest.join(' '));
    } else if (!segments[0].includes('.')) {
      const cleanParts = segments.filter((s) => !s.includes('.'));
      if (cleanParts.length > 0) pathGuest = formatGuestSegment(cleanParts.join(' '));
    }
  }

  if (sideMode === 'all') {
    const sideParam = (params.get('nha') || params.get('side') || '').toLowerCase();
    if (TRAI_SLUGS.includes(sideParam)) sideMode = 'trai';
    else if (GAI_NOON_SLUGS.includes(sideParam)) {
      sideMode = 'gai';
      brideSession = '10h';
    } else if (GAI_SLUGS.includes(sideParam)) sideMode = 'gai';
  }

  const caParam = (params.get('ca') || params.get('session') || '').toLowerCase();
  if (sideMode === 'gai' && ['10h', 'trua', 'noon'].includes(caParam)) {
    brideSession = '10h';
  }

  return {
    sideMode,
    brideSession,
    guestName: (queryGuest || pathGuest).trim(),
  };
};

/**
 * WeddingInvitationView:
 * Online Wedding Invitation Suite for Việt Cường & Minh Hồng
 */
const WeddingInvitationView = ({
  invitationData,
  audioPlaying,
  onToggleAudio,
  songTitle,
  songShortTitle,
  hasPlaylist = false,
  onNextTrack,
}) => {
  const [{ sideMode, brideSession, guestName }] = useState(() => parseInvitationRoute());
  const isBrideNoon = sideMode === 'gai' && brideSession === '10h';

  const effectiveInvitationData = useMemo(() => {
    if (!isBrideNoon || !invitationData?.schedule?.day1) return invitationData;
    const origDay1 = invitationData.schedule.day1;
    return {
      ...invitationData,
      schedule: {
        ...invitationData.schedule,
        day1: {
          ...origDay1,
          badge: 'TIỆC TRƯA THÂN MẬT & LỄ VU QUY',
          title: 'Tiệc Trưa Mừng Hỷ & Lễ Vu Quy Nhà Gái',
          targetDate: '2026-12-26T10:00:00+07:00',
          events: [
            {
              time: '09:00 (T7)',
              title: 'Nhà Trai Xuất Phát & Lễ Ăn Hỏi (Thứ Bảy 26.12)',
              desc: 'Đoàn Nhà Trai khởi hành lúc 09:00 sáng mang tráp sính lễ sang Tư Gia Nhà Gái làm Lễ Ăn Hỏi & thắp hương Gia Tiên',
            },
            {
              time: '10:00 (T7)',
              title: 'Đón Khách & Tiệc Trưa Thân Mật (Thứ Bảy 26.12)',
              desc: 'Kính mời anh chị em đồng nghiệp và bạn bè thân hữu đến chung vui, nâng ly dự Tiệc Trưa lúc 10:00 Thứ Bảy (26.12) tại Tư Gia Nhà Gái',
            },
            {
              time: '12:00 (CN)',
              title: 'Lễ Vu Quy & Đón Dâu (Chủ Nhật 27.12)',
              desc: 'Đoàn xe hoa Nhà Trai sang Tư Gia Nhà Gái lúc 12:00 trưa Chủ Nhật cử hành Lễ Vu Quy và rước cô dâu Lê Minh Hồng về dinh',
            },
            {
              time: '13:15 (CN)',
              title: 'Đưa Dâu Về Nhà Trai & Thành Hôn',
              desc: 'Gia đình hai họ cùng đưa cô dâu sang Tư Gia Nhà Trai thực hiện nghi lễ Thành Hôn thiêng liêng trước bàn thờ Gia Tiên',
            },
          ],
        },
      },
    };
  }, [invitationData, isBrideNoon]);

  // Preselected schedule tab
  const [activeTab, setActiveTab] = useState(() => (sideMode === 'gai' ? 'gai' : 'trai'));

  // Detect mobile vs desktop view
  const [isMobile, setIsMobile] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.innerWidth < 768;
  });

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Cover screen open state & curtain parting state
  const [isOpened, setIsOpened] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('opened') === 'true';
  });
  const [isRevealingCurtains, setIsRevealingCurtains] = useState(false);

  // Activate AOS-style scroll reveal hook
  useScrollReveal('[data-aos], .reveal-on-scroll', isOpened || isRevealingCurtains);

  // Lock body scroll while cover is closed; unlock smoothly when opened
  useEffect(() => {
    if (isOpened) {
      document.body.classList.add('is-invitation-mode');
      document.documentElement.classList.add('is-invitation-mode');
    } else {
      document.body.classList.remove('is-invitation-mode');
      document.documentElement.classList.remove('is-invitation-mode');
    }
    return () => {
      document.body.classList.remove('is-invitation-mode');
      document.documentElement.classList.remove('is-invitation-mode');
    };
  }, [isOpened]);

  const scrollProgressRef = useRef(null);

  // Smooth scroll progress bar via requestAnimationFrame (zero reflow)
  useEffect(() => {
    if (!isOpened) return undefined;
    let ticking = false;
    const updateProgress = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(Math.max(scrollTop / docHeight, 0), 1) : 0;
      if (scrollProgressRef.current) {
        scrollProgressRef.current.style.transform = `scaleX(${progress})`;
      }
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateProgress);
        ticking = true;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    updateProgress();
    return () => window.removeEventListener('scroll', onScroll);
  }, [isOpened]);

  // Synchronous on-click handler: start music inside browser gesture & reveal content under parting curtains
  const handleStartOpening = () => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setIsRevealingCurtains(true);
    if (!audioPlaying && onToggleAudio) {
      onToggleAudio();
    }
  };

  const handleOpenInvitation = () => {
    setIsOpened(true);
    setIsRevealingCurtains(false);
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const baseTitle =
      sideMode === 'trai'
        ? 'Việt Cường & Minh Hồng — Thiệp Cưới Nhà Trai'
        : sideMode === 'gai'
        ? 'Minh Hồng & Việt Cường — Thiệp Cưới Nhà Gái'
        : 'Việt Cường & Minh Hồng — Wedding Invitation';
    document.title = guestName ? `Kính mời ${guestName} — ${baseTitle}` : baseTitle;
  }, [sideMode, guestName]);

  const handleSelectDateFromCalendar = (key) => {
    if (sideMode === 'all') {
      setActiveTab(key);
    }
    scrollToSection('schedule');
  };

  return (
    <div className={`wedding-invitation-app mobile-pro-theme ${isMobile ? 'device-mobile' : 'device-desktop'}`}>
      {/* Top Delicate Scroll Progress Line */}
      {isOpened && (
        <div className="scroll-progress-track" aria-hidden="true">
          <div ref={scrollProgressRef} className="scroll-progress-fill" />
        </div>
      )}

      {/* 1. Fullscreen Royal Song Phụng Preload Cover Screen */}
      {!isOpened && (
        <CoverPreloadSection
          data={effectiveInvitationData}
          onStartOpening={handleStartOpening}
          onOpen={handleOpenInvitation}
          isOpened={isOpened}
          guestName={guestName}
          sideMode={sideMode}
          brideSession={brideSession}
        />
      )}

      {/* 2. Floating Persistent Action Controls (Music Disc, Quick Actions & Gift Button) */}
      {isOpened && (
        <FloatingActions
          audioPlaying={audioPlaying}
          onToggleAudio={onToggleAudio}
          onScrollTo={scrollToSection}
          groom={effectiveInvitationData.groom}
          bride={effectiveInvitationData.bride}
          songTitle={songTitle || effectiveInvitationData.songTitle || 'Cưới Thôi - Masew x Masiu x B Ray x TAP'}
          songShortTitle={songShortTitle || 'Cưới Thôi'}
          hasPlaylist={hasPlaylist}
          onNextTrack={onNextTrack}
          defaultGiftTab={sideMode === 'gai' ? 'bride' : 'groom'}
        />
      )}

      {/* 3. Main Wedding Content (Visible right underneath parting curtains!) */}
      <main
        className={`invitation-main-content ${
          isOpened ? 'is-revealed' : isRevealingCurtains ? 'is-revealing-under-curtains' : 'envelope-sealed-behind'
        }`}
      >
        {/* Editorial Magazine Hero Spread (Asymmetric Desktop Split + Immersive Mobile Cover) */}
        <header className="invitation-header-greeting hero-magazine-header" data-aos="fade-in">
          {/* Subtle Top Editorial Masthead (no circle seal, no pill border) */}
          <div className="hero-masthead-bar">
            <span className="masthead-kicker">THE WEDDING OF</span>
            <span className="masthead-divider" aria-hidden="true" />
            <span className="masthead-ceremony">
              {sideMode === 'trai'
                ? 'TIỆC CƯỚI & ĐẠI LỄ THÀNH HÔN'
                : isBrideNoon
                ? 'TIỆC TRƯA MỪNG HỶ • NHÀ GÁI (10:00 T7)'
                : sideMode === 'gai'
                ? 'LỄ ĂN HỎI, TIỆC CƯỚI & LỄ VU QUY'
                : 'LỄ THÀNH HÔN & LỄ VU QUY'}
            </span>
          </div>

          <div className="hero-editorial-grid">
            {/* Editorial Typography Column (Desktop Left / Mobile Caption Integrated) */}
            <div className="hero-editorial-copy">
              <p className="hero-overline-label">
                {sideMode === 'trai'
                  ? 'THIỆP MỜI NHÀ TRAI • HÀ NỘI'
                  : sideMode === 'gai'
                  ? 'THIỆP MỜI NHÀ GÁI • HÀ NỘI'
                  : 'SAVE THE DATE • HÀ NỘI'}
              </p>

              <h1 className="hero-couple-display">
                <span className="hero-name-primary">{invitationData.groom?.shortName || 'Việt Cường'}</span>
                <span className="hero-name-secondary">
                  <span className="hero-amp">&amp;</span>{' '}
                  <span>{invitationData.bride?.shortName || 'Minh Hồng'}</span>
                </span>
              </h1>

              <div className="hero-date-architectural">
                <div className="hero-date-col">
                  <span className="date-meta-label">NGÀY CƯỚI</span>
                  <strong className="date-meta-main">26 — 27 . 12 . 2026</strong>
                </div>
                <span className="date-col-sep" aria-hidden="true" />
                <div className="hero-date-col">
                  <span className="date-meta-label">ÂM LỊCH</span>
                  <span className="date-meta-sub">18 — 19.11 năm Bính Ngọ</span>
                </div>
              </div>

              <blockquote className="hero-editorial-quote">
                “Chúng ta đã cùng nhau đi qua nhiều thăng trầm để nhận ra rằng được ở bên nhau là điều quý giá nhất.”
              </blockquote>

              {guestName && (
                <div className="hero-guest-dedication" data-aos="fade-up" data-aos-delay="120">
                  <span className="guest-dedication-label">TRÂN TRỌNG KÍNH MỜI</span>
                  <strong className="guest-dedication-name">{guestName}</strong>
                </div>
              )}

              <button
                type="button"
                className="hero-scroll-cue"
                onClick={() => scrollToSection('about')}
              >
                <span>Khám phá thiệp mời</span>
                <span className="cue-arrow" aria-hidden="true">↓</span>
              </button>
            </div>

            {/* Luminous Portrait Photography Column */}
            <div className="hero-editorial-photo-wrap" data-aos="fade-up" data-aos-delay="80">
              <div className="hero-photo-stage">
                <img
                  src={process.env.PUBLIC_URL + '/photos/HUY01351.jpg'}
                  alt="Nguyễn Việt Cường & Lê Minh Hồng"
                  className="hero-editorial-img"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = process.env.PUBLIC_URL + '/photos/HUY01438.jpg';
                  }}
                />
                <div className="hero-photo-note-overlay">
                  <span className="hero-mobile-kicker">26 — 27 . 12 . 2026</span>
                  <div className="hero-mobile-names">
                    <span>{invitationData.groom?.shortName || 'Việt Cường'}</span>
                    <span className="mobile-amp">&amp;</span>
                    <span>{invitationData.bride?.shortName || 'Minh Hồng'}</span>
                  </div>
                  <p className="hero-note-quote">
                    “Chúng ta đã cùng nhau đi qua nhiều thăng trầm để nhận ra rằng được ở bên nhau là điều quý giá nhất.”
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Guest Dedication (shown right beneath hero photo on small screens) */}
          {guestName && (
            <div className="header-personalized-guest-box hero-guest-mobile-only" data-aos="fade-up" data-aos-delay="140">
              <span className="guest-box-label">TRÂN TRỌNG KÍNH MỜI</span>
              <h2 className="guest-box-name">{guestName}</h2>
              <p className="guest-box-sub">Đến chung vui cùng gia đình chúng tôi trong ngày trọng đại</p>
            </div>
          )}
        </header>

        {/* Section 1: The Groom & The Bride (#about) */}
        <CoupleIntroSection
          groom={invitationData.groom}
          bride={invitationData.bride}
          sideMode={sideMode}
        />

        {/* Section 2: Countdown Banner with Rounded Arch & Pulsing Heart (#countdown) */}
        <CountdownBannerSection
          targetDate={
            sideMode === 'trai'
              ? effectiveInvitationData.schedule?.day2?.targetDate || '2026-12-26T16:30:00+07:00'
              : effectiveInvitationData.schedule?.day1?.targetDate || '2026-12-26T16:30:00+07:00'
          }
        />

        {/* Section 3: Save The Date Calendar (December 2026 with Days 26 & 27 Highlighted) */}
        <SaveTheDateCalendar
          onSelectDate={handleSelectDateFromCalendar}
          sideMode={sideMode}
          brideSession={brideSession}
        />

        {/* Section 4: Schedule, Wedding Timeline & Google Maps (#schedule / #invitation) */}
        <ScheduleSection
          schedule={effectiveInvitationData.schedule}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          sideMode={sideMode}
          brideSession={brideSession}
        />

        {/* Section 5: Photo Album "Khoảnh Khắc Đáng Nhớ" (20 Photos with Staggered Collage & Lightbox) (#gallery) */}
        <PhotoGallerySection
          gallery={effectiveInvitationData.gallery}
        />

        {/* Section 7: RSVP Attendance Confirmation Form (#rsvp / #wish) */}
        <RsvpSection
          scriptUrl={effectiveInvitationData.wishesScriptUrl}
          defaultGuestName={guestName}
          defaultSide={sideMode === 'gai' ? 'gai' : 'trai'}
          brideSession={brideSession}
        />

        {/* Section 8: Live Wishes Guestbook Stream (#wishes / #wish) */}
        <WishesGuestbookSection
          scriptUrl={invitationData.wishesScriptUrl}
          defaultSide={sideMode === 'trai' ? 'trai' : sideMode === 'gai' ? 'gai' : 'chung'}
          defaultGuestName={guestName}
        />

        {/* Section 9: Gift Box & Dress Code Palette (#gift) */}
        <GiftBoxSection
          groom={invitationData.groom}
          bride={invitationData.bride}
          dressCode={invitationData.dressCode}
          sideMode={sideMode}
        />

        {/* Section 10: Thank You Closing (#thankyou) */}
        <ThankYouSection
          groomName={invitationData.groom?.shortName || 'Việt Cường'}
          brideName={invitationData.bride?.shortName || 'Minh Hồng'}
        />
      </main>
    </div>
  );
};

export default WeddingInvitationView;
