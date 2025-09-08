const fs = require('fs');
const path = require('path');

/**
 * 自动为工具动态的tips添加category分类
 * category可以是：
 * - usage: 工具使用现状与问题
 * - solution: 实用技巧与问题解决
 */

/**
 * 识别tip的分类
 * @param {Object} tip - tip对象
 * @returns {string} 'usage' 或 'solution'
 */
function identifyCategory(tip) {
  const title = tip.title || '';
  const content = tip.content || '';
  
  // 关键词匹配规则
  const usageKeywords = [
    '成本', '稳定性', '现状', '问题', '消耗', '额度', 
    '限制', '反馈', '使用深入', 'Token', '套餐', '价格'
  ];
  
  const solutionKeywords = [
    '报错', '解决', '问题：', '临时解决', '规范解决', 
    '最终方案', '解决过程', '解决方案', '不稳定', '审核'
  ];
  
  // 计算匹配得分
  let usageScore = 0;
  let solutionScore = 0;
  
  // 检查标题和内容
  const combinedText = (title + ' ' + content).toLowerCase();
  
  usageKeywords.forEach(keyword => {
    if (combinedText.includes(keyword.toLowerCase())) {
      usageScore++;
    }
  });
  
  solutionKeywords.forEach(keyword => {
    if (combinedText.includes(keyword.toLowerCase())) {
      solutionScore++;
    }
  });
  
  // 特殊规则
  // 如果标题包含"成本"、"稳定性"、"现状"，优先判定为usage
  if (title.includes('成本') || title.includes('稳定性') || title.includes('现状')) {
    return 'usage';
  }
  
  // 如果有solutions数组且内容描述了问题解决过程，判定为solution
  if (tip.solutions && tip.solutions.length > 0) {
    // 检查是否描述了具体的问题和解决方法
    if (content.includes('报错') || content.includes('问题') || 
        content.includes('不稳定') || content.includes('审核')) {
      // 但如果主要讨论的是使用现状（如成本问题），还是归为usage
      if (!title.includes('成本') && !title.includes('消耗')) {
        return 'solution';
      }
    }
  }
  
  // 根据得分判断
  if (solutionScore > usageScore) {
    return 'solution';
  } else if (usageScore > solutionScore) {
    return 'usage';
  }
  
  // 默认归类为solution
  return 'solution';
}

/**
 * 处理工具动态数据
 * @param {Object} toolData - 工具动态数据
 * @returns {Object} 处理后的数据
 */
function processToolData(toolData) {
  if (!toolData || !toolData.tips || !Array.isArray(toolData.tips)) {
    return toolData;
  }
  
  let modified = false;
  
  toolData.tips = toolData.tips.map(tip => {
    // 如果已经有category，跳过
    if (tip.category) {
      return tip;
    }
    
    // 自动识别category
    const category = identifyCategory(tip);
    modified = true;
    
    return {
      ...tip,
      category: category
    };
  });
  
  return { data: toolData, modified };
}

/**
 * 处理单个JSON文件
 * @param {string} filePath - 文件路径
 */
function processJsonFile(filePath) {
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    const data = JSON.parse(content);
    
    let modified = false;
    
    // 处理工具动态板块
    if (data.sections && data.sections['工具动态']) {
      const result = processToolData(data.sections['工具动态']);
      if (result.modified) {
        data.sections['工具动态'] = result.data;
        modified = true;
      }
    }
    
    if (modified) {
      // 备份原文件
      const backupPath = filePath.replace('.json', '.json.backup-category-process');
      fs.copyFileSync(filePath, backupPath);
      
      // 写入更新后的数据
      fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
      console.log(`✅ 已处理: ${path.basename(filePath)}`);
      return true;
    } else {
      console.log(`⏭️  跳过（无需处理）: ${path.basename(filePath)}`);
    }
    
    return false;
  } catch (error) {
    console.error(`❌ 处理失败: ${path.basename(filePath)}`, error.message);
    return false;
  }
}

/**
 * 分析文件中的tips分类
 * @param {string} filePath - 文件路径
 */
function analyzeFile(filePath) {
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    const data = JSON.parse(content);
    
    if (data.sections && data.sections['工具动态'] && 
        data.sections['工具动态'].tips) {
      const tips = data.sections['工具动态'].tips;
      
      console.log(`\n📊 ${path.basename(filePath)} 分析：`);
      console.log(`   总计 ${tips.length} 个tips`);
      
      const usage = tips.filter(t => t.category === 'usage');
      const solution = tips.filter(t => t.category === 'solution');
      const uncategorized = tips.filter(t => !t.category);
      
      if (usage.length > 0) {
        console.log(`   - 工具使用现状与问题: ${usage.length} 个`);
        usage.forEach(t => console.log(`     • ${t.title}`));
      }
      
      if (solution.length > 0) {
        console.log(`   - 实用技巧与问题解决: ${solution.length} 个`);
        solution.forEach(t => console.log(`     • ${t.title}`));
      }
      
      if (uncategorized.length > 0) {
        console.log(`   - 未分类: ${uncategorized.length} 个`);
        uncategorized.forEach(t => console.log(`     • ${t.title}`));
      }
    }
  } catch (error) {
    // 忽略错误
  }
}

// 主函数
function main() {
  const args = process.argv.slice(2);
  
  if (args.length === 0) {
    console.log('使用方法:');
    console.log('  node process-tool-categories.js <文件路径>  - 处理单个文件');
    console.log('  node process-tool-categories.js --all       - 处理所有文件');
    console.log('  node process-tool-categories.js --analyze   - 分析所有文件的分类情况');
    return;
  }
  
  if (args[0] === '--all') {
    // 处理所有JSON文件
    const dataDir = path.join(process.cwd(), 'data');
    const files = fs.readdirSync(dataDir)
      .filter(f => f.match(/^\d{4}-\d{2}-\d{2}\.json$/))
      .sort();
    
    let processedCount = 0;
    for (const file of files) {
      const filePath = path.join(dataDir, file);
      if (processJsonFile(filePath)) {
        processedCount++;
      }
    }
    
    console.log(`\n✨ 总共处理了 ${processedCount} 个文件`);
    
  } else if (args[0] === '--analyze') {
    // 分析所有文件
    const dataDir = path.join(process.cwd(), 'data');
    const files = fs.readdirSync(dataDir)
      .filter(f => f.match(/^\d{4}-\d{2}-\d{2}\.json$/))
      .sort();
    
    console.log('📊 分析工具动态分类情况...\n');
    
    for (const file of files) {
      const filePath = path.join(dataDir, file);
      analyzeFile(filePath);
    }
    
  } else {
    // 处理指定文件
    const filePath = path.resolve(args[0]);
    if (!fs.existsSync(filePath)) {
      console.error('文件不存在:', filePath);
      return;
    }
    
    processJsonFile(filePath);
    analyzeFile(filePath);
  }
}

// 运行主函数
main();