import { renderHtml } from '../utils/textUtils';

export default function PriceInfo({ data = [] }) {
  console.log('PriceInfo received data:', data);
  
  if (!data || (Array.isArray(data) && data.length === 0)) {
    return null;
  }

  // 根据数据结构判断渲染方式
  const renderPriceContent = () => {
    // 确保data是数组
    const dataArray = Array.isArray(data) ? data : [];
    
    // 检查是否有新的结构化数据格式
    const hasPriceTable = dataArray.some(item => item.type === 'priceTable');
    const hasCostAnalysis = dataArray.some(item => item.type === 'costAnalysis');
    
    
    if (hasPriceTable || hasCostAnalysis) {
      // 使用表格展示价格对比
      return (
        <div className="price-content">
          {dataArray.map((section, sectionIndex) => {
            if (section.type === 'priceTable' && section.items) {
              return (
                <div key={sectionIndex} className="price-section">
                  <h3 className="subsection-title">
                    <span className="subsection-icon">📊</span>
                    订阅服务价格对比
                  </h3>
                  <div className="price-table-wrapper">
                    <table className="price-table">
                      <thead>
                        <tr>
                          <th>产品/服务</th>
                          <th>官方价格</th>
                          <th>第三方代充</th>
                          <th>其他渠道</th>
                          <th>注意事项</th>
                        </tr>
                      </thead>
                      <tbody>
                        {section.items.map((item, index) => (
                          <tr key={index}>
                            <td className="product-name">
                              <strong>{item.product}</strong>
                            </td>
                            <td className="official-price">
                              <span className="price-value">{item.officialPrice || '-'}</span>
                            </td>
                            <td>{item.thirdParty || '-'}</td>
                            <td>{item.otherChannel || '-'}</td>
                            <td className="notes">
                              {item.notes && (
                                <span className="warning-text">
                                  <span className="warning-icon">⚠️</span>
                                  {item.notes}
                                </span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              );
            }
            
            if (section.type === 'costAnalysis' && section.items) {
              return (
                <div key={sectionIndex} className="price-section">
                  <h3 className="subsection-title">
                    <span className="subsection-icon">💸</span>
                    成本分析
                  </h3>
                  <div className="cost-analysis-grid">
                    {section.items.map((item, index) => (
                      <div key={index} className="cost-card">
                        <div className="cost-header">
                          <h4>{item.item}</h4>
                        </div>
                        <div className="cost-body">
                          {item.totalCost && (
                            <div className="cost-row">
                              <span className="cost-label">总成本：</span>
                              <span className="cost-value highlight">{item.totalCost}</span>
                            </div>
                          )}
                          {item.dailyCost && (
                            <div className="cost-row">
                              <span className="cost-label">日消耗：</span>
                              <span className="cost-value">{item.dailyCost}</span>
                            </div>
                          )}
                          {item.monthlyCost && (
                            <div className="cost-row">
                              <span className="cost-label">月账单：</span>
                              <span className="cost-value">{item.monthlyCost}</span>
                            </div>
                          )}
                          {item.maintenance && (
                            <div className="cost-row">
                              <span className="cost-label">维护费：</span>
                              <span className="cost-value">{item.maintenance}</span>
                            </div>
                          )}
                          {item.channel && (
                            <div className="cost-row">
                              <span className="cost-label">推荐渠道：</span>
                              <span className="cost-value">{item.channel}</span>
                            </div>
                          )}
                          {item.benefit && (
                            <div className="cost-row benefit">
                              <span className="cost-label">✅ 益处：</span>
                              <span className="cost-value">{item.benefit}</span>
                            </div>
                          )}
                          {item.savingTips && (
                            <div className="cost-row tips">
                              <span className="cost-label">💡 技巧：</span>
                              <span className="cost-value">{item.savingTips}</span>
                            </div>
                          )}
                          {item.notes && (
                            <div className="cost-notes">
                              <span className="notes-icon">📝</span>
                              {item.notes}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            }
            
            return null;
          })}
        </div>
      );
    }
    
    // 检查是否是7月28日的格式（有service字段）
    const hasServiceFormat = dataArray.some(item => item.service);
    
    if (hasServiceFormat) {
      return (
        <div className="price-content">
          <div className="price-section">
            <h3 className="subsection-title">
              <span className="subsection-icon">📊</span>
              服务价格对比
            </h3>
            <div className="price-table-wrapper">
              <table className="price-table">
                <thead>
                  <tr>
                    <th>服务名称</th>
                    <th>官方价格</th>
                    <th>替代方案</th>
                    <th>说明</th>
                  </tr>
                </thead>
                <tbody>
                  {dataArray.map((item, index) => (
                    <tr key={index}>
                      <td className="product-name">
                        <strong>{item.service}</strong>
                      </td>
                      <td className="official-price">
                        <span className="price-value">{item.officialPrice || '-'}</span>
                      </td>
                      <td>{item.alternativePrice || '-'}</td>
                      <td className="notes">
                        {item.notes && (
                          <span className="info-text">{item.notes}</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      );
    }
    
    // 如果数据是字符串形式，尝试渲染
    if (dataArray.length > 0 && typeof dataArray[0] === 'string') {
      return (
        <div className="pricing-list">
          {dataArray.map((item, index) => (
            <div key={index} className="pricing-item" dangerouslySetInnerHTML={renderHtml(item)}></div>
          ))}
        </div>
      );
    }
    
    // 如果数据格式无法识别，显示原始内容
    return (
      <div className="pricing-list">
        <div className="empty-state">价格情报数据格式暂不支持</div>
      </div>
    );
  };

  return (
    <section id="pricing" className="section">
      <div className="section-header">
        <span className="section-icon">💰</span>
        <h2 className="section-title">价格情报站</h2>
      </div>
      
      {renderPriceContent()}
      
      <style jsx>{`
        .section {
          background: white;
          border-radius: 16px;
          padding: 24px;
          margin-bottom: 20px;
          border: 1px solid #e5e7eb;
          scroll-margin-top: 90px;
          transition: all 0.2s ease;
        }

        .section:hover {
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.07);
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
          flex: 1;
        }

        .price-content {
          padding: 8px 0;
        }

        .price-section {
          margin-bottom: 24px;
        }

        .price-section:last-child {
          margin-bottom: 0;
        }

        .subsection-title {
          font-size: 16px;
          font-weight: 600;
          color: #374151;
          margin-bottom: 16px;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .subsection-icon {
          font-size: 18px;
        }

        /* 表格样式 */
        .price-table-wrapper {
          overflow-x: auto;
          border-radius: 12px;
          border: 1px solid #e5e7eb;
          background: #fafafa;
        }

        .price-table {
          width: 100%;
          border-collapse: collapse;
          font-size: 14px;
        }

        .price-table thead {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
        }

        .price-table th {
          padding: 12px 16px;
          text-align: left;
          font-weight: 600;
          border-right: 1px solid rgba(255, 255, 255, 0.1);
        }

        .price-table th:last-child {
          border-right: none;
        }

        .price-table tbody tr {
          background: white;
          border-bottom: 1px solid #f0f0f0;
          transition: background 0.2s ease;
        }

        .price-table tbody tr:hover {
          background: #f9fafb;
        }

        .price-table tbody tr:last-child {
          border-bottom: none;
        }

        .price-table td {
          padding: 12px 16px;
          vertical-align: top;
          border-right: 1px solid #f0f0f0;
        }

        .price-table td:last-child {
          border-right: none;
        }

        .product-name {
          font-weight: 600;
          color: #1a1a1a;
        }

        .official-price .price-value {
          color: #059669;
          font-weight: 700;
          font-size: 16px;
        }

        .warning-text {
          display: flex;
          align-items: flex-start;
          gap: 6px;
          color: #dc2626;
          font-size: 13px;
          line-height: 1.4;
        }

        .warning-icon {
          flex-shrink: 0;
          margin-top: 2px;
        }

        .info-text {
          color: #6b7280;
          font-size: 13px;
          line-height: 1.4;
        }

        /* 成本分析网格 */
        .cost-analysis-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 16px;
        }

        .cost-card {
          background: white;
          border: 1px solid #e5e7eb;
          border-radius: 12px;
          overflow: hidden;
          transition: all 0.3s ease;
        }

        .cost-card:hover {
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
          transform: translateY(-2px);
        }

        .cost-header {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          padding: 12px 16px;
        }

        .cost-header h4 {
          margin: 0;
          font-size: 15px;
          font-weight: 600;
        }

        .cost-body {
          padding: 16px;
        }

        .cost-row {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 10px;
          font-size: 14px;
        }

        .cost-row:last-child {
          margin-bottom: 0;
        }

        .cost-label {
          color: #6b7280;
          font-weight: 500;
          flex-shrink: 0;
        }

        .cost-value {
          color: #374151;
          font-weight: 600;
          text-align: right;
          flex: 1;
          margin-left: 12px;
        }

        .cost-value.highlight {
          color: #059669;
          font-size: 16px;
        }

        .cost-row.benefit .cost-value,
        .cost-row.tips .cost-value {
          font-weight: 500;
          line-height: 1.4;
        }

        .cost-notes {
          margin-top: 12px;
          padding: 10px;
          background: #fef3c7;
          border-radius: 8px;
          font-size: 13px;
          line-height: 1.5;
          color: #92400e;
          display: flex;
          align-items: flex-start;
          gap: 8px;
        }

        .notes-icon {
          flex-shrink: 0;
        }

        /* 响应式设计 */
        @media (max-width: 768px) {
          .price-table {
            font-size: 12px;
          }

          .price-table th,
          .price-table td {
            padding: 8px 12px;
          }

          .cost-analysis-grid {
            grid-template-columns: 1fr;
          }

          .official-price .price-value {
            font-size: 14px;
          }
        }

        /* 空状态 */
        .empty-state {
          padding: 32px;
          text-align: center;
          color: #9ca3af;
          font-size: 14px;
        }

        .pricing-list {
          padding: 16px 0;
        }

        .pricing-item {
          padding: 12px 0;
          border-bottom: 1px solid #f0f0f0;
          font-size: 14px;
          line-height: 1.6;
          color: #4b5563;
        }

        .pricing-item:last-child {
          border-bottom: none;
        }
      `}</style>
    </section>
  );
}