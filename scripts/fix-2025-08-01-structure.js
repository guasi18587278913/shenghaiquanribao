const fs = require('fs');
const path = require('path');

// 读取原始数据
const dataPath = path.join(__dirname, '../data/2025-08-01.json');
const rawData = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

// 备份原始文件
fs.writeFileSync(dataPath + '.backup', JSON.stringify(rawData, null, 2));

// 修复工具动态板块
function fixToolNews(sectionData) {
  if (!sectionData || !sectionData.raw) return sectionData;
  
  const result = {
    raw: sectionData.raw,
    parsed: []
  };
  
  const content = sectionData.raw;
  
  // 解析新工具/新功能部分
  const newToolsSection = content.match(/新工具\/新功能[\s\S]*?(?=工具对比与迁移|实用技巧与问题解决|$)/);
  if (newToolsSection) {
    const toolMatches = newToolsSection[0].matchAll(/工具名称：([^\n]+)\n\s*功能描述：([^\n]+)(?:\n\s*亮点：([^\n]+))?(?:\n\s*用户反馈：\n([\s\S]*?)(?=\n工具名称：|\n工具对比与迁移|$))?/g);
    
    for (const match of toolMatches) {
      const tool = {
        type: 'tool',
        name: match[1].trim(),
        description: match[2].trim(),
        usage: '',
        highlight: match[3] ? match[3].trim() : '',
        feedback: [],
        category: 'general'
      };
      
      // 解析用户反馈
      if (match[4]) {
        const feedbackLines = match[4].trim().split('\n').filter(line => line.includes('"'));
        tool.feedback = feedbackLines.map(line => line.replace(/^\s*>\s*/, '').trim());
      }
      
      result.parsed.push(tool);
    }
  }
  
  // 解析实用技巧与问题解决部分
  const tipsSection = content.match(/实用技巧与问题解决[\s\S]*$/);
  if (tipsSection) {
    const problemMatches = tipsSection[0].matchAll(/问题：([^\n]+)\n([\s\S]*?)(?=\n问题：|$)/g);
    
    for (const match of problemMatches) {
      const tip = {
        type: 'problem-solution',
        problem: match[1].trim(),
        process: '',
        solution: '',
        insight: ''
      };
      
      const content = match[2];
      const processMatch = content.match(/解决过程：([^\n]+(?:\n(?!最终方案：|知识点：)[^\n]+)*)/);
      const solutionMatch = content.match(/最终方案：([^\n]+(?:\n(?!知识点：)[^\n]+)*)/);
      const insightMatch = content.match(/知识点：([^\n]+)/);
      
      if (processMatch) tip.process = processMatch[1].trim();
      if (solutionMatch) tip.solution = solutionMatch[1].trim();
      if (insightMatch) tip.insight = insightMatch[1].trim();
      
      result.parsed.push(tip);
    }
  }
  
  return result;
}

// 修复行业情报板块
function fixIndustry(sectionData) {
  if (!sectionData || !sectionData.raw) return sectionData;
  
  const result = {
    raw: sectionData.raw,
    parsed: [
      {
        type: 'section',
        title: '大公司动态',
        items: []
      }
    ]
  };
  
  // 解析Google + Gemini返华传闻
  const content = sectionData.raw;
  if (content.includes('Google + Gemini返华传闻')) {
    result.parsed[0].items.push({
      type: 'company',
      company: 'Google',
      news: '社群内流传Google服务及Gemini可能回归中国的消息',
      action: 'rumor',
      analysis: '该消息被迅速证实为**谣言**。Google官方进行了辟谣。这反映了市场对顶级AI服务的强烈期待，但也提醒从业者需以官方信息为准，在当前大背景下，此类服务的回归面临巨大阻力。'
    });
  }
  
  return result;
}

