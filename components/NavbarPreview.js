import { useState } from 'react';
import NavbarDesign1 from './Navbar-Design1';
import NavbarDesign2 from './Navbar-Design2';
import NavbarDesign3 from './Navbar-Design3';
import NavbarDesign4 from './Navbar-Design4';
import NavbarApple from './Navbar-Apple';
import NavbarJobs from './Navbar-Jobs';
import NavbarStripe from './Navbar-Stripe';
import NavbarLinear from './Navbar-Linear';
import NavbarFigma from './Navbar-Figma';
import NavbarNotion from './Navbar-Notion';
import NavbarOpenAI from './Navbar-OpenAI';
import NavbarCalendar from './Navbar-Calendar';
import NavbarWeekView from './Navbar-WeekView';

// 模拟数据
const mockData = {
  availableDates: [
    {
      date: '2025-07-10',
      dayOfWeek: '周四',
      title: 'AI技术前沿动态',
      summary: '今日聚焦大模型训练技术突破与应用实践'
    },
    {
      date: '2025-07-11',
      dayOfWeek: '周五',
      title: 'OpenAI新功能发布',
      summary: 'GPT-4技术更新与行业应用案例分析'
    },
    {
      date: '2025-07-12',
      dayOfWeek: '周六',
      title: '周末AI工具推荐',
      summary: '本周最值得关注的AI工具与产品更新'
    },
    {
      date: '2025-07-13',
      dayOfWeek: '周日',
      title: '行业深度解读',
      summary: 'AI商业化应用趋势与市场分析'
    },
    {
      date: '2025-07-14',
      dayOfWeek: '周一',
      title: '技术实战分享',
      summary: '机器学习项目实践经验与技巧分享'
    }
  ],
  currentDate: '2025-07-12'
};

