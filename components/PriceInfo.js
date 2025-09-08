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
    
    // 检查是否是通用格式（有title和content字段）
    const hasGeneralFormat = dataArray.some(item => item.title && item.content);
    
    if (hasGeneralFormat) {
      return (
        <div className="price-list">
          {dataArray.map((item, index) => {
            // 检查内容是否包含换行
            const hasLineBreaks = item.content && item.content.includes('\n');
            // 移除标题中的emoji以便统一处理
            const cleanTitle = item.title.replace(/^[💰💸💵💴💶💷💳💲]\s*/, '');
            
            return (
              <div key={index} className="price-item">
                <div className="price-icon">
                  💰
                </div>
                <div className="price-content">
                  <div className="price-header">
                    <h4 className="price-title">{cleanTitle}</h4>
                  </div>
                  <div className="price-description">
                    {hasLineBreaks ? (
                      item.content.split('\n').filter(line => line.trim()).map((line, lineIndex) => (
                        <p key={lineIndex} style={{marginBottom: lineIndex < item.content.split('\n').filter(l => l.trim()).length - 1 ? '8px' : '0'}}>
                          • {line.trim()}
                        </p>
                      ))
                    ) : (
                      <p>{item.content}</p>
                    )}
                  </div>
                  {item.source && (
                    <div className="price-source">
                      <span className="source-label">来源：</span>
                      <span className="source-value">{item.source}</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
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
          border-radius: 16px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
          background: linear-gradient(135deg, #fafafa 0%, #f5f5f5 100%);
          border: 1px solid #e0e0e0;
        }

        .price-table {
          width: 100%;
          border-collapse: separate;
          border-spacing: 0;
          font-size: 14px;
        }

        .price-table thead {
          background: linear-gradient(135deg, #10b981 0%, #059669 100%);
          color: white;
        }

        .price-table th {
          padding: 14px 18px;
          text-align: left;
          font-weight: 600;
          border-right: 1px solid rgba(255, 255, 255, 0.15);
          font-size: 13px;
          letter-spacing: 0.5px;
          text-transform: uppercase;
        }

        .price-table th:first-child {
          border-top-left-radius: 15px;
        }

        .price-table th:last-child {
          border-right: none;
          border-top-right-radius: 15px;
        }

        .price-table tbody tr {
          background: white;
          border-bottom: 1px solid #f0f0f0;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .price-table tbody tr:hover {
          background: linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%);
          transform: scale(1.01);
          box-shadow: 0 4px 8px rgba(16, 185, 129, 0.1);
          position: relative;
          z-index: 1;
        }

        .price-table tbody tr:last-child td:first-child {
          border-bottom-left-radius: 15px;
        }

        .price-table tbody tr:last-child td:last-child {
          border-bottom-right-radius: 15px;
        }

        .price-table tbody tr:last-child {
          border-bottom: none;
        }

        .price-table td {
          padding: 14px 18px;
          vertical-align: middle;
          border-right: 1px solid #f0f0f0;
        }

        .price-table td:last-child {
          border-right: none;
        }

        .product-name {
          font-weight: 700;
          color: #111827;
          font-size: 15px;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .product-name::before {
          content: '📦';
          font-size: 18px;
        }

        .official-price .price-value {
          background: linear-gradient(135deg, #10b981 0%, #059669 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          font-weight: 800;
          font-size: 17px;
          display: inline-block;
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
        
        .price-header {
          margin-bottom: 8px;
        }
        
        .price-title {
          font-size: 16px;
          font-weight: 600;
          color: #111827;
          line-height: 1.4;
          margin: 0;
        }
        
        .price-description {
          color: #4b5563;
          font-size: 14px;
          line-height: 1.6;
        }
        
        .price-description p {
          margin: 0;
        }
        
        .price-source {
          margin-top: 12px;
          padding-top: 12px;
          border-top: 1px solid #e5e7eb;
          font-size: 12px;
          color: #6b7280;
        }
        
        .source-label {
          font-weight: 500;
        }
        
        .source-value {
          color: #9ca3af;
        }
        
        /* 保留空行以便其他样式正常运行 */

      `}</style>
    </section>
  );
}