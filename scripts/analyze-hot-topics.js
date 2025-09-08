const fs = require('fs');
const path = require('path');

// 复制extractHotTopicsData函数的逻辑
function extractHotTopicsData(sectionData) {
  if (!sectionData) return [];
  
  const result = [];
  
  // 如果有parsed数据且格式正确，优先使用
  if (sectionData.parsed && Array.isArray(sectionData.parsed)) {
    // 检查是否有合理的热点数量（应该是3个左右，不是24个）
    if (sectionData.parsed.length <= 5) {
      const parsedTopics = sectionData.parsed.map(item => ({
        title: item.question || item.title || item.text || '热点标题',
        content: item.answer || item.text || item.description || item.title || '热点内容',
        source: item.source || null
      })).filter(topic => topic.title && topic.content);
      
      // 如果解析出的热点数量合理，直接返回
      if (parsedTopics.length > 0) {
        return parsedTopics;
      }
    }
  }
  
  // 使用raw数据，按照Q1、Q2、Q3等结构智能分割
  if (sectionData.raw) {
    const rawContent = sectionData.raw.trim();
    
    // 按照Q1:、Q2:、Q3:等标识符分割
    let topics = [];
    
    // 查找Q1:、Q2:、Q3:等模式
    const qPattern = /Q\d+[:：]/g;
    const matches = [...rawContent.matchAll(qPattern)];
    
    if (matches.length >= 1) {
      // 按照Q模式分割
      for (let i = 0; i < matches.length; i++) {
        const startPos = matches[i].index;
        
        // 找到下一个Q开头或者特殊分隔符（如🚨、📅、🌟等emoji）的位置
        let endPos = rawContent.length;
        if (i < matches.length - 1) {
          endPos = matches[i + 1].index;
        } else {
          // 查找特殊分隔符，如emoji开头的段落
          const specialSections = rawContent.substring(startPos).match(/\n\s*[🚨📅🌟⚠️💰📊🛠💡💎💬]/);
          if (specialSections) {
            endPos = startPos + specialSections.index;
          }
        }
        
        let topicContent = rawContent.substring(startPos, endPos).trim();
        
        // 进一步清理内容，移除尾部的空行和特殊符号
        topicContent = topicContent.replace(/\n\s*\n+$/, '').trim();
        
        if (topicContent) {
          const lines = topicContent.split('\n').filter(line => line.trim());
          let title = lines[0] ? lines[0].replace(/^Q\d+[:：]\s*/, '').trim() : `热点 ${i + 1}`;
          
          // 确保title不为空
          if (!title || title.length === 0) {
            title = `热点 ${i + 1}`;
          }
          
          topics.push({
            title: title,
            content: topicContent,
            source: null
          });
        }
      }
    } else {
      // 如果没有Q模式，按照双换行分割大段落，但只取前3个
      const sections = rawContent.split(/\n\s*\n/).filter(s => s.trim() && s.length > 50);
      const limitedSections = sections.slice(0, 3);
      
      limitedSections.forEach((section, index) => {
        const lines = section.split('\n').filter(line => line.trim());
        const firstLine = lines[0] ? lines[0].trim() : `热点 ${index + 1}`;
        
        // 清理标题，移除特殊前缀
        let title = firstLine.replace(/^[^a-zA-Z\u4e00-\u9fa5]*/, '').trim();
        if (!title || title.length === 0) {
          title = `热点 ${index + 1}`;
        }
        
        topics.push({
          title: title,
          content: section.trim() || '热点内容',
          source: null
        });
      });
    }
    
    result.push(...topics);
  }
  
  // 如果仍然没有合理的结果，返回3个空的占位符
  if (result.length === 0) {
    return [
      { title: '热点 1', content: '暂无内容', source: null },
      { title: '热点 2', content: '暂无内容', source: null },
      { title: '热点 3', content: '暂无内容', source: null }
    ];
  }
  
  // 确保最多返回3个热点
  return result.slice(0, 3);
}

