import React, { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Calendar, List, Grid3x3, BarChart3 } from 'lucide-react';

// 现代化日历组件 - 设计方案示例
const CalendarRedesign = ({ currentDate, availableDates, onDateSelect }) => {
  const [viewMode, setViewMode] = useState('month'); // month, week, list, heat
  const [currentMonth, setCurrentMonth] = useState({
    year: new Date().getFullYear(),
    month: new Date().getMonth()
  });
  const [hoveredDate, setHoveredDate] = useState(null);
  const [selectedDate, setSelectedDate] = useState(currentDate);

  // 获取内容密度等级
  const getContentDensity = (date) => {
    const report = availableDates.find(r => r.date === date);
    if (!report) return 0;
    
    // 根据内容数量计算密度（0-4级）
    const contentCount = 
      (report.dailyHighlights?.length || 0) +
      (report.hotTopics?.length || 0) +
      (report.toolNews?.length || 0);
    
    if (contentCount === 0) return 0;
    if (contentCount <= 3) return 1;
    if (contentCount <= 6) return 2;
    if (contentCount <= 9) return 3;
    return 4;
  };

  // 获取内容类别（用于颜色编码）
  const getContentCategory = (date) => {
    const report = availableDates.find(r => r.date === date);
    if (!report) return 'empty';
    
    // 根据内容特征返回类别
    if (report.riskWarning?.length > 0) return 'alert';
    if (report.toolNews?.length > 3) return 'tools';
    if (report.practice?.length > 2) return 'practice';
    if (report.industry?.length > 0) return 'industry';
    return 'normal';
  };

  // 生成月视图数据
  const generateMonthView = () => {
    const { year, month } = currentMonth;
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - firstDay.getDay());
    
    const days = [];
    const current = new Date(startDate);
    
    for (let i = 0; i < 42; i++) {
      const dateStr = current.toISOString().split('T')[0];
      const isCurrentMonth = current.getMonth() === month;
      const isToday = dateStr === new Date().toISOString().split('T')[0];
      const isWeekend = current.getDay() === 0 || current.getDay() === 6;
      
      days.push({
        date: current.getDate(),
        dateStr,
        isCurrentMonth,
        isToday,
        isWeekend,
        density: getContentDensity(dateStr),
        category: getContentCategory(dateStr),
        hasReport: availableDates.some(r => r.date === dateStr)
      });
      
      current.setDate(current.getDate() + 1);
    }
    
    return days;
  };

  // 渲染月视图
  const renderMonthView = () => {
    const days = generateMonthView();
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
                ${day.isWeekend ? 'weekend' : ''}
                ${day.hasReport ? 'has-report' : ''}
                density-${day.density}
                category-${day.category}
              `}
              onClick={() => day.hasReport && onDateSelect(day.dateStr)}
              onMouseEnter={() => setHoveredDate(day.dateStr)}
              onMouseLeave={() => setHoveredDate(null)}
              disabled={!day.hasReport}
            >
              <span className="date-number">{day.date}</span>
              {day.density > 0 && (
                <div className="density-indicator">
                  {Array.from({ length: day.density }, (_, i) => (
                    <span key={i} className="density-dot" />
                  ))}
                </div>
              )}
            </button>
          ))}
        </div>
      </div>
    );
  };

  // 渲染周视图
  const renderWeekView = () => {
    // 获取当前周的日期
    const today = new Date(selectedDate || new Date());
    const startOfWeek = new Date(today);
    startOfWeek.setDate(today.getDate() - today.getDay());
    
    const weekDays = [];
    for (let i = 0; i < 7; i++) {
      const date = new Date(startOfWeek);
      date.setDate(startOfWeek.getDate() + i);
      const dateStr = date.toISOString().split('T')[0];
      const report = availableDates.find(r => r.date === dateStr);
      
      weekDays.push({
        date,
        dateStr,
        dayName: ['周日', '周一', '周二', '周三', '周四', '周五', '周六'][i],
        hasReport: !!report,
        highlights: report?.dailyHighlights?.slice(0, 2) || []
      });
    }
    
    return (
      <div className="calendar-week-view">
        {weekDays.map(day => (
          <div 
            key={day.dateStr}
            className={`week-day-card ${day.hasReport ? 'has-content' : ''}`}
            onClick={() => day.hasReport && onDateSelect(day.dateStr)}
          >
            <div className="week-day-header">
              <span className="day-name">{day.dayName}</span>
              <span className="day-date">{day.date.getDate()}日</span>
            </div>
            {day.hasReport && (
              <div className="week-day-preview">
                {day.highlights.map((item, idx) => (
                  <div key={idx} className="preview-item">
                    • {item.title}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    );
  };

  // 渲染列表视图
  const renderListView = () => {
    const sortedDates = [...availableDates].sort((a, b) => 
      new Date(b.date) - new Date(a.date)
    ).slice(0, 10);
    
    return (
      <div className="calendar-list-view">
        {sortedDates.map(report => {
          const date = new Date(report.date);
          const dayOfWeek = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'][date.getDay()];
          
          return (
            <div 
              key={report.date}
              className="list-item"
              onClick={() => onDateSelect(report.date)}
            >
              <div className="list-item-date">
                <div className="date-day">{date.getDate()}</div>
                <div className="date-info">
                  <span className="date-month">{date.getMonth() + 1}月</span>
                  <span className="date-weekday">{dayOfWeek}</span>
                </div>
              </div>
              <div className="list-item-content">
                <h3 className="list-item-title">{report.summary || '日报内容'}</h3>
                <div className="list-item-tags">
                  {report.dailyHighlights?.slice(0, 3).map((item, idx) => (
                    <span key={idx} className="content-tag">{item.title}</span>
                  ))}
                </div>
              </div>
              <ChevronRight className="list-item-arrow" />
            </div>
          );
        })}
      </div>
    );
  };

  // 渲染热力图视图
  const renderHeatmapView = () => {
    // 生成过去12周的数据
    const weeks = [];
    const today = new Date();
    const startDate = new Date(today);
    startDate.setDate(today.getDate() - 84); // 12周前
    
    for (let week = 0; week < 12; week++) {
      const weekDays = [];
      for (let day = 0; day < 7; day++) {
        const current = new Date(startDate);
        current.setDate(startDate.getDate() + (week * 7) + day);
        const dateStr = current.toISOString().split('T')[0];
        
        weekDays.push({
          date: dateStr,
          density: getContentDensity(dateStr),
          hasReport: availableDates.some(r => r.date === dateStr)
        });
      }
      weeks.push(weekDays);
    }
    
    return (
      <div className="calendar-heatmap-view">
        <div className="heatmap-header">
          <span>过去12周的内容分布</span>
        </div>
        <div className="heatmap-grid">
          <div className="heatmap-labels">
            {['日', '一', '二', '三', '四', '五', '六'].map(day => (
              <div key={day} className="heatmap-label">{day}</div>
            ))}
          </div>
          <div className="heatmap-weeks">
            {weeks.map((week, weekIdx) => (
              <div key={weekIdx} className="heatmap-week">
                {week.map((day, dayIdx) => (
                  <div
                    key={dayIdx}
                    className={`heatmap-cell density-${day.density}`}
                    title={day.date}
                    onClick={() => day.hasReport && onDateSelect(day.date)}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className="heatmap-legend">
          <span>少</span>
          <div className="legend-cells">
            {[0, 1, 2, 3, 4].map(level => (
              <div key={level} className={`legend-cell density-${level}`} />
            ))}
          </div>
          <span>多</span>
        </div>
      </div>
    );
  };

  return (
    <div className="calendar-redesign">
      {/* 头部控制栏 */}
      <div className="calendar-header">
        <div className="calendar-navigation">
          <button 
            className="nav-button"
            onClick={() => setCurrentMonth(prev => ({
              year: prev.month === 0 ? prev.year - 1 : prev.year,
              month: prev.month === 0 ? 11 : prev.month - 1
            }))}
          >
            <ChevronLeft />
          </button>
          
          <h2 className="calendar-title">
            {currentMonth.year}年 {currentMonth.month + 1}月
          </h2>
          
          <button 
            className="nav-button"
            onClick={() => setCurrentMonth(prev => ({
              year: prev.month === 11 ? prev.year + 1 : prev.year,
              month: prev.month === 11 ? 0 : prev.month + 1
            }))}
          >
            <ChevronRight />
          </button>
        </div>
        
        <div className="view-toggle">
          <button 
            className={`view-button ${viewMode === 'month' ? 'active' : ''}`}
            onClick={() => setViewMode('month')}
            title="月视图"
          >
            <Calendar size={18} />
          </button>
          <button 
            className={`view-button ${viewMode === 'week' ? 'active' : ''}`}
            onClick={() => setViewMode('week')}
            title="周视图"
          >
            <Grid3x3 size={18} />
          </button>
          <button 
            className={`view-button ${viewMode === 'list' ? 'active' : ''}`}
            onClick={() => setViewMode('list')}
            title="列表视图"
          >
            <List size={18} />
          </button>
          <button 
            className={`view-button ${viewMode === 'heat' ? 'active' : ''}`}
            onClick={() => setViewMode('heat')}
            title="热力图"
          >
            <BarChart3 size={18} />
          </button>
        </div>
      </div>
      
      {/* 主体内容区 */}
      <div className="calendar-body">
        {viewMode === 'month' && renderMonthView()}
        {viewMode === 'week' && renderWeekView()}
        {viewMode === 'list' && renderListView()}
        {viewMode === 'heat' && renderHeatmapView()}
      </div>
      
      {/* 底部统计栏 */}
      <div className="calendar-footer">
        <div className="calendar-stats">
          <span>本月日报: {availableDates.filter(d => 
            d.date.startsWith(`${currentMonth.year}-${String(currentMonth.month + 1).padStart(2, '0')}`)
          ).length} 篇</span>
        </div>
        <div className="calendar-legend">
          <span className="legend-item">
            <span className="legend-dot category-tools" />工具更新
          </span>
          <span className="legend-item">
            <span className="legend-dot category-alert" />风险提示
          </span>
          <span className="legend-item">
            <span className="legend-dot category-practice" />实战经验
          </span>
        </div>
      </div>
      
      <style jsx>{`
        .calendar-redesign {
          background: white;
          border-radius: 12px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
          overflow: hidden;
        }
        
        /* 头部样式 */
        .calendar-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 20px;
          border-bottom: 1px solid #e5e7eb;
          background: linear-gradient(135deg, #fafafa 0%, #f9fafb 100%);
        }
        
        .calendar-navigation {
          display: flex;
          align-items: center;
          gap: 16px;
        }
        
        .nav-button {
          width: 36px;
          height: 36px;
          border: none;
          background: white;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        }
        
        .nav-button:hover {
          background: #f3f4f6;
          transform: translateY(-1px);
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
        }
        
        .calendar-title {
          font-size: 18px;
          font-weight: 600;
          color: #111827;
          min-width: 120px;
          text-align: center;
        }
        
        .view-toggle {
          display: flex;
          gap: 4px;
          padding: 4px;
          background: #f3f4f6;
          border-radius: 8px;
        }
        
        .view-button {
          width: 36px;
          height: 32px;
          border: none;
          background: transparent;
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s;
          color: #6b7280;
        }
        
        .view-button:hover {
          background: white;
          color: #374151;
        }
        
        .view-button.active {
          background: white;
          color: #3b82f6;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        }
        
        /* 月视图样式 */
        .calendar-month-view {
          padding: 20px;
        }
        
        .weekday-headers {
          display: grid;
          grid-template-columns: repeat(7, 1fr);
          gap: 4px;
          margin-bottom: 8px;
        }
        
        .weekday-header {
          text-align: center;
          font-size: 12px;
          font-weight: 600;
          color: #6b7280;
          padding: 8px 0;
        }
        
        .date-grid {
          display: grid;
          grid-template-columns: repeat(7, 1fr);
          gap: 4px;
        }
        
        .date-cell {
          aspect-ratio: 1;
          border: 1px solid transparent;
          background: #fafafa;
          border-radius: 8px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          font-size: 14px;
          color: #374151;
          cursor: pointer;
          transition: all 0.2s;
          position: relative;
          padding: 4px;
        }
        
        .date-cell:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }
        
        .date-cell.other-month {
          color: #d1d5db;
          background: #fcfcfc;
        }
        
        .date-cell.weekend {
          background: linear-gradient(135deg, #f5f5fa 0%, #fafafa 100%);
        }
        
        .date-cell.today {
          box-shadow: 0 0 0 2px #3b82f6;
          font-weight: 600;
        }
        
        .date-cell.has-report {
          background: white;
          border: 1px solid #e5e7eb;
        }
        
        /* 内容密度指示器 */
        .density-indicator {
          display: flex;
          gap: 2px;
          margin-top: 4px;
        }
        
        .density-dot {
          width: 4px;
          height: 4px;
          border-radius: 50%;
          background: currentColor;
        }
        
        /* 密度等级颜色 */
        .density-0 { background: #fafafa; }
        .density-1 { background: #eff6ff; }
        .density-2 { background: #dbeafe; }
        .density-3 { background: #93c5fd; }
        .density-4 { background: #60a5fa; }
        
        /* 内容类别颜色 */
        .category-tools { color: #8b5cf6; }
        .category-alert { color: #ef4444; }
        .category-practice { color: #10b981; }
        .category-industry { color: #f59e0b; }
        .category-normal { color: #3b82f6; }
        
        /* 周视图样式 */
        .calendar-week-view {
          display: flex;
          gap: 12px;
          padding: 20px;
          overflow-x: auto;
        }
        
        .week-day-card {
          flex: 1;
          min-width: 120px;
          padding: 16px;
          background: #fafafa;
          border-radius: 12px;
          cursor: pointer;
          transition: all 0.2s;
        }
        
        .week-day-card.has-content {
          background: white;
          border: 1px solid #e5e7eb;
        }
        
        .week-day-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }
        
        .week-day-header {
          display: flex;
          flex-direction: column;
          align-items: center;
          margin-bottom: 12px;
          padding-bottom: 12px;
          border-bottom: 1px solid #e5e7eb;
        }
        
        .day-name {
          font-size: 12px;
          color: #6b7280;
          margin-bottom: 4px;
        }
        
        .day-date {
          font-size: 18px;
          font-weight: 600;
          color: #111827;
        }
        
        .week-day-preview {
          font-size: 12px;
          color: #6b7280;
        }
        
        .preview-item {
          margin-bottom: 6px;
          line-height: 1.4;
        }
        
        /* 列表视图样式 */
        .calendar-list-view {
          padding: 12px;
        }
        
        .list-item {
          display: flex;
          align-items: center;
          padding: 16px;
          background: white;
          border-radius: 12px;
          margin-bottom: 8px;
          cursor: pointer;
          transition: all 0.2s;
          border: 1px solid #e5e7eb;
        }
        
        .list-item:hover {
          transform: translateX(4px);
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        }
        
        .list-item-date {
          display: flex;
          align-items: center;
          margin-right: 16px;
        }
        
        .date-day {
          font-size: 24px;
          font-weight: 600;
          color: #3b82f6;
          margin-right: 8px;
        }
        
        .date-info {
          display: flex;
          flex-direction: column;
        }
        
        .date-month {
          font-size: 12px;
          color: #6b7280;
        }
        
        .date-weekday {
          font-size: 12px;
          color: #9ca3af;
        }
        
        .list-item-content {
          flex: 1;
        }
        
        .list-item-title {
          font-size: 14px;
          font-weight: 500;
          color: #111827;
          margin-bottom: 8px;
        }
        
        .list-item-tags {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
        }
        
        .content-tag {
          font-size: 11px;
          padding: 2px 8px;
          background: #f3f4f6;
          border-radius: 4px;
          color: #6b7280;
        }
        
        .list-item-arrow {
          color: #9ca3af;
        }
        
        /* 热力图视图样式 */
        .calendar-heatmap-view {
          padding: 20px;
        }
        
        .heatmap-header {
          font-size: 14px;
          color: #6b7280;
          margin-bottom: 16px;
        }
        
        .heatmap-grid {
          display: flex;
          gap: 12px;
        }
        
        .heatmap-labels {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }
        
        .heatmap-label {
          height: 12px;
          font-size: 10px;
          color: #9ca3af;
          display: flex;
          align-items: center;
          padding-right: 8px;
        }
        
        .heatmap-weeks {
          display: flex;
          gap: 2px;
          flex: 1;
        }
        
        .heatmap-week {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }
        
        .heatmap-cell {
          width: 12px;
          height: 12px;
          border-radius: 2px;
          cursor: pointer;
          transition: all 0.2s;
        }
        
        .heatmap-cell:hover {
          outline: 1px solid #374151;
          outline-offset: 1px;
        }
        
        .heatmap-legend {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-top: 16px;
          font-size: 12px;
          color: #6b7280;
        }
        
        .legend-cells {
          display: flex;
          gap: 2px;
        }
        
        .legend-cell {
          width: 12px;
          height: 12px;
          border-radius: 2px;
        }
        
        /* 底部样式 */
        .calendar-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 16px 20px;
          border-top: 1px solid #e5e7eb;
          background: #fafafa;
        }
        
        .calendar-stats {
          font-size: 12px;
          color: #6b7280;
        }
        
        .calendar-legend {
          display: flex;
          gap: 16px;
        }
        
        .legend-item {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 12px;
          color: #6b7280;
        }
        
        .legend-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
        }
        
        .legend-dot.category-tools { background: #8b5cf6; }
        .legend-dot.category-alert { background: #ef4444; }
        .legend-dot.category-practice { background: #10b981; }
        
        /* 响应式设计 */
        @media (max-width: 768px) {
          .calendar-header {
            flex-direction: column;
            gap: 12px;
          }
          
          .date-cell {
            font-size: 12px;
          }
          
          .calendar-week-view {
            flex-direction: column;
          }
          
          .week-day-card {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
};

export default CalendarRedesign;