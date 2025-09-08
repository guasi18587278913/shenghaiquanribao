const fs = require('fs');
const path = require('path');

// 层次化话题树构建函数 - 从新的[date].js复制
function buildTopicHierarchy(parsed) {
  const topics = [];
  let currentMainTopic = null;
  let currentSubTopic = null;
  let contentBuffer = [];
  
  for (let i = 0; i < parsed.length; i++) {
    const item = parsed[i];
    const text = item.text?.trim();
    if (!text) continue;
    
    const level = detectContentLevel(item, parsed, i);
    
    console.log(`第${i+1}项: "${text.substring(0, 40)}..." -> 级别: ${level}`);
    
    switch (level) {
      case 'MAIN_TOPIC':
        // 保存之前积累的内容
        if (currentMainTopic && contentBuffer.length > 0) {
          finalizeMainTopic(currentMainTopic, contentBuffer);
          topics.push(currentMainTopic);
          console.log(`  -> 完成主题: "${currentMainTopic.title}"`);
        }
        
        // 创建新的主题
        currentMainTopic = createMainTopic(item);
        currentSubTopic = null;
        contentBuffer = [];
        console.log(`  -> 创建新主题: "${currentMainTopic.title}"`);
        break;
        
      case 'SUB_TOPIC':
        // 保存之前的子主题内容
        if (currentSubTopic && contentBuffer.length > 0) {
          finalizeSubTopic(currentSubTopic, contentBuffer);
          if (!currentMainTopic.subTopics) currentMainTopic.subTopics = [];
          currentMainTopic.subTopics.push(currentSubTopic);
          contentBuffer = [];
          console.log(`  -> 完成子主题: "${currentSubTopic.title}"`);
        }
        
        currentSubTopic = createSubTopic(item);
        console.log(`  -> 创建子主题: "${currentSubTopic.title}"`);
        break;
        
      case 'DETAIL':
        contentBuffer.push(item);
        console.log(`  -> 添加到内容缓冲区`);
        break;
        
      case 'SECTION_BOUNDARY':
        // 语义分界点 - 完成当前主题
        if (currentMainTopic) {
          if (currentSubTopic && contentBuffer.length > 0) {
            finalizeSubTopic(currentSubTopic, contentBuffer);
            if (!currentMainTopic.subTopics) currentMainTopic.subTopics = [];
            currentMainTopic.subTopics.push(currentSubTopic);
          } else if (contentBuffer.length > 0) {
            finalizeMainTopic(currentMainTopic, contentBuffer);
          }
          topics.push(currentMainTopic);
          console.log(`  -> 语义分界，完成主题: "${currentMainTopic.title}"`);
        }
        
        // 开始新主题（如果下一个item是主题的话）
        if (i + 1 < parsed.length) {
          const nextLevel = detectContentLevel(parsed[i + 1], parsed, i + 1);
          if (nextLevel === 'MAIN_TOPIC' || shouldStartNewTopic(parsed[i + 1])) {
            currentMainTopic = null;
            currentSubTopic = null;
            contentBuffer = [];
          }
        }
        break;
    }
  }
  
  // 处理最后的内容
  if (currentMainTopic) {
    if (currentSubTopic && contentBuffer.length > 0) {
      finalizeSubTopic(currentSubTopic, contentBuffer);
      if (!currentMainTopic.subTopics) currentMainTopic.subTopics = [];
      currentMainTopic.subTopics.push(currentSubTopic);
    } else if (contentBuffer.length > 0) {
      finalizeMainTopic(currentMainTopic, contentBuffer);
    }
    topics.push(currentMainTopic);
    console.log(`最终完成主题: "${currentMainTopic.title}"`);
  }
  
  return topics;
}

