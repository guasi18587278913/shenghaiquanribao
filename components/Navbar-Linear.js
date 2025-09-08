import { useState, useRef, useEffect } from 'react';

// 月历视图组件 - Linear风格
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
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
  ];
  const weekDays = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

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
          width: 300px;
          padding: 20px;
          background: #0d0e11;
          border: 1px solid #2a2d37;
          border-radius: 8px;
          box-shadow: 
            0 0 0 0.5px rgba(255, 255, 255, 0.02),
            0 4px 12px rgba(0, 0, 0, 0.5);
        }
        
        .calendar-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 16px;
          height: 32px;
        }
        
        .nav-btn {
          width: 32px;
          height: 32px;
          border: 1px solid #2a2d37;
          background: transparent;
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #9ca3af;
          cursor: pointer;
          transition: all 0.15s ease;
        }
        
        .nav-btn:hover {
          border-color: #5e6ad2;
          color: #5e6ad2;
          background: rgba(94, 106, 210, 0.1);
        }
        
        .month-year {
          font-size: 14px;
          font-weight: 500;
          color: #f3f4f6;
          letter-spacing: -0.01em;
        }
        
        .calendar-grid {
          display: grid;
          grid-template-columns: repeat(7, 1fr);
          gap: 2px;
        }
        
        .weekday {
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 11px;
          color: #6b7280;
          font-weight: 600;
          letter-spacing: 0.05em;
          text-transform: uppercase;
        }
        
        .day {
          height: 32px;
          border: none;
          background: transparent;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 13px;
          color: #f3f4f6;
          cursor: pointer;
          transition: all 0.15s ease;
          font-weight: 400;
          border-radius: 4px;
          position: relative;
        }
        
        .day:hover:not(:disabled) {
          background: rgba(94, 106, 210, 0.1);
          color: #5e6ad2;
        }
        
        .day.other-month {
          color: #4b5563;
        }
        
        .day.has-report {
          color: #5e6ad2;
          font-weight: 500;
          position: relative;
        }
        
        .day.has-report::after {
          content: '';
          position: absolute;
          bottom: 4px;
          left: 50%;
          transform: translateX(-50%);
          width: 4px;
          height: 4px;
          background: #5e6ad2;
          border-radius: 50%;
        }
        
        .day.today {
          background: #5e6ad2;
          color: white;
          font-weight: 600;
        }
        
        .day.today::after {
          display: none;
        }
        
        .day.today:hover {
          background: #4c56cc;
        }
        
        .day:disabled {
          cursor: default;
          opacity: 0.3;
        }
      `}</style>
    </div>
  );
}

export default function NavbarLinear({ availableDates = [], currentDate, onDateChange }) {
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('reports');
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
        <div className="left-section">
          <div className="brand">
            <div className="logo">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M3 3h6l6 18h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M14 3h7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <span className="brand-name">AI日报</span>
          </div>
          
          <div className="nav-tabs">
            <button 
              className={`tab ${activeTab === 'reports' ? 'active' : ''}`}
              onClick={() => setActiveTab('reports')}
            >
              Reports
            </button>
            <button 
              className={`tab ${activeTab === 'insights' ? 'active' : ''}`}
              onClick={() => setActiveTab('insights')}
            >
              Insights
            </button>
          </div>
        </div>
        
        <div className="center-section">
          <div className="date-navigation">
            <button 
              className="nav-arrow"
              onClick={() => navigateDate('prev')}
              disabled={currentIndex === 0}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            
            <div className="date-segments">
              {visibleDates.map((report, index) => (
                <button
                  key={report.date}
                  className={`date-segment ${currentDate === report.date ? 'active' : ''} ${index === 0 ? 'first' : ''} ${index === visibleDates.length - 1 ? 'last' : ''}`}
                  onClick={() => onDateChange(report.date)}
                >
                  <span className="date-text">{formatDate(report.date)}</span>
                  {currentDate === report.date && (
                    <div className="active-indicator">
                      <div className="indicator-dot"></div>
                    </div>
                  )}
                </button>
              ))}
            </div>
            
            <button 
              className="nav-arrow"
              onClick={() => navigateDate('next')}
              disabled={currentIndex === sortedDates.length - 1}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>

        <div className="right-section">
          <button className="action-btn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2"/>
              <path d="m21 21-4.35-4.35" stroke="currentColor" strokeWidth="2"/>
            </svg>
          </button>
          
          <div className="calendar-container">
            <button 
              className="action-btn"
              onClick={() => setIsCalendarOpen(!isCalendarOpen)}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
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
          background: #0d0e11;
          border-bottom: 1px solid #2a2d37;
          z-index: 1000;
          height: 60px;
        }

        .navbar-content {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 24px;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .left-section {
          display: flex;
          align-items: center;
          gap: 32px;
        }

        .brand {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .logo {
          width: 32px;
          height: 32px;
          background: linear-gradient(135deg, #5e6ad2 0%, #4c56cc 100%);
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          position: relative;
        }

        .logo::after {
          content: '';
          position: absolute;
          inset: 0;
          border-radius: 6px;
          padding: 1px;
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.2), transparent);
          mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          mask-composite: xor;
        }

        .brand-name {
          font-size: 18px;
          font-weight: 600;
          color: #f3f4f6;
          letter-spacing: -0.02em;
        }

        .nav-tabs {
          display: flex;
          gap: 4px;
          background: rgba(42, 45, 55, 0.5);
          border-radius: 8px;
          padding: 4px;
        }

        .tab {
          padding: 8px 16px;
          border: none;
          background: transparent;
          color: #9ca3af;
          font-size: 13px;
          font-weight: 500;
          border-radius: 4px;
          cursor: pointer;
          transition: all 0.15s ease;
          letter-spacing: -0.01em;
        }

        .tab:hover:not(.active) {
          color: #d1d5db;
          background: rgba(75, 85, 99, 0.3);
        }

        .tab.active {
          background: #2a2d37;
          color: #f3f4f6;
          box-shadow: 
            0 0 0 0.5px rgba(255, 255, 255, 0.05),
            0 1px 2px rgba(0, 0, 0, 0.3);
        }

        .center-section {
          display: flex;
          justify-content: center;
        }

        .date-navigation {
          display: flex;
          align-items: center;
          gap: 8px;
          background: rgba(42, 45, 55, 0.5);
          border: 1px solid #2a2d37;
          border-radius: 8px;
          padding: 4px;
        }

        .nav-arrow {
          width: 32px;
          height: 32px;
          border: none;
          background: transparent;
          border-radius: 4px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #9ca3af;
          cursor: pointer;
          transition: all 0.15s ease;
        }

        .nav-arrow:hover:not(:disabled) {
          background: rgba(94, 106, 210, 0.1);
          color: #5e6ad2;
        }

        .nav-arrow:disabled {
          opacity: 0.3;
          cursor: default;
        }

        .date-segments {
          display: flex;
          gap: 0;
        }

        .date-segment {
          position: relative;
          padding: 8px 16px;
          border: none;
          background: transparent;
          color: #d1d5db;
          font-size: 13px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.15s ease;
          border-radius: 0;
          white-space: nowrap;
          letter-spacing: -0.01em;
        }

        .date-segment.first {
          border-radius: 4px 0 0 4px;
        }

        .date-segment.last {
          border-radius: 0 4px 4px 0;
        }

        .date-segment:only-child {
          border-radius: 4px;
        }

        .date-segment:hover:not(.active) {
          background: rgba(75, 85, 99, 0.3);
          color: #f3f4f6;
        }

        .date-segment.active {
          background: #2a2d37;
          color: #f3f4f6;
        }

        .date-text {
          position: relative;
          z-index: 2;
        }

        .active-indicator {
          position: absolute;
          bottom: 2px;
          left: 50%;
          transform: translateX(-50%);
        }

        .indicator-dot {
          width: 4px;
          height: 4px;
          background: #5e6ad2;
          border-radius: 50%;
        }

        .right-section {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .action-btn {
          width: 36px;
          height: 36px;
          border: 1px solid #2a2d37;
          background: transparent;
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #9ca3af;
          cursor: pointer;
          transition: all 0.15s ease;
        }

        .action-btn:hover {
          border-color: #5e6ad2;
          color: #5e6ad2;
          background: rgba(94, 106, 210, 0.1);
        }

        .calendar-container {
          position: relative;
        }

        .calendar-dropdown {
          position: absolute;
          top: calc(100% + 8px);
          right: 0;
          z-index: 1000;
          animation: fadeIn 0.2s ease-out;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-4px) scale(0.98);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @media (max-width: 1024px) {
          .navbar-content {
            padding: 0 16px;
          }
          
          .left-section {
            gap: 24px;
          }
        }

        @media (max-width: 768px) {
          .navbar {
            height: auto;
            padding: 8px 0;
          }

          .navbar-content {
            flex-direction: column;
            gap: 12px;
            padding: 0 16px;
          }

          .left-section, .right-section {
            width: 100%;
            justify-content: space-between;
          }

          .nav-tabs {
            display: none;
          }

          .center-section {
            width: 100%;
          }

          .date-navigation {
            width: 100%;
            justify-content: center;
          }

          .date-segment {
            padding: 6px 12px;
            font-size: 12px;
          }
        }

        @media (max-width: 480px) {
          .brand-name {
            font-size: 16px;
          }

          .date-segment {
            padding: 6px 8px;
            font-size: 11px;
          }

          .action-btn {
            width: 32px;
            height: 32px;
          }
        }
      `}</style>
    </nav>
  );
}