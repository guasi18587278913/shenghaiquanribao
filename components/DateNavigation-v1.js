import { useState, useRef, useEffect } from 'react';

export default function DateNavigationV1({ availableDates = [], currentDate, onDateChange }) {
  const scrollContainerRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  // 对日期进行排序
  const sortedDates = [...availableDates].sort((a, b) => {
    const getDateForSorting = (report) => {
      if (report.isDateRange && report.includeDates) {
        return report.includeDates[0];
      }
      return report.date;
    };
    return new Date(getDateForSorting(a)) - new Date(getDateForSorting(b));
  });

  const formatDate = (report) => {
    if (report.isDateRange) {
      return report.displayName;
    }
    const date = new Date(report.date);
    return `${date.getMonth() + 1}月${date.getDate()}日`;
  };

  const scroll = (direction) => {
    const container = scrollContainerRef.current;
    if (container) {
      const scrollAmount = 200;
      container.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const updateScrollButtons = () => {
    const container = scrollContainerRef.current;
    if (container) {
      setCanScrollLeft(container.scrollLeft > 0);
      setCanScrollRight(
        container.scrollLeft < container.scrollWidth - container.clientWidth
      );
    }
  };

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (container) {
      container.addEventListener('scroll', updateScrollButtons);
      updateScrollButtons();
      return () => container.removeEventListener('scroll', updateScrollButtons);
    }
  }, []);

  return (
    <div className="date-navigation">
      {canScrollLeft && (
        <button className="scroll-btn scroll-left" onClick={() => scroll('left')}>
          ‹
        </button>
      )}
      
      <div className="dates-container" ref={scrollContainerRef}>
        {sortedDates.map((report) => (
          <button
            key={report.date}
            className={`date-tab ${currentDate === report.date ? 'active' : ''} ${
              report.isDateRange ? 'date-range' : ''
            }`}
            onClick={() => onDateChange(report.date)}
          >
            <span className="date-text">{formatDate(report)}</span>
            {report.isDateRange && <span className="range-badge">范围</span>}
          </button>
        ))}
      </div>

      {canScrollRight && (
        <button className="scroll-btn scroll-right" onClick={() => scroll('right')}>
          ›
        </button>
      )}

      <style jsx>{`
        .date-navigation {
          position: relative;
          display: flex;
          align-items: center;
          background: white;
          border-radius: 16px;
          padding: 12px 16px;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px rgba(0, 0, 0, 0.06);
          border: 1px solid #e5e7eb;
          margin: 0 auto 32px auto;
          max-width: 1200px;
        }

        .dates-container {
          display: flex;
          gap: 6px;
          overflow-x: auto;
          scroll-behavior: smooth;
          scrollbar-width: none;
          -ms-overflow-style: none;
          flex: 1;
          padding: 4px;
        }

        .dates-container::-webkit-scrollbar {
          display: none;
        }

        .date-tab {
          position: relative;
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 16px;
          background: transparent;
          border: 1px solid transparent;
          border-radius: 10px;
          cursor: pointer;
          transition: all 0.15s ease;
          white-space: nowrap;
          font-size: 14px;
          font-weight: 500;
          color: #6b7280;
          min-height: 40px;
          position: relative;
        }

        .date-tab:hover {
          background: #f3f4f6;
          color: #374151;
        }

        .date-tab.active {
          background: #3b82f6;
          color: white;
          font-weight: 600;
          box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
        }

        .date-tab.date-range {
          background: #fef3c7;
          color: #92400e;
          border: 1px solid #f59e0b;
        }

        .date-tab.date-range:hover {
          background: #fde68a;
          color: #78350f;
        }

        .date-tab.date-range.active {
          background: #f59e0b;
          color: white;
          border-color: #d97706;
        }

        .date-text {
          font-size: 14px;
        }

        .range-badge {
          background: rgba(255, 255, 255, 0.2);
          padding: 2px 6px;
          border-radius: 4px;
          font-size: 10px;
          font-weight: 600;
        }

        .date-tab.active .range-badge {
          background: rgba(255, 255, 255, 0.3);
        }

        .scroll-btn {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          width: 32px;
          height: 32px;
          background: white;
          border: 1px solid #d1d5db;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          font-size: 16px;
          color: #6b7280;
          transition: all 0.2s ease;
          z-index: 10;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        }

        .scroll-btn:hover {
          background: #f9fafb;
          border-color: #9ca3af;
          color: #374151;
        }

        .scroll-left {
          left: 4px;
        }

        .scroll-right {
          right: 4px;
        }

        @media (max-width: 768px) {
          .date-tab {
            padding: 10px 12px;
            font-size: 13px;
            min-height: 40px;
          }

          .date-text {
            font-size: 13px;
          }

          .range-badge {
            font-size: 9px;
          }
        }
      `}</style>
    </div>
  );
}