import React from 'react';
import CountdownTimer from './CountdownTimer';
import {
  RingsCrestIcon,
  GroomBowtieIcon,
  BrideBlossomIcon,
  ManorArchIcon,
  MapPinIcon,
  MapFoldIcon,
  CalendarIcon,
} from './LuxuryIcons';

/**
 * ScheduleSection: 2-Day Wedding Event Schedule
 * Supports switching between:
 * - Ngày 26/12/2026: LỄ ĂN HỎI & TIỆC MỪNG TẠI NHÀ GÁI (18.11 Âm Lịch)
 * - Ngày 27/12/2026: ĐẠI LỄ THÀNH HÔN & TIỆC CƯỚI TẠI NHÀ TRAI (19.11 Âm Lịch)
 */
const ScheduleSection = ({ schedule, activeTab, onTabChange, sideMode = 'all', brideSession = '16h30' }) => {
  const isSingleSide = sideMode === 'trai' || sideMode === 'gai';
  const currentKey = isSingleSide ? sideMode : (activeTab || 'trai');
  const activeDay = currentKey === 'gai' ? schedule.day1 : schedule.day2;
  const isBrideNoon = currentKey === 'gai' && brideSession === '10h';

  // Generate Google Calendar Link
  const getGoogleCalendarUrl = (day) => {
    const isDay1 = day.key === 'gai';
    const title = encodeURIComponent(
      isDay1
        ? isBrideNoon
          ? 'Tiệc Trưa Nhà Gái (10:00) & Lễ Vu Quy - Việt Cường & Minh Hồng'
          : 'Lễ Ăn Hỏi & Dự Tiệc - Việt Cường & Minh Hồng'
        : 'Đại Lễ Thành Hôn & Tiệc Cưới - Việt Cường & Minh Hồng'
    );
    const details = encodeURIComponent(
      `Trân trọng kính mời quý khách đến chung vui cùng gia đình chúng tôi tại ${day.venueName}.`
    );
    const location = encodeURIComponent(day.venueAddress);
    // 2026-12-26 10:00 VN = 03:00Z -> 13:30 VN = 06:30Z
    const dates = isDay1
      ? isBrideNoon
        ? '20261226T030000Z/20261226T063000Z'
        : '20261226T020000Z/20261226T130000Z'
      : '20261226T020000Z/20261227T080000Z';

    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&details=${details}&location=${location}&dates=${dates}`;
  };

  return (
    <section className="invitation-section schedule-section" id="schedule">
      <div className="section-header" data-aos="fade-up">
        <span className="section-badge">LỊCH TRÌNH HÔN LỄ</span>
        <h2 className="section-title">Thời Gian & Địa Điểm Tổ Chức</h2>
        <div className="section-ornament-line">
          <span className="line" />
          <span className="knot"><RingsCrestIcon size={20} /></span>
          <span className="line" />
        </div>
        <p className="section-desc">
          {sideMode === 'trai'
            ? 'Trân trọng kính mời quý khách tới dự Lễ Ăn Hỏi (09:00 T7), Tiệc Thứ 7 (26.12) & Đại Lễ Thành Hôn Chủ Nhật (27.12) tại Tư Gia Nhà Trai:'
            : sideMode === 'gai' && isBrideNoon
            ? 'Trân trọng kính mời quý đồng nghiệp & bạn bè tới dự Tiệc Trưa Thân Mật lúc 10:00 Thứ Bảy (26.12) & Lễ Vu Quy Chủ Nhật (27.12) tại Tư Gia Nhà Gái:'
            : sideMode === 'gai'
            ? 'Trân trọng kính mời quý khách tới dự Lễ Ăn Hỏi (09:00 T7), Tiệc Thứ 7 (26.12) & Lễ Vu Quy Chủ Nhật (27.12) tại Tư Gia Nhà Gái:'
            : 'Tiệc Thứ 7 tại 2 gia đình (26.12) • Đại Lễ Thành Hôn Nhà Trai & Lễ Vu Quy Nhà Gái vào Chủ Nhật (27.12):'}
        </p>
      </div>

      {/* 2-Day Tab Switcher (only shown on unified root invitation) */}
      {!isSingleSide && (
        <div className="schedule-tabs-container" data-aos="fade-up" data-aos-delay="100">
          <button
            type="button"
            className={`schedule-tab-btn ${currentKey === 'trai' ? 'active' : ''}`}
            onClick={() => onTabChange('trai')}
          >
            <span className="tab-icon"><GroomBowtieIcon size={19} /></span>
            <div className="tab-text-wrap">
              <span className="tab-label">NHÀ TRAI</span>
              <span className="tab-date">Tiệc Thứ 7 (26.12) • Đại Lễ CN (27.12)</span>
            </div>
            {currentKey === 'trai' && <span className="tab-active-dot" />}
          </button>

          <button
            type="button"
            className={`schedule-tab-btn ${currentKey === 'gai' ? 'active' : ''}`}
            onClick={() => onTabChange('gai')}
          >
            <span className="tab-icon"><BrideBlossomIcon size={19} /></span>
            <div className="tab-text-wrap">
              <span className="tab-label">NHÀ GÁI</span>
              <span className="tab-date">Tiệc Thứ 7 (26.12) • Lễ Vu Quy CN (27.12)</span>
            </div>
            {currentKey === 'gai' && <span className="tab-active-dot" />}
          </button>
        </div>
      )}

      {/* Main Schedule Showcase Card */}
      <div className="schedule-card-main" data-aos="fade-up" data-aos-delay="150">
        <div key={currentKey} className="schedule-panel-anim">
          {/* Date Header Banner */}
          <div className="schedule-card-header">
            <span className="schedule-day-badge">
              {currentKey === 'gai' ? <BrideBlossomIcon size={13} /> : <GroomBowtieIcon size={13} />}
              <span>{activeDay.badge}</span>
            </span>
            <h3 className="schedule-card-title">{activeDay.title}</h3>
            
            <div className="schedule-date-badge-row">
              <div className="solar-date-highlight">
                <span className="weekday">{activeDay.dayOfWeek}</span>
                <span className="date-number">{activeDay.solarDate}</span>
              </div>
              <div className="lunar-date-sub">
                (Tức ngày {activeDay.lunarDate})
              </div>
            </div>
          </div>

          {/* Live Countdown Clock for this specific day */}
          <div className="schedule-countdown-wrapper">
            <CountdownTimer
              targetDate={activeDay.targetDate}
              title={`Đếm ngược đến ${activeDay.dayOfWeek}, ${activeDay.solarDate}`}
            />
          </div>

          {/* Timeline Events Breakdown */}
          <div className="schedule-timeline-list">
            <h4 className="timeline-block-title">CHƯƠNG TRÌNH NGÀY LỄ</h4>
            <div className="timeline-items">
              {activeDay.events.map((ev, i) => (
                <div key={i} className="timeline-item">
                  <div className="timeline-time-col">
                    <span className="time-bubble">{ev.time}</span>
                    {i < activeDay.events.length - 1 && <span className="timeline-connector-bar" />}
                  </div>
                  <div className="timeline-content-col">
                    <h5 className="event-item-title">{ev.title}</h5>
                    <p className="event-item-desc">{ev.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Venue Information Box */}
          <div className="schedule-venue-box">
            <div className="venue-icon-wrapper">
              <span className="venue-icon"><ManorArchIcon size={24} /></span>
            </div>
            <div className="venue-info">
              <p className="venue-subtitle">ĐỊA ĐIỂM TỔ CHỨC</p>
              <h4 className="venue-name">{activeDay.venueName}</h4>
              <p className="venue-address">
                <MapPinIcon size={14} />
                <span>{activeDay.venueAddress}</span>
              </p>
            </div>
          </div>

          {/* Interactive Google Map Visual Embed */}
          <div className="schedule-map-embed-wrapper">
            <iframe
              title={`Bản đồ chỉ đường - ${activeDay.venueName}`}
              src={`https://maps.google.com/maps?q=${encodeURIComponent(activeDay.mapEmbedQuery || activeDay.venueAddress)}&t=&z=16&ie=UTF8&iwloc=&output=embed`}
              width="100%"
              height="220"
              className="venue-map-iframe"
              allowFullScreen=""
              loading="lazy"
            />
          </div>

          {/* Action Buttons: Google Maps & Add to Calendar */}
          <div className="schedule-actions-row">
            <a
              href={activeDay.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="schedule-action-btn map-btn"
            >
              <span className="btn-icon"><MapFoldIcon size={16} /></span>
              <span>Mở Bản Đồ Chỉ Đường (Google Maps)</span>
            </a>

            <a
              href={getGoogleCalendarUrl(activeDay)}
              target="_blank"
              rel="noopener noreferrer"
              className="schedule-action-btn cal-btn"
            >
              <span className="btn-icon"><CalendarIcon size={16} /></span>
              <span>Thêm Vào Lịch Điện Thoại</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ScheduleSection;
