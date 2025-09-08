const fs = require('fs');

console.log('全面验证2025-05-23.json所有7个标准板块的内容显示...');

// 读取2025-05-23.json数据
const rawData = JSON.parse(fs.readFileSync('data/2025-05-23.json', 'utf8'));

// 完整模拟[date].js中的transformReportData函数
function transformReportData(rawData) {
  if (!rawData || !rawData.sections) {
    return null;
  }

  const sections = rawData.sections;
  
  // 1. 提取今日要点
  const highlights = [];
  const todaySection = sections['今日要点'] || sections['📌 今日要点'];
  if (todaySection && todaySection.parsed) {
    let currentGroup = null;
    
    todaySection.parsed.forEach(item => {
      if (item.type === 'list' && item.prefix && item.text) {
        currentGroup = {
          title: item.text,
          items: []
        };
        highlights.push(currentGroup);
      } else if (item.type === 'paragraph' && item.text) {
        const match = item.text.match(/^\*\*(.*?)\*\*[：:](.*)/) || item.text.match(/^\*\*(.*?)\*\*:(.*)/) ;
        if (match) {
          const newGroup = {
            title: match[1],
            items: [match[2]]
          };
          highlights.push(newGroup);
          currentGroup = newGroup;
        } else if (currentGroup) {
          currentGroup.items.push(item.text);
        } else {
          highlights.push({
            title: `要点 ${highlights.length + 1}`,
            items: [item.text]
          });
        }
      }
    });
  }

  // 2. 提取热门话题
  const hotTopics = [];
  const hotTopicSection = sections['热门话题'] || sections['🔥 热门话题'];
  if (hotTopicSection && hotTopicSection.parsed) {
    hotTopicSection.parsed.forEach(item => {
      if (item.text) {
        hotTopics.push({
          title: item.text.split(':')[0] || '热门话题',
          content: item.text
        });
      }
    });
  }

  // 3. 提取工具情报
  const toolNews = {
    newTools: [],
    tips: []
  };
  const toolSection = sections['工具情报'] || sections['🛠 工具情报'];
  if (toolSection && toolSection.parsed) {
    toolSection.parsed.forEach(item => {
      if (item.text) {
        if (item.text.includes('新发现:**')) {
          const toolName = item.text.split('新发现:**')[1]?.split('**')[0];
          const description = item.text.split('**')[2] || item.text;
          toolNews.newTools.push({
            name: toolName || '新工具',
            description: description.replace(/^ - /, ''),
            category: 'new'
          });
        } else if (item.text.includes('使用技巧:**')) {
          const toolName = item.text.split('使用技巧:**')[1]?.split('**')[0];
          const description = item.text.split('**')[2] || item.text;
          toolNews.tips.push({
            name: toolName || '工具技巧',
            description: description.replace(/^ - /, ''),
            category: 'tip'
          });
        }
      }
    });
  }
  
  // 如果主section没有内容，尝试从子章节提取
  if (toolNews.newTools.length === 0 && toolNews.tips.length === 0) {
    Object.keys(sections).forEach(key => {
      if (key.includes('工具') || key.includes('推荐') || key.includes('服务商') || key.includes('平台') || 
          key.includes('API') || key.includes('使用') || key.includes('Lovable')) {
        const section = sections[key];
        if (section && section.parsed && section.parsed.length > 0) {
          const content = section.parsed
            .map(item => item.text)
            .filter(text => text)
            .join(' ');
          
          if (content) {
            toolNews.newTools.push({
              name: key,
              description: content,
              category: 'general'
            });
          }
        }
      }
    });
  }
  
  // 4. 提取实战干货 - 使用修复后的逻辑
  const practice = [];
  const practiceSection = sections['实战干货'] || sections['💡 实战干货'];
  if (practiceSection && practiceSection.parsed) {
    let currentPractice = null;
    
    practiceSection.parsed.forEach(item => {
      if (!item.text) return;
      
      // 处理传统格式
      if (item.text.startsWith('场景:') || item.text.startsWith('场景：')) {
        if (currentPractice) {
          practice.push(currentPractice);
        }
        currentPractice = {
          title: item.text.replace(/^场景[：:]/, ''),
          scene: item.text.replace(/^场景[：:]/, ''),
          method: '',
          result: '',
          source: ''
        };
      } 
      else if (currentPractice && item.text) {
        if (item.text.startsWith('方法:') || item.text.startsWith('方法：')) {
          currentPractice.method = item.text.replace(/^方法[：:]/, '').trim();
        } else if (item.text.startsWith('结果:') || item.text.startsWith('结果：')) {
          currentPractice.result = item.text.replace(/^结果[：:]/, '').trim();
        } else if (item.text.startsWith('来源:') || item.text.startsWith('来源：')) {
          currentPractice.source = item.text.replace(/^来源[：:]/, '').trim();
        } else if (!currentPractice.method && item.text.length > 10) {
          currentPractice.method = item.text;
        }
      } else {
        // 如果没有当前实践，可能是独立的内容，创建新的实践项
        practice.push({
          title: '实战技巧',
          scene: '',
          method: item.text,
          result: '',
          source: ''
        });
      }
    });
    
    if (currentPractice) {
      practice.push(currentPractice);
    }
  }
  
  // 如果主section没有内容，尝试从子章节提取
  if (practice.length === 0) {
    Object.keys(sections).forEach(key => {
      if (key.includes('Cursor') || key.includes('技巧') || key.includes('优化') || key.includes('配置') || 
          key.includes('部署') || key.includes('策略') || key.includes('方法') || key.includes('指南')) {
        const section = sections[key];
        if (section && section.parsed && section.parsed.length > 0) {
          const content = section.parsed
            .map(item => item.text)
            .filter(text => text)
            .join(' ');
          
          if (content) {
            practice.push({
              title: key,
              content: content,
              scene: '',
              method: content,
              result: '',
              source: ''
            });
          }
        }
      }
    });
  }
  
  // 5. 提取行业动态 - 使用修复后的逻辑
  const industry = {
    companies: [],
    products: [],
    revenue: []
  };
  const industrySection = sections['行业动态'] || sections['📊 行业动态'];
  if (industrySection && industrySection.parsed) {
    industrySection.parsed.forEach((item, index) => {
      if (item.text) {
        // 检查新产品格式 - 支持中英文冒号
        if (item.text.includes('新产品:') || item.text.includes('新产品：') || item.text.includes('产品:') || item.text.includes('产品：')) {
          const splitChar = item.text.includes('：') ? '：' : ':';
          industry.products.push({
            name: item.text.split(splitChar)[1]?.trim() || '新产品',
            description: item.text,
            impact: 'high'
          });
        } 
        // 检查工具更新和平台动态格式 - 支持中英文冒号
        else if (item.text.includes('工具更新:') || item.text.includes('工具更新：') || item.text.includes('平台动态:') || item.text.includes('平台动态：')) {
          let name = '未知公司';
          const match = item.text.match(/\*\*(.*?)\*\*/);
          if (match) {
            name = match[1];
          }
          industry.companies.push({
            company: name,
            news: item.text,
            action: 'update'
          });
        }
        // 处理通用段落格式
        else if (item.type === 'paragraph') {
          const match = item.text.match(/\*\*(.*?)\*\*[：:](.*)/) || item.text.match(/\*\*(.*?)\*\*:(.*)/) ;
          if (match) {
            const title = match[1];
            const content = match[2];
            industry.companies.push({
              company: title,
              news: content,
              action: 'general'
            });
          } else {
            industry.companies.push({
              company: `行业动态 ${index + 1}`,
              news: item.text,
              action: 'general'
            });
          }
        }
      }
    });
  }
  
  // 如果主section没有内容，尝试从子章节提取
  if (industry.companies.length === 0 && industry.products.length === 0) {
    Object.keys(sections).forEach(key => {
      if (key.includes('技术') || key.includes('突破') || key.includes('发展') || key.includes('趋势') || 
          key.includes('资源') || key.includes('分享') || key.includes('学习') || key.includes('生成') ||
          key.includes('竞争') || key.includes('生态') || key.includes('市场')) {
        const section = sections[key];
        if (section && section.parsed && section.parsed.length > 0) {
          const content = section.parsed
            .map(item => item.text)
            .filter(text => text)
            .join(' ');
          
          if (content) {
            industry.companies.push({
              company: key,
              news: content,
              action: 'innovation'
            });
          }
        }
      }
    });
  }

  // 6. 提取问答精选
  const qa = [];
  const qaSection = sections['问答精选'] || sections['💬 问答精选'] || sections['❓ 热门问答'] || sections['💰 价格情报站'];
  if (qaSection && qaSection.parsed) {
    let currentQA = null;
    qaSection.parsed.forEach(item => {
      if (item.text && (item.text.startsWith('**Q') || item.text.startsWith('Q'))) {
        if (currentQA) {
          qa.push(currentQA);
        }
        let questionText = item.text;
        const questionMatch = item.text.match(/^(Q\d*:?\s*)(.*)/);
        if (questionMatch) {
          questionText = questionMatch[2];
        }
        currentQA = {
          question: questionText.replace(/^\*\*/, '').replace(/\*\*$/, ''),
          answer: '',
          source: ''
        };
      } else if (currentQA && item.text) {
        if (item.text.startsWith('A:') || item.text.startsWith('最佳答案:') || item.text.startsWith('问题描述:')) {
          if (item.text.startsWith('问题描述:')) {
            currentQA.description = item.text.replace(/^问题描述:\s*/, '');
          } else {
            currentQA.answer += (currentQA.answer ? '\n' : '') + item.text.replace(/^(A:|最佳答案:)\s*/, '');
          }
        } else if (!item.text.startsWith('Q')) {
          currentQA.answer += (currentQA.answer ? '\n' : '') + item.text;
        }
      }
    });
    if (currentQA) {
      qa.push(currentQA);
    }
  }

  // 7. 提取风险提示 - 使用修复后的逻辑
  const riskWarning = [];
  const riskSection = sections['风险提示'] || sections['⚠️ 风险提示'] || sections['🚨 风险提醒'];
  if (riskSection && riskSection.parsed) {
    let currentRisk = null;
    riskSection.parsed.forEach(item => {
      if (item.text) {
        // 检查中文冒号和英文冒号
        if (item.text.startsWith('风险类型:') || item.text.startsWith('风险类型：')) {
          if (currentRisk) {
            riskWarning.push(currentRisk);
          }
          const riskType = item.text.replace(/^风险类型[：:]/, '').trim();
          currentRisk = {
            type: riskType,
            title: riskType,
            level: 'high',
            severity: 'high',
            content: '',
            description: '',
            impact: '', 
            suggestion: ''
          };
        } else if (currentRisk) {
          if (item.text.startsWith('影响范围:') || item.text.startsWith('影响范围：')) {
            currentRisk.impact = item.text.replace(/^影响范围[：:]/, '').trim();
          } else if (item.text.startsWith('应对建议:') || item.text.startsWith('应对建议：')) {
            currentRisk.suggestion = item.text.replace(/^应对建议[：:]/, '').trim();
            currentRisk.description = currentRisk.suggestion;
          } else {
            if (currentRisk.description) {
              currentRisk.description += '\\n' + item.text;
            } else {
              currentRisk.content += (currentRisk.content ? '\\n' : '') + item.text;
              if (!currentRisk.description) {
                currentRisk.description = item.text;
              }
            }
          }
        }
      }
    });
    if (currentRisk) {
      riskWarning.push(currentRisk);
    }
  }

  return {
    date: rawData.date,
    title: rawData.title || '',
    description: rawData.description || rawData.summary || '',
    highlights,
    hotTopics,
    toolNews,
    practice,
    industry,
    qa,
    riskWarning
  };
}

