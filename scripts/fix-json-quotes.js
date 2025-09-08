const fs = require('fs');
const path = require('path');

function fixJsonQuotes(filePath) {
  try {
    console.log(`正在修复文件: ${filePath}`);
    
    // 读取原始文件内容
    let content = fs.readFileSync(filePath, 'utf8');
    
    // 尝试解析JSON以验证当前状态
    try {
      JSON.parse(content);
      console.log('✅ JSON格式已正确，无需修复');
      return;
    } catch (error) {
      console.log('❌ 发现JSON语法错误，开始修复...');
    }
    
    // 修复常见的引号问题
    // 1. 修复在JSON字符串值内的未转义引号
    const lines = content.split('\n');
    const fixedLines = lines.map((line, index) => {
      // 检查是否是JSON字符串值行（包含 "text": "..." 或 "raw": "..." 格式）
      const textMatch = line.match(/^(\s*"(?:text|raw|summary)":\s*")(.*?)(",?\s*)$/);
      if (textMatch) {
        const prefix = textMatch[1];
        const value = textMatch[2];
        const suffix = textMatch[3];
        
        // 转义字符串值内的双引号和反斜杠
        const escapedValue = value
          .replace(/\\/g, '\\\\')  // 先转义反斜杠
          .replace(/"/g, '\\"');   // 再转义双引号
        
        return prefix + escapedValue + suffix;
      }
      return line;
    });
    
    const fixedContent = fixedLines.join('\n');
    
    // 验证修复后的JSON
    try {
      JSON.parse(fixedContent);
      console.log('✅ JSON修复成功');
      
      // 写入修复后的内容
      fs.writeFileSync(filePath, fixedContent);
      console.log('✅ 文件已保存');
      
    } catch (error) {
      console.log('❌ 修复后仍有JSON错误:', error.message);
      console.log('尝试使用更激进的修复策略...');
      
      // 如果简单修复失败，尝试更彻底的修复
      const aggressiveFixed = content
        .replace(/"([^"]*)"([^"]*)"([^"]*)":/g, (match, p1, p2, p3, offset, string) => {
          // 检查是否在JSON值内而不是键名
          const beforeMatch = string.substring(0, offset);
          const lastColon = beforeMatch.lastIndexOf(':');
          const lastComma = beforeMatch.lastIndexOf(',');
          const lastBrace = beforeMatch.lastIndexOf('{');
          
          if (lastColon > Math.max(lastComma, lastBrace)) {
            // 这是在JSON值内，需要转义
            return `"${p1}\\"${p2}\\"${p3}":`;
          }
          return match;
        })
        .replace(/"([^"]*)"([^"]*)"([^"]*)",/g, (match, p1, p2, p3, offset, string) => {
          // 处理值中的引号
          return `"${p1}\\"${p2}\\"${p3}",`;
        });
      
      try {
        JSON.parse(aggressiveFixed);
        fs.writeFileSync(filePath, aggressiveFixed);
        console.log('✅ 使用激进策略修复成功');
      } catch (error) {
        console.log('❌ 所有修复尝试都失败了:', error.message);
      }
    }
    
  } catch (error) {
    console.error('❌ 处理文件时出错:', error.message);
  }
}

// 修复指定文件
const filePath = path.join(__dirname, '../data/2025-07-25.json');
fixJsonQuotes(filePath);