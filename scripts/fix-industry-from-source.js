const fs = require('fs');
const path = require('path');

/**
 * 从原始文档重新提取行业情报，修复raw内容污染问题
 */

/**
 * 从markdown文件中提取行业情报内容
 * @param {string} mdFilePath - markdown文件路径
 * @returns {Object} 提取的行业情报内容
 */
function extractIndustryFromMarkdown(mdFilePath) {
  if (!fs.existsSync(mdFilePath)) {
    return null;
  }
  
  const content = fs.readFileSync(mdFilePath, 'utf8');
  const lines = content.split('\n');
  
  let inIndustrySection = false;
  let industryContent = [];
  let nextSectionStarted = false;
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    
    // 检测行业情报板块开始
    if (line.includes('📊 行业情报') || line.includes('行业情报')) {
      inIndustrySection = true;
      continue;
    }
    
    // 检测下一个板块开始（其他emoji标题）
    if (inIndustrySection && (
      line.includes('🎯 实用资源') ||
      line.includes('💰 价格情报站') ||
      line.includes('🌟 热门问答') ||
      line.includes('⚠️ 风险提醒') ||
      line.includes('📅 明日预告') ||
      line.includes('🔥 今日热点') ||
      line.includes('🛠 工具动态') ||
      line.includes('💡 实战经验')
    )) {
      nextSectionStarted = true;
      break;
    }
    
    // 收集行业情报内容
    if (inIndustrySection && !nextSectionStarted) {
      // 跳过空行和分隔符
      if (line.trim() && !line.match(/^[-=]+$/)) {
        industryContent.push(line);
      }
    }
  }
  
  // 解析内容
  const rawContent = industryContent.join('\n').trim();
  const cleanContent = rawContent.replace(/\*\*(.*?)\*\*/g, '$1'); // 移除markdown加粗
  
  // 解析为结构化数据
  const parsed = parseIndustryContent(cleanContent);
  
  return {
    raw: cleanContent,
    parsed: parsed
  };
}

/**
 * 解析行业情报内容为结构化数据
 * @param {string} content - 原始内容
 * @returns {Object} 结构化数据
 */
function parseIndustryContent(content) {
  const result = {
    companies: [],
    products: [],
    revenue: []
  };
  
  const lines = content.split('\n').filter(line => line.trim());
  
  for (const line of lines) {
    // 跳过标题行
    if (line.includes('大公司动态') || line === '- 大公司动态') {
      continue;
    }
    
    // 解析公司动态（格式：公司名 (产品)：内容）
    if (line.includes('：')) {
      const colonIndex = line.indexOf('：');
      const title = line.substring(0, colonIndex).trim();
      const news = line.substring(colonIndex + 1).trim();
      
      // 判断是否是公司动态
      if (title.includes('Anthropic') || title.includes('OpenAI') || 
          title.includes('Google') || title.includes('Microsoft') ||
          title.includes('Meta') || title.includes('Claude') ||
          title.includes('ChatGPT')) {
        
        // 提取公司名
        let company = title;
        if (title.includes('(')) {
          company = title.substring(0, title.indexOf('(')).trim();
        }
        
        result.companies.push({
          company: company,
          news: news,
          action: 'general',
          source: null
        });
      }
    }
  }
  
  return result;
}

/**
 * 修复单个日期的行业情报
 * @param {string} date - 日期 (YYYY-MM-DD)
 * @returns {boolean} 是否修复成功
 */
