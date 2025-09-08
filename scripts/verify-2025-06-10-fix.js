const fs = require('fs');

console.log('验证2025-06-10.json修复后的完整性...');

// 读取修复后的数据
const rawData = JSON.parse(fs.readFileSync('data/2025-06-10.json', 'utf8'));

console.log('\n========== 修复后的板块状态 ==========');

// 板块名称映射
const sectionNames = {
  '📌 今日要点': 'highlights',
  '🔥 热门话题': 'hotTopics', 
  '🛠 工具情报': 'toolNews',
  '💡 实战干货': 'practice',
  '📊 行业动态': 'industry',
  '💬 问答精选': 'qa',
  '⚠️ 风险提示': 'riskWarning'
};

let totalSections = 0;
let completeSections = 0;

Object.keys(sectionNames).forEach(sectionKey => {
  const section = rawData.sections[sectionKey];
  const hasRaw = section.raw && section.raw.trim().length > 0;
  const hasParsed = section.parsed && section.parsed.length > 0;
  
  totalSections++;
  
  console.log(`${sectionKey}:`);
  console.log(`  Raw数据: ${hasRaw ? '✓ 存在' : '✗ 空白'}`);
  console.log(`  Parsed数据: ${hasParsed ? `✓ ${section.parsed.length}项` : '✗ 空白'}`);
  
  if (hasRaw && hasParsed) {
    console.log(`  状态: ✅ 完整`);
    completeSections++;
  } else if (!hasRaw && !hasParsed) {
    console.log(`  状态: ❌ 完全空白`);
  } else {
    console.log(`  状态: ⚠️  部分缺失`);
  }
  console.log('');
});

console.log('========== 修复效果统计 ==========');
console.log(`总板块数: ${totalSections}`);
console.log(`完整板块: ${completeSections}`);
console.log(`空白板块: ${totalSections - completeSections}`);
console.log(`完整性: ${Math.round((completeSections / totalSections) * 100)}%`);

if (completeSections === totalSections) {
  console.log('\n🎉 修复成功！所有7个板块都有完整内容！');
} else {
  console.log(`\n⚠️  还有 ${totalSections - completeSections} 个板块需要修复`);
}

// 详细验证关键板块的内容数量
console.log('\n========== 内容数量验证 ==========');

// 验证热门话题
const hotTopicsCount = rawData.sections['🔥 热门话题'].parsed.filter(item => 
  item.prefix && /^\d+\./.test(item.prefix)
).length;
console.log(`热门话题数量: ${hotTopicsCount}个主题`);

// 验证行业动态  
const industryCount = rawData.sections['📊 行业动态'].parsed.length;
console.log(`行业动态数量: ${industryCount}个动态`);

// 验证问答精选
const qaCount = rawData.sections['💬 问答精选'].parsed.filter(item =>
  item.text && item.text.startsWith('Q：')
).length;
console.log(`问答精选数量: ${qaCount}个问答`);

console.log('\n✅ 修复验证完成！可以访问网站查看效果。');