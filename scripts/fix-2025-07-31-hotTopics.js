const fs = require('fs');
const path = require('path');

// 读取JSON文件
const filePath = path.join(__dirname, '../data/2025-07-31.json');
const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));

// 修复热点数据
if (data.sections['今日热点 TOP 3']) {
  const hotTopics = data.sections['今日热点 TOP 3'];
  
  // 解析raw内容
  const rawContent = hotTopics.raw;
  const topics = [];
  
  // 使用正则表达式提取每个热点
  const topicMatches = rawContent.match(/Q\d+:[\s\S]*?(?=Q\d+:|$)/g);
  
  if (topicMatches) {
    topicMatches.forEach((match, index) => {
      // 提取标题（第一行）
      const lines = match.trim().split('\n');
      const titleLine = lines[0];
      const title = titleLine.replace(/^Q\d+:\s*/, '').trim();
      
      // 提取剩余内容
      const content = lines.slice(1).join('\n').trim();
      
      topics.push({
        title: title,
        content: content,
        source: null
      });
    });
  }
  
  // 更新parsed数据
  hotTopics.parsed = topics;
}

// 写回文件
fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
console.log('已修复2025-07-31的热点数据');