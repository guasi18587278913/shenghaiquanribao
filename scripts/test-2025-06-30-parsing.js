const fs = require('fs');
const path = require('path');

// 模拟页面中的extractResourcesData函数
function extractResourcesData(sectionData) {
  if (!sectionData) return [];
  
  const result = [];
  
  // 如果有parsed数据
  if (sectionData.parsed && Array.isArray(sectionData.parsed)) {
    sectionData.parsed.forEach(item => {
      // 处理每个资源项
      if (item.title) {
        result.push({
          title: item.title,
          content: item.content || '',
          url: item.url || null,
          source: item.source || null
        });
      }
    });
  }
  
  return result;
}

// 读取并测试6月30日的数据
const dataPath = path.join(__dirname, '..', 'data', '2025-06-30.json');
const data = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));

console.log('=== 测试2025-06-30数据解析 ===\n');

// 检查各个section
Object.keys(data.sections).forEach(sectionName => {
  const section = data.sections[sectionName];
  console.log(`\n【${sectionName}】`);
  
  if (section.parsed && Array.isArray(section.parsed)) {
    console.log(`  - 有${section.parsed.length}个parsed项`);
    
    // 特别检查实用资源
    if (sectionName === '实用资源') {
      const resources = extractResourcesData(section);
      console.log(`  - 解析后有${resources.length}个资源项`);
      resources.forEach((r, i) => {
        console.log(`    ${i+1}. ${r.title}`);
        if (r.url) console.log(`       URL: ${r.url}`);
      });
    }
  } else {
    console.log('  - 没有parsed数据');
  }
  
  if (section.raw) {
    console.log(`  - raw数据长度: ${section.raw.length}字符`);
  }
});

// 检查其他重要字段
console.log('\n=== 其他数据检查 ===');
console.log('highlights数量:', data.highlights?.length || 0);
console.log('summary长度:', data.summary?.length || 0, '字符');

// 特别检查sections结构
console.log('\n=== Sections结构分析 ===');
const expectedSections = [
  '今日热点 TOP 3',
  '工具动态', 
  '实战经验',
  '行业情报',
  '实用资源',
  '价格情报站',
  '热门问答',
  '风险提醒'
];

expectedSections.forEach(name => {
  const exists = data.sections[name] ? '✅' : '❌';
  const hasParsed = data.sections[name]?.parsed ? '有parsed' : '无parsed';
  const hasRaw = data.sections[name]?.raw ? '有raw' : '无raw';
  console.log(`${exists} ${name}: ${hasParsed}, ${hasRaw}`);
});