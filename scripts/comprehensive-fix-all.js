const fs = require('fs');
const path = require('path');

// 综合修复所有数据问题
function comprehensiveFixAll() {
  const dataDir = path.join(__dirname, '../data');
  const files = fs.readdirSync(dataDir).filter(file => file.endsWith('.json') && file !== 'index.json');
  
  console.log(`开始综合修复 ${files.length} 个文件...\n`);
  
  let fixedCount = 0;
  let errorCount = 0;
  const fixedFiles = [];
  
  files.forEach(file => {
    const filePath = path.join(dataDir, file);
    const date = file.replace('.json', '');
    
    try {
      // 备份原文件
      const backupPath = filePath + '.backup-comprehensive-fix-2';
      if (!fs.existsSync(backupPath)) {
        fs.copyFileSync(filePath, backupPath);
      }
      
      const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
      let modified = false;
      
      // 1. 修复实战经验数据结构
      if (data.sections && data.sections['实战经验']) {
        const practice = data.sections['实战经验'];
        
        // 如果没有parsed数据，或parsed数据不正确
        if (!practice.parsed || !Array.isArray(practice.parsed) || 
            (practice.parsed.length > 0 && practice.parsed.every(item => item.type === 'text' || !item.cases))) {
          
          // 重新解析实战经验数据
          if (practice.raw) {
            const newParsed = parsePracticeDataComprehensive(practice.raw);
            if (newParsed.length > 0) {
              practice.parsed = newParsed;
              modified = true;
              console.log(`✅ 修复 ${date} 的实战经验数据结构`);
            }
          }
        }
      }
      
      // 2. 修复今日热点 TOP 3 内容格式
      if (data.sections && data.sections['今日热点 TOP 3']) {
        const hotTopics = data.sections['今日热点 TOP 3'];
        
        // 如果没有parsed数据，从raw数据解析
        if (!hotTopics.parsed && hotTopics.raw) {
          hotTopics.parsed = parseHotTopicsFromRaw(hotTopics.raw);
          modified = true;
          console.log(`✅ 为 ${date} 创建今日热点parsed数据`);
        }
        
        // 修复内容格式
        if (hotTopics.parsed && Array.isArray(hotTopics.parsed)) {
          hotTopics.parsed.forEach((topic, index) => {
            // 确保标题和内容不重复
            if (topic.title && topic.content && topic.content.startsWith(topic.title)) {
              topic.content = topic.content.substring(topic.title.length).trim();
              modified = true;
            }
            
            // 确保内容有正确的换行
            if (topic.content && topic.content.includes('核心内容：') && !topic.content.includes('\n')) {
              topic.content = topic.content
                .replace(/\s*核心内容：/g, '\n核心内容：')
                .replace(/\s*关键数据：/g, '\n关键数据：')
                .replace(/\s*重要观点：/g, '\n重要观点：')
                .replace(/\s*生效时间：/g, '\n生效时间：')
                .replace(/\s*影响范围：/g, '\n影响范围：')
                .trim();
              modified = true;
            }
          });
          
          if (modified) {
            console.log(`✅ 修复 ${date} 的今日热点内容格式`);
          }
        }
      }
      
      // 保存修改后的文件
      if (modified) {
        fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
        fixedCount++;
        fixedFiles.push(date);
      }
      
    } catch (error) {
      console.error(`❌ 修复 ${date} 时出错:`, error.message);
      errorCount++;
    }
  });
  
  console.log(`\n综合修复完成！`);
  console.log(`✅ 成功修复: ${fixedCount} 个文件`);
  console.log(`❌ 修复失败: ${errorCount} 个文件`);
  
  if (fixedFiles.length > 0) {
    console.log(`\n修复的文件列表:`);
    console.log(fixedFiles.join(', '));
  }
}

