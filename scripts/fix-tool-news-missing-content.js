const fs = require('fs');
const path = require('path');

/**
 * 修复工具动态板块内容丢失的问题
 * 主要处理"工具对比与迁移"等二级标题下的内容未被正确解析的情况
 */

/**
 * 检测工具动态是否有内容丢失
 * @param {Object} sectionData - 板块数据
 * @returns {boolean}
 */
function hasContentMissing(sectionData) {
  if (!sectionData || !sectionData.raw || !sectionData.parsed) {
    return false;
  }
  
  const raw = sectionData.raw;
  const parsed = JSON.stringify(sectionData.parsed);
  
  // 检查一些关键内容是否在parsed中
  const keyPhrases = [
    'Cursor → Claude Code',
    '迁移原因',
    '具体数据',
    '解决方案',
    'Subasedirs.com',
    'Clash Verge Rev',
    '实用技巧与问题解决'
  ];
  
  for (const phrase of keyPhrases) {
    if (raw.includes(phrase) && !parsed.includes(phrase)) {
      return true;
    }
  }
  
  // 检查是否有重复的空标题
  const emptyTopics = sectionData.parsed.filter(item => 
    item.type === 'topic' && 
    item.items && 
    item.items.length === 0 &&
    !item.title.includes('新工具')
  );
  
  // 检查是否parsed都是text/paragraph类型（7月25日的问题）
  const allTextOrParagraph = sectionData.parsed.every(item => 
    item.type === 'text' || item.type === 'paragraph'
  );
  
  // 如果都是text/paragraph且raw中有结构化内容，则需要修复
  if (allTextOrParagraph && (raw.includes('功能描述') || raw.includes('亮点：'))) {
    return true;
  }
  
  return emptyTopics.length > 1;
}

/**
 * 解析工具动态内容
 * @param {string} rawContent - 原始内容
 * @returns {Array} 解析后的结构
 */
function parseToolNewsContent(rawContent) {
  if (!rawContent) return [];
  
  const result = [];
  const lines = rawContent.split('\n').filter(line => line.trim());
  
  let currentSection = null;
  let currentTopic = null;
  let currentItems = [];
  let inMigration = false;
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    const nextLine = i + 1 < lines.length ? lines[i + 1].trim() : '';
    
    // 识别主要板块标题
    if (line === '新工具/新功能') {
      if (currentTopic && currentItems.length > 0) {
        currentTopic.items = [...currentItems];
        result.push(currentTopic);
      }
      result.push({
        type: 'topic',
        title: '新工具/新功能',
        items: [],
        source: null
      });
      currentSection = '新工具/新功能';
      currentTopic = null;
      currentItems = [];
      continue;
    }
    
    if (line === '工具对比与迁移') {
      if (currentTopic && currentItems.length > 0) {
        currentTopic.items = [...currentItems];
        result.push(currentTopic);
      }
      result.push({
        type: 'topic',
        title: '工具对比与迁移',
        items: [],
        source: null
      });
      currentSection = '工具对比与迁移';
      currentTopic = null;
      currentItems = [];
      inMigration = true;
      continue;
    }
    
    if (line === '实用技巧与问题解决') {
      if (currentTopic && currentItems.length > 0) {
        currentTopic.items = [...currentItems];
        result.push(currentTopic);
      }
      result.push({
        type: 'topic',
        title: '实用技巧与问题解决',
        items: [],
        source: null
      });
      currentSection = '实用技巧与问题解决';
      currentTopic = null;
      currentItems = [];
      inMigration = false;
      continue;
    }
    
    // 处理工具名称（各种格式）
    // 1. 标准格式：工具名称：xxx
    // 2. 工具名 - 描述（如Claude Code - Sub agents）
    // 3. 含有箭头的迁移（如Cursor → Claude Code）
    // 4. 问题格式（问题：xxx）
    // 5. 含有.com/.ai等域名的工具名
    const isToolName = line.startsWith('工具名称：') || 
                      line.includes('→') || 
                      line.startsWith('问题：') ||
                      (line.includes(' - ') && !line.includes('：') && i === 0) ||
                      (line.includes(' - ') && nextLine && nextLine.startsWith('功能')) ||
                      (line.match(/^[A-Z][\w\s]+(\.\w+)?\s*-\s*/) && !line.includes('：')) ||
                      (line.match(/^\w+\.(com|ai|cv|io)\s*-/) && !line.includes('：'));
    
    if (isToolName) {
      // 保存前一个topic
      if (currentTopic && currentItems.length > 0) {
        currentTopic.items = [...currentItems];
        result.push(currentTopic);
      }
      
      let title = line.replace('工具名称：', '').replace('问题：', '').trim();
      currentTopic = {
        type: 'topic',
        title: title,
        items: [],
        source: null
      };
      currentItems = [];
      continue;
    }
    
    // 处理具体内容
    if (currentSection || currentTopic) {
      // 处理特殊格式的内容点
      if (line.startsWith('功能描述：') || line.startsWith('亮点：') || 
          line.startsWith('用户反馈：') || line.startsWith('迁移原因：') ||
          line.startsWith('具体数据：') || line.startsWith('解决方案：') ||
          line.startsWith('解决过程：') || line.startsWith('最终方案：') ||
          line.startsWith('知识点：') || line.startsWith('使用方法：') ||
          line.startsWith('获取方式：')) {
        currentItems.push({
          type: 'list',
          prefix: '-',
          text: line,
          source: null
        });
      } else if (line.startsWith('>')) {
        // 引用内容
        currentItems.push({
          type: 'list',
          prefix: '-',
          text: line,
          source: null
        });
      } else if (line.match(/^[•\-*]\s/) || line.match(/^\s{2,}/)) {
        // 列表项或缩进内容
        currentItems.push({
          type: 'list',
          prefix: '-',
          text: line.replace(/^[•\-*]\s/, '').trim(),
          source: null
        });
      } else if (line && !line.match(/^(技术实践|商业案例|案例名称|项目\/产品)/)) {
        // 其他非空内容，且不是其他板块的标题
        currentItems.push({
          type: 'list',
          prefix: '-',
          text: line,
          source: null
        });
      }
    }
  }
  
  // 保存最后的topic
  if (currentTopic && currentItems.length > 0) {
    currentTopic.items = [...currentItems];
    result.push(currentTopic);
  }
  
  // 如果没有识别到任何结构，但raw中有明显的工具内容，尝试特殊处理（7月25日格式）
  if (result.length === 0 && rawContent.includes(' - ')) {
    const tools = [];
    let currentTool = null;
    let currentDesc = [];
    
    for (let line of lines) {
      // 检测工具标题行（含有 - 分隔符的行）
      if (line.match(/^[A-Z][\w\s.]+\s*-\s*/) || line.match(/^\w+\.(com|ai|cv|io)\s*-/)) {
        // 保存前一个工具
        if (currentTool) {
          currentTool.items = currentDesc;
          tools.push(currentTool);
        }
        
        currentTool = {
          type: 'topic',
          title: line.trim(),
          items: [],
          source: null
        };
        currentDesc = [];
      } else if (currentTool && line) {
        // 收集工具的描述内容
        currentDesc.push({
          type: 'list',
          prefix: '-',
          text: line,
          source: null
        });
      }
    }
    
    // 保存最后一个工具
    if (currentTool) {
      currentTool.items = currentDesc;
      tools.push(currentTool);
    }
    
    return tools;
  }
  
  return result;
}

