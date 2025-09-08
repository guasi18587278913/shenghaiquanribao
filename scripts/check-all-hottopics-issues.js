const fs = require('fs');
const path = require('path');

const dataDir = path.join(__dirname, '../data');
const files = fs.readdirSync(dataDir)
  .filter(file => file.endsWith('.json') && file !== 'index.json')
  .sort();

console.log(`检查 ${files.length} 个JSON文件的热点数据...\n`);

let issueCount = 0;

files.forEach(file => {
  const filePath = path.join(dataDir, file);
  try {
    const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
    
    if (data.sections && data.sections['今日热点 TOP 3']) {
      const hotTopics = data.sections['今日热点 TOP 3'];
      
      if (hotTopics.raw && hotTopics.parsed) {
        // 检查每个parsed项的内容是否包含结构化信息
        let fileHasIssue = false;
        hotTopics.parsed.forEach((topic, index) => {
          if (topic.content && !fileHasIssue) {
            const hasCore = topic.content.includes('核心内容：');
            const hasKeyData = topic.content.includes('关键数据：');
            const hasQuotes = topic.content.includes('重要观点：');
            
            // 检查raw中是否包含这些内容
            const rawHasCore = hotTopics.raw.includes('核心内容：');
            const rawHasKeyData = hotTopics.raw.includes('关键数据：');
            const rawHasQuotes = hotTopics.raw.includes('重要观点：');
            
            // 如果raw中有但parsed中没有，说明内容被截断了
            if ((rawHasCore && !hasCore) || (rawHasKeyData && !hasKeyData) || (rawHasQuotes && !hasQuotes)) {
              if (issueCount === 0) {
                console.log('发现内容被截断的文件：');
              }
              console.log(`- ${file} - 热点${index + 1}: ${topic.title}`);
              console.log(`  Raw中有: ${rawHasCore ? '核心内容' : ''} ${rawHasKeyData ? '关键数据' : ''} ${rawHasQuotes ? '重要观点' : ''}`);
              console.log(`  Parsed中有: ${hasCore ? '核心内容' : ''} ${hasKeyData ? '关键数据' : ''} ${hasQuotes ? '重要观点' : ''}`);
              issueCount++;
              fileHasIssue = true; // 标记文件已报告
            }
          }
        });
      }
    }
  } catch (error) {
    console.error(`处理 ${file} 时出错:`, error.message);
  }
});

if (issueCount === 0) {
  console.log('✅ 所有文件的热点数据都完整！');
} else {
  console.log(`\n总共发现 ${issueCount} 个文件存在热点内容截断问题。`);
}