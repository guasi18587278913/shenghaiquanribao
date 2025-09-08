const fs = require('fs');
const path = require('path');

// 标准的8个板块
const STANDARD_SECTIONS = [
  '今日热点 TOP 3',
  '工具动态',
  '实战经验',
  '行业情报',
  '实用资源',
  '价格情报站',
  '热门问答',
  '风险提醒'
];

// 修复缺失板块的函数
function fixMissingSections(jsonPath) {
  try {
    const content = fs.readFileSync(jsonPath, 'utf-8');
    const data = JSON.parse(content);
    
    // 确保有sections对象
    if (!data.sections) {
      data.sections = {};
    }
    
    // 检查并添加缺失的板块
    let modified = false;
    STANDARD_SECTIONS.forEach(sectionName => {
      if (!data.sections[sectionName]) {
        console.log(`  添加缺失板块: ${sectionName}`);
        data.sections[sectionName] = {
          raw: "",
          parsed: []
        };
        modified = true;
      } else if (!data.sections[sectionName].hasOwnProperty('raw')) {
        // 确保有raw属性
        data.sections[sectionName].raw = "";
        modified = true;
      } else if (!data.sections[sectionName].hasOwnProperty('parsed')) {
        // 确保有parsed属性
        data.sections[sectionName].parsed = [];
        modified = true;
      }
    });
    
    if (modified) {
      // 备份原文件
      fs.writeFileSync(jsonPath + '.backup-sections', content);
      // 写入修复后的文件
      fs.writeFileSync(jsonPath, JSON.stringify(data, null, 2), 'utf-8');
      return true;
    }
    
    return false;
  } catch (error) {
    console.error(`  错误: ${error.message}`);
    return false;
  }
}

// 获取需要修复的文件列表
const problemFiles = [
  '2025-07-02.json',
  '2025-07-07.json',
  '2025-07-08.json',
  '2025-07-09.json',
  '2025-07-10.json',
  '2025-07-11.json',
  '2025-07-14.json',
  '2025-07-15.json',
  '2025-07-16.json',
  '2025-07-17.json',
  '2025-07-18.json',
  '2025-07-21.json',
  '2025-07-22.json',
  '2025-07-23.json',
  '2025-07-24.json',
  '2025-07-25.json',
  '2025-07-29.json',
  '2025-07-30.json'
];

console.log('🔧 修复7月份缺失板块问题...\n');

let fixedCount = 0;
problemFiles.forEach(filename => {
  const jsonPath = path.join(__dirname, '../data', filename);
  if (fs.existsSync(jsonPath)) {
    console.log(`📋 处理 ${filename}:`);
    if (fixMissingSections(jsonPath)) {
      fixedCount++;
      console.log(`  ✅ 已修复\n`);
    } else {
      console.log(`  ℹ️  无需修复\n`);
    }
  } else {
    console.log(`❌ 文件不存在: ${filename}\n`);
  }
});

console.log(`\n✅ 修复完成！共修复 ${fixedCount} 个文件`);

// 重新运行综合修复脚本
console.log('\n🔄 现在重新运行综合修复脚本...\n');
const { execSync } = require('child_process');
try {
  execSync('node scripts/fix-empty-sections-comprehensive.js', { 
    stdio: 'inherit',
    cwd: path.join(__dirname, '..')
  });
} catch (error) {
  console.error('运行综合修复脚本时出错:', error.message);
}