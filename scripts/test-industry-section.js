const fs = require('fs');
const path = require('path');

// 测试行业动态数据提取
const dataFile = path.join(process.cwd(), 'data/2025-05-23.json');
const rawData = JSON.parse(fs.readFileSync(dataFile, 'utf8'));

console.log('📊 测试行业动态数据提取...\n');

// 检查原始数据
const industrySection = rawData.sections['行业动态'] || rawData.sections['📊 行业动态'];
console.log('原始数据存在:', !!industrySection);
if (industrySection) {
  console.log('parsed数组长度:', industrySection.parsed.length);
  console.log('\n原始parsed内容:');
  industrySection.parsed.forEach((item, index) => {
    console.log(`${index + 1}. ${item.text}`);
  });
}

// 模拟数据转换逻辑
console.log('\n\n📊 模拟数据转换...\n');

const industry = {
  companies: [],
  products: [],
  revenue: []
};

if (industrySection && industrySection.parsed) {
  industrySection.parsed.forEach(item => {
    if (item.text) {
      console.log('\n处理文本:', item.text);
      
      if (item.text.includes('新产品:') || item.text.includes('产品:')) {
        console.log('  -> 识别为产品');
        industry.products.push({
          title: item.text.split(':')[1] || item.text,
          description: item.text,
          impact: 'high'
        });
      } else if (item.text.includes('工具更新:') || item.text.includes('平台动态:')) {
        console.log('  -> 识别为公司/更新');
        // 修复后的提取逻辑
        let name = '未知公司';
        const match = item.text.match(/\*\*(.*?)\*\*/);
        if (match) {
          name = match[1];
          console.log('  -> 提取到名称:', name);
        }
        industry.companies.push({
          name: name,
          description: item.text,
          action: 'update'
        });
      } else {
        console.log('  -> 识别为一般动态');
        industry.companies.push({
          name: '行业动态',
          description: item.text,
          action: 'general'
        });
      }
    }
  });
}

console.log('\n\n📊 转换结果:\n');
console.log('产品数量:', industry.products.length);
console.log('公司/更新数量:', industry.companies.length);
console.log('收入数量:', industry.revenue.length);

console.log('\n详细内容:');
console.log('\n产品:');
industry.products.forEach((product, index) => {
  console.log(`${index + 1}. ${product.title}`);
});

console.log('\n公司/更新:');
industry.companies.forEach((company, index) => {
  console.log(`${index + 1}. ${company.name} - ${company.action}`);
  console.log(`   ${company.description.substring(0, 100)}...`);
});

// 最终判断
console.log('\n\n✨ 结果: 行业动态板块应该', 
  (industry.companies.length > 0 || industry.products.length > 0) ? '显示内容' : '显示为空');