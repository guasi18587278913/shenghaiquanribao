const fs = require('fs');
const path = require('path');

// 需要修复的文件列表（基于之前的分析报告）
const PROBLEM_FILES = {
  // 完全无热点的文件 - 需要从原始markdown提取
  'empty': [
    '2025-05-23', '2025-05-24', '2025-05-25', 
    '2025-07-08', '2025-07-09', '2025-07-24', '2025-07-25'
  ],
  // 热点数量不足的文件 - 需要检查和修复
  'insufficient': [
    '2025-06-04', '2025-06-16', '2025-07-28'
  ]
};

// 通用的热点提取函数（模拟extractHotTopicsData的逻辑）
function extractHotTopicsFromMarkdown(markdownContent) {
  if (!markdownContent) return [];
  
  const hotTopics = [];
  
  // 查找热点部分
  const hotTopicsMatch = markdownContent.match(/🔥\s*今日热点\s*TOP\s*3([\s\S]*?)(?=🛠️|💡|📊|💎|💰|💬|⚠️|📅|🌟|$)/i);
  if (!hotTopicsMatch) return [];
  
  const hotTopicsSection = hotTopicsMatch[1].trim();
  
  // 按段落分割（每个热点通常是一个大段落）
  const paragraphs = hotTopicsSection.split(/\n\s*\n/).filter(p => p.trim() && p.length > 50);
  
  let topicCount = 0;
  for (const paragraph of paragraphs) {
    // 跳过纯标题行或太短的段落
    if (paragraph.length < 30 || paragraph.match(/^[^a-zA-Z\u4e00-\u9fa5]*$/)) continue;
    
    const lines = paragraph.split('\n').filter(l => l.trim());
    if (lines.length === 0) continue;
    
    // 第一行通常是标题
    let title = lines[0].trim();
    // 清理标题前的特殊字符
    title = title.replace(/^[^\u4e00-\u9fa5a-zA-Z0-9]*/, '').trim();
    
    if (title && title.length > 5) {
      hotTopics.push({
        title: title,
        content: paragraph.trim(),
        source: null
      });
      topicCount++;
      
      // 最多3个热点
      if (topicCount >= 3) break;
    }
  }
  
  return hotTopics;
}

// 修复单个文件
async function fixSingleFile(dateStr, reason) {
  const jsonPath = path.join(__dirname, '../data', `${dateStr}.json`);
  const mdPath = path.join(__dirname, '../历史日报整理/原始文档', `${dateStr}.md`);
  
  console.log(`\n🔧 修复 ${dateStr} (${reason})...`);
  
  try {
    // 读取JSON文件
    let jsonData = {};
    if (fs.existsSync(jsonPath)) {
      jsonData = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
    }
    
    // 读取原始markdown文件
    let markdownContent = '';
    if (fs.existsSync(mdPath)) {
      markdownContent = fs.readFileSync(mdPath, 'utf8');
    } else {
      console.log(`⚠️  ${dateStr}: 找不到原始markdown文件`);
      return false;
    }
    
    // 从markdown提取热点
    const extractedHotTopics = extractHotTopicsFromMarkdown(markdownContent);
    
    if (extractedHotTopics.length === 0) {
      console.log(`⚠️  ${dateStr}: 无法从markdown提取热点`);
      return false;
    }
    
    // 构建raw格式的热点内容
    let rawContent = '';
    extractedHotTopics.forEach((topic, index) => {
      rawContent += `Q${index + 1}: ${topic.title}\n${topic.content.replace(topic.title, '').trim()}\n\n`;
    });
    rawContent = rawContent.trim();
    
    // 确保sections结构存在
    if (!jsonData.sections) {
      jsonData.sections = {};
    }
    
    // 更新热点数据
    jsonData.sections['今日热点 TOP 3'] = {
      raw: rawContent,
      parsed: []
    };
    
    // 写回文件
    fs.writeFileSync(jsonPath, JSON.stringify(jsonData, null, 2), 'utf8');
    console.log(`✅ ${dateStr}: 修复完成，提取到 ${extractedHotTopics.length} 个热点`);
    
    return true;
    
  } catch (error) {
    console.log(`❌ ${dateStr}: 修复失败 - ${error.message}`);
    return false;
  }
}

// 主修复函数
async function batchFixHotTopics() {
  console.log('🚀 开始批量修复热点数据...\n');
  
  let successCount = 0;
  let totalCount = 0;
  
  // 修复完全无热点的文件
  console.log('📋 修复完全无热点的文件:');
  for (const dateStr of PROBLEM_FILES.empty) {
    totalCount++;
    const success = await fixSingleFile(dateStr, '无热点');
    if (success) successCount++;
  }
  
  // 修复热点数量不足的文件
  console.log('\n📋 修复热点数量不足的文件:');
  for (const dateStr of PROBLEM_FILES.insufficient) {
    totalCount++;
    const success = await fixSingleFile(dateStr, '热点不足');
    if (success) successCount++;
  }
  
  console.log(`\n🎉 批量修复完成!`);
  console.log(`✅ 成功修复: ${successCount}/${totalCount} 个文件`);
  console.log(`❌ 修复失败: ${totalCount - successCount}/${totalCount} 个文件`);
  
  if (successCount === totalCount) {
    console.log('\n🌟 所有文件都已成功修复！每个日期现在都应该有3个热点。');
  } else {
    console.log('\n⚠️  部分文件修复失败，请检查错误信息并手动处理。');
  }
}

// 执行修复
batchFixHotTopics().catch(error => {
  console.error('💥 批量修复过程中出现错误:', error);
});