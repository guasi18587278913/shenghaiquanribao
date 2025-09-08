const fs = require('fs');
const path = require('path');

// 读取数据文件
const dataPath = path.join(__dirname, '../data/2025-07-31.json');
const rawData = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

console.log('=== 修复后的热点数据解析测试 ===\n');

// 修复后的 extractHotTopicsData 函数
function extractHotTopicsData(sectionData) {
  if (!sectionData) return [];
  
  const result = [];
  
  // 如果有parsed数据且格式正确，优先使用
  if (sectionData.parsed && Array.isArray(sectionData.parsed)) {
    // 检查是否有合理的热点数量（应该是3个左右，不是24个）
    if (sectionData.parsed.length <= 5) {
      const parsedTopics = sectionData.parsed.map(item => ({
        title: item.question || item.title || item.text || '热点标题',
        content: item.answer || item.content || item.text || item.description || '热点内容',
        source: item.source || null
      })).filter(topic => topic.title && topic.content);
      
      // 如果解析出的热点数量合理，直接返回
      if (parsedTopics.length > 0) {
        return parsedTopics;
      }
    }
  }
  
  return result;
}

// 执行提取函数
const hotTopics = extractHotTopicsData(rawData.sections['今日热点 TOP 3']);
console.log('提取到的热点数量:', hotTopics.length);

hotTopics.forEach((topic, index) => {
  console.log(`\n热点 ${index + 1}:`);
  console.log('- 标题:', topic.title);
  console.log('- 内容长度:', topic.content?.length || 0);
  console.log('- 内容预览:', topic.content?.substring(0, 150) + '...');
  
  // 检查内容是否包含结构化部分
  const hasCore = topic.content?.includes('核心内容：');
  const hasKeyData = topic.content?.includes('关键数据：');
  const hasQuotes = topic.content?.includes('重要观点：');
  
  console.log('- 包含核心内容:', hasCore);
  console.log('- 包含关键数据:', hasKeyData);
  console.log('- 包含重要观点:', hasQuotes);
});

console.log('\n=== 总结 ===');
console.log('修复后，所有热点都应该能正确显示完整内容。');
console.log('如果仍有问题，请检查：');
console.log('1. 浏览器是否需要刷新缓存（Ctrl+F5）');
console.log('2. Next.js 是否需要重新构建');
console.log('3. 浏览器控制台是否有其他错误');