// 执行数据转换
const transformedData = transformReportData(rawData);

// 全面验证所有7个板块
console.log('\n========== 完整验证结果 ==========');
console.log(`日期: ${transformedData.date}`);
console.log(`标题: ${transformedData.title}`);

// 1. 今日要点
console.log('\n1. 📌 今日要点:');
console.log(`   数量: ${transformedData.highlights.length}`);
if (transformedData.highlights.length > 0) {
  transformedData.highlights.forEach((highlight, index) => {
    console.log(`   ${index + 1}. ${highlight.title} (${highlight.items.length} 子项)`);
  });
} else {
  console.log('   ⚠️  无内容');
}

// 2. 热门话题
console.log('\n2. 🔥 热门话题:');
console.log(`   数量: ${transformedData.hotTopics.length}`);
if (transformedData.hotTopics.length > 0) {
  transformedData.hotTopics.forEach((topic, index) => {
    console.log(`   ${index + 1}. ${topic.title}`);
  });
} else {
  console.log('   ⚠️  无内容');
}

// 3. 工具情报
console.log('\n3. 🛠 工具情报:');
const totalTools = transformedData.toolNews.newTools.length + transformedData.toolNews.tips.length;
console.log(`   总数: ${totalTools} (新工具: ${transformedData.toolNews.newTools.length}, 技巧: ${transformedData.toolNews.tips.length})`);
if (totalTools > 0) {
  transformedData.toolNews.newTools.forEach((tool, index) => {
    console.log(`   新工具 ${index + 1}: ${tool.name}`);
  });
  transformedData.toolNews.tips.forEach((tip, index) => {
    console.log(`   技巧 ${index + 1}: ${tip.name}`);
  });
} else {
  console.log('   ⚠️  无内容');
}

