import { useState, useRef, useEffect } from 'react';

// 月历视图组件 - Figma风格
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
          padding: 20px;
          background: #ffffff;
          border: 1px solid #e6e6e6;
          border-radius: 12px;
          box-shadow: 
            0 0 0 0.5px rgba(0, 0, 0, 0.05),
            0 4px 12px rgba(0, 0, 0, 0.15),
            0 0 0 1px rgba(255, 255, 255, 0.05) inset;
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
          border: 1px solid #e6e6e6;
          background: #ffffff;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #666666;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        
        .nav-btn:hover {
          border-color: #0d99ff;
          color: #0d99ff;
          background: rgba(13, 153, 255, 0.04);
        }
        
        .month-year {
          font-size: 14px;
          font-weight: 600;
          color: #333333;
          letter-spacing: -0.01em;
        }
        
        .calendar-grid {
          display: grid;
          grid-template-columns: repeat(7, 1fr);
          gap: 1px;
          background: #f0f0f0;
          border-radius: 8px;
          overflow: hidden;
        }
        
        .weekday {
          height: 32px;
          background: #f8f8f8;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 11px;
          color: #999999;
          font-weight: 600;
          letter-spacing: 0.05em;
        }
        
        .day {
          height: 32px;
          border: none;
          background: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 12px;
          color: #333333;
          cursor: pointer;
          transition: all 0.2s ease;
          font-weight: 500;
          position: relative;
        }
        
        .day:hover:not(:disabled) {
          background: rgba(13, 153, 255, 0.08);
          color: #0d99ff;
        }
        
        .day.other-month {
          color: #cccccc;
          background: #fafafa;
        }
        
        .day.has-report {
          color: #0d99ff;
          font-weight: 600;
          background: rgba(13, 153, 255, 0.04);
        }
        
        .day.has-report:hover {
          background: rgba(13, 153, 255, 0.12);
        }
        
        .day.today {
          background: #0d99ff;
          color: white;
          font-weight: 700;
        }
        
        .day.today:hover {
          background: #0085e6;
        }
        
        .day:disabled {
          cursor: default;
          opacity: 0.4;
        }
      `}</style>
    </div>
  );
}

export default function NavbarFigma({ availableDates = [], currentDate, onDateChange }) {
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [isCollaboratorsOpen, setIsCollaboratorsOpen] = useState(false);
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
      if (!isCalendarOpen && !isCollaboratorsOpen) {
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
        setIsCollaboratorsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentDate, isCalendarOpen, isCollaboratorsOpen]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (isCalendarOpen && !e.target.closest('.calendar-container')) {
        setIsCalendarOpen(false);
      }
      if (isCollaboratorsOpen && !e.target.closest('.collaborators-container')) {
        setIsCollaboratorsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isCalendarOpen, isCollaboratorsOpen]);

  const visibleDates = getVisibleDates();
  const currentIndex = sortedDates.findIndex(report => report.date === currentDate);

  // 模拟协作者数据
  const collaborators = [
    { id: 1, name: '张三', avatar: '🧑‍💻', online: true },
    { id: 2, name: '李四', avatar: '👩‍💼', online: true },
    { id: 3, name: '王五', avatar: '👨‍🔬', online: false }
  ];

  return (
    <nav className="navbar">
      <div className="navbar-content">
        <div className="nav-left">
          <div className="logo-section">
            <div className="logo">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path fillRule="evenodd" clipRule="evenodd" d="M4 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4zm2 0h12v16H6V4z" fill="currentColor"/>
                <path d="M8 8h8M8 12h8M8 16h5" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </div>
            
            <div className="project-info">
              <span className="project-name">AI日报 · 深海圈</span>
              <div className="breadcrumb">
                <span className="breadcrumb-item">Reports</span>
                <span className="breadcrumb-separator">/</span>
                <span className="breadcrumb-item active">{formatDate(currentDate)}</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="nav-center">
          <div className="date-navigation">
            <button 
              className="nav-arrow"
              onClick={() => navigateDate('prev')}
              disabled={currentIndex === 0}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            
            <div className="date-tabs">
              {visibleDates.map((report) => (
                <button
                  key={report.date}
                  className={`date-tab ${currentDate === report.date ? 'active' : ''}`}
                  onClick={() => onDateChange(report.date)}
                >
                  <span className="tab-content">
                    <span className="tab-icon">📄</span>
                    <span className="tab-text">{formatDate(report.date)}</span>
                    {currentDate === report.date && (
                      <button className="close-btn">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                          <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                        </svg>
                      </button>
                    )}
                  </span>
                </button>
              ))}
            </div>
            
            <button 
              className="nav-arrow"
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
          <div className="collaborators-container">
            <div className="collaborators" onClick={() => setIsCollaboratorsOpen(!isCollaboratorsOpen)}>
              {collaborators.slice(0, 3).map((collaborator, index) => (
                <div 
                  key={collaborator.id} 
                  className={`avatar ${collaborator.online ? 'online' : ''}`}
                  style={{ zIndex: 3 - index }}
                >
                  <span className="avatar-emoji">{collaborator.avatar}</span>
                  {collaborator.online && <div className="online-dot"></div>}
                </div>
              ))}
              <button className="invite-btn">+</button>
            </div>
            
            {isCollaboratorsOpen && (
              <div className="collaborators-dropdown">
                <div className="dropdown-header">协作者</div>
                {collaborators.map(collaborator => (
                  <div key={collaborator.id} className="collaborator-item">
                    <div className={`collaborator-avatar ${collaborator.online ? 'online' : ''}`}>
                      <span>{collaborator.avatar}</span>
                      {collaborator.online && <div className="status-dot"></div>}
                    </div>
                    <span className="collaborator-name">{collaborator.name}</span>
                    <span className={`status ${collaborator.online ? 'online' : 'offline'}`}>
                      {collaborator.online ? '在线' : '离线'}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
          
          <div className="action-buttons">
            <button className="action-btn share">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8M16 6l-4-4-4 4M12 2v13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span>分享</span>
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
      </div>

      <style jsx>{`
        .navbar {
          position: sticky;
          top: 0;
          background: #ffffff;
          border-bottom: 1px solid #e6e6e6;
          z-index: 1000;
          height: 56px;
        }

        .navbar-content {
          max-width: 100%;
          margin: 0 auto;
          padding: 0 16px;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .nav-left {
          display: flex;
          align-items: center;
          min-width: 0;
          flex-shrink: 0;
        }

        .logo-section {
          display: flex;
          align-items: center;
          gap: 12px;
          min-width: 0;
        }

        .logo {
          width: 32px;
          height: 32px;
          background: #0d99ff;
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          flex-shrink: 0;
        }

        .project-info {
          display: flex;
          flex-direction: column;
          gap: 2px;
          min-width: 0;
        }

        .project-name {
          font-size: 14px;
          font-weight: 600;
          color: #333333;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .breadcrumb {
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: 11px;
          color: #999999;
        }

        .breadcrumb-item {
          white-space: nowrap;
        }

        .breadcrumb-item.active {
          color: #0d99ff;
        }

        .breadcrumb-separator {
          color: #cccccc;
        }

        .nav-center {
          flex: 1;
          display: flex;
          justify-content: center;
          min-width: 0;
          margin: 0 16px;
        }

        .date-navigation {
          display: flex;
          align-items: center;
          gap: 4px;
          min-width: 0;
        }

        .nav-arrow {
          width: 32px;
          height: 32px;
          border: 1px solid #e6e6e6;
          background: #ffffff;
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #666666;
          cursor: pointer;
          transition: all 0.2s ease;
          flex-shrink: 0;
        }

        .nav-arrow:hover:not(:disabled) {
          border-color: #0d99ff;
          color: #0d99ff;
          background: rgba(13, 153, 255, 0.04);
        }

        .nav-arrow:disabled {
          opacity: 0.3;
          cursor: default;
        }

        .date-tabs {
          display: flex;
          gap: 0;
          background: #f8f8f8;
          border-radius: 8px;
          padding: 4px;
          min-width: 0;
          overflow: hidden;
        }

        .date-tab {
          position: relative;
          border: none;
          background: transparent;
          cursor: pointer;
          transition: all 0.2s ease;
          border-radius: 4px;
          min-width: 0;
          flex-shrink: 0;
        }

        .date-tab:hover:not(.active) {
          background: rgba(13, 153, 255, 0.04);
        }

        .date-tab.active {
          background: #ffffff;
          border: 1px solid #e6e6e6;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        }

        .tab-content {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 6px 12px;
          font-size: 12px;
          color: #666666;
          white-space: nowrap;
        }

        .date-tab.active .tab-content {
          color: #333333;
        }

        .tab-icon {
          font-size: 10px;
          flex-shrink: 0;
        }

        .tab-text {
          font-weight: 500;
          min-width: 0;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .close-btn {
          width: 16px;
          height: 16px;
          border: none;
          background: transparent;
          border-radius: 2px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #999999;
          cursor: pointer;
          transition: all 0.2s ease;
          flex-shrink: 0;
          margin-left: 4px;
        }

        .close-btn:hover {
          background: rgba(13, 153, 255, 0.1);
          color: #0d99ff;
        }

        .nav-right {
          display: flex;
          align-items: center;
          gap: 12px;
          flex-shrink: 0;
        }

        .collaborators-container {
          position: relative;
        }

        .collaborators {
          display: flex;
          align-items: center;
          gap: -8px;
          cursor: pointer;
        }

        .avatar {
          position: relative;
          width: 28px;
          height: 28px;
          border-radius: 50%;
          background: #f0f0f0;
          border: 2px solid #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 12px;
          margin-left: -8px;
          transition: all 0.2s ease;
        }

        .avatar:first-child {
          margin-left: 0;
        }

        .avatar:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
        }

        .avatar.online::after {
          content: '';
          position: absolute;
          bottom: 0;
          right: 0;
          width: 8px;
          height: 8px;
          background: #00d084;
          border: 2px solid #ffffff;
          border-radius: 50%;
        }

        .invite-btn {
          width: 28px;
          height: 28px;
          border-radius: 50%;
          border: 2px solid #e6e6e6;
          background: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 14px;
          color: #666666;
          cursor: pointer;
          transition: all 0.2s ease;
          margin-left: -8px;
        }

        .invite-btn:hover {
          border-color: #0d99ff;
          color: #0d99ff;
          transform: translateY(-2px);
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
        }

        .collaborators-dropdown {
          position: absolute;
          top: calc(100% + 8px);
          right: 0;
          width: 200px;
          background: #ffffff;
          border: 1px solid #e6e6e6;
          border-radius: 8px;
          padding: 8px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
          z-index: 1000;
        }

        .dropdown-header {
          font-size: 12px;
          font-weight: 600;
          color: #666666;
          padding: 8px 12px;
          border-bottom: 1px solid #f0f0f0;
          margin-bottom: 4px;
        }

        .collaborator-item {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 8px 12px;
          border-radius: 4px;
          transition: all 0.2s ease;
        }

        .collaborator-item:hover {
          background: #f8f8f8;
        }

        .collaborator-avatar {
          position: relative;
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: #f0f0f0;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 10px;
          flex-shrink: 0;
        }

        .collaborator-avatar.online::after {
          content: '';
          position: absolute;
          bottom: -1px;
          right: -1px;
          width: 6px;
          height: 6px;
          background: #00d084;
          border: 1px solid #ffffff;
          border-radius: 50%;
        }

        .collaborator-name {
          font-size: 12px;
          color: #333333;
          flex: 1;
        }

        .status {
          font-size: 10px;
          color: #999999;
        }

        .status.online {
          color: #00d084;
        }

        .action-buttons {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .action-btn {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 8px 12px;
          border: 1px solid #e6e6e6;
          background: #ffffff;
          border-radius: 6px;
          font-size: 12px;
          color: #666666;
          cursor: pointer;
          transition: all 0.2s ease;
          white-space: nowrap;
        }

        .action-btn:hover {
          border-color: #0d99ff;
          color: #0d99ff;
          background: rgba(13, 153, 255, 0.04);
        }

        .action-btn.share {
          background: #0d99ff;
          color: white;
          border-color: #0d99ff;
        }

        .action-btn.share:hover {
          background: #0085e6;
          border-color: #0085e6;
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

        @keyframes slideIn {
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
            padding: 0 12px;
          }
          
          .breadcrumb {
            display: none;
          }
          
          .date-tabs {
            max-width: 300px;
            overflow-x: auto;
            scrollbar-width: none;
            -ms-overflow-style: none;
          }
          
          .date-tabs::-webkit-scrollbar {
            display: none;
          }
        }

        @media (max-width: 768px) {
          .navbar {
            height: auto;
            padding: 8px 0;
          }

          .navbar-content {
            flex-direction: column;
            gap: 8px;
            padding: 0 12px;
          }

          .nav-left, .nav-right {
            width: 100%;
          }

          .nav-left {
            justify-content: flex-start;
          }

          .nav-right {
            justify-content: flex-end;
          }

          .nav-center {
            width: 100%;
            margin: 0;
          }

          .project-name {
            font-size: 13px;
          }

          .date-tab .tab-text {
            font-size: 11px;
          }
        }

        @media (max-width: 480px) {
          .action-btn span {
            display: none;
          }
          
          .collaborators {
            gap: -4px;
          }
          
          .avatar, .invite-btn {
            width: 24px;
            height: 24px;
            margin-left: -4px;
          }
          
          .avatar:first-child {
            margin-left: 0;
          }
        }
      `}</style>
    </nav>
  );
}