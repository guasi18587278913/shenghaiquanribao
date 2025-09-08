const fs = require('fs');
const path = require('path');

// 读取数据文件
const dataPath = path.join(__dirname, '../data/2025-07-31.json');
const rawData = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

console.log('=== 2025-07-31 热点数据调试 ===\n');

// 检查原始数据结构
console.log('1. 原始数据结构:');
console.log('- sections.今日热点 TOP 3 存在:', !!rawData.sections['今日热点 TOP 3']);
console.log('- raw 数据存在:', !!rawData.sections['今日热点 TOP 3']?.raw);
console.log('- parsed 数据存在:', !!rawData.sections['今日热点 TOP 3']?.parsed);

if (rawData.sections['今日热点 TOP 3']?.parsed) {
  console.log('- parsed 数组长度:', rawData.sections['今日热点 TOP 3'].parsed.length);
  console.log('\n2. Parsed 数据内容:');
  rawData.sections['今日热点 TOP 3'].parsed.forEach((item, index) => {
    console.log(`\n热点 ${index + 1}:`);
    console.log('- title:', item.title);
    console.log('- content 长度:', item.content?.length || 0);
    console.log('- content 前100字符:', item.content?.substring(0, 100) + '...');
    console.log('- source:', item.source);
  });
}

// 模拟 extractHotTopicsData 函数逻辑
function extractHotTopicsData(sectionData) {
  if (!sectionData) return [];
  
  const result = [];
  
  // 如果有parsed数据且格式正确，优先使用
  if (sectionData.parsed && Array.isArray(sectionData.parsed)) {
    // 检查是否有合理的热点数量（应该是3个左右，不是24个）
    if (sectionData.parsed.length <= 5) {
      const parsedTopics = sectionData.parsed.map(item => ({
        title: item.question || item.title || item.text || '热点标题',
        content: item.answer || item.text || item.description || item.title || '热点内容',
        source: item.source || null
      })).filter(topic => topic.title && topic.content);
      
      // 如果解析出的热点数量合理，直接返回
      if (parsedTopics.length > 0) {
        return parsedTopics;
      }
    }
  }
  
  // 使用raw数据
  if (sectionData.raw) {
    console.log('\n注意: 使用raw数据进行解析');
  }
  
  return result;
}

// 执行提取函数
console.log('\n3. 执行 extractHotTopicsData 函数:');
const hotTopics = extractHotTopicsData(rawData.sections['今日热点 TOP 3']);
console.log('- 提取到的热点数量:', hotTopics.length);
hotTopics.forEach((topic, index) => {
  console.log(`\n热点 ${index + 1}:`);
  console.log('- title:', topic.title);
  console.log('- content:', topic.content ? '有内容' : '无内容');
  console.log('- source:', topic.source);
});

// 检查 HotTopics 组件的 parseContent 函数
console.log('\n4. HotTopics 组件 parseContent 测试:');
const testContent = hotTopics[0]?.content;
if (testContent) {
  const parseContent = (content) => {
    if (!content) return { core: '', keyData: '', quotes: [] };
    
    // 首先尝试按空格分割处理没有换行符的情况
    let processedContent = content;
    if (!content.includes('\n')) {
      processedContent = content
        .replace(/\s+核心内容：/g, '\n核心内容：')
        .replace(/\s+关键数据：/g, '\n关键数据：')
        .replace(/\s+重要观点：/g, '\n重要观点：');
    }
    
    const lines = processedContent.split('\n');
    let core = '';
    let keyData = '';
    let quotes = [];
    let currentSection = '';
    
    for (let line of lines) {
      line = line.trim();
      if (line.startsWith('核心内容：')) {
        currentSection = 'core';
        core = line.replace('核心内容：', '').trim();
      } else if (line.startsWith('关键数据：')) {
        currentSection = 'keyData';
        keyData = line.replace('关键数据：', '').trim();
      } else if (line.startsWith('重要观点：')) {
        currentSection = 'quotes';
        const viewpoint = line.replace('重要观点：', '').trim();
        if (viewpoint) quotes.push(viewpoint);
      } else if ((line.startsWith('"') && line.endsWith('"')) || (line.startsWith('"') && line.endsWith('"'))) {
        if (currentSection === 'quotes') {
          const quote = line.replace(/^[""]/,'').replace(/["""]$/,'').trim();
          if (quote) quotes.push(quote);
        }
      } else if (line && currentSection) {
        // 继续添加到当前部分
        if (currentSection === 'core') {
          core += (core ? ' ' : '') + line;
        } else if (currentSection === 'keyData') {
          keyData += (keyData ? ' ' : '') + line;
        } else if (currentSection === 'quotes' && line.trim()) {
          quotes.push(line.trim());
        }
      }
    }
    
    return { core, keyData, quotes };
  };
  
  const parsed = parseContent(testContent);
  console.log('\n第一个热点的解析结果:');
  console.log('- core:', parsed.core ? '有内容' : '无内容');
  console.log('- keyData:', parsed.keyData ? '有内容' : '无内容'); 
  console.log('- quotes数量:', parsed.quotes.length);
  
  if (!parsed.core && !parsed.keyData && parsed.quotes.length === 0) {
    console.log('\n警告: parseContent 没有解析出任何结构化内容！');
    console.log('原始内容前200字符:', testContent.substring(0, 200));
  }
}