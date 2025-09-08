const fs = require('fs');
const path = require('path');

function fixJsonStructure(date) {
  const filePath = path.join(__dirname, '..', 'data', `${date}.json`);
  
  if (!fs.existsSync(filePath)) {
    console.log(`文件不存在: ${filePath}`);
    return;
  }

  const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

  // 创建新的sections结构
  const newSections = {
    "热门话题": data.sections["热门话题"] || { raw: "", parsed: [] },
    "工具情报": data.sections["工具情报"] || { raw: "", parsed: [] },
    "实战干货": data.sections["实战干货"] || { raw: "", parsed: [] },
    "行业动态": data.sections["行业动态"] || { raw: "", parsed: [] },
    "问答精选": data.sections["问答精选"] || { raw: "", parsed: [] }
  };

  // 如果存在以日期为键的section，将其内容移动到"今日要点"
  const dateKey = Object.keys(data.sections).find(key => key.includes(date.split('-')[0])); // 找到包含年份的键
  if (dateKey && data.sections[dateKey]) {
    newSections["今日要点"] = data.sections[dateKey];
  }

  // 删除空的或重复的板块
  delete data.sections["🔥 热门话题"];
  if (dateKey) {
    delete data.sections[dateKey];
  }

  // 更新数据结构
  data.sections = newSections;

  // 备份原文件
  const backupPath = filePath + '.backup';
  fs.writeFileSync(backupPath, JSON.stringify(JSON.parse(fs.readFileSync(filePath, 'utf8')), null, 2));
  console.log(`已备份原文件到: ${backupPath}`);

  // 写入修复后的文件
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
  console.log(`已修复文件: ${filePath}`);
}

// 修复两个日期的文件
fixJsonStructure('2025-07-21');
fixJsonStructure('2025-07-22');

console.log('修复完成！');