import { useState } from 'react';
import { renderHtml } from '../utils/textUtils';

export default function HotTopics({ data = [] }) {
  const [expandedInsights, setExpandedInsights] = useState(new Set());

  if (!data || data.length === 0) {
    return null;
  }

  const toggleInsight = (index) => {
    const newExpanded = new Set(expandedInsights);
    if (newExpanded.has(index)) {
      newExpanded.delete(index);
    } else {
      newExpanded.add(index);
    }
    setExpandedInsights(newExpanded);
  };

  // 解析content中的结构化内容
  const parseContent = (content) => {
    if (!content) return { core: '', keyData: '', quotes: [] };
    
    // 首先尝试按空格分割处理没有换行符的情况
    let processedContent = content;
    if (!content.includes('\n')) {
      // 在关键字前添加换行符
      processedContent = content
        .replace(/\s+核心内容：/g, '\n核心内容：')
        .replace(/\s+关键数据：/g, '\n关键数据：')
        .replace(/\s+重要观点：/g, '\n重要观点：')
        .replace(/\s+生效时间：/g, '\n生效时间：')
        .replace(/\s+影响范围：/g, '\n影响范围：');
    }
    
    const lines = processedContent.split('\n');
    let core = '';
    let keyData = '';
    let quotes = [];
    let currentSection = '';
    
    for (let line of lines) {
      line = line.trim();
      if (line.startsWith('核心内容：')) {
        currentSection = 'core';
        core = line.replace('核心内容：', '').trim();
      } else if (line.startsWith('关键数据：')) {
        currentSection = 'keyData';
        keyData = line.replace('关键数据：', '').trim();
      } else if (line.startsWith('重要观点：')) {
        currentSection = 'quotes';
        // 直接处理重要观点后面的内容
        const viewpoint = line.replace('重要观点：', '').trim();
        if (viewpoint) quotes.push(viewpoint);
      } else if (line.startsWith('> "') || line.startsWith('>"')) {
        // 提取引用
        const quote = line.replace(/^>\s*"?/, '').replace(/"$/, '');
        if (quote) quotes.push(quote);
      } else if (line.startsWith('"') && line.endsWith('"') && currentSection === 'quotes') {
        // 处理直接的引用格式
        const quote = line.replace(/^"/, '').replace(/"$/, '').trim();
        if (quote) quotes.push(quote);
      } else if (line && currentSection === 'quotes' && !line.startsWith('核心内容') && !line.startsWith('关键数据') && !line.startsWith('Q1:') && !line.startsWith('Q2:') && !line.startsWith('Q3:')) {
        // 继续添加到重要观点，但排除Q1、Q2、Q3等热点标题
        if (line.trim()) quotes.push(line.trim());
      } else if (line && currentSection === 'core' && !line.startsWith('关键数据') && !line.startsWith('重要观点') && !line.startsWith('Q1:') && !line.startsWith('Q2:') && !line.startsWith('Q3:')) {
        // 继续添加到核心内容
        core += (core ? ' ' : '') + line;
      } else if (line && currentSection === 'keyData' && !line.startsWith('重要观点') && !line.startsWith('Q1:') && !line.startsWith('Q2:') && !line.startsWith('Q3:')) {
        // 继续添加到关键数据，但排除Q1、Q2、Q3等热点标题
        keyData += (keyData ? ' ' : '') + line;
      }
    }
    
    // 如果没有解析到任何结构化内容，但有内容，则将整个内容作为核心内容
    if (!core && !keyData && quotes.length === 0 && content.trim()) {
      const trimmedContent = content.trim();
      
      // 检查内容是否包含结构化信息（核心内容、关键数据等）
      if (trimmedContent.includes('核心内容：') || trimmedContent.includes('关键数据：') || trimmedContent.includes('重要观点：')) {
        // 如果包含结构化信息，但上面的解析失败了，使用强制解析方法
        const parts = trimmedContent.split(/(?=核心内容：|关键数据：|重要观点：)/);
        
        for (let part of parts) {
          part = part.trim();
          if (part.startsWith('核心内容：')) {
            const coreMatch = part.match(/核心内容：([^]*?)(?=关键数据：|重要观点：|$)/);
            if (coreMatch) core = coreMatch[1].trim();
          } else if (part.startsWith('关键数据：')) {
            const dataMatch = part.match(/关键数据：([^]*?)(?=核心内容：|重要观点：|$)/);
            if (dataMatch) keyData = dataMatch[1].trim();
          } else if (part.startsWith('重要观点：')) {
            const quotesMatch = part.match(/重要观点：([^]*?)(?=核心内容：|关键数据：|$)/);
            if (quotesMatch) {
              // 处理重要观点，可能包含多个引用
              const quotesText = quotesMatch[1].trim();
              const quoteLines = quotesText.split('\n').filter(line => line.trim());
              quoteLines.forEach(line => {
                line = line.trim();
                if (line.startsWith('"') && line.endsWith('"')) {
                  quotes.push(line.replace(/^"/, '').replace(/"$/, ''));
                } else if (line.includes('"')) {
                  // 提取引号中的内容
                  const matches = line.match(/"([^"]*)"/g);
                  if (matches) {
                    matches.forEach(match => quotes.push(match.replace(/"/g, '')));
                  }
                } else if (line.length > 0) {
                  quotes.push(line);
                }
              });
            }
          }
        }
        
        // 如果强制解析还是失败，直接使用原始内容作为核心内容
        if (!core && !keyData && quotes.length === 0) {
          core = trimmedContent;
        }
      } else if (trimmedContent.length > 50) {
        // 处理非结构化内容
        const paragraphs = trimmedContent.split('\n\n').filter(p => p.trim());
        const lines = trimmedContent.split('\n').filter(l => l.trim());
        
        // 如果第一段很短且后面有更长的段落，可能第一段是标题
        if (paragraphs.length > 1 && paragraphs[0].length < 100 && paragraphs[1].length > paragraphs[0].length) {
          core = paragraphs.slice(1).join('\n\n');
        } else if (lines.length > 1 && lines[0].length < 80 && lines.slice(1).join('\n').length > 50) {
          core = lines.slice(1).join('\n');
        } else {
          core = trimmedContent;
        }
      }
    }
    
    return { core, keyData, quotes };
  };

  return (
    <section id="hot-topics" className="section">
      <div className="section-header">
        <span className="section-icon">🔥</span>
        <h2 className="section-title">今日热点 TOP 3</h2>
      </div>
      
      <div className="hot-topics-grid">
        {data.map((topic, index) => {
          const parsed = parseContent(topic.content);
          
          return (
            <div key={index} className="hot-topic-card">
              <div className="hot-topic-header">
                <div className="hot-topic-number">{index + 1}</div>
                <h3 className="hot-topic-title" dangerouslySetInnerHTML={renderHtml(topic.title)}></h3>
              </div>
              
              {/* 核心内容 */}
              {parsed.core && (
                <div className="topic-section">
                  <div className="section-label">
                    <span className="section-icon">🎯</span>
                    <span>核心内容</span>
                  </div>
                  <p className="section-content" dangerouslySetInnerHTML={renderHtml(parsed.core)}></p>
                </div>
              )}
              
              {/* 关键数据 */}
              {parsed.keyData && (
                <div className="topic-section">
                  <div className="section-label">
                    <span className="section-icon">📊</span>
                    <span>关键数据</span>
                  </div>
                  <p className="section-content" dangerouslySetInnerHTML={renderHtml(parsed.keyData)}></p>
                </div>
              )}
              
              {/* 重要观点/金句 */}
              {parsed.quotes && parsed.quotes.length > 0 && (
                <div className="topic-section">
                  <div className="section-label">
                    <span className="section-icon">💬</span>
                    <span>重要观点</span>
                  </div>
                  <div className="quotes-container">
                    {parsed.quotes.map((quote, quoteIndex) => (
                      <div key={quoteIndex} className="topic-quote">
                        <span className="quote-icon">💬</span>
                        <span className="quote-text">"{quote}"</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              
              {/* 如果没有结构化内容，显示原始内容 */}
              {!parsed.core && !parsed.keyData && parsed.quotes.length === 0 && topic.content && (
                <div className="topic-section">
                  <p className="hot-topic-content" dangerouslySetInnerHTML={renderHtml(topic.content)}></p>
                </div>
              )}
              
              <div className="hot-topic-meta">
                {topic.source && (
                  <span className="hot-topic-meta-item">
                    <span className="meta-icon">🔗</span>
                    <span>
                      {typeof topic.source === 'string' 
                        ? topic.source 
                        : topic.source.name + (topic.source.author ? ` - ${topic.source.author}` : '')}
                    </span>
                  </span>
                )}
                {topic.tools && (
                  <span className="hot-topic-meta-item">
                    <span className="meta-icon">🛠</span>
                    <span>{topic.tools}</span>
                  </span>
                )}
                {topic.insight && (
                  <div className="topic-insight-wrapper">
                    <button 
                      className="insight-toggle"
                      onClick={() => toggleInsight(index)}
                    >
                      <span className="toggle-icon">💡</span>
                      <span className="toggle-text">
                        {expandedInsights.has(index) ? '收起洞察' : '展开洞察'}
                      </span>
                      <span className="toggle-arrow">
                        {expandedInsights.has(index) ? '▲' : '▼'}
                      </span>
                    </button>
                    {expandedInsights.has(index) && (
                      <div className="topic-insight">
                        <span>{topic.insight}</span>
                      </div>
                    )}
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
          border-radius: 24px;
          padding: 40px;
          margin-bottom: 32px;
          border: 1px solid rgba(0, 0, 0, 0.06);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
          scroll-margin-top: 90px;
          transition: all 0.3s ease;
          position: relative;
        }

        .section:hover {
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
          transform: translateY(-2px);
        }

        .section-header {
          display: flex;
          align-items: center;
          gap: 16px;
          margin-bottom: 32px;
          padding-bottom: 24px;
          border-bottom: 2px solid #f0f0f0;
        }

        .section-icon {
          font-size: 24px;
        }

        .section-title {
          font-size: 24px;
          font-weight: 700;
          color: #222222;
          flex: 1;
          letter-spacing: -0.5px;
        }

        .hot-topics-grid {
          display: grid;
          gap: 20px;
        }

        .hot-topic-card {
          background: #fafafa;
          border-radius: 16px;
          padding: 28px;
          border: 1px solid rgba(0, 0, 0, 0.04);
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.04);
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          cursor: pointer;
          position: relative;
        }


        .hot-topic-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.12);
          border-color: rgba(0, 169, 104, 0.2);
        }


        .hot-topic-card:active {
          transform: translateY(0);
        }

        .hot-topic-header {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          margin-bottom: 12px;
        }

        .hot-topic-number {
          width: 32px;
          height: 32px;
          background: linear-gradient(135deg, #00a968 0%, #00c97a 100%);
          color: white;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 16px;
          flex-shrink: 0;
          box-shadow: 0 3px 8px rgba(0, 169, 104, 0.3);
        }

        .hot-topic-title {
          font-size: 16px;
          font-weight: 600;
          color: #212121;
          line-height: 1.4;
        }

        .hot-topic-content {
          font-size: 15px;
          color: #333333;
          line-height: 1.7;
          margin-bottom: 20px;
          font-weight: 400;
        }

        .topic-items {
          margin-bottom: 16px;
        }

        .topic-item {
          display: flex;
          align-items: flex-start;
          gap: 8px;
          margin-bottom: 8px;
          padding-left: 4px;
        }

        .item-bullet {
          color: #00a968;
          font-weight: 600;
          font-size: 16px;
          line-height: 1.5;
          flex-shrink: 0;
          margin-top: 1px;
        }

        .item-text {
          font-size: 14px;
          color: #333333;
          line-height: 1.5;
          flex: 1;
        }

        .topic-section {
          margin-bottom: 16px;
        }

        .section-label {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 12px;
          font-weight: 600;
          color: #666666;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-bottom: 8px;
        }

        .section-icon {
          font-size: 14px;
        }

        .section-content {
          font-size: 14px;
          color: #333333;
          line-height: 1.6;
          margin: 0;
        }

        .quotes-container {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .topic-quote {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          padding: 12px 16px;
          background: rgba(0, 169, 104, 0.08);
          border-radius: 12px;
          border-left: 3px solid #00a968;
          margin-bottom: 16px;
        }

        .quote-icon {
          font-size: 16px;
          margin-top: 2px;
          flex-shrink: 0;
        }

        .quote-text {
          font-size: 14px;
          color: #333333;
          line-height: 1.5;
          font-style: italic;
        }

        .hot-topic-meta {
          display: flex;
          flex-direction: column;
          gap: 8px;
          font-size: 13px;
          color: #9e9e9e;
        }

        .hot-topic-meta-item {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .meta-icon {
          font-size: 14px;
        }

        .topic-insight-wrapper {
          margin-top: 12px;
        }

        .insight-toggle {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 8px 12px;
          background: transparent;
          border: 1px solid #e0e0e0;
          border-radius: 8px;
          font-size: 13px;
          color: #666666;
          cursor: pointer;
          transition: all 0.2s ease;
          width: 100%;
          text-align: left;
        }

        .insight-toggle:hover {
          background: #f5f5f5;
          border-color: #00a968;
          color: #00a968;
        }

        .toggle-icon {
          font-size: 14px;
        }

        .toggle-text {
          flex: 1;
          font-weight: 500;
        }

        .toggle-arrow {
          font-size: 12px;
          color: #999999;
        }

        .topic-insight {
          margin-top: 8px;
          padding: 12px 16px;
          background: rgba(0, 169, 104, 0.08);
          border-radius: 10px;
          border-left: 3px solid #00a968;
          font-size: 14px;
          color: #333333;
          line-height: 1.6;
          animation: slideDown 0.3s ease;
        }

        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (max-width: 768px) {
          .hot-topic-card {
            padding: 16px;
          }

          .hot-topic-title {
            font-size: 16px;
          }

          .hot-topic-content {
            font-size: 14px;
          }

          .hot-topic-meta {
            font-size: 12px;
          }
        }
      `}</style>
    </section>
  );
}