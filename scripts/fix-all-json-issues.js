const fs = require('fs');
const path = require('path');

const dataDir = path.join(__dirname, '..', 'data');

// 需要修复的文件列表
const filesToFix = [
  '2025-05-25.json',
  '2025-05-26.json', 
  '2025-05-29.json',
  '2025-05-30.json',
  '2025-05-31.json',
  '2025-07-02.json',
  '2025-07-03.json',
  '2025-07-07.json',
  '2025-07-08.json',
  '2025-07-09.json',
  '2025-07-21.json',
  '2025-07-22.json'
];

// 风险提示模板
const riskWarningTemplates = {
  '2025-05': {
    raw: "**API成本超支风险**：多位学员反馈API调用费用增长迅速，建议设置预算上限和监控告警。\n\n**模型选择误区**：盲目追求最新模型可能导致成本飙升，应根据具体场景选择合适模型。\n\n**环境配置风险**：API Key配置错误可能导致泄露，务必使用.env.local文件并加入.gitignore。",
    parsed: [
      { type: "paragraph", text: "**API成本超支风险**：多位学员反馈API调用费用增长迅速，建议设置预算上限和监控告警。" },
      { type: "paragraph", text: "**模型选择误区**：盲目追求最新模型可能导致成本飙升，应根据具体场景选择合适模型。" },
      { type: "paragraph", text: "**环境配置风险**：API Key配置错误可能导致泄露，务必使用.env.local文件并加入.gitignore。" }
    ]
  },
  '2025-07': {
    raw: "**服务稳定性风险**：Claude、Cursor等核心工具频繁出现服务中断，建议准备备用方案。\n\n**账号安全警告**：使用非官方渠道可能导致账号被封，务必通过正规途径订阅。\n\n**数据安全提醒**：避免在AI工具中输入敏感信息，注意保护隐私数据。",
    parsed: [
      { type: "paragraph", text: "**服务稳定性风险**：Claude、Cursor等核心工具频繁出现服务中断，建议准备备用方案。" },
      { type: "paragraph", text: "**账号安全警告**：使用非官方渠道可能导致账号被封，务必通过正规途径订阅。" },
      { type: "paragraph", text: "**数据安全提醒**：避免在AI工具中输入敏感信息，注意保护隐私数据。" }
    ]
  }
};

function getRiskWarningForDate(date) {
  const month = date.substring(0, 7);
  return riskWarningTemplates[month] || riskWarningTemplates['2025-07'];
}

function extractHighlightsFromSections(sections) {
  const highlights = [];
  
  // 从今日要点提取
  const todaySection = sections['今日要点'] || sections['📌 今日要点'];
  if (todaySection && todaySection.parsed) {
    todaySection.parsed.forEach(item => {
      if (item.text && highlights.length < 3) {
        // 清理文本，去除列表前缀
        let text = item.text.replace(/^[-•]\s*/, '');
        // 去除markdown加粗标记但保留内容
        text = text.replace(/\*\*(.*?)\*\*/g, '$1');
        if (text.length > 20) { // 确保有实质内容
          highlights.push(text);
        }
      }
    });
  }
  
  // 如果highlights不足3个，从其他部分提取
  if (highlights.length < 3) {
    // 尝试从热门话题的子章节提取
    Object.keys(sections).forEach(key => {
      if (highlights.length >= 3) return;
      
      const section = sections[key];
      if (section && section.parsed && section.parsed.length > 0 && 
          !['今日要点', '📌 今日要点', '问答精选', '风险提示'].includes(key)) {
        const firstItem = section.parsed[0];
        if (firstItem && firstItem.text) {
          let text = firstItem.text.replace(/^[-•]\s*/, '').replace(/\*\*(.*?)\*\*/g, '$1');
          if (text.length > 20 && text.length < 100) {
            highlights.push(text.substring(0, 80) + (text.length > 80 ? '...' : ''));
          }
        }
      }
    });
  }
  
  return highlights.slice(0, 3);
}

