import { useState, useRef, useEffect } from 'react';

// 月历视图组件 - Apple风格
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
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
            <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <span className="month-title">
          {currentMonth.year}年{monthNames[currentMonth.month]}
        </span>
        <button 
          className="month-nav-btn"
          onClick={() => navigateMonth('next')}
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
            <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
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
          width: 320px;
          padding: 20px;
          background: rgba(255, 255, 255, 0.8);
          backdrop-filter: blur(20px);
          border-radius: 12px;
          border: 0.5px solid rgba(0, 0, 0, 0.04);
          box-shadow: 
            0 0 0 0.5px rgba(255, 255, 255, 0.05),
            0 2px 4px rgba(0, 0, 0, 0.02),
            0 8px 16px rgba(0, 0, 0, 0.02),
            0 16px 32px rgba(0, 0, 0, 0.02);
        }
        
        .calendar-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 16px;
        }
        
        .month-nav-btn {
          width: 28px;
          height: 28px;
          border: none;
          background: rgba(0, 0, 0, 0.04);
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: rgba(0, 0, 0, 0.6);
          cursor: pointer;
          transition: all 0.15s ease;
        }
        
        .month-nav-btn:hover {
          background: rgba(0, 0, 0, 0.08);
          color: rgba(0, 0, 0, 0.8);
        }
        
        .month-nav-btn:active {
          background: rgba(0, 0, 0, 0.12);
          transform: scale(0.95);
        }
        
        .month-title {
          font-size: 15px;
          font-weight: 600;
          color: rgba(0, 0, 0, 0.85);
          letter-spacing: -0.01em;
        }
        
        .calendar-grid {
          display: grid;
          grid-template-columns: repeat(7, 1fr);
          gap: 1px;
        }
        
        .weekday-header {
          padding: 8px 4px;
          text-align: center;
          font-size: 11px;
          font-weight: 500;
          color: rgba(0, 0, 0, 0.5);
          letter-spacing: 0.06em;
          text-transform: uppercase;
        }
        
        .calendar-day {
          width: 32px;
          height: 32px;
          border: none;
          background: transparent;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 13px;
          color: rgba(0, 0, 0, 0.85);
          cursor: pointer;
          transition: all 0.15s ease;
          border-radius: 6px;
          font-weight: 400;
          -webkit-font-smoothing: antialiased;
        }
        
        .calendar-day:hover:not(:disabled) {
          background: rgba(0, 0, 0, 0.04);
        }
        
        .calendar-day:active:not(:disabled) {
          background: rgba(0, 0, 0, 0.08);
          transform: scale(0.95);
        }
        
        .calendar-day.other-month {
          color: rgba(0, 0, 0, 0.3);
        }
        
        .calendar-day.has-report {
          background: rgba(0, 122, 255, 0.1);
          color: #007AFF;
          font-weight: 500;
        }
        
        .calendar-day.has-report:hover {
          background: rgba(0, 122, 255, 0.15);
        }
        
        .calendar-day.current {
          background: #007AFF;
          color: white;
          font-weight: 600;
        }
        
        .calendar-day.current:hover {
          background: #0051D5;
        }
        
        .calendar-day:disabled {
          cursor: default;
          opacity: 0.3;
        }
        
        .calendar-day.date-range {
          background: rgba(0, 122, 255, 0.1);
          color: #007AFF;
          font-weight: 500;
          font-size: 10px;
          text-align: center;
          padding: 2px;
          min-height: 28px;
        }
        
        .calendar-day.date-range:hover {
          background: rgba(0, 122, 255, 0.15);
        }
        
        .calendar-day.date-range.current {
          background: #007AFF;
          color: white;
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

export default function NavbarApple({ availableDates = [], currentDate, onDateChange }) {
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
      if (isCalendarOpen && !e.target.closest('.calendar-container')) {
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
      <div className="navbar-background"></div>
      <div className="navbar-content">
        <div className="brand-section">
          <div className="app-icon">
            <div className="icon-gradient">
              <div className="icon-symbol">AI</div>
            </div>
          </div>
          <div className="brand-text">
            <h1 className="app-name">AI日报</h1>
            <p className="app-subtitle">深海圈</p>
          </div>
        </div>
        
        <div className="navigation-controls">
          <div className="date-navigation">
            <button 
              className="nav-control prev"
              onClick={() => navigateDate('prev')}
              disabled={currentIndex === 0}
              title="上一篇"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            
            <div className="date-selector">
              {visibleDates.map((report) => (
                <button
                  key={report.date}
                  className={`date-button ${currentDate === report.date ? 'active' : ''}`}
                  onClick={() => onDateChange(report.date)}
                >
                  <span className="date-label">{formatDate(report.date)}</span>
                </button>
              ))}
            </div>
            
            <button 
              className="nav-control next"
              onClick={() => navigateDate('next')}
              disabled={currentIndex === sortedDates.length - 1}
              title="下一篇"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>

          <div className="calendar-container">
            <button 
              className="calendar-button"
              onClick={() => setIsCalendarOpen(!isCalendarOpen)}
              title="日历视图"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" stroke="currentColor" strokeWidth="1.5"/>
                <line x1="16" y1="2" x2="16" y2="6" stroke="currentColor" strokeWidth="1.5"/>
                <line x1="8" y1="2" x2="8" y2="6" stroke="currentColor" strokeWidth="1.5"/>
                <line x1="3" y1="10" x2="21" y2="10" stroke="currentColor" strokeWidth="1.5"/>
              </svg>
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
          z-index: 100;
          isolation: isolate;
        }

        .navbar-background {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(255, 255, 255, 0.8);
          backdrop-filter: blur(20px);
          border-bottom: 0.5px solid rgba(0, 0, 0, 0.04);
          z-index: -1;
        }

        .navbar-content {
          max-width: 1280px;
          margin: 0 auto;
          padding: 12px 20px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          min-height: 64px;
        }

        .brand-section {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .app-icon {
          width: 40px;
          height: 40px;
          border-radius: 10px;
          overflow: hidden;
          position: relative;
        }

        .icon-gradient {
          width: 100%;
          height: 100%;
          background: linear-gradient(135deg, #007AFF 0%, #0051D5 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
        }

        .icon-gradient::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 50%;
          background: linear-gradient(180deg, rgba(255, 255, 255, 0.2) 0%, transparent 100%);
        }

        .icon-symbol {
          font-size: 14px;
          font-weight: 700;
          color: white;
          letter-spacing: -0.5px;
          position: relative;
          z-index: 1;
        }

        .brand-text {
          display: flex;
          flex-direction: column;
          gap: -2px;
        }

        .app-name {
          font-size: 18px;
          font-weight: 600;
          color: rgba(0, 0, 0, 0.85);
          letter-spacing: -0.01em;
          margin: 0;
          line-height: 1.1;
          -webkit-font-smoothing: antialiased;
        }

        .app-subtitle {
          font-size: 13px;
          font-weight: 400;
          color: rgba(0, 0, 0, 0.5);
          margin: 0;
          line-height: 1.1;
          -webkit-font-smoothing: antialiased;
        }

        .navigation-controls {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .date-navigation {
          display: flex;
          align-items: center;
          gap: 8px;
          background: rgba(0, 0, 0, 0.04);
          padding: 4px;
          border-radius: 8px;
        }

        .nav-control {
          width: 32px;
          height: 32px;
          border: none;
          background: transparent;
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: rgba(0, 0, 0, 0.6);
          cursor: pointer;
          transition: all 0.15s ease;
          -webkit-font-smoothing: antialiased;
        }

        .nav-control:hover:not(:disabled) {
          background: rgba(0, 0, 0, 0.06);
          color: rgba(0, 0, 0, 0.85);
        }

        .nav-control:active:not(:disabled) {
          background: rgba(0, 0, 0, 0.1);
          transform: scale(0.95);
        }

        .nav-control:disabled {
          opacity: 0.3;
          cursor: default;
        }

        .date-selector {
          display: flex;
          gap: 2px;
          padding: 0 4px;
        }

        .date-button {
          padding: 6px 12px;
          border: none;
          background: transparent;
          border-radius: 6px;
          font-size: 13px;
          font-weight: 400;
          color: rgba(0, 0, 0, 0.85);
          cursor: pointer;
          transition: all 0.15s ease;
          white-space: nowrap;
          -webkit-font-smoothing: antialiased;
        }

        .date-button:hover:not(.active) {
          background: rgba(0, 0, 0, 0.06);
        }

        .date-button:active:not(.active) {
          background: rgba(0, 0, 0, 0.1);
          transform: scale(0.95);
        }

        .date-button.active {
          background: #007AFF;
          color: white;
          font-weight: 500;
        }

        .date-button.active:hover {
          background: #0051D5;
        }

        .date-label {
          display: block;
        }

        .calendar-container {
          position: relative;
        }

        .calendar-button {
          width: 36px;
          height: 36px;
          border: none;
          background: rgba(0, 0, 0, 0.04);
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: rgba(0, 0, 0, 0.6);
          cursor: pointer;
          transition: all 0.15s ease;
        }

        .calendar-button:hover {
          background: rgba(0, 0, 0, 0.08);
          color: rgba(0, 0, 0, 0.85);
        }

        .calendar-button:active {
          background: rgba(0, 0, 0, 0.12);
          transform: scale(0.95);
        }

        .calendar-dropdown {
          position: absolute;
          top: calc(100% + 8px);
          right: 0;
          z-index: 1000;
          animation: slideIn 0.2s ease-out;
        }

        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(-8px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @media (max-width: 1024px) {
          .navbar-content {
            padding: 10px 16px;
          }
        }

        @media (max-width: 768px) {
          .navbar-content {
            flex-direction: column;
            gap: 12px;
            padding: 12px 16px;
          }

          .brand-section {
            gap: 10px;
          }

          .app-name {
            font-size: 16px;
          }

          .app-subtitle {
            font-size: 12px;
          }

          .navigation-controls {
            width: 100%;
            justify-content: center;
          }

          .date-selector {
            gap: 1px;
          }

          .date-button {
            padding: 5px 10px;
            font-size: 12px;
          }
        }

        @media (max-width: 480px) {
          .app-icon {
            width: 36px;
            height: 36px;
            border-radius: 8px;
          }

          .icon-symbol {
            font-size: 12px;
          }

          .app-name {
            font-size: 15px;
          }

          .date-button {
            padding: 4px 8px;
            font-size: 11px;
          }

          .nav-control {
            width: 28px;
            height: 28px;
          }

          .calendar-button {
            width: 32px;
            height: 32px;
          }
        }
      `}</style>
    </nav>
  );
}