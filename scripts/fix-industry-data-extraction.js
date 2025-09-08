const fs = require('fs');
const path = require('path');

// 创建一个新的行业情报数据提取函数
const extractIndustryDataCode = `
function extractIndustryData(sectionData) {
  if (!sectionData) return {};
  
  const result = {
    companies: [],
    products: [],
    revenue: []
  };
  
  // 如果有parsed数据
  if (sectionData.parsed && Array.isArray(sectionData.parsed)) {
    sectionData.parsed.forEach(section => {
      if (section.type === 'section') {
        // 处理嵌套的items结构
        if (section.items && Array.isArray(section.items)) {
          section.items.forEach(item => {
            // 根据section标题分类
            if (section.title === '新品发布' || section.title === '产品发布') {
              result.products.push({
                name: item.name || item.product || item.title || '',
                description: [
                  item.features ? \`功能特点：\${item.features}\` : '',
                  item.target ? \`目标用户：\${item.target}\` : '',
                  item.pricing ? \`定价策略：\${item.pricing}\` : ''
                ].filter(Boolean).join('\\n'),
                source: item.source || section.source || null
              });
            } else if (section.title === '公司动态') {
              result.companies.push({
                company: item.name || item.company || item.title || '',
                news: item.content || item.description || item.news || '',
                action: item.action || 'general',
                source: item.source || section.source || null
              });
            } else if (section.title === '收入动态' || section.title === '财报数据') {
              result.revenue.push({
                company: item.name || item.company || item.title || '',
                data: item.content || item.data || item.description || '',
                source: item.source || section.source || null
              });
            }
          });
        }
      } else {
        // 处理扁平结构（兼容旧格式）
        if (section.title || section.text) {
          result.companies.push({
            company: section.title || section.text,
            news: section.content || section.description || '',
            action: 'general',
            source: section.source || null
          });
        }
      }
    });
  }
  
  // 如果没有parsed数据但有raw数据
  if (Object.values(result).every(arr => arr.length === 0) && sectionData.raw) {
    // 尝试解析raw数据
    const rawLines = sectionData.raw.split('\\n').filter(line => line.trim());
    let currentSection = null;
    let currentItem = null;
    
    rawLines.forEach(line => {
      if (line.match(/^(新品发布|产品发布|公司动态|收入动态|财报数据)/)) {
        currentSection = line.trim();
        currentItem = null;
      } else if (line.match(/^(产品名称|公司名称|项目名称)[:：]/)) {
        if (currentItem) {
          // 保存之前的item
          if (currentSection === '新品发布' || currentSection === '产品发布') {
            result.products.push(currentItem);
          } else if (currentSection === '公司动态') {
            result.companies.push(currentItem);
          }
        }
        const name = line.replace(/^[^：:]+[:：]\\s*/, '').trim();
        currentItem = currentSection === '新品发布' || currentSection === '产品发布' 
          ? { name, description: '' }
          : { company: name, news: '', action: 'general' };
      } else if (currentItem && line.match(/^(功能特点|目标用户|定价策略|新闻内容|动态)[:：]/)) {
        const content = line.replace(/^[^：:]+[:：]\\s*/, '').trim();
        if (currentSection === '新品发布' || currentSection === '产品发布') {
          currentItem.description += (currentItem.description ? '\\n' : '') + line;
        } else {
          currentItem.news += (currentItem.news ? '\\n' : '') + content;
        }
      }
    });
    
    // 保存最后一个item
    if (currentItem) {
      if (currentSection === '新品发布' || currentSection === '产品发布') {
        result.products.push(currentItem);
      } else if (currentSection === '公司动态') {
        result.companies.push(currentItem);
      }
    }
  }
  
  return result;
}
`;

// 读取[date].js文件
const datePath = path.join(__dirname, '../pages/[date].js');
let dateContent = fs.readFileSync(datePath, 'utf-8');

// 备份原文件
fs.writeFileSync(datePath + '.backup-industry', dateContent);

// 在文件中添加新的提取函数（在extractSectionData之前）
const insertPosition = dateContent.indexOf('function extractSectionData');
if (insertPosition !== -1) {
  dateContent = dateContent.slice(0, insertPosition) + extractIndustryDataCode + '\n\n' + dateContent.slice(insertPosition);
}

// 修改transformReportData函数中的行业情报处理部分
dateContent = dateContent.replace(
  /\/\/ 提取行业情报[\s\S]*?revenue: \[\]\s*};/,
  `// 提取行业情报 - 使用专门的解析函数
  const industry = extractIndustryData(sections['行业情报']);`
);

// 写回文件
fs.writeFileSync(datePath, dateContent);

console.log('成功添加extractIndustryData函数并更新行业情报数据处理逻辑');