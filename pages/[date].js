import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import fs from 'fs';
import path from 'path';
import Layout from '../components/Layout';
import HotTopics from '../components/HotTopics';
import ToolNews from '../components/ToolNews';
import Practice from '../components/Practice';
import Industry from '../components/Industry';
import QA from '../components/QA';
import RiskWarning from '../components/RiskWarning';
import PriceInfoSimple from '../components/PriceInfoSimple';
import LinkedContentNotice from '../components/LinkedContentNotice';

export default function DailyReport({ reportData, availableDates, error }) {
  const router = useRouter();
  const { date } = router.query;
  const [activeSection, setActiveSection] = useState('');

  // 键盘快捷键支持
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        const currentIndex = availableDates.findIndex(d => d.date === date);
        if (e.key === 'ArrowLeft' && currentIndex > 0) {
          router.push(`/${availableDates[currentIndex - 1].date}`);
        } else if (e.key === 'ArrowRight' && currentIndex < availableDates.length - 1) {
          router.push(`/${availableDates[currentIndex + 1].date}`);
        }
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [date, availableDates, router]);

  if (error) {
    return (
      <Layout availableDates={availableDates}>
        <div className="error-container">
          <h1>😕 找不到该日期的日报</h1>
          <p>请选择其他日期查看</p>
        </div>
      </Layout>
    );
  }

  if (!reportData) {
    return (
      <Layout availableDates={availableDates}>
        <div className="loading">加载中...</div>
      </Layout>
    );
  }

  // 计算各板块的数量
  const getToolNewsCount = () => {
    if (Array.isArray(reportData.toolNews)) {
      return reportData.toolNews.length;
    }
    const newTools = reportData.toolNews?.newTools?.length || 0;
    const tips = reportData.toolNews?.tips?.length || 0;
    return newTools + tips;
  };

  const getIndustryCount = () => {
    if (Array.isArray(reportData.industry)) {
      return reportData.industry.length;
    }
    const companies = reportData.industry?.companies?.length || 0;
    const products = reportData.industry?.products?.length || 0;
    const revenue = reportData.industry?.revenue?.length || 0;
    return companies + products + revenue;
  };

  // 动态生成板块列表 - 基于实际数据
  const sectionIcons = {
    '今日热点 TOP 3': '🔥',
    '工具动态': '🛠️',
    '实战经验': '💡',
    '行业情报': '📊',
    '实用资源': '📚',
    '价格情报站': '💰',
    '热门问答': '💬',
    '风险提醒': '⚠️'
  };
  
  const sectionIds = {
    '今日热点 TOP 3': 'hot-topics',
    '工具动态': 'tools',
    '实战经验': 'practice',
    '行业情报': 'industry',
    '实用资源': 'resources',
    '价格情报站': 'pricing',
    '热门问答': 'qa',
    '风险提醒': 'risk-warning'
  };
  
  // 从 reportData.sections 动态生成
  const sections = [];
  
  // 优先使用 sections 数据（新格式）
  if (reportData.sections) {
    Object.entries(reportData.sections).forEach(([sectionName, sectionData]) => {
      const count = sectionData?.parsed?.length || 0;
      // 只添加有内容的板块
      if (count > 0) {
        sections.push({
          id: sectionIds[sectionName] || sectionName.toLowerCase().replace(/\s+/g, '-'),
          icon: sectionIcons[sectionName] || '📄',
          title: sectionName,
          count: count
        });
      }
    });
  }
  
  // 如果没有sections数据，回退到旧格式
  if (sections.length === 0) {
    const fallbackSections = [
      { id: 'hot-topics', icon: '🔥', title: '今日热点 TOP 3', count: reportData.hotTopics?.length || 0 },
      { id: 'tools', icon: '🛠', title: '工具动态', count: getToolNewsCount() },
      { id: 'practice', icon: '💡', title: '实战经验', count: reportData.practice?.length || 0 },
      { id: 'industry', icon: '📊', title: '行业情报', count: getIndustryCount() },
      { id: 'resources', icon: '💎', title: '实用资源', count: reportData.resources?.length || 0 },
      { id: 'pricing', icon: '💰', title: '价格情报站', count: reportData.pricing?.length || 0 },
      { id: 'qa', icon: '💬', title: '热门问答', count: reportData.qa?.length || 0 },
      { id: 'risk-warning', icon: '⚠️', title: '风险提醒', count: reportData.riskWarning?.length || 0 }
    ];
    // 只添加有内容的板块
    fallbackSections.forEach(section => {
      if (section.count > 0) {
        sections.push(section);
      }
    });
  }

  return (
    <Layout 
      availableDates={availableDates} 
      currentDate={date}
      sections={sections}
      activeSection={activeSection}
      onSectionChange={setActiveSection}
    >
      <div className="content">
        {/* 检查是否是链接内容 */}
        {reportData.linkedContent && (
          <LinkedContentNotice 
            mainDate={reportData.linkedContent}
            dateRange={reportData.dateRange || date}
          />
        )}
        
        {/* 今日热点 TOP 3 */}
        <HotTopics data={reportData.hotTopics} />

        {/* 工具动态 */}
        <ToolNews data={reportData.toolNews} />

        {/* 实战经验 */}
        <Practice data={reportData.practice} />

        {/* 行业情报 */}
        <Industry data={reportData.industry} />

        {/* 实用资源 */}
        <div className="section" id="resources">
          <div className="section-header">
            <div className="section-icon">💎</div>
            <h2 className="section-title">实用资源</h2>
          </div>
          <div className="section-content">
            {reportData.resources && reportData.resources.length > 0 ? (
              reportData.resources.map((resource, index) => (
                <div key={index} className="resource-item">
                  <h4 className="resource-title">{resource.title}</h4>
                  <div className="resource-content" dangerouslySetInnerHTML={{ 
                    __html: resource.content.replace(/\n/g, '<br/>') 
                  }} />
                </div>
              ))
            ) : (
              <div className="empty-state">暂无实用资源</div>
            )}
          </div>
        </div>

        {/* 价格情报站 */}
        <PriceInfoSimple data={reportData.pricingData && reportData.pricingData.length > 0 ? reportData.pricingData : reportData.pricing} />

        {/* 热门问答 */}
        <QA data={reportData.qa} />

        {/* 风险提醒 */}
        <RiskWarning data={reportData.riskWarning} />
      </div>

      <style jsx>{`
        .content {
          flex: 1;
          min-width: 0;
        }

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

        .highlights-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .highlight-item {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          padding: 12px;
          background: #f3f4f6;
          border-radius: 8px;
          font-size: 15px;
          color: #4b5563;
          line-height: 1.5;
          transition: all 0.2s ease;
        }

        .highlight-item:hover {
          background: #f8f9fa;
          transform: translateX(4px);
        }

        .highlight-bullet {
          color: #579d8d;
          font-weight: 700;
          flex-shrink: 0;
        }

        .error-container, .loading {
          text-align: center;
          padding: 80px 20px;
          color: #6b7280;
        }

        .error-container h1 {
          font-size: 48px;
          margin-bottom: 20px;
        }

        .resource-item, .pricing-item {
          background: #f8f9fa;
          border-radius: 8px;
          padding: 16px;
          margin-bottom: 12px;
          border-left: 4px solid #579d8d;
        }

        .resource-title {
          font-size: 16px;
          font-weight: 600;
          color: #111827;
          margin-bottom: 8px;
        }

        .resource-content, .pricing-content {
          font-size: 15px;
          line-height: 1.6;
          color: #374151;
        }
        
        /* 价格情报站表格容器 */
        .pricing-item {
          overflow-x: auto;
          margin: 0 -8px;
          padding: 0 8px;
        }
        
        .pricing-table {
          width: 100%;
          min-width: 600px;
          border-collapse: collapse;
          margin: 16px 0;
          font-size: 14px;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
          border-radius: 8px;
          overflow: hidden;
        }
        
        .pricing-table th {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          font-weight: 600;
          padding: 14px 16px;
          text-align: left;
          white-space: nowrap;
          font-size: 13px;
          letter-spacing: 0.5px;
          text-transform: uppercase;
        }
        
        .pricing-table th:first-child {
          min-width: 100px;
          width: 15%;
        }
        
        .pricing-table th:nth-child(2) {
          min-width: 80px;
          width: 12%;
        }
        
        .pricing-table th:nth-child(3),
        .pricing-table th:nth-child(4) {
          min-width: 150px;
          width: 25%;
        }
        
        .pricing-table th:last-child {
          min-width: 180px;
          width: 23%;
        }
        
        .pricing-table td {
          padding: 16px;
          border-bottom: 1px solid #e5e7eb;
          color: #374151;
          vertical-align: top;
          line-height: 1.6;
        }
        
        .pricing-table td:first-child {
          font-weight: 600;
          color: #111827;
          background: #f9fafb;
        }
        
        .pricing-table td:nth-child(2) {
          font-weight: 500;
          color: #059669;
          white-space: nowrap;
        }
        
        .pricing-table tbody tr:last-child td {
          border-bottom: none;
        }
        
        .pricing-table tbody tr:hover {
          background: #f3f4f6;
          transition: background 0.2s ease;
        }
        
        .pricing-table tbody tr:hover td:first-child {
          background: #e5e7eb;
        }
        
        /* 移动端优化 */
        @media (max-width: 768px) {
          .pricing-item {
            margin: 0 -20px;
            padding: 0 20px;
          }
          
          .pricing-table {
            font-size: 12px;
            min-width: 500px;
          }
          
          .pricing-table th {
            padding: 10px 12px;
            font-size: 11px;
          }
          
          .pricing-table td {
            padding: 12px;
            font-size: 12px;
          }
        }
        
        /* 滚动条样式 */
        .pricing-item::-webkit-scrollbar {
          height: 6px;
        }
        
        .pricing-item::-webkit-scrollbar-track {
          background: #f1f1f1;
          border-radius: 3px;
        }
        
        .pricing-item::-webkit-scrollbar-thumb {
          background: #888;
          border-radius: 3px;
        }
        
        .pricing-item::-webkit-scrollbar-thumb:hover {
          background: #555;
        }
        
        .pricing-content h3 {
          font-size: 16px;
          font-weight: 600;
          color: #111827;
          margin-bottom: 12px;
        }

        .empty-state {
          text-align: center;
          color: #9ca3af;
          font-style: italic;
          padding: 40px 20px;
        }
      `}</style>
    </Layout>
  );
}

