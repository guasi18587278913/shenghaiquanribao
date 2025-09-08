const fs = require('fs');
const path = require('path');

console.log('🔧 修复7月31日完整数据...');

// 从原始markdown提取内容
function extractSectionContent(content, sectionTitle) {
  const lines = content.split('\n');
  let inSection = false;
  let sectionContent = [];
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    
    // 检测章节开始
    if (line.includes(sectionTitle)) {
      inSection = true;
      continue;
    }
    
    // 检测下一个章节开始（遇到新的emoji标题）
    if (inSection && line.match(/^[💡📊🎯💰❓🚨📅🌟]/)) {
      break;
    }
    
    if (inSection) {
      sectionContent.push(line);
    }
  }
  
  return sectionContent.join('\n').trim();
}

// 解析实战经验
function parsePractice(raw) {
  if (!raw.trim()) return [];
  
  const lines = raw.split('\n').filter(line => line.trim());
  const items = [];
  let currentItem = null;
  
  for (const line of lines) {
    const trimmed = line.trim();
    
    if (trimmed.startsWith('案例名称：') || trimmed.startsWith('项目/产品：')) {
      if (currentItem) {
        items.push(currentItem);
      }
      
      const title = trimmed.split('：')[1] || trimmed;
      currentItem = {
        title: title,
        method: '',
        result: '',
        insights: '',
        keyData: '',
        successFactors: '',
        source: null
      };
    } else if (currentItem) {
      if (trimmed.startsWith('实现方法：')) {
        currentItem.method = trimmed.split('：')[1];
      } else if (trimmed.startsWith('关键数据：')) {
        currentItem.keyData = trimmed.split('：')[1];
      } else if (trimmed.startsWith('成功要素：')) {
        currentItem.successFactors = trimmed.split('：')[1];
      } else if (trimmed.startsWith('可复用经验：') || trimmed.startsWith('可借鉴点：')) {
        currentItem.insights = trimmed.split('：')[1];
      } else if (trimmed && !trimmed.includes('：') && !trimmed.startsWith('  ')) {
        // 继续描述内容
        if (currentItem.insights) {
          currentItem.insights += ' ' + trimmed;
        } else if (currentItem.method) {
          currentItem.method += ' ' + trimmed;
        }
      } else if (trimmed.startsWith('  ')) {
        // 子项内容
        const content = trimmed.replace(/^  /, '');
        if (content.includes('产品力：') || content.includes('定价灵活性：') || content.includes('体验与成本平衡：')) {
          currentItem.successFactors += (currentItem.successFactors ? '\n' : '') + content;
        } else if (currentItem.insights) {
          currentItem.insights += '\n  ' + content;
        } else if (currentItem.method) {
          currentItem.method += '\n  ' + content;
        }
      }
    }
  }
  
  if (currentItem) {
    items.push(currentItem);
  }
  
  return items;
}

// 解析行业情报
function parseIndustry(raw) {
  if (!raw.trim()) return [];
  
  const lines = raw.split('\n').filter(line => line.trim());
  const items = [];
  let currentItem = null;
  
  for (const line of lines) {
    const trimmed = line.trim();
    
    if (trimmed.includes('：') && !trimmed.startsWith('  ')) {
      if (currentItem) {
        items.push(currentItem);
      }
      
      const [title, content] = trimmed.split('：');
      currentItem = {
        title: title,
        content: content || '',
        impact: '',
        source: null
      };
    } else if (currentItem && trimmed.startsWith('影响分析：')) {
      currentItem.impact = trimmed.split('：')[1];
    } else if (currentItem && trimmed && !trimmed.startsWith('  ')) {
      currentItem.content += ' ' + trimmed;
    }
  }
  
  if (currentItem) {
    items.push(currentItem);
  }
  
  return items;
}

// 解析实用资源
function parseResources(raw) {
  if (!raw.trim()) return [];
  
  const items = [];
  const sections = raw.split(/(?=工具推荐|教程与文档|优惠信息)/);
  
  for (const section of sections) {
    if (!section.trim()) continue;
    
    const lines = section.split('\n').filter(line => line.trim());
    let sectionTitle = '';
    let resources = [];
    
    for (const line of lines) {
      const trimmed = line.trim();
      
      if (trimmed === '工具推荐' || trimmed === '教程与文档' || trimmed === '优惠信息') {
        sectionTitle = trimmed;
      } else if (trimmed.startsWith('工具名称') || trimmed.startsWith('资源名称：') || trimmed.startsWith('产品+优惠：')) {
        if (trimmed.includes('：')) {
          const name = trimmed.split('：')[1];
          resources.push({
            name: name,
            description: '',
            price: '',
            url: ''
          });
        }
      } else if (resources.length > 0 && (trimmed.startsWith('简介：') || trimmed.startsWith('用途') || trimmed.startsWith('价格'))) {
        const lastResource = resources[resources.length - 1];
        if (trimmed.startsWith('简介：')) {
          lastResource.description = trimmed.split('：')[1];
        } else if (trimmed.includes('http')) {
          lastResource.url = trimmed.match(/https?:\/\/[^\s]+/)?.[0] || '';
        }
      }
    }
    
    if (sectionTitle && resources.length > 0) {
      items.push({
        category: sectionTitle,
        items: resources
      });
    }
  }
  
  return items;
}