// 4. 实战干货
console.log('\n4. 💡 实战干货:');
console.log(`   数量: ${transformedData.practice.length}`);
if (transformedData.practice.length > 0) {
  transformedData.practice.forEach((item, index) => {
    console.log(`   ${index + 1}. ${item.title}`);
    console.log(`      场景: ${item.scene ? '✓' : '✗'}`);
    console.log(`      方法: ${item.method ? '✓' : '✗'}`);
    console.log(`      结果: ${item.result ? '✓' : '✗'}`);
  });
} else {
  console.log('   ⚠️  无内容');
}

// 5. 行业动态
console.log('\n5. 📊 行业动态:');
const totalIndustry = transformedData.industry.companies.length + transformedData.industry.products.length + transformedData.industry.revenue.length;
console.log(`   总数: ${totalIndustry} (公司: ${transformedData.industry.companies.length}, 产品: ${transformedData.industry.products.length}, 收入: ${transformedData.industry.revenue.length})`);
if (totalIndustry > 0) {
  transformedData.industry.companies.forEach((company, index) => {
    console.log(`   公司 ${index + 1}: ${company.company}`);
  });
  transformedData.industry.products.forEach((product, index) => {
    console.log(`   产品 ${index + 1}: ${product.name}`);
  });
} else {
  console.log('   ⚠️  无内容');
}

