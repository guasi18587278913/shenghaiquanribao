const fs = require('fs');
const path = require('path');

// 读取文件
const filePath = path.join(process.cwd(), 'data', '2025-07-25.json');
const content = fs.readFileSync(filePath, 'utf8');
const data = JSON.parse(content);

// 修复热门问答的换行符问题
if (data.sections && data.sections['热门问答']) {
  // 修复raw字段中的换行符
  if (data.sections['热门问答'].raw) {
    data.sections['热门问答'].raw = data.sections['热门问答'].raw
      .replace(/\\\\n/g, '\n')  // 替换双反斜杠n为实际换行符
      .replace(/\\n/g, '\n');   // 确保所有的\n都是实际换行符
  }
  
  // 修复parsed数组中每个答案的换行符
  if (data.sections['热门问答'].parsed) {
    data.sections['热门问答'].parsed.forEach(item => {
      if (item.answer) {
        item.answer = item.answer
          .replace(/\\\\n/g, '\n')  // 替换双反斜杠n为实际换行符
          .replace(/\\n/g, '\n');   // 确保所有的\n都是实际换行符
      }
    });
  }
}

// 写回文件
fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');

console.log('✅ 7月25日热门问答换行符已修复！');
console.log('预览第一个问答的答案格式:');
if (data.sections['热门问答'].parsed[0]) {
  console.log(data.sections['热门问答'].parsed[0].answer.substring(0, 200) + '...');
}