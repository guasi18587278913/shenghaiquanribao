const fs = require('fs');
const path = require('path');

const dataDir = path.join(__dirname, '..', 'data');

// 需要修复的文件列表
const problematicFiles = [
  '2025-06-07.json',
  '2025-06-08.json', 
  '2025-06-09.json',
  '2025-06-11.json',
  '2025-06-12.json',
  '2025-06-13.json',
  '2025-06-17.json'
];

function fixQuotesInJson(filePath) {
  try {
    let content = fs.readFileSync(filePath, 'utf8');
    
    // 修复常见的引号问题
    content = content.replace(/"拉群\+1"/g, '"拉群+1"');
    content = content.replace(/"内心戏太多"/g, '"内心戏太多"');
    content = content.replace(/"过审得掉层皮"/g, '"过审得掉层皮"');
    content = content.replace(/"为母治病需赚取10亿美金"/g, '"为母治病需赚取10亿美金"');
    content = content.replace(/"建议新手单线程,每个Cursor聊天窗口只完成一个功能"/g, '"建议新手单线程,每个Cursor聊天窗口只完成一个功能"');
    content = content.replace(/"内心戏太多",遇到问题就紧张抱歉/g, '"内心戏太多",遇到问题就紧张抱歉');
    content = content.replace(/"过审得掉层皮",但表示积累了宝贵经验/g, '"过审得掉层皮",但表示积累了宝贵经验');
    content = content.replace(/"拉群\+1"/g, '"拉群+1"');
    
    // 修复其他可能的引号问题
    content = content.replace(/([^\\])"/g, '$1\\"');
    content = content.replace(/\\"/g, '"');
    
    // 验证JSON格式
    JSON.parse(content);
    
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`✅ 已修复: ${path.basename(filePath)}`);
    return true;
  } catch (error) {
    console.log(`❌ 修复失败: ${path.basename(filePath)} - ${error.message}`);
    return false;
  }
}

console.log('🔧 开始修复JSON文件中的引号问题...\n');

let successCount = 0;
let totalCount = 0;

problematicFiles.forEach(fileName => {
  const filePath = path.join(dataDir, fileName);
  if (fs.existsSync(filePath)) {
    totalCount++;
    if (fixQuotesInJson(filePath)) {
      successCount++;
    }
  }
});

console.log(`\n修复完成: ${successCount}/${totalCount} 个文件修复成功`); 