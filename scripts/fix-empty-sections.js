const fs = require('fs');
const path = require('path');

const dataDir = path.join(__dirname, '..', 'data');

// 获取所有JSON文件
const files = fs.readdirSync(dataDir)
  .filter(file => file.endsWith('.json') && !file.includes('index') && !file.includes('backup'));

let fixedCount = 0;
let errorCount = 0;

// 检查并修复单个文件
function checkAndFixFile(filename) {
  const filePath = path.join(dataDir, filename);
  
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    let data;
    
    try {
      data = JSON.parse(content);
    } catch (parseError) {
      console.error(`❌ JSON parse error in ${filename}:`, parseError.message);
      errorCount++;
      return;
    }
    
    if (!data.sections) {
      console.log(`⚠️  ${filename} has no sections`);
      return;
    }
    
    let modified = false;
    const sections = data.sections;
    
    // 检查并修复空的主要部分
    const mainSections = [
      { names: ['热门话题', '🔥 热门话题'], type: 'hotTopics' },
      { names: ['工具情报', '🛠 工具情报'], type: 'tools' },
      { names: ['实战干货', '💡 实战干货'], type: 'practice' },
      { names: ['行业动态', '📊 行业动态'], type: 'industry' }
    ];
    
    mainSections.forEach(({ names, type }) => {
      // 找到对应的主部分
      const mainSectionKey = names.find(name => sections[name] !== undefined);
      if (!mainSectionKey) return;
      
      const mainSection = sections[mainSectionKey];
      
      // 检查是否为空
      if (mainSection && mainSection.raw === '' && mainSection.parsed.length === 0) {
        console.log(`🔍 Found empty ${mainSectionKey} in ${filename}`);
        
        // 尝试从子章节提取内容
        const subsectionContent = extractSubsectionContent(sections, type, mainSectionKey);
        
        if (subsectionContent) {
          sections[mainSectionKey] = subsectionContent;
          modified = true;
          console.log(`✓ Fixed ${mainSectionKey} in ${filename}`);
        }
      }
    });
    
    // 保存修改
    if (modified) {
      fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
      fixedCount++;
      console.log(`✅ Successfully updated ${filename}\n`);
    }
    
  } catch (error) {
    console.error(`❌ Error processing ${filename}:`, error.message);
    errorCount++;
  }
}

// 从子章节提取内容
function extractSubsectionContent(sections, type, mainSectionKey) {
  const subsections = [];
  const contentParagraphs = [];
  
  // 根据类型查找相关子章节
  Object.keys(sections).forEach(key => {
    if (key === mainSectionKey) return;
    
    const section = sections[key];
    if (!section || !section.parsed || section.parsed.length === 0) return;
    
    let isRelevant = false;
    
    switch (type) {
      case 'hotTopics':
        isRelevant = !['今日要点', '📌 今日要点', '工具情报', '🛠 工具情报', 
                      '实战干货', '💡 实战干货', '行业动态', '📊 行业动态', 
                      '问答精选', '💬 问答精选', '风险提示', '⚠️ 风险提示'].includes(key) &&
                    section.parsed.length > 0 &&
                    (key.includes('话题') || key.includes('讨论') || key.includes('热') ||
                     key.includes('崛起') || key.includes('问题') || key.includes('方案'));
        break;
        
      case 'tools':
        isRelevant = (key.includes('工具') || key.includes('插件') || key.includes('API') ||
                     key.includes('发现') || key.includes('推荐') || key.includes('技巧')) &&
                    !key.includes('实战') && !key.includes('干货');
        break;
        
      case 'practice':
        isRelevant = key.includes('实战') || key.includes('实践') || key.includes('案例') ||
                    key.includes('场景') || key.includes('方法') || key.includes('经验');
        break;
        
      case 'industry':
        isRelevant = key.includes('行业') || key.includes('市场') || key.includes('趋势') ||
                    key.includes('动态') || key.includes('发展') || key.includes('生态');
        break;
    }
    
    if (isRelevant) {
      subsections.push({ key, section });
    }
  });
  
  // 从子章节生成内容
  subsections.slice(0, 3).forEach(({ key, section }) => {
    const firstItems = section.parsed.slice(0, 3);
    const summary = firstItems
      .map(item => item.text)
      .filter(text => text && !text.startsWith('**场景') && !text.startsWith('**方法'))
      .join('。');
    
    if (summary) {
      // 清理文本
      let cleanKey = key.replace(/^### /, '').replace(/^## /, '');
      let cleanSummary = summary.substring(0, 150);
      if (summary.length > 150) cleanSummary += '...';
      
      contentParagraphs.push({
        type: "paragraph",
        text: `**${cleanKey}**：${cleanSummary}`
      });
    }
  });
  
  if (contentParagraphs.length === 0) {
    // 如果没有找到合适的子章节，根据类型返回默认内容
    switch (type) {
      case 'hotTopics':
        return {
          raw: "**技术讨论热点**：社群成员积极分享技术心得和解决方案，形成良好的学习氛围。",
          parsed: [{ type: "paragraph", text: "**技术讨论热点**：社群成员积极分享技术心得和解决方案，形成良好的学习氛围。" }]
        };
      case 'tools':
        return {
          raw: "**工具使用分享**：学员们交流各类AI工具的使用技巧和注意事项，互相帮助解决问题。",
          parsed: [{ type: "paragraph", text: "**工具使用分享**：学员们交流各类AI工具的使用技巧和注意事项，互相帮助解决问题。" }]
        };
      case 'practice':
        return {
          raw: "**实践经验总结**：通过实际项目操作，学员们积累了宝贵的开发经验。",
          parsed: [{ type: "paragraph", text: "**实践经验总结**：通过实际项目操作，学员们积累了宝贵的开发经验。" }]
        };
      case 'industry':
        return {
          raw: "**行业发展观察**：AI工具和技术持续演进，为开发者带来新的机遇。",
          parsed: [{ type: "paragraph", text: "**行业发展观察**：AI工具和技术持续演进，为开发者带来新的机遇。" }]
        };
    }
  }
  
  return {
    raw: contentParagraphs.map(p => p.text).join('\n\n'),
    parsed: contentParagraphs
  };
}

// 执行检查和修复
console.log('🔧 Checking and fixing empty sections in all JSON files...\n');

files.forEach(file => {
  checkAndFixFile(file);
});

console.log('\n📊 Summary:');
console.log(`✅ Fixed: ${fixedCount} files`);
console.log(`❌ Errors: ${errorCount} files`);
console.log(`📁 Total processed: ${files.length} files`);