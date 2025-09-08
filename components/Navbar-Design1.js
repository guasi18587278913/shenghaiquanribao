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
          width: 340px;
          padding: 20px;
          background: #ffffff;
          border-radius: 16px;
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.08);
        }
        
        .calendar-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 20px;
        }
        
        .month-nav-btn {
          width: 36px;
          height: 36px;
          border: none;
          background: #f8fafc;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 18px;
          color: #64748b;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        
        .month-nav-btn:hover {
          background: #e2e8f0;
          transform: scale(1.05);
        }
        
        .month-title {
          font-size: 18px;
          font-weight: 700;
          color: #1e293b;
          letter-spacing: 0.5px;
        }
        
        .calendar-grid {
          display: grid;
          grid-template-columns: repeat(7, 1fr);
          gap: 4px;
        }
        
        .weekday-header {
          padding: 12px 4px;
          text-align: center;
          font-size: 13px;
          font-weight: 600;
          color: #64748b;
          background: transparent;
        }
        
        .calendar-day {
          width: 42px;
          height: 42px;
          border: none;
          background: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 14px;
          color: #475569;
          cursor: pointer;
          transition: all 0.3s ease;
          border-radius: 12px;
          font-weight: 500;
        }
        
        .calendar-day:hover:not(:disabled) {
          background: #f1f5f9;
          transform: scale(1.05);
        }
        
        .calendar-day.other-month {
          color: #cbd5e1;
          background: transparent;
        }
        
        .calendar-day.has-report {
          background: linear-gradient(135deg, #e0f2fe 0%, #bae6fd 100%);
          color: #0369a1;
          font-weight: 600;
          border: 1px solid #e0f2fe;
        }
        
        .calendar-day.has-report:hover {
          background: linear-gradient(135deg, #bae6fd 0%, #7dd3fc 100%);
          border-color: #0ea5e9;
        }
        
        .calendar-day.current {
          background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%);
          color: white;
          font-weight: 700;
          box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
        }
        
        .calendar-day:disabled {
          cursor: not-allowed;
          opacity: 0.4;
        }
        
        .calendar-day.other-month:disabled {
          cursor: default;
        }
        
        .calendar-day.date-range {
          background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%);
          color: #0ea5e9;
          font-weight: 600;
          border: 1px solid #0ea5e9;
          font-size: 10px;
          text-align: center;
          padding: 2px;
          min-height: 32px;
        }
        
        .calendar-day.date-range:hover {
          background: linear-gradient(135deg, #e0f2fe 0%, #bae6fd 100%);
          border-color: #0284c7;
        }
        
        .calendar-day.date-range.current {
          background: linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%);
          color: white;
          border-color: #0284c7;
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

export default function NavbarDesign1({ availableDates = [], currentDate, onDateChange }) {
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
      <div className="navbar-content">
        <div className="brand">
          <div className="logo-icon">
            <div className="logo-circle"></div>
          </div>
          <div className="brand-text">
            <span className="brand-title">AI日报</span>
            <span className="brand-subtitle">深海圈</span>
          </div>
        </div>
        
        <div className="navigation-section">
          <div className="date-navigator">
            <button 
              className="nav-button prev"
              onClick={() => navigateDate('prev')}
              disabled={currentIndex === 0}
              title="上一篇"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            
            <div className="date-track">
              {visibleDates.map((report) => (
                <button
                  key={report.date}
                  className={`date-item ${currentDate === report.date ? 'active' : ''}`}
                  onClick={() => onDateChange(report.date)}
                >
                  <span className="date-text">{formatDate(report.date)}</span>
                  {currentDate === report.date && <div className="active-indicator"></div>}
                </button>
              ))}
            </div>
            
            <button 
              className="nav-button next"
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
              className="calendar-trigger"
              onClick={() => setIsCalendarOpen(!isCalendarOpen)}
              title="日历视图"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" stroke="currentColor" strokeWidth="2"/>
                <line x1="16" y1="2" x2="16" y2="6" stroke="currentColor" strokeWidth="2"/>
                <line x1="8" y1="2" x2="8" y2="6" stroke="currentColor" strokeWidth="2"/>
                <line x1="3" y1="10" x2="21" y2="10" stroke="currentColor" strokeWidth="2"/>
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
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(226, 232, 240, 0.6);
          z-index: 100;
        }

        .navbar-content {
          max-width: 1400px;
          margin: 0 auto;
          padding: 16px 32px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          min-height: 80px;
        }

        .brand {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .logo-icon {
          position: relative;
          width: 44px;
          height: 44px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .logo-circle {
          width: 36px;
          height: 36px;
          border-radius: 18px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          position: relative;
        }

        .logo-circle::after {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 16px;
          height: 16px;
          background: white;
          border-radius: 8px;
        }

        .brand-text {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .brand-title {
          font-size: 22px;
          font-weight: 800;
          color: #1e293b;
          letter-spacing: -0.5px;
        }

        .brand-subtitle {
          font-size: 13px;
          font-weight: 500;
          color: #64748b;
          letter-spacing: 0.5px;
        }

        .navigation-section {
          display: flex;
          align-items: center;
          gap: 24px;
        }

        .date-navigator {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 8px;
          background: #f8fafc;
          border-radius: 20px;
          border: 1px solid rgba(226, 232, 240, 0.8);
        }

        .nav-button {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          border: none;
          background: white;
          border-radius: 14px;
          color: #64748b;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.04);
        }

        .nav-button:hover:not(:disabled) {
          background: #f1f5f9;
          color: #475569;
          transform: scale(1.05);
        }

        .nav-button:disabled {
          opacity: 0.4;
          cursor: not-allowed;
          transform: none;
        }

        .date-track {
          display: flex;
          gap: 6px;
          padding: 0 8px;
        }

        .date-item {
          position: relative;
          padding: 12px 20px;
          border-radius: 16px;
          background: transparent;
          border: none;
          cursor: pointer;
          transition: all 0.3s ease;
          overflow: hidden;
        }

        .date-item:hover:not(.active) {
          background: rgba(248, 250, 252, 0.8);
        }

        .date-item.active {
          background: white;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
        }

        .date-text {
          font-size: 14px;
          font-weight: 600;
          color: #475569;
          white-space: nowrap;
          position: relative;
          z-index: 2;
        }

        .date-item.active .date-text {
          color: #1e293b;
        }

        .active-indicator {
          position: absolute;
          bottom: 4px;
          left: 50%;
          transform: translateX(-50%);
          width: 24px;
          height: 3px;
          background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
          border-radius: 2px;
        }

        .calendar-container {
          position: relative;
        }

        .calendar-trigger {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 48px;
          height: 48px;
          border: 1px solid #e2e8f0;
          background: white;
          border-radius: 16px;
          color: #64748b;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
        }

        .calendar-trigger:hover {
          background: #f8fafc;
          border-color: #cbd5e1;
          color: #475569;
          transform: scale(1.05);
        }

        .calendar-dropdown {
          position: absolute;
          top: calc(100% + 12px);
          right: 0;
          z-index: 1000;
          animation: slideDown 0.3s ease;
        }

        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (max-width: 1024px) {
          .navbar-content {
            padding: 16px 20px;
          }
          
          .navigation-section {
            gap: 16px;
          }
          
          .date-track {
            padding: 0 4px;
          }
          
          .date-item {
            padding: 10px 16px;
          }
        }

        @media (max-width: 768px) {
          .navbar-content {
            flex-direction: column;
            gap: 20px;
            padding: 20px 16px;
          }

          .brand {
            gap: 12px;
          }

          .brand-title {
            font-size: 20px;
          }

          .navigation-section {
            width: 100%;
            justify-content: center;
          }

          .date-navigator {
            flex: 1;
            max-width: 100%;
          }

          .date-track {
            gap: 4px;
            min-width: 0;
          }

          .date-item {
            padding: 8px 12px;
            min-width: 0;
          }

          .date-text {
            font-size: 13px;
          }
        }

        @media (max-width: 480px) {
          .brand-text {
            display: none;
          }
          
          .date-item {
            padding: 8px 10px;
          }
          
          .date-text {
            font-size: 12px;
          }
        }
      `}</style>
    </nav>
  );
}