// 服务端渲染 - 获取静态路径
export async function getStaticPaths() {
  const dataDir = path.join(process.cwd(), 'data');
  let paths = [];

  try {
    const indexPath = path.join(dataDir, 'index.json');
    const indexData = JSON.parse(fs.readFileSync(indexPath, 'utf8'));
    
    paths = indexData.reports.map(report => ({
      params: { date: report.date }
    }));
  } catch (error) {
    console.error('Error reading index.json:', error);
  }

  return {
    paths,
    fallback: false // 静态导出模式只支持预定义路径
  };
}

// 数据转换函数 - 适配新的8版块结构
function transformReportData(rawData) {
  if (!rawData || !rawData.sections) {
    return null;
  }

  const sections = rawData.sections;
  
  // 提取今日热点 TOP 3
  const hotTopics = extractHotTopicsData(sections['今日热点 TOP 3']);
  
  // 提取工具动态 - 使用专门的解析函数
  const toolNews = extractToolNewsData(sections['工具动态']);
  
  // 提取实战经验 - 使用专门的解析函数
  const practice = extractPracticeData(sections['实战经验']);
  
  // 提取行业情报 - 使用专门的解析函数
  const industry = extractIndustryData(sections['行业情报']);
  
  // 提取实用资源 - 使用专门的解析函数
  let resources = extractResourcesData(sections['实用资源']);
  
  // 检查是否有额外的资源相关section（如8月5日的情况）
  Object.keys(sections).forEach(key => {
    if (key.startsWith('资源名称：') && sections[key]) {
      // 这是一个被错误分离的资源项
      const resourceData = {
        title: key.replace('资源名称：', '').trim(),
        content: sections[key].raw || '',
        core: sections[key].raw || '',
        type: 'doc',
        source: null,
        items: []
      };
      
      // 如果有parsed数据，使用parsed数据
      if (sections[key].parsed && Array.isArray(sections[key].parsed)) {
        const contentParts = sections[key].parsed
          .map(item => item.text || item.content || '')
          .filter(text => text);
        if (contentParts.length > 0) {
          resourceData.content = contentParts.join('\n');
          resourceData.core = contentParts[0];
        }
      }
      
      resources.push(resourceData);
    }
  });
  
  // 提取价格情报站
  const pricing = extractPricingData(sections['价格情报站']);
  // 保存原始parsed数据用于小板块展示
  const pricingData = sections['价格情报站']?.parsed || [];
  
  // 提取热门问答 - 直接使用parsed数据
  let qa = [];
  if (sections['热门问答']?.parsed && Array.isArray(sections['热门问答'].parsed)) {
    // 如果parsed已经是正确格式（包含question和answer），直接使用
    if (sections['热门问答'].parsed[0]?.question) {
      qa = sections['热门问答'].parsed;
    } else {
      // 否则进行格式转换
      qa = sections['热门问答'].parsed.map(item => ({
        question: item.question || item.title || item.text,
        answer: item.answer || item.content || '',
        source: item.source || null
      }));
    }
  } else if (sections['热门问答']?.raw) {
    // 如果只有raw数据，尝试解析
    const qaData = extractSectionData(sections['热门问答']);
    qa = qaData.map(item => ({
      question: item.title,
      answer: item.content,
      source: item.source || ''
    }));
  }
  
  // 提取风险提醒 - 转换为组件期望的格式
  const riskWarningData = extractSectionData(sections['风险提醒']);
  const riskWarning = riskWarningData.map(item => ({
    title: item.title,
    description: item.content,
    severity: 'medium',
    type: item.title,
    content: item.content
  }));

  return {
    date: rawData.date,
    title: rawData.title || '',
    description: rawData.description || rawData.summary || '',
    hotTopics,
    toolNews,
    practice,
    industry,
    resources,
    pricing,
    pricingData,  // 添加原始数据用于小板块展示
    qa,
    riskWarning
  };
}

