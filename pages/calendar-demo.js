import React from 'react';
import CalendarRedesign from '../components/CalendarRedesign';
import { useRouter } from 'next/router';

// 模拟数据 - 用于演示
const mockDates = [
  {
    date: '2025-06-01',
    summary: 'AI日报 - Claude Code成为开发新宠',
    dailyHighlights: [
      { title: 'Claude Code功能升级' },
      { title: 'GPT-4o性能优化' },
      { title: 'Cursor使用技巧分享' }
    ],
    hotTopics: [
      { title: 'AI编程助手对比' },
      { title: '提示词工程最佳实践' }
    ],
    toolNews: [
      { name: 'Claude Code', category: 'AI助手' },
      { name: 'Cursor', category: '开发工具' }
    ],
    riskWarning: []
  },
  {
    date: '2025-06-02',
    summary: 'Cursor连接问题解决方案汇总',
    dailyHighlights: [
      { title: 'Cursor连接错误修复' },
      { title: 'ClickVibe插件发布' },
      { title: 'MCP配置指南更新' }
    ],
    hotTopics: [
      { title: 'HTTP/2禁用解决方案' },
      { title: '插件生态发展' },
      { title: '开发环境优化' }
    ],
    toolNews: [
      { name: 'ClickVibe', category: '效率工具' },
      { name: 'MCP', category: '配置管理' }
    ],
    practice: [
      { scenario: 'Cursor连接修复' },
      { scenario: '环境变量配置' }
    ]
  },
  {
    date: '2025-06-03',
    summary: 'Cursor误删文件事件引发安全讨论',
    dailyHighlights: [
      { title: 'GavinHawk误删C盘文件' },
      { title: 'Disk Drill数据恢复' },
      { title: '项目部署规范化' }
    ],
    hotTopics: [
      { title: '开发安全最佳实践' },
      { title: '数据恢复工具对比' }
    ],
    riskWarning: [
      { type: '安全警告', content: 'Cursor操作需谨慎' }
    ]
  },
  {
    date: '2025-06-04',
    summary: 'YouTube视频聚合站技术分享',
    dailyHighlights: [
      { title: 'YouTube视频聚合方案' },
      { title: 'Creem支付集成' },
      { title: 'API选型经验' }
    ],
    toolNews: [
      { name: 'Creem', category: '支付工具' }
    ],
    industry: [
      { category: '技术趋势', trends: ['视频聚合平台兴起'] }
    ]
  },
  {
    date: '2025-06-05',
    summary: 'ChatGPT Team优惠引发抢购潮',
    dailyHighlights: [
      { title: 'ChatGPT Team 1美元优惠' },
      { title: 'Claude Code降价' },
      { title: 'MCP工具生态爆发' }
    ],
    hotTopics: [
      { title: 'AI工具价格战' },
      { title: '团队订阅策略' }
    ],
    practice: [
      { scenario: '团队订阅管理' },
      { scenario: '成本优化方案' }
    ]
  },
  {
    date: '2025-06-06',
    summary: 'Gemini 2.5 Pro性能超越Claude 4',
    dailyHighlights: [
      { title: 'Gemini 2.5 Pro发布' },
      { title: 'aihot.video上线' },
      { title: 'MVP开发哲学' }
    ],
    hotTopics: [
      { title: 'AI模型性能对比' },
      { title: 'Product Hunt上线策略' }
    ],
    toolNews: [
      { name: 'Gemini 2.5 Pro', category: 'AI模型' },
      { name: 'aihot.video', category: '内容工具' }
    ],
    industry: [
      { category: 'AI竞争', trends: ['模型性能竞赛加剧'] }
    ]
  }
];

// 生成更多模拟数据（过去3个月）
const generateMoreDates = () => {
  const dates = [...mockDates];
  const today = new Date();
  
  for (let i = 7; i <= 90; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() - i);
    const dateStr = date.toISOString().split('T')[0];
    
    // 随机生成一些日期有内容
    if (Math.random() > 0.3) {
      dates.push({
        date: dateStr,
        summary: `AI日报 - ${dateStr}`,
        dailyHighlights: Array(Math.floor(Math.random() * 3) + 1).fill(null).map((_, idx) => ({
          title: `要点 ${idx + 1}`
        })),
        hotTopics: Array(Math.floor(Math.random() * 2) + 1).fill(null).map((_, idx) => ({
          title: `话题 ${idx + 1}`
        })),
        toolNews: Math.random() > 0.5 ? [{ name: '工具更新', category: '分类' }] : [],
        riskWarning: Math.random() > 0.8 ? [{ type: '风险', content: '提示内容' }] : []
      });
    }
  }
  
  return dates;
};

