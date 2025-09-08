const fs = require('fs');
const path = require('path');

// 需要修复的文件列表（从分析报告中获取的空parsed数组文件）
const emptyFiles = [
  '2025-07-08.json',
  '2025-07-09.json', 
  '2025-07-10.json',
  '2025-07-11.json',
  '2025-07-14.json',
  '2025-07-15.json',
  '2025-07-16.json',
  '2025-07-17.json',
  '2025-07-18.json'
];

// 从行业情报中提取工具相关内容的函数
function extractToolContentFromIndustry(industryRaw) {
  if (!industryRaw) return '';
  
  const lines = industryRaw.split('\n');
  const toolLines = [];
  let inToolSection = false;
  
  for (let line of lines) {
    const trimmedLine = line.trim();
    
    // 检测工具相关的段落标题
    if (trimmedLine.includes('工具') || 
        trimmedLine.includes('Cursor') || 
        trimmedLine.includes('Claude') ||
        trimmedLine.includes('Augment') ||
        trimmedLine.includes('AI编程') ||
        trimmedLine.includes('编程助手')) {
      inToolSection = true;
      toolLines.push(line);
    } else if (trimmedLine.startsWith('**') || 
               trimmedLine.includes('问答精选') ||
               trimmedLine.includes('今日要点') ||
               (trimmedLine.length > 0 && !line.startsWith(' ') && !line.startsWith('   ') && inToolSection)) {
      // 检测到新的主要段落，结束工具部分收集
      if (inToolSection && toolLines.length > 3) {
        break;
      }
      if (trimmedLine.includes('工具') || trimmedLine.includes('编程')) {
        inToolSection = true;
        toolLines.push(line);
      } else {
        inToolSection = false;
      }
    } else if (inToolSection) {
      toolLines.push(line);
    }
  }
  
  return toolLines.join('\n').trim();
}

// 简单的工具内容解析函数
function parseToolContent(rawContent) {
  if (!rawContent) return [];
  
  const lines = rawContent.split('\n').map(line => line.trim()).filter(line => line);
  const result = [];
  let currentTool = null;
  let currentSection = '';
  
  for (let line of lines) {
    // 检测工具名称（通常包含特定标记或关键词）
    if (line.includes('**') && (line.includes('工具') || line.includes('Cursor') || line.includes('Augment') || line.includes('Claude'))) {
      if (currentTool) {
        result.push(currentTool);
      }
      
      const toolName = line.replace(/\*\*/g, '').replace(/：$/, '').trim();
      currentTool = {
        type: 'tool',
        name: toolName,
        description: '',
        features: [],
        feedback: []
      };
    } else if (currentTool) {
      if (line.startsWith('- ') || line.startsWith('• ')) {
        // 特性列表
        const feature = line.replace(/^[- •]\s*/, '').trim();
        if (feature) {
          currentTool.features.push(feature);
        }
      } else if (line.startsWith('>') || line.includes('"')) {
        // 用户反馈
        const feedback = line.replace(/^>\s*/, '').replace(/"/g, '').trim();
        if (feedback) {
          currentTool.feedback.push(feedback);
        }
      } else if (line.length > 10 && !currentTool.description) {
        // 描述
        currentTool.description = line;
      }
    } else if (line.includes('工具') || line.includes('编程') || line.includes('AI')) {
      // 通用工具信息
      result.push({
        type: 'info',
        text: line
      });
    }
  }
  
  // 添加最后一个工具
  if (currentTool) {
    result.push(currentTool);
  }
  
  return result;
}

// 主修复函数
function fixEmptyToolDynamics(filename) {
  const filePath = path.join(__dirname, '..', 'data', filename);
  
  if (!fs.existsSync(filePath)) {
    console.log(`文件不存在: ${filename}`);
    return false;
  }
  
  try {
    const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    
    // 检查工具动态是否为空
    const toolDynamics = data.sections['工具动态'];
    if (!toolDynamics || ((!toolDynamics.raw || toolDynamics.raw.trim() === '') && 
                          (!toolDynamics.parsed || toolDynamics.parsed.length === 0))) {
      
      console.log(`正在修复 ${filename}...`);
      
      // 从行业情报中提取工具内容
      const industrySection = data.sections['行业情报'];
      let toolContent = '';
      
      if (industrySection && industrySection.raw) {
        toolContent = extractToolContentFromIndustry(industrySection.raw);
      }
      
      if (toolContent) {
        // 更新工具动态部分
        data.sections['工具动态'].raw = toolContent;
        data.sections['工具动态'].parsed = parseToolContent(toolContent);
        
        // 创建备份
        const backupPath = filePath + '.backup-tool-fix';
        if (!fs.existsSync(backupPath)) {
          fs.writeFileSync(backupPath, fs.readFileSync(filePath));
        }
        
        // 保存修复后的文件
        fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
        console.log(`✅ 已修复 ${filename}`);
        return true;
      } else {
        console.log(`⚠️  ${filename} 未找到可提取的工具内容`);
        return false;
      }
    } else {
      console.log(`ℹ️  ${filename} 工具动态部分不为空，跳过`);
      return false;
    }
  } catch (error) {
    console.error(`❌ 修复 ${filename} 时出错:`, error.message);
    return false;
  }
}

// 批量修复
console.log('开始批量修复空工具动态文件...\n');

let fixedCount = 0;
let totalCount = emptyFiles.length;

for (let filename of emptyFiles) {
  if (fixEmptyToolDynamics(filename)) {
    fixedCount++;
  }
}

console.log(`\n修复完成！`);
console.log(`总文件数: ${totalCount}`);
console.log(`成功修复: ${fixedCount}`); 
console.log(`跳过文件: ${totalCount - fixedCount}`);

if (fixedCount > 0) {
  console.log('\n✨ 建议重启开发服务器查看修复效果');
}