// 专门处理工具动态的函数
function extractToolNewsData(sectionData) {
  if (!sectionData) return { newTools: [], tips: [] };
  
  // 检查是否已经是解析后的格式（如2025-07-30的数据）
  if (sectionData.newTools !== undefined || sectionData.tips !== undefined) {
    return {
      newTools: sectionData.newTools || [],
      tips: sectionData.tips || []
    };
  }
  
  const result = { newTools: [], tips: [] };
  
  // 如果有parsed数据，先尝试解析section格式（优先级最高）
  if (sectionData.parsed && Array.isArray(sectionData.parsed)) {
    // 检查是否为section格式（如7月29日的数据）
    for (let section of sectionData.parsed) {
      if (section.type === 'section') {
        // 处理section格式的数据
        if (section.items && Array.isArray(section.items)) {
          for (let item of section.items) {
            if (item.type === 'tool') {
              // 直接使用已解析好的tool对象
              const tool = {
                name: item.name || '未知工具',
                description: item.description || '',
                usage: item.usage || '',
                highlight: item.highlight || '',
                feedback: item.feedback || [],
                category: item.category || 'general'
              };
              
              // 根据section标题决定放入哪个分类
              if (section.title && section.title.includes('技巧')) {
                result.tips.push({
                  title: tool.name,
                  content: tool.description,
                  solutions: tool.feedback.map(f => ({ method: '用户反馈', description: f }))
                });
              } else {
                result.newTools.push(tool);
              }
            } else if (item.type === 'trend') {
              // 处理趋势类型的内容
              const trend = {
                name: item.title || '工具趋势',
                description: item.description || '',
                combinations: item.combinations || [],
                feedback: item.feedback || [],
                category: 'trend'
              };
              result.newTools.push(trend);
            } else if (item.type === 'problem-solution') {
              // 处理问题解决类型的内容
              const tip = {
                title: item.problem || '技术问题',
                content: item.process || '',
                solutions: []
              };
              
              // 将solution和insight组合成solutions数组
              if (item.solution) {
                tip.solutions.push({
                  method: '最终方案',
                  description: item.solution
                });
              }
              
              if (item.insight) {
                tip.solutions.push({
                  method: '知识点',
                  description: item.insight
                });
              }
              
              result.tips.push(tip);
            }
          }
        }
      }
    }
    
    // 如果section格式解析成功，直接返回
    if (result.newTools.length > 0 || result.tips.length > 0) {
      return result;
    }
    
    // 如果不是section格式，尝试解析topic格式（如7月21日的数据）
    let currentTool = null;
    let currentProblem = null;
    let isInMigrationSection = false; // 标记是否在工具对比与迁移板块
    let isInTipsSection = false; // 标记是否在实用技巧板块
    
    for (let section of sectionData.parsed) {
      if (section.type === 'topic') {
        const title = section.title;
        
        // 检查是否进入了特定的二级板块
        if (title === '工具对比与迁移') {
          isInMigrationSection = true;
          isInTipsSection = false;
          continue;
        } else if (title === '实用技巧与问题解决') {
          isInMigrationSection = false;
          isInTipsSection = true;
          continue;
        } else if (title === '新工具/新功能') {
          isInMigrationSection = false;
          isInTipsSection = false;
          continue;
        }
        
        // 跳过纯标题项（没有实际内容的项）
        if (!section.items || section.items.length === 0) {
          continue;
        }
        
        // 检查是否是问题解决格式（8月5日的格式）或在实用技巧板块
        if (title.startsWith('问题：') || isInTipsSection) {
          const problem = {
            title: title.replace('问题：', '').trim(),
            content: '',
            solutions: []
          };
          
          // 解析问题的详细内容
          if (section.items) {
            for (let item of section.items) {
              if (item.type === 'list' && item.text) {
                const text = item.text;
                if (text.startsWith('解决过程：')) {
                  problem.content = text.replace('解决过程：', '').trim();
                } else if (text.startsWith('最终方案：')) {
                  problem.solutions.push({
                    method: '最终方案',
                    description: text.replace('最终方案：', '').trim()
                  });
                } else if (text.startsWith('知识点：')) {
                  problem.solutions.push({
                    method: '知识点',
                    description: text.replace('知识点：', '').trim()
                  });
                } else if (text.startsWith('物理隔离：')) {
                  problem.solutions.push({
                    method: '物理隔离',
                    description: text.replace('物理隔离：', '').trim()
                  });
                } else if (text.startsWith('主动重置：')) {
                  problem.solutions.push({
                    method: '主动重置',
                    description: text.replace('主动重置：', '').trim()
                  });
                } else if (!problem.content && text.length > 10) {
                  // 如果没有明确的解决过程，使用第一个有意义的文本
                  problem.content = text;
                }
              }
            }
          }
          
          result.tips.push(problem);
        }
        // 检查是否是工具对比与迁移内容（如Cursor → Claude Code）
        else if (isInMigrationSection || title.includes('→')) {
          const migration = {
            title: title.trim(),
            content: '',
            solutions: []
          };
          
          // 解析迁移内容
          if (section.items) {
            for (let item of section.items) {
              if (item.type === 'list' && item.text) {
                const text = item.text;
                if (text.startsWith('迁移原因：')) {
                  migration.content = text.replace('迁移原因：', '').trim();
                } else if (text.startsWith('具体数据：')) {
                  migration.solutions.push({
                    method: '具体数据',
                    description: text.replace('具体数据：', '').trim()
                  });
                } else if (text.startsWith('解决方案：')) {
                  migration.solutions.push({
                    method: '解决方案',
                    description: text.replace('解决方案：', '').trim()
                  });
                } else if (!migration.content && text.length > 10) {
                  migration.content = text;
                }
              }
            }
          }
          
          // 将迁移内容作为tips添加
          if (migration.content || migration.solutions.length > 0) {
            result.tips.push(migration);
          }
        }
        // 检查是否是工具名称（包含**标记或是明确的工具名）
        else if (title.includes('**') || isToolNameInTitle(title)) {
          // 保存前一个工具
          if (currentTool && currentTool.name) {
            result.newTools.push(currentTool);
          }
          
          // 开始新工具
          const toolName = title.replace(/\*\*/g, '').trim();
          currentTool = {
            name: toolName,
            description: '',
            usage: '',
            highlight: '',
            feedback: [],
            category: 'general'
          };
          
          // 解析工具的属性
          if (section.items) {
            for (let item of section.items) {
              if (item.type === 'list' && item.text) {
                const text = item.text;
                if (text.startsWith('功能：') || text.includes('功能定位')) {
                  currentTool.description = text.replace(/^(功能：|.*功能定位.*：)/, '').trim();
                } else if (text.startsWith('亮点：') || text.includes('核心特点') || text.includes('关键数据')) {
                  currentTool.highlight = text.replace(/^(亮点：|.*特点.*：|.*数据.*：)/, '').trim();
                } else if (text.startsWith('使用方法：')) {
                  currentTool.usage = text.replace('使用方法：', '').trim();
                } else if (text.includes('用户反馈') || text.startsWith('正面：') || text.startsWith('负面：')) {
                  if (!currentTool.feedback) currentTool.feedback = [];
                  currentTool.feedback.push(text.replace(/^(正面：|负面：|.*反馈.*：)/, '').trim());
                } else if (!currentTool.description && text.length > 10) {
                  // 如果没有明确的描述，使用第一个有意义的文本作为描述
                  currentTool.description = text;
                }
              }
            }
          }
        }
      }
    }
    
    // 添加最后一个工具
    if (currentTool && currentTool.name) {
      result.newTools.push(currentTool);
    }
    
    // 如果topic格式解析成功，直接返回
    if (result.newTools.length > 0) {
      return result;
    }
    
    // 检查是否为直接tool格式（如7月14-17日的数据）
    for (let item of sectionData.parsed) {
      if (item.type === 'tool') {
        const tool = {
          name: item.name || '未知工具',
          description: item.description || '',
          usage: item.usage || '',
          highlight: item.highlight || '',
          feedback: item.feedback || [],
          category: item.category || 'general'
        };
        result.newTools.push(tool);
      }
    }
    
    // 如果直接tool格式解析成功，直接返回
    if (result.newTools.length > 0) {
      return result;
    }
  }
  
  // 处理原始文本数据或错误的parsed数据
  let rawContent = '';
  if (sectionData.raw) {
    rawContent = sectionData.raw;
  } else if (sectionData.parsed && Array.isArray(sectionData.parsed)) {
    // 如果parsed是text数组，重新组装成原始文本
    rawContent = sectionData.parsed.map(item => item.text || item.title || '').join('\n');
  }
  
  if (!rawContent) return result;
  
  // 智能解析原始文本
  const lines = rawContent.split('\n').map(line => line.trim()).filter(line => line);
  let currentTool = null;
  let currentSection = '';
  
  for (let line of lines) {
    // 跳过段落标题
    if (line.startsWith('- ') && (line.includes('新工具') || line.includes('工具对比') || line.includes('实用技巧'))) {
      currentSection = line;
      continue;
    }
    
    // 识别工具名称（一般是单独一行，不以特殊字符开头）
    if (isToolName(line)) {
      // 保存前一个工具
      if (currentTool && currentTool.name) {
        result.newTools.push(currentTool);
      }
      
      // 开始新工具
      currentTool = {
        name: line,
        description: '',
        usage: '',
        highlight: '',
        feedback: [],
        category: 'general'
      };
    } else if (currentTool) {
      // 解析工具属性
      if (line.startsWith('功能：')) {
        currentTool.description = line.replace('功能：', '').trim();
      } else if (line.startsWith('亮点：')) {
        currentTool.highlight = line.replace('亮点：', '').trim();
      } else if (line.startsWith('使用方法：')) {
        currentTool.usage = line.replace('使用方法：', '').trim();
      } else if (line.startsWith('用户反馈：')) {
        // 开始收集用户反馈
        continue;
      } else if (line.startsWith('正面：') || line.startsWith('负面：')) {
        // 解析用户反馈
        const feedback = line.replace(/^(正面：|负面：)/, '').trim();
        if (feedback) {
          currentTool.feedback.push(feedback);
        }
      } else if (line.startsWith('"') || line.includes('"') && line.length > 10) {
        // 直接的用户反馈引用
        const cleanFeedback = line.replace(/^"/, '').replace(/"$/, '').trim();
        if (cleanFeedback) {
          currentTool.feedback.push(cleanFeedback);
        }
      }
    }
  }
  
  // 添加最后一个工具
  if (currentTool && currentTool.name && !isCommonWord(currentTool.name)) {
    result.newTools.push(currentTool);
  }
  
  return result;
}

