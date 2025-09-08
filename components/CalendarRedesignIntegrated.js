import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Calendar, List } from 'lucide-react';

// 精简版日历组件 - 专为Navbar集成优化
const CalendarRedesignIntegrated = ({ currentDate, availableDates, onDateChange }) => {
  const [viewMode, setViewMode] = useState('month'); // month or list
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

  // 当currentDate改变时，更新日历月份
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

  // 获取内容密度等级
  const getContentDensity = (date) => {
    const report = availableDates.find(r => r.date === date);
    if (!report) return 0;
    
    // 简单判断：有内容返回1，无内容返回0
    return report.date ? 1 : 0;
  };

  // 获取内容类别
  const getContentCategory = (date) => {
    const report = availableDates.find(r => r.date === date);
    if (!report) return 'empty';
    
    // 根据报告类型返回不同类别
    if (report.isDateRange) return 'range';
    return 'normal';
  };

  // 生成月视图数据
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
      const fullDate = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      
      // 查找匹配的报告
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
      const isToday = fullDate === new Date().toISOString().split('T')[0];
      
      days.push({
        date: day,
        dateStr: fullDate,
        isCurrentMonth: true,
        hasReport,
        isToday,
        isDateRange: reportData?.isDateRange || false,
        displayName: reportData?.displayName || null,
        reportDate: reportData?.date || fullDate,
        category: hasReport ? (reportData.isDateRange ? 'range' : 'normal') : 'empty'
      });
    }
    
    // 添加下一个月的日期填充
    const remainingDays = 42 - days.length;
    for (let day = 1; day <= remainingDays; day++) {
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

  // 渲染月视图
  const renderMonthView = () => {
    const days = getDaysInMonth(currentMonth.year, currentMonth.month);
    const weekdays = ['日', '一', '二', '三', '四', '五', '六'];
    
    return (
      <div className="calendar-month-view">
        <div className="weekday-headers">
          {weekdays.map(day => (
            <div key={day} className="weekday-header">
              {day}
            </div>
          ))}
        </div>
        
        <div className="date-grid">
          {days.map((day, index) => (
            <button
              key={index}
              className={`
                date-cell 
                ${day.isCurrentMonth ? '' : 'other-month'}
                ${day.isToday ? 'today' : ''}
                ${day.hasReport ? 'has-report' : ''}
                ${day.isDateRange ? 'is-range' : ''}
                ${day.reportDate === currentDate ? 'current' : ''}
                category-${day.category}
              `}
              onClick={() => day.hasReport && onDateChange(day.reportDate)}
              disabled={!day.hasReport}
              title={day.isDateRange ? day.displayName : null}
            >
              {day.isDateRange ? (
                <span className="range-text">{day.displayName}</span>
              ) : (
                <span className="date-number">{day.date}</span>
              )}
              {day.hasReport && !day.isDateRange && (
                <div className="content-indicator" />
              )}
            </button>
          ))}
        </div>
      </div>
    );
  };

  // 渲染列表视图
  const renderListView = () => {
    // 获取最近的报告，按日期倒序
    const sortedDates = [...availableDates]
      .sort((a, b) => {
        const dateA = a.isDateRange ? new Date(a.includeDates[0]) : new Date(a.date);
        const dateB = b.isDateRange ? new Date(b.includeDates[0]) : new Date(b.date);
        return dateB - dateA;
      })
      .slice(0, 15); // 显示最近15条
    
    return (
      <div className="calendar-list-view">
        {sortedDates.map(report => {
          const displayDate = report.isDateRange ? report.includeDates[0] : report.date;
          const date = new Date(displayDate);
          const dayOfWeek = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'][date.getDay()];
          const isCurrentReport = report.date === currentDate;
          
          return (
            <div 
              key={report.date}
              className={`list-item ${isCurrentReport ? 'current' : ''}`}
              onClick={() => onDateChange(report.date)}
            >
              <div className="list-item-date">
                <div className="date-day">{date.getDate()}</div>
                <div className="date-info">
                  <span className="date-month">{date.getMonth() + 1}月</span>
                  <span className="date-weekday">{dayOfWeek}</span>
                </div>
              </div>
              <div className="list-item-content">
                {report.isDateRange ? (
                  <div className="range-badge">{report.displayName}</div>
                ) : (
                  <div className="normal-badge">AI日报</div>
                )}
              </div>
              <ChevronRight className="list-item-arrow" size={16} />
            </div>
          );
        })}
      </div>
    );
  };

  const handlePrevMonth = () => {
    setCurrentMonth(prev => ({
      year: prev.month === 0 ? prev.year - 1 : prev.year,
      month: prev.month === 0 ? 11 : prev.month - 1
    }));
  };

  const handleNextMonth = () => {
    setCurrentMonth(prev => ({
      year: prev.month === 11 ? prev.year + 1 : prev.year,
      month: prev.month === 11 ? 0 : prev.month + 1
    }));
  };

  return (
    <div className="calendar-redesign-integrated">
      {/* 头部控制栏 */}
      <div className="calendar-header">
        <div className="calendar-navigation">
          <button 
            className="nav-button"
            onClick={handlePrevMonth}
            aria-label="上个月"
          >
            <ChevronLeft size={18} />
          </button>
          
          <h3 className="calendar-title">
            {currentMonth.year}年 {currentMonth.month + 1}月
          </h3>
          
          <button 
            className="nav-button"
            onClick={handleNextMonth}
            aria-label="下个月"
          >
            <ChevronRight size={18} />
          </button>
        </div>
        
        <div className="view-toggle">
          <button 
            className={`view-button ${viewMode === 'month' ? 'active' : ''}`}
            onClick={() => setViewMode('month')}
            title="月视图"
            aria-label="月视图"
          >
            <Calendar size={16} />
          </button>
          <button 
            className={`view-button ${viewMode === 'list' ? 'active' : ''}`}
            onClick={() => setViewMode('list')}
            title="列表视图"
            aria-label="列表视图"
          >
            <List size={16} />
          </button>
        </div>
      </div>
      
      {/* 主体内容区 */}
      <div className="calendar-body">
        {viewMode === 'month' && renderMonthView()}
        {viewMode === 'list' && renderListView()}
      </div>
      
      {/* 底部统计 */}
      <div className="calendar-footer">
        <span className="calendar-stats">
          共 {availableDates.length} 篇日报
        </span>
      </div>
      
      <style jsx>{`
        .calendar-redesign-integrated {
          width: 100%;
          background: white;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.12);
          border: 1px solid #e5e7eb;
        }
        
        /* 头部样式 */
        .calendar-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 14px 16px;
          border-bottom: 1px solid #f0f0f0;
          background: #fafafa;
        }
        
        .calendar-navigation {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        
        .nav-button {
          width: 30px;
          height: 30px;
          border: 1px solid #e5e7eb;
          background: white;
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.15s;
          color: #6b7280;
        }
        
        .nav-button:hover {
          background: #f9fafb;
          border-color: #d1d5db;
          color: #374151;
        }
        
        .calendar-title {
          font-size: 15px;
          font-weight: 600;
          color: #374151;
          margin: 0;
          min-width: 100px;
          text-align: center;
          letter-spacing: 0.3px;
        }
        
        .view-toggle {
          display: flex;
          gap: 1px;
          padding: 2px;
          background: #f0f1f3;
          border-radius: 6px;
        }
        
        .view-button {
          width: 30px;
          height: 26px;
          border: none;
          background: transparent;
          border-radius: 4px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.15s;
          color: #9ca3af;
        }
        
        .view-button:hover {
          background: rgba(255, 255, 255, 0.5);
          color: #374151;
        }
        
        .view-button.active {
          background: white;
          color: #2563eb;
          box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.05);
        }
        
        /* 月视图样式 */
        .calendar-month-view {
          padding: 12px 14px;
        }
        
        .weekday-headers {
          display: grid;
          grid-template-columns: repeat(7, 1fr);
          gap: 2px;
          margin-bottom: 8px;
        }
        
        .weekday-header {
          text-align: center;
          font-size: 11px;
          font-weight: 500;
          color: #9ca3af;
          padding: 6px 0;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        
        .date-grid {
          display: grid;
          grid-template-columns: repeat(7, 1fr);
          gap: 2px;
        }
        
        .date-cell {
          aspect-ratio: 1;
          border: 1px solid transparent;
          background: #fcfcfc;
          border-radius: 6px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          font-size: 13px;
          color: #4b5563;
          cursor: pointer;
          transition: all 0.15s;
          position: relative;
          padding: 2px;
          min-height: 36px;
        }
        
        .date-cell:hover:not(:disabled) {
          transform: translateY(-1px);
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08);
          background: white;
        }
        
        .date-cell:disabled {
          cursor: default;
          opacity: 0.5;
        }
        
        .date-cell.other-month {
          color: #d1d5db;
          background: transparent;
          opacity: 0.4;
        }
        
        .date-cell.today {
          box-shadow: 0 0 0 2px #6366f1;
          font-weight: 600;
          background: white;
        }
        
        .date-cell.today::after {
          content: '';
          position: absolute;
          top: 2px;
          right: 2px;
          width: 5px;
          height: 5px;
          background: #ef4444;
          border-radius: 50%;
        }
        
        .date-cell.has-report {
          background: white;
          border: 1px solid #ddd6fe;
          font-weight: 500;
          color: #6366f1;
        }
        
        .date-cell.has-report.current {
          background: linear-gradient(135deg, #6366f1 0%, #4f46e5 100%);
          color: white;
          border-color: #6366f1;
          font-weight: 600;
        }
        
        .date-cell.is-range {
          background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%);
          border: 1px solid #fbbf24;
          color: #92400e;
        }
        
        .date-cell.is-range.current {
          background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
          color: white;
          border-color: #f59e0b;
        }
        
        .range-text {
          font-size: 9px;
          font-weight: 600;
          text-align: center;
          line-height: 1.1;
          letter-spacing: -0.2px;
        }
        
        .date-number {
          font-size: 13px;
          font-weight: 400;
        }
        
        .content-indicator {
          position: absolute;
          bottom: 3px;
          width: 3px;
          height: 3px;
          background: #6366f1;
          border-radius: 50%;
        }
        
        .date-cell.current .content-indicator {
          background: white;
        }
        
        /* 列表视图样式 */
        .calendar-list-view {
          padding: 8px;
          max-height: 380px;
          overflow-y: auto;
        }
        
        .list-item {
          display: flex;
          align-items: center;
          padding: 10px 12px;
          background: #fcfcfc;
          border-radius: 6px;
          margin-bottom: 4px;
          cursor: pointer;
          transition: all 0.15s;
          border: 1px solid transparent;
        }
        
        .list-item:hover {
          background: white;
          border-color: #e5e7eb;
          transform: translateX(1px);
        }
        
        .list-item.current {
          background: linear-gradient(135deg, #ede9fe 0%, #ddd6fe 100%);
          border-color: #a78bfa;
        }
        
        .list-item-date {
          display: flex;
          align-items: center;
          margin-right: 12px;
          min-width: 60px;
        }
        
        .date-day {
          font-size: 18px;
          font-weight: 600;
          color: #6366f1;
          margin-right: 8px;
        }
        
        .date-info {
          display: flex;
          flex-direction: column;
          font-size: 11px;
        }
        
        .date-month {
          color: #6b7280;
        }
        
        .date-weekday {
          color: #9ca3af;
        }
        
        .list-item-content {
          flex: 1;
        }
        
        .range-badge,
        .normal-badge {
          display: inline-block;
          padding: 2px 6px;
          border-radius: 4px;
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.2px;
        }
        
        .range-badge {
          background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%);
          color: #92400e;
        }
        
        .normal-badge {
          background: #f3f4f6;
          color: #4b5563;
        }
        
        .list-item-arrow {
          color: #9ca3af;
          margin-left: 8px;
        }
        
        /* 底部样式 */
        .calendar-footer {
          padding: 10px 16px;
          border-top: 1px solid #f0f0f0;
          background: #fafafa;
          text-align: center;
        }
        
        .calendar-stats {
          font-size: 11px;
          color: #9ca3af;
          letter-spacing: 0.3px;
        }
        
        /* 滚动条样式 */
        .calendar-list-view::-webkit-scrollbar {
          width: 6px;
        }
        
        .calendar-list-view::-webkit-scrollbar-track {
          background: #f3f4f6;
          border-radius: 3px;
        }
        
        .calendar-list-view::-webkit-scrollbar-thumb {
          background: #d1d5db;
          border-radius: 3px;
        }
        
        .calendar-list-view::-webkit-scrollbar-thumb:hover {
          background: #9ca3af;
        }
        
        /* 响应式设计 */
        @media (max-width: 400px) {
          .calendar-header {
            flex-direction: column;
            gap: 12px;
          }
          
          .date-cell {
            font-size: 12px;
            min-height: 36px;
          }
          
          .range-text {
            font-size: 9px;
          }
        }
      `}</style>
    </div>
  );
};

export default CalendarRedesignIntegrated;