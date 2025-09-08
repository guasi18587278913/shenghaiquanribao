const fs = require('fs');
const path = require('path');

// 需要修复的日期列表
const datesToFix = [
  '2025-07-23',
  '2025-07-24', 
  '2025-07-29'
];

// 修复单个日报文件的函数
function fixDailyReport(dateStr) {
  const filePath = path.join(__dirname, '../data', `${dateStr}.json`);
  
  if (!fs.existsSync(filePath)) {
    console.log(`❌ 文件不存在: ${dateStr}.json`);
    return;
  }

  try {
    const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    let modified = false;

    // 1. 修复空的highlights数组
    if (!data.highlights || data.highlights.length === 0) {
      // 从热门话题或其他章节提取关键点作为highlights
      if (data.sections && data.sections['🔥 热门话题']) {
        const hotTopics = data.sections['🔥 热门话题'];
        if (hotTopics.parsed && hotTopics.parsed.length > 0) {
          // 提取前3个主要话题标题
          const highlights = hotTopics.parsed
            .filter(item => item.text && item.text.length > 20 && !item.text.startsWith('核心内容：'))
            .slice(0, 3)
            .map(item => item.text.substring(0, 50) + (item.text.length > 50 ? '...' : ''));
          
          if (highlights.length > 0) {
            data.highlights = highlights;
            modified = true;
            console.log(`✅ 修复了 ${dateStr} 的highlights数组`);
          }
        }
      }
    }

    // 2. 添加"📌 今日要点"章节（如果缺失）
    if (!data.sections['📌 今日要点']) {
      // 从摘要或热门话题生成今日要点
      const summary = data.summary || '';
      const highlightsText = data.highlights ? data.highlights.join('；') : '';
      
      const todayPoints = {
        raw: `**${dateStr}日报要点**：${summary}\n\n主要内容包括：${highlightsText}`,
        parsed: [
          {
            type: "paragraph",
            text: `**${dateStr}日报要点**：${summary}`,
            source: null
          },
          {
            type: "paragraph", 
            text: `主要内容包括：${highlightsText}`,
            source: null
          }
        ]
      };

      // 将今日要点放在第一个位置
      const newSections = {
        '📌 今日要点': todayPoints,
        ...data.sections
      };
      data.sections = newSections;
      modified = true;
      console.log(`✅ 添加了 ${dateStr} 的"📌 今日要点"章节`);
    }

    // 3. 修复parsed数据格式（添加缺失的type和source字段）
    for (const [sectionName, section] of Object.entries(data.sections)) {
      if (section.parsed && Array.isArray(section.parsed)) {
        let sectionModified = false;
        section.parsed = section.parsed.map(item => {
          if (item.text && (!item.type || !item.hasOwnProperty('source'))) {
            sectionModified = true;
            return {
              type: item.type || (item.text.length > 100 ? 'paragraph' : 'text'),
              text: item.text,
              source: item.source || null
            };
          }
          return item;
        });
        
        if (sectionModified) {
          modified = true;
          console.log(`✅ 修复了 ${dateStr} 的"${sectionName}"章节的parsed格式`);
        }
      }
    }

    // 4. 保存修复后的文件
    if (modified) {
      fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
      console.log(`🎉 ${dateStr}.json 修复完成！`);
    } else {
      console.log(`ℹ️  ${dateStr}.json 无需修复`);
    }

  } catch (error) {
    console.error(`❌ 修复 ${dateStr}.json 时出错:`, error.message);
  }
}

// 批量修复所有日期
console.log('🚀 开始批量修复日报文件结构...\n');

datesToFix.forEach(dateStr => {
  console.log(`📝 正在修复 ${dateStr}...`);
  fixDailyReport(dateStr);
  console.log('');
});

console.log('✨ 批量修复完成！');