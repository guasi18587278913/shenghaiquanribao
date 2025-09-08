const fs = require('fs');
const path = require('path');

/**
 * 修复实用资源被错误解析为paragraph列表的问题
 * 将其重新组织为正确的section/table/resource结构
 */

/**
 * 检测是否是错误的paragraph格式
 * @param {Object} sectionData - 板块数据
 * @returns {boolean}
 */
function isWrongParagraphFormat(sectionData) {
  if (!sectionData || !sectionData.parsed || !Array.isArray(sectionData.parsed)) {
    return false;
  }
  
  // 如果parsed都是paragraph类型，且包含工具相关内容，则可能是错误格式
  const allParagraphs = sectionData.parsed.every(item => item.type === 'paragraph');
  if (!allParagraphs) return false;
  
  // 检查是否包含工具推荐相关的内容
  const texts = sectionData.parsed.map(item => item.text || '').join(' ');
  const hasToolContent = texts.includes('N8N') || texts.includes('影刀') || 
                         texts.includes('Claude Code') || texts.includes('工具名称');
  
  return hasToolContent;
}

/**
 * 解析raw内容，重新生成正确的parsed结构
 * @param {string} rawContent - 原始内容
 * @returns {Array} 解析后的结构
 */
function parseResourcesContent(rawContent) {
  if (!rawContent) return [];
  
  const result = [];
  const lines = rawContent.split('\n').filter(line => line.trim());
  
  let currentSection = null;
  let currentItems = [];
  let currentResource = null;
  let inTable = false;
  let tableRows = [];
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    
    // 识别主要板块标题
    if (line === '工具推荐') {
      // 保存前一个section
      if (currentSection) {
        result.push({
          type: 'section',
          title: currentSection,
          items: [...currentItems]
        });
      }
      currentSection = '工具推荐';
      currentItems = [];
      inTable = true;
      tableRows = [];
      continue;
    }
    
    if (line === '教程与文档') {
      // 保存前一个section（如工具推荐表格）
      if (currentSection === '工具推荐' && tableRows.length > 0) {
        currentItems.push({
          type: 'table',
          headers: ['工具名称', '用途', '价格', '获取方式'],
          rows: tableRows
        });
      }
      if (currentSection) {
        result.push({
          type: 'section',
          title: currentSection,
          items: [...currentItems]
        });
      }
      currentSection = '教程与文档';
      currentItems = [];
      inTable = false;
      continue;
    }
    
    if (line === '优惠信息') {
      // 保存前一个section
      if (currentResource) {
        currentItems.push(currentResource);
        currentResource = null;
      }
      if (currentSection) {
        result.push({
          type: 'section',
          title: currentSection,
          items: [...currentItems]
        });
      }
      currentSection = '优惠信息';
      currentItems = [];
      inTable = false;
      continue;
    }
    
    // 处理工具推荐表格
    if (currentSection === '工具推荐' && inTable) {
      // 跳过表头行
      if (line === '工具名称' || line === '用途' || line === '价格' || line === '获取方式') {
        continue;
      }
      
      // 识别工具条目（通常是工具名称开头）
      // N8N格式：N8N - 描述 (价格信息)
      // 或者原始格式
      if (line.match(/^[A-Za-z0-9]/) || line.includes('影刀')) {
        // 解析工具信息
        let name = '';
        let usage = '';
        let price = '';
        let access = '';
        
        // 尝试解析合并格式：名称 - 用途 (价格)
        const mergedMatch = line.match(/^([^-]+)\s*-\s*([^(]+)\s*\(([^)]+)\)/);
        if (mergedMatch) {
          name = mergedMatch[1].trim();
          usage = mergedMatch[2].trim();
          price = mergedMatch[3].trim();
          access = '官网'; // 默认值
        } else {
          // 原始多行格式
          name = line;
          // 后续几行是用途、价格、获取方式
          if (i + 1 < lines.length) {
            const nextLine = lines[i + 1].trim();
            // 检查是否是描述行
            if (!nextLine.match(/^(工具名称|用途|价格|获取方式|教程与文档|优惠信息)/) &&
                !nextLine.match(/^[A-Za-z0-9].*-/) && !nextLine.includes('影刀')) {
              usage = nextLine;
              i++;
            }
          }
          if (i + 1 < lines.length) {
            const nextLine = lines[i + 1].trim();
            if (!nextLine.match(/^(工具名称|用途|价格|获取方式|教程与文档|优惠信息)/) &&
                !nextLine.match(/^[A-Za-z0-9].*-/) && !nextLine.includes('影刀')) {
              price = nextLine;
              i++;
            }
          }
          if (i + 1 < lines.length) {
            const nextLine = lines[i + 1].trim();
            if (!nextLine.match(/^(工具名称|用途|价格|获取方式|教程与文档|优惠信息)/) &&
                !nextLine.match(/^[A-Za-z0-9].*-/) && !nextLine.includes('影刀')) {
              access = nextLine;
              i++;
            }
          }
        }
        
        if (name) {
          tableRows.push({
            name: name,
            usage: usage || '暂无描述',
            price: price || '未知',
            access: access || '官网'
          });
        }
      }
    }
    
    // 处理教程与文档
    if (currentSection === '教程与文档') {
      // 识别资源名称
      if (line.startsWith('资源名称：') || line.startsWith('《')) {
        // 保存前一个资源
        if (currentResource) {
          currentItems.push(currentResource);
        }
        
        let title = line.replace('资源名称：', '').trim();
        currentResource = {
          type: 'resource',
          title: title,
          description: '',
          audience: '',
          link: ''
        };
      } else if (currentResource) {
        // 解析资源详情
        if (line.startsWith('简介：')) {
          currentResource.description = line.replace('简介：', '').trim();
        } else if (line.startsWith('适合人群：')) {
          currentResource.audience = line.replace('适合人群：', '').trim();
        } else if (line.startsWith('获取链接：')) {
          currentResource.link = line.replace('获取链接：', '').trim();
        }
      }
    }
    
    // 处理优惠信息
    if (currentSection === '优惠信息') {
      // 识别优惠条目
      if (line.startsWith('产品+优惠：') || line.includes('**')) {
        let title = line.replace('产品+优惠：', '').replace(/\*\*/g, '').trim();
        const promotion = {
          type: 'promotion',
          title: title,
          description: '',
          validity: '',
          usage: ''
        };
        
        // 读取后续行
        if (i + 1 < lines.length && lines[i + 1].trim().startsWith('有效期：')) {
          promotion.validity = lines[i + 1].trim().replace('有效期：', '').trim();
          i++;
        }
        if (i + 1 < lines.length && lines[i + 1].trim().startsWith('使用方法：')) {
          promotion.usage = lines[i + 1].trim().replace('使用方法：', '').trim();
          i++;
        }
        
        currentItems.push(promotion);
      }
    }
  }
  
  // 保存最后的内容
  if (currentSection === '工具推荐' && tableRows.length > 0) {
    currentItems.push({
      type: 'table',
      headers: ['工具名称', '用途', '价格', '获取方式'],
      rows: tableRows
    });
  }
  
  if (currentResource) {
    currentItems.push(currentResource);
  }
  
  if (currentSection && currentItems.length > 0) {
    result.push({
      type: 'section',
      title: currentSection,
      items: currentItems
    });
  }
  
  return result;
}

