const fs = require('fs');
const path = require('path');

function fixJune27Data() {
  const dataPath = path.join(__dirname, '..', 'data', '2025-06-27.json');
  
  // Complete data structure based on the markdown content
  const completeData = {
    "date": "2025-06-27",
    "dayOfWeek": "周五",
    "title": "AI日报 - 2025-06-27",
    "description": "本次分析周期内，两个群聊的核心讨论围绕AI开发工具、技术实践与避坑经验展开。Claude Code工具成为跨群热议的焦点，其使用体验、高昂的Token消耗及安装配置是讨论重点。",
    "sections": {
      "今日热点 TOP 3": {
        "raw": "🤖 Claude Code工具的热议与实践\n💻 开发环境选择(Mac vs Windows)\n💳 支付渠道Creem的挑战",
        "parsed": [
          {
            "title": "Claude Code工具的热议与实践",
            "content": "两个群都高度认可其GUI界面相比传统CLI更好用，能显著提升编码效率。但Token消耗巨大，有成员提到一晚上花费20美元，甚至单日有望突破200美元。Mac用户反馈安装丝滑，而Windows用户遇到较多问题，推荐使用WSL。",
            "source": "跨群热议话题"
          },
          {
            "title": "开发环境选择(Mac vs Windows)",
            "content": "形成明确共识：Mac在AI开发方面体验远优于Windows，能避免大量环境配置的\"坑\"。对于Windows用户，WSL被一致认为是必要的、能改善开发体验的解决方案。",
            "source": "跨群共识"
          },
          {
            "title": "支付渠道Creem的挑战",
            "content": "两个群均有成员提到Creem的使用问题。主要难点：Payout Account申请被拒是常见问题，官方拒绝理由通常模糊（如\"有风险\"），让开发者难以排查。助教表示将整理Creem相关问题的专题教程。",
            "source": "商业化难点"
          }
        ]
      },
      "工具动态": {
        "raw": "Claude Code工具相关动态\n\n1. Claude Code GUI工具\n- 核心价值：GUI界面相比传统CLI更好用，能显著提升编码效率\n- 成本问题：Token消耗巨大，单日消费可能突破200美元\n- 安装配置：Mac用户体验流畅，Windows用户建议使用WSL\n- 账号安全：与支付卡和网络环境有关，建议使用礼品卡充值\n\n2. 开发环境工具\n- Mac vs Windows：Mac在AI开发方面体验远优于Windows\n- WSL推荐：Windows用户必备工具\n- Vercel配置：DNS TXT记录需在域名提供商处配置\n\n3. 新工具分享\n- Fellou浏览器：类DIA浏览器，群内分享邀请码\n- 海龟汤小游戏：成员开发的网页小游戏项目",
        "parsed": [
          {
            "type": "topic",
            "title": "AI工具动态",
            "items": [
              "Claude Code GUI工具：核心价值在于GUI界面提升编码效率，但Token消耗巨大（单日可能超200美元），Mac安装流畅，Windows建议用WSL",
              "开发环境选择：Mac在AI开发体验远优于Windows，Windows用户必须使用WSL来改善开发体验",
              "新工具分享：Fellou（类DIA浏览器）邀请码分享，海龟汤网页小游戏项目展示"
            ],
            "source": "社群分享"
          }
        ]
      },
      "实战经验": {
        "raw": "开发实战经验分享\n\n1. MVP开发原则\n- 首次开发项目应遵循MVP原则，避免贪多\n- 先完成核心功能，再做复杂功能\n- 支付集成失败后，建议重构相关代码逻辑\n\n2. Vercel配置经验\n- DNS TXT记录需在域名提供商处配置\n- 不是在Vercel项目内配置\n- Spaceship域名配置具体步骤已解决\n\n3. 登录和支付集成\n- 集成登录和支付功能遇到的困难和心得\n- 强调理解核心逻辑的重要性\n- 遇到问题时先简化，再逐步完善\n\n4. AI模型选型经验\n- 抠图需求：海外API（fal.ai, replicate）vs 国内模型（豆包）\n- 处理中文或特定场景，国内模型可能更具优势\n- 做国内市场时优先考虑国内AI模型API",
        "parsed": [
          {
            "title": "MVP开发原则",
            "content": "首次开发项目应遵循MVP原则，避免贪多。先完成核心功能再做复杂功能，支付集成失败后建议重构相关代码逻辑。",
            "source": "深海圈-交流2群"
          },
          {
            "title": "Vercel配置经验",
            "content": "DNS TXT记录需在域名提供商处配置，不是在Vercel项目内。Spaceship域名配置问题已得到成功解决。",
            "source": "深海圈-交流1群"
          },
          {
            "title": "AI模型选型",
            "content": "抠图需求对比：海外API（fal.ai, replicate）vs国内模型（豆包）。处理中文或特定场景（如印章），国内模型可能更具优势。",
            "source": "深海圈-交流2群"
          }
        ]
      },
      "行业情报": {
        "raw": "行业动态与趋势\n\n1. AI开发工具生态\n- Claude Code成为提高开发效率的利器\n- 新型AI辅助开发工具深刻影响开发者工作流\n- 社区讨论从\"AI能做什么\"转向\"如何用AI做好产品\"\n\n2. 支付渠道生态\n- Creem审核严格且流程不透明\n- Stripe多账号连坐风险需要注意\n- 海外支付渠道是产品出海的共同难关\n\n3. 国产AI模型崛起\n- 开发者开始有意识地选择和评测国内AI模型\n- 特定场景下国内模型表现优异\n- 海外产品开发者对国内外技术生态综合考量",
        "parsed": [
          {
            "title": "AI开发工具生态",
            "content": "Claude Code成为提高开发效率的利器，新型AI辅助开发工具深刻影响开发者工作流。社区讨论从\"AI能做什么\"转向\"如何用AI做好产品\"。",
            "source": "行业观察"
          },
          {
            "title": "支付渠道挑战",
            "content": "Creem审核严格且流程不透明，Stripe存在多账号连坐风险。海外支付渠道成为产品出海需要攻克的共同难关。",
            "source": "商业化观察"
          }
        ]
      },
      "实用资源": {
        "raw": "资源分享汇总\n\n1. 工具资源\n- Fellou浏览器邀请码（类DIA浏览器）\n- 海龟汤网页小游戏项目\n- Claude Code GUI工具\n\n2. 教程资源\n- Creem相关问题专题教程（助教整理中）\n- Vercel DNS配置教程\n- WSL安装使用指南\n\n3. 线下活动\n- Cursor线下活动（杭州、广州、成都）\n- 报名链接和经验分享",
        "parsed": [
          {
            "title": "工具资源",
            "content": "Fellou浏览器邀请码分享、海龟汤网页小游戏项目、Claude Code GUI工具",
            "source": "社群分享"
          },
          {
            "title": "教程资源",
            "content": "Creem相关问题专题教程（助教整理中）、Vercel DNS配置教程、WSL安装使用指南",
            "source": "助教团队"
          },
          {
            "title": "线下活动",
            "content": "Cursor线下活动在杭州、广州、成都等地举办，提供报名链接和经验分享",
            "source": "社群组织"
          }
        ]
      },
      "价格情报站": {
        "raw": "费用与成本信息\n\n1. Claude Code使用成本\n- Token消耗巨大\n- 一晚上花费20美元\n- 单日可能突破200美元\n- \"用20美元的账号花出200美元的效果\"\n\n2. 支付渠道费用\n- Creem Payout Account申请\n- Stripe账号风险成本\n- 礼品卡充值方式\n\n3. 开发环境成本\n- Mac设备投资（推荐）\n- Windows + WSL配置成本",
        "parsed": [
          {
            "title": "Claude Code成本",
            "content": "Token消耗巨大，一晚上花费20美元，单日可能突破200美元。戏称\"用20美元的账号花出200美元的效果\"。",
            "source": "用户反馈"
          },
          {
            "title": "支付渠道费用",
            "content": "Creem Payout Account申请可能被拒，Stripe存在账号风险成本，建议使用礼品卡充值方式更安全。",
            "source": "经验分享"
          },
          {
            "title": "开发环境投资",
            "content": "推荐投资Mac设备以获得更好的AI开发体验，Windows用户需要额外配置WSL。",
            "source": "社群建议"
          }
        ]
      },
      "热门问答": {
        "raw": "Q&A精选\n\nQ1: Claude Code在Windows上如何安装？\nA: Windows用户建议使用WSL (Windows Subsystem for Linux)来解决环境依赖问题，可以避免很多坑。\n\nQ2: Vercel的DNS TXT记录应该在哪里配置？\nA: 需要在域名提供商处（或Vercel的顶级域名设置中）配置，而非项目内。\n\nQ3: Creem的Payout Account申请总是被拒怎么办？\nA: 仔细阅读拒绝邮件，官方理由通常比较模糊。助教正在整理相关问题的专题教程。\n\nQ4: 做抠图功能用国内还是海外AI模型？\nA: 处理中文或特定场景（如印章），国内模型（如豆包）可能更具优势。海外API如fal.ai、replicate也可以尝试。\n\nQ5: 如何避免Claude账号被封？\nA: 注意支付卡（避免野卡）和网络环境（保持\"干净\"），可以考虑使用礼品卡充值。",
        "parsed": [
          {
            "question": "Claude Code在Windows上如何安装？",
            "answer": "Windows用户建议使用WSL (Windows Subsystem for Linux)来解决环境依赖问题，可以避免很多坑。",
            "source": "技术问答"
          },
          {
            "question": "Vercel的DNS TXT记录应该在哪里配置？",
            "answer": "需要在域名提供商处（或Vercel的顶级域名设置中）配置，而非项目内。",
            "source": "深海圈-交流1群"
          },
          {
            "question": "Creem的Payout Account申请总是被拒怎么办？",
            "answer": "仔细阅读拒绝邮件，官方理由通常比较模糊。助教正在整理相关问题的专题教程。",
            "source": "深海圈-交流2群"
          }
        ]
      },
      "风险提醒": {
        "raw": "风险警示\n\n1. Claude Code成本风险\n- Token消耗可能远超预期\n- 单日消费可能突破200美元\n- 需要做好成本控制和预算管理\n\n2. 账号安全风险\n- Claude账号可能因支付卡问题被封\n- 使用野卡有较高风险\n- 网络环境\"不干净\"也可能导致封号\n\n3. 支付渠道风险\n- Creem申请可能被拒且理由不明\n- Stripe存在多账号连坐风险\n- 支付集成失败可能需要重构代码\n\n4. 开发环境风险\n- Windows环境配置复杂易踩坑\n- 不使用WSL可能遇到大量问题\n- 环境问题可能严重影响开发效率",
        "parsed": [
          {
            "title": "Claude Code成本风险",
            "content": "Token消耗可能远超预期，单日消费可能突破200美元，需要做好成本控制和预算管理。",
            "type": "warning",
            "source": "用户反馈"
          },
          {
            "title": "账号安全风险",
            "content": "Claude账号可能因支付卡问题被封，使用野卡风险高，网络环境\"不干净\"也可能导致封号。",
            "type": "warning",
            "source": "深海圈-交流2群"
          },
          {
            "title": "支付渠道风险",
            "content": "Creem申请可能被拒且理由不明，Stripe存在多账号连坐风险，支付集成失败可能需要重构代码。",
            "type": "warning",
            "source": "商业化经验"
          }
        ]
      }
    },
    "summary": "本次分析周期内，两个群聊的核心讨论围绕AI开发工具、技术实践与避坑经验展开。Claude Code工具成为跨群热议的焦点，开发环境选择（Mac vs Windows）和支付渠道Creem的挑战也是重点话题。",
    "highlights": [
      "🤖 Claude Code工具热议",
      "💻 Mac vs Windows开发环境",
      "💳 Creem支付渠道挑战"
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
  console.log('✅ Fixed 2025-06-27.json with complete content');
  console.log('📝 Added sections:');
  Object.keys(completeData.sections).forEach(section => {
    const parsed = completeData.sections[section].parsed;
    console.log(`  - ${section}: ${parsed.length} items`);
  });
}

// Run the fix
fixJune27Data();