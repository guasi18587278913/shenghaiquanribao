const fs = require('fs');
const path = require('path');

// 从 rawContent 重新解析数据到正确的 sections
function parseRawContentToSections(rawContent) {
  const sections = {
    "AI日报 - 2025年7月22日": { raw: "", parsed: [] },
    "热门话题": { raw: "", parsed: [] },
    "工具情报": { raw: "", parsed: [] },
    "实战干货": { raw: "", parsed: [] },
    "行业动态": { raw: "", parsed: [] },
    "问答精选": { raw: "", parsed: [] },
    "🔥 热门话题": { raw: "", parsed: [] }
  };

  // 按照 markdown 标题分割内容
  const lines = rawContent.split('\n');
  let currentSection = null;
  let currentContent = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    
    // 识别主要章节
    if (line.startsWith('## ')) {
      // 保存前一个章节
      if (currentSection && currentContent.length > 0 && sections[currentSection]) {
        sections[currentSection].raw = currentContent.join('\n');
        sections[currentSection].parsed = parseContentToParsedItems(currentContent.join('\n'), currentSection);
      }
      
      // 开始新章节
      const sectionTitle = line.replace('## ', '');
      if (sectionTitle === '今日要点') {
        currentSection = 'AI日报 - 2025年7月22日'; // 今日要点放在标题section
      } else if (sectionTitle === '热门话题') {
        currentSection = '热门话题';
      } else if (sectionTitle === '工具情报') {
        currentSection = '工具情报';
      } else if (sectionTitle === '实战干货') {
        currentSection = '实战干货';
      } else if (sectionTitle === '行业动态') {
        currentSection = '行业动态';
      } else if (sectionTitle === '问答精选') {
        currentSection = '问答精选';
      } else {
        // 未知章节，跳过
        currentSection = null;
      }
      currentContent = [];
    } else if (currentSection && sections[currentSection]) {
      currentContent.push(line);
    }
  }
  
  // 保存最后一个章节
  if (currentSection && currentContent.length > 0 && sections[currentSection]) {
    sections[currentSection].raw = currentContent.join('\n');
    sections[currentSection].parsed = parseContentToParsedItems(currentContent.join('\n'), currentSection);
  }

  return sections;
}

// 将内容解析为 parsed items
function parseContentToParsedItems(content, sectionType) {
  const lines = content.split('\n').filter(line => line.trim());
  const parsed = [];
  let currentTopic = null;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    
    if (!line) continue;

    // 处理不同类型的内容
    if (line.match(/^\d+\.\s+\*\*.*\*\*/)) {
      // 编号列表项 (如 "1. **AI编程大辩论...")
      if (currentTopic) {
        parsed.push(currentTopic);
      }
      currentTopic = {
        type: "topic",
        title: line.replace(/^\d+\.\s+/, ''),
        items: [],
        source: null
      };
    } else if (line.startsWith('### ')) {
      // 子标题
      if (currentTopic) {
        parsed.push(currentTopic);
      }
      currentTopic = {
        type: "topic", 
        title: line.replace('### ', ''),
        items: [],
        source: null
      };
    } else if (line.startsWith('**') && line.endsWith('**') && !line.includes(':')) {
      // 粗体标题（但不包含问答格式）
      if (currentTopic) {
        parsed.push(currentTopic);
      }
      currentTopic = {
        type: "topic",
        title: line,
        items: [],
        source: null
      };
    } else if (line.startsWith('**Q') && line.includes(':')) {
      // 问答格式 (如 **Q1: Claude Pro Plan...)
      if (currentTopic) {
        parsed.push(currentTopic);
      }
      currentTopic = {
        type: "topic",
        title: line,
        items: [],
        source: null
      };
    } else if (line.startsWith('- ') || line.startsWith('  - ')) {
      // 列表项
      const text = line.replace(/^(\s*- )/, '');
      if (currentTopic) {
        currentTopic.items.push({
          type: "list",
          prefix: "-",
          text: text,
          source: extractSourceFromText(text)
        });
      } else {
        // 创建新的topic
        currentTopic = {
          type: "topic",
          title: "内容要点",
          items: [{
            type: "list", 
            prefix: "-",
            text: text,
            source: extractSourceFromText(text)
          }],
          source: null
        };
      }
    } else if (line.startsWith('**来源：**') || line.startsWith('**来源:**') || line.startsWith('来源：')) {
      // 来源信息
      if (currentTopic) {
        const sourceText = line.replace(/^\*\*来源：?\*\*\s*/, '').replace(/^来源：\s*/, '');
        currentTopic.source = sourceText;
      }
    } else if (line.startsWith('A:') && currentTopic) {
      // 问答的答案部分
      currentTopic.items.push({
        type: "list",
        prefix: "-", 
        text: line,
        source: null
      });
    } else if (line.length > 0) {
      // 普通段落
      if (currentTopic) {
        currentTopic.items.push({
          type: "list",
          prefix: "-", 
          text: line,
          source: extractSourceFromText(line)
        });
      } else {
        // 创建新topic
        currentTopic = {
          type: "topic",
          title: line.substring(0, Math.min(50, line.length)) + (line.length > 50 ? '...' : ''),
          items: [{
            type: "list",
            prefix: "-",
            text: line,
            source: extractSourceFromText(line)
          }],
          source: null
        };
      }
    }
  }

  // 添加最后一个topic
  if (currentTopic) {
    parsed.push(currentTopic);
  }

  return parsed;
}

