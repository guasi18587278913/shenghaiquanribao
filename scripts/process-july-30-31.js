const fs = require('fs');
const path = require('path');

function parseMarkdownToJSON(date, content) {
  const lines = content.split('\n');
  let currentSection = null;
  let currentTopic = null;
  let currentItems = [];
  let rawContent = '';
  
  const sections = {
    "热门话题": { raw: "", parsed: [] },
    "工具情报": { raw: "", parsed: [] },
    "实战干货": { raw: "", parsed: [] },
    "行业动态": { raw: "", parsed: [] },
    "问答精选": { raw: "", parsed: [] }
  };

  // 今日要点收集
  let dailyHighlights = { raw: "", parsed: [] };
  let inDailyHighlights = false;
  let currentHighlight = null;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    rawContent += lines[i] + '\n';

    // 检测今日要点部分
    if (line === '今日热点 TOP 3') {
      inDailyHighlights = true;
      currentSection = 'dailyHighlights';
      continue;
    }

    // 检测主要板块
    if (line.includes('🛠️ 工具动态')) {
      inDailyHighlights = false;
      currentSection = '工具情报';
      continue;
    }
    if (line.includes('💡 实战经验')) {
      currentSection = '实战干货';
      continue;
    }
    if (line.includes('📊 行业情报')) {
      currentSection = '行业动态';
      continue;
    }
    if (line.includes('❓ 热门问答')) {
      currentSection = '问答精选';
      continue;
    }

    // 处理今日要点
    if (inDailyHighlights && line && !line.startsWith('  ') && !line.startsWith('>')) {
      if (currentHighlight) {
        dailyHighlights.parsed.push(currentHighlight);
      }
      currentHighlight = {
        type: "topic",
        title: line,
        items: [],
        source: null
      };
      dailyHighlights.raw += line + '\n';
    } else if (inDailyHighlights && (line.startsWith('  ') || line.startsWith('>'))) {
      if (currentHighlight) {
        const text = line.replace(/^  /, '').replace(/^> /, '');
        if (text) {
          currentHighlight.items.push({
            type: "list",
            prefix: "-",
            text: text,
            source: null
          });
          dailyHighlights.raw += line + '\n';
        }
      }
    }

    // 处理其他板块
    if (currentSection && currentSection !== 'dailyHighlights' && sections[currentSection]) {
      sections[currentSection].raw += lines[i] + '\n';
      
      // 简单解析逻辑
      if (line && !line.startsWith('  ') && !line.startsWith('>') && line.length > 5) {
        if (currentTopic) {
          sections[currentSection].parsed.push(currentTopic);
        }
        currentTopic = {
          type: "topic",
          title: line,
          items: [],
          source: null
        };
      } else if (currentTopic && (line.startsWith('  ') || line.startsWith('>'))) {
        const text = line.replace(/^  /, '').replace(/^> /, '');
        if (text) {
          currentTopic.items.push({
            type: "list",
            prefix: "-",
            text: text,
            source: null
          });
        }
      }
    }
  }

  // 完成最后的处理
  if (currentHighlight) {
    dailyHighlights.parsed.push(currentHighlight);
  }
  if (currentTopic && currentSection && sections[currentSection]) {
    sections[currentSection].parsed.push(currentTopic);
  }

  // 将今日要点作为热门话题的一部分
  if (dailyHighlights.parsed.length > 0) {
    sections["热门话题"] = dailyHighlights;
  }

  const result = {
    date: date,
    title: `AI日报 - ${date}`,
    description: getDescription(date),
    sections: sections,
    rawContent: rawContent
  };

  return result;
}

function getDescription(date) {
  if (date === '2025-07-30') {
    return 'Anthropic模型服务中断、AI编程协作反思、Claude订阅低价策略';
  } else if (date === '2025-07-31') {
    return '网络稳定性挑战、AI图片站成功案例、黑客马拉松启动';
  }
  return 'AI日报每日精选';
}

function processDate(date) {
  const markdownPath = path.join(__dirname, '..', '历史日报整理', '原始文档', `${date}.md`);
  const jsonPath = path.join(__dirname, '..', 'data', `${date}.json`);

  if (!fs.existsSync(markdownPath)) {
    console.log(`Markdown文件不存在: ${markdownPath}`);
    return;
  }

  const content = fs.readFileSync(markdownPath, 'utf8');
  const jsonData = parseMarkdownToJSON(date, content);

  fs.writeFileSync(jsonPath, JSON.stringify(jsonData, null, 2));
  console.log(`已生成: ${jsonPath}`);
}

// 处理两个日期
processDate('2025-07-30');
processDate('2025-07-31');

console.log('处理完成！');