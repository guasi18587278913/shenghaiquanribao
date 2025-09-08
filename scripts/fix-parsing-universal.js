const fs = require('fs');
const path = require('path');

console.log('🔧 通用解析修复脚本启动...');

// 通用解析函数
function parseHotTopics(raw) {
  if (!raw.trim()) return [];
  
  const lines = raw.split('\n').filter(line => line.trim());
  const topics = [];
  let currentTopic = null;
  
  for (const line of lines) {
    const trimmed = line.trim();
    
    // 检测新话题（Q1:, Q2:, 或者标题格式）
    if (trimmed.match(/^Q[1-9]:|^\*\*.*\*\*|^[1-9]\..*:|^#+ /)) {
      if (currentTopic) {
        topics.push(currentTopic);
      }
      
      const title = trimmed
        .replace(/^Q[1-9]:\s*/, '')
        .replace(/^\*\*(.+)\*\*/, '$1')
        .replace(/^[1-9]\.\s*/, '')
        .replace(/^#+\s*/, '');
        
      currentTopic = {
        title: title,
        content: '',
        source: null
      };
    } else if (currentTopic && trimmed) {
      currentTopic.content += (currentTopic.content ? '\n' : '') + trimmed;
    }
  }
  
  if (currentTopic) {
    topics.push(currentTopic);
  }
  
  return topics;
}

function parseToolNews(raw) {
  if (!raw.trim()) return [];
  
  const lines = raw.split('\n').filter(line => line.trim());
  const items = [];
  let currentTopic = null;
  let currentItems = [];
  
  for (const line of lines) {
    const trimmed = line.trim();
    
    // 检测章节标题
    if (trimmed.startsWith('##') || (trimmed.includes('工具') && trimmed.length < 30)) {
      if (currentTopic && currentItems.length > 0) {
        items.push({
          type: "topic",
          title: currentTopic,
          items: currentItems,
          source: null
        });
      }
      
      currentTopic = trimmed.replace(/^#+\s*/, '');
      currentItems = [];
    } 
    // 检测工具名称
    else if (trimmed.startsWith('###') || trimmed.includes(' - ') || trimmed.match(/^\*\*.*\*\*/)) {
      if (currentTopic && currentItems.length > 0) {
        items.push({
          type: "topic", 
          title: currentTopic,
          items: currentItems,
          source: null
        });
      }
      
      currentTopic = trimmed
        .replace(/^#+\s*/, '')
        .replace(/^\*\*(.+)\*\*/, '$1');
      currentItems = [];
    }
    // 检测列表项
    else if (trimmed.startsWith('-') || trimmed.startsWith('•')) {
      if (!currentTopic) {
        currentTopic = "新工具/新功能";
      }
      
      currentItems.push({
        type: "list",
        prefix: "-",
        text: trimmed.replace(/^[-•]\s*/, ''),
        source: null
      });
    }
  }
  
  if (currentTopic) {
    items.push({
      type: "topic",
      title: currentTopic,
      items: currentItems,
      source: null
    });
  }
  
  return items;
}

function parseQA(raw) {
  if (!raw.trim()) return [];
  
  const lines = raw.split('\n').filter(line => line.trim());
  const qas = [];
  let currentQ = null;
  let currentA = '';
  
  for (const line of lines) {
    const trimmed = line.trim();
    
    if (trimmed.match(/^Q[1-9]?[:：]/)) {
      if (currentQ && currentA) {
        qas.push({
          question: currentQ,
          answer: currentA.trim(),
          source: null
        });
      }
      
      currentQ = trimmed.replace(/^Q[1-9]?[:：]\s*/, '');
      currentA = '';
    } else if (trimmed.match(/^A[:：]/)) {
      currentA = trimmed.replace(/^A[:：]\s*/, '');
    } else if (currentQ && trimmed) {
      if (currentA) {
        currentA += '\n' + trimmed;
      } else {
        currentA = trimmed;
      }
    }
  }
  
  if (currentQ && currentA) {
    qas.push({
      question: currentQ,
      answer: currentA.trim(),
      source: null
    });
  }
  
  return qas;
}

function parseRiskWarning(raw) {
  if (!raw.trim()) return [];
  
  const lines = raw.split('\n').filter(line => line.trim());
  let riskType = '';
  let description = '';
  let suggestions = [];
  
  for (const line of lines) {
    const trimmed = line.trim();
    
    if (trimmed.includes('风险类型') || trimmed.includes('类型')) {
      riskType = trimmed.split(/[:：]/)[1]?.trim() || trimmed;
    } else if (trimmed.includes('影响范围') || trimmed.includes('范围')) {
      description = trimmed.split(/[:：]/)[1]?.trim() || trimmed;
    } else if (trimmed.includes('应对建议') || trimmed.includes('建议')) {
      // 开始收集建议
      continue;
    } else if (trimmed.startsWith('-') || trimmed.startsWith('•')) {
      suggestions.push(trimmed.replace(/^[-•]\s*/, ''));
    } else if (trimmed && !trimmed.includes(':') && !trimmed.includes('：')) {
      if (suggestions.length === 0) {
        suggestions.push(trimmed);
      } else {
        suggestions[suggestions.length - 1] += ' ' + trimmed;
      }
    }
  }
  
  if (riskType || description || suggestions.length > 0) {
    return [{
      type: "warning",
      level: "中风险",
      title: riskType || "风险提醒",
      description: description || "请注意相关风险",
      suggestions: suggestions,
      source: {
        name: "社区风险提示",
        url: null
      }
    }];
  }
  
  return [];
}

// 修复所有JSON文件的parsed字段
function fixAllParsedFields() {
  const dataDir = path.join(__dirname, '..', 'data');
  const files = fs.readdirSync(dataDir).filter(f => f.endsWith('.json'));
  
  console.log(`📂 找到 ${files.length} 个JSON文件`);
  
  for (const filename of files) {
    const filePath = path.join(dataDir, filename);
    console.log(`🔄 处理: ${filename}`);
    
    try {
      const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
      let updated = false;
      
      // 修复今日热点 TOP 3
      if (data.sections['今日热点 TOP 3'] && Array.isArray(data.sections['今日热点 TOP 3'].parsed) && data.sections['今日热点 TOP 3'].parsed.length === 0) {
        const parsed = parseHotTopics(data.sections['今日热点 TOP 3'].raw);
        if (parsed.length > 0) {
          data.sections['今日热点 TOP 3'].parsed = parsed;
          updated = true;
          console.log(`  ✅ 修复了今日热点 (${parsed.length}条)`);
        }
      }
      
      // 修复工具动态
      if (data.sections['工具动态'] && Array.isArray(data.sections['工具动态'].parsed) && data.sections['工具动态'].parsed.length === 0) {
        const parsed = parseToolNews(data.sections['工具动态'].raw);
        if (parsed.length > 0) {
          data.sections['工具动态'].parsed = parsed;
          updated = true;
          console.log(`  ✅ 修复了工具动态 (${parsed.length}项)`);
        }
      }
      
      // 修复热门问答
      if (data.sections['热门问答'] && Array.isArray(data.sections['热门问答'].parsed) && data.sections['热门问答'].parsed.length === 0) {
        const parsed = parseQA(data.sections['热门问答'].raw);
        if (parsed.length > 0) {
          data.sections['热门问答'].parsed = parsed;
          updated = true;
          console.log(`  ✅ 修复了热门问答 (${parsed.length}条)`);
        }
      }
      
      // 修复风险提醒
      if (data.sections['风险提醒'] && Array.isArray(data.sections['风险提醒'].parsed) && data.sections['风险提醒'].parsed.length === 0) {
        const parsed = parseRiskWarning(data.sections['风险提醒'].raw);
        if (parsed.length > 0) {
          data.sections['风险提醒'].parsed = parsed;
          updated = true;
          console.log(`  ✅ 修复了风险提醒 (${parsed.length}条)`);
        }
      }
      
      if (updated) {
        fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
        console.log(`  💾 已保存更新`);
      } else {
        console.log(`  ⏭️  无需更新`);
      }
      
    } catch (error) {
      console.error(`❌ 处理 ${filename} 时出错:`, error.message);
    }
  }
}

// 执行修复
fixAllParsedFields();

console.log('🎉 通用解析修复完成！');