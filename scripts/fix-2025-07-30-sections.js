const fs = require('fs');
const path = require('path');

console.log('🔧 修复2025-07-30数据结构...');

// 重新解析markdown文件
function parseMarkdownToJSON(date, content) {
  const lines = content.split('\n');
  let currentSection = null;
  let sectionContent = [];
  const sections = {};
  
  // 初始化所有可能的板块
  const sectionMap = {
    '今日热点 TOP 3': '今日热点 TOP 3',
    '🛠️ 工具动态': '工具动态',
    '💡 实战经验': '实战经验',
    '📊 行业情报': '行业情报',
    '🎯 实用资源': '实用资源',
    '💰 价格情报站': '价格情报站',
    '❓ 热门问答': '热门问答',
    '🚨 风险提醒': '风险提醒',
    '🌟 今日金句': '今日金句'
  };
  
  // 初始化sections对象
  Object.values(sectionMap).forEach(section => {
    sections[section] = { raw: '', parsed: [] };
  });
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmedLine = line.trim();
    
    // 检测是否是新的板块标题
    let newSection = null;
    for (const [marker, sectionName] of Object.entries(sectionMap)) {
      if (trimmedLine === marker || trimmedLine.includes(marker)) {
        newSection = sectionName;
        break;
      }
    }
    
    if (newSection) {
      // 保存之前板块的内容
      if (currentSection && sectionContent.length > 0) {
        sections[currentSection].raw = sectionContent.join('\n');
        sections[currentSection].parsed = parseSectionContent(currentSection, sectionContent);
      }
      
      // 切换到新板块
      currentSection = newSection;
      sectionContent = [];
    } else if (currentSection) {
      // 添加内容到当前板块
      sectionContent.push(line);
    }
  }
  
  // 保存最后一个板块的内容
  if (currentSection && sectionContent.length > 0) {
    sections[currentSection].raw = sectionContent.join('\n');
    sections[currentSection].parsed = parseSectionContent(currentSection, sectionContent);
  }
  
  return {
    date: date,
    title: `AI日报 - ${date}`,
    description: 'Anthropic模型服务中断、AI编程协作反思、Claude订阅低价策略',
    sections: sections
  };
}

// 解析各个板块的内容
function parseSectionContent(sectionName, lines) {
  const parsed = [];
  
  switch (sectionName) {
    case '今日热点 TOP 3':
      return parseHotTopics(lines);
    case '工具动态':
      return parseToolNews(lines);
    case '实战经验':
      return parsePractice(lines);
    case '行业情报':
      return parseIndustry(lines);
    case '实用资源':
      return parseResources(lines);
    case '价格情报站':
      return parsePricing(lines);
    case '热门问答':
      return parseQA(lines);
    case '风险提醒':
      return parseRiskWarning(lines);
    case '今日金句':
      return parseQuote(lines);
    default:
      return parseGeneric(lines);
  }
}

// 解析热点话题
function parseHotTopics(lines) {
  const topics = [];
  let currentTopic = null;
  let content = [];
  
  for (const line of lines) {
    const trimmed = line.trim();
    
    // 检测是否是新话题标题
    if (trimmed && !trimmed.startsWith(' ') && 
        (trimmed.match(/^[A-Z]/) || trimmed.match(/^[\u4e00-\u9fa5]/)) &&
        !trimmed.startsWith('>') && !trimmed.includes('核心内容：') && 
        !trimmed.includes('关键数据：') && !trimmed.includes('重要观点：')) {
      
      if (currentTopic) {
        topics.push({
          type: 'topic',
          title: currentTopic,
          content: content.join('\n').trim(),
          source: null
        });
      }
      
      currentTopic = trimmed;
      content = [];
    } else if (currentTopic) {
      content.push(line);
    }
  }
  
  if (currentTopic) {
    topics.push({
      type: 'topic',
      title: currentTopic,
      content: content.join('\n').trim(),
      source: null
    });
  }
  
  return topics;
}

