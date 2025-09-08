const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../data/2025-07-17.json');

try {
  let content = fs.readFileSync(filePath, 'utf8');
  
  // 替换所有中文引号
  content = content.replace(/"/g, '"');  // 左双引号
  content = content.replace(/"/g, '"');  // 右双引号
  content = content.replace(/'/g, "'");  // 左单引号
  content = content.replace(/'/g, "'");  // 右单引号
  
  // 写回文件
  fs.writeFileSync(filePath, content, 'utf8');
  
  // 验证修复后的JSON
  JSON.parse(content);
  console.log('✅ 已修复所有中文引号');
} catch (e) {
  console.error('❌ 修复失败:', e.message);
} 