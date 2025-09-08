const fs = require('fs');
const path = require('path');

// 获取星期几
const getDayOfWeek = (dateStr) => {
  const date = new Date(dateStr);
  const days = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
  return days[date.getDay()];
};

// 解析内容为结构化数组
const parseContent = (lines) => {
  const items = [];
  let currentItem = null;
  let currentBullets = [];
  
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    
    // 检查是否是主标题（不以空格或特殊字符开头）
    if (!trimmed.startsWith(' ') && !trimmed.startsWith('>') && !trimmed.startsWith('-') && 
        !trimmed.startsWith('*') && !trimmed.startsWith('•') && !trimmed.startsWith('│')) {
      
      // 保存前一个item
      if (currentItem) {
        if (currentBullets.length > 0) {
          currentItem.bullets = currentBullets;
        }
        items.push(currentItem);
      }
      
      // 创建新item
      currentItem = { text: trimmed };
      currentBullets = [];
      
    } else if (trimmed.startsWith('>')) {
      // 引用内容
      const quote = trimmed.substring(1).trim();
      if (quote) {
        currentBullets.push(quote);
      }
    } else if (trimmed.startsWith('-') || trimmed.startsWith('*') || trimmed.startsWith('•')) {
      // 列表项
      const bullet = trimmed.substring(1).trim();
      if (bullet) {
        currentBullets.push(bullet);
      }
    } else {
      // 其他内容作为描述
      if (currentItem && !currentItem.description) {
        currentItem.description = trimmed;
      }
    }
  }
  
  // 保存最后一个item
  if (currentItem) {
    if (currentBullets.length > 0) {
      currentItem.bullets = currentBullets;
    }
    items.push(currentItem);
  }
  
  return items;
};

// 解析热门话题部分
const parseHotTopics = (content) => {
  const topics = [];
  const lines = content.split('\n');
  let currentTopic = null;
  let currentContent = [];
  
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    
    // 检查是否是话题标题
    if (!trimmed.startsWith(' ') && !trimmed.startsWith('>') && !trimmed.startsWith('核心内容') && 
        !trimmed.startsWith('关键数据') && !trimmed.startsWith('重要观点') && 
        trimmed.length > 10 && !trimmed.includes('：')) {
      
      // 保存前一个话题
      if (currentTopic) {
        currentTopic.content = parseTopicContent(currentContent.join('\n'));
        topics.push(currentTopic);
      }
      
      currentTopic = { title: trimmed };
      currentContent = [];
    } else if (currentTopic) {
      currentContent.push(line);
    }
  }
  
  // 保存最后一个话题
  if (currentTopic) {
    currentTopic.content = parseTopicContent(currentContent.join('\n'));
    topics.push(currentTopic);
  }
  
  return topics;
};

// 解析话题内容
const parseTopicContent = (content) => {
  const result = {};
  const lines = content.split('\n');
  let currentSection = null;
  let sectionContent = [];
  
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    
    if (trimmed.startsWith('核心内容：')) {
      if (currentSection) {
        result[currentSection] = sectionContent.join(' ').trim();
      }
      currentSection = 'summary';
      sectionContent = [trimmed.substring('核心内容：'.length).trim()];
    } else if (trimmed.startsWith('关键数据：')) {
      if (currentSection) {
        result[currentSection] = sectionContent.join(' ').trim();
      }
      currentSection = 'keyData';
      sectionContent = [trimmed.substring('关键数据：'.length).trim()];
    } else if (trimmed.startsWith('重要观点：')) {
      if (currentSection) {
        result[currentSection] = sectionContent.join(' ').trim();
      }
      currentSection = 'quotes';
      sectionContent = [];
    } else if (currentSection === 'quotes' && trimmed.startsWith('>')) {
      if (!result.quotes) result.quotes = [];
      result.quotes.push(trimmed.substring(1).trim());
    } else if (currentSection) {
      sectionContent.push(trimmed);
    }
  }
  
  if (currentSection && currentSection !== 'quotes') {
    result[currentSection] = sectionContent.join(' ').trim();
  }
  
  return result;
};

