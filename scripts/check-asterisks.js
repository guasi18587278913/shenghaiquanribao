const fs = require('fs');
const path = require('path');

// 分析文本中的星号使用情况
function analyzeAsterisks(text) {
  if (!text || typeof text !== 'string') {
    return {
      total: 0,
      pairs: 0,
      orphaned: 0,
      isValid: true
    };
  }
  
  const totalAsterisks = (text.match(/\*/g) || []).length;
  const boldMatches = text.match(/\*\*.*?\*\*/g) || [];
  const pairs = boldMatches.length;
  const pairAsterisks = pairs * 4; // 每个粗体格式用4个星号
  const orphaned = totalAsterisks - pairAsterisks;
  
  return {
    total: totalAsterisks,
    pairs: pairs,
    orphaned: orphaned,
    isValid: orphaned === 0,
    boldMatches: boldMatches
  };
}

// 递归检查对象中的所有文本字段
function checkObjectForAsterisks(obj, path = '') {
  const issues = [];
  
  if (typeof obj === 'string') {
    const analysis = analyzeAsterisks(obj);
    if (!analysis.isValid) {
      issues.push({
        path: path,
        text: obj,
        analysis: analysis,
        issue: `发现 ${analysis.orphaned} 个孤立的星号`
      });
    }
  } else if (Array.isArray(obj)) {
    obj.forEach((item, index) => {
      issues.push(...checkObjectForAsterisks(item, `${path}[${index}]`));
    });
  } else if (obj && typeof obj === 'object') {
    Object.keys(obj).forEach(key => {
      issues.push(...checkObjectForAsterisks(obj[key], path ? `${path}.${key}` : key));
    });
  }
  
  return issues;
}

// 主函数
function checkFileAsterisks(filePath) {
  try {
    console.log(`检查文件: ${filePath}`);
    
    const fileContent = fs.readFileSync(filePath, 'utf8');
    const data = JSON.parse(fileContent);
    
    const issues = checkObjectForAsterisks(data);
    
    if (issues.length === 0) {
      console.log('✅ 没有发现星号显示问题');
    } else {
      console.log(`❌ 发现 ${issues.length} 个星号问题:`);
      issues.forEach((issue, index) => {
        console.log(`\n${index + 1}. 位置: ${issue.path}`);
        console.log(`   问题: ${issue.issue}`);
        console.log(`   内容: ${issue.text.substring(0, 100)}${issue.text.length > 100 ? '...' : ''}`);
        console.log(`   星号分析:`, issue.analysis);
      });
    }
    
    return issues;
  } catch (error) {
    console.error('检查文件时出错:', error.message);
    return [];
  }
}

// 检查2025-07-02.json文件
const targetFile = path.join(__dirname, '../data/2025-07-02.json');
const issues = checkFileAsterisks(targetFile);

// 如果发现问题，提供修复建议
if (issues.length > 0) {
  console.log('\n🔧 修复建议:');
  console.log('1. 检查数据中是否有不完整的markdown格式（如单独的*或奇数个*）');
  console.log('2. 确保所有粗体文本都使用正确的 **text** 格式');
  console.log('3. 在组件中使用markdown处理函数来正确显示格式化文本');
  console.log('4. 考虑在数据处理阶段清理不规范的星号');
}

console.log('\n扫描完成。');