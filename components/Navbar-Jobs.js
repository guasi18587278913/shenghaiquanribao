import { useState, useRef, useEffect } from 'react';

// 月历视图组件 - Jobs标准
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
    '一月', '二月', '三月', '四月', '五月', '六月',
    '七月', '八月', '九月', '十月', '十一月', '十二月'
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
    <div className="calendar">
      <div className="calendar-header">
        <button 
          className="nav-btn"
          onClick={() => navigateMonth('prev')}
        >
          ‹
        </button>
        <div className="month-year">
          {currentMonth.year}年{monthNames[currentMonth.month]}
        </div>
        <button 
          className="nav-btn"
          onClick={() => navigateMonth('next')}
        >
          ›
        </button>
      </div>
      
      <div className="calendar-grid">
        {weekDays.map(day => (
          <div key={day} className="weekday">
            {day}
          </div>
        ))}
        
        {days.map((day, index) => (
          <button
            key={index}
            className={`day ${
              !day.isCurrentMonth ? 'other-month' : ''
            } ${
              day.hasReport ? 'has-report' : ''
            } ${
              day.reportDate === currentDate ? 'today' : ''
            }`}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              if (day.hasReport) {
                onDateChange(day.reportDate);
              }
            }}
            disabled={!day.hasReport}
          >
            {day.date}
          </button>
        ))}
      </div>
      
      <style jsx>{`
        .calendar {
          width: 280px;
          padding: 16px;
          background: white;
          border-radius: 6px;
          box-shadow: 
            0 0 0 1px rgba(0, 0, 0, 0.04),
            0 2px 4px rgba(0, 0, 0, 0.04),
            0 8px 16px rgba(0, 0, 0, 0.04);
        }
        
        .calendar-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 12px;
          height: 28px;
        }
        
        .nav-btn {
          width: 28px;
          height: 28px;
          border: none;
          background: none;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 18px;
          color: #666;
          cursor: pointer;
          border-radius: 4px;
          transition: background 0.1s ease;
        }
        
        .nav-btn:hover {
          background: rgba(0, 0, 0, 0.04);
        }
        
        .nav-btn:active {
          background: rgba(0, 0, 0, 0.08);
        }
        
        .month-year {
          font-size: 14px;
          font-weight: 600;
          color: #1d1d1f;
          letter-spacing: -0.003em;
        }
        
        .calendar-grid {
          display: grid;
          grid-template-columns: repeat(7, 1fr);
          gap: 0;
        }
        
        .weekday {
          height: 28px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 11px;
          color: #86868b;
          font-weight: 600;
          letter-spacing: 0.06em;
        }
        
        .day {
          height: 28px;
          border: none;
          background: none;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 13px;
          color: #1d1d1f;
          cursor: pointer;
          border-radius: 4px;
          transition: all 0.1s ease;
          font-weight: 400;
        }
        
        .day:hover:not(:disabled) {
          background: rgba(0, 0, 0, 0.04);
        }
        
        .day:active:not(:disabled) {
          background: rgba(0, 0, 0, 0.08);
        }
        
        .day.other-month {
          color: #d2d2d7;
        }
        
        .day.has-report {
          color: #007aff;
          font-weight: 500;
        }
        
        .day.today {
          background: #007aff;
          color: white;
          font-weight: 600;
        }
        
        .day.today:hover {
          background: #0051d5;
        }
        
        .day:disabled {
          cursor: default;
          opacity: 0.3;
        }
      `}</style>
    </div>
  );
}