// 解析工具动态部分
const parseToolDynamics = (content) => {
  const sections = {};
  const lines = content.split('\n');
  let currentSection = null;
  let currentContent = [];
  
  for (const line of lines) {
    const trimmed = line.trim();
    
    if (trimmed === '新工具/新功能' || trimmed === '工具对比与迁移' || trimmed === '实用技巧与问题解决') {
      if (currentSection && currentContent.length > 0) {
        sections[currentSection] = parseToolSection(currentContent.join('\n'));
      }
      currentSection = trimmed;
      currentContent = [];
    } else if (currentSection && trimmed) {
      currentContent.push(line);
    }
  }
  
  if (currentSection && currentContent.length > 0) {
    sections[currentSection] = parseToolSection(currentContent.join('\n'));
  }
  
  return sections;
};

// 解析工具部分内容
const parseToolSection = (content) => {
  const items = [];
  const lines = content.split('\n');
  let currentItem = null;
  let currentContent = [];
  
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    
    if (trimmed.startsWith('工具名称：') || trimmed.startsWith('问题：') || 
        (currentItem === null && !trimmed.startsWith(' '))) {
      
      if (currentItem) {
        currentItem.content = parseToolItemContent(currentContent.join('\n'));
        items.push(currentItem);
      }
      
      if (trimmed.startsWith('工具名称：')) {
        currentItem = { 
          type: 'tool',
          name: trimmed.substring('工具名称：'.length).trim() 
        };
      } else if (trimmed.startsWith('问题：')) {
        currentItem = { 
          type: 'issue',
          title: trimmed.substring('问题：'.length).trim() 
        };
      } else {
        currentItem = { 
          type: 'topic',
          title: trimmed 
        };
      }
      currentContent = [];
    } else if (currentItem) {
      currentContent.push(line);
    }
  }
  
  if (currentItem) {
    currentItem.content = parseToolItemContent(currentContent.join('\n'));
    items.push(currentItem);
  }
  
  return items;
};

// 解析工具项内容
const parseToolItemContent = (content) => {
  const result = {};
  const lines = content.split('\n');
  
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    
    if (trimmed.startsWith('功能描述：')) {
      result.description = trimmed.substring('功能描述：'.length).trim();
    } else if (trimmed.startsWith('亮点：')) {
      result.highlights = trimmed.substring('亮点：'.length).trim();
    } else if (trimmed.startsWith('用户反馈：')) {
      result.feedback = [];
    } else if (trimmed.startsWith('解决过程：')) {
      result.solution = trimmed.substring('解决过程：'.length).trim();
    } else if (trimmed.startsWith('最终方案：')) {
      result.finalSolution = trimmed.substring('最终方案：'.length).trim();
    } else if (trimmed.startsWith('知识点：')) {
      result.knowledge = trimmed.substring('知识点：'.length).trim();
    } else if (trimmed.startsWith('迁移原因：')) {
      result.reason = trimmed.substring('迁移原因：'.length).trim();
    } else if (trimmed.startsWith('具体数据：')) {
      result.data = trimmed.substring('具体数据：'.length).trim();
    } else if (trimmed.startsWith('解决方案：')) {
      result.solutions = trimmed.substring('解决方案：'.length).trim();
    } else if (trimmed.startsWith('>') && result.feedback) {
      result.feedback.push(trimmed.substring(1).trim());
    } else if (!Object.keys(result).length) {
      result.description = trimmed;
    }
  }
  
  return result;
};

// 解析表格
const parseTable = (lines) => {
  const table = [];
  let headers = [];
  let inTable = false;
  
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    
    // 检测表格分隔符
    if (trimmed.includes('---') || trimmed.includes('———')) {
      inTable = true;
      continue;
    }
    
    // 检测表格行
    if (inTable || trimmed.includes('|') || trimmed.match(/^[\w\s]+\t/)) {
      const cells = trimmed.split(/[|\t]/).map(cell => cell.trim()).filter(cell => cell);
      
      if (headers.length === 0) {
        headers = cells;
      } else if (cells.length > 0) {
        const row = {};
        cells.forEach((cell, index) => {
          if (headers[index]) {
            row[headers[index]] = cell;
          }
        });
        table.push(row);
      }
    }
  }
  
  return table;
};

