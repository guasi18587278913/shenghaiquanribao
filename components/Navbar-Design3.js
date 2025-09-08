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
          width: 320px;
          padding: 20px;
          background: #ffffff;
          border: 1px solid #e5e7eb;
          border-radius: 8px;
        }
        
        .calendar-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 20px;
          padding-bottom: 12px;
          border-bottom: 1px solid #f3f4f6;
        }
        
        .month-nav-btn {
          width: 32px;
          height: 32px;
          border: 1px solid #d1d5db;
          background: white;
          border-radius: 4px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 16px;
          color: #374151;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        
        .month-nav-btn:hover {
          border-color: #9ca3af;
          background: #f9fafb;
        }
        
        .month-title {
          font-size: 16px;
          font-weight: 600;
          color: #111827;
        }
        
        .calendar-grid {
          display: grid;
          grid-template-columns: repeat(7, 1fr);
          gap: 1px;
          background: #f3f4f6;
        }
        
        .weekday-header {
          padding: 8px 4px;
          text-align: center;
          font-size: 12px;
          font-weight: 600;
          color: #6b7280;
          background: white;
        }
        
        .calendar-day {
          width: 40px;
          height: 40px;
          border: none;
          background: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 14px;
          color: #374151;
          cursor: pointer;
          transition: all 0.2s ease;
          position: relative;
        }
        
        .calendar-day:hover:not(:disabled) {
          background: #f3f4f6;
        }
        
        .calendar-day.other-month {
          color: #d1d5db;
          background: #fafafa;
        }
        
        .calendar-day.has-report {
          background: #eff6ff;
          color: #1d4ed8;
          font-weight: 600;
        }
        
        .calendar-day.has-report:hover {
          background: #dbeafe;
        }
        
        .calendar-day.current {
          background: #1f2937;
          color: white;
          font-weight: 700;
        }
        
        .calendar-day:disabled {
          cursor: not-allowed;
          opacity: 0.5;
        }
        
        .calendar-day.other-month:disabled {
          cursor: default;
        }
        
        .calendar-day.date-range {
          background: #f0f9ff;
          color: #0ea5e9;
          font-weight: 600;
          font-size: 10px;
          text-align: center;
          padding: 2px;
          min-height: 32px;
        }
        
        .calendar-day.date-range:hover {
          background: #e0f2fe;
        }
        
        .calendar-day.date-range.current {
          background: #0ea5e9;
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

export default function NavbarDesign3({ availableDates = [], currentDate, onDateChange }) {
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
        <div className="brand-section">
          <div className="brand-mark">
            <div className="mark-line"></div>
            <div className="mark-dot"></div>
          </div>
          <div className="brand-text">
            <span className="title">AI日报</span>
            <span className="subtitle">深海圈</span>
          </div>
        </div>
        
        <div className="nav-section">
          <div className="date-navigation">
            <button 
              className="nav-btn prev"
              onClick={() => navigateDate('prev')}
              disabled={currentIndex === 0}
              title="上一篇"
            >
              ←
            </button>
            
            <div className="date-list">
              {visibleDates.map((report, index) => (
                <div
                  key={report.date}
                  className={`date-item ${currentDate === report.date ? 'active' : ''}`}
                  onClick={() => onDateChange(report.date)}
                >
                  {formatDate(report.date)}
                  {currentDate === report.date && <div className="active-line"></div>}
                </div>
              ))}
            </div>
            
            <button 
              className="nav-btn next"
              onClick={() => navigateDate('next')}
              disabled={currentIndex === sortedDates.length - 1}
              title="下一篇"
            >
              →
            </button>
          </div>

          <div className="divider"></div>

          <div className="calendar-container">
            <button 
              className="calendar-btn"
              onClick={() => setIsCalendarOpen(!isCalendarOpen)}
              title="日历视图"
            >
              ⚏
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
          background: white;
          border-bottom: 1px solid #e5e7eb;
          z-index: 100;
        }

        .navbar-content {
          max-width: 1400px;
          margin: 0 auto;
          padding: 20px 32px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .brand-section {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .brand-mark {
          position: relative;
          width: 32px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .mark-line {
          width: 24px;
          height: 2px;
          background: #1f2937;
          position: absolute;
        }

        .mark-dot {
          width: 6px;
          height: 6px;
          background: #1f2937;
          border-radius: 3px;
          position: absolute;
          right: 0;
        }

        .brand-text {
          display: flex;
          align-items: baseline;
          gap: 8px;
        }

        .title {
          font-size: 20px;
          font-weight: 700;
          color: #111827;
          letter-spacing: -0.5px;
        }

        .subtitle {
          font-size: 14px;
          font-weight: 400;
          color: #6b7280;
          position: relative;
        }

        .subtitle::before {
          content: '·';
          position: absolute;
          left: -6px;
          color: #d1d5db;
        }

        .nav-section {
          display: flex;
          align-items: center;
          gap: 24px;
        }

        .date-navigation {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .nav-btn {
          width: 32px;
          height: 32px;
          border: 1px solid #d1d5db;
          background: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 14px;
          color: #374151;
          cursor: pointer;
          transition: all 0.2s ease;
          font-family: monospace;
        }

        .nav-btn:hover:not(:disabled) {
          border-color: #9ca3af;
          color: #111827;
        }

        .nav-btn:disabled {
          opacity: 0.4;
          cursor: not-allowed;
        }

        .date-list {
          display: flex;
          gap: 0;
        }

        .date-item {
          position: relative;
          padding: 8px 16px;
          font-size: 14px;
          font-weight: 500;
          color: #6b7280;
          cursor: pointer;
          transition: all 0.2s ease;
          border-right: 1px solid #f3f4f6;
        }

        .date-item:first-child {
          border-left: 1px solid #f3f4f6;
        }

        .date-item:hover:not(.active) {
          color: #374151;
          background: #f9fafb;
        }

        .date-item.active {
          color: #111827;
          font-weight: 600;
          background: #f9fafb;
        }

        .active-line {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 2px;
          background: #1f2937;
        }

        .divider {
          width: 1px;
          height: 32px;
          background: #e5e7eb;
        }

        .calendar-container {
          position: relative;
        }

        .calendar-btn {
          width: 32px;
          height: 32px;
          border: 1px solid #d1d5db;
          background: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 16px;
          color: #374151;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .calendar-btn:hover {
          border-color: #9ca3af;
          color: #111827;
        }

        .calendar-dropdown {
          position: absolute;
          top: calc(100% + 8px);
          right: 0;
          z-index: 1000;
          animation: fadeIn 0.2s ease;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-4px);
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
          
          .nav-section {
            gap: 16px;
          }
        }

        @media (max-width: 768px) {
          .navbar-content {
            flex-direction: column;
            gap: 16px;
            padding: 16px;
          }

          .brand-section {
            gap: 12px;
          }

          .title {
            font-size: 18px;
          }

          .nav-section {
            width: 100%;
            justify-content: center;
          }

          .date-navigation {
            gap: 12px;
          }

          .date-list {
            gap: 0;
            min-width: 0;
          }

          .date-item {
            padding: 6px 12px;
            font-size: 13px;
            min-width: 0;
          }
        }

        @media (max-width: 480px) {
          .brand-text {
            flex-direction: column;
            align-items: flex-start;
            gap: 2px;
          }
          
          .subtitle::before {
            display: none;
          }
          
          .date-item {
            padding: 6px 8px;
            font-size: 12px;
          }
          
          .nav-btn {
            width: 28px;
            height: 28px;
            font-size: 12px;
          }
        }
      `}</style>
    </nav>
  );
}