// 测试数据转换逻辑
const fs = require('fs');
const path = require('path');

// 复制转换函数来测试
function transformReportData(rawData) {
  if (!rawData || !rawData.sections) {
    return null;
  }

  const sections = rawData.sections;
  console.log('Available sections:');
  Object.keys(sections).forEach(key => {
    console.log('- "' + key + '"');
  });

  // 提取今日要点 - 按主题分组
  const highlights = [];
  // 寻找以日报标题开头的section，这通常包含今日要点
  const todaySection = sections['今日要点'] || sections['📌 今日要点'] ||
                       Object.keys(sections).find(key => key.includes('AI日报')) ? sections[Object.keys(sections).find(key => key.includes('AI日报'))] : null;
  
  console.log('\nFound today section:', todaySection ? 'YES' : 'NO');
  if (todaySection) {
    console.log('Today section has parsed data:', todaySection.parsed ? 'YES' : 'NO');
    if (todaySection.parsed) {
      console.log('Number of parsed items:', todaySection.parsed.length);
      console.log('First few items:');
      todaySection.parsed.slice(0, 3).forEach((item, index) => {
        console.log(`  ${index + 1}. Type: ${item.type}, Title: ${item.title || 'N/A'}`);
      });
    }
  }

  return {
    highlights: highlights,
    sectionsFound: Object.keys(sections),
    todaySectionFound: !!todaySection
  };
}

// 测试2025-07-21
console.log('=== Testing 2025-07-21 ===');
const data21 = JSON.parse(fs.readFileSync('data/2025-07-21.json', 'utf8'));
const result21 = transformReportData(data21);
console.log('Transform result:', result21.todaySectionFound ? 'SUCCESS' : 'FAILED');

console.log('\n=== Testing 2025-07-22 ===');
const data22 = JSON.parse(fs.readFileSync('data/2025-07-22.json', 'utf8'));
const result22 = transformReportData(data22);
console.log('Transform result:', result22.todaySectionFound ? 'SUCCESS' : 'FAILED');