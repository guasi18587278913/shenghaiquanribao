const fs = require('fs');
const path = require('path');

function fixMarkdownStars() {
  const filePath = path.join(__dirname, '../data/2025-07-02.json');
  
  try {
    const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    let hasChanges = false;
    
    // 函数：清理文本中的星号，但保持加粗格式
    function cleanStarsInText(text) {
      if (!text || typeof text !== 'string') return text;
      
      // 将 **text** 格式的文本保持原样
      // 但如果有单独的 * 或多余的 * 则移除
      let cleaned = text
        // 保护 **text** 格式
        .replace(/\*\*(.*?)\*\*/g, '§BOLD_START§$1§BOLD_END§')
        // 移除其他单独的星号
        .replace(/\*/g, '')
        // 恢复 **text** 格式
        .replace(/§BOLD_START§/g, '**')
        .replace(/§BOLD_END§/g, '**');
      
      return cleaned;
    }
    
    // 递归处理对象中的所有字符串值
    function processObject(obj) {
      if (typeof obj === 'string') {
        const cleaned = cleanStarsInText(obj);
        if (cleaned !== obj) {
          hasChanges = true;
          return cleaned;
        }
        return obj;
      } else if (Array.isArray(obj)) {
        return obj.map(item => processObject(item));
      } else if (obj && typeof obj === 'object') {
        const newObj = {};
        for (const [key, value] of Object.entries(obj)) {
          newObj[key] = processObject(value);
        }
        return newObj;
      }
      return obj;
    }
    
    // 处理数据
    const cleanedData = processObject(data);
    
    if (hasChanges) {
      // 保存清理后的文件
      fs.writeFileSync(filePath, JSON.stringify(cleanedData, null, 2), 'utf8');
      console.log('✅ 成功清理 2025-07-02.json 中的多余星号，保持了markdown加粗格式');
    } else {
      console.log('✅ 2025-07-02.json 文件中没有发现需要清理的多余星号');
    }
    
  } catch (error) {
    console.error('❌ 处理 2025-07-02.json 时出错:', error);
  }
}

// 执行清理
fixMarkdownStars();