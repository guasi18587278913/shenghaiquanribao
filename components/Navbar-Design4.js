import { useState, useRef, useEffect } from 'react';

// 月历视图组件
function CalendarView({ availableDates, currentDate, onDateChange }) {
  const [currentMonth, setCurrentMonth] = useState(() => {
    if (currentDate) {
      const currentReport = availableDates.find(report => report.date === currentDate);
      if (currentReport && currentReport.isDateRange && currentReport.includeDates) {
        const firstDate = new Date(currentReport.includeDates[0]);
        return {
          year: firstDate.getFullYear(),
          month: firstDate.getMonth()
        };
      } else {
        const current = new Date(currentDate);
        if (!isNaN(current.getTime())) {
          return {
            year: current.getFullYear(),
            month: current.getMonth()
          };
        }
      }
    }
    
    const now = new Date();
    return {
      year: now.getFullYear(),
      month: now.getMonth()
    };
  });

  useEffect(() => {
    if (currentDate) {
      const currentReport = availableDates.find(report => report.date === currentDate);
      let targetDate;
      
      if (currentReport && currentReport.isDateRange && currentReport.includeDates) {
        targetDate = new Date(currentReport.includeDates[0]);
      } else {
        targetDate = new Date(currentDate);
      }
      
      if (!isNaN(targetDate.getTime())) {
        setCurrentMonth({
          year: targetDate.getFullYear(),
          month: targetDate.getMonth()
        });
      }
    }
  }, [currentDate, availableDates]);

  const getDaysInMonth = (year, month) => {
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startDayOfWeek = firstDay.getDay();
    
    const days = [];
    
    for (let i = startDayOfWeek - 1; i >= 0; i--) {
      const prevDate = new Date(year, month, -i);
      const fullDate = `${prevDate.getFullYear()}-${String(prevDate.getMonth() + 1).padStart(2, '0')}-${String(prevDate.getDate()).padStart(2, '0')}`;
      days.push({
        date: prevDate.getDate(),
        fullDate: fullDate,
        isCurrentMonth: false,
        hasReport: false
      });
    }
    
    for (let day = 1; day <= daysInMonth; day++) {
      const fullDate = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      
      const reportData = availableDates.find(report => {
        if (report.date === fullDate) {
          return true;
        }
        if (report.isDateRange && report.includeDates) {
          return report.includeDates.includes(fullDate);
        }
        return false;
      });
      
      const hasReport = !!reportData;
      
      days.push({
        date: day,
        fullDate,
        isCurrentMonth: true,
        hasReport,
        isDateRange: reportData?.isDateRange || false,
        displayName: reportData?.displayName || null,
        reportDate: reportData?.date || fullDate
      });
    }
    
    const remainingDays = 42 - days.length;
    for (let day = 1; day <= remainingDays; day++) {
      const nextDate = new Date(year, month + 1, day);
      const fullDate = `${nextDate.getFullYear()}-${String(nextDate.getMonth() + 1).padStart(2, '0')}-${String(nextDate.getDate()).padStart(2, '0')}`;
      days.push({
        date: day,
        fullDate: fullDate,
        isCurrentMonth: false,
        hasReport: false
      });
    }
    
    return days;
  };

  const days = getDaysInMonth(currentMonth.year, currentMonth.month);
  const monthNames = [
    '1月', '2月', '3月', '4月', '5月', '6月',
    '7月', '8月', '9月', '10月', '11月', '12月'
  ];
  const weekDays = ['日', '一', '二', '三', '四', '五', '六'];

  const navigateMonth = (direction) => {
    setCurrentMonth(prev => {
      const newMonth = direction === 'prev' ? prev.month - 1 : prev.month + 1;
      const newYear = prev.year + (newMonth < 0 ? -1 : newMonth > 11 ? 1 : 0);
      const adjustedMonth = newMonth < 0 ? 11 : newMonth > 11 ? 0 : newMonth;
      
      return {
        year: newYear,
        month: adjustedMonth
      };
    });
  };

  return (
    <div className="calendar-view">
      <div className="calendar-header">
        <button 
          className="month-nav-btn"
          onClick={() => navigateMonth('prev')}
        >
          ‹
        </button>
        <span className="month-title">
          {currentMonth.year}年{monthNames[currentMonth.month]}
        </span>
        <button 
          className="month-nav-btn"
          onClick={() => navigateMonth('next')}
        >
          ›
        </button>
      </div>
      
      <div className="calendar-grid">
        {weekDays.map(day => (
          <div key={day} className="weekday-header">
            {day}
          </div>
        ))}
        
        {days.map((day, index) => (
          <button
            key={index}
            className={`calendar-day ${
              !day.isCurrentMonth ? 'other-month' : ''
            } ${
              day.hasReport ? 'has-report' : ''
            } ${
              day.isDateRange ? 'date-range' : ''
            } ${
              day.reportDate === currentDate ? 'current' : ''
            }`}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              if (day.hasReport) {
                onDateChange(day.reportDate);
              }
            }}
            disabled={!day.hasReport}
            title={day.isDateRange ? day.displayName : null}
          >
            {day.isDateRange ? (
              <span className="range-text">{day.displayName}</span>
            ) : (
              day.date
            )}
          </button>
        ))}
      </div>
      
      <style jsx>{`
        .calendar-view {
          width: 360px;
          padding: 28px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-radius: 24px;
          box-shadow: 0 20px 40px rgba(102, 126, 234, 0.3);
          color: white;
        }
        
        .calendar-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 24px;
        }
        
        .month-nav-btn {
          width: 40px;
          height: 40px;
          border: 2px solid rgba(255, 255, 255, 0.3);
          background: rgba(255, 255, 255, 0.1);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 18px;
          color: white;
          cursor: pointer;
          transition: all 0.3s ease;
          backdrop-filter: blur(10px);
        }
        
        .month-nav-btn:hover {
          background: rgba(255, 255, 255, 0.2);
          border-color: rgba(255, 255, 255, 0.5);
          transform: scale(1.05);
        }
        
        .month-title {
          font-size: 20px;
          font-weight: 700;
          color: white;
          letter-spacing: 0.5px;
          text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        }
        
        .calendar-grid {
          display: grid;
          grid-template-columns: repeat(7, 1fr);
          gap: 6px;
        }
        
        .weekday-header {
          padding: 16px 4px 12px;
          text-align: center;
          font-size: 14px;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.8);
          background: transparent;
        }
        
        .calendar-day {
          width: 44px;
          height: 44px;
          border: none;
          background: rgba(255, 255, 255, 0.1);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 14px;
          color: white;
          cursor: pointer;
          transition: all 0.3s ease;
          border-radius: 12px;
          font-weight: 500;
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.2);
        }
        
        .calendar-day:hover:not(:disabled) {
          background: rgba(255, 255, 255, 0.2);
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.2);
          border-color: rgba(255, 255, 255, 0.4);
        }
        
        .calendar-day.other-month {
          color: rgba(255, 255, 255, 0.4);
          background: rgba(255, 255, 255, 0.05);
          border-color: rgba(255, 255, 255, 0.1);
        }
        
        .calendar-day.has-report {
          background: rgba(255, 255, 255, 0.25);
          color: white;
          font-weight: 600;
          border-color: rgba(255, 255, 255, 0.4);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        }
        
        .calendar-day.has-report:hover {
          background: rgba(255, 255, 255, 0.35);
          border-color: rgba(255, 255, 255, 0.6);
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.25);
        }
        
        .calendar-day.current {
          background: linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%);
          color: white;
          font-weight: 700;
          border-color: #ff6b6b;
          box-shadow: 0 8px 24px rgba(255, 107, 107, 0.4);
        }
        
        .calendar-day:disabled {
          cursor: not-allowed;
          opacity: 0.3;
        }
        
        .calendar-day.other-month:disabled {
          cursor: default;
        }
        
        .calendar-day.date-range {
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.2) 0%, rgba(255, 255, 255, 0.1) 100%);
          color: white;
          font-weight: 600;
          border: 1px solid rgba(255, 255, 255, 0.3);
          font-size: 10px;
          text-align: center;
          padding: 2px;
          min-height: 32px;
        }
        
        .calendar-day.date-range:hover {
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.3) 0%, rgba(255, 255, 255, 0.2) 100%);
          border-color: rgba(255, 255, 255, 0.5);
        }
        
        .calendar-day.date-range.current {
          background: linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%);
          color: white;
          border-color: #ff6b6b;
        }
        
        .range-text {
          display: block;
          line-height: 1.1;
          font-size: 9px;
          word-break: break-word;
        }
      `}</style>
    </div>
  );
}