// 解析价格情报
function parsePricing(raw) {
  if (!raw.trim()) return [];
  
  const lines = raw.split('\n').filter(line => line.trim());
  const items = [];
  let currentService = null;
  
  for (const line of lines) {
    const trimmed = line.trim();
    
    if (trimmed && !trimmed.includes('产品/服务') && !trimmed.includes('官方渠道') && !trimmed.includes('注意事项') && !trimmed.startsWith('  ')) {
      if (currentService) {
        items.push(currentService);
      }
      
      const parts = trimmed.split(/\s+/);
      currentService = {
        service: parts[0] || trimmed,
        officialPrice: '',
        alternativePrice: '',
        notes: '',
        source: null
      };
    } else if (currentService && trimmed.startsWith('  ')) {
      // 这是描述信息
      if (!currentService.notes) {
        currentService.notes = trimmed.trim();
      } else {
        currentService.notes += ' ' + trimmed.trim();
      }
    }
  }
  
  if (currentService) {
    items.push(currentService);
  }
  
  return items;
}

// 修复主函数
function fix2025July31() {
  const markdownPath = path.join(__dirname, '..', '历史日报整理', '原始文档', '2025-07-31.md');
  const jsonPath = path.join(__dirname, '..', 'data', '2025-07-31.json');
  
  // 读取原始文件
  const markdownContent = fs.readFileSync(markdownPath, 'utf8');
  const jsonData = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
  
  // 提取各板块内容
  const practiceRaw = extractSectionContent(markdownContent, '💡 实战经验');
  const industryRaw = extractSectionContent(markdownContent, '📊 行业情报');
  const resourcesRaw = extractSectionContent(markdownContent, '🎯 实用资源');
  const pricingRaw = extractSectionContent(markdownContent, '💰 价格情报站');
  const qaRaw = extractSectionContent(markdownContent, '❓ 热门问答');
  
  console.log('📝 提取的内容长度:');
  console.log(`  实战经验: ${practiceRaw.length} 字符`);
  console.log(`  行业情报: ${industryRaw.length} 字符`);
  console.log(`  实用资源: ${resourcesRaw.length} 字符`);
  console.log(`  价格情报: ${pricingRaw.length} 字符`);
  console.log(`  热门问答: ${qaRaw.length} 字符`);
  
  // 更新JSON数据
  if (practiceRaw) {
    jsonData.sections['实战经验'].raw = practiceRaw;
    jsonData.sections['实战经验'].parsed = parsePractice(practiceRaw);
    console.log(`✅ 实战经验: ${jsonData.sections['实战经验'].parsed.length} 项`);
  }
  
  if (industryRaw) {
    jsonData.sections['行业情报'].raw = industryRaw;
    jsonData.sections['行业情报'].parsed = parseIndustry(industryRaw);
    console.log(`✅ 行业情报: ${jsonData.sections['行业情报'].parsed.length} 项`);
  }
  
  if (resourcesRaw) {
    jsonData.sections['实用资源'].raw = resourcesRaw;
    jsonData.sections['实用资源'].parsed = parseResources(resourcesRaw);
    console.log(`✅ 实用资源: ${jsonData.sections['实用资源'].parsed.length} 项`);
  }
  
  if (pricingRaw) {
    jsonData.sections['价格情报站'].raw = pricingRaw;
    jsonData.sections['价格情报站'].parsed = parsePricing(pricingRaw);
    console.log(`✅ 价格情报: ${jsonData.sections['价格情报站'].parsed.length} 项`);
  }
  
  if (qaRaw) {
    jsonData.sections['热门问答'].raw = qaRaw;
    // 使用之前的QA解析函数
    const qas = [];
    const lines = qaRaw.split('\n').filter(line => line.trim());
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
      } else if (trimmed.includes('问题描述：') || trimmed.includes('最佳答案：') || trimmed.includes('补充说明：')) {
        if (trimmed.includes('最佳答案：')) {
          currentA = trimmed.split('最佳答案：')[1] || '';
        } else {
          currentA += (currentA ? '\n' : '') + trimmed;
        }
      } else if (currentQ && trimmed && !trimmed.includes('：')) {
        currentA += (currentA ? '\n' : '') + trimmed;
      }
    }
    
    if (currentQ && currentA) {
      qas.push({
        question: currentQ,
        answer: currentA.trim(),
        source: null
      });
    }
    
    jsonData.sections['热门问答'].parsed = qas;
    console.log(`✅ 热门问答: ${qas.length} 项`);
  }
  
  // 保存文件
  fs.writeFileSync(jsonPath, JSON.stringify(jsonData, null, 2));
  console.log('💾 文件已保存');
}

// 执行修复
fix2025July31();

console.log('🎉 7月31日数据修复完成！');