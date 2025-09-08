const fs = require('fs');
const path = require('path');

// Helper function to get day of week
function getDayOfWeek(dateStr) {
  const date = new Date(dateStr);
  const days = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
  return days[date.getDay()];
}

// Parse structured content with core content, key data, and important views
function parseStructuredContent(content) {
  const lines = content.split('\n').filter(line => line.trim());
  const parsed = {
    coreContent: '',
    keyData: '',
    importantViews: []
  };
  
  let currentSection = null;
  let currentContent = [];
  
  for (const line of lines) {
    const trimmedLine = line.trim();
    
    if (trimmedLine.startsWith('核心内容：')) {
      if (currentSection && currentContent.length > 0) {
        parsed[currentSection] = currentContent.join('\n');
      }
      currentSection = 'coreContent';
      currentContent = [trimmedLine.replace('核心内容：', '').trim()];
    } else if (trimmedLine.startsWith('关键数据：')) {
      if (currentSection && currentContent.length > 0) {
        parsed[currentSection] = currentContent.join('\n');
      }
      currentSection = 'keyData';
      currentContent = [trimmedLine.replace('关键数据：', '').trim()];
    } else if (trimmedLine.startsWith('重要观点：')) {
      if (currentSection && currentContent.length > 0) {
        parsed[currentSection] = currentContent.join('\n');
      }
      currentSection = 'importantViews';
      currentContent = [];
    } else if (trimmedLine.startsWith('>') && currentSection === 'importantViews') {
      currentContent.push(trimmedLine);
    } else if (currentSection && trimmedLine) {
      currentContent.push(trimmedLine);
    }
  }
  
  if (currentSection && currentContent.length > 0) {
    if (currentSection === 'importantViews') {
      parsed[currentSection] = currentContent;
    } else {
      parsed[currentSection] = currentContent.join('\n');
    }
  }
  
  // Combine into formatted content
  let formattedContent = '';
  if (parsed.coreContent) {
    formattedContent += `核心内容：${parsed.coreContent}\n`;
  }
  if (parsed.keyData) {
    formattedContent += `关键数据：${parsed.keyData}\n`;
  }
  if (parsed.importantViews && parsed.importantViews.length > 0) {
    formattedContent += `重要观点：\n${parsed.importantViews.join('\n')}`;
  }
  
  return formattedContent.trim();
}

// Parse hot topics section
function parseHotTopics(content) {
  const topics = [];
  const lines = content.split('\n');
  
  let currentTopic = null;
  let currentContent = [];
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmedLine = line.trim();
    
    // Check for topic title (lines that don't start with spaces and aren't empty)
    if (trimmedLine && !line.startsWith('  ') && !trimmedLine.startsWith('核心内容') && 
        !trimmedLine.startsWith('关键数据') && !trimmedLine.startsWith('重要观点') &&
        !trimmedLine.startsWith('>')) {
      
      // Save previous topic if exists
      if (currentTopic && currentContent.length > 0) {
        topics.push({
          title: currentTopic,
          content: parseStructuredContent(currentContent.join('\n')),
          source: null
        });
      }
      
      currentTopic = trimmedLine;
      currentContent = [];
    } else if (currentTopic && trimmedLine) {
      currentContent.push(line);
    }
  }
  
  // Save last topic
  if (currentTopic && currentContent.length > 0) {
    topics.push({
      title: currentTopic,
      content: parseStructuredContent(currentContent.join('\n')),
      source: null
    });
  }
  
  return topics;
}