export default function NavbarDesign4({ availableDates = [], currentDate, onDateChange }) {
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const scrollContainerRef = useRef(null);
  
  const sortedDates = [...availableDates].sort((a, b) => new Date(a.date) - new Date(b.date));

  const formatDate = (dateStr) => {
    const report = sortedDates.find(r => r.date === dateStr);
    if (report && report.isDateRange) {
      return report.displayName;
    }
    
    if (dateStr.includes('to')) {
      const parts = dateStr.split('to');
      if (parts.length === 2) {
        const startDate = new Date(parts[0]);
        const endPart = parts[1];
        
        if (endPart.length <= 2) {
          const year = startDate.getFullYear();
          const month = startDate.getMonth();
          const endDay = parseInt(endPart);
          const endDate = new Date(year, month, endDay);
          return `${startDate.getMonth() + 1}月${startDate.getDate()}-${endDate.getDate()}日`;
        } else {
          const endDate = new Date(endPart);
          return `${startDate.getMonth() + 1}月${startDate.getDate()}-${endDate.getDate()}日`;
        }
      }
    }
    
    const date = new Date(dateStr);
    if (isNaN(date.getTime())) {
      return dateStr;
    }
    return `${date.getMonth() + 1}月${date.getDate()}日`;
  };

  const getVisibleDates = () => {
    const currentIndex = sortedDates.findIndex(report => report.date === currentDate);
    if (currentIndex === -1) return sortedDates.slice(0, 5);
    
    const start = Math.max(0, currentIndex - 2);
    const end = Math.min(sortedDates.length, currentIndex + 3);
    return sortedDates.slice(start, end);
  };

  const navigateDate = (direction) => {
    const currentIndex = sortedDates.findIndex(report => report.date === currentDate);
    if (currentIndex === -1) return;
    
    let newIndex;
    if (direction === 'prev') {
      newIndex = Math.max(0, currentIndex - 1);
    } else {
      newIndex = Math.min(sortedDates.length - 1, currentIndex + 1);
    }
    
    onDateChange(sortedDates[newIndex].date);
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isCalendarOpen) {
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          navigateDate('prev');
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          navigateDate('next');
        }
      }
      
      if (e.key === 'Escape') {
        setIsCalendarOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentDate, isCalendarOpen]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (isCalendarOpen && !e.target.closest('.calendar-section')) {
        setIsCalendarOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isCalendarOpen]);

  const visibleDates = getVisibleDates();
  const currentIndex = sortedDates.findIndex(report => report.date === currentDate);

  return (
    <nav className="navbar">
      <div className="navbar-content">
        <div className="brand-area">
          <div className="brand-icon">
            <div className="icon-layers">
              <div className="layer layer-1"></div>
              <div className="layer layer-2"></div>
              <div className="layer layer-3"></div>
            </div>
          </div>
          <div className="brand-content">
            <h1 className="brand-name">AI日报</h1>
            <p className="brand-tagline">深海圈 · 未来资讯</p>
          </div>
        </div>
        
        <div className="navigation-area">
          <div className="date-navigation">
            <button 
              className="nav-control prev"
              onClick={() => navigateDate('prev')}
              disabled={currentIndex === 0}
              title="上一篇"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            
            <div className="date-flow">
              {visibleDates.map((report, index) => (
                <div
                  key={report.date}
                  className={`date-bubble ${currentDate === report.date ? 'active' : ''}`}
                  onClick={() => onDateChange(report.date)}
                >
                  <div className="bubble-content">
                    <span className="date-text">{formatDate(report.date)}</span>
                    {currentDate === report.date && (
                      <div className="active-glow"></div>
                    )}
                  </div>
                </div>
              ))}
            </div>
            
            <button 
              className="nav-control next"
              onClick={() => navigateDate('next')}
              disabled={currentIndex === sortedDates.length - 1}
              title="下一篇"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>

          <div className="calendar-section">
            <button 
              className="calendar-toggle"
              onClick={() => setIsCalendarOpen(!isCalendarOpen)}
              title="日历视图"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <rect x="3" y="4" width="18" height="18" rx="4" ry="4" stroke="currentColor" strokeWidth="2"/>
                <line x1="16" y1="2" x2="16" y2="6" stroke="currentColor" strokeWidth="2"/>
                <line x1="8" y1="2" x2="8" y2="6" stroke="currentColor" strokeWidth="2"/>
                <line x1="3" y1="10" x2="21" y2="10" stroke="currentColor" strokeWidth="2"/>
              </svg>
              <div className="toggle-glow"></div>
            </button>
            
            {isCalendarOpen && (
              <div className="calendar-dropdown">
                <CalendarView 
                  availableDates={sortedDates}
                  currentDate={currentDate}
                  onDateChange={(date) => {
                    onDateChange(date);
                    setIsCalendarOpen(false);
                  }}
                />
              </div>
            )}
          </div>
        </div>
      </div>

      <style jsx>{`
        .navbar {
          position: sticky;
          top: 0;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
          z-index: 100;
          box-shadow: 0 8px 32px rgba(102, 126, 234, 0.2);
        }

        .navbar::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 1px;
          background: linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.3) 50%, transparent 100%);
        }

        .navbar-content {
          max-width: 1400px;
          margin: 0 auto;
          padding: 20px 32px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          min-height: 84px;
        }

        .brand-area {
          display: flex;
          align-items: center;
          gap: 20px;
        }

        .brand-icon {
          position: relative;
          width: 60px;
          height: 60px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .icon-layers {
          position: relative;
          width: 48px;
          height: 48px;
        }

        .layer {
          position: absolute;
          border-radius: 50%;
          animation: float 3s ease-in-out infinite;
        }

        .layer-1 {
          width: 48px;
          height: 48px;
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.3) 0%, rgba(255, 255, 255, 0.1) 100%);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          animation-delay: 0s;
        }

        .layer-2 {
          width: 32px;
          height: 32px;
          top: 8px;
          left: 8px;
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.4) 0%, rgba(255, 255, 255, 0.2) 100%);
          backdrop-filter: blur(10px);
          animation-delay: 0.5s;
        }

        .layer-3 {
          width: 16px;
          height: 16px;
          top: 16px;
          left: 16px;
          background: white;
          box-shadow: 0 4px 12px rgba(255, 255, 255, 0.3);
          animation-delay: 1s;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px) scale(1); }
          50% { transform: translateY(-4px) scale(1.05); }
        }

        .brand-content {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .brand-name {
          font-size: 26px;
          font-weight: 800;
          color: white;
          letter-spacing: -0.5px;
          margin: 0;
          text-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
        }

        .brand-tagline {
          font-size: 14px;
          font-weight: 500;
          color: rgba(255, 255, 255, 0.8);
          letter-spacing: 0.5px;
          margin: 0;
          text-shadow: 0 1px 4px rgba(0, 0, 0, 0.1);
        }

        .navigation-area {
          display: flex;
          align-items: center;
          gap: 28px;
        }

        .date-navigation {
          display: flex;
          align-items: center;
          gap: 16px;
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(20px);
          border-radius: 24px;
          padding: 8px;
          border: 1px solid rgba(255, 255, 255, 0.2);
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
        }

        .nav-control {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 48px;
          height: 48px;
          border: none;
          background: rgba(255, 255, 255, 0.15);
          border-radius: 16px;
          color: white;
          cursor: pointer;
          transition: all 0.3s ease;
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.2);
        }

        .nav-control:hover:not(:disabled) {
          background: rgba(255, 255, 255, 0.25);
          border-color: rgba(255, 255, 255, 0.4);
          transform: scale(1.05);
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
        }

        .nav-control:disabled {
          opacity: 0.4;
          cursor: not-allowed;
          transform: none;
        }

        .date-flow {
          display: flex;
          gap: 8px;
          padding: 0 8px;
        }

        .date-bubble {
          position: relative;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .bubble-content {
          position: relative;
          background: rgba(255, 255, 255, 0.15);
          backdrop-filter: blur(15px);
          border-radius: 18px;
          padding: 14px 20px;
          border: 1px solid rgba(255, 255, 255, 0.2);
          transition: all 0.3s ease;
          overflow: hidden;
        }

        .date-bubble:hover:not(.active) .bubble-content {
          background: rgba(255, 255, 255, 0.25);
          border-color: rgba(255, 255, 255, 0.4);
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
        }

        .date-bubble.active .bubble-content {
          background: linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%);
          border-color: #ff6b6b;
          box-shadow: 0 8px 24px rgba(255, 107, 107, 0.4);
        }

        .date-text {
          font-size: 15px;
          font-weight: 600;
          color: white;
          white-space: nowrap;
          position: relative;
          z-index: 2;
          text-shadow: 0 1px 4px rgba(0, 0, 0, 0.2);
        }

        .active-glow {
          position: absolute;
          top: -2px;
          left: -2px;
          right: -2px;
          bottom: -2px;
          background: linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%);
          border-radius: 20px;
          opacity: 0.3;
          animation: pulse 2s ease-in-out infinite;
        }

        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 0.3; }
          50% { transform: scale(1.05); opacity: 0.1; }
        }

        .calendar-section {
          position: relative;
        }

        .calendar-toggle {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 56px;
          height: 56px;
          border: none;
          background: rgba(255, 255, 255, 0.15);
          border-radius: 18px;
          color: white;
          cursor: pointer;
          transition: all 0.3s ease;
          backdrop-filter: blur(15px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          overflow: hidden;
        }

        .calendar-toggle:hover {
          background: rgba(255, 255, 255, 0.25);
          border-color: rgba(255, 255, 255, 0.4);
          transform: scale(1.05);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
        }

        .toggle-glow {
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: linear-gradient(45deg, transparent 30%, rgba(255, 255, 255, 0.1) 50%, transparent 70%);
          animation: shimmer 3s ease-in-out infinite;
          pointer-events: none;
        }

        @keyframes shimmer {
          0% { transform: translateX(-100%) translateY(-100%) rotate(45deg); }
          50% { transform: translateX(100%) translateY(100%) rotate(45deg); }
          100% { transform: translateX(-100%) translateY(-100%) rotate(45deg); }
        }

        .calendar-dropdown {
          position: absolute;
          top: calc(100% + 16px);
          right: 0;
          z-index: 1000;
          animation: slideUp 0.4s ease;
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(12px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @media (max-width: 1024px) {
          .navbar-content {
            padding: 16px 20px;
          }
          
          .brand-area {
            gap: 16px;
          }
          
          .navigation-area {
            gap: 20px;
          }
        }

        @media (max-width: 768px) {
          .navbar-content {
            flex-direction: column;
            gap: 20px;
            padding: 20px 16px;
          }

          .brand-area {
            gap: 16px;
          }

          .brand-name {
            font-size: 24px;
          }

          .navigation-area {
            width: 100%;
            justify-content: center;
            flex-direction: column;
            gap: 16px;
          }

          .date-navigation {
            width: 100%;
            justify-content: center;
          }

          .date-flow {
            gap: 6px;
            min-width: 0;
          }

          .bubble-content {
            padding: 12px 16px;
          }

          .date-text {
            font-size: 14px;
          }
        }

        @media (max-width: 480px) {
          .brand-icon {
            width: 52px;
            height: 52px;
          }
          
          .icon-layers {
            width: 40px;
            height: 40px;
          }
          
          .layer-1 {
            width: 40px;
            height: 40px;
          }
          
          .layer-2 {
            width: 26px;
            height: 26px;
            top: 7px;
            left: 7px;
          }
          
          .layer-3 {
            width: 12px;
            height: 12px;
            top: 14px;
            left: 14px;
          }
          
          .brand-name {
            font-size: 22px;
          }
          
          .brand-tagline {
            font-size: 13px;
          }
          
          .bubble-content {
            padding: 10px 14px;
          }
          
          .date-text {
            font-size: 13px;
          }
          
          .nav-control {
            width: 44px;
            height: 44px;
          }
          
          .calendar-toggle {
            width: 52px;
            height: 52px;
          }
        }
      `}</style>
    </nav>
  );
}