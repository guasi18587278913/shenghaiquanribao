const fs = require('fs');

// Copy the transformReportData function from pages/[date].js
function transformReportData(rawData) {
  if (!rawData || !rawData.sections) {
    return null;
  }

  const sections = rawData.sections;
  
  // 提取实战干货
  const practice = [];
  const practiceSection = sections['实战干货'] || sections['💡 实战干货'];
  console.log('实战干货 section found:', !!practiceSection);
  if (practiceSection) {
    console.log('实战干货 parsed items:', practiceSection.parsed.length);
  }
  
  // 提取行业动态
  const industry = {
    companies: [],
    products: [],
    revenue: []
  };
  const industrySection = sections['行业动态'] || sections['📊 行业动态'];
  console.log('行业动态 section found:', !!industrySection);
  if (industrySection) {
    console.log('行业动态 parsed items:', industrySection.parsed.length);
  }

  // 提取风险提示
  const riskWarning = [];
  const riskSection = sections['风险提示'] || sections['⚠️ 风险提示'] || sections['🚨 风险提醒'];
  console.log('风险提示 section found:', !!riskSection);
  if (riskSection) {
    console.log('风险提示 parsed items:', riskSection.parsed.length);
  }

  return {
    practice: practice.length,
    industry: industry.companies.length + industry.products.length,
    riskWarning: riskWarning.length
  };
}

// Test with the actual data
const rawData = JSON.parse(fs.readFileSync('data/2025-05-24.json', 'utf8'));
console.log('Testing data transformation...');
const result = transformReportData(rawData);
console.log('Result:', result);