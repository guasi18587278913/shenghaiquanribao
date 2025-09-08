const fs = require('fs');
const path = require('path');

// 加载并分析2025-07-02的数据
const dataFile = path.join(__dirname, '../data/2025-07-02.json');
const data = JSON.parse(fs.readFileSync(dataFile, 'utf8'));

console.log('🔍 分析2025-07-02页面内容中的星号问题\n');

// 检查各个section的内容
function analyzeSection(sectionName, sectionData) {
  console.log(`📋 ${sectionName}:`);
  
  if (!sectionData) {
    console.log('   - 无数据\n');
    return;
  }
  
  // 检查raw内容
  if (sectionData.raw) {
    const asteriskCount = (sectionData.raw.match(/\*/g) || []).length;
    const boldMatches = sectionData.raw.match(/\*\*.*?\*\*/g) || [];
    console.log(`   raw内容星号: ${asteriskCount} 个，粗体格式: ${boldMatches.length} 个`);
    
    if (asteriskCount > boldMatches.length * 4) {
      console.log(`   ⚠️  可能存在多余星号`);
    }
  }
  
  // 检查parsed内容
  if (sectionData.parsed && Array.isArray(sectionData.parsed)) {
    let totalAsterisks = 0;
    let totalBoldFormats = 0;
    
    sectionData.parsed.forEach((item, index) => {
      if (item.text) {
        const asterisks = (item.text.match(/\*/g) || []).length;
        const bolds = (item.text.match(/\*\*.*?\*\*/g) || []).length;
        totalAsterisks += asterisks;
        totalBoldFormats += bolds;
        
        if (asterisks > bolds * 4) {
          console.log(`   ⚠️  parsed[${index}]: "${item.text.substring(0, 50)}..." 可能有多余星号`);
        }
      }
    });
    
    console.log(`   parsed内容星号: ${totalAsterisks} 个，粗体格式: ${totalBoldFormats} 个`);
  }
  
  console.log('');
}

// 分析各个section
console.log('='.repeat(60));
Object.keys(data.sections).forEach(key => {
  analyzeSection(key, data.sections[key]);
});

// 检查转换后的数据结构
console.log('🔄 检查数据转换过程\n');

// 模拟页面上的数据转换逻辑
function simulateDataTransform() {
  const sections = data.sections;
  
  // 检查highlights转换
  console.log('📌 今日要点转换:');
  const todaySection = sections['今日要点'] || sections['📌 今日要点'];
  if (todaySection && todaySection.parsed) {
    todaySection.parsed.forEach((item, index) => {
      if (item.text && item.text.includes('**')) {
        const beforeProcess = item.text;
        // 这里模拟组件中可能的处理逻辑
        console.log(`   [${index}] 原文: ${beforeProcess}`);
        
        // 检查是否有不完整的markdown格式
        const incompleteMarkdown = beforeProcess.match(/\*[^*]*[^*]\*[^*]/g);
        if (incompleteMarkdown) {
          console.log(`   ⚠️  发现不完整的markdown格式: ${incompleteMarkdown}`);
        }
      }
    });
  }
  
  // 检查热门话题转换
  console.log('\n🔥 热门话题转换:');
  const hotTopicSection = sections['热门话题'] || sections['🔥 热门话题'];
  if (hotTopicSection && hotTopicSection.parsed) {
    hotTopicSection.parsed.forEach((item, index) => {
      if (item.text && item.text.includes('**')) {
        console.log(`   [${index}] 含星号: ${item.text.substring(0, 60)}...`);
        
        // 检查是否有孤立的星号
        const cleanedText = item.text.replace(/\*\*.*?\*\*/g, '');
        const remainingAsterisks = (cleanedText.match(/\*/g) || []).length;
        if (remainingAsterisks > 0) {
          console.log(`   ⚠️  发现 ${remainingAsterisks} 个孤立星号`);
        }
      }
    });
  }
  
  console.log('\n检查其他可能导致星号显示的原因:');
  console.log('1. 组件渲染时是否正确处理markdown格式');
  console.log('2. 是否有组件直接显示raw文本而不是processed文本');
  console.log('3. 是否有CSS或JavaScript干扰导致星号显示');
}

simulateDataTransform();

console.log('\n' + '='.repeat(60));
console.log('🎯 建议检查要点:');
console.log('1. 在浏览器开发者工具中检查具体显示星号的DOM元素');
console.log('2. 确认组件是否使用了正确的数据字段（parsed vs raw）');
console.log('3. 检查是否有CSS伪元素添加了星号内容');
console.log('4. 验证markdown处理逻辑是否正确转换 **text** 格式');
console.log('5. 查看页面源码确认星号是在服务端还是客户端生成的');