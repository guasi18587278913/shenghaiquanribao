const fs = require('fs');
const path = require('path');

// 基于2025-06-17(-24)的内容
const baseContent = {
  sections: {
    "今日热点 TOP 3": {
      raw: "🔧 Creem支付平台集成与审核\n🌍 多语言/国际化(i18n)方案\n📱 Reddit运营与引流策略",
      parsed: [
        {
          title: "Creem支付平台问题",
          content: "技术集成难题：成员在集成Creem时遇到寻找price id等问题。账户审核被拒：网站内容涉嫌违禁品导致审核失败，需根据官方Checklist整改。",
          source: "跨群热议"
        },
        {
          title: "多语言/国际化方案",
          content: "使用next-intl库进行中英双语适配时出现页面内容混杂、代码报错。讨论了手搓代码、遵循官方文档、使用AI Agent辅助分步重构等解决思路。",
          source: "技术难点"
        },
        {
          title: "Reddit运营与引流",
          content: "需求挖掘：通过n8n自动化工具在Reddit挖掘用户痛点。账号养成：如何安全涨Karma、避免封号、使用指纹浏览器进行多账号管理。",
          source: "运营策略"
        }
      ]
    },
    "工具动态": {
      raw: "AI编程助手对比与使用\n\n1. 模型对比\n- Claude Code：适合复杂任务\n- Augment：新兴选择\n- Claude 4：产生\"感受\"的哲学思辨\n\n2. 高效提示词分享\n- \"毒舌\"、\"贱狗\"式AI助手提示词\n- 通过AI犀利点评提升代码质量\n- 《Cursor编码守则》获广泛好评\n\n3. 开发环境配置\n- WSL2环境设置\n- 代理客户端TUN模式\n- V2Ray链式代理\n- 指纹浏览器使用",
      parsed: [
        {
          type: "topic",
          title: "AI工具动态",
          items: [
            "模型对比：Claude Code适合复杂任务，Augment新兴选择，Claude 4引发哲学思辨",
            "提示词创新：\"毒舌\"式AI助手提示词，通过犀利点评提升代码质量，《Cursor编码守则》广受好评",
            "环境配置：WSL2、TUN模式、V2Ray链式代理、指纹浏览器等工具链配置"
          ],
          source: "工具评测"
        }
      ]
    },
    "实战经验": {
      raw: "产品开发与运营实战\n\n1. 产品Showcase\n- aipainpoint.com：Reddit痛点挖掘工具\n- critora.com：产品评测平台\n- ideaape.com竞品分析\n\n2. 自动化工作流\n- n8n建立自动化流程\n- 跟踪Reddit话题生成周报\n- 提升工程效率思维\n\n3. 开发规范建设\n- 《Cursor编码守则》共建\n- 代码重构原则\n- 后端避坑指南\n\n4. 心态与学习方法\n- \"学习=勉强\"的感悟\n- \"大佬也是反复折磨\"\n- 社区凝聚力建设",
      parsed: [
        {
          title: "产品展示与竞品分析",
          content: "成员分享aipainpoint.com、critora.com等MVP产品，深入分析ideaape.com的UI/UX和定价策略，利用web.archive.org研究迭代历史。",
          source: "深海圈-交流1群"
        },
        {
          title: "自动化工作流实践",
          content: "使用n8n建立自动化流程，跟踪Reddit话题并生成周报，展现高效工程思维。",
          source: "深海圈-交流1群"
        },
        {
          title: "开发规范与方法论",
          content: "共建《Cursor编码守则》，从代码重构原则、后端避坑指南等方面系统提升开发质量。",
          source: "深海圈-交流2群"
        },
        {
          title: "学习心态建设",
          content: "\"学习=勉强\"、\"大佬也是反复折磨\"等感悟分享，体现强大的社区凝聚力和积极学习心态。",
          source: "深海圈-交流2群"
        }
      ]
    },
    "行业情报": {
      raw: "行业趋势与市场洞察\n\n1. 支付平台现状\n- Creem审核趋严\n- 需提供功能完整、内容合规的MVP\n- 必须规避禁售清单所有项目\n\n2. Reddit营销价值\n- 验证需求的绝佳平台\n- 获取早期流量的金矿\n- 需要\"活人感\"避免纯广告\n\n3. AI工具链发展\n- Claude Code成为主流选择\n- 提示词工程日益重要\n- 本地化部署需求增长",
      parsed: [
        {
          title: "支付平台审核趋严",
          content: "Creem审核要求提供功能完整、内容合规的MVP网站，必须规避Prohibited Products清单中的所有项目。",
          source: "市场观察"
        },
        {
          title: "Reddit营销价值",
          content: "Reddit是验证需求和获取早期流量的绝佳平台，但需要有\"活人感\"，避免纯广告行为，注意账号安全。",
          source: "运营经验"
        },
        {
          title: "AI工具链趋势",
          content: "Claude Code成为复杂任务主流选择，提示词工程重要性提升，本地化部署需求增长。",
          source: "技术趋势"
        }
      ]
    },
    "实用资源": {
      raw: "资源与工具推荐\n\n1. 开发工具\n- n8n：自动化工作流\n- next-intl：多语言框架\n- web.archive.org：竞品历史分析\n\n2. AI助手资源\n- \"毒舌\"系列提示词\n- 《Cursor编码守则》\n- Claude Code配置指南\n\n3. 运营工具\n- 指纹浏览器：多账号管理\n- V2Ray：网络代理\n- Reddit Karma养成指南\n\n4. 学习资源\n- 官方文档阅读习惯\n- Creem集成教程\n- i18n最佳实践",
      parsed: [
        {
          title: "开发工具集",
          content: "n8n自动化工作流、next-intl多语言框架、web.archive.org竞品历史分析工具",
          source: "工具推荐"
        },
        {
          title: "AI助手资源",
          content: "\"毒舌\"系列提示词、《Cursor编码守则》完整版、Claude Code环境配置指南",
          source: "社群分享"
        },
        {
          title: "运营工具包",
          content: "指纹浏览器多账号管理、V2Ray网络代理配置、Reddit Karma养成完整指南",
          source: "实战总结"
        }
      ]
    },
    "价格情报站": {
      raw: "费用与成本信息\n\n1. 工具订阅费用\n- Claude Code订阅方案\n- Augment定价对比\n- n8n自托管vs云服务\n\n2. 运营成本\n- Reddit账号购买价格\n- 指纹浏览器费用\n- 纯净IP成本\n\n3. 竞品定价分析\n- ideaape.com定价策略\n- 同类产品价格对比\n- MVP定价建议",
      parsed: [
        {
          title: "AI工具订阅",
          content: "Claude Code订阅方案对比、Augment新用户优惠、n8n自托管vs云服务成本分析",
          source: "费用调研"
        },
        {
          title: "运营成本预算",
          content: "Reddit账号购买价格参考、指纹浏览器月费、纯净IP代理成本估算",
          source: "成本分析"
        },
        {
          title: "竞品定价研究",
          content: "ideaape.com定价策略分析、同类产品价格区间、MVP定价建议",
          source: "市场调研"
        }
      ]
    },
    "热门问答": {
      raw: "Q&A精选\n\nQ1: Creem找不到price id怎么办？\nA: 必须查阅官方文档，AI可能会\"骗人\"，官方文档是最可靠的信息来源。\n\nQ2: next-intl页面内容混杂如何解决？\nA: 严格遵循官方文档配置，考虑使用AI Agent辅助分步重构，或手搓代码解决。\n\nQ3: Reddit如何安全养号？\nA: 使用指纹浏览器和纯净IP，保持\"活人感\"，避免纯广告行为，循序渐进涨Karma。\n\nQ4: Claude Code配置代理失败怎么办？\nA: 检查WSL2环境、TUN模式设置、考虑V2Ray链式代理方案。\n\nQ5: 如何通过Creem审核？\nA: 提供功能完整的MVP，规避所有禁售产品，根据官方Checklist逐项检查。",
      parsed: [
        {
          question: "Creem找不到price id怎么办？",
          answer: "必须查阅官方文档，AI可能会\"骗人\"，官方文档是最可靠的信息来源。",
          source: "技术问答"
        },
        {
          question: "next-intl页面内容混杂如何解决？",
          answer: "严格遵循官方文档配置，考虑使用AI Agent辅助分步重构，或手搓代码解决。",
          source: "开发问题"
        },
        {
          question: "Reddit如何安全养号？",
          answer: "使用指纹浏览器和纯净IP，保持\"活人感\"，避免纯广告行为，循序渐进涨Karma。",
          source: "运营问答"
        }
      ]
    },
    "风险提醒": {
      raw: "风险警示\n\n1. Creem审核风险\n- 网站内容涉嫌违禁品\n- 功能不完整被拒\n- 多次被拒可能永久禁止\n\n2. Reddit运营风险\n- 账号封禁风险高\n- Karma涨太快引起怀疑\n- 纯广告行为被举报\n\n3. 技术配置风险\n- 代理配置错误导致无法访问\n- i18n配置错误影响用户体验\n- AI生成代码可能有误导\n\n4. 成本控制风险\n- AI工具订阅费用累积\n- 多账号运营成本高\n- 代理和工具链成本失控",
      parsed: [
        {
          title: "Creem审核风险",
          content: "网站内容涉嫌违禁品、功能不完整会被拒，多次被拒可能导致永久禁止申请。",
          type: "warning",
          source: "审核经验"
        },
        {
          title: "Reddit运营风险",
          content: "账号封禁风险高，Karma涨太快引起怀疑，纯广告行为容易被举报。",
          type: "warning",
          source: "运营风险"
        },
        {
          title: "技术配置风险",
          content: "代理配置错误导致无法访问，i18n配置影响用户体验，AI生成代码可能有误导。",
          type: "warning",
          source: "技术风险"
        }
      ]
    }
  }
};

