import { useState, useRef, useEffect } from 'react';

// 周视图日历导航栏 - 仿照图片设计
export default function NavbarWeekView({ availableDates = [], currentDate, onDateChange }) {
  const [currentWeekStart, setCurrentWeekStart] = useState(null);
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  
  // 排序日期
  const sortedDates = [...availableDates].sort((a, b) => new Date(a.date) - new Date(b.date));
  const currentIndex = sortedDates.findIndex(report => report.date === currentDate);

  // 获取当前日期的周开始日期
  useEffect(() => {
    if (currentDate) {
      const date = new Date(currentDate);
      const dayOfWeek = date.getDay(); // 0 = Sunday, 1 = Monday, etc.
      const mondayDate = new Date(date);
      mondayDate.setDate(date.getDate() - dayOfWeek + (dayOfWeek === 0 ? -6 : 1)); // 设置为周一
      setCurrentWeekStart(mondayDate);
    }
  }, [currentDate]);

  // 生成一周的日期
  const getWeekDates = () => {
    if (!currentWeekStart) return [];
    
    const weekDates = [];
    for (let i = 0; i < 7; i++) {
      const date = new Date(currentWeekStart);
      date.setDate(currentWeekStart.getDate() + i);
      
      const dateStr = date.toISOString().split('T')[0];
      const hasReport = sortedDates.some(report => report.date === dateStr);
      
      weekDates.push({
        date: dateStr,
        dayOfWeek: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i],
        dayOfWeekCN: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'][i],
        dayNumber: date.getDate(),
        hasReport,
        isActive: dateStr === currentDate,
        isToday: dateStr === new Date().toISOString().split('T')[0]
      });
    }
    
    return weekDates;
  };

  // 切换到上一周/下一周
  const navigateWeek = (direction) => {
    if (!currentWeekStart) return;
    
    const newWeekStart = new Date(currentWeekStart);
    newWeekStart.setDate(currentWeekStart.getDate() + (direction === 'prev' ? -7 : 7));
    setCurrentWeekStart(newWeekStart);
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

  // 获取当前月份和年份
  const getCurrentMonthYear = () => {
    if (!currentWeekStart) return 'Loading...';
    
    const months = [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'
    ];
    
    return `${months[currentWeekStart.getMonth()]} ${currentWeekStart.getFullYear()}`;
  };

  const weekDates = getWeekDates();

  return (
    <nav className="week-navbar">
      <div className="navbar-content">
        {/* 品牌区域 */}
        <div className="brand-section">
          <div className="brand-logo">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" stroke="currentColor" strokeWidth="2"/>
              <line x1="16" y1="2" x2="16" y2="6" stroke="currentColor" strokeWidth="2"/>
              <line x1="8" y1="2" x2="8" y2="6" stroke="currentColor" strokeWidth="2"/>
              <line x1="3" y1="10" x2="21" y2="10" stroke="currentColor" strokeWidth="2"/>
            </svg>
          </div>
          <div className="brand-info">
            <h1 className="brand-title">AI Daily Report</h1>
            <p className="brand-subtitle">深海圈 · 智能资讯聚合</p>
          </div>
        </div>

        {/* 日历导航区域 */}
        <div className="calendar-section">
          {/* 月份和年份显示 */}
          <div className="month-display">
            <span className="month-text">{getCurrentMonthYear()}</span>
            <button 
              className="calendar-dropdown-btn"
              onClick={() => setIsCalendarOpen(!isCalendarOpen)}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M6 9L12 15L18 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </button>
          </div>

          {/* 周导航 */}
          <div className="week-navigation">
            <button 
              className="week-nav-btn"
              onClick={() => navigateWeek('prev')}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </button>

            {/* 日期选择器 */}
            <div className="date-selector">
              {weekDates.map((dateItem) => (
                <button
                  key={dateItem.date}
                  className={`date-btn ${dateItem.isActive ? 'active' : ''} ${
                    dateItem.hasReport ? 'has-report' : 'no-report'
                  } ${dateItem.isToday ? 'today' : ''}`}
                  onClick={() => dateItem.hasReport && onDateChange(dateItem.date)}
                  disabled={!dateItem.hasReport}
                >
                  <div className="date-day-name">{dateItem.dayOfWeek}</div>
                  <div className="date-number">{dateItem.dayNumber}</div>
                </button>
              ))}
            </div>

            <button 
              className="week-nav-btn"
              onClick={() => navigateWeek('next')}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </button>
          </div>
        </div>

      </div>

      <style jsx>{`
        .week-navbar {
          position: sticky;
          top: 0;
          z-index: 1000;
          background: #ffffff;
          border-bottom: 1px solid #e5e7eb;
          box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
        }

        .navbar-content {
          max-width: 1400px;
          margin: 0 auto;
          padding: 16px 24px;
          display: flex;
          align-items: center;
          gap: 24px;
        }

        .brand-section {
          display: flex;
          align-items: center;
          gap: 12px;
          flex-shrink: 0;
        }

        .brand-logo {
          width: 40px;
          height: 40px;
          background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%);
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
        }

        .brand-info {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .brand-title {
          font-size: 18px;
          font-weight: 600;
          color: #111827;
          margin: 0;
          line-height: 1.2;
        }

        .brand-subtitle {
          font-size: 12px;
          color: #6b7280;
          margin: 0;
          line-height: 1.2;
        }

        .calendar-section {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
        }

        .month-display {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .month-text {
          font-size: 16px;
          font-weight: 600;
          color: #111827;
        }

        .calendar-dropdown-btn {
          width: 24px;
          height: 24px;
          border: none;
          background: transparent;
          border-radius: 4px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #6b7280;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .calendar-dropdown-btn:hover {
          background: #f3f4f6;
          color: #374151;
        }

        .week-navigation {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .week-nav-btn {
          width: 32px;
          height: 32px;
          border: 1px solid #e5e7eb;
          background: #ffffff;
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #6b7280;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .week-nav-btn:hover {
          background: #f9fafb;
          border-color: #d1d5db;
          color: #374151;
        }

        .date-selector {
          display: flex;
          gap: 2px;
          background: #f9fafb;
          border-radius: 8px;
          padding: 4px;
        }

        .date-btn {
          min-width: 64px;
          height: 64px;
          border: none;
          background: transparent;
          border-radius: 6px;
          cursor: pointer;
          transition: all 0.2s ease;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 2px;
          position: relative;
        }

        .date-btn.no-report {
          opacity: 0.4;
          cursor: not-allowed;
        }

        .date-btn.has-report:hover:not(.active) {
          background: #e5e7eb;
        }

        .date-btn.today {
          background: #dbeafe;
          color: #1d4ed8;
        }

        .date-btn.active {
          background: #3b82f6;
          color: white;
          box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
        }

        .date-day-name {
          font-size: 11px;
          font-weight: 500;
          color: inherit;
          opacity: 0.8;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .date-number {
          font-size: 18px;
          font-weight: 600;
          color: inherit;
          line-height: 1;
        }


        @media (max-width: 1024px) {
          .navbar-content {
            padding: 12px 16px;
            gap: 16px;
          }

          .brand-subtitle {
            display: none;
          }

          .date-btn {
            min-width: 56px;
            height: 56px;
          }

          .date-number {
            font-size: 16px;
          }
        }

        @media (max-width: 768px) {
          .navbar-content {
            flex-direction: column;
            gap: 12px;
            padding: 12px 16px;
          }

          .brand-section {
            width: 100%;
            justify-content: flex-start;
          }

          .calendar-section {
            width: 100%;
          }

          .date-btn {
            min-width: 48px;
            height: 48px;
          }

          .date-number {
            font-size: 14px;
          }

          .date-day-name {
            font-size: 10px;
          }
        }

        @media (max-width: 480px) {
          .brand-info {
            display: none;
          }

          .date-selector {
            gap: 1px;
            padding: 2px;
          }

          .date-btn {
            min-width: 40px;
            height: 40px;
          }

          .date-number {
            font-size: 12px;
          }

          .date-day-name {
            font-size: 9px;
          }

          .week-nav-btn {
            width: 28px;
            height: 28px;
          }
        }
      `}</style>
    </nav>
  );
}