const fs = require('fs');
const path = require('path');

// 检查所有日期的数据问题
function checkAllDataIssues() {
  const dataDir = path.join(__dirname, '../data');
  const files = fs.readdirSync(dataDir).filter(file => file.endsWith('.json') && file !== 'index.json');
  
  const issues = {
    hotTopicsIssues: [],
    practiceIssues: [],
    otherIssues: []
  };
  
  files.forEach(file => {
    const filePath = path.join(dataDir, file);
    try {
      const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
      const date = data.date || file.replace('.json', '');
      
      // 检查今日热点 TOP 3
      if (data.sections && data.sections['今日热点 TOP 3']) {
        const hotTopics = data.sections['今日热点 TOP 3'];
        if (hotTopics.parsed && Array.isArray(hotTopics.parsed)) {
          hotTopics.parsed.forEach((topic, index) => {
            // 检查标题和内容是否重复
            if (topic.title && topic.content) {
              // 检查content是否以title开头（表示重复）
              if (topic.content.startsWith(topic.title)) {
                issues.hotTopicsIssues.push({
                  date,
                  issue: `热点${index + 1}标题和内容重复`,
                  title: topic.title
                });
              }
              // 检查content是否缺少换行符
              if (topic.content.includes('核心内容：') && !topic.content.includes('\n')) {
                issues.hotTopicsIssues.push({
                  date,
                  issue: `热点${index + 1}内容缺少换行符`,
                  title: topic.title
                });
              }
            }
          });
        }
      }
      
      // 检查实战经验
      if (data.sections && data.sections['实战经验']) {
        const practice = data.sections['实战经验'];
        if (practice.parsed && Array.isArray(practice.parsed)) {
          let hasValidCases = false;
          practice.parsed.forEach(section => {
            if (section.type === 'section' && section.cases && section.cases.length > 0) {
              hasValidCases = true;
              // 检查每个案例是否有必要字段
              section.cases.forEach(caseItem => {
                if (!caseItem.title || (!caseItem.method && !caseItem.insight)) {
                  issues.practiceIssues.push({
                    date,
                    issue: '案例缺少关键字段',
                    section: section.title,
                    caseTitle: caseItem.title || '未知'
                  });
                }
              });
            }
          });
          
          if (!hasValidCases && practice.parsed.length > 0) {
            issues.practiceIssues.push({
              date,
              issue: '实战经验数据结构不正确，缺少cases字段'
            });
          }
        }
      }
      
    } catch (error) {
      issues.otherIssues.push({
        date: file,
        error: error.message
      });
    }
  });
  
  // 输出检查结果
  console.log('=== 数据问题检查报告 ===\n');
  
  console.log(`检查了 ${files.length} 个文件\n`);
  
  if (issues.hotTopicsIssues.length > 0) {
    console.log(`🔥 今日热点问题 (${issues.hotTopicsIssues.length} 个):`);
    issues.hotTopicsIssues.forEach(issue => {
      console.log(`  - ${issue.date}: ${issue.issue}`);
    });
    console.log('');
  }
  
  if (issues.practiceIssues.length > 0) {
    console.log(`💡 实战经验问题 (${issues.practiceIssues.length} 个):`);
    issues.practiceIssues.forEach(issue => {
      console.log(`  - ${issue.date}: ${issue.issue}`);
    });
    console.log('');
  }
  
  if (issues.otherIssues.length > 0) {
    console.log(`❌ 其他错误 (${issues.otherIssues.length} 个):`);
    issues.otherIssues.forEach(issue => {
      console.log(`  - ${issue.date}: ${issue.error}`);
    });
    console.log('');
  }
  
  // 生成需要修复的日期列表
  const datesToFix = new Set();
  issues.hotTopicsIssues.forEach(issue => datesToFix.add(issue.date));
  issues.practiceIssues.forEach(issue => datesToFix.add(issue.date));
  
  if (datesToFix.size > 0) {
    console.log(`\n需要修复的日期 (${datesToFix.size} 个):`);
    console.log(Array.from(datesToFix).sort().join(', '));
  } else {
    console.log('\n✅ 没有发现需要修复的问题！');
  }
  
  return {
    issues,
    datesToFix: Array.from(datesToFix)
  };
}

// 执行检查
const result = checkAllDataIssues();

// 保存检查结果
fs.writeFileSync(
  path.join(__dirname, 'data-issues-report.json'),
  JSON.stringify(result, null, 2),
  'utf8'
);

console.log('\n检查结果已保存到 scripts/data-issues-report.json');