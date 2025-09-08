const fs = require('fs');
const path = require('path');

console.log('开始批量修复2025年6月3-6日数据...\n');

const scripts = [
  'fix-2025-06-03-comprehensive.js',
  'fix-2025-06-04-comprehensive.js', 
  'fix-2025-06-05-comprehensive.js',
  'fix-2025-06-06-comprehensive.js'
];

const scriptsDir = '/Users/yadong/Desktop/产品开发/AI日报可视化/scripts';
let successCount = 0;
let failureCount = 0;

for (const script of scripts) {
  const scriptPath = path.join(scriptsDir, script);
  const date = script.match(/(\d{4}-\d{2}-\d{2})/)[1];
  
  try {
    console.log(`\n--- 执行 ${date} 数据修复 ---`);
    
    // 检查脚本文件是否存在
    if (!fs.existsSync(scriptPath)) {
      throw new Error(`脚本文件不存在: ${scriptPath}`);
    }
    
    // 执行脚本
    require(scriptPath);
    
    console.log(`✓ ${date} 数据修复成功`);
    successCount++;
    
  } catch (error) {
    console.error(`✗ ${date} 数据修复失败:`, error.message);
    failureCount++;
  }
}

console.log('\n=== 批量修复完成 ===');
console.log(`成功: ${successCount} 个文件`);
console.log(`失败: ${failureCount} 个文件`);

if (failureCount === 0) {
  console.log('\n🎉 所有文件修复成功！');
  
  // 验证所有JSON文件
  console.log('\n--- 验证JSON文件格式 ---');
  const dates = ['2025-06-03', '2025-06-04', '2025-06-05', '2025-06-06'];
  
  for (const date of dates) {
    const jsonPath = `/Users/yadong/Desktop/产品开发/AI日报可视化/data/${date}.json`;
    try {
      const data = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
      console.log(`✓ ${date}: 有效JSON - 包含 ${Object.keys(data).length} 个部分`);
      
      // 统计各部分内容数量
      const sections = [
        'dailyHighlights', 'hotTopics', 'toolNews', 
        'practice', 'industry', 'qa', 'riskWarning'
      ];
      
      for (const section of sections) {
        if (data[section]) {
          const count = Array.isArray(data[section]) ? data[section].length : '对象';
          console.log(`  - ${section}: ${count} 条`);
        }
      }
      
    } catch (error) {
      console.error(`✗ ${date}: JSON格式错误 - ${error.message}`);
    }
  }
  
} else {
  console.log('\n⚠️ 部分文件修复失败，请检查错误信息。');
}

console.log('\n--- 处理完成 ---');