const fs = require('fs');
const path = require('path');

function fixJune25Data() {
  const dataPath = path.join(__dirname, '..', 'data', '2025-06-25.json');
  
  // Complete data structure based on the markdown content
  const completeData = {
    "date": "2025-06-25",
    "dayOfWeek": "周二",
    "title": "AI日报 - 2025-06-25",
    "description": "两个群聊展现了极高的活跃度，讨论内容全面覆盖了海外AI产品开发的各个环节。核心议题集中在支付渠道（特别是Creem）的申请与避坑、AI编程工具的高级应用与评测、技术难题的排查，以及产品战略与个人成长。",
    "sections": {
      "今日热点 TOP 3": {
        "raw": "💳 Creem支付渠道的挑战与对策\n🤖 AI工具的使用与学习\n🧭 产品战略与个人成长",
        "parsed": [
          {
            "title": "Creem支付渠道的挑战与对策",
            "content": "申请被拒问题深入讨论：被拒一次后短期内无法再次申请，拒绝可能针对网站而非个人。通过clarity工具发现审核人员仅快速浏览首页，主要风险点是AI生图（特别是NSFW内容）、客户评价不真实、未使用企业邮箱等。",
            "source": "跨群热议"
          },
          {
            "title": "AI工具的使用与学习",
            "content": "模型选择共识：GPT-4o适合日常小问题，O3/Gemini Pro 2.5适合复杂分析和重构，Claude适合代码任务。Cursor应用深入探讨\"一个任务一个对话框\"实践，通过修改User Rule优化模型表现。",
            "source": "技术讨论"
          },
          {
            "title": "产品战略与个人成长",
            "content": "强调\"慢就是快\"的学习理念，要练好内功、看懂AI写的每一行代码。产品开发前要做好竞品分析，寻找市场中实力不强但能盈利的对手，产品设计可学习竞品巧妙规避技术难题的思路。",
            "source": "战略思维"
          }
        ]
      },
      "工具动态": {
        "raw": "AI模型评测与工具更新\n\n1. 大模型横向评测\n- Gemini Pro 2.5：中文文本分析表现最佳\n- O3 (GPT-4o)：复杂分析和重构能力强\n- Claude Opus 4：代码任务表现优秀\n- GPT-4o：适合日常小问题\n\n2. Cursor高级应用\n- Moore助教分享Claude Code in Cursor的高级规则(User Rule)\n- \"一个任务一个对话框\"的最佳实践\n- 通过修改User Rule优化模型表现\n\n3. 支付工具更新\n- Creem申请被拒问题普遍\n- Paypro Global和Paddle作为备选方案\n- 建议使用测试账号进行功能调试",
        "parsed": [
          {
            "type": "topic",
            "title": "AI工具动态",
            "items": [
              "大模型评测：Gemini Pro 2.5中文文本分析最佳，O3复杂分析强，Claude代码任务优秀",
              "Cursor高级技巧：Moore助教分享高级规则，\"一个任务一个对话框\"实践，User Rule优化",
              "支付工具：Creem申请难度大，推荐Paypro Global和Paddle作为备选"
            ],
            "source": "工具评测"
          }
        ]
      },
      "实战经验": {
        "raw": "开发实战与问题解决\n\n1. 支付渠道申请经验\n- Creem被拒后短期内无法再申请\n- 审核人员仅快速浏览首页\n- AI生图产品属于高风险类别\n- 建议先用测试环境跑通功能\n\n2. 技术问题排查\n- Google登录localhost的ERR_SSL_PROTOCOL_ERROR错误\n- 需检查.env配置文件，确保使用http://而非https://\n- Postman调试CURL请求技巧\n- Cloudflare/Supabase环境配置\n\n3. 李荣禄复盘分享\n- 激发社区强烈共鸣\n- 真诚分享获得广泛认可\n- 形成互相加油打气的正向氛围\n\n4. 学习路径规划\n- \"慢就是快\"的学习理念\n- 练好内功，看懂每一行代码\n- 基础知识是利用AI的根本",
        "parsed": [
          {
            "title": "支付渠道申请避坑",
            "content": "Creem被拒后短期内无法再申请，审核人员仅快速浏览首页。AI生图产品属于高风险类别，建议先用测试环境跑通功能，网站完善后再申请。",
            "source": "实践经验"
          },
          {
            "title": "技术问题解决方案",
            "content": "Google登录ERR_SSL_PROTOCOL_ERROR需检查.env配置，确保本地开发使用http://。掌握Postman调试CURL请求、Cloudflare/Supabase环境配置技巧。",
            "source": "深海圈-交流2群"
          },
          {
            "title": "社区励志分享",
            "content": "李荣禄的复盘长文激发强烈社区共鸣，大量成员被其真诚分享所激励，形成互相加油打气的正向氛围。",
            "source": "深海圈-交流1群"
          },
          {
            "title": "学习方法论",
            "content": "\"慢就是快\"的学习理念，强调练好内功、看懂AI写的每一行代码。基础知识是利用AI解决问题的根本。",
            "source": "学习指导"
          }
        ]
      },
      "行业情报": {
        "raw": "行业趋势与市场分析\n\n1. 支付渠道现状\n- AI生图产品在主流支付网关属于高风险类别\n- Creem审核严格，容易被拒\n- 需要准备多个备选支付方案\n\n2. AI工具发展趋势\n- 组合使用多个AI模型成为主流\n- 工具组合优于单一依赖\n- 中文处理能力成为重要评测指标\n\n3. 产品开发策略\n- 产品调研应先于技术实现\n- 不要沉迷技术，要做好竞品分析\n- 可学习竞品巧妙规避技术难题的思路",
        "parsed": [
          {
            "title": "支付渠道现状",
            "content": "AI生图产品在主流支付网关属于高风险类别，Creem审核严格容易被拒，需要准备多个备选支付方案。",
            "source": "市场观察"
          },
          {
            "title": "AI工具趋势",
            "content": "组合使用多个AI模型成为主流策略，工具组合优于单一依赖。中文处理能力成为重要评测指标。",
            "source": "技术趋势"
          },
          {
            "title": "产品开发策略",
            "content": "产品调研应先于技术实现，不要沉迷技术要做好竞品分析，学习竞品巧妙规避技术难题的思路。",
            "source": "战略分析"
          }
        ]
      },
      "实用资源": {
        "raw": "资源分享与工具推荐\n\n1. 高级规则分享\n- Claude Code in Cursor的高级规则(User Rule)\n- Moore助教提供的详细配置文档\n- 引发群友广泛关注和学习热情\n\n2. 测试工具\n- Clarity工具：分析网站访问行为\n- Postman：API调试必备工具\n- 测试账号：Creem功能调试\n\n3. 替代方案\n- Paypro Global：Creem替代支付\n- Paddle：备选支付渠道\n- 企业邮箱：提高审核通过率\n\n4. 学习资源\n- 官方文档+AI生成代码示例\n- 李荣禄复盘长文\n- 社群经验总结",
        "parsed": [
          {
            "title": "高级规则配置",
            "content": "Moore助教分享的Claude Code in Cursor高级规则(User Rule)，详细配置文档引发广泛学习热情。",
            "source": "深海圈-交流1群"
          },
          {
            "title": "测试工具集",
            "content": "Clarity分析网站访问行为，Postman进行API调试，Creem测试账号进行功能调试。",
            "source": "工具推荐"
          },
          {
            "title": "支付替代方案",
            "content": "Paypro Global和Paddle作为Creem替代方案，使用企业邮箱提高审核通过率。",
            "source": "方案推荐"
          }
        ]
      },
      "价格情报站": {
        "raw": "订阅费用与成本信息\n\n1. Bolt订阅提醒\n- WildCard关于Bolt消费失败提醒\n- 月底将有一批自动续费\n- 需立即登录Bolt官网取消订阅\n- 避免不必要的扣费或卡片冻结\n\n2. AI模型成本\n- GPT-4o：日常使用成本较低\n- O3/Gemini Pro 2.5：复杂任务成本较高\n- Claude：代码任务性价比高\n\n3. 支付渠道费用\n- Creem：申请费用和手续费\n- Paypro Global：替代方案成本\n- Paddle：备选渠道费率",
        "parsed": [
          {
            "title": "Bolt订阅警告",
            "content": "WildCard提醒Bolt消费失败，月底将有自动续费，需立即登录取消订阅，避免扣费或卡片冻结。",
            "source": "紧急提醒"
          },
          {
            "title": "AI模型成本对比",
            "content": "GPT-4o日常使用成本低，O3/Gemini Pro 2.5复杂任务成本高，Claude代码任务性价比高。",
            "source": "成本分析"
          },
          {
            "title": "支付渠道费率",
            "content": "Creem申请和手续费，Paypro Global替代方案成本，Paddle备选渠道费率对比。",
            "source": "费用对比"
          }
        ]
      },
      "热门问答": {
        "raw": "Q&A精选\n\nQ1: Creem申请被拒怎么办？\nA: 被拒后短期内无法再申请，建议使用Paypro Global或Paddle作为替代方案。先用测试账号调试，网站完善后再申请。\n\nQ2: Google登录出现ERR_SSL_PROTOCOL_ERROR怎么解决？\nA: 检查.env配置文件，确保本地开发的回调URL使用http://而非https://。\n\nQ3: 如何选择合适的AI模型？\nA: 组合使用：GPT-4o处理日常小问题，O3/Gemini Pro 2.5做复杂分析，Claude处理代码任务。\n\nQ4: Cursor如何提升使用效率？\nA: 采用\"一个任务一个对话框\"实践，使用Moore助教分享的高级User Rule配置。\n\nQ5: 如何避免Bolt自动扣费？\nA: 立即登录Bolt官网取消订阅，特别注意月底的自动续费。",
        "parsed": [
          {
            "question": "Creem申请被拒怎么办？",
            "answer": "被拒后短期内无法再申请，建议使用Paypro Global或Paddle作为替代方案。先用测试账号调试，网站完善后再申请。",
            "source": "支付问题"
          },
          {
            "question": "Google登录出现ERR_SSL_PROTOCOL_ERROR怎么解决？",
            "answer": "检查.env配置文件，确保本地开发的回调URL使用http://而非https://。",
            "source": "技术问题"
          },
          {
            "question": "如何选择合适的AI模型？",
            "answer": "组合使用：GPT-4o处理日常小问题，O3/Gemini Pro 2.5做复杂分析，Claude处理代码任务。",
            "source": "模型选择"
          }
        ]
      },
      "风险提醒": {
        "raw": "风险警示\n\n1. 紧急：Bolt订阅风险\n- WildCard消费失败提醒\n- 月底自动续费临近\n- 立即取消避免扣费\n- 可能导致卡片冻结\n\n2. 支付申请风险\n- AI生图产品高风险类别\n- NSFW内容极易被拒\n- 客户评价数据需真实\n- 必须使用企业邮箱\n\n3. 技术配置风险\n- localhost配置错误导致登录失败\n- http/https混淆问题\n- 环境变量配置错误\n\n4. 学习陷阱风险\n- 不掌握基础知识无法有效利用AI\n- 沉迷技术忽视产品调研\n- 依赖单一工具效率低下",
        "parsed": [
          {
            "title": "紧急：Bolt订阅风险",
            "content": "WildCard提醒消费失败，月底自动续费临近，需立即取消避免扣费和卡片冻结。",
            "type": "urgent",
            "source": "紧急提醒"
          },
          {
            "title": "支付申请风险",
            "content": "AI生图产品属高风险类别，NSFW内容极易被拒，客户评价需真实，必须使用企业邮箱。",
            "type": "warning",
            "source": "申请风险"
          },
          {
            "title": "技术配置风险",
            "content": "localhost配置错误导致登录失败，注意http/https区别，避免环境变量配置错误。",
            "type": "warning",
            "source": "技术风险"
          }
        ]
      }
    },
    "summary": "两个群聊展现极高活跃度，深入讨论Creem支付申请避坑、AI模型评测与组合使用、技术问题排查等核心议题。Moore助教分享的Cursor高级规则引发学习热潮。",
    "highlights": [
      "💳 Creem支付挑战",
      "🤖 AI模型评测",
      "🧭 产品战略思维"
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
  console.log('✅ Fixed 2025-06-25.json with complete content');
  console.log('📝 Added sections:');
  Object.keys(completeData.sections).forEach(section => {
    const parsed = completeData.sections[section].parsed;
    console.log(`  - ${section}: ${parsed.length} items`);
  });
}

// Run the fix
fixJune25Data();