// 内容层级检测函数
function detectContentLevel(item, parsed, index) {
  const text = item.text?.trim();
  if (!text) return 'DETAIL';
  
  // 主题级别：工具名称、服务名称（加粗标题）
  if (text.match(/^\*\*[^*]{3,}\*\*$/)) {
    return 'MAIN_TOPIC';
  }
  
  // 主题级别：长标题且包含主题关键词
  const topicKeywords = ['视频', '音频', '工具', '项目', '评测', '资源', '域名', '证书', '模型', '分析', '聊天', '智能', '编程', '助手', '热议', '风险', '引关注', '测试', '升级', '成本', '战国时代', 'ChatGPT', 'Claude', 'Cursor', '桌面端', '灰度', 'Agent', 'AI编程', 'IDE'];
  if (text.length > 15 && topicKeywords.some(keyword => text.includes(keyword))) {
    // 排除以描述性词汇开头的内容
    const descriptiveStarts = ['核心内容', '关键数据', '重要观点', '功能', '优势', '使用方法', '来源', '文档'];
    // 排除引用和短语
    const isQuote = text.startsWith('>') || text.startsWith('"') || text.startsWith('「');
    const isDescriptive = descriptiveStarts.some(start => text.startsWith(start));
    
    if (!isDescriptive && !isQuote && text.length > 25) {
      return 'MAIN_TOPIC';
    }
  }
  
  // 检测完整话题标题（长标题且后面跟着"核心内容"）
  if (text.length > 20 && !text.startsWith('核心内容：') && !text.startsWith('关键数据：') && 
      !text.startsWith('重要观点：') && !text.startsWith('来源：') && !text.startsWith('金句：')) {
    // 检查下一个item是否是"核心内容"
    const nextItem = parsed[index + 1];
    if (nextItem && nextItem.text && nextItem.text.startsWith('核心内容：')) {
      return 'MAIN_TOPIC';
    }
    
    // 检查是否是独立的长标题（类似新闻标题）
    if (text.length > 20 && !text.includes('：') && item.type === 'text') {
      return 'MAIN_TOPIC';
    }
  }
  
  // 主题级别：主要章节（不包含描述性词汇）
  if (text.match(/^[^：:]{8,}[:：]\s*$/) || 
      text.match(/^[^：:]{8,}[:：][^：:]{8,}$/)) {
    const beforeColon = text.split(/[:：]/)[0].trim();
    const descriptiveWords = ['功能', '优势', '使用方法', '来源', '文档', '特点', '简介', '价格', '注意事项', '核心内容', '关键数据', '重要观点'];
    if (!descriptiveWords.includes(beforeColon) && topicKeywords.some(keyword => text.includes(keyword))) {
      return 'MAIN_TOPIC';
    }
  }
  
  // 子主题级别：章节标题（加粗但较短）
  if (text.match(/^\*\*[^*]{3,8}\*\*[:：]?$/)) {
    return 'SUB_TOPIC';
  }
  
  // 语义分界点检测
  if (hasSemanticBreak(parsed, index)) {
    return 'SECTION_BOUNDARY';
  }
  
  return 'DETAIL';
}

// 语义分界点检测
function hasSemanticBreak(parsed, index) {
  if (index === 0 || index >= parsed.length - 1) return false;
  
  const current = parsed[index].text?.trim();
  const next = parsed[index + 1]?.text?.trim();
  
  if (!current || !next) return false;
  
  // 检测主题切换关键词
  const topicKeywords = ['视频', '音频', '工具', '项目', '评测', '资源', '域名', '证书', '模型', '分析', '聊天'];
  const currentHasKeyword = topicKeywords.some(keyword => current.includes(keyword));
  const nextHasKeyword = topicKeywords.some(keyword => next.includes(keyword));
  
  // 如果当前行和下一行包含不同的主题关键词，可能是分界点
  if (currentHasKeyword && nextHasKeyword) {
    const currentKeywords = topicKeywords.filter(keyword => current.includes(keyword));
    const nextKeywords = topicKeywords.filter(keyword => next.includes(keyword));
    
    // 关键词完全不同，说明是主题切换
    return !currentKeywords.some(keyword => nextKeywords.includes(keyword));
  }
  
  return false;
}

// 创建主题
function createMainTopic(item) {
  const text = item.text.trim();
  let title = text.replace(/^\*\*/, '').replace(/\*\*$/, '');
  
  // 从冒号分隔的标题中提取主题名
  if (title.includes('：') || title.includes(':')) {
    const parts = title.split(/[:：]/);
    title = parts[0].trim();
  }
  
  return {
    title: title,
    content: text,
    core: '',
    quote: '',
    source: '',
    items: []
  };
}

function createSubTopic(item) {
  const text = item.text.trim();
  const title = text.replace(/^\*\*/, '').replace(/\*\*$/, '').replace(/[:：]\s*$/, '');
  
  return {
    title: title,
    content: text,
    items: []
  };
}