// 辅助函数：判断是否为工具名称
function isToolName(line) {
  // 工具名称特征：
  // 1. 不以常见前缀开头
  // 2. 长度适中（3-50字符）
  // 3. 包含英文字母或是专有名词
  if (!line || line.length < 3 || line.length > 50) return false;
  
  // 排除常见的非工具名称行
  const excludePatterns = [
    /^功能：/, /^亮点：/, /^使用方法：/, /^用户反馈：/, /^正面：/, /^负面：/,
    /^获取：/, /^来源：/, /^迁移原因：/, /^性能问题：/, /^高昂消耗：/,
    /^可用性：/, /^替代方案/, /^问题：/, /^解决过程：/, /^最终方案：/, /^知识点：/
  ];
  
  for (let pattern of excludePatterns) {
    if (pattern.test(line)) return false;
  }
  
  // 工具名称通常包含英文、数字或是专有词汇
  const hasToolFeatures = /[A-Za-z0-9]/.test(line) || 
                         line.includes('AI') || line.includes('Code') || 
                         line.includes('Agent') || line.includes('GPT') ||
                         line.includes('工具') || line.includes('平台');
  
  return hasToolFeatures;
}

// 辅助函数：判断是否为常见词汇（避免误识别）
function isCommonWord(name) {
  const commonWords = ['迁移原因', '性能问题', '高昂消耗', '可用性', '替代方案讨论', '知识点'];
  return commonWords.includes(name);
}

// 辅助函数：判断标题中是否包含工具名称
function isToolNameInTitle(title) {
  // 工具名称特征：包含常见的工具类词汇或特定格式
  const toolPatterns = [
    /[A-Za-z]+\s*(AI|Code|Agent|GPT|Bot|Tool|Platform|Service|API|SDK)/i,
    /^[A-Za-z][A-Za-z0-9\s]*$/,  // 英文名称
    /(工具|平台|插件|软件|应用|服务|系统)/,
    /^[A-Z][a-z]+\s*[A-Z][a-z]+/,  // 驼峰式命名
    /v\d+\.\d+/,  // 版本号
    /^\w+\.\w+/   // 域名格式
  ];
  
  return toolPatterns.some(pattern => pattern.test(title)) && 
         title.length > 2 && title.length < 100;
}

// 专门处理今日热点 TOP 3 的函数
function extractHotTopicsData(sectionData) {
  if (!sectionData) return [];
  
  const result = [];
  
  // 如果有parsed数据且格式正确，优先使用
  if (sectionData.parsed && Array.isArray(sectionData.parsed)) {
    // 检查是否有合理的热点数量（应该是3个左右，不是24个）
    if (sectionData.parsed.length <= 5) {
      const parsedTopics = sectionData.parsed.map(item => ({
        title: item.question || item.title || item.text || '热点标题',
        content: item.answer || item.content || item.text || item.description || '热点内容',
        source: item.source || null
      })).filter(topic => topic.title && topic.content);
      
      // 如果解析出的热点数量合理，直接返回
      if (parsedTopics.length > 0) {
        return parsedTopics;
      }
    }
  }
  
  // 使用raw数据，按照Q1、Q2、Q3等结构智能分割
  if (sectionData.raw) {
    const rawContent = sectionData.raw.trim();
    
    // 按照Q1:、Q2:、Q3:等标识符分割
    let topics = [];
    
    // 查找Q1:、Q2:、Q3:等模式
    const qPattern = /Q\d+[:：]/g;
    const matches = [...rawContent.matchAll(qPattern)];
    
    if (matches.length >= 1) {
      // 按照Q模式分割
      for (let i = 0; i < matches.length; i++) {
        const startPos = matches[i].index;
        
        // 找到下一个Q开头或者特殊分隔符（如🚨、📅、🌟等emoji）的位置
        let endPos = rawContent.length;
        if (i < matches.length - 1) {
          endPos = matches[i + 1].index;
        } else {
          // 查找特殊分隔符，如emoji开头的段落
          const specialSections = rawContent.substring(startPos).match(/\n\s*[🚨📅🌟⚠️💰📊🛠💡💎💬]/);
          if (specialSections) {
            endPos = startPos + specialSections.index;
          }
        }
        
        let topicContent = rawContent.substring(startPos, endPos).trim();
        
        // 进一步清理内容，移除尾部的空行和特殊符号
        topicContent = topicContent.replace(/\n\s*\n+$/, '').trim();
        
        if (topicContent) {
          const lines = topicContent.split('\n').filter(line => line.trim());
          let title = lines[0] ? lines[0].replace(/^Q\d+[:：]\s*/, '').trim() : `热点 ${i + 1}`;
          
          // 确保title不为空
          if (!title || title.length === 0) {
            title = `热点 ${i + 1}`;
          }
          
          topics.push({
            title: title,
            content: topicContent,
            source: null
          });
        }
      }
    } else {
      // 如果没有Q模式，按照双换行分割大段落，但只取前3个
      const sections = rawContent.split(/\n\s*\n/).filter(s => s.trim() && s.length > 50);
      const limitedSections = sections.slice(0, 3);
      
      limitedSections.forEach((section, index) => {
        const lines = section.split('\n').filter(line => line.trim());
        const firstLine = lines[0] ? lines[0].trim() : `热点 ${index + 1}`;
        
        // 清理标题，移除特殊前缀
        let title = firstLine.replace(/^[^a-zA-Z\u4e00-\u9fa5]*/, '').trim();
        if (!title || title.length === 0) {
          title = `热点 ${index + 1}`;
        }
        
        topics.push({
          title: title,
          content: section.trim() || '热点内容',
          source: null
        });
      });
    }
    
    result.push(...topics);
  }
  
  // 如果仍然没有合理的结果，返回3个空的占位符
  if (result.length === 0) {
    return [
      { title: '热点 1', content: '暂无内容', source: null },
      { title: '热点 2', content: '暂无内容', source: null },
      { title: '热点 3', content: '暂无内容', source: null }
    ];
  }
  
  // 确保最多返回3个热点
  return result.slice(0, 3);
}