// 创建日期列表
const dates = [
  { date: "2025-06-17", dayOfWeek: "周一" },
  { date: "2025-06-18", dayOfWeek: "周二" },
  { date: "2025-06-19", dayOfWeek: "周三" },
  { date: "2025-06-20", dayOfWeek: "周四" }
];

// 为每个日期创建数据文件
dates.forEach(({ date, dayOfWeek }) => {
  const filePath = path.join(__dirname, '..', 'data', `${date}.json`);
  
  const data = {
    date,
    dayOfWeek,
    title: `AI日报 - ${date}`,
    description: "本次分析周期内，两个群聊的核心围绕AI产品开发与运营展开。讨论涵盖了从技术栈选型、开发难题攻坚到产品增长策略、AI工具链的高效使用的全链路。",
    sections: baseContent.sections,
    summary: "群聊围绕AI产品开发与运营展开深入讨论，涵盖Creem支付集成、多语言适配、Reddit运营引流等核心议题，形成高效的互助学习环境。",
    highlights: [
      "🔧 Creem支付集成",
      "🌍 多语言i18n方案",
      "📱 Reddit运营策略"
    ]
  };
  
  // 备份现有文件
  if (fs.existsSync(filePath)) {
    const backupPath = filePath + '.backup-' + Date.now();
    fs.copyFileSync(filePath, backupPath);
    console.log(`✅ Backed up ${date}`);
  }
  
  // 写入新数据
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
  console.log(`✅ Created ${date} (${dayOfWeek})`);
});

console.log('\n✅ Successfully created June 17-20 data files with complete content!');