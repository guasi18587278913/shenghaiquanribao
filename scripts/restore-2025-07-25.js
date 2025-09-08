const fs = require('fs');
const path = require('path');

console.log('开始恢复2025-07-25.json文件...');

try {
  // 读取备份文件
  let content = fs.readFileSync(path.join(__dirname, '../data/2025-07-25.json.backup'), 'utf8');
  
  console.log('原始文件大小:', content.length);
  
  // 简单的字符串替换修复常见的引号问题
  const fixes = [
    // 修复summary字段
    ['Claude Code重磅更新"子智能体(Sub agents)"功能', 'Claude Code重磅更新\\"子智能体(Sub agents)\\"功能'],
    // 修复raw字段中的引号
    ['"规范驱动开发"', '\\"规范驱动开发\\"'],
    ['"网络大动脉"', '\\"网络大动脉\\"'],
    ['"埋头开发"', '\\"埋头开发\\"'],
    ['"抬头搞流量"', '\\"抬头搞流量\\"'],
    ['"梯子"', '\\"梯子\\"'],
    ['"Sub agents"', '\\"Sub agents\\"'],
    ['"全屏都绿了"', '\\"全屏都绿了\\"'],
    ['"多上站还是上高质量站"', '\\"多上站还是上高质量站\\"'],
    ['"流量获取"', '\\"流量获取\\"'],
    ['"产品裂变"', '\\"产品裂变\\"'],
    // 修复常见的引用文本
    ['"cc出sub agents了！', '\\"cc出sub agents了！'],
    ['搞定呀！"', '搞定呀！\\"'],
    ['"我昨天换了个稳定的clash', '\\"我昨天换了个稳定的clash'],
    ['不维护了。"', '不维护了。\\"'],
    ['"新手评数量，老手评质量。"', '\\"新手评数量，老手评质量。\\"'],
    ['"抓紧完成产品的上线和开发呀', '\\"抓紧完成产品的上线和开发呀'],
    ['产品裂变等内容。"', '产品裂变等内容。\\"']
  ];
  
  fixes.forEach(([from, to]) => {
    content = content.replace(new RegExp(from.replace(/[.*+?^${}()|[\]\\]/g, '\\\\$&'), 'g'), to);
  });
  
  // 验证JSON
  try {
    const data = JSON.parse(content);
    console.log('✅ JSON格式验证通过');
    console.log('章节数量:', Object.keys(data.sections).length);
    console.log('可用章节:', Object.keys(data.sections).join(', '));
    
    // 写入修复后的文件
    fs.writeFileSync(path.join(__dirname, '../data/2025-07-25.json'), content);
    console.log('✅ 文件恢复成功');
    
  } catch (error) {
    console.log('❌ JSON验证失败:', error.message);
    console.log('仍然存在JSON语法错误，但备份文件已尝试修复');
  }
  
} catch (error) {
  console.error('❌ 读取备份文件失败:', error.message);
}