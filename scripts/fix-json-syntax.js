const fs = require('fs');
const path = require('path');

const dataDir = path.join(__dirname, '../data');

function fixJsonFile(filePath) {
  try {
    let content = fs.readFileSync(filePath, 'utf8');
    
    // 尝试解析原始内容
    try {
      JSON.parse(content);
      console.log(`✅ ${path.basename(filePath)} 格式正确`);
      return true;
    } catch (parseError) {
      console.log(`🔧 修复 ${path.basename(filePath)}: ${parseError.message}`);
    }
    
    // 常见的JSON格式修复
    // 1. 修复缺少转义的双引号
    content = content.replace(/([^\\])"([^",\}\]]+)"([^:,\}\]])/g, '$1\\"$2\\"$3');
    
    // 2. 修复数组元素末尾缺少逗号的问题
    content = content.replace(/"\s*\n\s*"/g, '",\n    "');
    
    // 3. 修复对象属性末尾缺少逗号的问题
    content = content.replace(/}\s*\n\s*"/g, '},\n    "');
    
    // 4. 修复字符串中未转义的引号
    content = content.replace(/: "([^"]*)"([^",\}\]]*)"([^",\}\]]*)"([^",\}\]]*)",/g, ': "$1\\"$2\\"$3\\"$4",');
    
    // 验证修复后的内容
    try {
      JSON.parse(content);
      fs.writeFileSync(filePath, content, 'utf8');
      console.log(`✅ ${path.basename(filePath)} 修复成功`);
      return true;
    } catch (error) {
      console.log(`❌ ${path.basename(filePath)} 修复失败: ${error.message}`);
      return false;
    }
    
  } catch (error) {
    console.log(`❌ 读取文件失败 ${path.basename(filePath)}: ${error.message}`);
    return false;
  }
}

// 获取所有JSON文件
const files = fs.readdirSync(dataDir)
  .filter(file => file.endsWith('.json') && file !== 'index.json')
  .map(file => path.join(dataDir, file));

console.log('开始修复JSON文件格式...\n');

let successCount = 0;
let totalCount = files.length;

files.forEach(file => {
  if (fixJsonFile(file)) {
    successCount++;
  }
});

console.log(`\n修复完成: ${successCount}/${totalCount} 个文件修复成功`);