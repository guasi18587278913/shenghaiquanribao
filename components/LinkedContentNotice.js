import { useRouter } from 'next/router';

export default function LinkedContentNotice({ mainDate, dateRange }) {
  const router = useRouter();
  
  const handleGoToMainDate = () => {
    router.push(`/${mainDate}`);
  };

  return (
    <div className="linked-notice">
      <div className="notice-icon">📋</div>
      <div className="notice-content">
        <h4 className="notice-title">内容说明</h4>
        <p className="notice-text">
          本期内容为 <strong>{dateRange}</strong> 期间的连续记录，
          以下显示核心要点摘要。
        </p>
        <button className="view-full-btn" onClick={handleGoToMainDate}>
          查看完整内容 →
        </button>
      </div>

      <style jsx>{`
        .linked-notice {
          display: flex;
          align-items: flex-start;
          gap: 16px;
          padding: 20px;
          background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%);
          border: 1px solid #0ea5e9;
          border-radius: 12px;
          margin-bottom: 24px;
          box-shadow: 0 2px 8px rgba(14, 165, 233, 0.1);
        }

        .notice-icon {
          font-size: 24px;
          flex-shrink: 0;
          margin-top: 2px;
        }

        .notice-content {
          flex: 1;
        }

        .notice-title {
          font-size: 16px;
          font-weight: 600;
          color: #0c4a6e;
          margin-bottom: 8px;
        }

        .notice-text {
          font-size: 14px;
          color: #0369a1;
          line-height: 1.5;
          margin-bottom: 12px;
        }

        .view-full-btn {
          background: #0ea5e9;
          color: white;
          border: none;
          padding: 8px 16px;
          border-radius: 6px;
          font-size: 13px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .view-full-btn:hover {
          background: #0284c7;
          transform: translateY(-1px);
        }

        @media (max-width: 768px) {
          .linked-notice {
            padding: 16px;
            gap: 12px;
          }
          
          .notice-icon {
            font-size: 20px;
          }
          
          .notice-title {
            font-size: 15px;
          }
          
          .notice-text {
            font-size: 13px;
          }
        }
      `}</style>
    </div>
  );
}