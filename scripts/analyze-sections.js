const fs = require('fs');
const path = require('path');

const dataDir = path.join(__dirname, '..', 'data');
const files = fs.readdirSync(dataDir).filter(f => f.endsWith('.json') && f !== 'index.json');

console.log('扫描所有JSON文件的版块结构：');
console.log('='.repeat(50));

const sectionStats = {};
const fileStructures = [];

files.forEach(file => {
  try {
    const data = JSON.parse(fs.readFileSync(path.join(dataDir, file), 'utf8'));
    if (data.sections) {
      const sections = Object.keys(data.sections);
      console.log(`${file}: [${sections.join(', ')}]`);
      
      fileStructures.push({
        file,
        sections,
        date: data.date
      });
      
      sections.forEach(section => {
        sectionStats[section] = (sectionStats[section] || 0) + 1;
      });
    }
  } catch (e) {
    console.log(`${file}: 解析错误 - ${e.message}`);
  }
});

console.log('\n版块使用统计：');
console.log('='.repeat(50));
Object.entries(sectionStats)
  .sort((a, b) => b[1] - a[1])
  .forEach(([section, count]) => {
    console.log(`${section}: ${count}个文件`);
  });

console.log('\n需要转换的文件数量:', files.length);