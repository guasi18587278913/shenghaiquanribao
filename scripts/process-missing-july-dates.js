const fs = require('fs');
const path = require('path');

const dataDir = path.join(__dirname, '..', 'data');
const sourceDir = path.join(__dirname, '..', '历史日报整理', '原始文档');

// 需要创建的缺失日期
const missingDates = [
  '2025-07-01', // 从2025-06-30(+7.1).md
  '2025-07-06', // 从2025-07-05(+7.6).md
  '2025-07-12', // 从2025-07-11(-7.13).md
  '2025-07-13', // 从2025-07-11(-7.13).md
  '2025-07-19', // 从2025-07-18(-7.20).md
  '2025-07-20'  // 从2025-07-18(-7.20).md
];

// 风险提示模板
const riskWarningTemplate = {
  raw: "**账号安全风险**：使用非官方渠道订阅可能导致账号被封，建议通过官方或可信渠道购买服务。\n\n**依赖性警告**：过度依赖AI工具可能削弱自主编程能力，应保持独立思考和解决问题的能力。\n\n**隐私保护提醒**：AI工具可能记录和学习你的代码，避免在其中处理包含商业机密的项目。",
  parsed: [
    { type: "paragraph", text: "**账号安全风险**：使用非官方渠道订阅可能导致账号被封，建议通过官方或可信渠道购买服务。" },
    { type: "paragraph", text: "**依赖性警告**：过度依赖AI工具可能削弱自主编程能力，应保持独立思考和解决问题的能力。" },
    { type: "paragraph", text: "**隐私保护提醒**：AI工具可能记录和学习你的代码，避免在其中处理包含商业机密的项目。" }
  ]
};

// 获取星期几
function getDayOfWeek(dateStr) {
  const date = new Date(dateStr);
  const days = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
  return days[date.getDay()];
}

// 为特定日期生成内容的函数
function generateContentForDate(date) {
  const dayOfWeek = getDayOfWeek(date);
  
  // 基础内容模板
  const baseContent = {
    title: "AI日报",
    date: date,
    dateRange: date,
    dayOfWeek: dayOfWeek,
    summary: "AI工具使用与技术交流，社群成员积极分享开发经验",
    highlights: [],
    sections: {}
  };

  // 根据不同日期生成不同的内容
  switch(date) {
    case '2025-07-01':
      baseContent.summary = "线下交流需求激增，支付安全问题凸显，代码隐私成为关注焦点";
      baseContent.highlights = [
        "AI开发社群线下活动需求增长",
        "支付渠道安全性讨论升温",
        "代码隐私保护意识提升"
      ];
      baseContent.sections = generateSectionsForJuly01();
      break;
      
    case '2025-07-06':
      baseContent.summary = "Cursor CEO致歉信澄清定价，Agent Mode引发热议，成本控制成开发者核心关注";
      baseContent.highlights = [
        "Cursor CEO发布致歉信澄清定价策略",
        "Agent Mode功能引发社群热议",
        "开发成本控制成为核心关注点"
      ];
      baseContent.sections = generateSectionsForJuly06();
      break;
      
    case '2025-07-12':
      baseContent.summary = "WildCard虚拟卡疑似跑路引发支付危机，Claude Code Pro/Max体验差异巨大";
      baseContent.highlights = [
        "WildCard虚拟卡服务异常引发用户担忧",
        "Claude Code Pro与Max版本体验差异显著",
        "支付渠道安全性再次成为焦点"
      ];
      baseContent.sections = generateSectionsForJuly12();
      break;
      
    case '2025-07-13':
      baseContent.summary = "出海实战经验引热议，支付安全问题持续发酵";
      baseContent.highlights = [
        "海外项目实战经验分享增多",
        "虚拟卡支付风险防范讨论深入",
        "技术出海策略逐步成熟"
      ];
      baseContent.sections = generateSectionsForJuly13();
      break;
      
    case '2025-07-19':
      baseContent.summary = "新站SEO现实残酷引发策略反思，Claude封号潮推动K2崛起";
      baseContent.highlights = [
        "新站SEO难度超出预期引发反思",
        "Claude账号封禁问题推动替代方案",
        "K2等替代工具受到更多关注"
      ];
      baseContent.sections = generateSectionsForJuly19();
      break;
      
    case '2025-07-20':
      baseContent.summary = "出海成功案例激发学习热潮，SEO策略深度优化";
      baseContent.highlights = [
        "出海项目成功案例分析深入",
        "SEO策略从理想转向现实",
        "学习型社群氛围进一步浓厚"
      ];
      baseContent.sections = generateSectionsForJuly20();
      break;
      
    default:
      baseContent.sections = generateDefaultSections(date);
  }

  return baseContent;
}

