const fs = require('fs');

console.log('测试2025-05-24热门话题修复后的数据转换...');

// 读取2025-05-24.json数据
const rawData = JSON.parse(fs.readFileSync('data/2025-05-24.json', 'utf8'));

// 模拟修复后的热门话题处理逻辑
function extractHotTopics(sections) {
  const hotTopics = [];
  const hotTopicSection = sections['热门话题'] || sections['🔥 热门话题'];
  
  if (hotTopicSection && hotTopicSection.parsed) {
    let currentTopic = null;
    
    hotTopicSection.parsed.forEach(item => {
      if (item.text) {
        // 检查是否是新话题开始（以数字开头的话题标题）
        if ((item.prefix && /^\d+\./.test(item.prefix)) || item.text.startsWith('话题：')) {
          // 如果有当前话题，先保存
          if (currentTopic) {
            hotTopics.push(currentTopic);
          }
          
          // 创建新话题
          const topicTitle = item.text.startsWith('话题：') 
            ? item.text.replace('话题：', '').trim()
            : item.text.split('：')[0] || item.text.split(':')[0] || '热门话题';
            
          currentTopic = {
            title: topicTitle,
            content: item.text,
            core: '',
            quote: '',
            source: ''
          };
        } else if (currentTopic && item.text.startsWith('核心：')) {
          // 添加核心内容
          currentTopic.core = item.text.replace('核心：', '').trim();
        } else if (currentTopic && item.text.startsWith('金句：')) {
          // 添加金句
          currentTopic.quote = item.text.replace('金句：', '').trim();
        } else if (currentTopic && item.text.startsWith('来源：')) {
          // 添加来源
          currentTopic.source = item.text.replace('来源：', '').trim();
        } else if (!currentTopic) {
          // 如果没有当前话题，创建一个简单的话题
          hotTopics.push({
            title: item.text.split('：')[0] || item.text.split(':')[0] || '热门话题',
            content: item.text,
            core: '',
            quote: '',
            source: ''
          });
        }
      }
    });
    
    // 添加最后一个话题
    if (currentTopic) {
      hotTopics.push(currentTopic);
    }
  }
  
  return hotTopics;
}

// 执行转换
const hotTopics = extractHotTopics(rawData.sections);

console.log('\n========== 修复后的热门话题解析结果 ==========');
console.log(`热门话题总数: ${hotTopics.length}`);

hotTopics.forEach((topic, index) => {
  console.log(`\n话题 ${index + 1}:`);
  console.log(`  标题: ${topic.title}`);
  console.log(`  核心内容: ${topic.core ? '✓ ' + topic.core.substring(0, 50) + '...' : '✗ 无'}`);
  console.log(`  金句: ${topic.quote ? '✓ ' + topic.quote.substring(0, 50) + '...' : '✗ 无'}`);
  console.log(`  来源: ${topic.source ? '✓ ' + topic.source : '✗ 无'}`);
});

console.log('\n========== 验证结果 ==========');
if (hotTopics.length === 3) {
  console.log('✅ 成功！热门话题数量正确（3个）');
  
  const hasStructuredContent = hotTopics.some(topic => topic.core || topic.quote || topic.source);
  if (hasStructuredContent) {
    console.log('✅ 成功！话题包含结构化内容（核心/金句/来源）');
  } else {
    console.log('⚠️  话题缺少结构化内容');
  }
} else {
  console.log(`❌ 失败！热门话题数量不正确，期望3个，实际${hotTopics.length}个`);
}

// 检查原始数据结构
console.log('\n========== 原始数据分析 ==========');
const originalParsed = rawData.sections['🔥 热门话题'].parsed;
console.log(`原始parsed项目数量: ${originalParsed.length}`);

const topicStarts = originalParsed.filter(item => 
  item.prefix && /^\d+\./.test(item.prefix)
).length;
console.log(`话题开始标记数量: ${topicStarts}`);

const coreItems = originalParsed.filter(item => 
  item.text && item.text.startsWith('核心：')
).length;
console.log(`核心内容项目数量: ${coreItems}`);

const quoteItems = originalParsed.filter(item => 
  item.text && item.text.startsWith('金句：')
).length;
console.log(`金句项目数量: ${quoteItems}`);