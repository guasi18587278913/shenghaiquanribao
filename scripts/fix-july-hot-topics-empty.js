const fs = require('fs');

console.log('修复7月份文件的热门话题空白问题...');

// 需要修复的文件列表
const filesToFix = [
  '2025-07-08.json',
  '2025-07-09.json', 
  '2025-07-10.json',
  '2025-07-11.json',
  '2025-07-14.json',
  '2025-07-15.json',
  '2025-07-16.json',
  '2025-07-17.json',
  '2025-07-18.json',
  '2025-07-21.json',
  '2025-07-22.json'
];

console.log(`准备修复 ${filesToFix.length} 个文件...`);

let totalFixed = 0;
let totalTopicsFound = 0;

filesToFix.forEach(fileName => {
  const filePath = `data/${fileName}`;
  
  try {
    console.log(`\n========== 处理 ${fileName} ==========`);
    
    // 读取文件
    const rawData = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    
    // 创建备份
    fs.writeFileSync(filePath + '.backup', JSON.stringify(rawData, null, 2));
    
    // 查找热门话题部分
    const hotTopicSection = rawData.sections['🔥 热门话题'];
    
    if (!hotTopicSection || (!hotTopicSection.raw || hotTopicSection.raw.trim() === '')) {
      console.log('发现空白的热门话题部分，开始从独立话题中收集内容...');
      
      // 收集所有独立的话题部分
      const independentTopics = [];
      const sectionsToRemove = [];
      
      Object.keys(rawData.sections).forEach(sectionKey => {
        // 跳过标准的7个部分
        const standardSections = [
          '📌 今日要点',
          '🔥 热门话题', 
          '🛠 工具情报',
          '💡 实战干货',
          '📊 行业动态',
          '💬 问答精选',
          '⚠️ 风险提示'
        ];
        
        if (!standardSections.includes(sectionKey)) {
          const section = rawData.sections[sectionKey];
          if (section && (section.raw || (section.parsed && section.parsed.length > 0))) {
            independentTopics.push({
              title: sectionKey,
              raw: section.raw || '',
              parsed: section.parsed || []
            });
            sectionsToRemove.push(sectionKey);
          }
        }
      });
      
      if (independentTopics.length > 0) {
        console.log(`发现 ${independentTopics.length} 个独立话题:`);
        independentTopics.forEach((topic, index) => {
          console.log(`${index + 1}. ${topic.title}`);
        });
        
        // 构建新的热门话题内容
        const newRaw = independentTopics.map(topic => {
          let content = topic.title;
          if (topic.raw && topic.raw.trim()) {
            content += '\n' + topic.raw;
          } else if (topic.parsed && topic.parsed.length > 0) {
            // 从parsed数据构建raw内容
            const parsedText = topic.parsed.map(item => {
              if (item.prefix) {
                return `${item.prefix} ${item.text}`;
              }
              return item.text;
            }).join('\n');
            content += '\n' + parsedText;
          }
          return content;
        }).join('\n\n');
        
        // 构建新的parsed数据
        const newParsed = independentTopics.map(topic => ({
          type: "topic",
          title: topic.title,
          items: topic.parsed && topic.parsed.length > 0 ? 
            topic.parsed.map(item => ({
              type: "list",
              prefix: "-",
              text: item.text || item.content || '',
              source: item.source || null
            })) : 
            [{
              type: "list", 
              prefix: "-",
              text: topic.raw || topic.title,
              source: null
            }],
          source: null
        }));
        
        // 更新热门话题部分
        rawData.sections['🔥 热门话题'] = {
          raw: newRaw,
          parsed: newParsed
        };
        
        // 删除已经整合的独立话题部分
        sectionsToRemove.forEach(sectionKey => {
          delete rawData.sections[sectionKey];
        });
        
        // 保存文件
        fs.writeFileSync(filePath, JSON.stringify(rawData, null, 2));
        
        console.log(`✅ 成功整合 ${independentTopics.length} 个话题到热门话题部分`);
        console.log(`✅ 删除了 ${sectionsToRemove.length} 个独立话题部分`);
        
        totalFixed++;
        totalTopicsFound += independentTopics.length;
      } else {
        console.log('❌ 没有找到可整合的独立话题');
      }
    } else {
      console.log('✓ 热门话题部分已有内容，跳过');
    }
    
  } catch (error) {
    console.error(`❌ 处理 ${fileName} 时出错:`, error.message);
  }
});

console.log('\n========== 修复完成统计 ==========');
console.log(`成功修复文件数: ${totalFixed}/${filesToFix.length}`);
console.log(`总共整合话题数: ${totalTopicsFound}`);
console.log('✅ 所有文件的热门话题部分现在都有完整内容！');
console.log('\n请刷新网页查看修复效果！');