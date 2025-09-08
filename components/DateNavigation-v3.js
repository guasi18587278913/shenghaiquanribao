import { useState } from 'react';

export default function DateNavigationV3({ availableDates = [], currentDate, onDateChange }) {
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
  
  // 对日期进行排序
  const sortedDates = [...availableDates].sort((a, b) => {
    const getDateForSorting = (report) => {
      if (report.isDateRange && report.includeDates) {
        return report.includeDates[0];
      }
      return report.date;
    };
    return new Date(getDateForSorting(b)) - new Date(getDateForSorting(a)); // 最新在前
  });

  const formatDate = (report) => {
    if (report.isDateRange) {
      return {
        main: report.displayName,
        sub: report.dayOfWeek
      };
    }
    const date = new Date(report.date);
    const days = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
    return {
      main: `${date.getMonth() + 1}月${date.getDate()}日`,
      sub: days[date.getDay()]
    };
  };

  const getDateIcon = (report) => {
    if (report.isDateRange) return '📊';
    const date = new Date(report.date);
    const day = date.getDay();
    if (day === 0 || day === 6) return '🎉'; // 周末
    return '📝'; // 工作日
  };

  return (
    <div className="card-navigation">
      <div className="nav-header">
        <h3 className="nav-title">选择日期</h3>
        <div className="view-toggle">
          <button 
            className={`toggle-btn ${viewMode === 'grid' ? 'active' : ''}`}
            onClick={() => setViewMode('grid')}
          >
            ⊞
          </button>
          <button 
            className={`toggle-btn ${viewMode === 'list' ? 'active' : ''}`}
            onClick={() => setViewMode('list')}
          >
            ☰
          </button>
        </div>
      </div>

      <div className={`dates-grid ${viewMode}`}>
        {sortedDates.map((report) => {
          const dateInfo = formatDate(report);
          return (
            <div
              key={report.date}
              className={`date-card ${currentDate === report.date ? 'active' : ''} ${
                report.isDateRange ? 'date-range' : ''
              }`}
              onClick={() => onDateChange(report.date)}
            >
              <div className="card-header">
                <span className="date-icon">{getDateIcon(report)}</span>
                <div className="date-info">
                  <div className="date-main">{dateInfo.main}</div>
                  <div className="date-sub">{dateInfo.sub}</div>
                </div>
                {report.isDateRange && (
                  <span className="range-badge">范围</span>
                )}
              </div>
              
              {report.summary && (
                <div className="card-summary">
                  {report.summary.slice(0, 50)}...
                </div>
              )}
              
              <div className="card-footer">
                <span className="read-indicator">
                  {currentDate === report.date ? '正在阅读' : '点击阅读'}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <style jsx>{`
        .card-navigation {
          background: white;
          border-radius: 12px;
          padding: 20px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
          border: 1px solid #e5e7eb;
          margin-bottom: 24px;
        }

        .nav-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
          padding-bottom: 16px;
          border-bottom: 1px solid #e5e7eb;
        }

        .nav-title {
          font-size: 18px;
          font-weight: 600;
          color: #111827;
          margin: 0;
        }

        .view-toggle {
          display: flex;
          gap: 4px;
          background: #f3f4f6;
          padding: 4px;
          border-radius: 8px;
        }

        .toggle-btn {
          padding: 6px 12px;
          background: transparent;
          border: none;
          border-radius: 4px;
          cursor: pointer;
          transition: all 0.2s ease;
          font-size: 14px;
        }

        .toggle-btn.active {
          background: white;
          box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
        }

        .dates-grid {
          display: grid;
          gap: 16px;
          max-height: 500px;
          overflow-y: auto;
        }

        .dates-grid.grid {
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
        }

        .dates-grid.list {
          grid-template-columns: 1fr;
        }

        .date-card {
          background: #fafafa;
          border: 1px solid #e5e7eb;
          border-radius: 10px;
          padding: 16px;
          cursor: pointer;
          transition: all 0.2s ease;
          position: relative;
          overflow: hidden;
        }

        .date-card:hover {
          background: #f8f9fa;
          border-color: #579d8d;
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(87, 157, 141, 0.15);
        }

        .date-card.active {
          background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%);
          border-color: #3b82f6;
          box-shadow: 0 4px 12px rgba(59, 130, 246, 0.2);
        }

        .date-card.date-range {
          background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%);
          border-color: #f59e0b;
        }

        .date-card.date-range:hover {
          background: linear-gradient(135deg, #fde68a 0%, #fcd34d 100%);
        }

        .date-card.date-range.active {
          background: linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%);
          border-color: #d97706;
        }

        .card-header {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 12px;
        }

        .date-icon {
          font-size: 20px;
          flex-shrink: 0;
        }

        .date-info {
          flex: 1;
        }

        .date-main {
          font-size: 16px;
          font-weight: 600;
          color: #111827;
          line-height: 1.2;
        }

        .date-sub {
          font-size: 12px;
          color: #6b7280;
          margin-top: 2px;
        }

        .range-badge {
          background: rgba(0, 0, 0, 0.1);
          color: #374151;
          padding: 2px 8px;
          border-radius: 4px;
          font-size: 10px;
          font-weight: 500;
          flex-shrink: 0;
        }

        .date-card.active .range-badge {
          background: rgba(255, 255, 255, 0.3);
          color: white;
        }

        .card-summary {
          font-size: 13px;
          color: #6b7280;
          line-height: 1.4;
          margin-bottom: 12px;
          min-height: 36px;
        }

        .card-footer {
          display: flex;
          justify-content: flex-end;
        }

        .read-indicator {
          font-size: 11px;
          color: #9ca3af;
          font-weight: 500;
        }

        .date-card.active .read-indicator {
          color: #3b82f6;
        }

        @media (max-width: 768px) {
          .dates-grid.grid {
            grid-template-columns: 1fr;
          }
          
          .card-navigation {
            max-height: 400px;
            overflow-y: auto;
          }
          
          .date-card {
            padding: 12px;
          }
          
          .date-main {
            font-size: 14px;
          }
        }
      `}</style>
    </div>
  );
}