export default function NavbarJobs({ availableDates = [], currentDate, onDateChange }) {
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
      <div className="content">
        <div className="left">
          <div className="title">AI日报</div>
        </div>
        
        <div className="center">
          <div className="navigation">
            <button 
              className="nav-btn"
              onClick={() => navigateDate('prev')}
              disabled={currentIndex === 0}
            >
              ‹
            </button>
            
            <div className="dates">
              {visibleDates.map((report) => (
                <button
                  key={report.date}
                  className={`date ${currentDate === report.date ? 'active' : ''}`}
                  onClick={() => onDateChange(report.date)}
                >
                  {formatDate(report.date)}
                </button>
              ))}
            </div>
            
            <button 
              className="nav-btn"
              onClick={() => navigateDate('next')}
              disabled={currentIndex === sortedDates.length - 1}
            >
              ›
            </button>
          </div>
        </div>

        <div className="right">
          <div className="calendar-container">
            <button 
              className="calendar-btn"
              onClick={() => setIsCalendarOpen(!isCalendarOpen)}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z" fill="currentColor"/>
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
          background: rgba(251, 251, 253, 0.8);
          backdrop-filter: saturate(180%) blur(20px);
          border-bottom: 1px solid rgba(0, 0, 0, 0.05);
          z-index: 100;
        }

        .content {
          max-width: 980px;
          margin: 0 auto;
          padding: 0 22px;
          height: 52px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .left {
          flex: 1;
          display: flex;
          justify-content: flex-start;
        }

        .center {
          display: flex;
          justify-content: center;
        }

        .right {
          flex: 1;
          display: flex;
          justify-content: flex-end;
        }

        .title {
          font-size: 21px;
          font-weight: 600;
          color: #1d1d1f;
          letter-spacing: -0.003em;
          line-height: 1.19048;
        }

        .navigation {
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .nav-btn {
          width: 32px;
          height: 32px;
          border: none;
          background: none;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 18px;
          color: #1d1d1f;
          cursor: pointer;
          border-radius: 4px;
          transition: background 0.1s ease;
        }

        .nav-btn:hover:not(:disabled) {
          background: rgba(0, 0, 0, 0.04);
        }

        .nav-btn:active:not(:disabled) {
          background: rgba(0, 0, 0, 0.08);
        }

        .nav-btn:disabled {
          opacity: 0.3;
          cursor: default;
        }

        .dates {
          display: flex;
          gap: 0;
          margin: 0 8px;
        }

        .date {
          padding: 6px 12px;
          border: none;
          background: none;
          font-size: 13px;
          color: #1d1d1f;
          cursor: pointer;
          border-radius: 4px;
          transition: all 0.1s ease;
          white-space: nowrap;
          font-weight: 400;
          letter-spacing: -0.003em;
        }

        .date:hover:not(.active) {
          background: rgba(0, 0, 0, 0.04);
        }

        .date:active:not(.active) {
          background: rgba(0, 0, 0, 0.08);
        }

        .date.active {
          background: #007aff;
          color: white;
          font-weight: 500;
        }

        .date.active:hover {
          background: #0051d5;
        }

        .calendar-container {
          position: relative;
        }

        .calendar-btn {
          width: 32px;
          height: 32px;
          border: none;
          background: none;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #1d1d1f;
          cursor: pointer;
          border-radius: 4px;
          transition: background 0.1s ease;
        }

        .calendar-btn:hover {
          background: rgba(0, 0, 0, 0.04);
        }

        .calendar-btn:active {
          background: rgba(0, 0, 0, 0.08);
        }

        .calendar-dropdown {
          position: absolute;
          top: calc(100% + 6px);
          right: 0;
          z-index: 1000;
        }

        @media (max-width: 834px) {
          .content {
            padding: 0 16px;
          }
          
          .title {
            font-size: 19px;
          }
          
          .date {
            padding: 6px 10px;
            font-size: 12px;
          }
        }

        @media (max-width: 568px) {
          .content {
            height: 48px;
            flex-direction: column;
            justify-content: center;
            gap: 8px;
          }

          .left, .right {
            flex: none;
          }

          .center {
            order: 2;
          }

          .left {
            order: 1;
          }

          .right {
            order: 3;
          }

          .title {
            font-size: 17px;
          }

          .dates {
            gap: 0;
            margin: 0 4px;
          }

          .date {
            padding: 4px 8px;
            font-size: 11px;
          }
        }
      `}</style>
    </nav>
  );
}