function fixIndustryForDate(date) {
  // 构建文件路径
  const jsonPath = path.join(process.cwd(), 'data', `${date}.json`);
  
  // 查找可能的原始文档路径
  const possibleMdPaths = [
    path.join(process.cwd(), '历史日报整理', '原始文档', `${date}.md`),
    path.join(process.cwd(), '历史日报整理', '原始文档', `${date}(-27).md`),
    path.join(process.cwd(), 'daily', `${date}.md`)
  ];
  
  let mdPath = null;
  for (const p of possibleMdPaths) {
    if (fs.existsSync(p)) {
      mdPath = p;
      break;
    }
  }
  
  if (!mdPath) {
    console.log(`⚠️  找不到 ${date} 的原始文档`);
    return false;
  }
  
  if (!fs.existsSync(jsonPath)) {
    console.log(`⚠️  找不到 ${date}.json`);
    return false;
  }
  
  console.log(`🔧 从原始文档修复 ${date} 的行业情报...`);
  
  // 提取行业情报
  const industryData = extractIndustryFromMarkdown(mdPath);
  
  if (!industryData) {
    console.log(`⚠️  无法从原始文档提取行业情报`);
    return false;
  }
  
  // 读取JSON文件
  const jsonContent = fs.readFileSync(jsonPath, 'utf8');
  const data = JSON.parse(jsonContent);
  
  // 备份原文件
  const backupPath = jsonPath.replace('.json', '.json.backup-industry-source');
  fs.copyFileSync(jsonPath, backupPath);
  
  // 更新行业情报
  if (!data.sections) {
    data.sections = {};
  }
  
  data.sections['行业情报'] = industryData;
  
  // 写回文件
  fs.writeFileSync(jsonPath, JSON.stringify(data, null, 2), 'utf8');
  
  console.log(`✅ ${date} 修复成功！`);
  console.log(`   - 公司动态: ${industryData.parsed.companies.length} 条`);
  console.log(`   - 产品发布: ${industryData.parsed.products.length} 条`);
  console.log(`   - 收入数据: ${industryData.parsed.revenue.length} 条`);
  
  return true;
}

/**
 * 检查JSON文件是否有行业情报内容污染
 * @param {string} filePath - JSON文件路径
 * @returns {boolean} 是否有问题
 */
function hasIndustryPollution(filePath) {
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    const data = JSON.parse(content);
    
    if (!data.sections || !data.sections['行业情报']) {
      return false;
    }
    
    const raw = data.sections['行业情报'].raw || '';
    
    // 检查是否包含其他板块的内容（污染标志）
    const pollutionMarkers = [
      'Claude Code重磅更新"子智能体(Sub agents)"功能，引爆开发新范式',
      '核心内容：Anthropic为Claude Code（简称CC）',
      '关键数据：B站相关介绍视频',
      '案例名称：解决Supabase',
      '实现方法：当使用supabase-js',
      '风险类型：',
      '影响范围：',
      '应对建议：'
    ];
    
    // 检查是否有明显的重复内容
    const duplicateCheck = raw.split('\\n\\n').length > 10;
    
    return pollutionMarkers.some(marker => raw.includes(marker)) || duplicateCheck;
    
  } catch (error) {
    return false;
  }
}

/**
 * 扫描并修复所有有问题的文件
 */
function scanAndFixAll() {
  const dataDir = path.join(process.cwd(), 'data');
  const files = fs.readdirSync(dataDir)
    .filter(f => f.match(/^\d{4}-\d{2}-\d{2}\.json$/))
    .sort();
  
  console.log('🔍 扫描所有文件的行业情报污染问题...\n');
  
  const problemFiles = [];
  for (const file of files) {
    const filePath = path.join(dataDir, file);
    if (hasIndustryPollution(filePath)) {
      const date = file.replace('.json', '');
      problemFiles.push(date);
    }
  }
  
  if (problemFiles.length === 0) {
    console.log('✨ 没有发现行业情报污染问题！');
    return;
  }
  
  console.log(`📋 发现 ${problemFiles.length} 个文件有污染问题:`);
  console.log(problemFiles.join(', '));
  console.log('\n开始修复...\n');
  
  let fixedCount = 0;
  for (const date of problemFiles) {
    if (fixIndustryForDate(date)) {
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
    fixIndustryForDate('2025-07-25');
  } else if (args[0] === '--scan') {
    scanAndFixAll();
  } else if (args[0] === '--date' && args[1]) {
    fixIndustryForDate(args[1]);
  } else {
    console.log('使用方法:');
    console.log('  node fix-industry-from-source.js           - 修复7月25日');
    console.log('  node fix-industry-from-source.js --date YYYY-MM-DD - 修复指定日期');
    console.log('  node fix-industry-from-source.js --scan    - 扫描并修复所有问题文件');
  }
}

// 运行主函数
main();