import { useState, useRef, useEffect } from 'react';
import CalendarRedesignIntegrated from './CalendarRedesignIntegrated';

// 月历视图组件（保留原始版本）
function CalendarViewOriginal({ availableDates, currentDate, onDateChange }) {
  const [currentMonth, setCurrentMonth] = useState(() => {
    // 处理日期范围的情况
    if (currentDate) {
      const currentReport = availableDates.find(report => report.date === currentDate);
      if (currentReport && currentReport.isDateRange && currentReport.includeDates) {
        // 使用日期范围的第一个日期
        const firstDate = new Date(currentReport.includeDates[0]);
        return {
          year: firstDate.getFullYear(),
          month: firstDate.getMonth()
        };
      } else {
        // 尝试解析当前日期
        const current = new Date(currentDate);
        if (!isNaN(current.getTime())) {
          return {
            year: current.getFullYear(),
            month: current.getMonth()
          };
        }
      }
    }
    
    // 默认使用当前日期
    const now = new Date();
    return {
      year: now.getFullYear(),
      month: now.getMonth()
    };
  });

  // 当currentDate改变时，更新日历月份
  useEffect(() => {
    if (currentDate) {
      const currentReport = availableDates.find(report => report.date === currentDate);
      let targetDate;
      
      if (currentReport && currentReport.isDateRange && currentReport.includeDates) {
        // 使用日期范围的第一个日期
        targetDate = new Date(currentReport.includeDates[0]);
      } else {
        // 尝试解析当前日期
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

  // 获取月份的所有日期
  const getDaysInMonth = (year, month) => {
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startDayOfWeek = firstDay.getDay();
    
    const days = [];
    
    // 添加前一个月的日期填充
    for (let i = startDayOfWeek - 1; i >= 0; i--) {
      const prevDate = new Date(year, month, -i);
      const dateStr = `${prevDate.getFullYear()}-${String(prevDate.getMonth() + 1).padStart(2, '0')}-${String(prevDate.getDate()).padStart(2, '0')}`;
      days.push({
        date: prevDate.getDate(),
        dateStr,
        isCurrentMonth: false,
        hasReport: false
      });
    }
    
    // 添加当前月的日期
    for (let day = 1; day <= daysInMonth; day++) {
      // 避免时区问题，直接构造日期字符串
      const fullDate = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      
      // 查找匹配的报告：可能是单独日期，也可能包含在日期范围中
      const reportData = availableDates.find(report => {
        if (report.date === fullDate) {
          return true;
        }
        // 检查是否在日期范围内
        if (report.isDateRange && report.includeDates) {
          return report.includeDates.includes(fullDate);
        }
        return false;
      });
      
      const hasReport = !!reportData;
      
      days.push({
        date: day,
        dateStr: fullDate,
        isCurrentMonth: true,
        hasReport,
        isDateRange: reportData?.isDateRange || false,
        displayName: reportData?.displayName || null,
        reportDate: reportData?.date || fullDate // 用于跳转的实际报告ID
      });
    }
    
    // 添加下一个月的日期填充
    const remainingDays = 42 - days.length; // 6行 x 7天
    for (let day = 1; day <= remainingDays; day++) {
      // 安全地创建下个月的日期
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
          padding: 16px;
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
          border: none;
          background: #f3f4f6;
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 18px;
          color: #374151;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        
        .month-nav-btn:hover {
          background: #e5e7eb;
        }
        
        .month-title {
          font-size: 16px;
          font-weight: 600;
          color: #111827;
        }
        
        .calendar-grid {
          display: grid;
          grid-template-columns: repeat(7, 1fr);
          gap: 2px;
        }
        
        .weekday-header {
          padding: 8px 4px;
          text-align: center;
          font-size: 12px;
          font-weight: 600;
          color: #6b7280;
          background: #f9fafb;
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
          border-radius: 4px;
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
          background: #3b82f6;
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
          background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%);
          color: #0ea5e9;
          font-weight: 600;
          border: 1px solid #0ea5e9;
          font-size: 10px;
          text-align: center;
          padding: 2px;
          min-height: 32px;
        }
        
        .calendar-day.date-range:hover {
          background: linear-gradient(135deg, #e0f2fe 0%, #bae6fd 100%);
          border-color: #0284c7;
        }
        
        .calendar-day.date-range.current {
          background: linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%);
          color: white;
          border-color: #0284c7;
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

export default function Navbar({ availableDates = [], currentDate, onDateChange }) {
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);
  const [isJumpToOpen, setIsJumpToOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const scrollContainerRef = useRef(null);
  
  // 对日期进行排序，确保最新日期在最后
  const sortedDates = [...availableDates].sort((a, b) => new Date(a.date) - new Date(b.date));

  const formatDate = (dateStr) => {
    // 检查是否是日期范围
    const report = sortedDates.find(r => r.date === dateStr);
    if (report && report.isDateRange) {
      return report.displayName;
    }
    
    // 处理特殊格式的日期（如 2025-07-18to20）
    if (dateStr.includes('to')) {
      const parts = dateStr.split('to');
      if (parts.length === 2) {
        const startDate = new Date(parts[0]);
        const endPart = parts[1];
        
        // 如果结束部分只是天数，需要构建完整日期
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
    
    // 标准日期格式处理
    const date = new Date(dateStr);
    if (isNaN(date.getTime())) {
      // 如果日期解析失败，返回原始字符串
      return dateStr;
    }
    return `${date.getMonth() + 1}月${date.getDate()}日`;
  };

  const formatFullDate = (dateStr) => {
    // 检查是否是日期范围
    const report = sortedDates.find(r => r.date === dateStr);
    if (report && report.isDateRange) {
      return `${report.displayName} · ${report.dayOfWeek}`;
    }
    
    // 处理特殊格式的日期（如 2025-07-18to20）
    if (dateStr.includes('to')) {
      const parts = dateStr.split('to');
      if (parts.length === 2) {
        const startDate = new Date(parts[0]);
        const days = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
        const startDayOfWeek = days[startDate.getDay()];
        
        const endPart = parts[1];
        let endDayOfWeek = '';
        
        if (endPart.length <= 2) {
          const year = startDate.getFullYear();
          const month = startDate.getMonth();
          const endDay = parseInt(endPart);
          const endDate = new Date(year, month, endDay);
          endDayOfWeek = days[endDate.getDay()];
        } else {
          const endDate = new Date(endPart);
          endDayOfWeek = days[endDate.getDay()];
        }
        
        return `${dateStr} · ${startDayOfWeek}-${endDayOfWeek}`;
      }
    }
    
    // 标准日期格式处理
    const date = new Date(dateStr);
    if (isNaN(date.getTime())) {
      // 如果日期解析失败，返回原始字符串
      return dateStr;
    }
    const days = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
    const dayOfWeek = days[date.getDay()];
    return `${dateStr} · ${dayOfWeek}`;
  };

  const currentReport = sortedDates.find(report => report.date === currentDate);

  // 获取月份分组
  const getMonthGroups = () => {
    const groups = {};
    sortedDates.forEach(report => {
      let monthKey, monthName;
      
      if (report.isDateRange) {
        // 对于日期范围，使用第一个日期的月份
        const firstDate = report.includeDates ? report.includeDates[0] : report.date.split('to')[0];
        const date = new Date(firstDate);
        monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
        monthName = `${date.getFullYear()}年${date.getMonth() + 1}月`;
      } else {
        // 处理特殊格式的日期（如 2025-07-18to20）
        let dateToUse = report.date;
        if (report.date.includes('to')) {
          // 使用日期范围的开始部分
          dateToUse = report.date.split('to')[0];
        }
        
        const date = new Date(dateToUse);
        if (isNaN(date.getTime())) {
          // 如果日期解析失败，跳过这个报表
          return;
        }
        monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
        monthName = `${date.getFullYear()}年${date.getMonth() + 1}月`;
      }
      
      if (!groups[monthKey]) {
        groups[monthKey] = {
          name: monthName,
          dates: []
        };
      }
      groups[monthKey].dates.push(report);
    });
    
    return Object.entries(groups).sort((a, b) => b[0].localeCompare(a[0]));
  };

  // 获取当前日期的月份
  const getCurrentMonth = () => {
    if (!currentDate) return null;
    
    // 检查是否是日期范围
    const report = sortedDates.find(r => r.date === currentDate);
    if (report && report.isDateRange && report.includeDates) {
      // 使用第一个包含的日期
      const firstDate = new Date(report.includeDates[0]);
      return `${firstDate.getFullYear()}年${firstDate.getMonth() + 1}月`;
    }
    
    // 尝试解析为标准日期
    try {
      let dateToUse = currentDate;
      
      // 处理特殊格式的日期（如 2025-07-18to20）
      if (currentDate.includes('to')) {
        dateToUse = currentDate.split('to')[0];
      }
      
      const date = new Date(dateToUse);
      if (isNaN(date.getTime())) {
        return null;
      }
      return `${date.getFullYear()}年${date.getMonth() + 1}月`;
    } catch (e) {
      return null;
    }
  };

  // 获取可见的日期范围（当前选中日期前后各显示几个）
  const getVisibleDates = () => {
    const currentIndex = sortedDates.findIndex(report => report.date === currentDate);
    if (currentIndex === -1) return sortedDates.slice(0, 5);
    
    const start = Math.max(0, currentIndex - 2);
    const end = Math.min(sortedDates.length, currentIndex + 3);
    return sortedDates.slice(start, end);
  };

  // 导航到上一个/下一个日期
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

  // 快速跳转功能
  const handleQuickJump = (type) => {
    switch (type) {
      case 'latest':
        onDateChange(sortedDates[sortedDates.length - 1].date);
        break;
      case 'earliest':
        onDateChange(sortedDates[0].date);
        break;
      case 'today':
        const today = new Date().toISOString().split('T')[0];
        const todayReport = sortedDates.find(report => report.date === today);
        if (todayReport) {
          onDateChange(today);
        } else {
          // 如果没有今天的日报，跳转到最新的
          onDateChange(sortedDates[sortedDates.length - 1].date);
        }
        break;
    }
    setIsJumpToOpen(false);
  };

  // 搜索过滤
  const filteredDates = sortedDates.filter(report => 
    report.date.includes(searchQuery) || 
    (report.title && report.title.toLowerCase().includes(searchQuery.toLowerCase())) ||
    (report.summary && report.summary.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  // 键盘导航
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isDatePickerOpen && !isJumpToOpen) {
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          navigateDate('prev');
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          navigateDate('next');
        }
      }
      
      // ESC键关闭下拉菜单
      if (e.key === 'Escape') {
        setIsDatePickerOpen(false);
        setIsJumpToOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentDate, isDatePickerOpen, isJumpToOpen]);

  // 点击外部关闭下拉菜单
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (isDatePickerOpen && !e.target.closest('.month-selector')) {
        setIsDatePickerOpen(false);
        setSearchQuery('');
      }
      if (isJumpToOpen && !e.target.closest('.quick-jump')) {
        setIsJumpToOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isDatePickerOpen, isJumpToOpen]);

  const monthGroups = getMonthGroups();
  const visibleDates = getVisibleDates();
  const currentIndex = sortedDates.findIndex(report => report.date === currentDate);

  return (
    <nav className="navbar">
      <div className="navbar-content">
        <div className="logo">
          <span className="logo-text">AI日报·深海圈</span>
        </div>
        
        <div className="date-navigation">

          {/* 主要日期导航 */}
          <div className="date-navigator">
            <button 
              className="nav-arrow"
              onClick={() => navigateDate('prev')}
              disabled={currentIndex === 0}
              title="上一篇 (←)"
            >
              ‹
            </button>
            
            <div className="date-slider" ref={scrollContainerRef}>
              {visibleDates.map((report) => (
                <button
                  key={report.date}
                  className={`date-pill ${currentDate === report.date ? 'active' : ''}`}
                  onClick={() => onDateChange(report.date)}
                  title={formatFullDate(report.date)}
                >
                  {formatDate(report.date)}
                </button>
              ))}
            </div>
            
            <button 
              className="nav-arrow"
              onClick={() => navigateDate('next')}
              disabled={currentIndex === sortedDates.length - 1}
              title="下一篇 (→)"
            >
              ›
            </button>
          </div>

          {/* 月历视图 */}
          <div className="quick-jump">
            <button 
              className="jump-btn"
              onClick={() => setIsJumpToOpen(!isJumpToOpen)}
              title="月历视图"
            >
              📅
            </button>
            
            {isJumpToOpen && (
              <div className="calendar-dropdown">
                <CalendarRedesignIntegrated 
                  availableDates={sortedDates}
                  currentDate={currentDate}
                  onDateChange={(date) => {
                    onDateChange(date);
                    setIsJumpToOpen(false);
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
          background: #ffffff;
          border-bottom: 1px solid #e5e7eb;
          z-index: 100;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        }

        .navbar-content {
          max-width: 1280px;
          margin: 0 auto;
          padding: 16px 32px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .logo {
          display: flex;
          align-items: center;
        }

        .logo-text {
          font-size: 22px;
          font-weight: 700;
          color: #111827;
          letter-spacing: 0.5px;
        }

        /* 新的日期导航容器 */
        .date-navigation {
          display: flex;
          align-items: center;
          gap: 16px;
        }


        /* 主要日期导航 */
        .date-navigator {
          display: flex;
          align-items: center;
          gap: 8px;
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 10px;
          padding: 6px;
        }

        .nav-arrow {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 32px;
          height: 32px;
          border: none;
          background: transparent;
          border-radius: 6px;
          font-size: 18px;
          color: #64748b;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .nav-arrow:hover:not(:disabled) {
          background: #e2e8f0;
          color: #475569;
        }

        .nav-arrow:disabled {
          opacity: 0.4;
          cursor: not-allowed;
        }

        .date-slider {
          display: flex;
          gap: 4px;
          padding: 0 4px;
        }

        .date-pill {
          padding: 8px 16px;
          border-radius: 6px;
          font-size: 13px;
          font-weight: 500;
          color: #64748b;
          background: transparent;
          border: none;
          cursor: pointer;
          transition: all 0.2s ease;
          white-space: nowrap;
          min-width: 44px;
        }

        .date-pill:hover:not(.active) {
          background: #e2e8f0;
          color: #475569;
        }

        .date-pill.active {
          background: #3b82f6;
          color: white;
          font-weight: 600;
          box-shadow: 0 1px 3px rgba(59, 130, 246, 0.3);
        }

        /* 快速跳转 */
        .quick-jump {
          position: relative;
        }

        .jump-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          border: 1px solid #d1d5db;
          background: white;
          border-radius: 8px;
          font-size: 16px;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .jump-btn:hover {
          background: #f3f4f6;
          border-color: #9ca3af;
        }

        .calendar-dropdown {
          position: absolute;
          top: 100%;
          right: 0;
          margin-top: 8px;
          width: 360px;
          max-width: calc(100vw - 32px);
          background: transparent;
          z-index: 1000;
        }
        
        @media (max-width: 400px) {
          .calendar-dropdown {
            width: calc(100vw - 32px);
            right: -16px;
          }
        }

        /* 响应式设计 */
        @media (max-width: 768px) {
          .navbar-content {
            flex-direction: column;
            gap: 16px;
            padding: 16px;
          }

          .date-navigation {
            width: 100%;
            flex-direction: column;
            gap: 12px;
          }

          .month-dropdown {
            min-width: 280px;
          }

          .date-navigator {
            width: 100%;
            justify-content: center;
          }

          .date-pill {
            padding: 6px 12px;
            font-size: 12px;
            min-width: 40px;
          }
        }

        @media (max-width: 480px) {
          .logo-text {
            font-size: 20px;
          }

          .month-dropdown {
            min-width: 240px;
          }

          .date-slider {
            gap: 2px;
          }

          .date-pill {
            padding: 6px 10px;
            font-size: 12px;
            min-width: 36px;
          }
        }
      `}</style>
    </nav>
  );
}