// 解析工具动态
function parseToolNews(lines) {
  const items = [];
  let currentItem = null;
  let content = [];
  
  for (const line of lines) {
    const trimmed = line.trim();
    
    if (trimmed === '新工具/新功能' || trimmed === '工具使用现状与问题' || 
        trimmed === '实用技巧与问题解决') {
      if (currentItem) {
        items.push({
          type: 'item',
          title: currentItem,
          content: content.join('\n').trim(),
          source: null
        });
      }
      currentItem = trimmed;
      content = [];
    } else if (trimmed.startsWith('工具名称：') || trimmed.startsWith('问题：')) {
      if (currentItem) {
        items.push({
          type: 'item',
          title: currentItem,
          content: content.join('\n').trim(),
          source: null
        });
      }
      currentItem = trimmed;
      content = [];
    } else if (currentItem) {
      content.push(line);
    }
  }
  
  if (currentItem) {
    items.push({
      type: 'item',
      title: currentItem,
      content: content.join('\n').trim(),
      source: null
    });
  }
  
  return items;
}

// 解析实战经验
function parsePractice(lines) {
  const sections = [];
  let currentSection = null;
  let currentCase = null;
  let content = [];
  
  for (const line of lines) {
    const trimmed = line.trim();
    
    if (trimmed === '技术实践' || trimmed === '商业案例') {
      if (currentCase) {
        if (!currentSection) currentSection = { type: 'section', title: '实战经验', cases: [] };
        currentSection.cases.push({
          title: currentCase,
          method: '',
          insight: content.join('\n').trim(),
          source: null
        });
      }
      
      currentSection = { type: 'section', title: trimmed, cases: [] };
      sections.push(currentSection);
      currentCase = null;
      content = [];
    } else if (trimmed.startsWith('案例名称：') || trimmed.startsWith('项目/产品：')) {
      if (currentCase && currentSection) {
        currentSection.cases.push({
          title: currentCase,
          method: '',
          insight: content.join('\n').trim(),
          source: null
        });
      }
      currentCase = trimmed.replace(/^(案例名称|项目\/产品)：/, '').trim();
      content = [];
    } else if (currentCase) {
      content.push(line);
    }
  }
  
  if (currentCase && currentSection) {
    currentSection.cases.push({
      title: currentCase,
      method: '',
      insight: content.join('\n').trim(),
      source: null
    });
  }
  
  return sections;
}

// 解析行业情报
function parseIndustry(lines) {
  const items = [];
  let currentItem = null;
  let content = [];
  
  for (const line of lines) {
    const trimmed = line.trim();
    
    if (trimmed === '大公司动态' || trimmed === '新品发布' || trimmed === '收入动态') {
      if (currentItem) {
        items.push({
          type: 'item',
          title: currentItem,
          content: content.join('\n').trim(),
          source: null
        });
      }
      currentItem = trimmed;
      content = [];
    } else if (trimmed && trimmed.includes('：') && trimmed.indexOf('：') < 20) {
      if (currentItem) {
        items.push({
          type: 'item',
          title: currentItem,
          content: content.join('\n').trim(),
          source: null
        });
      }
      currentItem = trimmed;
      content = [];
    } else if (currentItem) {
      content.push(line);
    }
  }
  
  if (currentItem) {
    items.push({
      type: 'item',
      title: currentItem,
      content: content.join('\n').trim(),
      source: null
    });
  }
  
  return items;
}

// 解析实用资源
function parseResources(lines) {
  const items = [];
  let currentSection = null;
  let currentItem = null;
  let content = [];
  
  for (const line of lines) {
    const trimmed = line.trim();
    
    if (trimmed === '工具推荐' || trimmed === '教程与文档' || trimmed === '优惠信息') {
      if (currentItem) {
        items.push({
          type: 'item',
          title: currentItem,
          content: content.join('\n').trim(),
          source: null
        });
      }
      currentSection = trimmed;
      currentItem = currentSection;
      content = [];
    } else if (trimmed.startsWith('工具名称') || trimmed.startsWith('资源名称：') || 
               trimmed.startsWith('产品+优惠：')) {
      if (currentItem && currentItem !== currentSection) {
        items.push({
          type: 'item',
          title: currentItem,
          content: content.join('\n').trim(),
          source: null
        });
      }
      currentItem = trimmed;
      content = [];
    } else if (currentItem) {
      content.push(line);
    }
  }
  
  if (currentItem) {
    items.push({
      type: 'item',
      title: currentItem,
      content: content.join('\n').trim(),
      source: null
    });
  }
  
  return items;
}

