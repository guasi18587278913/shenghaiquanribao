const fs = require('fs');
const path = require('path');

// 读取index.json
const indexPath = path.join(__dirname, '../data/index.json');
const indexData = JSON.parse(fs.readFileSync(indexPath, 'utf8'));

// 备份原始文件
fs.writeFileSync(indexPath + '.backup', JSON.stringify(indexData, null, 2));

// 过滤掉包含backup的日期
indexData.reports = indexData.reports.filter(report => {
  // 只保留标准的日期格式 YYYY-MM-DD
  const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
  return dateRegex.test(report.date);
});

// 确保日期排序
indexData.reports.sort((a, b) => b.date.localeCompare(a.date));

// 保存清理后的index.json
fs.writeFileSync(indexPath, JSON.stringify(indexData, null, 2));

console.log('✅ index.json 清理完成');
console.log(`移除了非标准日期格式的条目`);
console.log(`当前共有 ${indexData.reports.length} 个有效日报`);