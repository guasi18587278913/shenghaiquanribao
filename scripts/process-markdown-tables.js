const fs = require('fs');
const path = require('path');

/**
 * 处理Markdown表格格式的脚本
 * 用于将Markdown表格正确转换为结构化的JSON格式
 */

/**
 * 检测文本是否为表格数据
 * @param {string} text - 原始文本
 * @returns {boolean} 是否包含表格
 */
function hasTable(text) {
  const lines = text.split('\n');
  let hasHeaders = false;
  let hasData = false;
  
  for (let i = 0; i < lines.length - 1; i++) {
    const line = lines[i].trim();
    const nextLine = lines[i + 1].trim();
    
    // 检测常见的表格标题
    if (line.includes('工具名称') || line.includes('工具推荐') || 
        line.includes('产品/服务') || line.includes('价格对比')) {
      hasHeaders = true;
    }
    
    // 检测表格数据行特征
    if (hasHeaders && nextLine && !nextLine.startsWith('#') && !nextLine.startsWith('*')) {
      hasData = true;
      break;
    }
  }
  
  return hasHeaders && hasData;
}

/**
 * 解析表格数据
 * @param {string} text - 包含表格的文本
 * @returns {Object} 解析后的表格数据
 */
function parseTable(text) {
  const lines = text.split('\n').map(line => line.trim()).filter(line => line);
  const result = {
    type: 'table',
    headers: [],
    rows: []
  };
  
  // 找到表格标题行
  let headerIndex = -1;
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].includes('工具名称') || lines[i].includes('用途')) {
      headerIndex = i;
      break;
    }
  }
  
  if (headerIndex === -1) return null;
  
  // 收集表头
  const headerCandidates = ['工具名称', '用途', '价格', '获取方式', '描述', '功能', '官网'];
  const headers = [];
  let i = headerIndex;
  
  while (i < lines.length && headerCandidates.some(h => lines[i].includes(h))) {
    headers.push(lines[i]);
    i++;
  }
  
  result.headers = headers;
  
  // 解析数据行
  // 每个工具占用与headers相同数量的行
  const colCount = headers.length;
  while (i < lines.length) {
    // 跳过空行和分隔符
    if (!lines[i] || lines[i].startsWith('---') || lines[i].startsWith('===')) {
      i++;
      continue;
    }
    
    // 检测是否是新的段落标题
    if (lines[i].startsWith('教程') || lines[i].startsWith('资源') || 
        lines[i].startsWith('Q') || lines[i].startsWith('风险')) {
      break;
    }
    
    // 收集一行数据
    const row = {};
    if (headers.includes('工具名称')) {
      row.name = lines[i++] || '';
    }
    if (headers.includes('用途') && i < lines.length) {
      row.usage = lines[i++] || '';
    }
    if (headers.includes('价格') && i < lines.length) {
      row.price = lines[i++] || '';
    }
    if (headers.includes('获取方式') && i < lines.length) {
      row.access = lines[i++] || '';
    }
    
    // 只添加有效的行
    if (row.name && row.name !== '教程与文档' && row.name !== '优惠信息') {
      result.rows.push(row);
    }
  }
  
  return result;
}

/**
 * 处理实用资源板块的表格
 * @param {Object} sectionData - 板块数据
 * @returns {Object} 处理后的数据
 */
function processResourcesSection(sectionData) {
  if (!sectionData || !sectionData.raw) return sectionData;
  
  const rawText = sectionData.raw;
  if (!hasTable(rawText)) return sectionData;
  
  const tableData = parseTable(rawText);
  if (!tableData || tableData.rows.length === 0) return sectionData;
  
  // 构建新的parsed数据
  const parsed = [
    {
      type: 'section',
      title: '工具推荐',
      items: [tableData]
    }
  ];
  
  // 检查是否有教程与文档部分
  const docIndex = rawText.indexOf('教程与文档');
  if (docIndex !== -1) {
    const docText = rawText.substring(docIndex);
    const docLines = docText.split('\n').filter(line => line.trim());
    
    if (docLines.length > 1) {
      const docSection = {
        type: 'section',
        title: '教程与文档',
        items: []
      };
      
      // 简单解析教程文档内容
      let currentResource = null;
      for (let i = 1; i < docLines.length; i++) {
        const line = docLines[i].trim();
        if (line.startsWith('资源名称：')) {
          if (currentResource) {
            docSection.items.push(currentResource);
          }
          currentResource = {
            type: 'resource',
            title: line.replace('资源名称：', '').trim(),
            description: '',
            audience: '',
            link: ''
          };
        } else if (currentResource) {
          if (line.startsWith('简介：')) {
            currentResource.description = line.replace('简介：', '').trim();
          } else if (line.startsWith('适合人群：')) {
            currentResource.audience = line.replace('适合人群：', '').trim();
          } else if (line.startsWith('获取链接：')) {
            currentResource.link = line.replace('获取链接：', '').trim();
          }
        }
      }
      
      if (currentResource) {
        docSection.items.push(currentResource);
      }
      
      if (docSection.items.length > 0) {
        parsed.push(docSection);
      }
    }
  }
  
  return {
    ...sectionData,
    parsed: parsed
  };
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
    
    // 处理实用资源板块
    if (data.sections && data.sections['实用资源']) {
      const processed = processResourcesSection(data.sections['实用资源']);
      if (processed !== data.sections['实用资源']) {
        data.sections['实用资源'] = processed;
        modified = true;
      }
    }
    
    if (modified) {
      // 备份原文件
      const backupPath = filePath.replace('.json', '.json.backup-table-process');
      fs.copyFileSync(filePath, backupPath);
      
      // 写入更新后的数据
      fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
      console.log(`✅ 已处理: ${path.basename(filePath)}`);
      return true;
    }
    
    return false;
  } catch (error) {
    console.error(`❌ 处理失败: ${path.basename(filePath)}`, error.message);
    return false;
  }
}

// 主函数
function main() {
  const args = process.argv.slice(2);
  
  if (args.length === 0) {
    console.log('使用方法:');
    console.log('  node process-markdown-tables.js <文件路径>');
    console.log('  node process-markdown-tables.js --all');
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
    
    console.log(`\n总共处理了 ${processedCount} 个文件`);
  } else {
    // 处理指定文件
    const filePath = path.resolve(args[0]);
    if (!fs.existsSync(filePath)) {
      console.error('文件不存在:', filePath);
      return;
    }
    
    processJsonFile(filePath);
  }
}

// 运行主函数
main();