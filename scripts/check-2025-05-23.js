const fs = require('fs');

console.log('检查2025-05-23.json章节内容...');

const data = JSON.parse(fs.readFileSync('data/2025-05-23.json', 'utf8'));

console.log('章节检查:');
Object.keys(data.sections).forEach((key, index) => {
  const section = data.sections[key];
  const hasContent = section.raw && section.raw.trim().length > 0;
  const hasParsed = section.parsed && section.parsed.length > 0;
  console.log(`${index + 1}. ${key}: 内容=${hasContent ? '有' : '无'}, 解析=${hasParsed ? '有' : '无'}`);
  if (!hasContent && !hasParsed) {
    console.log('   ⚠️  此章节为空');
  }
});

// 检查具体的空章节内容
const emptySection1 = data.sections['💡 实战干货'];
const emptySection2 = data.sections['📊 行业动态'];

console.log('\n💡 实战干货章节详情:');
console.log('raw:', JSON.stringify(emptySection1.raw));
console.log('parsed:', JSON.stringify(emptySection1.parsed));

console.log('\n📊 行业动态章节详情:');
console.log('raw:', JSON.stringify(emptySection2.raw));
console.log('parsed:', JSON.stringify(emptySection2.parsed));