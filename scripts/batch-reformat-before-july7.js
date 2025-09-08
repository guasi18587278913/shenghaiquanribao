const fs = require('fs');
const path = require('path');

console.log('开始批量整理7月7日之前的日报为标准7板块格式...');

// 标准7个章节
const STANDARD_SECTIONS = [
  '📌 今日要点',
  '🔥 热门话题', 
  '🛠 工具情报',
  '💡 实战干货',
  '📊 行业动态',
  '💬 问答精选',
  '⚠️ 风险提示'
];

// 章节映射规则
const SECTION_MAPPING = {
  // 今日要点映射
  '今日要点': '📌 今日要点',
  '📌 今日要点': '📌 今日要点',
  
  // 热门话题映射
  '热门话题': '🔥 热门话题',
  '🔥 热门话题': '🔥 热门话题',
  '🔥 热门话题（TOP 3）': '🔥 热门话题',
  
  // 工具情报映射
  '工具情报': '🛠 工具情报',
  '🛠 工具情报': '🛠 工具情报',
  '🛠️ 工具动态': '🛠 工具情报',
  
  // 实战干货映射
  '实战干货': '💡 实战干货',
  '💡 实战干货': '💡 实战干货',
  
  // 行业动态映射
  '行业动态': '📊 行业动态',
  '📊 行业动态': '📊 行业动态',
  
  // 问答精选映射
  '问答精选': '💬 问答精选',
  '💬 问答精选': '💬 问答精选',
  '💰 价格情报站': '💬 问答精选', // 价格信息归入问答
  
  // 风险提示映射
  '风险提示': '⚠️ 风险提示',
  '⚠️ 风险提示': '⚠️ 风险提示',
  '🚨 风险提醒': '⚠️ 风险提示'
};

// 智能内容重组函数
function reorganizeContent(originalData) {
  const sections = originalData.sections || {};
  const newSections = {};
  
  // 初始化所有标准章节
  STANDARD_SECTIONS.forEach(section => {
    newSections[section] = {
      raw: '',
      parsed: []
    };
  });
  
  // 处理映射的章节
  Object.keys(sections).forEach(key => {
    const section = sections[key];
    if (!section || (!section.raw && (!section.parsed || section.parsed.length === 0))) {
      return; // 跳过空章节
    }
    
    // 查找映射
    const mappedSection = SECTION_MAPPING[key];
    if (mappedSection) {
      // 直接映射
      if (newSections[mappedSection].raw) {
        newSections[mappedSection].raw += '\n\n' + (section.raw || '');
      } else {
        newSections[mappedSection].raw = section.raw || '';
      }
      if (section.parsed && section.parsed.length > 0) {
        newSections[mappedSection].parsed = newSections[mappedSection].parsed.concat(section.parsed);
      }
    } else {
      // 智能归类
      const lowerKey = key.toLowerCase();
      
      if (lowerKey.includes('工具') || lowerKey.includes('api') || lowerKey.includes('服务') || 
          lowerKey.includes('平台') || lowerKey.includes('推荐') || lowerKey.includes('发现')) {
        // 归入工具情报
        if (newSections['🛠 工具情报'].raw) {
          newSections['🛠 工具情报'].raw += '\n\n' + key + '\n' + (section.raw || '');
        } else {
          newSections['🛠 工具情报'].raw = key + '\n' + (section.raw || '');
        }
        if (section.parsed && section.parsed.length > 0) {
          newSections['🛠 工具情报'].parsed = newSections['🛠 工具情报'].parsed.concat(section.parsed);
        }
      } else if (lowerKey.includes('实战') || lowerKey.includes('技巧') || lowerKey.includes('方法') || 
                 lowerKey.includes('实践') || lowerKey.includes('指南') || lowerKey.includes('经验')) {
        // 归入实战干货
        if (newSections['💡 实战干货'].raw) {
          newSections['💡 实战干货'].raw += '\n\n' + key + '\n' + (section.raw || '');
        } else {
          newSections['💡 实战干货'].raw = key + '\n' + (section.raw || '');
        }
        if (section.parsed && section.parsed.length > 0) {
          newSections['💡 实战干货'].parsed = newSections['💡 实战干货'].parsed.concat(section.parsed);
        }
      } else if (lowerKey.includes('行业') || lowerKey.includes('动态') || lowerKey.includes('趋势') || 
                 lowerKey.includes('生态') || lowerKey.includes('市场')) {
        // 归入行业动态
        if (newSections['📊 行业动态'].raw) {
          newSections['📊 行业动态'].raw += '\n\n' + key + '\n' + (section.raw || '');
        } else {
          newSections['📊 行业动态'].raw = key + '\n' + (section.raw || '');
        }
        if (section.parsed && section.parsed.length > 0) {
          newSections['📊 行业动态'].parsed = newSections['📊 行业动态'].parsed.concat(section.parsed);
        }
      } else if (lowerKey.includes('问答') || lowerKey.includes('价格') || lowerKey.includes('q') || 
                 key.includes('Q') || key.includes('A')) {
        // 归入问答精选
        if (newSections['💬 问答精选'].raw) {
          newSections['💬 问答精选'].raw += '\n\n' + key + '\n' + (section.raw || '');
        } else {
          newSections['💬 问答精选'].raw = key + '\n' + (section.raw || '');
        }
        if (section.parsed && section.parsed.length > 0) {
          newSections['💬 问答精选'].parsed = newSections['💬 问答精选'].parsed.concat(section.parsed);
        }
      } else {
        // 默认归入热门话题
        if (newSections['🔥 热门话题'].raw) {
          newSections['🔥 热门话题'].raw += '\n\n' + key + '\n' + (section.raw || '');
        } else {
          newSections['🔥 热门话题'].raw = key + '\n' + (section.raw || '');
        }
        if (section.parsed && section.parsed.length > 0) {
          newSections['🔥 热门话题'].parsed = newSections['🔥 热门话题'].parsed.concat(section.parsed);
        }
      }
    }
  });
  
  // 如果风险提示为空，创建基本内容
  if (!newSections['⚠️ 风险提示'].raw && newSections['⚠️ 风险提示'].parsed.length === 0) {
    newSections['⚠️ 风险提示'] = {
      raw: '风险类型：工具依赖风险\n影响范围：过度依赖AI工具可能影响基础编程能力\n应对建议：保持传统编程技能的训练，合理使用AI辅助工具',
      parsed: [
        {
          type: 'text',
          text: '风险类型：工具依赖风险',
          source: null
        },
        {
          type: 'paragraph', 
          text: '影响范围：过度依赖AI工具可能影响基础编程能力',
          source: null
        },
        {
          type: 'paragraph',
          text: '应对建议：保持传统编程技能的训练，合理使用AI辅助工具',
          source: null
        }
      ]
    };
  }
  
  return newSections;
}

