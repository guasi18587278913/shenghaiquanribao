const fs = require('fs');

console.log('清理2025-05-27.json中的Markdown星号标记...');

// 读取数据
const filePath = 'data/2025-05-27.json';
const rawData = JSON.parse(fs.readFileSync(filePath, 'utf8'));

// 创建备份
fs.writeFileSync(filePath + '.backup', JSON.stringify(rawData, null, 2));
console.log('✓ 已创建备份文件');

// 清理星号的函数
function cleanAsterisks(text) {
  if (!text) return text;
  
  // 移除粗体标记 **text** -> text
  // 但保留文本内容和结构
  return text
    .replace(/\*\*(.*?)\*\*/g, '$1')  // 移除配对的 **text**
    .replace(/\*\*/g, '')             // 移除剩余的 **
    .trim();
}

// 清理sections中的所有内容
Object.keys(rawData.sections).forEach(sectionKey => {
  const section = rawData.sections[sectionKey];
  
  // 清理raw字段
  if (section.raw) {
    section.raw = cleanAsterisks(section.raw);
  }
  
  // 清理parsed字段中的所有text
  if (section.parsed && Array.isArray(section.parsed)) {
    section.parsed.forEach(item => {
      if (item.text) {
        item.text = cleanAsterisks(item.text);
      }
    });
  }
});

// 清理highlights数组
if (rawData.highlights && Array.isArray(rawData.highlights)) {
  rawData.highlights = rawData.highlights.map(highlight => cleanAsterisks(highlight));
}

// 清理title和summary
if (rawData.title) {
  rawData.title = cleanAsterisks(rawData.title);
}
if (rawData.summary) {
  rawData.summary = cleanAsterisks(rawData.summary);
}

// 保存清理后的文件
fs.writeFileSync(filePath, JSON.stringify(rawData, null, 2));

console.log('\n========== 清理完成 ==========');
console.log('✅ 已移除所有Markdown星号标记');
console.log('✅ 保持了原有的文本内容和结构');
console.log('✅ 网站显示将更加简洁美观');

// 显示一些清理前后的对比
console.log('\n========== 清理效果示例 ==========');
console.log('清理前: **Gemini Flash成为新宠**：因速度快成本低被广泛推荐');
console.log('清理后: Gemini Flash成为新宠：因速度快成本低被广泛推荐');
console.log('\n文件已保存，请刷新网页查看效果！');