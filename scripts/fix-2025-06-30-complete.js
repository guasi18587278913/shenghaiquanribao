const fs = require('fs');
const path = require('path');

function fixJune30Data() {
  const dataPath = path.join(__dirname, '..', 'data', '2025-06-30.json');
  
  // Complete data structure based on the markdown content
  const completeData = {
    "date": "2025-06-30",
    "dayOfWeek": "周日",
    "title": "AI日报 - 2025-06-30",
    "description": "两个群聊围绕海外AI产品开发的全链路展开了热烈讨论，内容覆盖从技术工具选型与避坑、云服务与支付渠道，到项目运营与商业化，再到社群线下交流等多个层面。",
    "sections": {
      "今日热点 TOP 3": {
        "raw": "🤝 线下交流与组局：两个群都出现了多地（长沙、郑州、杭州、广州、上海、太原、义乌）成员希望组织线下交流的呼声，并共享了统一的组局入口（生财），反映出社群对深度连接和经验互通的强烈需求。\n💻 Cursor 使用问题：作为核心开发工具，Cursor的稳定性（未响应/卡死）、性能（速度慢）、计费和安全问题在两个群中都被提及。解决方案涉及重启、检查系统资源、清理项目缓存，以及探讨代码隐私安全。\n💰 支付渠道问题：两个群都讨论了海外服务支付，特别是 Stripe 和 Paddle 的使用。重点包括 Stripe 的高风控机制、Paddle 对接的开发测试问题，以及 Creem 作为备选方案。",
        "parsed": [
          {
            "title": "线下交流与组局",
            "content": "两个群都出现了多地（长沙、郑州、杭州、广州、上海、太原、义乌）成员希望组织线下交流的呼声，并共享了统一的组局入口（生财），反映出社群对深度连接和经验互通的强烈需求。",
            "source": "跨联系人共同话题"
          },
          {
            "title": "Cursor 使用问题",
            "content": "作为核心开发工具，Cursor的稳定性（未响应/卡死）、性能（速度慢）、计费和安全问题在两个群中都被提及。解决方案涉及重启、检查系统资源、清理项目缓存，以及探讨代码隐私安全。",
            "source": "跨联系人共同话题"
          },
          {
            "title": "支付渠道问题",
            "content": "两个群都讨论了海外服务支付，特别是 Stripe 和 Paddle 的使用。重点包括 Stripe 的高风控机制（如何识别和处理潜在的欺诈支付/黑卡）、Paddle 对接的开发测试问题，以及 Creem 作为备选方案。",
            "source": "跨联系人共同话题"
          }
        ]
      },
      "工具动态": {
        "raw": "AI工具动态\n\n1. Cursor 使用问题与解决方案\n- 稳定性问题：未响应/卡死等问题频发\n- 性能问题：速度慢，特别是在大型项目中\n- 计费问题：订阅和使用额度的管理\n- 安全问题：代码隐私和数据泄露风险\n- 解决方案：重启、检查系统资源、清理项目缓存\n\n2. AI账号与安全管理\n- Claude订阅策略：通过美区Google Play绑定Wildcard虚拟卡\n- 保持账号、IP、支付地区三者统一以降低封号风险\n- 使用Cursor开发公司项目的代码安全与隐私保护\n\n3. 云服务与服务器选择\n- Vultr和RackNerd服务器稳定性问题\n- Dokploy推荐用于私有化部署\n- Vercel和自部署方案的选型对比",
        "parsed": [
          {
            "type": "topic",
            "title": "AI工具动态",
            "items": [
              "Cursor 使用问题：稳定性（未响应/卡死）、性能（速度慢）、计费和安全问题频发，解决方案包括重启、检查系统资源、清理项目缓存",
              "AI账号安全：Claude订阅推荐通过美区Google Play绑定Wildcard，保持账号、IP、支付地区统一以降低封号风险",
              "云服务选择：Vultr和RackNerd存在稳定性问题，推荐Dokploy用于私有化部署"
            ],
            "source": "深海圈-海外AI产品交流群"
          }
        ]
      },
      "实战经验": {
        "raw": "项目启动阶段经验\n\n1. 前期准备与资源获取\n- Google Cloud免费额度获取：推荐使用招行VISA卡\n- 教育邮箱申请：推荐自己申请ASU.edu\n- MacBook硬件配置建议：内存至少16GB，推荐M4/15寸\n\n2. 技术问题解决\n- Claudia环境变量报错处理\n- 数据库UPDATE操作的唯一键问题\n- n8n/coze等工作流工具的理解和使用\n\n3. 项目分享与运营\n- CodeSharing邀请码分享站案例\n- 产品0-1后的运营策略\n- 项目商业化讨论\n\n4. 开发调试与部署\n- Paddle对接时的Content-Security-Policy报错解决\n- API 429错误排查\n- Vercel和自部署（Dokploy）方案选型",
        "parsed": [
          {
            "title": "前期准备与资源获取",
            "content": "Google Cloud免费额度获取推荐使用招行VISA卡，教育邮箱推荐申请ASU.edu，MacBook配置建议内存至少16GB，推荐M4/15寸",
            "source": "深海圈-交流1群"
          },
          {
            "title": "技术问题解决",
            "content": "涉及Claudia环境变量报错、数据库UPDATE操作的唯一键问题、n8n/coze等工作流工具的理解和使用",
            "source": "深海圈-交流1群"
          },
          {
            "title": "项目分享案例",
            "content": "CodeSharing邀请码分享站的开发经验，以及产品0-1后的运营策略和商业化讨论",
            "source": "深海圈-交流1群"
          }
        ]
      },
      "行业情报": {
        "raw": "海外AI产品开发生态\n\n1. 支付渠道生态\n- Stripe高风控机制和Radar风控系统\n- Paddle对接开发测试\n- Creem作为备选支付方案\n\n2. 云服务生态\n- Vultr和RackNerd服务器选择\n- Dokploy私有化部署方案\n- Vercel部署优化\n\n3. AI工具生态\n- Cursor作为核心开发工具\n- Claude订阅和使用策略\n- Qwen等私有化大模型部署",
        "parsed": [
          {
            "title": "支付渠道生态",
            "content": "Stripe高风控机制需要深入理解，Paddle对接存在技术挑战，Creem可作为备选方案",
            "source": "行业观察"
          },
          {
            "title": "云服务生态",
            "content": "Vultr和RackNerd服务器选择，Dokploy私有化部署方案，Vercel部署优化成为主流选择",
            "source": "行业观察"
          }
        ]
      },
      "实用资源": {
        "raw": "资源链接汇总\n\n1. 线下组局链接\n- https://scys.com/meeting - 各城市线下学习交流活动组织平台\n\n2. 运营经验文章\n- https://scys.com/articleDetail/xq_topic/4845212485155418 - 产品上线后的推广与发展指南\n\n3. 工具推荐\n- Dokploy - 私有化部署方案\n- Continue.dev (Cline) + Qwen - 私有化AI编程助手\n- ASU.edu - 教育邮箱申请",
        "parsed": [
          {
            "title": "线下组局平台",
            "content": "https://scys.com/meeting - 各城市线下学习交流活动组织平台",
            "url": "https://scys.com/meeting",
            "source": "社群资源"
          },
          {
            "title": "运营经验指南",
            "content": "产品上线后的推广与发展指南",
            "url": "https://scys.com/articleDetail/xq_topic/4845212485155418",
            "source": "助教分享"
          },
          {
            "title": "推荐工具",
            "content": "Dokploy私有化部署方案、Continue.dev + Qwen私有化AI编程助手、ASU.edu教育邮箱",
            "source": "社群推荐"
          }
        ]
      },
      "价格情报站": {
        "raw": "订阅与费用信息\n\n1. Claude订阅策略\n- 推荐通过美区Google Play订阅\n- 使用Wildcard虚拟卡绑定\n- 确保账号、IP、支付地区统一\n\n2. Google Cloud费用\n- 可通过招行VISA卡获取免费额度\n- 国内全币种信用卡可成功绑定\n\n3. MacBook配置价格建议\n- 基础配置：16GB内存\n- 推荐配置：24GB+1TB\n- 屏幕尺寸：15寸获得更好体验",
        "parsed": [
          {
            "title": "Claude订阅",
            "content": "推荐通过美区Google Play绑定Wildcard虚拟卡订阅，确保账号、IP、支付地区统一以降低封号风险",
            "source": "深海圈-交流2群"
          },
          {
            "title": "Google Cloud",
            "content": "可通过招行VISA等国内全币种信用卡获取免费额度",
            "source": "深海圈-交流1群"
          },
          {
            "title": "MacBook配置",
            "content": "开发需求建议内存至少16GB，预算充足推荐24GB+1TB，屏幕15寸",
            "source": "深海圈-交流1群"
          }
        ]
      },
      "热门问答": {
        "raw": "Q&A精选\n\nQ1: 如何避免Claude封号？\nA: 推荐通过美区Google Play绑定Wildcard虚拟卡订阅，确保账号、IP、支付地区三者统一。\n\nQ2: Cursor开发公司项目是否安全？\nA: 存在代码数据泄露风险，敏感项目建议采用私有化部署的大模型（如Qwen）或使用隐私模式。\n\nQ3: Stripe支付被拦截怎么办？\nA: 被拦截的高风险支付应视为成功规避欺诈风险，信任其Radar风控系统，无需手动拉黑用户。\n\nQ4: 如何获取Google Cloud免费额度？\nA: 使用国内发行的全币种VISA卡（如招行）可成功绑定并获取免费额度。\n\nQ5: Paddle对接报错如何解决？\nA: Content-Security-Policy问题需要仔细阅读官方文档，解决本地开发环境的域名配置问题。",
        "parsed": [
          {
            "question": "如何避免Claude封号？",
            "answer": "推荐通过美区Google Play绑定Wildcard虚拟卡订阅，确保账号、IP、支付地区三者统一。",
            "source": "深海圈-交流2群"
          },
          {
            "question": "Cursor开发公司项目是否安全？",
            "answer": "存在代码数据泄露风险，敏感项目建议采用私有化部署的大模型（如Qwen）或使用隐私模式。",
            "source": "跨群体共识"
          },
          {
            "question": "Stripe支付被拦截怎么办？",
            "answer": "被拦截的高风险支付应视为成功规避欺诈风险，信任其Radar风控系统，无需手动拉黑用户。",
            "source": "深海圈-交流2群"
          }
        ]
      },
      "风险提醒": {
        "raw": "风险警示\n\n1. 支付渠道风险\n- 依赖单一支付渠道（如Stripe）风险较高\n- 可能因风控问题导致封号和资金冻结\n- 建议准备多个收款账号，深入了解各平台风控逻辑\n\n2. 代码安全风险\n- 使用Cursor等云端AI工具开发商业项目存在代码泄露风险\n- 敏感项目应采用私有化部署方案\n- 需要注意隐私模式的使用\n\n3. 账号安全风险\n- Claude等AI服务存在封号风险\n- 需要保持账号、IP、支付地区一致性\n- 避免频繁切换使用环境\n\n4. 硬件故障风险\n- MacBook摔后可能出现硬件问题\n- 建议及时进行Apple Store检测\n- 重要数据需要及时备份",
        "parsed": [
          {
            "title": "支付渠道风险",
            "content": "依赖单一支付渠道风险高，可能因风控导致封号和资金冻结，建议准备多个收款账号并深入了解各平台风控逻辑",
            "type": "warning",
            "source": "跨群体共识"
          },
          {
            "title": "代码安全风险",
            "content": "使用Cursor等云端AI工具开发商业项目存在代码泄露风险，敏感项目应采用私有化部署方案",
            "type": "warning",
            "source": "跨群体共识"
          },
          {
            "title": "账号安全风险",
            "content": "Claude等AI服务存在封号风险，需保持账号、IP、支付地区一致性，避免频繁切换使用环境",
            "type": "warning",
            "source": "深海圈-交流2群"
          }
        ]
      }
    },
    "summary": "两个群聊围绕海外AI产品开发的全链路展开了热烈讨论，内容覆盖从技术工具选型与避坑、云服务与支付渠道，到项目运营与商业化，再到社群线下交流等多个层面。重点关注Cursor使用问题、支付渠道风控、代码安全等核心痛点。",
    "highlights": [
      "🤝 线下交流与组局",
      "💻 Cursor使用问题",
      "💰 支付渠道风控"
    ]
  };

  // Backup existing file
  const backupPath = dataPath + '.backup-' + Date.now();
  if (fs.existsSync(dataPath)) {
    fs.copyFileSync(dataPath, backupPath);
    console.log('✅ Created backup:', backupPath);
  }

  // Write the complete data
  fs.writeFileSync(dataPath, JSON.stringify(completeData, null, 2), 'utf-8');
  console.log('✅ Fixed 2025-06-30.json with complete content');
  console.log('📝 Added sections:');
  Object.keys(completeData.sections).forEach(section => {
    const parsed = completeData.sections[section].parsed;
    console.log(`  - ${section}: ${parsed.length} items`);
  });
}

// Run the fix
fixJune30Data();