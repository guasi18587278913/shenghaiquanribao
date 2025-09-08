const fs = require('fs');
const path = require('path');

/**
 * 修复行业情报中的markdown格式问题
 * 主要处理星号（**）标记，并生成正确的结构化数据
 */

/**
 * 移除markdown加粗标记
 * @param {string} text - 原始文本
 * @returns {string} 清理后的文本
 */
function removeMarkdownBold(text) {
  if (!text) return text;
  // 移除 ** 标记
  return text.replace(/\*\*(.*?)\*\*/g, '$1');
}

/**
 * 解析行业情报内容为结构化数据
 * @param {string} rawContent - 原始内容
 * @returns {Array} 解析后的结构化数据
 */
function parseIndustryContent(rawContent) {
  if (!rawContent) return [];
  
  const result = [];
  const lines = rawContent.split('\n').filter(line => line.trim());
  
  // 识别不同的内容模式
  const companies = [];
  const products = [];
  const revenue = [];
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    const cleanLine = removeMarkdownBold(line);
    
    // 跳过纯标题行
    if (cleanLine === '大公司动态' || cleanLine === '行业动态' || 
        cleanLine === '产品发布' || cleanLine === '收入数据') {
      continue;
    }
    
    // 检测公司动态（包含公司名称和冒号的格式）
    if (cleanLine.includes('：') && !cleanLine.startsWith('核心内容') && 
        !cleanLine.startsWith('关键数据') && !cleanLine.startsWith('重要观点') &&
        !cleanLine.startsWith('影响分析') && !cleanLine.startsWith('风险类型') &&
        !cleanLine.startsWith('影响范围') && !cleanLine.startsWith('应对建议')) {
      
      const colonIndex = cleanLine.indexOf('：');
      const title = cleanLine.substring(0, colonIndex).trim();
      const content = cleanLine.substring(colonIndex + 1).trim();
      
      // 判断是否是公司动态
      if (title.includes('Code') || title.includes('OpenAI') || 
          title.includes('Anthropic') || title.includes('Google') ||
          title.includes('Microsoft') || title.includes('Meta') ||
          title.includes('战略') || title.includes('更新') || 
          title.includes('发布') || title.includes('推出')) {
        
        // 这是一个公司动态或重要更新
        companies.push({
          type: 'company',
          company: title,
          news: content,
          source: null
        });
      } else if (title.includes('成本') || title.includes('价格') || 
                 title.includes('费用') || title.includes('账单')) {
        // 这是收入/成本数据
        revenue.push({
          type: 'revenue',
          item: title,
          data: content,
          source: null
        });
      } else {
        // 其他情况作为产品发布
        products.push({
          type: 'product',
          name: title,
          description: content,
          source: null
        });
      }
    } else if (cleanLine.startsWith('核心内容：') || 
               cleanLine.startsWith('关键数据：') || 
               cleanLine.startsWith('重要观点：')) {
      // 这些是详细描述，添加到最后一个条目
      if (companies.length > 0) {
        const lastCompany = companies[companies.length - 1];
        lastCompany.news += '\n' + cleanLine;
      }
    } else if (cleanLine.length > 20 && !cleanLine.includes('：')) {
      // 可能是独立的段落描述
      result.push({
        type: 'paragraph',
        text: cleanLine,
        source: null
      });
    }
  }
  
  // 组合结果
  return {
    companies,
    products,
    revenue
  };
}

/**
 * 修复单个文件的行业情报数据
 * @param {string} filePath - 文件路径
 * @returns {boolean} 是否修复成功
 */
function fixIndustrySection(filePath) {
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    const data = JSON.parse(content);
    
    if (!data.sections || !data.sections['行业情报']) {
      return false;
    }
    
    const industrySection = data.sections['行业情报'];
    
    // 检查是否需要修复（包含星号或解析不正确）
    const needsFix = industrySection.raw && industrySection.raw.includes('**');
    const hasParagraphOnly = industrySection.parsed && 
      industrySection.parsed.every(item => item.type === 'paragraph' || item.type === 'text');
    
    if (!needsFix && !hasParagraphOnly) {
      console.log(`⏭️  ${path.basename(filePath)} - 无需修复`);
      return false;
    }
    
    console.log(`🔧 修复 ${path.basename(filePath)} 的行业情报...`);
    
    // 备份原文件
    const backupPath = filePath.replace('.json', '.json.backup-industry-fix');
    fs.copyFileSync(filePath, backupPath);
    
    // 清理raw内容中的星号
    const cleanedRaw = removeMarkdownBold(industrySection.raw);
    
    // 重新解析内容
    const parsedData = parseIndustryContent(cleanedRaw);
    
    // 更新数据
    data.sections['行业情报'] = {
      raw: cleanedRaw,
      parsed: parsedData
    };
    
    // 写回文件
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
    console.log(`✅ ${path.basename(filePath)} 修复成功！`);
    return true;
    
  } catch (error) {
    console.error(`❌ 处理 ${path.basename(filePath)} 时出错:`, error.message);
    return false;
  }
}

/**
 * 扫描并修复所有文件
 */
function scanAndFix() {
  const dataDir = path.join(process.cwd(), 'data');
  const files = fs.readdirSync(dataDir)
    .filter(f => f.match(/^\d{4}-\d{2}-\d{2}\.json$/))
    .sort();
  
  let fixedCount = 0;
  let needFixFiles = [];
  
  console.log('🔍 扫描所有文件的行业情报板块...\n');
  
  for (const file of files) {
    const filePath = path.join(dataDir, file);
    try {
      const content = fs.readFileSync(filePath, 'utf8');
      const data = JSON.parse(content);
      
      if (data.sections && data.sections['行业情报']) {
        const section = data.sections['行业情报'];
        const needsFix = (section.raw && section.raw.includes('**')) ||
          (section.parsed && section.parsed.every(item => 
            item.type === 'paragraph' || item.type === 'text'));
        
        if (needsFix) {
          needFixFiles.push(file);
        }
      }
    } catch (error) {
      // 忽略解析错误
    }
  }
  
  if (needFixFiles.length === 0) {
    console.log('✨ 所有文件无需修复！');
    return;
  }
  
  console.log(`📋 发现 ${needFixFiles.length} 个文件需要修复:`, needFixFiles.join(', '));
  console.log('\n开始修复...\n');
  
  for (const file of needFixFiles) {
    const filePath = path.join(dataDir, file);
    if (fixIndustrySection(filePath)) {
      fixedCount++;
    }
  }
  
  console.log(`\n✨ 修复完成！共修复 ${fixedCount} 个文件`);
}

// 主函数
function main() {
  const args = process.argv.slice(2);
  
  if (args.length === 0) {
    // 默认修复7月25日
    const filePath = path.join(process.cwd(), 'data', '2025-07-25.json');
    if (fs.existsSync(filePath)) {
      fixIndustrySection(filePath);
    } else {
      console.error('文件不存在: 2025-07-25.json');
    }
  } else if (args[0] === '--scan') {
    scanAndFix();
  } else if (args[0] === '--date' && args[1]) {
    const filePath = path.join(process.cwd(), 'data', `${args[1]}.json`);
    if (fs.existsSync(filePath)) {
      fixIndustrySection(filePath);
    } else {
      console.error(`文件不存在: ${args[1]}.json`);
    }
  }
}

// 运行主函数
main();