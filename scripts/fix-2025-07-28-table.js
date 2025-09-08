const fs = require('fs');
const path = require('path');

// 读取原始markdown文件
const mdPath = path.join(__dirname, '../历史日报整理/原始文档/2025-07-28.md');
const mdContent = fs.readFileSync(mdPath, 'utf-8');

// 备份当前JSON文件
const jsonPath = path.join(__dirname, '../data/2025-07-28.json');
const currentData = JSON.parse(fs.readFileSync(jsonPath, 'utf-8'));
fs.writeFileSync(jsonPath + '.backup-table-fix', JSON.stringify(currentData, null, 2));

// 解析表格的函数
function parseTable(tableText) {
  const lines = tableText.trim().split('\n');
  const tools = [];
  
  // 表格格式是：每4行为一组（名称、用途、价格、获取方式）
  let i = 0;
  while (i < lines.length) {
    if (i + 3 < lines.length) {
      const name = lines[i].trim();
      const purpose = lines[i + 1].trim();
      const price = lines[i + 2].trim();
      const access = lines[i + 3].trim();
      
      if (name && purpose) {
        tools.push({
          name: name,
          purpose: purpose,
          price: price,
          access: access
        });
      }
      i += 4;
    } else {
      break;
    }
  }
  
  return tools;
}

// 解析实用资源部分
const resourceSection = mdContent.match(/🎯 实用资源\n\n([\s\S]*?)(?=\n💰|$)/);
if (resourceSection) {
  const content = resourceSection[1];
  
  // 解析工具推荐表格
  const toolsMatch = content.match(/工具推荐\n工具名称\n用途\n价格\n获取方式\n([\s\S]*?)\n\n/);
  let tools = [];
  if (toolsMatch) {
    tools = parseTable(toolsMatch[1]);
  }
  
  // 解析教程与文档
  const resourcesMatch = content.match(/教程与文档\n([\s\S]*?)$/);
  let resources = [];
  if (resourcesMatch) {
    const resourceText = resourcesMatch[1];
    const resourceBlocks = resourceText.split(/\n(?=资源名称：)/);
    
    resources = resourceBlocks.map(block => {
      const nameMatch = block.match(/资源名称：(.+?)\n/);
      const audienceMatch = block.match(/适合人群：(.+?)\n/);
      const linkMatch = block.match(/获取链接：\n?([\s\S]+?)(?=\n\n|$)/);
      
      return {
        name: nameMatch ? nameMatch[1].trim() : '',
        audience: audienceMatch ? audienceMatch[1].trim() : '',
        link: linkMatch ? linkMatch[1].trim().replace(/\n\s+/g, ' ') : ''
      };
    }).filter(r => r.name);
  }
  
  // 更新JSON数据
  currentData.sections["实用资源"].parsed = [
    {
      type: "section",
      title: "工具推荐",
      tools: tools
    },
    {
      type: "section",
      title: "教程与文档",
      resources: resources
    }
  ];
}

// 保存更新后的JSON
fs.writeFileSync(jsonPath, JSON.stringify(currentData, null, 2), 'utf-8');

console.log('成功修复 2025-07-28.json 的实用资源部分');
console.log('工具推荐数量:', currentData.sections["实用资源"].parsed[0].tools.length);
console.log('教程文档数量:', currentData.sections["实用资源"].parsed[1].resources.length);