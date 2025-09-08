// 测试markdown渲染修复效果的脚本
const fs = require('fs');
const path = require('path');

// 读取数据文件
const dataFile = path.join(__dirname, '../data/2025-07-02.json');
const data = JSON.parse(fs.readFileSync(dataFile, 'utf8'));

console.log('🧪 测试Markdown渲染修复效果\n');
console.log('='.repeat(60));

// 测试函数：模拟renderMarkdownText的行为
function testRenderMarkdown(text) {
  if (!text || typeof text !== 'string') {
    return text;
  }
  
  // 检查是否包含markdown格式
  const hasMarkdown = /\*\*.*?\*\*/.test(text);
  if (!hasMarkdown) {
    return { original: text, processed: text, hasChange: false };
  }
  
  // 模拟处理过程（实际在React中会返回JSX）
  const processed = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
  
  return {
    original: text,
    processed: processed,
    hasChange: true,
    markdownCount: (text.match(/\*\*.*?\*\*/g) || []).length
  };
}

// 测试各个section中的markdown文本
function testSection(sectionName, sectionData) {
  console.log(`\n📋 ${sectionName}:`);
  
  if (!sectionData || !sectionData.parsed) {
    console.log('   - 无解析数据');
    return;
  }
  
  let totalProcessed = 0;
  let totalMarkdown = 0;
  
  sectionData.parsed.forEach((item, index) => {
    if (item.text) {
      const result = testRenderMarkdown(item.text);
      if (result.hasChange) {
        totalProcessed++;
        totalMarkdown += result.markdownCount;
        console.log(`   [${index}] 处理markdown: ${result.markdownCount}个格式`);
        console.log(`        原文: ${result.original.substring(0, 80)}...`);
        console.log(`        处理后: ${result.processed.substring(0, 80)}...`);
      }
    }
  });
  
  if (totalProcessed === 0) {
    console.log('   ✅ 该section没有需要处理的markdown格式');
  } else {
    console.log(`   📊 共处理 ${totalProcessed} 条包含markdown的文本，${totalMarkdown} 个格式标记`);
  }
}

// 测试所有sections
Object.keys(data.sections).forEach(key => {
  testSection(key, data.sections[key]);
});

console.log('\n' + '='.repeat(60));
console.log('🎯 修复效果预期:');
console.log('1. ✅ **文本** 格式的星号将被正确处理为粗体样式');
console.log('2. ✅ 页面上不会显示多余的星号字符');
console.log('3. ✅ 文本的粗体格式将正常显示');
console.log('4. ✅ 非markdown的星号（如果有）将保持原样');

console.log('\n🔍 下一步验证:');
console.log('1. 在浏览器中访问 http://localhost:3001/2025-07-02');
console.log('2. 检查各个板块是否还有多余的星号显示');
console.log('3. 确认粗体文本格式正常显示');
console.log('4. 使用浏览器开发者工具检查DOM结构');

// 生成简单的HTML测试页面
const testHtml = `
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Markdown处理测试</title>
    <style>
        body { font-family: -apple-system, BlinkMacSystemFont, sans-serif; padding: 20px; }
        .test-item { margin: 20px 0; padding: 15px; border: 1px solid #ddd; border-radius: 8px; }
        .original { background: #fff5f5; }
        .processed { background: #f0fff0; }
        strong { font-weight: 600; color: #333; }
    </style>
</head>
<body>
    <h1>2025-07-02 Markdown处理测试结果</h1>
    ${Object.keys(data.sections).map(key => {
      const section = data.sections[key];
      if (!section.parsed) return '';
      
      const markdownItems = section.parsed.filter(item => 
        item.text && /\*\*.*?\*\*/.test(item.text)
      ).slice(0, 3); // 只取前3个示例
      
      if (markdownItems.length === 0) return '';
      
      return `
        <h3>${key}</h3>
        ${markdownItems.map(item => {
          const result = testRenderMarkdown(item.text);
          return `
            <div class="test-item">
              <div class="original"><strong>原文:</strong> ${result.original}</div>
              <div class="processed"><strong>处理后:</strong> ${result.processed}</div>
            </div>
          `;
        }).join('')}
      `;
    }).join('')}
</body>
</html>
`;

fs.writeFileSync(path.join(__dirname, '../test-markdown-result.html'), testHtml);
console.log('\n📄 已生成测试结果页面: test-markdown-result.html');