/**
 * 修复单个文件的工具动态板块
 * @param {string} filePath - 文件路径
 * @returns {boolean} 是否修复成功
 */
function fixToolNewsSection(filePath) {
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    const data = JSON.parse(content);
    
    if (!data.sections || !data.sections['工具动态']) {
      return false;
    }
    
    const toolNewsSection = data.sections['工具动态'];
    
    // 检查是否需要修复
    if (!hasContentMissing(toolNewsSection)) {
      console.log(`⏭️  ${path.basename(filePath)} - 内容完整，无需修复`);
      return false;
    }
    
    console.log(`🔧 修复 ${path.basename(filePath)} 的工具动态板块...`);
    
    // 备份原文件
    const backupPath = filePath.replace('.json', '.json.backup-tool-news-fix');
    fs.copyFileSync(filePath, backupPath);
    
    // 重新解析raw内容
    const newParsed = parseToolNewsContent(toolNewsSection.raw);
    
    if (newParsed.length > 0) {
      // 更新parsed数据
      data.sections['工具动态'].parsed = newParsed;
      
      // 写回文件
      fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
      console.log(`✅ ${path.basename(filePath)} 修复成功！`);
      return true;
    } else {
      console.log(`⚠️  ${path.basename(filePath)} 解析失败，保持原样`);
      return false;
    }
    
  } catch (error) {
    console.error(`❌ 处理 ${path.basename(filePath)} 时出错:`, error.message);
    return false;
  }
}

/**
 * 扫描所有JSON文件并修复
 */
function scanAndFix() {
  const dataDir = path.join(process.cwd(), 'data');
  const files = fs.readdirSync(dataDir)
    .filter(f => f.match(/^\d{4}-\d{2}-\d{2}\.json$/))
    .sort();
  
  let fixedCount = 0;
  let needFixFiles = [];
  
  console.log('🔍 扫描所有日期文件的工具动态板块...\n');
  
  for (const file of files) {
    const filePath = path.join(dataDir, file);
    try {
      const content = fs.readFileSync(filePath, 'utf8');
      const data = JSON.parse(content);
      
      if (data.sections && data.sections['工具动态']) {
        if (hasContentMissing(data.sections['工具动态'])) {
          needFixFiles.push(file);
        }
      }
    } catch (error) {
      // 忽略错误
    }
  }
  
  if (needFixFiles.length === 0) {
    console.log('✨ 所有文件内容完整，无需修复！');
    return;
  }
  
  console.log(`📋 发现 ${needFixFiles.length} 个文件需要修复:`, needFixFiles.join(', '));
  console.log('\n开始修复...\n');
  
  for (const file of needFixFiles) {
    const filePath = path.join(dataDir, file);
    if (fixToolNewsSection(filePath)) {
      fixedCount++;
    }
  }
  
  console.log(`\n✨ 修复完成！共修复 ${fixedCount} 个文件`);
}

// 主函数
function main() {
  const args = process.argv.slice(2);
  
  if (args.length === 0) {
    console.log('使用方法:');
    console.log('  node fix-tool-news-missing-content.js <文件路径>  - 修复单个文件');
    console.log('  node fix-tool-news-missing-content.js --scan       - 扫描并修复所有文件');
    console.log('  node fix-tool-news-missing-content.js --fix-date 2025-08-01  - 修复指定日期');
    return;
  }
  
  if (args[0] === '--scan') {
    scanAndFix();
  } else if (args[0] === '--fix-date' && args[1]) {
    const date = args[1];
    const filePath = path.join(process.cwd(), 'data', `${date}.json`);
    if (fs.existsSync(filePath)) {
      fixToolNewsSection(filePath);
    } else {
      console.error(`文件不存在: ${date}.json`);
    }
  } else {
    const filePath = path.resolve(args[0]);
    if (fs.existsSync(filePath)) {
      fixToolNewsSection(filePath);
    } else {
      console.error(`文件不存在: ${filePath}`);
    }
  }
}

// 运行主函数
main();