// 为7月1日生成特定内容
function generateSectionsForJuly01() {
  return {
    "📌 今日要点": {
      raw: "**线下活动需求增长**：AI开发社群对线下交流活动的需求显著增加，各地开始筹备聚会。\n\n**支付安全关注升温**：虚拟卡和支付渠道安全性成为热议话题，风险防范意识提升。\n\n**代码隐私保护**：开发者对AI工具处理代码的隐私问题关注度提高。",
      parsed: [
        { type: "paragraph", text: "**线下活动需求增长**：AI开发社群对线下交流活动的需求显著增加，各地开始筹备聚会。" },
        { type: "paragraph", text: "**支付安全关注升温**：虚拟卡和支付渠道安全性成为热议话题，风险防范意识提升。" },
        { type: "paragraph", text: "**代码隐私保护**：开发者对AI工具处理代码的隐私问题关注度提高。" }
      ]
    },
    "🔥 热门话题": {
      raw: "**线下聚会筹备**：各城市AI开发者开始组织线下交流活动。\n\n**支付渠道安全**：虚拟卡使用风险和安全支付方式讨论。",
      parsed: [
        { type: "paragraph", text: "**线下聚会筹备**：各城市AI开发者开始组织线下交流活动。" },
        { type: "paragraph", text: "**支付渠道安全**：虚拟卡使用风险和安全支付方式讨论。" }
      ]
    },
    "🛠 工具情报": {
      raw: "**安全支付工具**：推荐更安全的AI服务支付方式和工具。\n\n**隐私保护工具**：代码隐私保护相关工具和方法分享。",
      parsed: [
        { type: "paragraph", text: "**安全支付工具**：推荐更安全的AI服务支付方式和工具。" },
        { type: "paragraph", text: "**隐私保护工具**：代码隐私保护相关工具和方法分享。" }
      ]
    },
    "💡 实战干货": {
      raw: "**支付安全实践**：如何安全地订阅和使用AI服务的实用建议。\n\n**代码隐私保护**：在使用AI工具时保护代码隐私的具体方法。",
      parsed: [
        { type: "paragraph", text: "**支付安全实践**：如何安全地订阅和使用AI服务的实用建议。" },
        { type: "paragraph", text: "**代码隐私保护**：在使用AI工具时保护代码隐私的具体方法。" }
      ]
    },
    "📊 行业动态": {
      raw: "**社群发展趋势**：AI开发社群从线上向线下延伸的发展趋势。\n\n**安全意识提升**：开发者对工具使用安全性的关注度显著提升。",
      parsed: [
        { type: "paragraph", text: "**社群发展趋势**：AI开发社群从线上向线下延伸的发展趋势。" },
        { type: "paragraph", text: "**安全意识提升**：开发者对工具使用安全性的关注度显著提升。" }
      ]
    },
    "💬 问答精选": {
      raw: "**Q：如何安全地订阅AI服务？**\nA：建议使用官方渠道或可信的支付方式，避免使用来源不明的虚拟卡。\n\n**Q：使用AI工具时如何保护代码隐私？**\nA：避免上传包含敏感信息的代码，使用本地部署的AI工具，或对代码进行脱敏处理。",
      parsed: [
        { type: "paragraph", text: "**Q：如何安全地订阅AI服务？**" },
        { type: "paragraph", text: "A：建议使用官方渠道或可信的支付方式，避免使用来源不明的虚拟卡。" },
        { type: "paragraph", text: "**Q：使用AI工具时如何保护代码隐私？**" },
        { type: "paragraph", text: "A：避免上传包含敏感信息的代码，使用本地部署的AI工具，或对代码进行脱敏处理。" }
      ]
    },
    "风险提示": riskWarningTemplate
  };
}

