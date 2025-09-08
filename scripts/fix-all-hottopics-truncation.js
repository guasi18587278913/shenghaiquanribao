const fs = require('fs');
const path = require('path');

// 需要修复的文件列表
const filesToFix = ['2025-07-29.json'];

filesToFix.forEach(file => {
  const filePath = path.join(__dirname, '../data', file);
  
  try {
    const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
    
    if (data.sections && data.sections['今日热点 TOP 3']) {
      const hotTopics = data.sections['今日热点 TOP 3'];
      
      if (hotTopics.raw) {
        const rawContent = hotTopics.raw;
        const topics = [];
        
        // 检查是否是Q1、Q2、Q3格式
        const hasQFormat = rawContent.match(/Q\d+:/);
        
        if (hasQFormat) {
          // 使用正则表达式提取每个热点（Q1、Q2、Q3格式）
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
        } else {
          // 处理直接以标题开头的格式（通过两个换行符分割）
          const sections = rawContent.split(/\n\n+/);
          
          for (let i = 0; i < sections.length; i++) {
            const section = sections[i].trim();
            if (!section) continue;
            
            // 第一行是标题
            const lines = section.split('\n');
            const title = lines[0].trim();
            
            // 剩余内容
            let content = '';
            if (lines.length > 1) {
              content = lines.slice(1).join('\n').trim();
            }
            
            // 如果当前段落只有标题，尝试从下一个段落获取内容
            if (!content && i + 1 < sections.length) {
              const nextSection = sections[i + 1].trim();
              // 检查下一段是否看起来像内容（包含核心内容、关键数据等）
              if (nextSection.includes('核心内容：') || nextSection.includes('关键数据：') || nextSection.includes('重要观点：')) {
                content = nextSection;
                i++; // 跳过下一个段落
              }
            }
            
            if (title && content) {
              topics.push({
                title: title,
                content: content,
                source: null
              });
            }
          }
        }
        
        // 更新parsed数据
        hotTopics.parsed = topics;
        
        // 写回文件
        fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
        console.log(`✅ 已修复 ${file} 的热点数据`);
      }
    }
  } catch (error) {
    console.error(`❌ 处理 ${file} 时出错:`, error.message);
  }
});

console.log('\n修复完成！');