// 6. 问答精选
console.log('\n6. 💬 问答精选:');
console.log(`   数量: ${transformedData.qa.length}`);
if (transformedData.qa.length > 0) {
  transformedData.qa.forEach((item, index) => {
    console.log(`   ${index + 1}. ${item.question.substring(0, 50)}...`);
    console.log(`      答案: ${item.answer ? '✓' : '✗'}`);
  });
} else {
  console.log('   ⚠️  无内容');
}

// 7. 风险提示
console.log('\n7. ⚠️  风险提示:');
console.log(`   数量: ${transformedData.riskWarning.length}`);
if (transformedData.riskWarning.length > 0) {
  transformedData.riskWarning.forEach((risk, index) => {
    console.log(`   ${index + 1}. ${risk.type || risk.title}`);
    console.log(`      描述: ${risk.description ? '✓' : '✗'}`);
    console.log(`      建议: ${risk.suggestion ? '✓' : '✗'}`);
  });
} else {
  console.log('   ⚠️  无内容');
}

// 总结
console.log('\n========== 验证总结 ==========');
const sectionCounts = [
  transformedData.highlights.length,
  transformedData.hotTopics.length,
  totalTools,
  transformedData.practice.length,
  totalIndustry,
  transformedData.qa.length,
  transformedData.riskWarning.length
];
const emptySections = sectionCounts.filter(count => count === 0).length;
const totalSections = sectionCounts.length;

console.log(`总板块数: ${totalSections}`);
console.log(`有内容板块: ${totalSections - emptySections}`);
console.log(`空板块数: ${emptySections}`);
console.log(`完整性: ${Math.round(((totalSections - emptySections) / totalSections) * 100)}%`);

if (emptySections === 0) {
  console.log('✅ 所有7个板块都有内容，显示完整！');
} else {
  console.log(`❌ 还有 ${emptySections} 个板块缺少内容`);
}