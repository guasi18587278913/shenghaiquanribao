const fs = require('fs');
const path = require('path');

// 修复2025-07-29.json的今日热点标题和内容重复问题
function fix2025July29HotTopics() {
  const filePath = path.join(__dirname, '../data/2025-07-29.json');
  
  try {
    // 备份原文件
    const backupPath = filePath + '.backup-hot-topics-fix';
    if (!fs.existsSync(backupPath)) {
      fs.copyFileSync(filePath, backupPath);
      console.log('✅ 已创建备份文件:', backupPath);
    }
    
    const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    
    // 修复今日热点 TOP 3的parsed数据
    if (data.sections && data.sections['今日热点 TOP 3']) {
      const hotTopicsSection = data.sections['今日热点 TOP 3'];
      
      // 重新解析原始数据
      if (hotTopicsSection.raw) {
        const newParsed = parseHotTopicsFromRaw(hotTopicsSection.raw);
        hotTopicsSection.parsed = newParsed;
        console.log(`✅ 成功修复今日热点 TOP 3，包含 ${newParsed.length} 个热点`);
      }
    }
    
    // 保存修复后的文件
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
    console.log('✅ 成功修复 2025-07-29.json 的今日热点显示问题');
    
  } catch (error) {
    console.error('❌ 修复 2025-07-29.json 时出错:', error);
  }
}

// 从原始文本解析热点数据
function parseHotTopicsFromRaw(raw) {
  const topics = [];
  
  // 按双换行分割主要段落
  const sections = raw.split(/\n\n+/).filter(s => s.trim());
  
  let currentTopic = null;
  let currentContent = {
    core: '',
    keyData: '',
    quotes: []
  };
  
  for (const section of sections) {
    const lines = section.split('\n').filter(line => line.trim());
    
    if (lines.length === 0) continue;
    
    // 检测是否是新的热点标题（没有缩进的行）
    const firstLine = lines[0];
    if (!firstLine.startsWith(' ') && !firstLine.startsWith('\t') && 
        !firstLine.includes('核心内容：') && !firstLine.includes('关键数据：') && 
        !firstLine.includes('重要观点：')) {
      
      // 保存上一个热点
      if (currentTopic) {
        topics.push({
          title: currentTopic,
          content: formatContent(currentContent),
          source: null
        });
      }
      
      // 开始新的热点
      currentTopic = firstLine.trim();
      currentContent = {
        core: '',
        keyData: '',
        quotes: []
      };
      
      // 处理剩余的行
      for (let i = 1; i < lines.length; i++) {
        processContentLine(lines[i], currentContent);
      }
    } else {
      // 继续处理当前热点的内容
      for (const line of lines) {
        processContentLine(line, currentContent);
      }
    }
  }
  
  // 保存最后一个热点
  if (currentTopic) {
    topics.push({
      title: currentTopic,
      content: formatContent(currentContent),
      source: null
    });
  }
  
  // 确保只返回前3个热点
  return topics.slice(0, 3);
}

// 处理内容行
function processContentLine(line, content) {
  const trimmed = line.trim();
  
  if (trimmed.includes('核心内容：')) {
    content.core = trimmed.replace('核心内容：', '').trim();
  } else if (trimmed.includes('关键数据：')) {
    content.keyData = trimmed.replace('关键数据：', '').trim();
  } else if (trimmed.includes('重要观点：')) {
    // 重要观点标记行，但内容可能在后面
    const viewpoint = trimmed.replace('重要观点：', '').trim();
    if (viewpoint) {
      content.quotes.push(viewpoint);
    }
  } else if (trimmed.startsWith('>')) {
    // 引用格式
    const quote = trimmed.replace(/^>\s*"?/, '').replace(/"$/, '').trim();
    if (quote) {
      content.quotes.push(quote);
    }
  } else if (trimmed && content.keyData && !content.quotes.length) {
    // 继续添加到关键数据
    content.keyData += ' ' + trimmed;
  } else if (trimmed && content.core && !content.keyData) {
    // 继续添加到核心内容
    content.core += ' ' + trimmed;
  }
}

// 格式化内容
function formatContent(content) {
  let result = '';
  
  if (content.core) {
    result += content.core;
  }
  
  if (content.keyData) {
    if (result) result += '\n';
    result += `关键数据：${content.keyData}`;
  }
  
  if (content.quotes.length > 0) {
    if (result) result += '\n';
    result += `重要观点：\n${content.quotes.map(q => `> "${q}"`).join('\n')}`;
  }
  
  return result || '暂无详细内容';
}

// 执行修复
fix2025July29HotTopics();