/**
 * 修复单个文件的实用资源板块
 * @param {string} filePath - 文件路径
 * @returns {boolean} 是否修复成功
 */
function fixResourcesSection(filePath) {
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    const data = JSON.parse(content);
    
    if (!data.sections || !data.sections['实用资源']) {
      return false;
    }
    
    const resourcesSection = data.sections['实用资源'];
    
    // 检查是否需要修复
    if (!isWrongParagraphFormat(resourcesSection)) {
      console.log(`⏭️  ${path.basename(filePath)} - 格式正确，无需修复`);
      return false;
    }
    
    console.log(`🔧 修复 ${path.basename(filePath)} 的实用资源板块...`);
    
    // 备份原文件
    const backupPath = filePath.replace('.json', '.json.backup-resources-fix');
    fs.copyFileSync(filePath, backupPath);
    
    // 重新解析raw内容
    const newParsed = parseResourcesContent(resourcesSection.raw);
    
    if (newParsed.length > 0) {
      // 更新parsed数据
      data.sections['实用资源'].parsed = newParsed;
      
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
  
  console.log('🔍 扫描所有日期文件...\n');
  
  for (const file of files) {
    const filePath = path.join(dataDir, file);
    try {
      const content = fs.readFileSync(filePath, 'utf8');
      const data = JSON.parse(content);
      
      if (data.sections && data.sections['实用资源']) {
        if (isWrongParagraphFormat(data.sections['实用资源'])) {
          needFixFiles.push(file);
        }
      }
    } catch (error) {
      // 忽略错误
    }
  }
  
  if (needFixFiles.length === 0) {
    console.log('✨ 所有文件格式正确，无需修复！');
    return;
  }
  
  console.log(`📋 发现 ${needFixFiles.length} 个文件需要修复:`, needFixFiles.join(', '));
  console.log('\n开始修复...\n');
  
  for (const file of needFixFiles) {
    const filePath = path.join(dataDir, file);
    if (fixResourcesSection(filePath)) {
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
    console.log('  node fix-resources-paragraph-format.js <文件路径>  - 修复单个文件');
    console.log('  node fix-resources-paragraph-format.js --scan       - 扫描并修复所有文件');
    console.log('  node fix-resources-paragraph-format.js --fix-date 2025-08-04  - 修复指定日期');
    return;
  }
  
  if (args[0] === '--scan') {
    scanAndFix();
  } else if (args[0] === '--fix-date' && args[1]) {
    const date = args[1];
    const filePath = path.join(process.cwd(), 'data', `${date}.json`);
    if (fs.existsSync(filePath)) {
      fixResourcesSection(filePath);
    } else {
      console.error(`文件不存在: ${date}.json`);
    }
  } else {
    const filePath = path.resolve(args[0]);
    if (fs.existsSync(filePath)) {
      fixResourcesSection(filePath);
    } else {
      console.error(`文件不存在: ${filePath}`);
    }
  }
}

// 运行主函数
main();