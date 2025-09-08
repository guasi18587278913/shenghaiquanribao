import { useState } from 'react';

export default function DateNavigationV2({ availableDates = [], currentDate, onDateChange }) {
  const [isExpanded, setIsExpanded] = useState(false);
  
  // 对日期进行排序并按月分组
  const sortedDates = [...availableDates].sort((a, b) => {
    const getDateForSorting = (report) => {
      if (report.isDateRange && report.includeDates) {
        return report.includeDates[0];
      }
      return report.date;
    };
    return new Date(getDateForSorting(b)) - new Date(getDateForSorting(a)); // 倒序，最新在前
  });

  const getMonthGroups = () => {
    const groups = {};
    sortedDates.forEach(report => {
      let monthKey;
      if (report.isDateRange && report.includeDates) {
        const firstDate = new Date(report.includeDates[0]);
        monthKey = `${firstDate.getFullYear()}-${firstDate.getMonth()}`;
      } else {
        const date = new Date(report.date);
        monthKey = `${date.getFullYear()}-${date.getMonth()}`;
      }
      
      if (!groups[monthKey]) {
        groups[monthKey] = {
          name: getMonthName(monthKey),
          dates: []
        };
      }
      groups[monthKey].dates.push(report);
    });
    
    return Object.entries(groups);
  };

  const getMonthName = (monthKey) => {
    const [year, month] = monthKey.split('-');
    return `${year}年${parseInt(month) + 1}月`;
  };

  const formatDate = (report) => {
    if (report.isDateRange) {
      return report.displayName;
    }
    const date = new Date(report.date);
    return `${date.getDate()}日`;
  };

  const formatFullDate = (report) => {
    if (report.isDateRange) {
      return report.displayName;
    }
    const date = new Date(report.date);
    return `${date.getMonth() + 1}月${date.getDate()}日`;
  };

  const currentReport = sortedDates.find(r => r.date === currentDate);
  const monthGroups = getMonthGroups();
  const visibleDates = isExpanded ? sortedDates : sortedDates.slice(0, 8);

  return (
    <div className="timeline-navigation">
      <div className="current-date-display">
        <div className="current-date-info">
          <span className="current-label">当前阅读</span>
          <span className="current-date">
            {currentReport ? formatFullDate(currentReport) : '选择日期'}
          </span>
          {currentReport?.isDateRange && (
            <span className="range-indicator">多日合并</span>
          )}
        </div>
      </div>

      <div className="timeline-container">
        <div className="timeline-line"></div>
        
        {visibleDates.map((report, index) => (
          <div 
            key={report.date}
            className={`timeline-item ${currentDate === report.date ? 'active' : ''} ${
              report.isDateRange ? 'date-range' : ''
            }`}
            onClick={() => onDateChange(report.date)}
          >
            <div className="timeline-dot"></div>
            <div className="timeline-content">
              <div className="date-label">{formatDate(report)}</div>
              {report.summary && (
                <div className="date-summary">{report.summary.slice(0, 30)}...</div>
              )}
              {report.isDateRange && (
                <div className="range-label">范围日期</div>
              )}
            </div>
          </div>
        ))}
        
        {sortedDates.length > 8 && (
          <button 
            className="expand-btn"
            onClick={() => setIsExpanded(!isExpanded)}
          >
            {isExpanded ? '收起' : `显示更多 (${sortedDates.length - 8})`}
          </button>
        )}
      </div>

      <style jsx>{`
        .timeline-navigation {
          background: white;
          border-radius: 12px;
          padding: 20px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
          border: 1px solid #e5e7eb;
          margin-bottom: 24px;
          max-height: 600px;
          overflow-y: auto;
        }

        .current-date-display {
          margin-bottom: 20px;
          padding-bottom: 16px;
          border-bottom: 1px solid #e5e7eb;
        }

        .current-date-info {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .current-label {
          font-size: 12px;
          color: #6b7280;
          font-weight: 500;
        }

        .current-date {
          font-size: 18px;
          font-weight: 600;
          color: #111827;
        }

        .range-indicator {
          background: #dbeafe;
          color: #1e40af;
          padding: 2px 8px;
          border-radius: 4px;
          font-size: 11px;
          font-weight: 500;
        }

        .timeline-container {
          position: relative;
        }

        .timeline-line {
          position: absolute;
          left: 12px;
          top: 0;
          bottom: 0;
          width: 2px;
          background: #e5e7eb;
        }

        .timeline-item {
          position: relative;
          display: flex;
          align-items: flex-start;
          gap: 16px;
          margin-bottom: 16px;
          cursor: pointer;
          transition: all 0.2s ease;
          padding: 12px;
          border-radius: 8px;
        }

        .timeline-item:hover {
          background: #f8f9fa;
          transform: translateX(4px);
        }

        .timeline-item.active {
          background: #f0f9ff;
          border: 1px solid #3b82f6;
        }

        .timeline-item.date-range {
          background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%);
        }

        .timeline-item.date-range.active {
          background: linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%);
          border-color: #2563eb;
        }

        .timeline-dot {
          width: 24px;
          height: 24px;
          background: white;
          border: 3px solid #d1d5db;
          border-radius: 50%;
          flex-shrink: 0;
          position: relative;
          z-index: 2;
          transition: all 0.2s ease;
        }

        .timeline-item:hover .timeline-dot {
          border-color: #579d8d;
          transform: scale(1.1);
        }

        .timeline-item.active .timeline-dot {
          background: #3b82f6;
          border-color: #3b82f6;
        }

        .timeline-item.date-range .timeline-dot {
          border-color: #0ea5e9;
        }

        .timeline-item.date-range.active .timeline-dot {
          background: #0ea5e9;
        }

        .timeline-content {
          flex: 1;
          min-width: 0;
        }

        .date-label {
          font-size: 14px;
          font-weight: 600;
          color: #111827;
          margin-bottom: 4px;
        }

        .date-summary {
          font-size: 12px;
          color: #6b7280;
          line-height: 1.4;
        }

        .range-label {
          font-size: 10px;
          color: #0ea5e9;
          font-weight: 500;
          margin-top: 4px;
        }

        .expand-btn {
          display: block;
          width: 100%;
          padding: 8px;
          background: #f8f9fa;
          border: 1px solid #e5e7eb;
          border-radius: 6px;
          color: #6b7280;
          font-size: 12px;
          cursor: pointer;
          transition: all 0.2s ease;
          margin-top: 12px;
        }

        .expand-btn:hover {
          background: #f1f5f9;
          color: #374151;
        }

        @media (max-width: 768px) {
          .timeline-navigation {
            max-height: 400px;
          }
          
          .current-date {
            font-size: 16px;
          }
          
          .timeline-item {
            margin-bottom: 12px;
          }
        }
      `}</style>
    </div>
  );
}