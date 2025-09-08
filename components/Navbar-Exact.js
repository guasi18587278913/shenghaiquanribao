import { useState, useEffect } from 'react';

// 日历弹窗组件
function CalendarPopup({ availableDates, currentDate, onDateChange, onClose }) {
  const [currentMonth, setCurrentMonth] = useState(() => {
    const date = new Date(currentDate);
    return {
      year: date.getFullYear(),
      month: date.getMonth()
    };
  });

  const months = [
    '1月', '2月', '3月', '4月', '5月', '6月',
    '7月', '8月', '9月', '10月', '11月', '12月'
  ];

  const getDaysInMonth = (year, month) => {
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startDayOfWeek = firstDay.getDay(); // 0 = Sunday
    
    const days = [];
    
    // 添加上个月的日期（填充开头）
    for (let i = startDayOfWeek - 1; i >= 0; i--) {
      const prevDate = new Date(year, month, -i);
      const dateStr = prevDate.toISOString().split('T')[0];
      days.push({
        date: prevDate.getDate(),
        dateStr,
        isCurrentMonth: false,
        hasReport: availableDates.some(report => report.date === dateStr),
        isActive: dateStr === currentDate
      });
    }
    
    // 添加当前月的日期
    for (let day = 1; day <= daysInMonth; day++) {
      const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      days.push({
        date: day,
        dateStr,
        isCurrentMonth: true,
        hasReport: availableDates.some(report => report.date === dateStr),
        isActive: dateStr === currentDate
      });
    }
    
    // 添加下个月的日期（填充结尾）
    const remainingDays = 42 - days.length; // 6行 x 7天
    for (let day = 1; day <= remainingDays; day++) {
      // 安全地处理月份溢出
      let nextYear = year;
      let nextMonth = month + 1;
      if (nextMonth > 11) {
        nextMonth = 0;
        nextYear = year + 1;
      }
      const nextDate = new Date(nextYear, nextMonth, day);
      const dateStr = nextDate.toISOString().split('T')[0];
      days.push({
        date: day,
        dateStr,
        isCurrentMonth: false,
        hasReport: availableDates.some(report => report.date === dateStr),
        isActive: dateStr === currentDate
      });
    }
    
    return days;
  };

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

  const days = getDaysInMonth(currentMonth.year, currentMonth.month);
  const weekDays = ['日', '一', '二', '三', '四', '五', '六'];

  return (
    <div className="calendar-popup">
      <div className="calendar-header">
        <button 
          className="month-nav-btn"
          onClick={() => navigateMonth('prev')}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </button>
        <div className="month-year-display">
          {currentMonth.year}年{months[currentMonth.month]}
        </div>
        <button 
          className="month-nav-btn"
          onClick={() => navigateMonth('next')}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </button>
      </div>
      
      <div className="calendar-grid">
        {weekDays.map(day => (
          <div key={day} className="weekday-header">
            {day}
          </div>
        ))}
        
        {days.map((day, index) => {
          // 判断是否为周末
          const dayOfWeek = new Date(day.dateStr).getDay();
          const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
          
          return (
            <button
              key={index}
              className={`calendar-day ${
                !day.isCurrentMonth ? 'other-month' : ''
              } ${
                day.hasReport ? 'has-report' : 'no-report'
              } ${
                day.isActive ? 'active' : ''
              } ${
                isWeekend ? 'weekend' : ''
              }`}
              onClick={() => {
                if (day.hasReport && !isWeekend) {
                  onDateChange(day.dateStr);
                  onClose();
                }
              }}
              disabled={!day.hasReport || isWeekend}
              title={isWeekend ? '周末无日报' : ''}
            >
              {day.date}
            </button>
          );
        })}
      </div>
      
      <style jsx>{`
        .calendar-popup {
          position: absolute;
          top: calc(100% + 8px);
          left: 0;
          width: 320px;
          background: #ffffff;
          border: 1px solid #e5e7eb;
          border-radius: 12px;
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
          padding: 20px;
          z-index: 1000;
        }

        .calendar-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 16px;
        }

        .month-nav-btn {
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

        .month-nav-btn:hover {
          background: #f9fafb;
          border-color: #d1d5db;
          color: #374151;
        }

        .month-year-display {
          font-size: 16px;
          font-weight: 600;
          color: #1f2937;
        }

        .calendar-grid {
          display: grid;
          grid-template-columns: repeat(7, 1fr);
          gap: 1px;
          background: #f3f4f6;
          border-radius: 8px;
          overflow: hidden;
        }

        .weekday-header {
          height: 32px;
          background: #f9fafb;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 12px;
          color: #6b7280;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .calendar-day {
          height: 32px;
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
        }

        .calendar-day:hover:not(:disabled):not(.active) {
          background: #f0f9ff;
          color: #0369a1;
        }

        .calendar-day.other-month {
          color: #d1d5db;
          background: #fafafa;
        }

        .calendar-day.no-report {
          opacity: 0.4;
          cursor: not-allowed;
        }

        .calendar-day.has-report {
          color: #0369a1;
          font-weight: 600;
          background: #f0f9ff;
        }
        
        .calendar-day.weekend {
          background: #f3f4f6 !important;
          color: #9ca3af !important;
          cursor: not-allowed !important;
          opacity: 0.5;
        }
        
        .calendar-day.weekend.has-report {
          background: #fef3c7 !important;
          color: #92400e !important;
          opacity: 0.8;
        }

        .calendar-day.active {
          background: #3b82f6;
          color: white;
          font-weight: 700;
        }

        .calendar-day:disabled {
          cursor: default;
        }
      `}</style>
    </div>
  );
}