// 综合解析实战经验数据
function parsePracticeDataComprehensive(raw) {
  if (!raw || !raw.trim()) return [];
  
  const result = [];
  
  // 尝试多种解析方式
  
  // 方式1：按明确的标题分割
  if (raw.includes('技术实践') || raw.includes('商业案例')) {
    const sections = raw.split(/(?=技术实践|商业案例|实践案例|项目实践)/).filter(s => s.trim());
    
    sections.forEach(sectionText => {
      const lines = sectionText.split('\n').filter(line => line.trim());
      if (lines.length === 0) return;
      
      const sectionTitle = lines[0].trim();
      const cases = [];
      let currentCase = null;
      
      for (let i = 1; i < lines.length; i++) {
        const line = lines[i].trim();
        
        if (line.match(/^案例名称[:：]|^项目\/产品[:：]|^案例[:：]|^名称[:：]/)) {
          if (currentCase) cases.push(currentCase);
          currentCase = {
            title: line.replace(/^[^：:]+[:：]\s*/, '').trim(),
            method: '',
            insight: '',
            source: null
          };
        } else if (currentCase) {
          if (line.match(/^实现方法[:：]|^方法[:：]/)) {
            currentCase.method = line.replace(/^[^：:]+[:：]\s*/, '').trim();
          } else if (line.match(/^可复用经验[:：]|^可借鉴点[:：]|^经验[:：]/)) {
            currentCase.insight = line.replace(/^[^：:]+[:：]\s*/, '').trim();
          } else if (line.match(/^关键数据[:：]/)) {
            currentCase.data = line.replace(/^[^：:]+[:：]\s*/, '').trim();
          } else if (line.match(/^成功要素[:：]/)) {
            currentCase.factors = line.replace(/^[^：:]+[:：]\s*/, '').trim();
          } else if (line.match(/^关键资源[:：]/)) {
            currentCase.resource = line.replace(/^[^：:]+[:：]\s*/, '').trim();
          }
        }
      }
      
      if (currentCase) cases.push(currentCase);
      
      if (cases.length > 0) {
        result.push({
          type: 'section',
          title: sectionTitle,
          cases: cases
        });
      }
    });
  }
  
  // 方式2：如果没有找到明确的结构，尝试其他方式
  if (result.length === 0) {
    // 尝试按双换行分割段落
    const paragraphs = raw.split('\n\n').filter(p => p.trim() && p.length > 30);
    
    if (paragraphs.length > 0) {
      const cases = [];
      
      paragraphs.forEach((para, index) => {
        const lines = para.split('\n').filter(l => l.trim());
        if (lines.length > 0) {
          // 检查是否包含关键词
          const hasKeywords = para.includes('实现') || para.includes('方法') || 
                            para.includes('经验') || para.includes('案例');
          
          if (hasKeywords || para.length > 50) {
            cases.push({
              title: lines[0].length < 50 ? lines[0] : `实践案例 ${index + 1}`,
              method: para.trim(),
              insight: '',
              source: null
            });
          }
        }
      });
      
      if (cases.length > 0) {
        result.push({
          type: 'section',
          title: '实战经验',
          cases: cases
        });
      }
    }
  }
  
  // 如果还是没有结果，创建一个默认的
  if (result.length === 0 && raw.length > 50) {
    result.push({
      type: 'section',
      title: '实战经验',
      cases: [{
        title: '实践分享',
        method: raw.trim(),
        insight: '',
        source: null
      }]
    });
  }
  
  return result;
}

// 从原始文本解析热点数据
function parseHotTopicsFromRaw(raw) {
  const topics = [];
  
  // 按双换行分割主要段落
  const sections = raw.split(/\n\n+/).filter(s => s.trim());
  
  sections.forEach(section => {
    const lines = section.split('\n').filter(line => line.trim());
    if (lines.length === 0) return;
    
    const firstLine = lines[0];
    // 检测是否是热点标题（没有缩进且不包含结构化关键词）
    if (!firstLine.startsWith(' ') && !firstLine.startsWith('\t') && 
        !firstLine.includes('核心内容：') && !firstLine.includes('关键数据：') && 
        !firstLine.includes('重要观点：') && !firstLine.includes('：')) {
      
      // 将剩余行组合为内容
      const content = lines.slice(1).join('\n').trim();
      
      topics.push({
        title: firstLine.trim(),
        content: content || section.trim(),
        source: null
      });
    }
  });
  
  // 如果没有解析到热点，尝试其他方式
  if (topics.length === 0) {
    // 尝试按Q1、Q2、Q3分割
    const qMatches = raw.match(/Q[1-3][:：][^Q]*/g);
    if (qMatches) {
      qMatches.forEach(match => {
        const parts = match.split(/[:：]/, 2);
        if (parts.length === 2) {
          topics.push({
            title: parts[1].split('\n')[0].trim(),
            content: parts[1].trim(),
            source: null
          });
        }
      });
    }
  }
  
  // 确保只返回前3个热点
  return topics.slice(0, 3);
}

// 执行综合修复
comprehensiveFixAll();