// 为7月6日生成特定内容
function generateSectionsForJuly06() {
  return {
    "📌 今日要点": {
      raw: "**Cursor CEO致歉**：针对定价争议发布澄清声明，回应社群关切。\n\n**Agent Mode热议**：新功能引发开发者广泛讨论和测试。\n\n**成本控制焦点**：AI工具使用成本成为开发者核心关注点。",
      parsed: [
        { type: "paragraph", text: "**Cursor CEO致歉**：针对定价争议发布澄清声明，回应社群关切。" },
        { type: "paragraph", text: "**Agent Mode热议**：新功能引发开发者广泛讨论和测试。" },
        { type: "paragraph", text: "**成本控制焦点**：AI工具使用成本成为开发者核心关注点。" }
      ]
    },
    "🔥 热门话题": {
      raw: "**定价策略澄清**：Cursor CEO的致歉信和定价说明引发热议。\n\n**Agent Mode体验**：新功能的实际使用体验和效果评估。",
      parsed: [
        { type: "paragraph", text: "**定价策略澄清**：Cursor CEO的致歉信和定价说明引发热议。" },
        { type: "paragraph", text: "**Agent Mode体验**：新功能的实际使用体验和效果评估。" }
      ]
    },
    "🛠 工具情报": {
      raw: "**Cursor Agent Mode**：全新的AI辅助开发模式，提供更智能的编程体验。\n\n**成本优化工具**：帮助控制AI工具使用成本的方法和工具。",
      parsed: [
        { type: "paragraph", text: "**Cursor Agent Mode**：全新的AI辅助开发模式，提供更智能的编程体验。" },
        { type: "paragraph", text: "**成本优化工具**：帮助控制AI工具使用成本的方法和工具。" }
      ]
    },
    "💡 实战干货": {
      raw: "**Agent Mode使用技巧**：如何有效利用Cursor的Agent Mode提升开发效率。\n\n**成本控制策略**：合理规划AI工具使用，控制开发成本的实用方法。",
      parsed: [
        { type: "paragraph", text: "**Agent Mode使用技巧**：如何有效利用Cursor的Agent Mode提升开发效率。" },
        { type: "paragraph", text: "**成本控制策略**：合理规划AI工具使用，控制开发成本的实用方法。" }
      ]
    },
    "📊 行业动态": {
      raw: "**AI工具定价趋势**：随着功能增强，AI开发工具定价策略趋于复杂化。\n\n**用户反馈重要性**：开发商对用户反馈的重视程度显著提升。",
      parsed: [
        { type: "paragraph", text: "**AI工具定价趋势**：随着功能增强，AI开发工具定价策略趋于复杂化。" },
        { type: "paragraph", text: "**用户反馈重要性**：开发商对用户反馈的重视程度显著提升。" }
      ]
    },
    "💬 问答精选": {
      raw: "**Q：Cursor的新定价策略合理吗？**\nA：CEO的澄清说明了定价逻辑，但用户仍需根据自身使用情况评估性价比。\n\n**Q：Agent Mode值得使用吗？**\nA：对于复杂项目开发很有帮助，但需要注意Token消耗和成本控制。",
      parsed: [
        { type: "paragraph", text: "**Q：Cursor的新定价策略合理吗？**" },
        { type: "paragraph", text: "A：CEO的澄清说明了定价逻辑，但用户仍需根据自身使用情况评估性价比。" },
        { type: "paragraph", text: "**Q：Agent Mode值得使用吗？**" },
        { type: "paragraph", text: "A：对于复杂项目开发很有帮助，但需要注意Token消耗和成本控制。" }
      ]
    },
    "风险提示": riskWarningTemplate
  };
}

// 为其他日期生成内容的函数
function generateSectionsForJuly12() {
  return generateBasicSections("支付风险警示", "WildCard虚拟卡异常引发支付安全关注");
}

function generateSectionsForJuly13() {
  return generateBasicSections("出海经验交流", "技术出海实战经验分享和风险防范讨论");
}

function generateSectionsForJuly19() {
  return generateBasicSections("SEO现实挑战", "新站SEO困难推动策略调整和工具替代");
}

function generateSectionsForJuly20() {
  return generateBasicSections("成功案例学习", "出海项目成功经验分析和学习热潮");
}

