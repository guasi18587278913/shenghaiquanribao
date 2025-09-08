const fs = require('fs');
const path = require('path');

console.log('开始同步index.json与实际文件...');

const dataDir = path.join(process.cwd(), 'data');
const indexPath = path.join(dataDir, 'index.json');

// 读取当前index.json
const indexData = JSON.parse(fs.readFileSync(indexPath, 'utf8'));

// 获取所有实际存在的JSON文件（除了index.json）
const actualFiles = fs.readdirSync(dataDir)
  .filter(file => file.endsWith('.json') && file !== 'index.json' && !file.endsWith('.backup'))
  .map(file => file.replace('.json', ''));

console.log(`找到 ${actualFiles.length} 个实际文件：`);
actualFiles.forEach(file => console.log(`  - ${file}.json`));

// 过滤index.json中的reports，只保留实际存在文件的条目
const filteredReports = indexData.reports.filter(report => {
  const exists = actualFiles.includes(report.date);
  if (!exists) {
    console.log(`❌ 移除不存在的文件条目: ${report.date}`);
  }
  return exists;
});

console.log(`\n过滤前: ${indexData.reports.length} 个条目`);
console.log(`过滤后: ${filteredReports.length} 个条目`);
console.log(`移除了: ${indexData.reports.length - filteredReports.length} 个不存在的条目`);

// 检查是否有文件存在但index.json中没有条目
const missingInIndex = actualFiles.filter(file => 
  !indexData.reports.some(report => report.date === file)
);

if (missingInIndex.length > 0) {
  console.log(`\n⚠️ 发现 ${missingInIndex.length} 个文件在index.json中缺失：`);
  missingInIndex.forEach(file => {
    console.log(`  - ${file}.json`);
    // 为缺失的文件添加基本条目
    filteredReports.push({
      "date": file,
      "title": "AI日报"
    });
  });
}

// 按日期排序
filteredReports.sort((a, b) => new Date(a.date) - new Date(b.date));

// 更新index.json
const updatedIndexData = {
  ...indexData,
  reports: filteredReports
};

// 写入更新后的index.json
fs.writeFileSync(indexPath, JSON.stringify(updatedIndexData, null, 2), 'utf8');

console.log(`\n✅ index.json已更新，现在包含 ${filteredReports.length} 个条目`);
console.log('同步完成！');