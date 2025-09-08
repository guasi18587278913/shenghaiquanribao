import { useState, useRef, useEffect } from 'react';

// 月历视图组件 - OpenAI风格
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
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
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
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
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
          padding: 20px;
          background: #ffffff;
          border: 1px solid #e5e5e5;
          border-radius: 12px;
          box-shadow: 
            0 0 0 1px rgba(0, 0, 0, 0.05),
            0 4px 6px -1px rgba(0, 0, 0, 0.1),
            0 2px 4px -1px rgba(0, 0, 0, 0.06);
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
          border: 1px solid #e5e5e5;
          background: #ffffff;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #6b7280;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        
        .nav-btn:hover {
          background: #f9fafb;
          border-color: #10a37f;
          color: #10a37f;
        }
        
        .month-year {
          font-size: 16px;
          font-weight: 600;
          color: #374151;
          letter-spacing: -0.025em;
        }
        
        .calendar-grid {
          display: grid;
          grid-template-columns: repeat(7, 1fr);
          gap: 1px;
          background: #f3f4f6;
          border-radius: 8px;
          overflow: hidden;
        }
        
        .weekday {
          height: 36px;
          background: #f9fafb;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 12px;
          color: #6b7280;
          font-weight: 600;
          letter-spacing: 0.05em;
        }
        
        .day {
          height: 36px;
          border: none;
          background: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 14px;
          color: #374151;
          cursor: pointer;
          transition: all 0.2s ease;
          font-weight: 500;
          position: relative;
        }
        
        .day:hover:not(:disabled) {
          background: #f0fdf4;
          color: #059669;
        }
        
        .day.other-month {
          color: #d1d5db;
          background: #fafafa;
        }
        
        .day.has-report {
          color: #10a37f;
          font-weight: 600;
          background: #ecfdf5;
        }
        
        .day.has-report:hover {
          background: #d1fae5;
        }
        
        .day.today {
          background: #10a37f;
          color: white;
          font-weight: 700;
        }
        
        .day.today:hover {
          background: #059669;
        }
        
        .day:disabled {
          cursor: default;
          opacity: 0.4;
        }
      `}</style>
    </div>
  );
}

export default function NavbarOpenAI({ availableDates = [], currentDate, onDateChange }) {
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [isCommandOpen, setIsCommandOpen] = useState(false);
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
      if (!isCalendarOpen && !isCommandOpen) {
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
        setIsCommandOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentDate, isCalendarOpen, isCommandOpen]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (isCalendarOpen && !e.target.closest('.calendar-container')) {
        setIsCalendarOpen(false);
      }
      if (isCommandOpen && !e.target.closest('.command-container')) {
        setIsCommandOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isCalendarOpen, isCommandOpen]);

  const visibleDates = getVisibleDates();
  const currentIndex = sortedDates.findIndex(report => report.date === currentDate);

  return (
    <nav className="navbar">
      <div className="navbar-background">
        <div className="gradient-overlay"></div>
      </div>
      <div className="navbar-content">
        <div className="brand-section">
          <div className="brand-container">
            <div className="brand-logo">
              <div className="logo-core">
                <div className="logo-inner">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="currentColor"/>
                    <path d="M2 17L12 22L22 17" fill="currentColor" opacity="0.7"/>
                    <path d="M2 12L12 17L22 12" fill="currentColor" opacity="0.8"/>
                  </svg>
                </div>
                <div className="logo-glow"></div>
              </div>
            </div>
            <div className="brand-info">
              <h1 className="brand-title">AI Daily Report</h1>
              <p className="brand-subtitle">Powered by 深海圈</p>
            </div>
          </div>
        </div>
        
        <div className="center-section">
          <div className="navigation-hub">
            <button 
              className="nav-control"
              onClick={() => navigateDate('prev')}
              disabled={currentIndex === 0}
              title="Previous report"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            
            <div className="date-hub">
              {visibleDates.map((report, index) => (
                <button
                  key={report.date}
                  className={`date-node ${currentDate === report.date ? 'active' : ''}`}
                  onClick={() => onDateChange(report.date)}
                >
                  <div className="node-content">
                    <span className="node-text">{formatDate(report.date)}</span>
                    {currentDate === report.date && (
                      <div className="active-pulse">
                        <div className="pulse-ring"></div>
                        <div className="pulse-core"></div>
                      </div>
                    )}
                  </div>
                </button>
              ))}
            </div>
            
            <button 
              className="nav-control"
              onClick={() => navigateDate('next')}
              disabled={currentIndex === sortedDates.length - 1}
              title="Next report"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>

        <div className="actions-section">
          <div className="command-container">
            <button 
              className="command-btn"
              onClick={() => setIsCommandOpen(!isCommandOpen)}
              title="AI Commands"
            >
              <div className="cmd-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M4 12h16M4 6h16M4 18h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  <circle cx="12" cy="12" r="2" fill="currentColor"/>
                </svg>
              </div>
              <span className="cmd-text">AI</span>
            </button>
            
            {isCommandOpen && (
              <div className="command-dropdown">
                <div className="command-header">
                  <span className="header-icon">🤖</span>
                  <span className="header-text">AI Assistant</span>
                </div>
                <div className="command-list">
                  <div className="command-item">
                    <span className="cmd-icon">🔍</span>
                    <span className="cmd-label">智能搜索</span>
                    <span className="cmd-shortcut">⌘K</span>
                  </div>
                  <div className="command-item">
                    <span className="cmd-icon">📊</span>
                    <span className="cmd-label">数据分析</span>
                    <span className="cmd-shortcut">⌘D</span>
                  </div>
                  <div className="command-item">
                    <span className="cmd-icon">💡</span>
                    <span className="cmd-label">生成摘要</span>
                    <span className="cmd-shortcut">⌘S</span>
                  </div>
                  <div className="command-divider"></div>
                  <div className="command-item">
                    <span className="cmd-icon">🎨</span>
                    <span className="cmd-label">自定义视图</span>
                  </div>
                </div>
              </div>
            )}
          </div>
          
          <div className="calendar-container">
            <button 
              className="action-btn calendar"
              onClick={() => setIsCalendarOpen(!isCalendarOpen)}
              title="Calendar view"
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
          
          <button className="action-btn export">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <polyline points="7,10 12,15 17,10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <line x1="12" y1="15" x2="12" y2="3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span>Export</span>
          </button>
        </div>
      </div>

      <style jsx>{`
        .navbar {
          position: sticky;
          top: 0;
          z-index: 1000;
          height: 64px;
          isolation: isolate;
        }

        .navbar-background {
          position: absolute;
          inset: 0;
          background: #ffffff;
          border-bottom: 1px solid #e5e5e5;
        }

        .gradient-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(90deg, 
            rgba(16, 163, 127, 0.02) 0%, 
            rgba(16, 163, 127, 0.01) 50%, 
            rgba(16, 163, 127, 0.02) 100%);
          pointer-events: none;
        }

        .navbar-content {
          position: relative;
          z-index: 1;
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 24px;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .brand-section {
          display: flex;
          align-items: center;
          flex-shrink: 0;
        }

        .brand-container {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .brand-logo {
          position: relative;
          width: 40px;
          height: 40px;
        }

        .logo-core {
          position: relative;
          width: 100%;
          height: 100%;
          background: linear-gradient(135deg, #10a37f 0%, #059669 100%);
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          overflow: hidden;
        }

        .logo-inner {
          position: relative;
          z-index: 2;
        }

        .logo-glow {
          position: absolute;
          inset: -2px;
          background: linear-gradient(135deg, #10a37f, #059669);
          border-radius: 12px;
          opacity: 0.3;
          filter: blur(4px);
          z-index: 1;
        }

        .brand-info {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .brand-title {
          font-size: 18px;
          font-weight: 700;
          color: #374151;
          letter-spacing: -0.025em;
          margin: 0;
          line-height: 1.2;
        }

        .brand-subtitle {
          font-size: 12px;
          font-weight: 500;
          color: #6b7280;
          margin: 0;
          line-height: 1.2;
        }

        .center-section {
          flex: 1;
          display: flex;
          justify-content: center;
          margin: 0 24px;
        }

        .navigation-hub {
          display: flex;
          align-items: center;
          gap: 8px;
          background: #f9fafb;
          border: 1px solid #e5e5e5;
          border-radius: 12px;
          padding: 6px;
        }

        .nav-control {
          width: 36px;
          height: 36px;
          border: none;
          background: transparent;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #6b7280;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .nav-control:hover:not(:disabled) {
          background: #ffffff;
          color: #10a37f;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        }

        .nav-control:disabled {
          opacity: 0.4;
          cursor: default;
        }

        .date-hub {
          display: flex;
          gap: 4px;
          padding: 0 4px;
        }

        .date-node {
          position: relative;
          border: none;
          background: transparent;
          cursor: pointer;
          transition: all 0.3s ease;
          border-radius: 8px;
          overflow: hidden;
        }

        .node-content {
          position: relative;
          padding: 8px 16px;
          background: #ffffff;
          border: 1px solid #e5e5e5;
          border-radius: 8px;
          transition: all 0.3s ease;
        }

        .date-node:hover:not(.active) .node-content {
          background: #f0fdf4;
          border-color: #d1fae5;
          transform: translateY(-1px);
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
        }

        .date-node.active .node-content {
          background: linear-gradient(135deg, #10a37f 0%, #059669 100%);
          border-color: #10a37f;
          box-shadow: 
            0 4px 6px -1px rgba(16, 163, 127, 0.3),
            0 0 0 3px rgba(16, 163, 127, 0.1);
        }

        .node-text {
          font-size: 13px;
          font-weight: 600;
          color: #374151;
          white-space: nowrap;
          position: relative;
          z-index: 2;
        }

        .date-node.active .node-text {
          color: white;
        }

        .active-pulse {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          pointer-events: none;
        }

        .pulse-ring {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 60px;
          height: 60px;
          border: 2px solid rgba(16, 163, 127, 0.3);
          border-radius: 50%;
          animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }

        .pulse-core {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 4px;
          height: 4px;
          background: rgba(255, 255, 255, 0.8);
          border-radius: 50%;
        }

        @keyframes pulse {
          0%, 100% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
          }
          50% {
            opacity: 0.3;
            transform: translate(-50%, -50%) scale(1.1);
          }
        }

        .actions-section {
          display: flex;
          align-items: center;
          gap: 8px;
          flex-shrink: 0;
        }

        .command-container {
          position: relative;
        }

        .command-btn {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 8px 12px;
          border: 1px solid #e5e5e5;
          background: linear-gradient(135deg, #10a37f 0%, #059669 100%);
          border-radius: 8px;
          color: white;
          cursor: pointer;
          transition: all 0.2s ease;
          font-size: 13px;
          font-weight: 600;
        }

        .command-btn:hover {
          background: linear-gradient(135deg, #059669 0%, #047857 100%);
          transform: translateY(-1px);
          box-shadow: 0 4px 6px -1px rgba(16, 163, 127, 0.3);
        }

        .cmd-icon {
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .cmd-text {
          font-weight: 700;
          letter-spacing: 0.5px;
        }

        .command-dropdown {
          position: absolute;
          top: calc(100% + 8px);
          right: 0;
          width: 220px;
          background: #ffffff;
          border: 1px solid #e5e5e5;
          border-radius: 12px;
          padding: 8px;
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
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

        .command-header {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 8px 12px;
          margin-bottom: 4px;
          border-bottom: 1px solid #f3f4f6;
        }

        .header-icon {
          font-size: 16px;
        }

        .header-text {
          font-size: 14px;
          font-weight: 600;
          color: #374151;
        }

        .command-list {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .command-item {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 8px 12px;
          border-radius: 6px;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .command-item:hover {
          background: #f9fafb;
        }

        .command-item .cmd-icon {
          font-size: 14px;
          width: 18px;
          text-align: center;
        }

        .cmd-label {
          flex: 1;
          font-size: 13px;
          color: #374151;
        }

        .cmd-shortcut {
          font-size: 11px;
          color: #9ca3af;
          background: #f3f4f6;
          padding: 2px 6px;
          border-radius: 4px;
        }

        .command-divider {
          height: 1px;
          background: #f3f4f6;
          margin: 4px 0;
        }

        .action-btn {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 8px 12px;
          border: 1px solid #e5e5e5;
          background: #ffffff;
          border-radius: 8px;
          font-size: 13px;
          color: #6b7280;
          cursor: pointer;
          transition: all 0.2s ease;
          white-space: nowrap;
        }

        .action-btn:hover {
          background: #f9fafb;
          border-color: #10a37f;
          color: #10a37f;
          transform: translateY(-1px);
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        }

        .action-btn.export {
          background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
          color: white;
          border-color: #f59e0b;
        }

        .action-btn.export:hover {
          background: linear-gradient(135deg, #d97706 0%, #b45309 100%);
          border-color: #d97706;
          color: white;
        }

        .calendar-container {
          position: relative;
        }

        .calendar-dropdown {
          position: absolute;
          top: calc(100% + 8px);
          right: 0;
          z-index: 1000;
          animation: slideIn 0.2s ease-out;
        }

        @media (max-width: 1024px) {
          .navbar-content {
            padding: 0 16px;
          }
          
          .center-section {
            margin: 0 16px;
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

          .brand-section, .actions-section {
            width: 100%;
          }

          .brand-section {
            justify-content: flex-start;
          }

          .actions-section {
            justify-content: flex-end;
          }

          .center-section {
            width: 100%;
            margin: 0;
          }

          .navigation-hub {
            width: 100%;
            justify-content: center;
          }

          .date-hub {
            gap: 2px;
          }

          .node-content {
            padding: 6px 12px;
          }

          .node-text {
            font-size: 12px;
          }
        }

        @media (max-width: 480px) {
          .brand-info {
            display: none;
          }

          .action-btn span {
            display: none;
          }

          .cmd-text {
            display: none;
          }

          .date-hub {
            gap: 1px;
          }

          .node-content {
            padding: 6px 10px;
          }

          .node-text {
            font-size: 11px;
          }
        }
      `}</style>
    </nav>
  );
}