// 专门处理实战经验的函数
function extractPracticeData(sectionData) {
  if (!sectionData) return [];
  
  const result = [];
  
  // 如果有parsed数据，处理嵌套的section结构
  if (sectionData.parsed && Array.isArray(sectionData.parsed)) {
    // 首先检查是否有正确的section结构
    const hasValidSections = sectionData.parsed.some(section => 
      section.type === 'section' && section.cases && Array.isArray(section.cases)
    );
    
    if (hasValidSections) {
      // 处理正确的section结构
      sectionData.parsed.forEach(section => {
        if (section.type === 'section' && section.cases && Array.isArray(section.cases)) {
          // 处理技术实践或商业案例
          section.cases.forEach(caseItem => {
            // 智能解析insight字段
            let parsedInsights = '';
            let parsedLearnings = '';
            let parsedMethod = caseItem.method || '';
            
            if (caseItem.insight) {
              const insightText = caseItem.insight;
              
              // 解析实现方法
              const methodMatch = insightText.match(/实现方法[：:]([\s\S]*?)(?=可复用经验|可借鉴点|$)/);
              if (methodMatch && !parsedMethod) {
                parsedMethod = methodMatch[1].trim();
              }
              
              // 解析关键数据与成功要素
              const keyDataMatch = insightText.match(/关键数据与成功要素[：:]([\s\S]*?)(?=可借鉴点|可复用经验|$)/);
              if (keyDataMatch && !caseItem.data) {
                // 如果原本没有data字段，将关键数据内容作为method显示
                if (!parsedMethod) {
                  parsedMethod = keyDataMatch[1].trim();
                }
              }
              
              // 解析关键数据（单独）
              const keyDataSimpleMatch = insightText.match(/关键数据[：:]([\s\S]*?)(?=成功要素|可借鉴点|可复用经验|$)/);
              if (keyDataSimpleMatch && !caseItem.data && !parsedMethod) {
                parsedMethod = keyDataSimpleMatch[1].trim();
              }
              
              // 解析成功要素
              const successMatch = insightText.match(/成功要素[：:]([\s\S]*?)(?=可借鉴点|可复用经验|$)/);
              if (successMatch && !caseItem.factors) {
                // 如果原本没有factors字段，可以考虑添加
                if (!parsedMethod && !keyDataMatch) {
                  parsedMethod = successMatch[1].trim();
                }
              }
              
              // 解析可复用经验
              const insightsMatch = insightText.match(/可复用经验[：:]([\s\S]*?)(?=可借鉴点|$)/);
              if (insightsMatch) {
                parsedInsights = insightsMatch[1].trim();
              }
              
              // 解析可借鉴点
              const learningsMatch = insightText.match(/可借鉴点[：:]([\s\S]*?)$/);
              if (learningsMatch) {
                parsedLearnings = learningsMatch[1].trim();
              }
              
              // 如果没有明确的分段，根据section类型判断
              if (!parsedInsights && !parsedLearnings) {
                if (section.title === '技术实践') {
                  // 技术实践通常有"可复用经验"
                  if (insightText.includes('可复用经验')) {
                    parsedInsights = insightText;
                  } else {
                    // 如果没有明确标记，将整个内容作为method
                    if (!parsedMethod) {
                      parsedMethod = insightText;
                    }
                  }
                } else if (section.title === '商业案例') {
                  // 商业案例通常有"可借鉴点"
                  if (insightText.includes('可借鉴点')) {
                    parsedLearnings = insightText;
                  } else if (insightText.includes('关键数据')) {
                    // 如果是关键数据相关内容，不重复显示
                    if (!caseItem.data) {
                      parsedLearnings = insightText;
                    }
                  } else {
                    // 默认作为可借鉴点
                    parsedLearnings = insightText;
                  }
                }
              }
            }
            
            const practiceItem = {
              title: caseItem.title || '',
              scene: caseItem.scene || '',
              method: parsedMethod,
              result: caseItem.result || '',
              effect: caseItem.effect || '',
              keyData: caseItem.data || '',
              successFactors: caseItem.factors || '',
              insights: parsedInsights,
              learnings: parsedLearnings,
              source: caseItem.source || null
            };
            
            // 如果某些字段缺失，尝试从其他字段补充
            if (!practiceItem.method && caseItem.resource) {
              practiceItem.method = `使用资源：${caseItem.resource}`;
            }
            
            result.push(practiceItem);
          });
        }
      });
    } else {
      // 处理text类型的数据
      let currentCase = null;
      let sectionTitle = '实战经验';
      
      sectionData.parsed.forEach(item => {
        if (item.type === 'text' && item.text) {
          const text = item.text.trim();
          
          // 检测section标题
          if (text === '技术实践' || text === '商业案例' || text === '实践案例') {
            sectionTitle = text;
            currentCase = null;
          }
          // 检测案例标题
          else if (text.match(/^案例名称[:：]|^项目\/产品[:：]|^案例[:：]/)) {
            if (currentCase) {
              result.push(currentCase);
            }
            currentCase = {
              title: text.replace(/^[^：:]+[:：]\s*/, '').trim(),
              method: '',
              insights: '',
              keyData: '',
              successFactors: '',
              source: item.source || null
            };
          }
          // 添加内容到当前案例
          else if (currentCase) {
            if (text.match(/^实现方法[:：]|^方法[:：]/)) {
              currentCase.method = text.replace(/^[^：:]+[:：]\s*/, '').trim();
            } else if (text.match(/^可复用经验[:：]|^可借鉴点[:：]/)) {
              currentCase.insights = text.replace(/^[^：:]+[:：]\s*/, '').trim();
            } else if (text.match(/^关键数据[:：]/)) {
              currentCase.keyData = text.replace(/^[^：:]+[:：]\s*/, '').trim();
            } else if (text.match(/^成功要素[:：]/)) {
              currentCase.successFactors = text.replace(/^[^：:]+[:：]\s*/, '').trim();
            } else if (text.match(/^应用场景[:：]/)) {
              currentCase.scene = text.replace(/^[^：:]+[:：]\s*/, '').trim();
            } else if (!text.match(/^[*#-]/) && text.length > 20) {
              // 如果是普通文本，添加到method
              if (!currentCase.method) {
                currentCase.method = text;
              } else if (!currentCase.insights) {
                currentCase.insights = text;
              }
            }
          }
          // 如果没有明确的案例结构，创建简单案例
          else if (!text.match(/^[*#-]/) && text.length > 50) {
            result.push({
              title: sectionTitle,
              method: text,
              insights: '',
              source: item.source || null
            });
          }
        }
      });
      
      // 添加最后一个案例
      if (currentCase) {
        result.push(currentCase);
      }
    }
  }
  
  // 如果没有parsed数据但有raw数据，使用通用解析
  if (result.length === 0 && sectionData.raw) {
    const sections = sectionData.raw.split(/技术实践|商业案例/).filter(s => s.trim());
    sections.forEach(section => {
      if (section.trim()) {
        const lines = section.split('\n').filter(line => line.trim());
        let currentCase = null;
        
        lines.forEach(line => {
          const trimmed = line.trim();
          if (trimmed.includes('案例名称：') || trimmed.includes('项目/产品：')) {
            if (currentCase) {
              result.push(currentCase);
            }
            currentCase = {
              title: trimmed.replace(/案例名称：|项目\/产品：/, '').trim(),
              method: '',
              insights: '',
              source: null
            };
          } else if (currentCase) {
            if (trimmed.includes('实现方法：')) {
              currentCase.method = trimmed.replace('实现方法：', '').trim();
            } else if (trimmed.includes('可复用经验：') || trimmed.includes('可借鉴点：')) {
              currentCase.insights = trimmed.replace(/可复用经验：|可借鉴点：/, '').trim();
            } else if (trimmed.includes('关键数据：')) {
              currentCase.keyData = trimmed.replace('关键数据：', '').trim();
            } else if (trimmed.includes('成功要素：')) {
              currentCase.successFactors = trimmed.replace('成功要素：', '').trim();
            }
          }
        });
        
        if (currentCase) {
          result.push(currentCase);
        }
      }
    });
  }
  
  return result;
}

// 通用的版块数据提取函数

function extractIndustryData(sectionData) {
  if (!sectionData) return {};
  
  const result = {
    companies: [],
    products: [],
    revenue: []
  };
  
  // 如果parsed是对象格式（新格式，包含companies, products, revenue）
  if (sectionData.parsed && typeof sectionData.parsed === 'object' && !Array.isArray(sectionData.parsed)) {
    return sectionData.parsed;
  }
  
  // 如果有parsed数据（数组格式）
  if (sectionData.parsed && Array.isArray(sectionData.parsed)) {
    // 检查是否是段落格式（如8月份数据）
    const isParagraphFormat = sectionData.parsed.every(item => item.type === 'paragraph' || item.type === 'text');
    
    if (isParagraphFormat) {
      // 处理段落格式的数据，将其转换为公司动态
      let currentCompany = null;
      let currentContent = [];
      
      sectionData.parsed.forEach((item, index) => {
        let text = item.text || '';
        
        // 移除markdown加粗标记
        text = text.replace(/\*\*(.*?)\*\*/g, '$1');
        
        // 跳过纯标题行
        if (text === '大公司动态与行业趋势' || text === '大公司动态' || text === '行业动态') {
          return;
        }
        
        // 检测公司名称行（包含冒号的行通常是公司名）
        if (text.includes('：') && !text.startsWith('影响分析：') && !text.startsWith('事件：')) {
          // 保存前一个公司的数据
          if (currentCompany && currentContent.length > 0) {
            result.companies.push({
              company: currentCompany,
              news: currentContent.join('\n'),
              action: 'general',
              source: null
            });
          }
          
          // 开始新的公司
          currentCompany = text.split('：')[0].trim();
          currentContent = [text.split('：').slice(1).join('：').trim()];
        } else if (currentCompany && text) {
          // 添加到当前公司的内容
          currentContent.push(text);
        }
      });
      
      // 保存最后一个公司的数据
      if (currentCompany && currentContent.length > 0) {
        result.companies.push({
          company: currentCompany,
          news: currentContent.join('\n'),
          action: 'general',
          source: null
        });
      }
      
      // 如果没有解析出任何公司数据，将所有内容作为一个整体
      if (result.companies.length === 0 && sectionData.parsed.length > 0) {
        const allContent = sectionData.parsed
          .filter(item => item.text && item.text !== '大公司动态与行业趋势')
          .map(item => item.text)
          .join('\n\n');
        
        if (allContent) {
          result.companies.push({
            company: '行业动态',
            news: allContent,
            action: 'general',
            source: null
          });
        }
      }
    } else {
      // 处理结构化数据（原有逻辑）
      sectionData.parsed.forEach(section => {
        if (section.type === 'section') {
          // 处理嵌套的items结构
          if (section.items && Array.isArray(section.items)) {
            section.items.forEach(item => {
              // 根据section标题分类
              if (section.title === '新品发布' || section.title === '产品发布') {
                result.products.push({
                  name: item.name || item.product || item.title || '',
                  description: [
                    item.features ? `功能特点：${item.features}` : '',
                    item.target ? `目标用户：${item.target}` : '',
                    item.pricing ? `定价策略：${item.pricing}` : ''
                  ].filter(Boolean).join('\n'),
                  source: item.source || section.source || null
                });
              } else if (section.title === '公司动态') {
                result.companies.push({
                  company: item.name || item.company || item.title || '',
                  news: item.content || item.description || item.news || '',
                  action: item.action || 'general',
                  source: item.source || section.source || null
                });
              } else if (section.title === '收入动态' || section.title === '财报数据') {
                result.revenue.push({
                  company: item.name || item.company || item.title || '',
                  data: item.content || item.data || item.description || '',
                  source: item.source || section.source || null
                });
              }
            });
          }
        } else if (section.type === 'item') {
          // 处理item类型（如2025-07-30的数据）
          const titleText = section.title || section.text || '';
          const contentText = section.content || section.description || '';
          
          // 跳过纯标题项
          if (titleText === '大公司动态' || titleText === '新品发布' || titleText === '收入动态') {
            // 这些是分类标题，跳过
            return;
          }
          
          // 智能分类内容
          if (titleText.includes('Anthropic') || titleText.includes('Google') || titleText.includes('Microsoft') || 
              titleText.includes('影响分析') || titleText.includes('动态')) {
            // 公司动态相关
            const parts = titleText.split('：');
            const companyName = parts[0] || '公司动态';
            const newsContent = contentText || titleText; // 如果content为空，使用title作为内容
            
            result.companies.push({
              company: companyName,
              news: newsContent,
              action: 'general',
              source: section.source || null
            });
          } else if (titleText.includes('产品') || titleText.includes('发布') || titleText.includes('推出')) {
            // 产品发布相关
            result.products.push({
              name: titleText,
              description: contentText || titleText,
              source: section.source || null
            });
          } else if (titleText.includes('收入') || titleText.includes('营收') || titleText.includes('财报')) {
            // 收入动态相关
            result.revenue.push({
              company: titleText.split('：')[0] || titleText,
              data: contentText || titleText,
              source: section.source || null
            });
          } else {
            // 默认归类到公司动态
            result.companies.push({
              company: titleText.split('：')[0] || '行业动态',
              news: contentText || titleText,
              action: 'general',
              source: section.source || null
            });
          }
        } else {
          // 处理其他格式（兼容旧格式）
          if (section.title || section.text) {
            result.companies.push({
              company: section.title || section.text,
              news: section.content || section.description || '',
              action: 'general',
              source: section.source || null
            });
          }
        }
    });
    }
  }
  
  // 如果没有parsed数据但有raw数据
  if (Object.values(result).every(arr => arr.length === 0) && sectionData.raw) {
    // 尝试解析raw数据
    const rawLines = sectionData.raw.split('\n').filter(line => line.trim());
    let currentSection = null;
    let currentItem = null;
    
    rawLines.forEach(line => {
      if (line.match(/^(新品发布|产品发布|公司动态|收入动态|财报数据)/)) {
        currentSection = line.trim();
        currentItem = null;
      } else if (line.match(/^(产品名称|公司名称|项目名称)[:：]/)) {
        if (currentItem) {
          // 保存之前的item
          if (currentSection === '新品发布' || currentSection === '产品发布') {
            result.products.push(currentItem);
          } else if (currentSection === '公司动态') {
            result.companies.push(currentItem);
          }
        }
        const name = line.replace(/^[^：:]+[:：]\s*/, '').trim();
        currentItem = currentSection === '新品发布' || currentSection === '产品发布' 
          ? { name, description: '' }
          : { company: name, news: '', action: 'general' };
      } else if (currentItem && line.match(/^(功能特点|目标用户|定价策略|新闻内容|动态)[:：]/)) {
        const content = line.replace(/^[^：:]+[:：]\s*/, '').trim();
        if (currentSection === '新品发布' || currentSection === '产品发布') {
          currentItem.description += (currentItem.description ? '\n' : '') + line;
        } else {
          currentItem.news += (currentItem.news ? '\n' : '') + content;
        }
      }
    });
    
    // 保存最后一个item
    if (currentItem) {
      if (currentSection === '新品发布' || currentSection === '产品发布') {
        result.products.push(currentItem);
      } else if (currentSection === '公司动态') {
        result.companies.push(currentItem);
      }
    }
  }
  
  return result;
}



function extractResourcesData(sectionData) {
  if (!sectionData) return [];
  
  const result = [];
  
  // 如果有parsed数据，处理嵌套的section结构（如5月23日的数据）
  if (sectionData.parsed && Array.isArray(sectionData.parsed)) {
    sectionData.parsed.forEach(section => {
      if (section.type === 'section') {
        // 处理工具推荐部分 - 旧格式
        if (section.title === '工具推荐' && section.tools) {
          section.tools.forEach(tool => {
            result.push({
              title: tool.name || '工具名称',
              content: [
                tool.purpose ? `用途：${tool.purpose}` : '',
                tool.price ? `价格：${tool.price}` : '',
                tool.access ? `获取方式：${tool.access}` : ''
              ].filter(Boolean).join('\n'),
              core: tool.purpose || '',
              type: 'tool',
              source: tool.source || null,
              items: []
            });
          });
        }
        // 处理工具推荐部分 - 新表格格式（8月5日）
        else if (section.title === '工具推荐' && section.items) {
          section.items.forEach(item => {
            if (item.type === 'table' && item.rows) {
              item.rows.forEach(row => {
                result.push({
                  title: row.name || '工具名称',
                  content: [
                    row.usage ? `用途：${row.usage}` : '',
                    row.price ? `价格：${row.price}` : '',
                    row.access ? `获取方式：${row.access}` : ''
                  ].filter(Boolean).join('\n'),
                  core: row.usage || '',
                  type: 'tool',
                  source: null,
                  items: []
                });
              });
            }
          });
        }
        // 处理教程与文档部分 - 旧格式
        else if (section.title === '教程与文档' && section.resources) {
          section.resources.forEach(resource => {
            result.push({
              title: resource.name || '资源名称',
              content: [
                resource.audience ? `适合人群：${resource.audience}` : '',
                resource.link ? `获取链接：${resource.link}` : ''
              ].filter(Boolean).join('\n'),
              core: resource.audience || '',
              type: 'resource',
              source: resource.source || null,
              items: []
            });
          });
        }
        // 处理教程与文档部分 - 新格式（8月5日）
        else if (section.title === '教程与文档' && section.items) {
          section.items.forEach(item => {
            if (item.type === 'resource') {
              result.push({
                title: item.title || '资源名称',
                content: [
                  item.description || '',
                  item.audience ? `适合人群：${item.audience}` : '',
                  item.link ? `获取链接：${item.link}` : ''
                ].filter(Boolean).join('\n'),
                core: item.description || '',
                type: 'resource',
                source: null,
                items: []
              });
            }
          });
        }
      } else {
        // 处理扁平结构（兼容旧格式）
        if (section.title || section.text) {
          result.push({
            title: section.title || section.text,
            content: section.content || section.text || section.title,
            core: section.core || section.text || section.title,
            type: section.type || 'text',
            source: section.source || null,
            items: section.items || []
          });
        }
      }
    });
  }
  
  // 处理段落格式的parsed数据（如8月5日的数据）
  if (result.length === 0 && sectionData.parsed && Array.isArray(sectionData.parsed)) {
    const paragraphs = sectionData.parsed.filter(item => item.type === 'paragraph' && item.text);
    
    // 检查是否是表格格式
    const hasTableHeaders = paragraphs.some(p => p.text === '工具名称' || p.text === '工具推荐');
    
    if (hasTableHeaders) {
      // 解析表格格式的数据
      let inTable = false;
      let tableData = [];
      let currentRow = [];
      
      for (let i = 0; i < paragraphs.length; i++) {
        const text = paragraphs[i].text || '';
        
        // 检测表格开始
        if (text === '工具推荐' || text === '工具名称') {
          inTable = true;
          // 跳过表头行（工具名称、用途、价格、获取方式）
          while (i < paragraphs.length - 1 && 
                 (paragraphs[i+1].text === '用途' || 
                  paragraphs[i+1].text === '价格' || 
                  paragraphs[i+1].text === '获取方式')) {
            i++;
          }
          continue;
        }
        
        // 检测教程文档开始
        if (text === '教程与文档' || text === '优惠信息') {
          inTable = false;
          // 处理剩余的表格数据
          if (currentRow.length > 0) {
            tableData.push(currentRow);
            currentRow = [];
          }
          continue;
        }
        
        // 在表格中收集数据
        if (inTable && text) {
          currentRow.push(text);
          // 每4个元素为一行（工具名、用途、价格、获取方式）
          if (currentRow.length === 4) {
            tableData.push(currentRow);
            currentRow = [];
          }
        }
      }
      
      // 将表格数据转换为资源格式
      tableData.forEach(row => {
        if (row.length >= 2) {
          result.push({
            title: row[0],
            content: [
              row[1] ? `用途：${row[1]}` : '',
              row[2] ? `价格：${row[2]}` : '',
              row[3] ? `获取方式：${row[3]}` : ''
            ].filter(Boolean).join('\n'),
            core: row[1] || '',
            type: 'tool',
            source: null,
            items: []
          });
        }
      });
      
      // 处理教程与文档（如果有）
      let inDocs = false;
      let docTitle = '';
      let docContent = [];
      
      for (let i = 0; i < paragraphs.length; i++) {
        const text = paragraphs[i].text || '';
        
        if (text === '教程与文档') {
          inDocs = true;
          continue;
        }
        
        if (inDocs) {
          if (text.startsWith('资源名称：')) {
            // 保存前一个文档
            if (docTitle && docContent.length > 0) {
              result.push({
                title: docTitle,
                content: docContent.join('\n'),
                core: docContent[0] || '',
                type: 'doc',
                source: null,
                items: []
              });
            }
            // 开始新文档
            docTitle = text.replace('资源名称：', '').trim();
            docContent = [];
          } else if (text.startsWith('简介：') || text.startsWith('适合人群：') || text.startsWith('获取链接：')) {
            docContent.push(text);
          }
        }
      }
      
      // 保存最后一个文档
      if (docTitle && docContent.length > 0) {
        result.push({
          title: docTitle,
          content: docContent.join('\n'),
          core: docContent[0] || '',
          type: 'doc',
          source: null,
          items: []
        });
      }
    } else {
      // 非表格格式，使用通用处理
      sectionData.parsed.forEach(item => {
        if (item.type === 'paragraph' && item.text) {
          result.push({
            title: item.text,
            content: item.text,
            core: item.text,
            type: 'text',
            source: item.source || null,
            items: []
          });
        }
      });
    }
  }
  
  // 如果没有parsed数据但有raw数据，使用通用提取
  if (result.length === 0 && sectionData.raw) {
    // 使用extractSectionData的逻辑作为后备
    const rawContent = sectionData.raw.trim();
    if (rawContent) {
      // 检查是否包含表格标记
      if (rawContent.includes('工具名称') && rawContent.includes('用途')) {
        // 按行解析表格
        const lines = rawContent.split('\n');
        let inTable = false;
        let currentRow = [];
        
        lines.forEach(line => {
          const trimmed = line.trim();
          
          if (trimmed === '工具推荐' || trimmed.includes('工具名称')) {
            inTable = true;
            return;
          }
          
          if (trimmed === '教程与文档') {
            inTable = false;
            return;
          }
          
          if (inTable && trimmed && !trimmed.includes('用途') && !trimmed.includes('价格') && !trimmed.includes('获取方式')) {
            // 简单的表格解析逻辑
            currentRow.push(trimmed);
          }
        });
      } else {
        // 按段落分组
        const paragraphs = rawContent.split('\n\n').filter(p => p.trim() && p.length > 10);
        paragraphs.forEach(paragraph => {
          const lines = paragraph.split('\n').filter(line => line.trim());
          if (lines.length > 0) {
            result.push({
              title: lines[0].replace(/^[^a-zA-Z一-龥]*/, '').trim(),
              content: paragraph.trim(),
              core: paragraph.trim(),
              type: 'text',
              source: null,
              items: []
            });
          }
        });
      }
    }
  }
  
  return result;
}


// 专门处理价格情报站的函数
function extractPricingData(sectionData) {
  if (!sectionData) return [];
  
  const result = [];
  
  // 如果有parsed数据，优先使用
  if (sectionData.parsed && Array.isArray(sectionData.parsed)) {
    // 检查是否是表格格式（8月1日的新格式）
    for (let section of sectionData.parsed) {
      if (section.type === 'section' && section.items) {
        for (let item of section.items) {
          if (item.type === 'table' && item.headers && item.rows) {
            // 将表格转换为可显示的格式
            const tableContent = [];
            
            // 添加表格标题
            if (section.title) {
              tableContent.push(`<h3>${section.title}</h3>`);
            }
            
            // 创建HTML表格
            tableContent.push('<table class="pricing-table">');
            
            // 表头
            tableContent.push('<thead><tr>');
            item.headers.forEach(header => {
              tableContent.push(`<th>${header}</th>`);
            });
            tableContent.push('</tr></thead>');
            
            // 表格内容
            tableContent.push('<tbody>');
            item.rows.forEach(row => {
              tableContent.push('<tr>');
              // 根据表头顺序提取数据
              if (item.headers[0] === '产品/服务') {
                // 产品名称
                tableContent.push(`<td>${row.name || '-'}</td>`);
                
                // 官方价格 - 处理格式
                let priceText = row.price || '-';
                if (priceText && priceText !== '-') {
                  priceText = priceText.replace(/\*/g, '');
                }
                tableContent.push(`<td>${priceText}</td>`);
                
                // 礼品卡/其他渠道 - 处理长文本
                let channelText = row.channel || '-';
                if (channelText && channelText.length > 50) {
                  channelText = channelText.replace(/，/g, '，<br/>');
                }
                tableContent.push(`<td>${channelText}</td>`);
                
                // 异常价格 - 处理格式
                let abnormalText = row.abnormal || '-';
                if (abnormalText && abnormalText !== '-') {
                  abnormalText = abnormalText.replace(/\*\*/g, '').replace(/，/g, '，<br/>');
                }
                tableContent.push(`<td>${abnormalText}</td>`);
                
                // 注意事项 - 处理长文本换行
                let noteText = row.note || '-';
                if (noteText && noteText.length > 40) {
                  noteText = noteText.replace(/。/g, '。<br/>').replace(/，/g, '，<br/>');
                }
                tableContent.push(`<td>${noteText}</td>`);
              } else {
                // 通用处理
                Object.values(row).forEach(value => {
                  let text = value || '-';
                  if (typeof text === 'string' && text.length > 50) {
                    text = text.replace(/[。，]/g, match => match + '<br/>');
                  }
                  tableContent.push(`<td>${text}</td>`);
                });
              }
              tableContent.push('</tr>');
            });
            tableContent.push('</tbody>');
            tableContent.push('</table>');
            
            result.push({
              content: tableContent.join(''),
              type: 'table'
            });
          }
        }
      }
    }
    
    // 如果没有找到表格，尝试其他格式
    if (result.length === 0) {
      sectionData.parsed.forEach(item => {
        if (item && (item.text || item.title || item.content)) {
          result.push({
            content: item.content || item.text || item.title,
            type: item.type || 'text'
          });
        }
      });
    }
  }
  
  // 如果没有parsed数据但有raw数据
  if (result.length === 0 && sectionData.raw) {
    const rawContent = sectionData.raw.trim();
    if (rawContent) {
      result.push({
        content: rawContent.replace(/\n/g, '<br/>'),
        type: 'text'
      });
    }
  }
  
  return result;
}

function extractSectionData(sectionData) {
  if (!sectionData) return [];
  
  const result = [];
  
  // 如果有parsed数据，优先使用
  if (sectionData.parsed && Array.isArray(sectionData.parsed)) {
    sectionData.parsed.forEach(item => {
      if (item && (item.text || item.title || item.content)) {
        result.push({
          title: item.title || item.text,
          content: item.content || item.text || item.title,
          core: item.content || item.text || item.title,
          type: item.type || 'text',
          source: item.source || null,
          items: item.items || []
        });
      }
    });
  }
  
  // 如果没有parsed数据但有raw数据，使用raw数据（但要智能处理，不是简单按行拆分）
  if (result.length === 0 && sectionData.raw) {
    // 对于实用资源和价格情报站，需要特殊处理，避免内容重复
    const rawContent = sectionData.raw.trim();
    if (rawContent) {
      // 检查是否包含结构化内容（如工具推荐表格、价格对比表格）
      if (rawContent.includes('工具名称') || rawContent.includes('产品/服务') || rawContent.includes('官方美元价')) {
        // 按段落分组，而不是按行
        const paragraphs = rawContent.split('\n\n').filter(p => p.trim() && p.length > 10);
        paragraphs.forEach(paragraph => {
          const lines = paragraph.split('\n').filter(line => line.trim());
          if (lines.length > 0) {
            result.push({
              title: lines[0].replace(/^[^a-zA-Z\u4e00-\u9fa5]*/, '').trim(),
              content: paragraph.trim(),
              core: paragraph.trim(),
              type: 'text',
              source: null,
              items: []
            });
          }
        });
      } else {
        // 对于普通内容，按段落处理
        const sections = rawContent.split('\n\n').filter(s => s.trim());
        sections.forEach(section => {
          if (section.trim()) {
            const firstLine = section.split('\n')[0].trim();
            result.push({
              title: firstLine,
              content: section.trim(),
              core: section.trim(),
              type: 'text',
              source: null,
              items: []
            });
          }
        });
      }
    }
  }
  
  return result;
}

export async function getStaticProps({ params }) {
  const { date } = params;
  
  // 验证日期格式 - 只允许 YYYY-MM-DD 格式
  const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
  if (!dateRegex.test(date)) {
    console.warn('Invalid date format:', date);
    return {
      props: {
        error: true,
        availableDates: [],
      },
    };
  }
  
  const dataDir = path.join(process.cwd(), 'data');

  try {
    // 读取可用日期列表
    const indexPath = path.join(dataDir, 'index.json');
    const indexData = JSON.parse(fs.readFileSync(indexPath, 'utf8'));
    const availableDates = indexData.reports;

    // 读取具体日期的数据
    const reportPath = path.join(dataDir, `${date}.json`);
    
    if (!fs.existsSync(reportPath)) {
      return {
        props: {
          error: true,
          availableDates,
        }
      };
    }

    const rawReportData = JSON.parse(fs.readFileSync(reportPath, 'utf8'));
    const reportData = transformReportData(rawReportData);

    if (!reportData) {
      return {
        props: {
          error: true,
          availableDates,
        }
      };
    }

    return {
      props: {
        reportData,
        availableDates,
      },
    };
  } catch (error) {
    console.error('Error loading report data:', error);
    return {
      props: {
        error: true,
        availableDates: [],
      },
    };
  }
}

