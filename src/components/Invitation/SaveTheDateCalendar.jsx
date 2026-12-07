import React from 'react';
import { BrideBlossomIcon, GroomBowtieIcon } from './LuxuryIcons';

/**
 * SaveTheDateCalendar: Lịch đánh dấu ngày cưới (Tháng 12 / 2026)
 * - Ngày 26/12/2026: Lễ Ăn Hỏi & Dự Tiệc tại Nhà Gái (18/11 Âm Lịch)
 * - Ngày 27/12/2026: Đại Lễ Thành Hôn & Tiệc Cưới tại Nhà Trai (19/11 Âm Lịch)
 */
const SaveTheDateCalendar = ({ onSelectDate, sideMode = 'all', brideSession = '16h30' }) => {
  // Calendar structure for December 2026
  // Dec 1, 2026 is Tuesday. Monday (T2) is day index 0, Tuesday (T3) is day index 1...
  // Days of week: T2 (Mon), T3 (Tue), T4 (Wed), T5 (Thu), T6 (Fri), T7 (Sat), CN (Sun)
  const weekdays = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];

  // December 2026 days: 1 empty slot for Monday, then 1 to 31
  const daysInMonth = Array.from({ length: 31 }, (_, i) => i + 1);
  const leadingBlanks = [null]; // Dec 1 is Tuesday, so 1 blank for Monday

  const calendarGrid = [...leadingBlanks, ...daysInMonth];
  const isGroom = sideMode === 'trai';
  const isBride = sideMode === 'gai';
  const isBrideNoon = isBride && brideSession === '10h';

  const satDesc = isGroom
    ? '09:00 Xuất phát Lễ Ăn Hỏi • 16:30 Tiệc Thứ 7 tại Tư gia Nhà Trai'
    : isBrideNoon
    ? '09:00 Lễ Ăn Hỏi • 10:00 Tiệc Trưa Thứ 7 (Đồng nghiệp & Bạn bè) tại Nhà Gái'
    : isBride
    ? '09:00 Lễ Ăn Hỏi • 16:30 Tiệc Thứ 7 tại Tư gia Nhà Gái'
    : '09:00 Lễ Ăn Hỏi • 16:30 Tiệc Thứ 7 tại Nhà Gái & Nhà Trai';

  const sunDesc = isGroom
    ? '12:00 Đón Dâu • 13:15 Đại Lễ Thành Hôn tại Tư gia Nhà Trai'
    : isBride
    ? '12:00 Lễ Vu Quy & Đưa Dâu tại Tư gia Nhà Gái'
    : 'Lễ Vu Quy Nhà Gái (12:00) • Đại Lễ Thành Hôn Nhà Trai';

  const renderLegends = () => (
    <>
      <div
        className={`legend-item ${isGroom ? 'trai' : 'gai'}`}
        onClick={() => onSelectDate && onSelectDate(isGroom ? 'trai' : 'gai')}
      >
        <span className="legend-icon">
          {isGroom ? <GroomBowtieIcon size={18} /> : <BrideBlossomIcon size={18} />}
        </span>
        <div className="legend-info">
          <strong>Thứ Bảy, 26.12.2026 (18.11 ÂL)</strong>
          <p>{satDesc}</p>
        </div>
      </div>

      <div
        className={`legend-item ${isBride ? 'gai' : 'trai'}`}
        onClick={() => onSelectDate && onSelectDate(isBride ? 'gai' : 'trai')}
      >
        <span className="legend-icon">
          {isBride ? <BrideBlossomIcon size={18} /> : <GroomBowtieIcon size={18} />}
        </span>
        <div className="legend-info">
          <strong>Chủ Nhật, 27.12.2026 (19.11 ÂL)</strong>
          <p>{sunDesc}</p>
        </div>
      </div>
    </>
  );

  return (
    <section className="invitation-section save-the-date-section" id="calendar">
      <div className="calendar-editorial-layout">
        {/* Left Column on Desktop: Header + Event Legends */}
        <div className="calendar-info-column" data-aos="fade-up">
          <div className="section-header calendar-side-header">
            <span className="section-badge">SAVE THE DATE</span>
            <h2 className="section-title">Lịch Đánh Dấu Ngày Cưới</h2>
            <p className="section-desc">
              Hai ngày trọng đại nhất của chúng mình trong tháng 12 năm 2026. Chạm vào từng mốc ngày để xem lịch trình chi tiết.
            </p>
          </div>

          <div className="calendar-legend-box calendar-legend-desktop">
            {renderLegends()}
          </div>
        </div>

        {/* Right Column on Desktop: December 2026 Grid Card */}
        <div className="calendar-card-wrapper" data-aos="fade-up" data-aos-delay="100">
          <div className="calendar-card">
            <div className="calendar-card-header">
              <span className="calendar-month-title">THÁNG 12 • 2026</span>
              <span className="calendar-lunar-title">Tháng 11 năm Bính Ngọ (Âm Lịch)</span>
            </div>

            <div className="calendar-weekdays-row">
              {weekdays.map((wd, i) => (
                <span key={i} className={`weekday-cell ${i >= 5 ? 'weekend' : ''}`}>
                  {wd}
                </span>
              ))}
            </div>

            <div className="calendar-days-grid">
              {calendarGrid.map((day, idx) => {
                if (day === null) {
                  return <span key={`blank-${idx}`} className="day-cell blank" />;
                }

                const isDay26 = day === 26;
                const isDay27 = day === 27;

                return (
                  <div
                    key={`day-${day}`}
                    className={`day-cell ${isDay26 ? 'marked day-26' : ''} ${isDay27 ? 'marked day-27' : ''}`}
                    onClick={() => {
                      if (isDay26 && onSelectDate) onSelectDate(isGroom ? 'trai' : 'gai');
                      if (isDay27 && onSelectDate) onSelectDate(isBride ? 'gai' : 'trai');
                    }}
                    title={
                      isDay26
                        ? `Thứ Bảy 26/12/2026: ${satDesc}`
                        : isDay27
                        ? `Chủ Nhật 27/12/2026: ${sunDesc}`
                        : `Ngày ${day} tháng 12`
                    }
                  >
                    {(isDay26 || isDay27) && (
                      <svg
                        className="day-heart-bg"
                        viewBox="0 0 44 40"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          className="day-heart-shape"
                          d="M22 9.5C19.6 3.6 9.8 2.4 5.6 8.2C1.6 13.7 3.5 22.8 22 36.2C40.5 22.8 42.4 13.7 38.4 8.2C34.2 2.4 24.4 3.6 22 9.5Z"
                        />
                      </svg>
                    )}
                    <span className="day-num">{day}</span>
                  </div>
                );
              })}
            </div>

            {/* Mobile-only Legend inside card */}
            <div className="calendar-legend-box calendar-legend-mobile">
              {renderLegends()}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SaveTheDateCalendar;
