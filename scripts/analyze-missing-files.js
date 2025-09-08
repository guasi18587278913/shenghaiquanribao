const fs = require('fs');
const path = require('path');

console.log('🔍 分析文件处理失败的原因...');

const projectRoot = process.cwd();
const sourceDir = path.join(projectRoot, '历史日报整理/原始文档');
const dailyDir = path.join(projectRoot, 'daily');
const dataDir = path.join(projectRoot, 'data');

// 获取所有目录的文件
const sourceFiles = fs.readdirSync(sourceDir).filter(f => f.endsWith('.md'));
const dailyFiles = fs.readdirSync(dailyDir).filter(f => f.endsWith('.md'));
const jsonFiles = fs.readdirSync(dataDir).filter(f => f.endsWith('.json') && f !== 'index.json');

console.log(`📊 文件统计:`);
console.log(`   - 原始文档目录: ${sourceFiles.length} 个文件`);
console.log(`   - daily目录: ${dailyFiles.length} 个文件`);
console.log(`   - 最终JSON文件: ${jsonFiles.length} 个文件`);

// 日期解析函数
const parseDate = (filename) => {
  const cleanName = filename
    .replace('.md', '')
    .replace(/[()]/g, '')
    .replace(/[-+]/g, '-');
  
  const dateMatch = cleanName.match(/(\d{4}-\d{2}-\d{2})/);
  if (dateMatch) {
    return dateMatch[1];
  }
  return null;
};

// 分析每个文件
console.log('\n📋 详细分析:');

const allMdFiles = [
  ...sourceFiles.map(f => ({ file: f, dir: '原始文档', path: path.join(sourceDir, f) })),
  ...dailyFiles.map(f => ({ file: f, dir: 'daily', path: path.join(dailyDir, f) }))
];

const processedDates = new Set();
const failedFiles = [];
const emptyFiles = [];
const duplicateFiles = [];

for (const fileInfo of allMdFiles) {
  const { file, dir, path: filePath } = fileInfo;
  const targetDate = parseDate(file);
  
  if (!targetDate) {
    failedFiles.push({ file, reason: '无法解析日期', dir });
    continue;
  }
  
  // 检查是否有重复日期
  if (processedDates.has(targetDate)) {
    duplicateFiles.push({ file, date: targetDate, dir });
    continue;
  }
  
  // 检查JSON文件是否存在
  const jsonPath = path.join(dataDir, `${targetDate}.json`);
  const hasJson = fs.existsSync(jsonPath);
  
  if (!hasJson) {
    // 检查原始文件内容
    try {
      const content = fs.readFileSync(filePath, 'utf8');
      if (content.trim().length < 50) {
        emptyFiles.push({ file, date: targetDate, dir, size: content.length });
      } else {
        failedFiles.push({ file, date: targetDate, reason: '处理失败', dir });
      }
    } catch (error) {
      failedFiles.push({ file, date: targetDate, reason: '读取失败: ' + error.message, dir });
    }
  } else {
    processedDates.add(targetDate);
  }
}

console.log('\n❌ 处理失败的文件:');
failedFiles.forEach(item => {
  console.log(`   - ${item.file} (${item.dir}) -> ${item.date || '无法解析日期'} - ${item.reason}`);
});

console.log('\n📄 内容为空或过短的文件:');
emptyFiles.forEach(item => {
  console.log(`   - ${item.file} (${item.dir}) -> ${item.date} - 内容长度: ${item.size} 字符`);
});

console.log('\n🔄 重复日期的文件:');
duplicateFiles.forEach(item => {
  console.log(`   - ${item.file} (${item.dir}) -> ${item.date} - 重复日期`);
});

console.log('\n📈 成功处理统计:');
console.log(`   - 成功处理: ${processedDates.size} 个唯一日期`);
console.log(`   - 处理失败: ${failedFiles.length} 个文件`);
console.log(`   - 内容为空: ${emptyFiles.length} 个文件`);
console.log(`   - 重复跳过: ${duplicateFiles.length} 个文件`);

// 分析具体的失败原因
console.log('\n🔍 检查部分失败文件的具体内容:');
const sampleFailedFiles = failedFiles.slice(0, 3);
for (const item of sampleFailedFiles) {
  const filePath = item.dir === '原始文档' ? 
    path.join(sourceDir, item.file) : 
    path.join(dailyDir, item.file);
  
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    console.log(`\n--- ${item.file} (前200字符) ---`);
    console.log(content.substring(0, 200) + (content.length > 200 ? '...' : ''));
  } catch (error) {
    console.log(`无法读取文件 ${item.file}: ${error.message}`);
  }
}