// 获取需要处理的文件
function getFilesToProcess() {
  const dataDir = path.join(__dirname, '../data');
  return fs.readdirSync(dataDir)
    .filter(file => file.endsWith('.json') && !file.includes('backup'))
    .filter(file => {
      const match = file.match(/(\d{4}-\d{2}-\d{2})\.json/);
      if (match) {
        const date = match[1];
        return date < '2025-07-07';
      }
      return false;
    })
    .sort();
}

// 处理单个文件
function processFile(filename) {
  console.log(`\n处理文件: ${filename}`);
  
  const filePath = path.join(__dirname, '../data', filename);
  const backupPath = path.join(__dirname, '../data', filename.replace('.json', '.json.backup'));
  
  try {
    // 读取原文件
    const originalData = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    
    // 创建备份
    fs.writeFileSync(backupPath, JSON.stringify(originalData, null, 2));
    console.log(`  ✅ 创建备份: ${filename}.backup`);
    
    // 重组内容
    const newSections = reorganizeContent(originalData);
    
    // 生成新数据结构
    const reformattedData = {
      date: originalData.date,
      dayOfWeek: originalData.dayOfWeek || getWeekDay(originalData.date),
      title: originalData.title || 'AI日报',
      summary: originalData.summary || originalData.description || `${originalData.date}AI日报内容摘要`,
      highlights: originalData.highlights || generateHighlights(newSections),
      sections: newSections,
      source: originalData.source || '原始文档',
      originalFile: originalData.originalFile || `${originalData.date}.md`
    };
    
    // 写入新文件
    fs.writeFileSync(filePath, JSON.stringify(reformattedData, null, 2));
    console.log(`  ✅ 重新格式化完成`);
    
    return true;
  } catch (error) {
    console.log(`  ❌ 处理失败: ${error.message}`);
    return false;
  }
}

// 生成周几
function getWeekDay(dateStr) {
  const date = new Date(dateStr);
  const weekDays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
  return weekDays[date.getDay()];
}

// 从内容生成highlights
function generateHighlights(sections) {
  const highlights = [];
  const todaySection = sections['📌 今日要点'];
  
  if (todaySection && todaySection.parsed && todaySection.parsed.length > 0) {
    todaySection.parsed.slice(0, 3).forEach(item => {
      if (item.text) {
        let text = item.text.replace(/\*\*(.*?)\*\*/g, '$1'); // 移除粗体标记
        if (text.length > 50) text = text.substring(0, 47) + '...';
        highlights.push(text);
      }
    });
  }
  
  if (highlights.length === 0) {
    highlights.push('AI工具使用技巧分享', '社区活跃度提升', '技术问题解决方案');
  }
  
  return highlights;
}

// 主函数
function main() {
  const files = getFilesToProcess();
  console.log(`找到 ${files.length} 个需要处理的文件`);
  
  let successCount = 0;
  let failCount = 0;
  
  files.forEach(file => {
    if (processFile(file)) {
      successCount++;
    } else {
      failCount++;
    }
  });
  
  console.log(`\n批量处理完成!`);
  console.log(`✅ 成功: ${successCount} 个文件`);
  console.log(`❌ 失败: ${failCount} 个文件`);
  console.log(`\n所有文件现在都应该符合标准7板块格式:`);
  STANDARD_SECTIONS.forEach((section, index) => {
    console.log(`${index + 1}. ${section}`);
  });
}

// 执行
main();