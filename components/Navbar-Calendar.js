import { useState, useRef, useEffect } from 'react';

// 日历式横向日期导航栏
export default function NavbarCalendar({ availableDates = [], currentDate, onDateChange }) {
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [currentWeek, setCurrentWeek] = useState(0);
  const scrollContainerRef = useRef(null);
  
  // 排序日期并找到当前索引
  const sortedDates = [...availableDates].sort((a, b) => new Date(a.date) - new Date(b.date));
  const currentIndex = sortedDates.findIndex(report => report.date === currentDate);

  // 格式化日期显示
  const formatDate = (dateStr) => {
    const report = sortedDates.find(r => r.date === dateStr);
    if (report && report.isDateRange) {
      return report.displayName;
    }
    
    const date = new Date(dateStr);
    if (isNaN(date.getTime())) {
      return dateStr;
    }
    
    const month = date.getMonth() + 1;
    const day = date.getDate();
    const weekdays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
    const weekday = weekdays[date.getDay()];
    
    return {
      month: month,
      day: day,
      weekday: weekday,
      full: `${month}月${day}日`
    };
  };

  // 获取连续的日期范围用于横向显示
  const getDateRange = () => {
    if (!sortedDates.length) return [];
    
    // 以当前日期为中心，显示前后各7天的范围
    const centerIndex = currentIndex !== -1 ? currentIndex : Math.floor(sortedDates.length / 2);
    const startIndex = Math.max(0, centerIndex - 7);
    const endIndex = Math.min(sortedDates.length, centerIndex + 8);
    
    return sortedDates.slice(startIndex, endIndex);
  };

  // 导航到上一个/下一个日期
  const navigateDate = (direction) => {
    if (currentIndex === -1) return;
    
    let newIndex;
    if (direction === 'prev') {
      newIndex = Math.max(0, currentIndex - 1);
    } else {
      newIndex = Math.min(sortedDates.length - 1, currentIndex + 1);
    }
    
    onDateChange(sortedDates[newIndex].date);
  };

  // 滚动到今天
  const scrollToToday = () => {
    const todayElement = document.querySelector('.date-item.active');
    if (todayElement && scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const itemLeft = todayElement.offsetLeft;
      const itemWidth = todayElement.offsetWidth;
      const containerWidth = container.offsetWidth;
      
      const scrollLeft = itemLeft - (containerWidth / 2) + (itemWidth / 2);
      container.scrollTo({
        left: scrollLeft,
        behavior: 'smooth'
      });
    }
  };

  // 键盘导航
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        navigateDate('prev');
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        navigateDate('next');
      } else if (e.key === 'Home') {
        e.preventDefault();
        scrollToToday();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentDate]);

  const dateRange = getDateRange();
  const currentDateInfo = formatDate(currentDate);

  return (
    <nav className="calendar-navbar">
      <div className="navbar-header">
        <div className="brand-section">
          <div className="brand-logo">
            <div className="logo-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <rect x="3" y="4" width="18" height="18" rx="3" ry="3" stroke="currentColor" strokeWidth="2"/>
                <line x1="16" y1="2" x2="16" y2="6" stroke="currentColor" strokeWidth="2"/>
                <line x1="8" y1="2" x2="8" y2="6" stroke="currentColor" strokeWidth="2"/>
                <line x1="3" y1="10" x2="21" y2="10" stroke="currentColor" strokeWidth="2"/>
                <rect x="7" y="14" width="2" height="2" fill="currentColor"/>
                <rect x="11" y="14" width="2" height="2" fill="currentColor"/>
                <rect x="15" y="14" width="2" height="2" fill="currentColor"/>
              </svg>
            </div>
          </div>
          <div className="brand-info">
            <h1 className="brand-title">AI日报</h1>
            <p className="brand-subtitle">深海圈 · 智能资讯</p>
          </div>
        </div>

        <div className="current-date-info">
          <div className="date-display">
            <span className="current-month">{currentDateInfo.month}月</span>
            <span className="current-day">{currentDateInfo.day}</span>
            <span className="current-weekday">{currentDateInfo.weekday}</span>
          </div>
        </div>

        <div className="navbar-actions">
          <button 
            className="action-btn today-btn"
            onClick={scrollToToday}
            title="回到今天"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
              <polyline points="12,6 12,12 16,14" stroke="currentColor" strokeWidth="2"/>
            </svg>
            <span>今天</span>
          </button>
          
          <button className="action-btn export-btn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" stroke="currentColor" strokeWidth="2"/>
              <polyline points="7,10 12,15 17,10" stroke="currentColor" strokeWidth="2"/>
              <line x1="12" y1="15" x2="12" y2="3" stroke="currentColor" strokeWidth="2"/>
            </svg>
            <span>导出</span>
          </button>
        </div>
      </div>

      <div className="calendar-navigation">
        <button 
          className="nav-arrow left"
          onClick={() => navigateDate('prev')}
          disabled={currentIndex === 0}
          title="上一日报"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
          </svg>
        </button>

        <div className="dates-container" ref={scrollContainerRef}>
          <div className="dates-track">
            {dateRange.map((report) => {
              const dateInfo = formatDate(report.date);
              const isActive = report.date === currentDate;
              const isToday = report.date === new Date().toISOString().split('T')[0];
              
              return (
                <button
                  key={report.date}
                  className={`date-item ${isActive ? 'active' : ''} ${isToday ? 'today' : ''}`}
                  onClick={() => onDateChange(report.date)}
                >
                  <div className="date-content">
                    <div className="date-number">{dateInfo.day}</div>
                    <div className="date-weekday">{dateInfo.weekday}</div>
                    <div className="date-month">{dateInfo.month}月</div>
                    {isActive && (
                      <div className="active-indicator">
                        <div className="indicator-dot"></div>
                      </div>
                    )}
                    {report.title && (
                      <div className="date-preview">
                        {report.title.length > 8 ? report.title.substring(0, 8) + '...' : report.title}
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <button 
          className="nav-arrow right"
          onClick={() => navigateDate('next')}
          disabled={currentIndex === sortedDates.length - 1}
          title="下一日报"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
          </svg>
        </button>
      </div>

      <style jsx>{`
        .calendar-navbar {
          position: sticky;
          top: 0;
          z-index: 1000;
          background: linear-gradient(135deg, #ffffff 0%, #fafbfc 100%);
          border-bottom: 1px solid #e1e5e9;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
        }

        .navbar-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 16px 24px 12px;
          max-width: 1400px;
          margin: 0 auto;
        }

        .brand-section {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .brand-logo {
          position: relative;
        }

        .logo-icon {
          width: 48px;
          height: 48px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
        }

        .brand-info {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .brand-title {
          font-size: 20px;
          font-weight: 700;
          color: #2d3748;
          margin: 0;
          line-height: 1.2;
        }

        .brand-subtitle {
          font-size: 13px;
          color: #718096;
          margin: 0;
          line-height: 1.2;
        }

        .current-date-info {
          display: flex;
          align-items: center;
          justify-content: center;
          flex: 1;
        }

        .date-display {
          display: flex;
          align-items: baseline;
          gap: 4px;
          padding: 8px 16px;
          background: rgba(102, 126, 234, 0.1);
          border-radius: 12px;
          border: 1px solid rgba(102, 126, 234, 0.2);
        }

        .current-month {
          font-size: 16px;
          font-weight: 600;
          color: #667eea;
        }

        .current-day {
          font-size: 24px;
          font-weight: 700;
          color: #2d3748;
          line-height: 1;
        }

        .current-weekday {
          font-size: 14px;
          color: #718096;
          margin-left: 4px;
        }

        .navbar-actions {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .action-btn {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 8px 16px;
          border: 1px solid #e2e8f0;
          background: #ffffff;
          border-radius: 8px;
          font-size: 14px;
          font-weight: 500;
          color: #4a5568;
          cursor: pointer;
          transition: all 0.2s ease;
          white-space: nowrap;
        }

        .action-btn:hover {
          background: #f7fafc;
          border-color: #cbd5e0;
          transform: translateY(-1px);
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.08);
        }

        .today-btn {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          border-color: #667eea;
        }

        .today-btn:hover {
          background: linear-gradient(135deg, #5a67d8 0%, #6b46c5 100%);
          border-color: #5a67d8;
          color: white;
        }

        .export-btn {
          background: linear-gradient(135deg, #48bb78 0%, #38a169 100%);
          color: white;
          border-color: #48bb78;
        }

        .export-btn:hover {
          background: linear-gradient(135deg, #38a169 0%, #2f855a 100%);
          border-color: #38a169;
          color: white;
        }

        .calendar-navigation {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px 24px 16px;
          max-width: 1400px;
          margin: 0 auto;
        }

        .nav-arrow {
          width: 44px;
          height: 44px;
          border: 1px solid #e2e8f0;
          background: #ffffff;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #718096;
          cursor: pointer;
          transition: all 0.2s ease;
          flex-shrink: 0;
        }

        .nav-arrow:hover:not(:disabled) {
          background: #f7fafc;
          border-color: #667eea;
          color: #667eea;
          transform: scale(1.05);
          box-shadow: 0 4px 12px rgba(102, 126, 234, 0.2);
        }

        .nav-arrow:disabled {
          opacity: 0.4;
          cursor: not-allowed;
          transform: none;
        }

        .dates-container {
          flex: 1;
          overflow-x: auto;
          scroll-behavior: smooth;
          padding: 4px 0;
          scrollbar-width: none;
          -ms-overflow-style: none;
        }

        .dates-container::-webkit-scrollbar {
          display: none;
        }

        .dates-track {
          display: flex;
          gap: 8px;
          min-width: max-content;
          padding: 0 8px;
        }

        .date-item {
          position: relative;
          min-width: 80px;
          height: 80px;
          border: 1px solid #e2e8f0;
          background: #ffffff;
          border-radius: 12px;
          cursor: pointer;
          transition: all 0.3s ease;
          padding: 0;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .date-item:hover:not(.active) {
          background: #f7fafc;
          border-color: #cbd5e0;
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.08);
        }

        .date-item.today {
          border-color: #fbb6ce;
          background: linear-gradient(135deg, #fbb6ce 0%, #f687b3 100%);
          color: white;
        }

        .date-item.active {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-color: #667eea;
          color: white;
          transform: translateY(-3px);
          box-shadow: 0 8px 24px rgba(102, 126, 234, 0.3);
        }

        .date-content {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 2px;
          position: relative;
        }

        .date-number {
          font-size: 20px;
          font-weight: 700;
          line-height: 1;
          color: inherit;
        }

        .date-weekday {
          font-size: 11px;
          font-weight: 500;
          color: inherit;
          opacity: 0.8;
        }

        .date-month {
          font-size: 10px;
          font-weight: 400;
          color: inherit;
          opacity: 0.7;
        }

        .active-indicator {
          position: absolute;
          bottom: -8px;
          left: 50%;
          transform: translateX(-50%);
        }

        .indicator-dot {
          width: 6px;
          height: 6px;
          background: currentColor;
          border-radius: 50%;
          animation: pulse 2s infinite;
        }

        @keyframes pulse {
          0%, 100% {
            opacity: 1;
            transform: scale(1);
          }
          50% {
            opacity: 0.7;
            transform: scale(1.2);
          }
        }

        .date-preview {
          position: absolute;
          bottom: -24px;
          left: 50%;
          transform: translateX(-50%);
          font-size: 9px;
          color: inherit;
          opacity: 0.6;
          white-space: nowrap;
          max-width: 70px;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        @media (max-width: 1024px) {
          .navbar-header {
            padding: 12px 16px 8px;
          }

          .calendar-navigation {
            padding: 8px 16px 12px;
            gap: 8px;
          }

          .brand-title {
            font-size: 18px;
          }

          .current-day {
            font-size: 20px;
          }

          .date-item {
            min-width: 70px;
            height: 70px;
          }

          .date-number {
            font-size: 18px;
          }
        }

        @media (max-width: 768px) {
          .navbar-header {
            flex-direction: column;
            gap: 12px;
            padding: 12px 16px;
          }

          .brand-section, .navbar-actions {
            width: 100%;
          }

          .brand-section {
            justify-content: flex-start;
          }

          .navbar-actions {
            justify-content: flex-end;
          }

          .current-date-info {
            order: -1;
            width: 100%;
            margin-bottom: 8px;
          }

          .action-btn span {
            display: none;
          }

          .date-item {
            min-width: 60px;
            height: 60px;
          }

          .date-number {
            font-size: 16px;
          }

          .nav-arrow {
            width: 36px;
            height: 36px;
          }
        }

        @media (max-width: 480px) {
          .brand-info {
            display: none;
          }

          .action-btn {
            padding: 6px 8px;
          }

          .date-item {
            min-width: 50px;
            height: 50px;
          }

          .date-number {
            font-size: 14px;
          }

          .date-weekday {
            font-size: 9px;
          }

          .date-month {
            display: none;
          }

          .dates-track {
            gap: 4px;
          }

          .calendar-navigation {
            gap: 6px;
          }
        }
      `}</style>
    </nav>
  );
}