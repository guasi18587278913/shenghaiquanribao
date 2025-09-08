const fs = require('fs');
const path = require('path');

// 读取2025-06-30的数据
const dataPath = path.join(__dirname, '..', 'data', '2025-06-30.json');
const rawData = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));

// 模拟getStaticProps中的数据转换
function transformData(data) {
  const sections = data.sections || {};
  const reportData = {
    hotTopics: [],
    toolDynamics: [],
    practice: [],
    industry: [],
    resources: [],
    pricing: [],
    qa: [],
    risks: []
  };

  // 处理今日热点 TOP 3
  const hotTopicsSection = sections['今日热点 TOP 3'];
  if (hotTopicsSection?.parsed && Array.isArray(hotTopicsSection.parsed)) {
    reportData.hotTopics = hotTopicsSection.parsed.map((item, index) => ({
      id: index + 1,
      title: item.title || '',
      content: item.content || '',
      source: item.source || null
    }));
  }

  // 处理工具动态
  const toolSection = sections['工具动态'];
  if (toolSection?.parsed && Array.isArray(toolSection.parsed)) {
    toolSection.parsed.forEach(item => {
      if (item.items && Array.isArray(item.items)) {
        item.items.forEach(toolItem => {
          reportData.toolDynamics.push({
            title: item.title || '工具动态',
            content: toolItem,
            source: item.source || null
          });
        });
      }
    });
  }

  // 处理实战经验
  const practiceSection = sections['实战经验'];
  if (practiceSection?.parsed && Array.isArray(practiceSection.parsed)) {
    reportData.practice = practiceSection.parsed.map(item => ({
      title: item.title || '',
      content: item.content || '',
      source: item.source || null
    }));
  }

  // 处理行业情报
  const industrySection = sections['行业情报'];
  if (industrySection?.parsed && Array.isArray(industrySection.parsed)) {
    reportData.industry = industrySection.parsed.map(item => ({
      title: item.title || '',
      content: item.content || '',
      source: item.source || null
    }));
  }

  // 处理实用资源
  const resourcesSection = sections['实用资源'];
  if (resourcesSection?.parsed && Array.isArray(resourcesSection.parsed)) {
    reportData.resources = resourcesSection.parsed.map(item => ({
      title: item.title || '',
      content: item.content || '',
      url: item.url || null,
      source: item.source || null
    }));
  }

  // 处理价格情报站
  const pricingSection = sections['价格情报站'];
  if (pricingSection?.parsed && Array.isArray(pricingSection.parsed)) {
    reportData.pricing = pricingSection.parsed.map(item => ({
      title: item.title || '',
      content: item.content || '',
      source: item.source || null
    }));
  }

  // 处理热门问答
  const qaSection = sections['热门问答'];
  if (qaSection?.parsed && Array.isArray(qaSection.parsed)) {
    reportData.qa = qaSection.parsed.map(item => ({
      question: item.question || item.title || '',
      answer: item.answer || item.content || '',
      source: item.source || null
    }));
  }

  // 处理风险提醒
  const riskSection = sections['风险提醒'];
  if (riskSection?.parsed && Array.isArray(riskSection.parsed)) {
    reportData.risks = riskSection.parsed.map(item => ({
      title: item.title || '',
      content: item.content || '',
      type: item.type || 'warning',
      source: item.source || null
    }));
  }

  return reportData;
}

// 转换数据
const reportData = transformData(rawData);

// 输出统计
console.log('=== 2025-06-30 数据转换结果 ===\n');
console.log('今日热点 TOP 3:', reportData.hotTopics.length, '条');
reportData.hotTopics.forEach((item, i) => {
  console.log(`  ${i+1}. ${item.title}`);
});

console.log('\n工具动态:', reportData.toolDynamics.length, '条');
reportData.toolDynamics.forEach((item, i) => {
  console.log(`  ${i+1}. ${item.content.substring(0, 50)}...`);
});

console.log('\n实战经验:', reportData.practice.length, '条');
reportData.practice.forEach((item, i) => {
  console.log(`  ${i+1}. ${item.title}`);
});

console.log('\n行业情报:', reportData.industry.length, '条');
reportData.industry.forEach((item, i) => {
  console.log(`  ${i+1}. ${item.title}`);
});

console.log('\n实用资源:', reportData.resources.length, '条');
reportData.resources.forEach((item, i) => {
  console.log(`  ${i+1}. ${item.title}`);
  if (item.url) console.log(`     URL: ${item.url}`);
});

console.log('\n价格情报站:', reportData.pricing.length, '条');
reportData.pricing.forEach((item, i) => {
  console.log(`  ${i+1}. ${item.title}`);
});

console.log('\n热门问答:', reportData.qa.length, '条');
reportData.qa.forEach((item, i) => {
  console.log(`  ${i+1}. Q: ${item.question}`);
});

console.log('\n风险提醒:', reportData.risks.length, '条');
reportData.risks.forEach((item, i) => {
  console.log(`  ${i+1}. ${item.title}`);
});

// 检查是否有任何空的section
console.log('\n=== 空数据检查 ===');
Object.keys(reportData).forEach(key => {
  if (reportData[key].length === 0) {
    console.log(`❌ ${key} 为空`);
  }
});