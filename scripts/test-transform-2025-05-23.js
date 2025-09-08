const fs = require('fs');

console.log('测试2025-05-23.json数据转换逻辑...');

// 读取2025-05-23.json数据
const rawData = JSON.parse(fs.readFileSync('data/2025-05-23.json', 'utf8'));

// 测试实战干货章节转换
const practiceSection = rawData.sections['💡 实战干货'];
console.log('实战干货章节原始数据:');
console.log('有raw内容:', practiceSection.raw ? true : false);
console.log('有parsed内容:', practiceSection.parsed && practiceSection.parsed.length > 0);

// 模拟transformReportData函数的实战干货处理逻辑
const practice = [];
if (practiceSection && practiceSection.parsed) {
  let currentPractice = null;
  
  practiceSection.parsed.forEach(item => {
    if (!item.text) return;
    
    if (item.text.startsWith('场景：') || item.text.startsWith('场景:')) {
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
    } else if (currentPractice && item.text) {
      if (item.text.startsWith('方法：') || item.text.startsWith('方法:')) {
        currentPractice.method = item.text.replace(/^方法[：:]/, '').trim();
      } else if (item.text.startsWith('结果：') || item.text.startsWith('结果:')) {
        currentPractice.result = item.text.replace(/^结果[：:]/, '');
      } else if (item.text.startsWith('来源：') || item.text.startsWith('来源:')) {
        currentPractice.source = item.text.replace(/^来源[：:]/, '');
      }
    }
  });
  
  if (currentPractice) {
    practice.push(currentPractice);
  }
}

console.log('\n转换后的实战干货数量:', practice.length);
practice.forEach((item, index) => {
  console.log(`实战干货 ${index + 1}: ${item.title}`);
});

// 测试行业动态章节转换
const industrySection = rawData.sections['📊 行业动态'];
console.log('\n行业动态章节原始数据:');
console.log('有raw内容:', industrySection.raw ? true : false);
console.log('有parsed内容:', industrySection.parsed && industrySection.parsed.length > 0);

const industry = {
  companies: [],
  products: [],
  revenue: []
};

if (industrySection && industrySection.parsed) {
  industrySection.parsed.forEach((item, index) => {
    if (item.type === 'paragraph' && item.text) {
      // 提取段落中的主题（如果有**标记）
      const match = item.text.match(/\*\*(.*?)\*\*：(.*)/);
      if (match) {
        const title = match[1];
        const content = match[2];
        industry.companies.push({
          company: title,
          news: content,
          action: 'general'
        });
      } else {
        // 如果没有明确主题，使用通用标题
        industry.companies.push({
          company: `行业动态 ${index + 1}`,
          news: item.text,
          action: 'general'
        });
      }
    } else if (item.type === 'list' && item.text) {
      // 处理列表项格式
      const match = item.text.match(/\*\*(.*?)\*\*/);
      if (match) {
        const title = match[1];
        industry.companies.push({
          company: title,
          news: item.text,
          action: 'general'
        });
      } else {
        industry.companies.push({
          company: `动态 ${index + 1}`,
          news: item.text,
          action: 'general'
        });
      }
    }
  });
}

console.log('\n转换后的行业动态数量:', industry.companies.length);
industry.companies.forEach((item, index) => {
  console.log(`行业动态 ${index + 1}: ${item.company}`);
});