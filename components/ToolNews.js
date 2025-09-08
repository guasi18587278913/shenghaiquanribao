import { renderHtml } from '../utils/textUtils';

export default function ToolNews({ data = {} }) {
  // 兼容旧数据格式（数组）和新数据格式（对象）
  const tools = Array.isArray(data) ? data : (data.newTools || []);
  const tips = !Array.isArray(data) ? (data.tips || []) : [];
  
  if ((!tools || tools.length === 0) && (!tips || tips.length === 0)) {
    return null;
  }

  return (
    <section id="tools" className="section">
      <div className="section-header">
        <span className="section-icon">🛠</span>
        <h2 className="section-title">工具动态</h2>
      </div>
      
      {/* 新工具部分 */}
      {tools.length > 0 && (
        <>
          <h3 className="subsection-title">新工具/新功能</h3>
          <div className="tools-list">
            {tools.map((tool, index) => (
              <div key={index} className="tool-item">
                <div className="tool-icon">
                  {index + 1}
                </div>
                <div className="tool-content">
                  <h4 className="tool-name">
                    <span dangerouslySetInnerHTML={renderHtml(tool.name)}></span>
                    {tool.isNew && <span className="tag tag-new">新工具</span>}
                    {tool.isUpdate && <span className="tag tag-update">更新</span>}
                    {tool.isHot && <span className="tag tag-hot">热门</span>}
                    {tool.category === 'trend' && <span className="tag tag-trend">趋势</span>}
                  </h4>
                  {tool.description && (
                    <p className="tool-description" dangerouslySetInnerHTML={renderHtml(tool.description)}></p>
                  )}
                  {tool.usage && (
                    <p className="tool-usage">
                      <strong>使用方法：</strong><span dangerouslySetInnerHTML={renderHtml(tool.usage)}></span>
                    </p>
                  )}
                  {tool.highlight && (
                    <p className="tool-highlight">
                      <strong>亮点：</strong><span dangerouslySetInnerHTML={renderHtml(tool.highlight)}></span>
                    </p>
                  )}
                  {tool.combinations && tool.combinations.length > 0 && (
                    <div className="tool-combinations">
                      <strong>典型组合：</strong>
                      <ul className="combinations-list">
                        {tool.combinations.map((combo, idx) => (
                          <li key={idx}>
                            <strong>{combo.name}：</strong>{combo.description}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {tool.features && tool.features.length > 0 && (
                    <ul className="tool-features">
                      {tool.features.map((feature, idx) => (
                        <li key={idx}>{feature}</li>
                      ))}
                    </ul>
                  )}
                  {tool.feedback && tool.feedback.length > 0 && (
                    <div className="tool-feedback">
                      <strong>用户反馈：</strong>
                      <ul className="feedback-list">
                        {tool.feedback.map((feedback, idx) => (
                          <li key={idx} className="feedback-item">"{feedback}"</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {tool.pricing && (
                    <div className="tool-pricing">
                      <span className="pricing-label">价格：</span>
                      <span className="pricing-value">{tool.pricing}</span>
                    </div>
                  )}
                  {tool.source && (
                    <div className="tool-source">
                      <span className="source-label">来源：</span>
                      <span className="source-value">
                        {typeof tool.source === 'string' 
                          ? tool.source 
                          : tool.source.name + (tool.source.author ? ` - ${tool.source.author}` : '')}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* 工具使用现状与问题部分 */}
      {tips.filter(tip => tip.category === 'usage').length > 0 && (
        <>
          <h3 className="subsection-title" style={{marginTop: tools.length > 0 ? '32px' : '0'}}>
            工具使用现状与问题
          </h3>
          <div className="tips-list">
            {tips.filter(tip => tip.category === 'usage').map((tip, index) => (
              <div key={index} className="tip-item">
                <div className="tip-header">
                  <span className="tip-icon">💡</span>
                  <h4 className="tip-title">{tip.title}</h4>
                </div>
                <p className="tip-content">{tip.content}</p>
                {tip.solutions && tip.solutions.length > 0 && (
                  <div className="tip-solutions">
                    <strong>解决方案：</strong>
                    <ul className="solutions-list">
                      {tip.solutions.map((solution, idx) => (
                        <li key={idx}>
                          <strong>{solution.method}：</strong>{solution.description}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {tip.source && (
                  <div className="tip-source">
                    <span className="source-label">来源：</span>
                    <span className="source-value">
                      {typeof tip.source === 'string' 
                        ? tip.source 
                        : tip.source.name + (tip.source.author ? ` - ${tip.source.author}` : '')}
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </>
      )}

      {/* 实用技巧与问题解决部分 */}
      {tips.filter(tip => tip.category === 'solution').length > 0 && (
        <>
          <h3 className="subsection-title" style={{marginTop: '32px'}}>
            实用技巧与问题解决
          </h3>
          <div className="tips-list">
            {tips.filter(tip => tip.category === 'solution').map((tip, index) => (
              <div key={index} className="tip-item">
                <div className="tip-header">
                  <span className="tip-icon">💡</span>
                  <h4 className="tip-title">{tip.title}</h4>
                </div>
                <p className="tip-content">{tip.content}</p>
                {tip.solutions && tip.solutions.length > 0 && (
                  <div className="tip-solutions">
                    <strong>解决方案：</strong>
                    <ul className="solutions-list">
                      {tip.solutions.map((solution, idx) => (
                        <li key={idx}>
                          <strong>{solution.method}：</strong>{solution.description}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {tip.source && (
                  <div className="tip-source">
                    <span className="source-label">来源：</span>
                    <span className="source-value">
                      {typeof tip.source === 'string' 
                        ? tip.source 
                        : tip.source.name + (tip.source.author ? ` - ${tip.source.author}` : '')}
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </>
      )}

      {/* 兼容没有category字段的旧数据 */}
      {tips.filter(tip => !tip.category).length > 0 && (
        <>
          <h3 className="subsection-title" style={{marginTop: 
            (tools.length > 0 || tips.filter(tip => tip.category === 'usage').length > 0 || 
             tips.filter(tip => tip.category === 'solution').length > 0) ? '32px' : '0'}}>
            使用技巧
          </h3>
          <div className="tips-list">
            {tips.filter(tip => !tip.category).map((tip, index) => (
              <div key={index} className="tip-item">
                <div className="tip-header">
                  <span className="tip-icon">💡</span>
                  <h4 className="tip-title">{tip.title}</h4>
                </div>
                <p className="tip-content">{tip.content}</p>
                {tip.solutions && tip.solutions.length > 0 && (
                  <div className="tip-solutions">
                    <strong>解决方案：</strong>
                    <ul className="solutions-list">
                      {tip.solutions.map((solution, idx) => (
                        <li key={idx}>
                          <strong>{solution.method}：</strong>{solution.description}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {tip.source && (
                  <div className="tip-source">
                    <span className="source-label">来源：</span>
                    <span className="source-value">
                      {typeof tip.source === 'string' 
                        ? tip.source 
                        : tip.source.name + (tip.source.author ? ` - ${tip.source.author}` : '')}
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </>
      )}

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

        .subsection-title {
          font-size: 16px;
          font-weight: 600;
          color: #374151;
          margin-bottom: 16px;
        }

        .tools-list, .tips-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .tool-item {
          display: flex;
          align-items: flex-start;
          gap: 16px;
          padding: 20px;
          background: #fafafa;
          border-radius: 16px;
          border: 1px solid transparent;
          transition: all 0.2s ease;
        }

        .tool-item:hover {
          background: #f7f7f7;
          border-color: #00a968;
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0, 169, 104, 0.1);
        }

        .tool-icon {
          width: 32px;
          height: 32px;
          background: linear-gradient(135deg, #00a968 0%, #00c97a 100%);
          color: white;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 14px;
          flex-shrink: 0;
        }

        .tool-content {
          flex: 1;
        }

        .tool-name {
          font-size: 16px;
          font-weight: 600;
          color: #111827;
          margin-bottom: 8px;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .tag {
          padding: 2px 8px;
          border-radius: 4px;
          font-size: 11px;
          font-weight: 600;
          text-transform: uppercase;
        }

        .tag-new {
          background: #10b981;
          color: white;
        }

        .tag-update {
          background: #3b82f6;
          color: white;
        }

        .tag-hot {
          background: #ef4444;
          color: white;
        }

        .tag-trend {
          background: #8b5cf6;
          color: white;
        }

        .tool-usage {
          margin: 8px 0;
          padding: 12px;
          background: #f8fafc;
          border-radius: 8px;
          font-size: 14px;
          line-height: 1.5;
        }

        .tool-combinations {
          margin: 12px 0;
        }

        .combinations-list {
          margin: 8px 0 0 16px;
          padding: 0;
        }

        .combinations-list li {
          margin-bottom: 8px;
          line-height: 1.5;
        }

        .tool-feedback {
          margin: 12px 0;
          padding: 12px;
          background: #f0f9ff;
          border-radius: 8px;
          border-left: 4px solid #0ea5e9;
        }

        .feedback-list {
          margin: 8px 0 0 0;
          padding: 0;
          list-style: none;
        }

        .feedback-item {
          margin-bottom: 8px;
          padding: 8px 12px;
          background: #ffffff;
          border-radius: 6px;
          border: 1px solid #e2e8f0;
          font-style: italic;
          color: #475569;
          line-height: 1.4;
        }

        .tool-description {
          font-size: 14px;
          color: #4b5563;
          line-height: 1.6;
          margin-bottom: 8px;
        }

        .tool-highlight {
          font-size: 14px;
          color: #059669;
          line-height: 1.6;
          margin-bottom: 8px;
        }

        .tool-features {
          margin: 8px 0;
          padding-left: 20px;
        }

        .tool-features li {
          font-size: 13px;
          color: #6b7280;
          line-height: 1.8;
        }

        .tool-pricing {
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: 13px;
          margin-top: 8px;
        }

        .pricing-label {
          color: #6b7280;
        }

        .pricing-value {
          color: #111827;
          font-weight: 600;
        }

        .tool-source, .tip-source {
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: 12px;
          color: #9ca3af;
          margin-top: 8px;
        }

        .source-label {
          color: #9ca3af;
        }

        .source-value {
          color: #6b7280;
        }

        .tip-solutions {
          margin: 12px 0;
          padding: 12px;
          background: #f0fdf4;
          border-radius: 8px;
          border-left: 4px solid #10b981;
        }

        .solutions-list {
          margin: 8px 0 0 16px;
          padding: 0;
        }

        .solutions-list li {
          margin-bottom: 8px;
          line-height: 1.5;
        }

        /* 使用技巧样式 */
        .tip-item {
          padding: 20px;
          background: #f9fafb;
          border-radius: 12px;
          border: 1px solid #e5e7eb;
          transition: all 0.2s ease;
        }

        .tip-item:hover {
          background: #f3f4f6;
          border-color: #00a968;
          transform: translateY(-2px);
        }

        .tip-header {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 12px;
        }

        .tip-icon {
          font-size: 20px;
        }

        .tip-title {
          font-size: 15px;
          font-weight: 600;
          color: #111827;
        }

        .tip-content {
          font-size: 14px;
          color: #4b5563;
          line-height: 1.6;
        }

        @media (max-width: 768px) {
          .section {
            padding: 20px;
          }

          .tool-item {
            padding: 16px;
          }

          .tool-name {
            font-size: 15px;
          }

          .tool-description, .tip-content {
            font-size: 13px;
          }
        }
      `}</style>
    </section>
  );
}