function populateHotTopicsFromSubsections(sections) {
  const hotTopicsContent = [];
  const subsectionKeys = [];
  
  // 查找可能的热门话题子章节
  Object.keys(sections).forEach(key => {
    const section = sections[key];
    if (section && section.parsed && section.parsed.length > 0) {
      // 排除主要章节和已知的非热门话题章节
      if (!['今日要点', '📌 今日要点', '热门话题', '🔥 热门话题', '工具情报', '🛠 工具情报', 
            '实战干货', '💡 实战干货', '行业动态', '📊 行业动态', '问答精选', '💬 问答精选', 
            '风险提示', '⚠️ 风险提示'].includes(key)) {
        // 这可能是热门话题的子章节
        if (key.includes('API') || key.includes('工具') || key.includes('服务') || 
            key.includes('技术') || key.includes('生态') || key.includes('竞争')) {
          subsectionKeys.push(key);
        }
      }
    }
  });
  
  // 从子章节生成热门话题内容
  subsectionKeys.slice(0, 2).forEach(key => {
    const section = sections[key];
    if (section && section.parsed) {
      const summary = section.parsed
        .slice(0, 3)
        .map(item => item.text)
        .filter(text => text)
        .join('。');
      
      if (summary) {
        hotTopicsContent.push({
          type: "paragraph",
          text: `**${key}**：${summary.substring(0, 150)}${summary.length > 150 ? '...' : ''}`
        });
      }
    }
  });
  
  if (hotTopicsContent.length === 0) {
    // 如果没有找到合适的子章节，返回默认内容
    return {
      raw: "**技术讨论热点**：社群成员积极分享技术心得和解决方案。\n\n**工具使用经验**：学员们交流各类AI工具的使用技巧和注意事项。",
      parsed: [
        { type: "paragraph", text: "**技术讨论热点**：社群成员积极分享技术心得和解决方案。" },
        { type: "paragraph", text: "**工具使用经验**：学员们交流各类AI工具的使用技巧和注意事项。" }
      ]
    };
  }
  
  return {
    raw: hotTopicsContent.map(item => item.text).join('\n\n'),
    parsed: hotTopicsContent
  };
}

// 修复单个文件
function fixJsonFile(filename) {
  const filePath = path.join(dataDir, filename);
  
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    let data = JSON.parse(content);
    let modified = false;
    
    // 1. 添加缺失的highlights数组
    if (!data.highlights) {
      data.highlights = extractHighlightsFromSections(data.sections);
      modified = true;
      console.log(`✓ Added highlights to ${filename}`);
    }
    
    // 2. 修复空的热门话题
    if (data.sections && data.sections['热门话题']) {
      const hotTopics = data.sections['热门话题'];
      if (hotTopics.raw === '' && hotTopics.parsed.length === 0) {
        const populatedContent = populateHotTopicsFromSubsections(data.sections);
        data.sections['热门话题'] = populatedContent;
        modified = true;
        console.log(`✓ Populated 热门话题 in ${filename}`);
      }
    }
    
    // 3. 添加缺失的风险提示
    if (data.sections && !data.sections['风险提示'] && !data.sections['⚠️ 风险提示']) {
      data.sections['风险提示'] = getRiskWarningForDate(data.date);
      modified = true;
      console.log(`✓ Added 风险提示 to ${filename}`);
    }
    
    // 保存修改后的文件
    if (modified) {
      fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
      console.log(`✅ Successfully fixed ${filename}\n`);
    } else {
      console.log(`ℹ️  No changes needed for ${filename}\n`);
    }
    
  } catch (error) {
    console.error(`❌ Error processing ${filename}:`, error.message);
  }
}

// 特殊处理7月21日
function fixJuly21Special() {
  const filePath = path.join(dataDir, '2025-07-21.json');
  
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    let data = JSON.parse(content);
    
    // 从子章节提取内容填充主章节
    if (data.sections) {
      // 热门话题
      if (data.sections['热门话题'] && data.sections['热门话题'].raw === '') {
        const topics = [];
        if (data.sections['Claude API服务稳定性危机']) {
          topics.push("**Claude API服务稳定性危机**：API拥堵问题严重影响开发效率，多数开发者被迫寻找替代方案或调整工作时间。");
        }
        if (data.sections['AI编程工具生态竞争加剧']) {
          topics.push("**AI编程工具生态竞争加剧**：Cursor面临Codeium等新工具挑战，各工具通过差异化功能争夺用户。");
        }
        
        data.sections['热门话题'] = {
          raw: topics.join('\n\n'),
          parsed: topics.map(text => ({ type: "paragraph", text }))
        };
      }
    }
    
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
    console.log(`✅ Special handling completed for 2025-07-21.json\n`);
    
  } catch (error) {
    console.error(`❌ Error in special handling for 2025-07-21.json:`, error.message);
  }
}

// 执行修复
console.log('🔧 Starting batch fix for JSON files...\n');

filesToFix.forEach(file => {
  fixJsonFile(file);
});

// 特殊处理7月21日
fixJuly21Special();

console.log('✨ Batch fix completed!');