const fs = require('fs');
const path = require('path');

// 批量修复所有数据问题
function fixAllDataIssues() {
  const dataDir = path.join(__dirname, '../data');
  const reportPath = path.join(__dirname, 'data-issues-report.json');
  
  // 读取问题报告
  let datesToFix = [];
  try {
    const report = JSON.parse(fs.readFileSync(reportPath, 'utf8'));
    datesToFix = report.datesToFix || [];
  } catch (error) {
    console.error('无法读取问题报告，将检查所有文件');
    const files = fs.readdirSync(dataDir).filter(file => file.endsWith('.json') && file !== 'index.json');
    datesToFix = files.map(f => f.replace('.json', ''));
  }
  
  console.log(`准备修复 ${datesToFix.length} 个文件的数据问题\n`);
  
  let fixedCount = 0;
  let errorCount = 0;
  
  datesToFix.forEach(date => {
    const filePath = path.join(dataDir, `${date}.json`);
    
    try {
      // 备份原文件
      const backupPath = filePath + '.backup-comprehensive-fix';
      if (!fs.existsSync(backupPath)) {
        fs.copyFileSync(filePath, backupPath);
      }
      
      const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
      let modified = false;
      
      // 修复实战经验数据结构
      if (data.sections && data.sections['实战经验']) {
        const practice = data.sections['实战经验'];
        
        // 如果有parsed数据但结构不正确
        if (practice.parsed && Array.isArray(practice.parsed)) {
          const needsFix = practice.parsed.some(item => 
            item.type === 'text' || !item.type || (item.type === 'section' && !item.cases)
          );
          
          if (needsFix) {
            // 重新解析实战经验数据
            const newParsed = parsePracticeData(practice.raw);
            if (newParsed.length > 0) {
              practice.parsed = newParsed;
              modified = true;
              console.log(`✅ 修复 ${date} 的实战经验数据结构`);
            }
          }
        } else if (practice.raw && !practice.parsed) {
          // 如果只有raw数据，创建parsed数据
          const newParsed = parsePracticeData(practice.raw);
          if (newParsed.length > 0) {
            practice.parsed = newParsed;
            modified = true;
            console.log(`✅ 为 ${date} 创建实战经验parsed数据`);
          }
        }
      }
      
      // 修复今日热点内容格式（确保有换行符）
      if (data.sections && data.sections['今日热点 TOP 3']) {
        const hotTopics = data.sections['今日热点 TOP 3'];
        if (hotTopics.parsed && Array.isArray(hotTopics.parsed)) {
          hotTopics.parsed.forEach((topic, index) => {
            if (topic.content && topic.content.includes('核心内容：') && !topic.content.includes('\n')) {
              // 在关键字前添加换行符
              topic.content = topic.content
                .replace(/\s+核心内容：/g, '\n核心内容：')
                .replace(/\s+关键数据：/g, '\n关键数据：')
                .replace(/\s+重要观点：/g, '\n重要观点：')
                .replace(/\s+生效时间：/g, '\n生效时间：')
                .replace(/\s+影响范围：/g, '\n影响范围：');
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
      }
      
    } catch (error) {
      console.error(`❌ 修复 ${date} 时出错:`, error.message);
      errorCount++;
    }
  });
  
  console.log(`\n修复完成！`);
  console.log(`✅ 成功修复: ${fixedCount} 个文件`);
  console.log(`❌ 修复失败: ${errorCount} 个文件`);
}

// 解析实战经验数据
function parsePracticeData(raw) {
  if (!raw || !raw.trim()) return [];
  
  const result = [];
  const sections = [];
  
  // 按标题分割（技术实践、商业案例等）
  const sectionMatches = raw.split(/(?=技术实践|商业案例|实践案例|项目实践)/);
  
  sectionMatches.forEach(sectionText => {
    if (!sectionText.trim()) return;
    
    const lines = sectionText.split('\n').filter(line => line.trim());
    if (lines.length === 0) return;
    
    // 获取section标题
    const sectionTitle = lines[0].trim();
    const cases = [];
    let currentCase = null;
    
    for (let i = 1; i < lines.length; i++) {
      const line = lines[i].trim();
      
      // 检测新案例的开始
      if (line.match(/^案例名称[:：]|^项目\/产品[:：]|^案例[:：]|^名称[:：]/)) {
        if (currentCase) {
          cases.push(currentCase);
        }
        currentCase = {
          title: line.replace(/^[^：:]+[:：]\s*/, '').trim(),
          method: '',
          insight: '',
          data: '',
          factors: '',
          resource: '',
          source: null
        };
      } else if (currentCase) {
        // 解析案例内容
        if (line.match(/^实现方法[:：]|^方法[:：]|^解决方案[:：]/)) {
          currentCase.method = line.replace(/^[^：:]+[:：]\s*/, '').trim();
        } else if (line.match(/^可复用经验[:：]|^可借鉴点[:：]|^经验[:：]|^启示[:：]/)) {
          currentCase.insight = line.replace(/^[^：:]+[:：]\s*/, '').trim();
        } else if (line.match(/^关键数据[:：]|^数据[:：]/)) {
          currentCase.data = line.replace(/^[^：:]+[:：]\s*/, '').trim();
        } else if (line.match(/^成功要素[:：]|^要素[:：]/)) {
          currentCase.factors = line.replace(/^[^：:]+[:：]\s*/, '').trim();
        } else if (line.match(/^关键资源[:：]|^资源[:：]/)) {
          currentCase.resource = line.replace(/^[^：:]+[:：]\s*/, '').trim();
        } else if (line.match(/^应用场景[:：]|^场景[:：]/)) {
          currentCase.scene = line.replace(/^[^：:]+[:：]\s*/, '').trim();
        } else if (line.match(/^实现效果[:：]|^效果[:：]/)) {
          currentCase.effect = line.replace(/^[^：:]+[:：]\s*/, '').trim();
        } else if (!line.startsWith('**') && !line.match(/^[#-]/)) {
          // 继续添加到最近的字段
          if (currentCase.insight && line.length > 20) {
            currentCase.insight += ' ' + line;
          } else if (currentCase.method && !currentCase.insight) {
            currentCase.method += ' ' + line;
          }
        }
      } else if (!currentCase && line.length > 30 && !line.match(/^[#*-]/)) {
        // 如果没有明确的案例结构，创建一个简单案例
        cases.push({
          title: sectionTitle === '技术实践' || sectionTitle === '商业案例' ? '实践案例' : sectionTitle,
          method: line,
          insight: '',
          source: null
        });
      }
    }
    
    // 添加最后一个案例
    if (currentCase) {
      cases.push(currentCase);
    }
    
    // 创建section对象
    if (cases.length > 0) {
      sections.push({
        type: 'section',
        title: sectionTitle,
        cases: cases
      });
    }
  });
  
  // 如果没有找到明确的section结构，尝试其他解析方式
  if (sections.length === 0) {
    // 尝试按段落解析
    const paragraphs = raw.split('\n\n').filter(p => p.trim() && p.length > 50);
    
    if (paragraphs.length > 0) {
      const cases = paragraphs.map((para, index) => {
        const lines = para.split('\n').filter(l => l.trim());
        return {
          title: `实践案例 ${index + 1}`,
          method: para.trim(),
          insight: '',
          source: null
        };
      });
      
      sections.push({
        type: 'section',
        title: '实战经验',
        cases: cases
      });
    }
  }
  
  return sections;
}

// 执行修复
fixAllDataIssues();