export default function NavbarExact({ availableDates = [], currentDate, onDateChange }) {
  const [currentWeekStart, setCurrentWeekStart] = useState(null);
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  
  // 排序日期
  const sortedDates = [...availableDates].sort((a, b) => new Date(a.date) - new Date(b.date));

  // 获取当前日期的周开始日期（从周日开始）
  useEffect(() => {
    if (currentDate) {
      const date = new Date(currentDate);
      
      // 验证日期是否有效
      if (isNaN(date.getTime())) {
        console.warn('Invalid currentDate:', currentDate);
        return;
      }
      
      const dayOfWeek = date.getDay(); // 0 = Sunday
      const sundayDate = new Date(date);
      sundayDate.setDate(date.getDate() - dayOfWeek); // 设置为周日
      setCurrentWeekStart(sundayDate);
    }
  }, [currentDate]);

  // 生成一周的日期（周日到周六）
  const getWeekDates = () => {
    if (!currentWeekStart) return [];
    
    // 验证currentWeekStart是否为有效日期
    if (isNaN(currentWeekStart.getTime())) {
      console.warn('Invalid currentWeekStart date:', currentWeekStart);
      return [];
    }
    
    const weekDates = [];
    const dayNames = ['日', '一', '二', '三', '四', '五', '六'];
    
    for (let i = 0; i < 7; i++) {
      const date = new Date(currentWeekStart);
      date.setDate(currentWeekStart.getDate() + i);
      
      // 验证日期是否有效
      if (isNaN(date.getTime())) {
        console.warn('Invalid date generated:', date);
        continue;
      }
      
      const dateStr = date.toISOString().split('T')[0];
      const hasReport = sortedDates.some(report => report.date === dateStr);
      
      weekDates.push({
        date: dateStr,
        dayName: dayNames[i],
        dayNumber: date.getDate(),
        hasReport,
        isActive: dateStr === currentDate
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

  // 获取当前月份和年份
  const getCurrentMonthYear = () => {
    if (!currentWeekStart) return 'Loading...';
    
    const months = [
      '1月', '2月', '3月', '4月', '5月', '6月',
      '7月', '8月', '9月', '10月', '11月', '12月'
    ];
    
    // 使用当前选中日期的月份，而不是周开始日期
    const currentDateObj = new Date(currentDate);
    
    // 验证日期是否有效
    if (isNaN(currentDateObj.getTime())) {
      console.warn('Invalid currentDate in getCurrentMonthYear:', currentDate);
      return 'Invalid Date';
    }
    
    return `${currentDateObj.getFullYear()}年${months[currentDateObj.getMonth()]}`;
  };

  // 点击外部关闭日历
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isCalendarOpen && !event.target.closest('.month-section')) {
        setIsCalendarOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isCalendarOpen]);

  const weekDates = getWeekDates();

  return (
    <nav className="exact-navbar">
      <div className="navbar-container">
        <div className="month-section">
          <button 
            className="month-button"
            onClick={() => setIsCalendarOpen(!isCalendarOpen)}
          >
            <span className="month-text">{getCurrentMonthYear()}</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" stroke="currentColor" strokeWidth="2"/>
              <line x1="16" y1="2" x2="16" y2="6" stroke="currentColor" strokeWidth="2"/>
              <line x1="8" y1="2" x2="8" y2="6" stroke="currentColor" strokeWidth="2"/>
              <line x1="3" y1="10" x2="21" y2="10" stroke="currentColor" strokeWidth="2"/>
            </svg>
          </button>
          
          {isCalendarOpen && (
            <CalendarPopup
              availableDates={sortedDates}
              currentDate={currentDate}
              onDateChange={onDateChange}
              onClose={() => setIsCalendarOpen(false)}
            />
          )}
        </div>

        <button 
          className="nav-arrow left"
          onClick={() => navigateWeek('prev')}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </button>

        <div className="week-container">
          {weekDates.map((dateItem) => {
            // 判断是否为周末
            const dayOfWeek = new Date(dateItem.date).getDay();
            const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
            
            return (
              <div key={dateItem.date} className="date-column">
                <div className={`day-name ${isWeekend ? 'weekend' : ''}`}>
                  {dateItem.dayName}
                </div>
                <button
                  className={`date-button ${dateItem.isActive ? 'active' : ''} ${
                    dateItem.hasReport ? 'has-report' : 'no-report'
                  } ${isWeekend ? 'weekend' : ''}`}
                  onClick={() => dateItem.hasReport && !isWeekend && onDateChange(dateItem.date)}
                  disabled={!dateItem.hasReport || isWeekend}
                  title={isWeekend ? '周末无日报' : ''}
                >
                  {dateItem.dayNumber}
                </button>
              </div>
            );
          })}
        </div>

        <button 
          className="nav-arrow right"
          onClick={() => navigateWeek('next')}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </button>
      </div>

      <style jsx>{`
        .exact-navbar {
          width: 100%;
          background: #ffffff;
          border-bottom: 1px solid #e0e7ff;
          padding: 16px 0;
        }

        .navbar-container {
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 24px;
          padding: 0 24px;
        }

        .month-section {
          position: relative;
          min-width: 180px;
        }

        .month-button {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 8px 12px;
          border: none;
          background: transparent;
          border-radius: 6px;
          cursor: pointer;
          transition: all 0.2s ease;
          width: 100%;
        }

        .month-button:hover {
          background: #f9fafb;
        }

        .month-text {
          font-size: 16px;
          font-weight: 600;
          color: #1f2937;
          white-space: nowrap;
        }

        .month-button svg {
          color: #6b7280;
          flex-shrink: 0;
        }

        .nav-arrow {
          width: 32px;
          height: 32px;
          border: 1px solid #d1d5db;
          background: #ffffff;
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #6b7280;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .nav-arrow:hover {
          background: #f9fafb;
          border-color: #9ca3af;
          color: #374151;
        }

        .week-container {
          display: flex;
          gap: 0;
          background: #f8fafc;
          border-radius: 8px;
          padding: 4px;
        }

        .date-column {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
        }

        .day-name {
          font-size: 12px;
          font-weight: 500;
          color: #6b7280;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          height: 16px;
          display: flex;
          align-items: center;
        }

        .date-button {
          width: 48px;
          height: 48px;
          border: none;
          background: transparent;
          border-radius: 6px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .date-button.no-report {
          color: #d1d5db;
          cursor: not-allowed;
        }

        .date-button.has-report {
          color: #1f2937;
        }

        .date-button.has-report:hover:not(.active) {
          background: #e2e8f0;
        }

        .date-button.active {
          background: #3b82f6;
          color: #ffffff;
          box-shadow: 0 1px 3px rgba(59, 130, 246, 0.3);
        }
        
        .date-button.weekend {
          background: #f3f4f6 !important;
          color: #9ca3af !important;
          cursor: not-allowed !important;
          opacity: 0.6;
        }
        
        .date-button.weekend:hover {
          background: #f3f4f6 !important;
        }
        
        .day-name.weekend {
          color: #9ca3af;
        }

        @media (max-width: 768px) {
          .navbar-container {
            gap: 16px;
            padding: 0 16px;
          }

          .month-section {
            min-width: 140px;
          }

          .month-text {
            font-size: 14px;
          }

          .date-button {
            width: 40px;
            height: 40px;
            font-size: 14px;
          }

          .day-name {
            font-size: 10px;
          }
        }

        @media (max-width: 640px) {
          .navbar-container {
            gap: 12px;
            padding: 0 12px;
          }

          .month-section {
            min-width: 120px;
          }

          .date-button {
            width: 36px;
            height: 36px;
            font-size: 13px;
          }

          .nav-arrow {
            width: 28px;
            height: 28px;
          }
        }
      `}</style>
    </nav>
  );
}