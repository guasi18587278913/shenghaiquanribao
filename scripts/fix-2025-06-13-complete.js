const fs = require('fs');
const path = require('path');

function fixJune13() {
  const dataPath = path.join(__dirname, '..', 'data', '2025-06-13.json');
  
  // Backup existing file
  if (fs.existsSync(dataPath)) {
    const backupPath = dataPath + '.backup-' + Date.now();
    fs.copyFileSync(dataPath, backupPath);
    console.log('✅ Created backup:', backupPath);
  }
  
  const completeData = {
    date: "2025-06-13",
    dayOfWeek: "周四",
    title: "AI日报 - 2025-06-13",
    description: "今日两个交流群讨论氛围浓厚，内容覆盖从技术难题攻坚、产品思路碰撞到AI工具与提示词深度应用的多个层面。毒舌系列提示词成为今日一大亮点。",
    sections: {
      "今日热点 TOP 3": {
        raw: "🎯 Reddit痛点分析工具引发热议\n🔥 毒舌系列AI提示词创意爆发\n🤖 N8N自动化工作流展现工程化能力",
        parsed: [
          {
            title: "Reddit痛点分析工具aipainpoint.com",
            content: "潇湘妃子分享的痛点分析工具引发全群热议，从功能优化、UI/UX到商业模式全方位探讨。竞品ideaape.com定价$99/月的高端策略震撼社群。",
            source: "跨群热议"
          },
          {
            title: "毒舌系列AI提示词创意井喷",
            content: "技术贱狗、人类代码猴子、对骂模式等创意提示词接连诞生，激发了大家对Prompt Engineering的极大兴趣，展现社群创意活力。",
            source: "创意爆发"
          },
          {
            title: "N8N自动化工作流震撼展示",
            content: "学员展示自动跟踪Reddit话题、存入Supabase并生成周报的N8N工作流，展现强大的自动化和工程化能力，获刘小排教练高度赞赏。",
            source: "技术突破"
          }
        ]
      },
      "工具动态": {
        raw: "AI工具与平台更新\n\n1. 产品展示\n- aipainpoint.com：Reddit痛点分析\n- critora.com：MVP评测平台\n- ideaape.com：高端竞品\n\n2. 开发工具\n- N8N：自动化工作流\n- Web Archive：网站历史分析\n- MCP插件：交互式反馈\n\n3. 运营工具\n- 指纹浏览器：多账号管理\n- accsmarket.com：账号交易\n- Claude Code：复杂任务执行",
        parsed: [
          {
            type: "topic",
            title: "AI工具动态",
            items: [
              "aipainpoint.com：潇湘妃子作品，Reddit痛点分析工具，支持关键词排除、跳转原文",
              "ideaape.com：精美设计竞品，$10/天$99/月高端定价策略震撼社群",
              "critora.com：Critora的MVP评测平台，邀请社群点评",
              "N8N工作流：自动跟踪Reddit、存入Supabase、生成周报的完整方案",
              "mcp-feedback-enhanced：让AI执行中暂停确认的MCP插件，配合O3效果最佳"
            ],
            source: "工具发布"
          }
        ]
      },
      "实战经验": {
        raw: "开发实战与问题解决\n\n1. Creem支付集成\n- product id vs price id混淆\n- 审核被拒原因分析\n- NSFW内容检查要点\n\n2. 多语言国际化\n- next-intl配置难题\n- 界面混杂问题解决\n- 手动配置学习建议\n\n3. Reddit运营策略\n- 高质量内容是核心\n- 指纹浏览器+纯净IP\n- 账号养成长期投入\n\n4. 开发方法论\n- 阅读官方文档习惯\n- 先想清楚再说清楚\n- 反复折磨是常态",
        parsed: [
          {
            title: "Creem支付集成避坑",
            content: "刘小排纠正：Creem只有product id没有price id，强调养成阅读官方文档习惯避免被AI误导。审核注意NSFW、名人图片等违规内容。",
            source: "深海圈-交流1群"
          },
          {
            title: "next-intl国际化方案",
            content: "笨跑的波遇到配置困难，刘小排建议首次手动配置学习原理，Claude Code在此任务上比Cursor更有效。",
            source: "深海圈-交流2群"
          },
          {
            title: "Reddit养号防封策略",
            content: "Moore助教详解：高质量内容是核心，指纹浏览器+纯净IP是多账号运营必备，需长期投入养成账号权重。",
            source: "深海圈-交流2群"
          },
          {
            title: "开发者成长感悟",
            content: "学员分享：大佬也是不断改错甚至从头再来，'反复折磨'是独立开发者常态，激励社群相互打气。",
            source: "社群励志"
          }
        ]
      },
      "行业情报": {
        raw: "市场动态与趋势\n\n1. 产品定价策略\n- ideaape高端定价模式\n- $99/月的市场接受度\n- MVP到商业化路径\n\n2. AI工具发展\n- Claude Code崛起\n- Prompt工程重要性\n- MCP插件生态\n\n3. 技术栈趋势\n- N8N自动化流行\n- Supabase数据存储\n- Vercel部署主流",
        parsed: [
          {
            title: "高端定价策略震撼",
            content: "ideaape.com以$10/天、$99/月的定价策略成功运营，给社群带来商业模式新思考。",
            source: "市场观察"
          },
          {
            title: "Prompt工程成显学",
            content: "毒舌系列提示词创意爆发，Cursor编码守则广受欢迎，Prompt Engineering成为核心技能。",
            source: "技术趋势"
          },
          {
            title: "自动化工具链成熟",
            content: "N8N+Supabase+Vercel技术栈成主流，自动化工作流和工程化思维受到重视。",
            source: "工具生态"
          }
        ]
      },
      "实用资源": {
        raw: "资源分享与推荐\n\n1. 产品案例\n- aipainpoint.com\n- critora.com\n- ideaape.com\n\n2. 工具平台\n- web.archive.org：网站历史\n- accsmarket.com：账号交易\n- bitbrowser.cn：指纹浏览器\n\n3. 文档教程\n- Creem官方文档\n- Claude Code体验文\n- 产品打磨指南",
        parsed: [
          {
            title: "产品案例集合",
            content: "aipainpoint.com痛点分析、critora.com MVP评测、ideaape.com高端竞品参考",
            source: "社群项目"
          },
          {
            title: "运营工具包",
            content: "web.archive.org研究竞品迭代、accsmarket.com账号交易源头、bitbrowser.cn指纹浏览器",
            source: "工具推荐"
          },
          {
            title: "学习文档资源",
            content: "Creem禁售清单和审核指南、Claude Code使用体验、李江产品界面交互教程",
            source: "文档分享"
          }
        ]
      },
      "价格情报站": {
        raw: "费用与成本信息\n\n1. 竞品定价参考\n- ideaape：$10/天，$99/月\n- 高端定价策略分析\n\n2. 工具成本\n- 指纹浏览器费用\n- 纯净IP成本\n- 账号购买价格\n\n3. 服务宕机\n- Google Cloud大规模宕机\n- Cursor/Claude受影响",
        parsed: [
          {
            title: "竞品高端定价",
            content: "ideaape.com定价$10/天、$99/月，展示痛点分析工具的高价值定位可能性",
            source: "价格参考"
          },
          {
            title: "运营成本预算",
            content: "指纹浏览器月费、纯净IP代理费用、Reddit账号购买成本需要预算",
            source: "成本分析"
          },
          {
            title: "服务中断提醒",
            content: "Google Cloud大规模宕机导致Cursor、Claude等工具无法使用，提醒准备备用方案",
            source: "风险提示"
          }
        ]
      },
      "热门问答": {
        raw: "Q&A精选\n\nQ1: Creem的product id和price id有什么区别？\nA: Creem只有product id，没有price id。要养成阅读官方文档的习惯，避免被AI误导。\n\nQ2: next-intl配置失败怎么办？\nA: 首次建议手动配置以学习理解原理，Claude Code在这种任务上可能比Cursor更有效。\n\nQ3: Reddit如何防封养号？\nA: 高质量内容是核心，使用指纹浏览器+纯净IP进行多账号运营，需要长期投入。\n\nQ4: 如何让AI复制网页组件？\nA: 使用browsertools或playwright等MCP插件，让AI能更精准地定位和模仿网页元素。\n\nQ5: Creem审核被拒怎么办？\nA: 检查是否有NSFW内容、名人图片、儿童相关内容等违规项，参考官方禁售清单。",
        parsed: [
          {
            question: "Creem的product id和price id有什么区别？",
            answer: "Creem只有product id，没有price id。要养成阅读官方文档的习惯，避免被AI误导。",
            source: "支付问题"
          },
          {
            question: "next-intl配置失败怎么办？",
            answer: "首次建议手动配置以学习理解原理，Claude Code在这种任务上可能比Cursor更有效。",
            source: "技术问题"
          },
          {
            question: "Reddit如何防封养号？",
            answer: "高质量内容是核心，使用指纹浏览器+纯净IP进行多账号运营，需要长期投入。",
            source: "运营问答"
          }
        ]
      },
      "风险提醒": {
        raw: "风险警示\n\n1. 服务中断风险\n- Google Cloud宕机\n- 工具链依赖风险\n- 需要备用方案\n\n2. 审核风险\n- Creem审核严格\n- NSFW内容检查\n- 违规内容处罚\n\n3. 账号风险\n- Reddit封号风险\n- 多账号管理复杂\n- 投入成本较高\n\n4. AI误导风险\n- 不读官方文档\n- 过度依赖AI\n- 基础知识缺失",
        parsed: [
          {
            title: "服务中断风险",
            content: "Google Cloud大规模宕机导致Cursor、Claude等核心工具无法使用，需准备备用方案。",
            type: "warning",
            source: "服务风险"
          },
          {
            title: "内容审核风险",
            content: "Creem审核严格，NSFW、名人图片、儿童相关内容均可能导致拒绝，需仔细检查。",
            type: "warning",
            source: "审核风险"
          },
          {
            title: "AI工具误导",
            content: "O3和Cursor可能给出错误信息，必须养成阅读官方文档习惯，不可过度依赖AI。",
            type: "warning",
            source: "使用风险"
          }
        ]
      }
    },
    summary: "技术讨论聚焦Creem支付、多语言国际化、Reddit运营。毒舌系列提示词创意爆发，N8N自动化工作流获赞，aipainpoint.com引发产品思维大讨论。",
    highlights: [
      "🎯 Reddit痛点分析",
      "🔥 毒舌提示词",
      "🤖 N8N自动化"
    ]
  };
  
  // Write the complete data
  fs.writeFileSync(dataPath, JSON.stringify(completeData, null, 2), 'utf-8');
  console.log('✅ Fixed 2025-06-13 with complete content from markdown!');
  console.log('📝 All 8 sections populated with detailed information');
}

// Run the fix
fixJune13();