// Parse tool dynamics section
function parseToolDynamics(content) {
  const parsed = [];
  const lines = content.split('\n');
  
  let currentSection = null;
  let currentTool = null;
  let currentItems = [];
  
  for (const line of lines) {
    const trimmedLine = line.trim();
    
    // Section headers
    if (trimmedLine === '新工具/新功能' || trimmedLine === '工具对比与迁移' || 
        trimmedLine === '实用技巧与问题解决') {
      // Save previous section
      if (currentSection || currentTool) {
        if (currentTool && currentItems.length > 0) {
          parsed.push({
            type: 'topic',
            title: currentTool,
            items: currentItems,
            source: null
          });
        }
        if (currentSection && !currentTool) {
          parsed.push({
            type: 'topic',
            title: currentSection,
            items: [],
            source: null
          });
        }
      }
      
      currentSection = trimmedLine;
      currentTool = null;
      currentItems = [];
      
      parsed.push({
        type: 'topic',
        title: currentSection,
        items: [],
        source: null
      });
    }
    // Tool names (e.g., "工具名称：xxx")
    else if (trimmedLine.startsWith('工具名称：')) {
      // Save previous tool
      if (currentTool && currentItems.length > 0) {
        parsed.push({
          type: 'topic',
          title: currentTool,
          items: currentItems,
          source: null
        });
      }
      
      currentTool = trimmedLine.replace('工具名称：', '').trim();
      currentItems = [];
    }
    // Problem descriptions
    else if (trimmedLine.startsWith('问题：')) {
      // Save previous content
      if (currentTool && currentItems.length > 0) {
        parsed.push({
          type: 'topic',
          title: currentTool,
          items: currentItems,
          source: null
        });
      }
      
      currentTool = trimmedLine;
      currentItems = [];
    }
    // List items or content
    else if (trimmedLine && (currentSection || currentTool)) {
      currentItems.push({
        type: 'list',
        prefix: '-',
        text: trimmedLine,
        source: null
      });
    }
  }
  
  // Save last item
  if (currentTool && currentItems.length > 0) {
    parsed.push({
      type: 'topic',
      title: currentTool,
      items: currentItems,
      source: null
    });
  }
  
  return parsed;
}

// Parse practical experience section
function parsePracticalExperience(content) {
  const parsed = [];
  const lines = content.split('\n');
  
  let currentCategory = null;
  let currentCase = null;
  let currentItems = [];
  
  for (const line of lines) {
    const trimmedLine = line.trim();
    
    // Category headers (技术实践, 商业案例)
    if (trimmedLine === '技术实践' || trimmedLine === '商业案例') {
      // Save previous content
      if (currentCase && currentItems.length > 0) {
        parsed.push({
          type: 'topic',
          title: currentCase,
          items: currentItems,
          source: null
        });
      }
      
      currentCategory = trimmedLine;
      currentCase = null;
      currentItems = [];
      
      parsed.push({
        type: 'topic',
        title: currentCategory,
        items: [],
        source: null
      });
    }
    // Case names
    else if (trimmedLine.startsWith('案例名称：') || trimmedLine.startsWith('项目/产品：')) {
      // Save previous case
      if (currentCase && currentItems.length > 0) {
        parsed.push({
          type: 'topic',
          title: currentCase,
          items: currentItems,
          source: null
        });
      }
      
      currentCase = trimmedLine;
      currentItems = [];
    }
    // Content items
    else if (trimmedLine && currentCategory) {
      currentItems.push({
        type: 'list',
        prefix: '-',
        text: trimmedLine,
        source: null
      });
    }
  }
  
  // Save last case
  if (currentCase && currentItems.length > 0) {
    parsed.push({
      type: 'topic',
      title: currentCase,
      items: currentItems,
      source: null
    });
  }
  
  return parsed;
}

// Parse Q&A section
function parseQA(content) {
  const parsed = [];
  const lines = content.split('\n');
  
  let currentQ = null;
  let currentContent = [];
  
  for (const line of lines) {
    const trimmedLine = line.trim();
    
    // Question line
    if (trimmedLine.match(/^Q\d+:/)) {
      // Save previous Q&A
      if (currentQ && currentContent.length > 0) {
        parsed.push({
          type: 'qa',
          question: currentQ,
          answer: currentContent.join('\n'),
          source: null
        });
      }
      
      currentQ = trimmedLine;
      currentContent = [];
    }
    // Content lines
    else if (currentQ && trimmedLine) {
      // Skip lines that are just category markers
      if (!trimmedLine.match(/^(问题描述|最佳答案|补充说明)[:：]$/)) {
        currentContent.push(trimmedLine);
      }
    }
  }
  
  // Save last Q&A
  if (currentQ && currentContent.length > 0) {
    parsed.push({
      type: 'qa',
      question: currentQ,
      answer: currentContent.join('\n'),
      source: null
    });
  }
  
  return parsed;
}