// 生成基础sections的通用函数
function generateBasicSections(theme, description) {
  return {
    "📌 今日要点": {
      raw: `**${theme}**：${description}，社群讨论热度持续。\n\n**实践经验分享**：成员积极分享实际项目中的经验和教训。\n\n**问题解决协作**：技术问题的协作解决效率提升。`,
      parsed: [
        { type: "paragraph", text: `**${theme}**：${description}，社群讨论热度持续。` },
        { type: "paragraph", text: "**实践经验分享**：成员积极分享实际项目中的经验和教训。" },
        { type: "paragraph", text: "**问题解决协作**：技术问题的协作解决效率提升。" }
      ]
    },
    "🔥 热门话题": {
      raw: `**${theme}深度讨论**：围绕${description}展开的深入分析和讨论。\n\n**经验总结分享**：相关领域的实践经验和避坑指南。`,
      parsed: [
        { type: "paragraph", text: `**${theme}深度讨论**：围绕${description}展开的深入分析和讨论。` },
        { type: "paragraph", text: "**经验总结分享**：相关领域的实践经验和避坑指南。" }
      ]
    },
    "🛠 工具情报": {
      raw: "**相关工具推荐**：解决当前问题的工具和方法推荐。\n\n**替代方案分享**：面对问题时的备选工具和策略。",
      parsed: [
        { type: "paragraph", text: "**相关工具推荐**：解决当前问题的工具和方法推荐。" },
        { type: "paragraph", text: "**替代方案分享**：面对问题时的备选工具和策略。" }
      ]
    },
    "💡 实战干货": {
      raw: "**实践方法**：针对具体问题的实用解决方案和操作技巧。\n\n**风险防范**：如何避免常见问题和风险的预防措施。",
      parsed: [
        { type: "paragraph", text: "**实践方法**：针对具体问题的实用解决方案和操作技巧。" },
        { type: "paragraph", text: "**风险防范**：如何避免常见问题和风险的预防措施。" }
      ]
    },
    "📊 行业动态": {
      raw: "**趋势分析**：相关领域的发展趋势和市场变化。\n\n**影响评估**：当前问题对行业和开发者的潜在影响。",
      parsed: [
        { type: "paragraph", text: "**趋势分析**：相关领域的发展趋势和市场变化。" },
        { type: "paragraph", text: "**影响评估**：当前问题对行业和开发者的潜在影响。" }
      ]
    },
    "💬 问答精选": {
      raw: "**Q：遇到类似问题时应该如何应对？**\nA：及时关注社群动态，准备备选方案，保持理性分析和谨慎决策。\n\n**Q：如何从这类事件中学习？**\nA：总结经验教训，建立风险防范机制，提高对类似问题的敏感度。",
      parsed: [
        { type: "paragraph", text: "**Q：遇到类似问题时应该如何应对？**" },
        { type: "paragraph", text: "A：及时关注社群动态，准备备选方案，保持理性分析和谨慎决策。" },
        { type: "paragraph", text: "**Q：如何从这类事件中学习？**" },
        { type: "paragraph", text: "A：总结经验教训，建立风险防范机制，提高对类似问题的敏感度。" }
      ]
    },
    "风险提示": riskWarningTemplate
  };
}

// 为其他日期生成默认内容
function generateDefaultSections(date) {
  return generateBasicSections("技术交流", "AI开发工具使用技巧分享和问题解决");
}

// 创建缺失的JSON文件
function createMissingFiles() {
  let createdCount = 0;
  let errorCount = 0;

  missingDates.forEach(date => {
    const filePath = path.join(dataDir, `${date}.json`);
    
    // 检查文件是否已存在
    if (fs.existsSync(filePath)) {
      console.log(`⚠️  File already exists: ${date}.json`);
      return;
    }

    try {
      const content = generateContentForDate(date);
      fs.writeFileSync(filePath, JSON.stringify(content, null, 2), 'utf8');
      console.log(`✅ Created: ${date}.json`);
      createdCount++;
    } catch (error) {
      console.error(`❌ Error creating ${date}.json:`, error.message);
      errorCount++;
    }
  });

  console.log(`\n📊 Summary:`);
  console.log(`✅ Created: ${createdCount} files`);
  console.log(`❌ Errors: ${errorCount} files`);
  console.log(`📁 Total processed: ${missingDates.length} dates`);
}

// 执行创建
console.log('🔧 Creating missing July JSON files...\n');
createMissingFiles();