import { useState, useRef, useEffect } from 'react';

// 月历视图组件 - Stripe风格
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
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  const weekDays = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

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
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
            <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <div className="month-year">
          {monthNames[currentMonth.month]} {currentMonth.year}
        </div>
        <button 
          className="nav-btn"
          onClick={() => navigateMonth('next')}
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
            <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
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
          width: 320px;
          padding: 24px;
          background: #fafbfc;
          border: 1px solid #e3e8ee;
          border-radius: 8px;
          box-shadow: 
            0 0 0 0.5px rgba(50, 50, 93, 0.25),
            0 2px 5px 0 rgba(50, 50, 93, 0.1),
            0 1px 1.5px 0 rgba(0, 0, 0, 0.07);
        }
        
        .calendar-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 20px;
          height: 32px;
        }
        
        .nav-btn {
          width: 32px;
          height: 32px;
          border: 1px solid #e6ebf1;
          background: white;
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #6b7c93;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        
        .nav-btn:hover {
          border-color: #c4cdd5;
          color: #425466;
          transform: translateY(-1px);
          box-shadow: 
            0 0 0 0.5px rgba(50, 50, 93, 0.25),
            0 2px 5px 0 rgba(50, 50, 93, 0.1);
        }
        
        .nav-btn:active {
          transform: translateY(0);
          box-shadow: 
            0 0 0 0.5px rgba(50, 50, 93, 0.25),
            0 1px 2px 0 rgba(50, 50, 93, 0.1);
        }
        
        .month-year {
          font-size: 16px;
          font-weight: 500;
          color: #32325d;
          letter-spacing: -0.025em;
          line-height: 1.25;
        }
        
        .calendar-grid {
          display: grid;
          grid-template-columns: repeat(7, 1fr);
          gap: 1px;
          background: #e6ebf1;
          border-radius: 6px;
          overflow: hidden;
        }
        
        .weekday {
          height: 36px;
          background: #f7fafc;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 11px;
          color: #8898aa;
          font-weight: 600;
          letter-spacing: 0.025em;
          text-transform: uppercase;
        }
        
        .day {
          height: 36px;
          border: none;
          background: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 14px;
          color: #32325d;
          cursor: pointer;
          transition: all 0.15s ease;
          font-weight: 400;
          position: relative;
        }
        
        .day:hover:not(:disabled) {
          background: #f6f9fc;
          color: #24292e;
        }
        
        .day:active:not(:disabled) {
          background: #e3f2fd;
        }
        
        .day.other-month {
          color: #8898aa;
          background: #fbfcfd;
        }
        
        .day.has-report {
          color: #635bff;
          font-weight: 500;
          background: linear-gradient(135deg, #f6f9fc 0%, #f0f4f8 100%);
        }
        
        .day.has-report:hover {
          background: linear-gradient(135deg, #e3f2fd 0%, #e1f5fe 100%);
        }
        
        .day.today {
          background: #635bff;
          color: white;
          font-weight: 600;
        }
        
        .day.today:hover {
          background: #5469d4;
        }
        
        .day:disabled {
          cursor: default;
          opacity: 0.4;
        }
      `}</style>
    </div>
  );
}

export default function NavbarStripe({ availableDates = [], currentDate, onDateChange }) {
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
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
      if (!isCalendarOpen && !isSearchOpen) {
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
        setIsSearchOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentDate, isCalendarOpen, isSearchOpen]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (isCalendarOpen && !e.target.closest('.calendar-container')) {
        setIsCalendarOpen(false);
      }
      if (isSearchOpen && !e.target.closest('.search-container')) {
        setIsSearchOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isCalendarOpen, isSearchOpen]);

  const visibleDates = getVisibleDates();
  const currentIndex = sortedDates.findIndex(report => report.date === currentDate);

  return (
    <nav className="navbar">
      <div className="navbar-blur"></div>
      <div className="navbar-content">
        <div className="nav-left">
          <div className="brand">
            <div className="logo">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div className="brand-text">
              <span className="title">AI Daily</span>
              <span className="subtitle">深海圈</span>
            </div>
          </div>
        </div>
        
        <div className="nav-center">
          <div className="date-navigation">
            <button 
              className="nav-btn"
              onClick={() => navigateDate('prev')}
              disabled={currentIndex === 0}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            
            <div className="date-pills">
              {visibleDates.map((report) => (
                <button
                  key={report.date}
                  className={`date-pill ${currentDate === report.date ? 'active' : ''}`}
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
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>

        <div className="nav-right">
          <div className="search-container">
            <button 
              className="search-btn"
              onClick={() => setIsSearchOpen(!isSearchOpen)}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2"/>
                <path d="m21 21-4.35-4.35" stroke="currentColor" strokeWidth="2"/>
              </svg>
            </button>
          </div>
          
          <div className="calendar-container">
            <button 
              className="calendar-btn"
              onClick={() => setIsCalendarOpen(!isCalendarOpen)}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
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
          z-index: 1000;
          height: 80px;
          isolation: isolate;
        }

        .navbar-blur {
          position: absolute;
          inset: 0;
          background: rgba(255, 255, 255, 0.72);
          backdrop-filter: saturate(180%) blur(20px);
          border-bottom: 1px solid rgba(50, 50, 93, 0.25);
        }

        .navbar-content {
          position: relative;
          z-index: 1;
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 32px;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .nav-left, .nav-right {
          flex: 1;
          display: flex;
        }

        .nav-left {
          justify-content: flex-start;
        }

        .nav-right {
          justify-content: flex-end;
          gap: 12px;
        }

        .nav-center {
          display: flex;
          justify-content: center;
        }

        .brand {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .logo {
          width: 40px;
          height: 40px;
          background: linear-gradient(135deg, #635bff 0%, #5469d4 100%);
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          box-shadow: 
            0 0 0 0.5px rgba(50, 50, 93, 0.25),
            0 2px 5px 0 rgba(50, 50, 93, 0.1);
        }

        .brand-text {
          display: flex;
          flex-direction: column;
          gap: -2px;
        }

        .title {
          font-size: 20px;
          font-weight: 600;
          color: #32325d;
          letter-spacing: -0.025em;
          line-height: 1.2;
        }

        .subtitle {
          font-size: 12px;
          font-weight: 500;
          color: #8898aa;
          letter-spacing: 0.025em;
          line-height: 1.2;
        }

        .date-navigation {
          display: flex;
          align-items: center;
          gap: 8px;
          background: rgba(255, 255, 255, 0.9);
          border: 1px solid rgba(50, 50, 93, 0.15);
          border-radius: 10px;
          padding: 4px;
          box-shadow: 
            0 0 0 0.5px rgba(50, 50, 93, 0.25),
            0 2px 5px 0 rgba(50, 50, 93, 0.1);
        }

        .nav-btn {
          width: 36px;
          height: 36px;
          border: none;
          background: transparent;
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #6b7c93;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .nav-btn:hover:not(:disabled) {
          background: rgba(99, 91, 255, 0.1);
          color: #635bff;
          transform: translateY(-1px);
        }

        .nav-btn:active:not(:disabled) {
          transform: translateY(0);
          background: rgba(99, 91, 255, 0.15);
        }

        .nav-btn:disabled {
          opacity: 0.3;
          cursor: default;
        }

        .date-pills {
          display: flex;
          gap: 2px;
          padding: 0 4px;
        }

        .date-pill {
          padding: 8px 16px;
          border: none;
          background: transparent;
          border-radius: 6px;
          font-size: 14px;
          font-weight: 500;
          color: #6b7c93;
          cursor: pointer;
          transition: all 0.2s ease;
          white-space: nowrap;
          letter-spacing: -0.025em;
        }

        .date-pill:hover:not(.active) {
          background: rgba(107, 124, 147, 0.1);
          color: #425466;
          transform: translateY(-1px);
        }

        .date-pill:active:not(.active) {
          transform: translateY(0);
          background: rgba(107, 124, 147, 0.15);
        }

        .date-pill.active {
          background: #635bff;
          color: white;
          box-shadow: 
            0 0 0 0.5px rgba(99, 91, 255, 0.5),
            0 2px 4px 0 rgba(99, 91, 255, 0.3);
        }

        .date-pill.active:hover {
          background: #5469d4;
          transform: translateY(-1px);
          box-shadow: 
            0 0 0 0.5px rgba(84, 105, 212, 0.5),
            0 4px 8px 0 rgba(99, 91, 255, 0.3);
        }

        .search-container, .calendar-container {
          position: relative;
        }

        .search-btn, .calendar-btn {
          width: 40px;
          height: 40px;
          border: 1px solid rgba(50, 50, 93, 0.15);
          background: rgba(255, 255, 255, 0.9);
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #6b7c93;
          cursor: pointer;
          transition: all 0.2s ease;
          box-shadow: 
            0 0 0 0.5px rgba(50, 50, 93, 0.25),
            0 1px 2px 0 rgba(50, 50, 93, 0.1);
        }

        .search-btn:hover, .calendar-btn:hover {
          border-color: rgba(99, 91, 255, 0.3);
          color: #635bff;
          transform: translateY(-1px);
          box-shadow: 
            0 0 0 0.5px rgba(50, 50, 93, 0.25),
            0 2px 5px 0 rgba(50, 50, 93, 0.1);
        }

        .search-btn:active, .calendar-btn:active {
          transform: translateY(0);
          box-shadow: 
            0 0 0 0.5px rgba(50, 50, 93, 0.25),
            0 1px 2px 0 rgba(50, 50, 93, 0.1);
        }

        .calendar-dropdown {
          position: absolute;
          top: calc(100% + 8px);
          right: 0;
          z-index: 1000;
          animation: slideDown 0.2s ease-out;
        }

        @keyframes slideDown {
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
            padding: 0 20px;
          }
        }

        @media (max-width: 768px) {
          .navbar {
            height: 70px;
          }

          .navbar-content {
            flex-direction: column;
            gap: 12px;
            padding: 8px 16px;
          }

          .nav-left, .nav-right {
            flex: none;
          }

          .nav-center {
            order: 2;
          }

          .nav-left {
            order: 1;
          }

          .nav-right {
            order: 3;
            gap: 8px;
          }

          .title {
            font-size: 18px;
          }

          .subtitle {
            font-size: 11px;
          }

          .date-pills {
            gap: 1px;
          }

          .date-pill {
            padding: 6px 12px;
            font-size: 13px;
          }
        }

        @media (max-width: 480px) {
          .brand-text {
            display: none;
          }

          .date-pill {
            padding: 6px 10px;
            font-size: 12px;
          }

          .nav-btn {
            width: 32px;
            height: 32px;
          }

          .search-btn, .calendar-btn {
            width: 36px;
            height: 36px;
          }
        }
      `}</style>
    </nav>
  );
}