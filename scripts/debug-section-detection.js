const fs = require('fs');
const path = require('path');

// 读取一个测试文件
const testFile = path.join(process.cwd(), '历史日报整理/原始文档/2025-06-07.md');
const content = fs.readFileSync(testFile, 'utf8');

console.log('🔍 调试章节检测...');

// 安全的字符串清理函数
const cleanString = (str) => {
  if (!str) return '';
  return str
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F-\u009F]/g, '') // 移除控制字符但保留换行符
    .replace(/\r\n/g, '\n') // 标准化换行符
    .replace(/\r/g, '\n')
    .replace(/"/g, '"') // 替换智能引号
    .replace(/"/g, '"')
    .replace(/'/g, "'")
    .replace(/'/g, "'")
    .replace(/—/g, '-') // 替换长破折号
    .replace(/–/g, '-') // 替换短破折号
    .replace(/…/g, '...') // 替换省略号
    .trim();
};

console.log('原始内容前200字符:');
console.log(JSON.stringify(content.substring(0, 200)));

const cleanContent = cleanString(content);
console.log('\n清理后内容前200字符:');
console.log(JSON.stringify(cleanContent.substring(0, 200)));

console.log('\n检测换行符:');
console.log('原始内容包含 \\n:', content.includes('\n'));
console.log('原始内容包含 \\r\\n:', content.includes('\r\n'));
console.log('原始内容包含 \\r:', content.includes('\r'));

const lines = cleanContent.split('\n').filter(line => line.trim());

console.log(`📄 文件总行数: ${lines.length}`);
console.log('前20行内容:');

for (let i = 0; i < Math.min(20, lines.length); i++) {
  const line = lines[i];
  const trimmed = cleanString(line);
  
  if (!trimmed || trimmed.startsWith('---')) continue;
  
  // 检测各种章节标题格式
  const isSection = 
    trimmed.match(/^[一二三四五六七八九十]+、/) || // 中文序号（核心格式）
    trimmed.match(/^[一二三四五六七八九十]+[．]/) || // 中文序号（其他格式）
    trimmed.match(/^#+ /) || // markdown标题
    trimmed.match(/^[🔥📌💡🛠📊💬⚠️]/) || // emoji标题
    trimmed.match(/^\*\*.*\*\*$/) || // 粗体标题
    trimmed.match(/^\d+[\.、] /) || // 数字序号
    (trimmed.includes('讨论') && trimmed.length < 50) ||
    (trimmed.includes('工具') && trimmed.length < 50) ||
    (trimmed.includes('项目') && trimmed.length < 50) ||
    (trimmed.includes('技术') && trimmed.length < 50) ||
    (trimmed.includes('学习') && trimmed.length < 50) ||
    (trimmed.includes('资源') && trimmed.length < 50) ||
    (trimmed.includes('分享') && trimmed.length < 50) ||
    (trimmed.includes('商业化') && trimmed.length < 50);
  
  console.log(`${(i+1).toString().padStart(2)}: ${isSection ? '🎯' : '  '} "${trimmed.substring(0, 80)}${trimmed.length > 80 ? '...' : ''}"`);
  
  if (isSection) {
    let sectionTitle = trimmed
      .replace(/^[一二三四五六七八九十]+、\s*/, '')
      .replace(/^[一二三四五六七八九十]+[．]\s*/, '')
      .replace(/^#+\s*/, '')
      .replace(/^\*\*|\*\*$/g, '')
      .replace(/^\d+[\.、]\s*/, '')
      .trim();
    console.log(`    📋 章节标题: "${sectionTitle}"`);
  }
}

console.log('\n🔍 专门查找中文序号:');
lines.forEach((line, index) => {
  const trimmed = cleanString(line);
  if (trimmed.match(/^[一二三四五六七八九十]+/)) {
    console.log(`第${index+1}行: "${trimmed}"`);
  }
});