// Parse risk warnings section
function parseRiskWarnings(content) {
  const parsed = [];
  const lines = content.split('\n');
  
  let currentRisk = null;
  let currentContent = [];
  
  for (const line of lines) {
    const trimmedLine = line.trim();
    
    // Risk type line
    if (trimmedLine.startsWith('风险类型：') || 
        (trimmedLine && !trimmedLine.startsWith('影响范围：') && 
         !trimmedLine.startsWith('应对建议：') && currentRisk && currentContent.length > 2)) {
      // Save previous risk
      if (currentRisk && currentContent.length > 0) {
        parsed.push({
          type: 'risk',
          title: currentRisk,
          content: currentContent.join('\n'),
          source: null
        });
      }
      
      currentRisk = trimmedLine.startsWith('风险类型：') ? 
        trimmedLine : `风险类型：${trimmedLine}`;
      currentContent = [];
    }
    // Content lines
    else if (currentRisk && trimmedLine) {
      currentContent.push(trimmedLine);
    }
  }
  
  // Save last risk
  if (currentRisk && currentContent.length > 0) {
    parsed.push({
      type: 'risk',
      title: currentRisk,
      content: currentContent.join('\n'),
      source: null
    });
  }
  
  return parsed;
}

// Main processing function
function processMarkdownFile(filePath, outputPath) {
  const content = fs.readFileSync(filePath, 'utf-8');
  const lines = content.split('\n');
  
  // Extract date from filename
  const filename = path.basename(filePath);
  let dateMatch = filename.match(/(\d{4}-\d{2}-\d{2})/);
  let date = dateMatch ? dateMatch[1] : null;
  
  // For files covering multiple dates, use the first date
  if (filename.includes('2025-08-01(-03)')) {
    date = '2025-08-01';
  }
  
  const dayOfWeek = getDayOfWeek(date);
  
  // Parse sections
  const sections = {};
  let currentSection = null;
  let sectionContent = [];
  let sectionStartLine = 0;
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmedLine = line.trim();
    
    // Check if this is a section header
    if (trimmedLine && !line.startsWith(' ') && 
        (trimmedLine.includes('今日热点') || trimmedLine.includes('工具动态') ||
         trimmedLine.includes('实战') || trimmedLine.includes('行业情报') ||
         trimmedLine.includes('实用资源') || trimmedLine.includes('热门问答') ||
         trimmedLine.includes('价格情报') || trimmedLine.includes('风险提醒') ||
         trimmedLine.includes('重要时间节点') || trimmedLine.includes('今日金句'))) {
      
      // Save previous section
      if (currentSection && sectionContent.length > 0) {
        const rawContent = sectionContent.join('\n').trim();
        sections[currentSection] = {
          raw: rawContent,
          parsed: parseSectionContent(currentSection, rawContent)
        };
      }
      
      currentSection = trimmedLine.replace(/[🔥📌💡🛠📊💬⚠️💰🎯❓🚨📅🌟]/g, '').trim();
      sectionContent = [];
      sectionStartLine = i;
    } else if (currentSection && i > sectionStartLine) {
      sectionContent.push(line);
    }
  }
  
  // Save last section
  if (currentSection && sectionContent.length > 0) {
    const rawContent = sectionContent.join('\n').trim();
    sections[currentSection] = {
      raw: rawContent,
      parsed: parseSectionContent(currentSection, rawContent)
    };
  }
  
  // Extract highlights from hot topics
  const highlights = [];
  if (sections['今日热点 TOP 3']) {
    const hotTopics = sections['今日热点 TOP 3'].parsed;
    hotTopics.forEach(topic => {
      highlights.push(topic.title);
    });
  }
  
  // Generate summary
  const summary = highlights.join('、') || 'AI行业最新动态与实战经验分享';
  
  // Create JSON structure
  const jsonData = {
    date: date,
    dayOfWeek: dayOfWeek,
    title: `AI日报 - ${date}`,
    description: summary,
    sections: sections
  };
  
  // Write JSON file
  fs.writeFileSync(outputPath, JSON.stringify(jsonData, null, 2), 'utf-8');
  console.log(`Successfully processed ${filename} -> ${path.basename(outputPath)}`);
}