// 解析主函数
const parseMarkdown = (content) => {
  const sections = {
    highlights: [],
    hotTopics: [],
    toolDynamics: {},
    practice: [],
    industry: [],
    resources: [],
    pricing: [],
    qa: [],
    risks: [],
    events: []
  };
  
  const lines = content.split('\n');
  let currentSection = null;
  let currentContent = [];
  let sectionStartLine = 0;
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();
    
    // 检测章节标题
    if (trimmed.startsWith('今日热点') || trimmed === '今日热点 TOP 3') {
      currentSection = 'hotTopics';
      sectionStartLine = i + 1;
      currentContent = [];
    } else if (trimmed.startsWith('🛠️ 工具动态') || trimmed.startsWith('🛠 工具动态')) {
      if (currentSection === 'hotTopics') {
        sections.hotTopics = parseHotTopics(currentContent.join('\n'));
      }
      currentSection = 'toolDynamics';
      sectionStartLine = i + 1;
      currentContent = [];
    } else if (trimmed.startsWith('💡 实战经验') || trimmed.startsWith('💡 实战干货')) {
      if (currentSection === 'toolDynamics') {
        sections.toolDynamics = parseToolDynamics(currentContent.join('\n'));
      }
      currentSection = 'practice';
      sectionStartLine = i + 1;
      currentContent = [];
    } else if (trimmed.startsWith('📊 行业情报') || trimmed.startsWith('📊 行业动态')) {
      if (currentSection === 'practice') {
        sections.practice = parseContent(currentContent);
      }
      currentSection = 'industry';
      sectionStartLine = i + 1;
      currentContent = [];
    } else if (trimmed.startsWith('🎯 实用资源')) {
      if (currentSection === 'industry') {
        sections.industry = parseContent(currentContent);
      }
      currentSection = 'resources';
      sectionStartLine = i + 1;
      currentContent = [];
    } else if (trimmed.startsWith('💰 价格情报站')) {
      if (currentSection === 'resources') {
        sections.resources = parseContent(currentContent);
      }
      currentSection = 'pricing';
      sectionStartLine = i + 1;
      currentContent = [];
    } else if (trimmed.startsWith('❓ 热门问答') || trimmed.startsWith('❓ 问答精选')) {
      if (currentSection === 'pricing') {
        sections.pricing = parseTable(currentContent);
      }
      currentSection = 'qa';
      sectionStartLine = i + 1;
      currentContent = [];
    } else if (trimmed.startsWith('🚨 风险提醒')) {
      if (currentSection === 'qa') {
        sections.qa = parseContent(currentContent);
      }
      currentSection = 'risks';
      sectionStartLine = i + 1;
      currentContent = [];
    } else if (trimmed.startsWith('📅 重要时间节点')) {
      if (currentSection === 'risks') {
        sections.risks = parseContent(currentContent);
      }
      currentSection = 'events';
      sectionStartLine = i + 1;
      currentContent = [];
    } else if (currentSection && i >= sectionStartLine) {
      currentContent.push(line);
    }
  }
  
  // 处理最后一个章节
  if (currentSection === 'events') {
    sections.events = parseContent(currentContent);
  } else if (currentSection === 'risks') {
    sections.risks = parseContent(currentContent);
  }
  
  // 提取今日要点
  if (sections.hotTopics.length > 0) {
    sections.highlights = sections.hotTopics.slice(0, 3).map(topic => 
      topic.content.summary || topic.title
    );
  }
  
  return sections;
};

// 主处理函数
const processFile = async () => {
  try {
    const inputPath = path.join(__dirname, '../历史日报整理/原始文档/2025-08-01(-03).md');
    const content = fs.readFileSync(inputPath, 'utf8');
    
    // 这是一个合并的日报，我们需要生成三个文件
    const dates = ['2025-08-01', '2025-08-02', '2025-08-03'];
    
    // 解析内容
    const sections = parseMarkdown(content);
    
    // 为每个日期创建JSON文件
    for (const date of dates) {
      const jsonData = {
        date: date,
        dayOfWeek: getDayOfWeek(date),
        title: 'AI日报',
        summary: `${date} AI日报内容，涵盖Claude Code强势崛起、AI工具福利放送、笔记软件对比等热点话题。`,
        highlights: sections.highlights,
        sections: {
          hotTopics: sections.hotTopics,
          toolDynamics: sections.toolDynamics,
          practice: sections.practice,
          industry: sections.industry,
          resources: sections.resources,
          pricing: sections.pricing,
          qa: sections.qa,
          risks: sections.risks,
          events: sections.events
        },
        source: '原始文档',
        originalFile: '2025-08-01(-03).md'
      };
      
      // 写入JSON文件
      const outputPath = path.join(__dirname, '../data', `${date}.json`);
      fs.writeFileSync(outputPath, JSON.stringify(jsonData, null, 2), 'utf8');
      
      console.log(`✅ 成功生成 ${date}.json`);
    }
    
  } catch (error) {
    console.error('❌ 处理失败:', error);
    console.error(error.stack);
  }
};

// 执行处理
processFile();