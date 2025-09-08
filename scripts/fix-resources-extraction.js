const fs = require('fs');
const path = require('path');

// 创建一个新的实用资源数据提取函数
const extractResourcesDataCode = `
function extractResourcesData(sectionData) {
  if (!sectionData) return [];
  
  const result = [];
  
  // 如果有parsed数据，处理嵌套的section结构（如5月23日的数据）
  if (sectionData.parsed && Array.isArray(sectionData.parsed)) {
    sectionData.parsed.forEach(section => {
      if (section.type === 'section') {
        // 处理工具推荐部分
        if (section.title === '工具推荐' && section.tools) {
          section.tools.forEach(tool => {
            result.push({
              title: tool.name || '工具名称',
              content: [
                tool.purpose ? \`用途：\${tool.purpose}\` : '',
                tool.price ? \`价格：\${tool.price}\` : '',
                tool.access ? \`获取方式：\${tool.access}\` : ''
              ].filter(Boolean).join('\\n'),
              core: tool.purpose || '',
              type: 'tool',
              source: tool.source || null,
              items: []
            });
          });
        }
        // 处理教程与文档部分
        else if (section.title === '教程与文档' && section.resources) {
          section.resources.forEach(resource => {
            result.push({
              title: resource.name || '资源名称',
              content: [
                resource.audience ? \`适合人群：\${resource.audience}\` : '',
                resource.link ? \`获取链接：\${resource.link}\` : ''
              ].filter(Boolean).join('\\n'),
              core: resource.audience || '',
              type: 'resource',
              source: resource.source || null,
              items: []
            });
          });
        }
      } else {
        // 处理扁平结构（兼容旧格式）
        if (section.title || section.text) {
          result.push({
            title: section.title || section.text,
            content: section.content || section.text || section.title,
            core: section.core || section.text || section.title,
            type: section.type || 'text',
            source: section.source || null,
            items: section.items || []
          });
        }
      }
    });
  }
  
  // 如果没有parsed数据但有raw数据，使用通用提取
  if (result.length === 0 && sectionData.raw) {
    // 使用extractSectionData的逻辑作为后备
    const rawContent = sectionData.raw.trim();
    if (rawContent) {
      // 按段落分组
      const paragraphs = rawContent.split('\\n\\n').filter(p => p.trim() && p.length > 10);
      paragraphs.forEach(paragraph => {
        const lines = paragraph.split('\\n').filter(line => line.trim());
        if (lines.length > 0) {
          result.push({
            title: lines[0].replace(/^[^a-zA-Z\u4e00-\u9fa5]*/, '').trim(),
            content: paragraph.trim(),
            core: paragraph.trim(),
            type: 'text',
            source: null,
            items: []
          });
        }
      });
    }
  }
  
  return result;
}
`;

// 读取[date].js文件
const datePath = path.join(__dirname, '../pages/[date].js');
let dateContent = fs.readFileSync(datePath, 'utf-8');

// 备份原文件
fs.writeFileSync(datePath + '.backup-resources', dateContent);

// 在extractIndustryData函数之后添加新的提取函数
const insertPosition = dateContent.indexOf('function extractSectionData');
if (insertPosition !== -1) {
  dateContent = dateContent.slice(0, insertPosition) + extractResourcesDataCode + '\n\n' + dateContent.slice(insertPosition);
}

// 修改transformReportData函数中的实用资源处理部分
dateContent = dateContent.replace(
  '// 提取实用资源\n  const resources = extractSectionData(sections[\'实用资源\']);',
  '// 提取实用资源 - 使用专门的解析函数\n  const resources = extractResourcesData(sections[\'实用资源\']);'
);

// 写回文件
fs.writeFileSync(datePath, dateContent);

console.log('成功添加extractResourcesData函数并更新实用资源数据处理逻辑');