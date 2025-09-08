export default function PriceInfoSimple({ data = [] }) {
  // 确保data是数组
  const items = Array.isArray(data) ? data : [];
  
  if (items.length === 0) {
    return (
      <section id="pricing" className="section">
        <div className="section-header">
          <span className="section-icon">💰</span>
          <h2 className="section-title">价格情报站</h2>
        </div>
        <div className="empty-state">
          <p>本日暂无价格情报</p>
        </div>
        <style jsx>{`
          .section {
            background: #ffffff;
            border-radius: 20px;
            padding: 32px;
            margin-bottom: 24px;
            border: 1px solid #f0f0f0;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
            scroll-margin-top: 90px;
          }
          .section-header {
            display: flex;
            align-items: center;
            gap: 12px;
            margin-bottom: 20px;
            padding-bottom: 16px;
            border-bottom: 1px solid #e5e7eb;
          }
          .section-icon {
            font-size: 24px;
          }
          .section-title {
            font-size: 20px;
            font-weight: 700;
            color: #111827;
            margin: 0;
          }
          .empty-state {
            padding: 32px;
            text-align: center;
            color: #9ca3af;
          }
        `}</style>
      </section>
    );
  }

  return (
    <section id="pricing" className="section">
      <div className="section-header">
        <span className="section-icon">💰</span>
        <h2 className="section-title">价格情报站</h2>
      </div>
      
      <div className="price-list">
        {items.map((item, index) => {
          // 处理标题 - 保持原始标题但确保一致性
          const displayTitle = item.title || '';
          const hasEmoji = /^[💰💸💵💴💶💷💳💲]/.test(displayTitle);
          const cleanTitle = hasEmoji ? displayTitle.substring(2).trim() : displayTitle;
          
          return (
            <div key={index} className="price-item">
              <div className="price-icon" suppressHydrationWarning>💰</div>
              <div className="price-content">
                <h4 className="price-title" suppressHydrationWarning>{cleanTitle}</h4>
                <div className="price-description">
                  {item.content && item.content.includes('\n') ? (
                    item.content.split('\n').filter(line => line.trim()).map((line, idx) => (
                      <div key={idx} className="price-line">
                        • {line.trim()}
                      </div>
                    ))
                  ) : (
                    <div>{item.content}</div>
                  )}
                </div>
                {item.source && (
                  <div className="price-source">
                    来源：{item.source}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <style jsx>{`
        .section {
          background: #ffffff;
          border-radius: 20px;
          padding: 32px;
          margin-bottom: 24px;
          border: 1px solid #f0f0f0;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
          scroll-margin-top: 90px;
          transition: all 0.3s ease;
        }

        .section:hover {
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
        }

        .section-header {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 24px;
          padding-bottom: 16px;
          border-bottom: 1px solid #e5e7eb;
        }

        .section-icon {
          font-size: 24px;
        }

        .section-title {
          font-size: 20px;
          font-weight: 700;
          color: #111827;
          margin: 0;
        }

        .price-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .price-item {
          display: flex;
          align-items: flex-start;
          gap: 16px;
          padding: 20px;
          background: #fafafa;
          border-radius: 16px;
          border: 1px solid transparent;
          transition: all 0.2s ease;
        }

        .price-item:hover {
          background: #f7f7f7;
          border-color: #10b981;
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(16, 185, 129, 0.1);
        }

        .price-icon {
          width: 36px;
          height: 36px;
          background: #f3f4f6;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 18px;
          flex-shrink: 0;
        }

        .price-content {
          flex: 1;
        }

        .price-title {
          font-size: 16px;
          font-weight: 600;
          color: #111827;
          margin: 0 0 8px 0;
        }

        .price-description {
          color: #4b5563;
          font-size: 14px;
          line-height: 1.6;
        }

        .price-line {
          margin-bottom: 4px;
        }

        .price-line:last-child {
          margin-bottom: 0;
        }

        .price-source {
          margin-top: 12px;
          padding-top: 12px;
          border-top: 1px solid #e5e7eb;
          font-size: 12px;
          color: #6b7280;
        }

        @media (max-width: 768px) {
          .section {
            padding: 20px;
          }
          
          .price-item {
            padding: 16px;
          }
        }
      `}</style>
    </section>
  );
}