const fs = require('fs');

console.log('分析2025-06-10.json缺失板块...');

// 读取数据
const rawData = JSON.parse(fs.readFileSync('data/2025-06-10.json', 'utf8'));

console.log('\n========== 板块数据状态分析 ==========');

Object.keys(rawData.sections).forEach(sectionKey => {
  const section = rawData.sections[sectionKey];
  const hasRaw = section.raw && section.raw.trim().length > 0;
  const hasParsed = section.parsed && section.parsed.length > 0;
  
  console.log(`${sectionKey}:`);
  console.log(`  Raw数据: ${hasRaw ? '✓ 存在' : '✗ 空白'}`);
  console.log(`  Parsed数据: ${hasParsed ? `✓ ${section.parsed.length}项` : '✗ 空白'}`);
  
  if (!hasRaw && !hasParsed) {
    console.log(`  状态: ❌ 完全空白`);
  } else if (hasRaw && hasParsed) {
    console.log(`  状态: ✅ 完整`);
  } else {
    console.log(`  状态: ⚠️  部分缺失`);
  }
  console.log('');
});

console.log('========== 可能的数据来源分析 ==========');

// 分析今日要点中是否包含可以提取到热门话题的内容
const todayPoints = rawData.sections['📌 今日要点'];
if (todayPoints && todayPoints.parsed) {
  console.log('今日要点中的主题:');
  todayPoints.parsed.forEach((item, index) => {
    if (item.text && item.text.includes('**') && item.text.includes('**：')) {
      const match = item.text.match(/\*\*(.*?)\*\*：(.*)/);
      if (match) {
        console.log(`  ${index + 1}. ${match[1]} - 可作为热门话题`);
      }
    }
  });
}

// 分析工具情报中是否包含行业动态信息
const toolNews = rawData.sections['🛠 工具情报'];
if (toolNews && toolNews.parsed) {
  console.log('\n工具情报中的内容:');
  let potentialIndustryNews = [];
  
  toolNews.parsed.forEach(item => {
    if (item.text && (
      item.text.includes('优惠') || 
      item.text.includes('更新') || 
      item.text.includes('发布') ||
      item.text.includes('公司') ||
      item.text.includes('产品')
    )) {
      potentialIndustryNews.push(item.text);
    }
  });
  
  if (potentialIndustryNews.length > 0) {
    console.log('  可能的行业动态内容:');
    potentialIndustryNews.forEach((item, index) => {
      console.log(`    - ${item.substring(0, 100)}...`);
    });
  }
}

console.log('\n========== 建议修复方案 ==========');
console.log('1. 热门话题: 可从今日要点中提取4个主要话题');
console.log('2. 行业动态: 可从工具情报中提取Tripo3D优惠等信息');
console.log('3. 问答精选: 可基于实战干货中的问题和解决方案生成');