// 分析原始markdown文档中的热点数量
function analyzeOriginalMarkdown(date) {
  const markdownPaths = [
    path.join(process.cwd(), '历史日报整理', '原始文档', `${date}.md`),
    path.join(process.cwd(), '历史日报整理', '已整理', `${date}.md`),
    path.join(process.cwd(), 'daily', `${date}.md`)
  ];
  
  for (let mdPath of markdownPaths) {
    if (fs.existsSync(mdPath)) {
      try {
        const content = fs.readFileSync(mdPath, 'utf8');
        
        // 查找热点相关的标题
        const hotTopicsMatch = content.match(/## 今日热点.*?(?=##|$)/s);
        if (hotTopicsMatch) {
          const hotTopicsSection = hotTopicsMatch[0];
          
          // 统计Q1、Q2、Q3等模式
          const qMatches = hotTopicsSection.match(/Q\d+[:：]/g);
          if (qMatches) {
            return {
              path: mdPath,
              count: qMatches.length,
              pattern: 'Q模式',
              content: hotTopicsSection.slice(0, 500) + '...'
            };
          }
          
          // 统计### 小标题数量
          const subheadings = hotTopicsSection.match(/###\s+[^#]/g);
          if (subheadings && subheadings.length > 0) {
            return {
              path: mdPath,
              count: subheadings.length,
              pattern: '子标题模式',
              content: hotTopicsSection.slice(0, 500) + '...'
            };
          }
          
          // 统计段落数量（按双换行分割）
          const paragraphs = hotTopicsSection.split(/\n\s*\n/).filter(p => p.trim() && p.length > 50);
          if (paragraphs.length > 0) {
            return {
              path: mdPath,
              count: Math.min(paragraphs.length - 1, 3), // 减1是因为第一个是标题
              pattern: '段落模式',
              content: hotTopicsSection.slice(0, 500) + '...'
            };
          }
        }
        
        return {
          path: mdPath,
          count: 0,
          pattern: '未找到热点段落',
          content: content.slice(0, 200) + '...'
        };
      } catch (error) {
        return {
          path: mdPath,
          count: -1,
          pattern: `读取错误: ${error.message}`,
          content: ''
        };
      }
    }
  }
  
  return null;
}

async function analyzeAllHotTopics() {
  const dataDir = path.join(process.cwd(), 'data');
  const results = [];
  
  console.log('🔍 开始分析所有JSON文件的热点解析情况...\n');
  
  // 获取所有JSON文件
  const files = fs.readdirSync(dataDir)
    .filter(file => file.match(/^2025-\d{2}-\d{2}\.json$/))
    .sort();
  
  for (let file of files) {
    const date = file.replace('.json', '');
    const filePath = path.join(dataDir, file);
    
    try {
      const jsonData = JSON.parse(fs.readFileSync(filePath, 'utf8'));
      const hotTopicsSection = jsonData.sections ? jsonData.sections['今日热点 TOP 3'] : null;
      
      // 使用extractHotTopicsData函数解析热点
      const extractedTopics = extractHotTopicsData(hotTopicsSection);
      const extractedCount = extractedTopics.filter(topic => 
        topic.title !== '热点 1' && topic.title !== '热点 2' && topic.title !== '热点 3' &&
        topic.content !== '暂无内容'
      ).length;
      
      // 分析原始数据的结构
      let rawAnalysis = {
        hasParsed: hotTopicsSection?.parsed ? true : false,
        parsedCount: hotTopicsSection?.parsed ? hotTopicsSection.parsed.length : 0,
        hasRaw: hotTopicsSection?.raw ? true : false,
        rawLength: hotTopicsSection?.raw ? hotTopicsSection.raw.length : 0,
        qMatches: 0,
        paraMatches: 0
      };
      
      if (hotTopicsSection?.raw) {
        const qMatches = hotTopicsSection.raw.match(/Q\d+[:：]/g);
        rawAnalysis.qMatches = qMatches ? qMatches.length : 0;
        
        const paragraphs = hotTopicsSection.raw.split(/\n\s*\n/).filter(s => s.trim() && s.length > 50);
        rawAnalysis.paraMatches = paragraphs.length;
      }
      
      // 分析原始markdown文档
      const markdownAnalysis = analyzeOriginalMarkdown(date);
      
      const result = {
        date,
        extractedCount,
        extractedTopics: extractedTopics.map(t => ({
          title: t.title,
          contentLength: t.content ? t.content.length : 0
        })),
        rawAnalysis,
        markdownAnalysis,
        needsReview: extractedCount < 3 || extractedCount === 0,
        issues: []
      };
      
      // 检查具体问题
      if (extractedCount === 0) {
        result.issues.push('无法解析出任何热点');
      } else if (extractedCount < 3) {
        result.issues.push(`热点数量不足，只解析出${extractedCount}个`);
      }
      
      if (!hotTopicsSection) {
        result.issues.push('JSON中缺少"今日热点 TOP 3"段落');
      } else {
        if (!hotTopicsSection.raw && !hotTopicsSection.parsed) {
          result.issues.push('热点段落既无raw数据也无parsed数据');
        }
        if (hotTopicsSection.parsed && hotTopicsSection.parsed.length > 10) {
          result.issues.push(`parsed数据异常，包含${hotTopicsSection.parsed.length}项`);
        }
      }
      
      if (markdownAnalysis && markdownAnalysis.count > extractedCount) {
        result.issues.push(`原始文档有${markdownAnalysis.count}个热点，但只解析出${extractedCount}个`);
      }
      
      results.push(result);
      
      // 输出进度
      if (result.needsReview) {
        console.log(`⚠️  ${date}: 解析出${extractedCount}个热点 (${result.issues.join(', ')})`);
      } else {
        console.log(`✅ ${date}: 解析出${extractedCount}个热点`);
      }
      
    } catch (error) {
      console.error(`❌ ${date}: 读取JSON文件失败 - ${error.message}`);
      results.push({
        date,
        extractedCount: -1,
        extractedTopics: [],
        rawAnalysis: {},
        markdownAnalysis: null,
        needsReview: true,
        issues: [`JSON文件读取失败: ${error.message}`]
      });
    }
  }
  
  return results;
}

async function generateReport(results) {
  const needsReview = results.filter(r => r.needsReview);
  const goodResults = results.filter(r => !r.needsReview);
  
  console.log('\n' + '='.repeat(80));
  console.log('📊 热点解析情况统计报告');
  console.log('='.repeat(80));
  
  console.log(`\n📈 总体情况:`);
  console.log(`- 总共分析了 ${results.length} 个日期`);
  console.log(`- 正常解析 ${goodResults.length} 个日期 (${(goodResults.length/results.length*100).toFixed(1)}%)`);
  console.log(`- 需要修复 ${needsReview.length} 个日期 (${(needsReview.length/results.length*100).toFixed(1)}%)`);
  
  if (needsReview.length > 0) {
    console.log(`\n❌ 需要修复的日期列表:`);
    needsReview.forEach(result => {
      console.log(`\n📅 ${result.date}:`);
      console.log(`   解析出热点数量: ${result.extractedCount}`);
      console.log(`   问题: ${result.issues.join('; ')}`);
      
      if (result.rawAnalysis.hasRaw) {
        console.log(`   Raw数据: ${result.rawAnalysis.rawLength}字符, Q模式${result.rawAnalysis.qMatches}个, 段落${result.rawAnalysis.paraMatches}个`);
      }
      
      if (result.rawAnalysis.hasParsed) {
        console.log(`   Parsed数据: ${result.rawAnalysis.parsedCount}项`);
      }
      
      if (result.markdownAnalysis) {
        console.log(`   原始文档: ${result.markdownAnalysis.count}个热点 (${result.markdownAnalysis.pattern})`);
      } else {
        console.log(`   原始文档: 未找到`);
      }
    });
  }
  
  console.log(`\n📋 按问题类型分类:`);
  const issueTypes = {};
  needsReview.forEach(result => {
    result.issues.forEach(issue => {
      issueTypes[issue] = (issueTypes[issue] || 0) + 1;
    });
  });
  
  Object.entries(issueTypes).forEach(([issue, count]) => {
    console.log(`   ${issue}: ${count}个文件`);
  });
  
  // 生成详细的分析报告文件
  const reportContent = {
    summary: {
      totalFiles: results.length,
      goodFiles: goodResults.length,
      problemFiles: needsReview.length,
      successRate: (goodResults.length/results.length*100).toFixed(1) + '%'
    },
    problemFiles: needsReview.map(result => ({
      date: result.date,
      extractedCount: result.extractedCount,
      issues: result.issues,
      rawAnalysis: result.rawAnalysis,
      markdownAnalysis: result.markdownAnalysis,
      extractedTopics: result.extractedTopics
    })),
    issueTypes: issueTypes,
    recommendations: [
      '检查Raw数据是否包含正确的Q1:、Q2:、Q3:格式',
      '验证原始markdown文档的结构是否正确',
      '对于parsed数据异常的文件，重新运行数据转换脚本',
      '手动检查无法解析热点的文件，可能需要特殊处理'
    ]
  };
  
  const reportPath = path.join(process.cwd(), 'HOT_TOPICS_ANALYSIS_REPORT.json');
  fs.writeFileSync(reportPath, JSON.stringify(reportContent, null, 2), 'utf8');
  console.log(`\n📁 详细报告已保存至: ${reportPath}`);
  
  return reportContent;
}

// 执行分析
if (require.main === module) {
  analyzeAllHotTopics()
    .then(generateReport)
    .then(() => {
      console.log('\n✅ 分析完成！');
    })
    .catch(error => {
      console.error('❌ 分析过程中出现错误:', error);
    });
}

module.exports = { extractHotTopicsData, analyzeOriginalMarkdown };