// Parse section content based on section type
function parseSectionContent(sectionName, content) {
  // Normalize section name
  const normalizedName = sectionName.toLowerCase();
  
  if (normalizedName.includes('热点') || normalizedName.includes('top')) {
    return parseHotTopics(content);
  } else if (normalizedName.includes('工具')) {
    return parseToolDynamics(content);
  } else if (normalizedName.includes('实战')) {
    return parsePracticalExperience(content);
  } else if (normalizedName.includes('问答')) {
    return parseQA(content);
  } else if (normalizedName.includes('风险')) {
    return parseRiskWarnings(content);
  } else {
    // Generic parsing for other sections
    return parseGenericSection(content);
  }
}

// Generic section parser
function parseGenericSection(content) {
  const parsed = [];
  const lines = content.split('\n');
  
  for (const line of lines) {
    const trimmedLine = line.trim();
    if (trimmedLine) {
      parsed.push({
        type: 'paragraph',
        text: trimmedLine,
        source: null
      });
    }
  }
  
  return parsed;
}

// Process the three August files
const sourceDir = '/Users/yadong/Desktop/产品开发/AI日报可视化/历史日报整理/原始文档';
const outputDir = '/Users/yadong/Desktop/产品开发/AI日报可视化/data';

// Process 2025-08-01(-03).md - this covers August 1-3
const august1to3File = path.join(sourceDir, '2025-08-01(-03).md');
if (fs.existsSync(august1to3File)) {
  // Create separate JSON files for each date
  const content = fs.readFileSync(august1to3File, 'utf-8');
  
  // For simplicity, we'll create one file for August 1st with all content
  // In a real scenario, you might want to split the content by date markers
  processMarkdownFile(august1to3File, path.join(outputDir, '2025-08-01.json'));
  
  // Create placeholder files for August 2 and 3 that reference August 1
  const aug2Data = {
    date: '2025-08-02',
    dayOfWeek: getDayOfWeek('2025-08-02'),
    title: 'AI日报 - 2025-08-02',
    description: '详见8月1日综合报告',
    linkedContent: '2025-08-01',
    sections: {}
  };
  
  const aug3Data = {
    date: '2025-08-03',
    dayOfWeek: getDayOfWeek('2025-08-03'),
    title: 'AI日报 - 2025-08-03',
    description: '详见8月1日综合报告',
    linkedContent: '2025-08-01',
    sections: {}
  };
  
  fs.writeFileSync(path.join(outputDir, '2025-08-02.json'), JSON.stringify(aug2Data, null, 2));
  fs.writeFileSync(path.join(outputDir, '2025-08-03.json'), JSON.stringify(aug3Data, null, 2));
}

// Process 2025-08-04.md
const august4File = path.join(sourceDir, '2025-08-04.md');
if (fs.existsSync(august4File)) {
  processMarkdownFile(august4File, path.join(outputDir, '2025-08-04.json'));
}

// Process 2025-08-05.md
const august5File = path.join(sourceDir, '2025-08-05.md');
if (fs.existsSync(august5File)) {
  processMarkdownFile(august5File, path.join(outputDir, '2025-08-05.json'));
}

console.log('All August files processed successfully!');