// 完善主题内容
function finalizeMainTopic(topic, contentBuffer) {
  const content = [];
  const sources = [];
  let quotes = [];
  
  contentBuffer.forEach(item => {
    const text = item.text?.trim();
    if (!text) return;
    
    if (text.startsWith('来源：') || text.startsWith('**来源：**')) {
      sources.push(text.replace(/^\*?\*?来源：\*?\*?/, '').trim());
    } else if (text.startsWith('"') || text.startsWith('「') || text.includes('：\"')) {
      quotes.push(text);
    } else {
      content.push(text);
    }
  });
  
  topic.core = content.join('\n');
  topic.quote = quotes.join('\n');
  topic.source = sources.join(', ');
  
  // 生成items用于显示
  topic.items = contentBuffer.map(item => ({
    text: item.text,
    type: item.type
  }));
}

function finalizeSubTopic(subTopic, contentBuffer) {
  subTopic.items = contentBuffer.map(item => ({
    text: item.text,
    type: item.type
  }));
}

function shouldStartNewTopic(item) {
  const text = item.text?.trim();
  if (!text) return false;
  
  return text.match(/^\*\*[^*]{3,}\*\*$/) || 
         (text.match(/^[^：:]{8,}[:：]/) && 
          !['功能', '优势', '使用方法', '来源', '文档'].some(word => text.startsWith(word)));
}

// 测试多个日期
const testDates = ['2025-05-30', '2025-07-23', '2025-07-24'];
const dataDir = path.join(__dirname, 'data');

console.log('=== 层次化话题树构建测试 ===\n');

testDates.forEach(date => {
  const reportPath = path.join(dataDir, `${date}.json`);
  
  if (fs.existsSync(reportPath)) {
    try {
      const rawReportData = JSON.parse(fs.readFileSync(reportPath, 'utf8'));
      const sections = rawReportData.sections;
      const hotTopicSection = sections['热门话题'] || sections['🔥 热门话题'];
      
      if (hotTopicSection && hotTopicSection.parsed) {
        console.log(`\n📅 ${date}:`);
        console.log(`原始项目数: ${hotTopicSection.parsed.length}`);
        
        // 检查是否是结构化的topic格式
        const hasTopicFormat = hotTopicSection.parsed.some(item => item.type === 'topic');
        
        if (hasTopicFormat) {
          console.log('使用结构化topic格式处理');
          const topics = [];
          hotTopicSection.parsed.forEach(item => {
            if (item.type === 'topic') {
              const title = item.title?.replace(/^\*\*/, '').replace(/\*\*$/, '') || '热门话题';
              const cleanTitle = title.replace(/[：:*]/g, '').trim();
              const invalidTitles = ['解决方案', '用户观点', '关键数据', '用户反馈', '关键对比', '重要观点', '核心内容'];
              if (title.length > 3 && !invalidTitles.includes(cleanTitle)) {
                topics.push({
                  title: title,
                  content: item.items?.map(subItem => subItem.text).join('\n') || '',
                  core: item.items?.map(subItem => subItem.text).join('\n') || '',
                  quote: '',
                  source: item.source || ''
                });
              }
            }
          });
          
          console.log(`解析话题数: ${topics.length}`);
          topics.forEach((topic, index) => {
            console.log(`  ${index + 1}. ${topic.title}`);
          });
        } else {
          console.log('使用层次化处理');
          const topics = buildTopicHierarchy(hotTopicSection.parsed);
          
          console.log(`\n解析话题数: ${topics.length}`);
          topics.forEach((topic, index) => {
            console.log(`  ${index + 1}. ${topic.title}`);
            if (topic.subTopics && topic.subTopics.length > 0) {
              topic.subTopics.forEach((subTopic, subIndex) => {
                console.log(`    ${index + 1}.${subIndex + 1} ${subTopic.title}`);
              });
            }
          });
        }
        
        console.log('');
      } else {
        console.log(`📅 ${date}: 无热门话题数据\n`);
      }
    } catch (error) {
      console.log(`📅 ${date}: 读取失败 - ${error.message}\n`);
    }
  } else {
    console.log(`📅 ${date}: 文件不存在\n`);
  }
});

console.log('=== 测试完成 ===');