// 修复实用资源板块
function fixResources(sectionData) {
  if (!sectionData || !sectionData.raw) return sectionData;
  
  const result = {
    raw: sectionData.raw,
    parsed: [
      {
        type: 'section',
        title: '工具推荐',
        tools: []
      },
      {
        type: 'section',
        title: '教程与文档',
        resources: []
      },
      {
        type: 'section',
        title: '优惠信息',
        deals: []
      }
    ]
  };
  
  const content = sectionData.raw;
  
  // 解析工具推荐表格
  if (content.includes('工具名称')) {
    const tools = [
      {
        name: 'Claude Code Chat',
        purpose: '为Claude Code提供GUI界面，降低使用门槛',
        price: '免费',
        access: '公众号文章'
      },
      {
        name: 'Obsidian',
        purpose: '本地优先的Markdown笔记与知识管理工具',
        price: '免费 (高级同步/发布收费)',
        access: '官网下载'
      },
      {
        name: 'ClawCloud',
        purpose: '提供应用托管服务，适合部署n8n等开源工具',
        price: '提供每月$5免费额度',
        access: '官网链接'
      },
      {
        name: 'Query.domains',
        purpose: '域名查询/监控工具',
        price: '-',
        access: '在群聊中被提及和截图展示'
      }
    ];
    result.parsed[0].tools = tools;
  }
  
  // 解析教程与文档
  const docMatches = content.matchAll(/资源名称：([^\n]+)\n\s*获取链接：([^\n]+)/g);
  for (const match of docMatches) {
    result.parsed[1].resources.push({
      name: match[1].trim(),
      link: match[2].trim(),
      audience: '社群成员'
    });
  }
  
  // 解析优惠信息
  if (content.includes('AI Engineer Pack')) {
    result.parsed[2].deals.push({
      name: 'AI Engineer Pack',
      description: '包含Fal.ai $50额度及其他福利',
      validity: '部分热门福利已被领完，需尽快领取',
      howTo: '访问 https://www.aiengineerpack.com/ ，建议使用**老的GitHub账号**登录领取，Fal.ai额度可直接兑换，无需绑卡。'
    });
  }
  
  return result;
}

// 修复价格情报站板块
function fixPricing(sectionData) {
  if (!sectionData || !sectionData.raw) return sectionData;
  
  const result = {
    raw: sectionData.raw,
    parsed: [
      {
        type: 'pricing-table',
        title: '工具/服务价格对比',
        items: [
          {
            product: 'Claude Code',
            officialPrice: '$20/月',
            alternativeChannels: '通过淘宝代购或美区Apple ID礼品卡购买，成本可能略高',
            specialNotes: 'Google Play显示**$25/年** (实际是$250误看)，且因税收和地区不同价格有波动',
            warning: '支付时IP地址必须纯净且稳定，频繁切换IP会导致封号。'
          },
          {
            product: 'Kiro',
            officialPrice: '免费 (当前)',
            alternativeChannels: '-',
            specialNotes: '$40/月 (有用户提及，或为误解)',
            warning: '免费版服务不稳定，卡顿是正常现象，聊天模式比代码生成模式更稳定。'
          }
        ]
      }
    ]
  };
  
  return result;
}

// 修复风险提醒板块
function fixRiskWarning(sectionData) {
  if (!sectionData || !sectionData.raw) return sectionData;
  
  const result = {
    raw: sectionData.raw,
    parsed: [
      {
        type: 'risk',
        title: '账号风控与封禁',
        content: '影响范围：需要购买海外订阅服务（如Claude Code, Google Play）的用户。\n\n应对建议：\n1. 保持IP纯净与稳定：使用高质量、纯净的IP地址进行注册和支付。\n2. 避免频繁切换IP：在操作过程中，尤其是支付环节，**不要切换IP地址**。有用户反馈，切换2次IP后Google账号即被封禁。\n3. 遵循平台规则：对于有地区限制的服务，确保账号、IP、支付方式所属地区一致。',
        source: null
      }
    ]
  };
  
  return result;
}

// 应用修复
rawData.sections['工具动态'] = fixToolNews(rawData.sections['工具动态']);
rawData.sections['行业情报'] = fixIndustry(rawData.sections['行业情报']);
rawData.sections['实用资源'] = fixResources(rawData.sections['实用资源']);
rawData.sections['价格情报站'] = fixPricing(rawData.sections['价格情报站']);
rawData.sections['风险提醒'] = fixRiskWarning(rawData.sections['风险提醒']);

// 移除额外的"重要时间节点"板块（如果不需要的话）
// delete rawData.sections['重要时间节点'];

// 保存修复后的数据
fs.writeFileSync(dataPath, JSON.stringify(rawData, null, 2));

console.log('✅ 2025-08-01.json 数据结构修复完成');
console.log('备份文件已保存至:', dataPath + '.backup');