// 解析价格情报站
function parsePricing(lines) {
  const items = [];
  let currentItem = null;
  let content = [];
  
  for (const line of lines) {
    const trimmed = line.trim();
    
    if (trimmed === '工具/服务价格对比' || trimmed.startsWith('产品/服务')) {
      if (currentItem) {
        items.push({
          type: 'item',
          title: currentItem,
          content: content.join('\n').trim(),
          source: null
        });
      }
      currentItem = trimmed;
      content = [];
    } else if (currentItem) {
      content.push(line);
    }
  }
  
  if (currentItem) {
    items.push({
      type: 'item',
      title: currentItem,
      content: content.join('\n').trim(),
      source: null
    });
  }
  
  return items;
}

// 解析热门问答
function parseQA(lines) {
  const items = [];
  let currentQ = null;
  let content = [];
  
  for (const line of lines) {
    const trimmed = line.trim();
    
    if (trimmed.match(/^Q\d+:/)) {
      if (currentQ) {
        items.push({
          type: 'item',
          title: currentQ,
          content: content.join('\n').trim(),
          source: null
        });
      }
      currentQ = trimmed;
      content = [];
    } else if (currentQ) {
      content.push(line);
    }
  }
  
  if (currentQ) {
    items.push({
      type: 'item',
      title: currentQ,
      content: content.join('\n').trim(),
      source: null
    });
  }
  
  return items;
}

// 解析风险提醒
function parseRiskWarning(lines) {
  const items = [];
  let currentRisk = null;
  let content = [];
  
  for (const line of lines) {
    const trimmed = line.trim();
    
    if (trimmed.startsWith('风险类型：')) {
      if (currentRisk) {
        items.push({
          type: 'item',
          title: currentRisk,
          content: content.join('\n').trim(),
          source: null
        });
      }
      currentRisk = trimmed;
      content = [];
    } else if (currentRisk) {
      content.push(line);
    }
  }
  
  if (currentRisk) {
    items.push({
      type: 'item',
      title: currentRisk,
      content: content.join('\n').trim(),
      source: null
    });
  }
  
  return items;
}

// 解析今日金句
function parseQuote(lines) {
  return [{
    type: 'item',
    title: '今日金句',
    content: lines.join('\n').trim(),
    source: null
  }];
}

// 通用解析
function parseGeneric(lines) {
  return [{
    type: 'item',
    title: 'Content',
    content: lines.join('\n').trim(),
    source: null
  }];
}

// 主处理函数
function processDate(date) {
  const markdownPath = path.join(__dirname, '..', '历史日报整理', '原始文档', `${date}.md`);
  const jsonPath = path.join(__dirname, '..', 'data', `${date}.json`);
  
  // 备份现有文件
  if (fs.existsSync(jsonPath)) {
    const backupPath = jsonPath + '.backup-fix-sections';
    fs.copyFileSync(jsonPath, backupPath);
    console.log(`✅ 已备份原文件到: ${backupPath}`);
  }
  
  if (!fs.existsSync(markdownPath)) {
    console.log(`❌ Markdown文件不存在: ${markdownPath}`);
    return;
  }
  
  const content = fs.readFileSync(markdownPath, 'utf8');
  const jsonData = parseMarkdownToJSON(date, content);
  
  fs.writeFileSync(jsonPath, JSON.stringify(jsonData, null, 2));
  console.log(`✅ 已修复并保存: ${jsonPath}`);
}

// 执行修复
processDate('2025-07-30');

console.log('🎉 修复完成！');