export default function CalendarDemo() {
  const router = useRouter();
  const allDates = generateMoreDates();
  
  const handleDateSelect = (date) => {
    // 实际使用时跳转到对应日期的页面
    console.log('选择日期:', date);
    // router.push(`/${date}`);
    
    // 演示：显示选中日期的内容
    const report = allDates.find(d => d.date === date);
    if (report) {
      alert(`
        日期：${report.date}
        摘要：${report.summary}
        要点数：${report.dailyHighlights?.length || 0}
        话题数：${report.hotTopics?.length || 0}
      `);
    }
  };
  
  return (
    <div className="demo-container">
      <div className="demo-header">
        <h1>日历视图重新设计 - 演示页面</h1>
        <p>这是新日历组件的演示页面，展示了四种不同的视图模式</p>
      </div>
      
      <div className="demo-content">
        <CalendarRedesign 
          currentDate="2025-06-06"
          availableDates={allDates}
          onDateSelect={handleDateSelect}
        />
      </div>
      
      <div className="demo-features">
        <h2>功能特点</h2>
        <div className="feature-grid">
          <div className="feature-card">
            <h3>🗓️ 月视图</h3>
            <p>传统日历布局，直观展示整月内容分布</p>
          </div>
          <div className="feature-card">
            <h3>📅 周视图</h3>
            <p>横向卡片展示，适合快速浏览一周内容</p>
          </div>
          <div className="feature-card">
            <h3>📋 列表视图</h3>
            <p>时间线形式，便于连续阅读多日内容</p>
          </div>
          <div className="feature-card">
            <h3>🔥 热力图</h3>
            <p>GitHub风格，直观展示内容密度分布</p>
          </div>
        </div>
      </div>
      
      <div className="demo-usage">
        <h2>使用说明</h2>
        <ul>
          <li>点击右上角的图标切换不同视图</li>
          <li>使用左右箭头切换月份</li>
          <li>点击有内容的日期查看详情</li>
          <li>不同颜色代表不同的内容类型</li>
          <li>密度指示器显示内容丰富程度</li>
        </ul>
      </div>
      
      <style jsx>{`
        .demo-container {
          min-height: 100vh;
          background: #f8f9fa;
          padding: 40px 20px;
        }
        
        .demo-header {
          max-width: 1200px;
          margin: 0 auto 40px;
          text-align: center;
        }
        
        .demo-header h1 {
          font-size: 32px;
          font-weight: 700;
          color: #111827;
          margin-bottom: 12px;
        }
        
        .demo-header p {
          font-size: 16px;
          color: #6b7280;
        }
        
        .demo-content {
          max-width: 1200px;
          margin: 0 auto 60px;
        }
        
        .demo-features {
          max-width: 1200px;
          margin: 0 auto 40px;
        }
        
        .demo-features h2 {
          font-size: 24px;
          font-weight: 600;
          color: #111827;
          margin-bottom: 24px;
        }
        
        .feature-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 20px;
        }
        
        .feature-card {
          background: white;
          padding: 24px;
          border-radius: 12px;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        }
        
        .feature-card h3 {
          font-size: 18px;
          font-weight: 600;
          color: #111827;
          margin-bottom: 8px;
        }
        
        .feature-card p {
          font-size: 14px;
          color: #6b7280;
          line-height: 1.5;
        }
        
        .demo-usage {
          max-width: 1200px;
          margin: 0 auto;
          background: white;
          padding: 32px;
          border-radius: 12px;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        }
        
        .demo-usage h2 {
          font-size: 24px;
          font-weight: 600;
          color: #111827;
          margin-bottom: 16px;
        }
        
        .demo-usage ul {
          list-style: none;
          padding: 0;
        }
        
        .demo-usage li {
          padding: 8px 0;
          color: #4b5563;
          display: flex;
          align-items: center;
        }
        
        .demo-usage li::before {
          content: "✓";
          color: #10b981;
          font-weight: bold;
          margin-right: 12px;
        }
        
        @media (max-width: 768px) {
          .demo-header h1 {
            font-size: 24px;
          }
          
          .feature-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}