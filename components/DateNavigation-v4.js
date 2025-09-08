import { useState, useRef, useEffect } from 'react';

export default function DateNavigationV4({ availableDates = [], currentDate, onDateChange }) {
  const scrollContainerRef = useRef(null);
  const [selectedIndex, setSelectedIndex] = useState(0);

  // 对日期进行排序
  const sortedDates = [...availableDates].sort((a, b) => {
    const getDateForSorting = (report) => {
      if (report.isDateRange && report.includeDates) {
        return report.includeDates[0];
      }
      return report.date;
    };
    return new Date(getDateForSorting(b)) - new Date(getDateForSorting(a));
  });

  const currentIndex = sortedDates.findIndex(report => report.date === currentDate);

  const formatDate = (report) => {
    if (report.isDateRange) {
      return {
        short: report.displayName.replace(/月|日/g, '/').replace(/\//g, '.'),
        full: report.displayName,
        type: 'range'
      };
    }
    const date = new Date(report.date);
    return {
      short: `${date.getMonth() + 1}.${date.getDate()}`,
      full: `${date.getMonth() + 1}月${date.getDate()}日`,
      type: 'single'
    };
  };

  const navigateToIndex = (index) => {
    if (index >= 0 && index < sortedDates.length) {
      onDateChange(sortedDates[index].date);
      setSelectedIndex(index);
    }
  };

  const getCurrentReport = () => {
    return sortedDates[currentIndex] || sortedDates[0];
  };

  const currentReport = getCurrentReport();
  const currentDateInfo = formatDate(currentReport);

  // 获取相邻日期
  const getPrevNext = () => {
    const prevIndex = currentIndex > 0 ? currentIndex - 1 : null;
    const nextIndex = currentIndex < sortedDates.length - 1 ? currentIndex + 1 : null;
    
    return {
      prev: prevIndex !== null ? sortedDates[prevIndex] : null,
      next: nextIndex !== null ? sortedDates[nextIndex] : null
    };
  };

  const { prev, next } = getPrevNext();

  return (
    <div className="minimal-navigation">
      {/* 主要日期显示 */}
      <div className="main-date-display">
        <div className="date-large">
          <span className="date-text">{currentDateInfo.full}</span>
          {currentDateInfo.type === 'range' && (
            <span className="range-indicator">📊</span>
          )}
        </div>
        {currentReport?.summary && (
          <div className="date-summary">{currentReport.summary}</div>
        )}
      </div>

      {/* 导航控制 */}
      <div className="nav-controls">
        <button 
          className={`nav-btn prev ${!prev ? 'disabled' : ''}`}
          onClick={() => prev && navigateToIndex(currentIndex - 1)}
          disabled={!prev}
        >
          <span className="btn-icon">‹</span>
          {prev && (
            <span className="btn-text">{formatDate(prev).short}</span>
          )}
        </button>

        <div className="progress-indicator">
          <div className="progress-bar">
            <div 
              className="progress-fill"
              style={{ width: `${((currentIndex + 1) / sortedDates.length) * 100}%` }}
            ></div>
          </div>
          <span className="progress-text">
            {currentIndex + 1} / {sortedDates.length}
          </span>
        </div>

        <button 
          className={`nav-btn next ${!next ? 'disabled' : ''}`}
          onClick={() => next && navigateToIndex(currentIndex + 1)}
          disabled={!next}
        >
          {next && (
            <span className="btn-text">{formatDate(next).short}</span>
          )}
          <span className="btn-icon">›</span>
        </button>
      </div>

      {/* 快速选择条 */}
      <div className="quick-select" ref={scrollContainerRef}>
        {sortedDates.map((report, index) => {
          const dateInfo = formatDate(report);
          return (
            <div
              key={report.date}
              className={`quick-item ${index === currentIndex ? 'active' : ''} ${
                dateInfo.type === 'range' ? 'range' : ''
              }`}
              onClick={() => navigateToIndex(index)}
              title={dateInfo.full}
            >
              <div className="quick-dot"></div>
              <span className="quick-text">{dateInfo.short}</span>
            </div>
          );
        })}
      </div>

      <style jsx>{`
        .minimal-navigation {
          background: white;
          border-radius: 16px;
          padding: 24px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
          border: 1px solid #e5e7eb;
          margin-bottom: 24px;
        }

        .main-date-display {
          text-align: center;
          margin-bottom: 24px;
        }

        .date-large {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          margin-bottom: 8px;
        }

        .date-text {
          font-size: 28px;
          font-weight: 700;
          color: #111827;
          letter-spacing: -0.5px;
        }

        .range-indicator {
          font-size: 20px;
        }

        .date-summary {
          font-size: 14px;
          color: #6b7280;
          max-width: 400px;
          margin: 0 auto;
          line-height: 1.5;
        }

        .nav-controls {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 20px;
          gap: 16px;
        }

        .nav-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 12px 16px;
          background: #f8f9fa;
          border: 1px solid #e9ecef;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.2s ease;
          font-size: 14px;
          color: #495057;
          min-width: 100px;
        }

        .nav-btn:hover:not(.disabled) {
          background: #e9ecef;
          border-color: #579d8d;
          color: #579d8d;
        }

        .nav-btn.disabled {
          opacity: 0.4;
          cursor: not-allowed;
        }

        .nav-btn.prev {
          justify-content: flex-start;
        }

        .nav-btn.next {
          justify-content: flex-end;
        }

        .btn-icon {
          font-size: 16px;
          font-weight: bold;
        }

        .btn-text {
          font-size: 12px;
          opacity: 0.8;
        }

        .progress-indicator {
          flex: 1;
          text-align: center;
        }

        .progress-bar {
          width: 100%;
          height: 4px;
          background: #e5e7eb;
          border-radius: 2px;
          margin-bottom: 8px;
          overflow: hidden;
        }

        .progress-fill {
          height: 100%;
          background: linear-gradient(90deg, #579d8d 0%, #4a8c7a 100%);
          border-radius: 2px;
          transition: width 0.3s ease;
        }

        .progress-text {
          font-size: 12px;
          color: #6b7280;
          font-weight: 500;
        }

        .quick-select {
          display: flex;
          gap: 8px;
          overflow-x: auto;
          padding: 8px 0;
          scrollbar-width: thin;
        }

        .quick-select::-webkit-scrollbar {
          height: 4px;
        }

        .quick-select::-webkit-scrollbar-thumb {
          background: #d1d5db;
          border-radius: 2px;
        }

        .quick-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
          padding: 8px 12px;
          border-radius: 6px;
          cursor: pointer;
          transition: all 0.2s ease;
          white-space: nowrap;
          opacity: 0.6;
        }

        .quick-item:hover {
          opacity: 0.8;
          background: #f3f4f6;
        }

        .quick-item.active {
          opacity: 1;
          background: #f0f9ff;
        }

        .quick-item.range {
          background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%);
        }

        .quick-item.range.active {
          background: linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%);
        }

        .quick-dot {
          width: 6px;
          height: 6px;
          background: #d1d5db;
          border-radius: 50%;
          transition: all 0.2s ease;
        }

        .quick-item.active .quick-dot {
          background: #3b82f6;
          transform: scale(1.3);
        }

        .quick-item.range .quick-dot {
          background: #f59e0b;
        }

        .quick-text {
          font-size: 10px;
          color: #6b7280;
          font-weight: 500;
        }

        .quick-item.active .quick-text {
          color: #3b82f6;
          font-weight: 600;
        }

        @media (max-width: 768px) {
          .minimal-navigation {
            padding: 16px;
          }

          .date-text {
            font-size: 24px;
          }

          .nav-controls {
            gap: 12px;
          }

          .nav-btn {
            min-width: 80px;
            padding: 10px 12px;
          }

          .btn-text {
            display: none;
          }
        }
      `}</style>
    </div>
  );
}