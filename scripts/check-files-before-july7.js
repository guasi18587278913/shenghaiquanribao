const fs = require('fs');

console.log('检查7月7日之前需要整理的日报文件...');

// 获取所有2025-07-07之前的日期文件
const dataDir = 'data';
const files = fs.readdirSync(dataDir)
  .filter(file => file.endsWith('.json') && !file.includes('backup'))
  .filter(file => {
    const match = file.match(/(\d{4}-\d{2}-\d{2})\.json/);
    if (match) {
      const date = match[1];
      return date < '2025-07-07';
    }
    return false;
  })
  .sort();

console.log('需要整理的7月7日之前的日报文件:');
const needReformat = [];

files.forEach(file => {
  try {
    const data = JSON.parse(fs.readFileSync(`data/${file}`, 'utf8'));
    const sections = data.sections || {};
    const sectionCount = Object.keys(sections).length;
    
    console.log(`${file}: ${sectionCount} 个章节`);
    
    // 检查是否有标准的7个章节
    const standardSections = [
      '📌 今日要点',
      '🔥 热门话题', 
      '🛠 工具情报',
      '💡 实战干货',
      '📊 行业动态',
      '💬 问答精选',
      '⚠️ 风险提示'
    ];
    
    const hasStandardFormat = standardSections.every(section => sections.hasOwnProperty(section));
    
    if (!hasStandardFormat || sectionCount !== 7) {
      console.log('  ⚠️  需要重新整理');
      needReformat.push({
        file: file,
        currentSections: Object.keys(sections),
        sectionCount: sectionCount
      });
    } else {
      console.log('  ✅  格式正确');
    }
  } catch (e) {
    console.log(`${file}: JSON解析错误 - ${e.message}`);
    needReformat.push({
      file: file,
      error: e.message
    });
  }
});

console.log(`\n总计需要检查的文件数: ${files.length}`);
console.log(`需要重新整理的文件数: ${needReformat.length}`);

if (needReformat.length > 0) {
  console.log('\n需要重新整理的文件详情:');
  needReformat.forEach(item => {
    console.log(`- ${item.file}`);
    if (item.error) {
      console.log(`  错误: ${item.error}`);
    } else {
      console.log(`  当前章节数: ${item.sectionCount}`);
      console.log(`  当前章节: ${item.currentSections.join(', ')}`);
    }
  });
}