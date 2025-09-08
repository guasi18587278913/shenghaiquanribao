import { useState, useRef, useEffect } from 'react';

// 月历视图组件 - Notion风格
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
          width: 280px;
          padding: 16px;
          background: #ffffff;
          border: 1px solid rgba(55, 53, 47, 0.16);
          border-radius: 6px;
          box-shadow: rgba(15, 15, 15, 0.1) 0px 3px 6px, rgba(15, 15, 15, 0.2) 0px 9px 24px;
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
          background: transparent;
          border-radius: 3px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: rgba(55, 53, 47, 0.65);
          cursor: pointer;
          transition: all 0.2s ease;
        }
        
        .nav-btn:hover {
          background: rgba(55, 53, 47, 0.08);
          color: rgba(55, 53, 47, 0.85);
        }
        
        .month-year {
          font-size: 14px;
          font-weight: 600;
          color: rgb(55, 53, 47);
          letter-spacing: -0.003em;
        }
        
        .calendar-grid {
          display: grid;
          grid-template-columns: repeat(7, 1fr);
          gap: 1px;
        }
        
        .weekday {
          height: 28px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 12px;
          color: rgba(55, 53, 47, 0.65);
          font-weight: 500;
          letter-spacing: 0.04em;
        }
        
        .day {
          height: 28px;
          border: none;
          background: transparent;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 13px;
          color: rgb(55, 53, 47);
          cursor: pointer;
          transition: all 0.2s ease;
          font-weight: 400;
          border-radius: 3px;
        }
        
        .day:hover:not(:disabled) {
          background: rgba(55, 53, 47, 0.08);
        }
        
        .day.other-month {
          color: rgba(55, 53, 47, 0.375);
        }
        
        .day.has-report {
          color: rgb(46, 170, 220);
          font-weight: 500;
          background: rgba(46, 170, 220, 0.1);
        }
        
        .day.has-report:hover {
          background: rgba(46, 170, 220, 0.2);
        }
        
        .day.today {
          background: rgb(46, 170, 220);
          color: white;
          font-weight: 600;
        }
        
        .day.today:hover {
          background: rgb(31, 145, 200);
        }
        
        .day:disabled {
          cursor: default;
          opacity: 0.5;
        }
      `}</style>
    </div>
  );
}

export default function NavbarNotion({ availableDates = [], currentDate, onDateChange }) {
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [isQuickOpen, setIsQuickOpen] = useState(false);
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
      if (!isCalendarOpen && !isQuickOpen) {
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
        setIsQuickOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentDate, isCalendarOpen, isQuickOpen]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (isCalendarOpen && !e.target.closest('.calendar-container')) {
        setIsCalendarOpen(false);
      }
      if (isQuickOpen && !e.target.closest('.quick-container')) {
        setIsQuickOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isCalendarOpen, isQuickOpen]);

  const visibleDates = getVisibleDates();
  const currentIndex = sortedDates.findIndex(report => report.date === currentDate);

  return (
    <nav className="navbar">
      <div className="navbar-content">
        <div className="workspace-section">
          <div className="workspace-info">
            <div className="workspace-icon">🤖</div>
            <div className="workspace-details">
              <div className="workspace-name">AI日报工作区</div>
              <div className="workspace-subtitle">深海圈 · 智能资讯聚合</div>
            </div>
          </div>
          
          <div className="breadcrumb-nav">
            <button className="breadcrumb-btn">
              <span className="breadcrumb-icon">📄</span>
              <span className="breadcrumb-text">Reports</span>
            </button>
            <span className="breadcrumb-sep">/</span>
            <button className="breadcrumb-btn active">
              <span className="breadcrumb-text">{formatDate(currentDate)}</span>
            </button>
          </div>
        </div>
        
        <div className="controls-section">
          <div className="date-controls">
            <button 
              className="control-btn"
              onClick={() => navigateDate('prev')}
              disabled={currentIndex === 0}
              title="Previous report"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            
            <div className="date-selector">
              <button className="current-date" onClick={() => setIsCalendarOpen(!isCalendarOpen)}>
                <span className="date-text">{formatDate(currentDate)}</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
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
            
            <button 
              className="control-btn"
              onClick={() => navigateDate('next')}
              disabled={currentIndex === sortedDates.length - 1}
              title="Next report"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
          
          <div className="action-controls">
            <div className="quick-container">
              <button 
                className="action-btn"
                onClick={() => setIsQuickOpen(!isQuickOpen)}
                title="Quick actions"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2"/>
                  <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" stroke="currentColor" strokeWidth="2"/>
                </svg>
              </button>
              
              {isQuickOpen && (
                <div className="quick-dropdown">
                  <div className="quick-item">
                    <span className="quick-icon">🔍</span>
                    <span>搜索报告</span>
                    <span className="quick-shortcut">⌘K</span>
                  </div>
                  <div className="quick-item">
                    <span className="quick-icon">📊</span>
                    <span>数据分析</span>
                  </div>
                  <div className="quick-item">
                    <span className="quick-icon">📤</span>
                    <span>导出报告</span>
                  </div>
                  <div className="quick-divider"></div>
                  <div className="quick-item">
                    <span className="quick-icon">⚙️</span>
                    <span>设置</span>
                  </div>
                </div>
              )}
            </div>
            
            <button className="action-btn share">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <polyline points="16,6 12,2 8,6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <line x1="12" y1="2" x2="12" y2="15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span>分享</span>
            </button>
          </div>
        </div>
      </div>

      <style jsx>{`
        .navbar {
          position: sticky;
          top: 0;
          background: #ffffff;
          border-bottom: 1px solid rgba(55, 53, 47, 0.16);
          z-index: 1000;
          min-height: 45px;
          padding: 0;
        }

        .navbar-content {
          max-width: 100%;
          margin: 0 auto;
          padding: 0 12px;
          min-height: 45px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
        }

        .workspace-section {
          display: flex;
          align-items: center;
          gap: 12px;
          min-width: 0;
          flex: 1;
        }

        .workspace-info {
          display: flex;
          align-items: center;
          gap: 8px;
          flex-shrink: 0;
        }

        .workspace-icon {
          font-size: 16px;
          width: 22px;
          height: 22px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .workspace-details {
          display: flex;
          flex-direction: column;
          gap: -1px;
          min-width: 0;
        }

        .workspace-name {
          font-size: 14px;
          font-weight: 600;
          color: rgb(55, 53, 47);
          line-height: 1.2;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .workspace-subtitle {
          font-size: 12px;
          color: rgba(55, 53, 47, 0.65);
          line-height: 1.2;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .breadcrumb-nav {
          display: flex;
          align-items: center;
          gap: 4px;
          min-width: 0;
          overflow: hidden;
        }

        .breadcrumb-btn {
          display: flex;
          align-items: center;
          gap: 4px;
          padding: 2px 6px;
          border: none;
          background: transparent;
          border-radius: 3px;
          cursor: pointer;
          transition: all 0.2s ease;
          min-width: 0;
        }

        .breadcrumb-btn:hover {
          background: rgba(55, 53, 47, 0.08);
        }

        .breadcrumb-btn.active {
          background: rgba(46, 170, 220, 0.1);
        }

        .breadcrumb-icon {
          font-size: 12px;
          flex-shrink: 0;
        }

        .breadcrumb-text {
          font-size: 13px;
          color: rgba(55, 53, 47, 0.65);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .breadcrumb-btn.active .breadcrumb-text {
          color: rgb(46, 170, 220);
          font-weight: 500;
        }

        .breadcrumb-sep {
          font-size: 12px;
          color: rgba(55, 53, 47, 0.375);
          margin: 0 2px;
        }

        .controls-section {
          display: flex;
          align-items: center;
          gap: 8px;
          flex-shrink: 0;
        }

        .date-controls {
          display: flex;
          align-items: center;
          gap: 2px;
        }

        .control-btn {
          width: 28px;
          height: 28px;
          border: none;
          background: transparent;
          border-radius: 3px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: rgba(55, 53, 47, 0.65);
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .control-btn:hover:not(:disabled) {
          background: rgba(55, 53, 47, 0.08);
          color: rgb(55, 53, 47);
        }

        .control-btn:disabled {
          opacity: 0.3;
          cursor: default;
        }

        .date-selector {
          position: relative;
          margin: 0 4px;
        }

        .current-date {
          display: flex;
          align-items: center;
          gap: 4px;
          padding: 4px 8px;
          border: none;
          background: transparent;
          border-radius: 3px;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .current-date:hover {
          background: rgba(55, 53, 47, 0.08);
        }

        .date-text {
          font-size: 13px;
          color: rgb(55, 53, 47);
          font-weight: 500;
          white-space: nowrap;
        }

        .calendar-container {
          position: relative;
        }

        .calendar-dropdown {
          position: absolute;
          top: calc(100% + 4px);
          right: 0;
          z-index: 1000;
          animation: fadeIn 0.2s ease-out;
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

        .action-controls {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .quick-container {
          position: relative;
        }

        .action-btn {
          display: flex;
          align-items: center;
          gap: 4px;
          padding: 6px 8px;
          border: none;
          background: transparent;
          border-radius: 3px;
          font-size: 13px;
          color: rgba(55, 53, 47, 0.65);
          cursor: pointer;
          transition: all 0.2s ease;
          white-space: nowrap;
        }

        .action-btn:hover {
          background: rgba(55, 53, 47, 0.08);
          color: rgb(55, 53, 47);
        }

        .action-btn.share {
          background: rgb(46, 170, 220);
          color: white;
        }

        .action-btn.share:hover {
          background: rgb(31, 145, 200);
        }

        .quick-dropdown {
          position: absolute;
          top: calc(100% + 4px);
          right: 0;
          width: 200px;
          background: #ffffff;
          border: 1px solid rgba(55, 53, 47, 0.16);
          border-radius: 6px;
          padding: 6px;
          box-shadow: rgba(15, 15, 15, 0.1) 0px 3px 6px, rgba(15, 15, 15, 0.2) 0px 9px 24px;
          z-index: 1000;
        }

        .quick-item {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 6px 8px;
          border-radius: 3px;
          cursor: pointer;
          transition: all 0.2s ease;
          font-size: 13px;
          color: rgb(55, 53, 47);
        }

        .quick-item:hover {
          background: rgba(55, 53, 47, 0.08);
        }

        .quick-icon {
          font-size: 14px;
          width: 16px;
          text-align: center;
          flex-shrink: 0;
        }

        .quick-shortcut {
          margin-left: auto;
          font-size: 11px;
          color: rgba(55, 53, 47, 0.45);
          background: rgba(55, 53, 47, 0.08);
          padding: 2px 6px;
          border-radius: 3px;
        }

        .quick-divider {
          height: 1px;
          background: rgba(55, 53, 47, 0.16);
          margin: 4px 0;
        }

        @media (max-width: 768px) {
          .navbar-content {
            padding: 0 8px;
            gap: 12px;
          }

          .workspace-details {
            display: none;
          }

          .breadcrumb-nav {
            display: none;
          }

          .action-btn span {
            display: none;
          }

          .quick-dropdown {
            width: 180px;
          }
        }

        @media (max-width: 480px) {
          .navbar-content {
            gap: 8px;
            min-height: 40px;
          }

          .workspace-name {
            font-size: 13px;
          }

          .date-text {
            font-size: 12px;
          }

          .action-btn {
            padding: 4px 6px;
          }
        }
      `}</style>
    </nav>
  );
}