// 从文本中提取来源信息
function extractSourceFromText(text) {
  const sourceMatch = text.match(/来源：(.+?)$/);
  if (sourceMatch) {
    return sourceMatch[1].trim();
  }
  return null;
}

// 主修复函数
function fixData() {
  const filePath = path.join(process.cwd(), 'data', '2025-07-22.json');
  
  if (!fs.existsSync(filePath)) {
    console.error('文件不存在:', filePath);
    return;
  }

  // 读取原始数据
  const rawData = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  console.log('原始数据结构:');
  console.log('- sections 键:', Object.keys(rawData.sections));
  console.log('- 🔥 热门话题 parsed 项目数:', rawData.sections['🔥 热门话题']?.parsed?.length || 0);
  console.log('- 热门话题 parsed 项目数:', rawData.sections['热门话题']?.parsed?.length || 0);
  console.log('- 工具情报 parsed 项目数:', rawData.sections['工具情报']?.parsed?.length || 0);
  console.log('- 实战干货 parsed 项目数:', rawData.sections['实战干货']?.parsed?.length || 0);
  console.log('- 行业动态 parsed 项目数:', rawData.sections['行业动态']?.parsed?.length || 0);
  console.log('- 问答精选 parsed 项目数:', rawData.sections['问答精选']?.parsed?.length || 0);
  console.log('- rawContent 长度:', rawData.rawContent?.length || 0);

  // 创建备份
  const backupPath = filePath.replace('.json', '.backup.json');
  fs.writeFileSync(backupPath, JSON.stringify(rawData, null, 2));
  console.log('已创建备份文件:', backupPath);

  // 重新解析 rawContent
  const newSections = parseRawContentToSections(rawData.rawContent);
  
  // 从现有的 🔥 热门话题 section 中提取问答精选内容
  const hotTopicsParsed = rawData.sections['🔥 热门话题']?.parsed || []; 
  const qaItems = hotTopicsParsed.filter(item => 
    item.title && (
      item.title.includes('问答精选') || 
      item.title.includes('Q1:') || 
      item.title.includes('Q2:') || 
      item.title.includes('Q3:') ||
      item.title.startsWith('**Q')
    )
  );
  
  if (qaItems.length > 0) {
    newSections['问答精选'] = {
      raw: qaItems.map(item => item.title + '\n' + item.items?.map(i => i.text).join('\n')).join('\n\n'),
      parsed: qaItems
    };
  }

  // 清理 🔥 热门话题 section，保持为空
  newSections['🔥 热门话题'] = { raw: "", parsed: [] };

  // 更新数据结构
  const fixedData = {
    ...rawData,
    sections: newSections
  };

  // 保存修复后的数据
  fs.writeFileSync(filePath, JSON.stringify(fixedData, null, 2));
  
  console.log('\n修复后数据结构:');
  console.log('- sections 键:', Object.keys(fixedData.sections));
  Object.keys(fixedData.sections).forEach(key => {
    const section = fixedData.sections[key];
    console.log(`- ${key} parsed 项目数:`, section.parsed?.length || 0);
    if (section.parsed && section.parsed.length > 0) {
      console.log(`  样例标题:`, section.parsed[0].title?.substring(0, 50) + '...');
    }
  });
  
  console.log('\n✅ 数据修复完成!');
}

// 执行修复
if (require.main === module) {
  fixData();
}

module.exports = { fixData, parseRawContentToSections };