export default function NavbarPreview() {
  const [currentDate, setCurrentDate] = useState(mockData.currentDate);
  const [activeDesign, setActiveDesign] = useState(1);

  const handleDateChange = (date) => {
    setCurrentDate(date);
  };

  const designs = [
    {
      id: 1,
      name: '现代简约风格',
      description: '毛玻璃效果、圆润设计、优雅品牌标识',
      component: NavbarDesign1,
      preview: '🎨 现代简约'
    },
    {
      id: 2,
      name: '卡片式风格',
      description: '卡片化布局、丰富层次感、脉冲动画',
      component: NavbarDesign2,
      preview: '🎯 卡片式'
    },
    {
      id: 3,
      name: '极简线条风格',
      description: '纯线性设计、几何图形、网格化布局',
      component: NavbarDesign3,
      preview: '📐 极简线条'
    },
    {
      id: 4,
      name: '渐变色彩风格',
      description: '彩色渐变背景、光效动画、未来感',
      component: NavbarDesign4,
      preview: '🌈 渐变色彩'
    },
    {
      id: 5,
      name: 'Apple风格',
      description: '苹果公司设计语言、毛玻璃、精致图标',
      component: NavbarApple,
      preview: '🍎 Apple风格'
    },
    {
      id: 6,
      name: 'Jobs标准',
      description: '乔布斯级极简主义、像素完美、绝对纯净',
      component: NavbarJobs,
      preview: '✨ Jobs标准'
    },
    {
      id: 7,
      name: 'Stripe风格',
      description: '极简奢华、多层阴影、支付级精致',
      component: NavbarStripe,
      preview: '💳 Stripe风格'
    },
    {
      id: 8,
      name: 'Linear风格',
      description: '现代几何、深色主题、工程师美学',
      component: NavbarLinear,
      preview: '📐 Linear风格'
    },
    {
      id: 9,
      name: 'Figma风格',
      description: '协作设计、标签页、团队工作流',
      component: NavbarFigma,
      preview: '🎨 Figma风格'
    },
    {
      id: 10,
      name: 'Notion风格',
      description: '智能工作区、面包屑、知识管理',
      component: NavbarNotion,
      preview: '📝 Notion风格'
    },
    {
      id: 11,
      name: 'OpenAI风格',
      description: 'AI时代设计、智能交互、未来感',
      component: NavbarOpenAI,
      preview: '🤖 OpenAI风格'
    },
    {
      id: 12,
      name: '日历风格',
      description: '横向日期导航、日历式布局、时间轴设计',
      component: NavbarCalendar,
      preview: '📅 日历风格'
    },
    {
      id: 13,
      name: '周视图风格',
      description: '仿图片设计、周日期选择器、简洁导航',
      component: NavbarWeekView,
      preview: '📋 周视图风格'
    }
  ];

  const ActiveComponent = designs.find(d => d.id === activeDesign)?.component;

  return (
    <div className="preview-container">
      <div className="preview-header">
        <h1 className="preview-title">导航栏设计方案预览</h1>
        <p className="preview-subtitle">点击下方按钮切换不同的设计风格</p>
      </div>

      <div className="design-switcher">
        {designs.map((design) => (
          <button
            key={design.id}
            className={`design-btn ${activeDesign === design.id ? 'active' : ''}`}
            onClick={() => setActiveDesign(design.id)}
          >
            <span className="btn-preview">{design.preview}</span>
            <div className="btn-info">
              <span className="btn-name">{design.name}</span>
              <span className="btn-desc">{design.description}</span>
            </div>
          </button>
        ))}
      </div>

      <div className="navbar-preview">
        <div className="preview-frame">
          {ActiveComponent && (
            <ActiveComponent
              availableDates={mockData.availableDates}
              currentDate={currentDate}
              onDateChange={handleDateChange}
            />
          )}
        </div>
        
        <div className="preview-info">
          <h3>当前展示: {designs.find(d => d.id === activeDesign)?.name}</h3>
          <p>{designs.find(d => d.id === activeDesign)?.description}</p>
        </div>
      </div>

      <div className="usage-guide">
        <h3>如何应用这个设计</h3>
        <div className="code-block">
          <pre>
{`// 在 components/Layout.js 中替换导入
import Navbar from './${
  activeDesign === 5 ? 'Navbar-Apple' : 
  activeDesign === 6 ? 'Navbar-Jobs' : 
  activeDesign === 7 ? 'Navbar-Stripe' : 
  activeDesign === 8 ? 'Navbar-Linear' : 
  activeDesign === 9 ? 'Navbar-Figma' : 
  activeDesign === 10 ? 'Navbar-Notion' : 
  activeDesign === 11 ? 'Navbar-OpenAI' : 
  activeDesign === 12 ? 'Navbar-Calendar' : 
  activeDesign === 13 ? 'Navbar-WeekView' : 
  'Navbar-Design' + activeDesign
}';

// 然后重启开发服务器
npm run dev`}
          </pre>
        </div>
      </div>

      <style jsx>{`
        .preview-container {
          min-height: 100vh;
          background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
          padding: 40px 20px;
        }

        .preview-header {
          text-align: center;
          margin-bottom: 40px;
        }

        .preview-title {
          font-size: 32px;
          font-weight: 800;
          color: #1e293b;
          margin-bottom: 12px;
          letter-spacing: -0.5px;
        }

        .preview-subtitle {
          font-size: 16px;
          color: #64748b;
          margin-bottom: 0;
        }

        .design-switcher {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 20px;
          max-width: 1200px;
          margin: 0 auto 40px;
        }

        .design-btn {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 20px;
          background: white;
          border: 2px solid #e2e8f0;
          border-radius: 16px;
          cursor: pointer;
          transition: all 0.3s ease;
          text-align: left;
        }

        .design-btn:hover {
          border-color: #3b82f6;
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(59, 130, 246, 0.15);
        }

        .design-btn.active {
          border-color: #3b82f6;
          background: linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%);
          box-shadow: 0 8px 24px rgba(59, 130, 246, 0.2);
        }

        .btn-preview {
          font-size: 32px;
          min-width: 50px;
          text-align: center;
        }

        .btn-info {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .btn-name {
          font-size: 16px;
          font-weight: 700;
          color: #1e293b;
        }

        .btn-desc {
          font-size: 14px;
          color: #64748b;
          line-height: 1.4;
        }

        .navbar-preview {
          max-width: 1400px;
          margin: 0 auto 40px;
        }

        .preview-frame {
          background: white;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
          margin-bottom: 20px;
        }

        .preview-info {
          text-align: center;
          padding: 20px;
          background: white;
          border-radius: 12px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
        }

        .preview-info h3 {
          font-size: 18px;
          font-weight: 700;
          color: #1e293b;
          margin-bottom: 8px;
        }

        .preview-info p {
          font-size: 14px;
          color: #64748b;
          margin: 0;
        }

        .usage-guide {
          max-width: 800px;
          margin: 0 auto;
          background: white;
          border-radius: 12px;
          padding: 24px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
        }

        .usage-guide h3 {
          font-size: 18px;
          font-weight: 700;
          color: #1e293b;
          margin-bottom: 16px;
        }

        .code-block {
          background: #1e293b;
          border-radius: 8px;
          padding: 16px;
          overflow-x: auto;
        }

        .code-block pre {
          color: #e2e8f0;
          font-family: 'SF Mono', 'Monaco', 'Inconsolata', 'Roboto Mono', monospace;
          font-size: 14px;
          line-height: 1.5;
          margin: 0;
        }

        @media (max-width: 768px) {
          .preview-container {
            padding: 20px 16px;
          }

          .preview-title {
            font-size: 24px;
          }

          .design-switcher {
            grid-template-columns: 1fr;
          }

          .design-btn {
            padding: 16px;
          }

          .btn-preview {
            font-size: 24px;
            min-width: 40px;
          }

          .btn-name {
            font-size: 15px;
          }

          .btn-desc {
            font-size: 13px;
          }
        }
      `}</style>
    </div>
  );
}