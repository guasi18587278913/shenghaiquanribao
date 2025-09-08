const fs = require('fs');
const path = require('path');

function fixJune10() {
  const dataPath = path.join(__dirname, '..', 'data', '2025-06-10.json');
  
  // Backup existing file
  if (fs.existsSync(dataPath)) {
    const backupPath = dataPath + '.backup-' + Date.now();
    fs.copyFileSync(dataPath, backupPath);
    console.log('✅ Created backup:', backupPath);
  }
  
  const completeData = {
    date: "2025-06-10",
    dayOfWeek: "周一",
    title: "AI日报 - 2025-06-10",
    description: "今日两个交流群讨论极为热烈。学员们围绕Cursor的高效使用与深度调试展开现象级探讨，商业化落地讨论走向深化，重点聚焦收款渠道接入、定价模型设计、国内外市场合规性等关键问题。",
    sections: {
      "今日热点 TOP 3": {
        raw: "🔧 Cursor深度调试心法大讨论\n💰 商业化落地全方位探讨\n🌟 Gemini 2.5模型表现优异",
        parsed: [
          {
            title: "Cursor使用心法现象级探讨",
            content: "从精准定位法、质疑与刹车、分步执行到Ask模式，学员们贡献了大量Cursor高效调试经验，解决AI越改越乱的普遍痛点。",
            source: "跨群热议"
          },
          {
            title: "商业化落地走向深化",
            content: "收款渠道接入(Stripe/Creem/AdSense)、订阅与积分制定价模型、国内外市场合规性等关键问题得到深入探讨和解答。",
            source: "运营策略"
          },
          {
            title: "Gemini 2.5-0605获高度认可",
            content: "Cursor集成的最新Gemini模型在逻辑性和问题解决能力上表现出色，优于claude-4-sonnet，尤其在非UI界面工作上。",
            source: "模型评测"
          }
        ]
      },
      "工具动态": {
        raw: "AI工具与平台更新\n\n1. 项目展示\n- AI市场分析报告工具\n- 清流待办任务提取\n\n2. 模型对比\n- Gemini 2.5-0605表现优异\n- Flowith Neo适合写作\n- DALL-E 3 API调用问题\n\n3. 框架工具\n- Lovable局限性\n- Supabase登录问题\n- TailwindCSS响应式",
        parsed: [
          {
            type: "topic",
            title: "AI工具动态",
            items: [
              "AI市场分析报告(aiinsightradar.com)：Perry作品，生成竞品矩阵、差异化雷达图，对关键词理解严格",
              "清流待办(clearflow.enchenggc.org)：Eliot作品，从口语化文本提取任务，支持手机端登录",
              "Gemini 2.5-0605：Cursor集成最新版本，逻辑性和问题解决能力优于claude-4-sonnet",
              "Flowith Neo：适合自媒体和写报告，不适合编码和需求讨论",
              "Lovable局限：非Next.js基础，需自行编写后端，存在API KEY暴露风险"
            ],
            source: "工具评测"
          }
        ]
      },
      "实战经验": {
        raw: "开发实战与问题解决\n\n1. Cursor调试五大心法\n- 精准定位到代码块\n- 质疑与刹车机制\n- 分步执行人工指导\n- 计划先行再执行\n- Ask模式精准对话\n\n2. 支付接入经验\n- Creem webhook调试\n- AdSense审核通过\n- 订阅积分制设计\n\n3. 部署问题解决\n- Cursor项目卡死\n- API Key不生效\n- OpenAI服务抽风",
        parsed: [
          {
            title: "Cursor调试五大心法",
            content: "精准定位具体代码块、敢于质疑反问'有必要吗'、人工介入分步引导、先列计划再执行、使用Ask模式精准对话。",
            source: "深海圈-交流1群"
          },
          {
            title: "Google AdSense成功经验",
            content: "H5游戏网站通过持续优化SEO、重构落地页、新增博客栏目和开发新内容，最终通过AdSense审核。",
            source: "深海圈-交流2群"
          },
          {
            title: "订阅积分制三种方案",
            content: "方案一：不允许重复订阅；方案二：参考ChatGPT按天折算；方案三：套餐与积分分离，套餐不可重复积分可重复。",
            source: "深海圈-交流1群"
          },
          {
            title: "Cursor项目卡死解决",
            content: "陈建强Eric遇到打开特定项目卡死，通过删除项目损坏的最近文件夹成功解决。",
            source: "技术支持"
          }
        ]
      },
      "行业情报": {
        raw: "市场动态与趋势\n\n1. 国内外市场策略\n- 支付必须本土化\n- 合规性风险高\n- 海外路径更顺畅\n\n2. 服务稳定性\n- OpenAI频繁抽风\n- API服务不稳定\n- 需要备用方案\n\n3. 框架选择趋势\n- Next.js成主流\n- 响应式设计重要\n- 前后端分离风险",
        parsed: [
          {
            title: "国内市场合规风险警示",
            content: "使用海外服务器和AI模型服务国内用户，存在GFW封禁、违反《数据安全法》等重大法律风险，最高可面临罚款。",
            source: "法规警示"
          },
          {
            title: "支付本土化是核心",
            content: "刘小排和Moore助教强调：国内市场必须接入微信支付宝，否则付费转化率极低。海外部署收款整体更顺畅安全。",
            source: "市场策略"
          },
          {
            title: "OpenAI服务稳定性堪忧",
            content: "多位学员反映ChatGPT网页版和API频繁出现访问缓慢、报错或无法使用，需要准备备用方案。",
            source: "服务监控"
          }
        ]
      },
      "实用资源": {
        raw: "资源分享与推荐\n\n1. 开发资源\n- Cursor规则库\n- 服务状态监控\n- Terminal基础教程\n\n2. 商业资源\n- Creem申请流程\n- AdSense优化指南\n- 定价模型参考\n\n3. 工具优惠\n- Tripo3D优惠码\n- Flowith Neo邀请码",
        parsed: [
          {
            title: "Cursor规则库",
            content: "github.com/sanjeed5/awesome-cursor-rules-mdc收集大量优秀Cursor Rules，有助规范开发减少问题",
            source: "开发资源"
          },
          {
            title: "服务监控工具",
            content: "downdetector.com/status/openai监控OpenAI等服务状态，判断是个人网络还是官方服务问题",
            source: "工具推荐"
          },
          {
            title: "Creem申请教程",
            content: "scys.com/articleDetail/xq_topic/8852488525882522详细介绍Creem申请流程和注意事项",
            source: "教程分享"
          }
        ]
      },
      "价格情报站": {
        raw: "费用与成本信息\n\n1. 工具优惠\n- Tripo3D：1美元购19.9美元专业版\n- 优惠码：TRIPOSTUDIO526\n- 支持支付宝\n\n2. 定价策略\n- 订阅制vs积分制\n- 套餐升级补差价\n- 重复购买处理\n\n3. 收款成本\n- Stripe手续费\n- AdSense分成\n- 本土支付费率",
        parsed: [
          {
            title: "Tripo3D限时优惠",
            content: "优惠码TRIPOSTUDIO526，1美元购买原价19.9美元专业版月度会员，支持支付宝支付",
            source: "限时优惠"
          },
          {
            title: "定价模型设计要点",
            content: "套餐解锁功能、积分控制次数，参考ChatGPT按天折算升级补差价，避免重复订阅问题",
            source: "定价策略"
          },
          {
            title: "收款渠道成本对比",
            content: "国内必须微信支付宝否则转化率极低，海外Stripe/Creem手续费需考虑，AdSense需要优质内容",
            source: "成本分析"
          }
        ]
      },
      "热门问答": {
        raw: "Q&A精选\n\nQ1: Cursor越改越乱怎么办？\nA: 使用五大心法：精准定位、质疑刹车、分步指导、计划先行、Ask模式。\n\nQ2: 国内产品能用海外收款吗？\nA: 不建议，存在GFW封禁和违反数据安全法风险，必须支付本土化。\n\nQ3: 用户重复订阅同套餐怎么处理？\nA: 三种方案：禁止重复、按天折算、套餐积分分离。\n\nQ4: Cursor打开项目卡死怎么办？\nA: 删除项目损坏的最近文件夹，重新打开项目。\n\nQ5: AdSense如何通过审核？\nA: 持续优化SEO、重构落地页、新增博客栏目、开发新内容。",
        parsed: [
          {
            question: "Cursor越改越乱怎么办？",
            answer: "使用五大心法：精准定位代码块、质疑反问有必要吗、人工分步指导、先列计划再执行、用Ask模式精准对话。",
            source: "技术问答"
          },
          {
            question: "国内产品能用海外收款吗？",
            answer: "不建议，存在GFW封禁和违反《数据安全法》风险，国内必须接入微信支付宝，否则转化率极低。",
            source: "合规问题"
          },
          {
            question: "用户重复订阅同套餐怎么处理？",
            answer: "三种方案：禁止重复订阅引导升级、参考ChatGPT按天折算、套餐功能与积分次数分离。",
            source: "产品设计"
          }
        ]
      },
      "风险提醒": {
        raw: "风险警示\n\n1. 合规风险\n- 数据安全法违规\n- GFW封禁风险\n- 跨境传输罚款\n\n2. 技术风险\n- API KEY暴露\n- 服务频繁抽风\n- 框架转换出错\n\n3. 商业风险\n- 支付不本土化\n- 转化率极低\n- 审核被拒绝\n\n4. 开发风险\n- AI逻辑死循环\n- 项目文件损坏\n- 依赖服务不稳",
        parsed: [
          {
            title: "国内市场合规高风险",
            content: "使用海外服务器和AI模型服务国内用户，违反《数据安全法》可面临罚款，存在GFW封禁风险。",
            type: "urgent",
            source: "法律风险"
          },
          {
            title: "支付本土化是生死线",
            content: "国内市场不接入微信支付宝，付费转化率会极低，直接影响产品生存。",
            type: "warning",
            source: "商业风险"
          },
          {
            title: "技术依赖不稳定",
            content: "OpenAI服务频繁抽风，Lovable存在API KEY暴露风险，需要备用方案和安全措施。",
            type: "warning",
            source: "技术风险"
          }
        ]
      }
    },
    summary: "Cursor调试心法大讨论贡献五大策略，商业化落地探讨收款渠道、定价模型、合规性。Gemini 2.5获高度认可，国内市场必须支付本土化。",
    highlights: [
      "🔧 Cursor调试心法",
      "💰 商业化落地",
      "🌟 Gemini 2.5优异"
    ]
  };
  
  // Write the complete data
  fs.writeFileSync(dataPath, JSON.stringify(completeData, null, 2), 'utf-8');
  console.log('✅ Fixed 2025-06-10 with complete content from markdown!');
  console.log('📝 All 8 sections populated with detailed information');
}

// Run the fix
fixJune10();