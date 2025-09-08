const fs = require('fs');
const path = require('path');

console.log('🚀 开始批量处理所有日报文件...');

const projectRoot = process.cwd();
const sourceDir = path.join(projectRoot, '历史日报整理/原始文档');
const dailyDir = path.join(projectRoot, 'daily');
const dataDir = path.join(projectRoot, 'data');

// 确保目录存在
if (!fs.existsSync(sourceDir)) {
  console.error('❌ 源目录不存在:', sourceDir);
  process.exit(1);
}

if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// 获取所有.md文件
const getAllMdFiles = (dir) => {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir)
    .filter(file => file.endsWith('.md'))
    .map(file => ({
      file,
      fullPath: path.join(dir, file),
      source: path.basename(dir)
    }));
};

const sourceFiles = getAllMdFiles(sourceDir);
const dailyFiles = getAllMdFiles(dailyDir);
const allFiles = [...sourceFiles, ...dailyFiles];

console.log(`📁 找到 ${allFiles.length} 个markdown文件`);
console.log(`   - 源目录: ${sourceFiles.length} 个文件`);
console.log(`   - daily目录: ${dailyFiles.length} 个文件`);

// 日期解析函数
const parseDate = (filename) => {
  // 处理各种文件名格式
  const cleanName = filename
    .replace('.md', '')
    .replace(/[()]/g, '')
    .replace(/[-+]/g, '-');
  
  // 提取基本日期格式 YYYY-MM-DD
  const dateMatch = cleanName.match(/(\d{4}-\d{2}-\d{2})/);
  if (dateMatch) {
    return dateMatch[1];
  }
  
  return null;
};

// Markdown解析函数
const parseMarkdownContent = (content, filename) => {
  const lines = content.split('\n').filter(line => line.trim());
  const sections = {};
  let currentSection = null;
  let currentContent = [];
  
  for (const line of lines) {
    const trimmed = line.trim();
    
    // 跳过空行和markdown元数据
    if (!trimmed || trimmed.startsWith('---') || trimmed.startsWith('title:') || 
        trimmed.startsWith('date:') || trimmed.startsWith('categories:')) {
      continue;
    }
    
    // 检测章节标题
    if (trimmed.startsWith('#') || trimmed.startsWith('**') || 
        /^[🔥📌💡🛠📊💬⚠️]/.test(trimmed)) {
      
      // 保存前一个章节
      if (currentSection && currentContent.length > 0) {
        sections[currentSection] = {
          raw: currentContent.join('\n'),
          parsed: currentContent.map(text => ({ text: text.trim() }))
        };
      }
      
      // 开始新章节
      let sectionTitle = trimmed
        .replace(/^#+\s*/, '')
        .replace(/^\*\*|\*\*$/g, '')
        .trim();
      
      // 标准化章节名称
      if (sectionTitle.includes('今日要点') || sectionTitle.includes('📌')) {
        currentSection = '📌 今日要点';
      } else if (sectionTitle.includes('热门话题') || sectionTitle.includes('🔥')) {
        currentSection = '🔥 热门话题';
      } else if (sectionTitle.includes('工具情报') || sectionTitle.includes('🛠')) {
        currentSection = '🛠 工具情报';
      } else if (sectionTitle.includes('实战干货') || sectionTitle.includes('💡')) {
        currentSection = '💡 实战干货';
      } else if (sectionTitle.includes('行业动态') || sectionTitle.includes('📊')) {
        currentSection = '📊 行业动态';
      } else if (sectionTitle.includes('问答精选') || sectionTitle.includes('💬')) {
        currentSection = '💬 问答精选';
      } else if (sectionTitle.includes('风险提示') || sectionTitle.includes('⚠️')) {
        currentSection = '⚠️ 风险提示';
      } else {
        currentSection = sectionTitle;
      }
      
      currentContent = [];
    } else if (currentSection) {
      // 添加内容到当前章节
      if (trimmed.length > 0) {
        currentContent.push(trimmed);
      }
    }
  }
  
  // 保存最后一个章节
  if (currentSection && currentContent.length > 0) {
    sections[currentSection] = {
      raw: currentContent.join('\n'),
      parsed: currentContent.map(text => ({ text: text.trim() }))
    };
  }
  
  return sections;
};

// 生成摘要
const generateSummary = (sections) => {
  const highlights = sections['📌 今日要点'] || sections['今日要点'];
  if (highlights && highlights.parsed.length > 0) {
    return highlights.parsed.slice(0, 2).map(item => item.text).join(', ');
  }
  
  // 从其他章节生成摘要
  const firstSection = Object.values(sections)[0];
  if (firstSection && firstSection.parsed.length > 0) {
    return firstSection.parsed[0].text.substring(0, 100) + '...';
  }
  
  return 'AI日报内容精选';
};

// 获取星期几
const getDayOfWeek = (dateStr) => {
  const date = new Date(dateStr);
  const days = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
  return days[date.getDay()];
};

let processedCount = 0;
let skippedCount = 0;
let errorCount = 0;

// 处理每个文件
for (const fileInfo of allFiles) {
  const { file, fullPath, source } = fileInfo;
  const targetDate = parseDate(file);
  
  if (!targetDate) {
    console.log(`⚠️ 跳过无法解析日期的文件: ${file}`);
    skippedCount++;
    continue;
  }
  
  const jsonPath = path.join(dataDir, `${targetDate}.json`);
  
  // 如果JSON文件已存在，跳过
  if (fs.existsSync(jsonPath)) {
    console.log(`⏭️ 跳过已存在的文件: ${targetDate}.json`);
    skippedCount++;
    continue;
  }
  
  try {
    console.log(`🔄 处理: ${file} -> ${targetDate}.json`);
    
    // 读取和解析markdown文件
    const content = fs.readFileSync(fullPath, 'utf8');
    const sections = parseMarkdownContent(content, file);
    
    if (Object.keys(sections).length === 0) {
      console.log(`⚠️ 文件内容为空或无法解析: ${file}`);
      skippedCount++;
      continue;
    }
    
    // 创建JSON结构
    const jsonData = {
      date: targetDate,
      dayOfWeek: getDayOfWeek(targetDate),
      title: 'AI日报',
      summary: generateSummary(sections),
      highlights: (sections['📌 今日要点'] || sections['今日要点'] || { parsed: [] }).parsed.map(item => item.text),
      sections: sections,
      source: source,
      originalFile: file
    };
    
    // 写入JSON文件
    fs.writeFileSync(jsonPath, JSON.stringify(jsonData, null, 2), 'utf8');
    processedCount++;
    
    console.log(`✅ 成功处理: ${targetDate}.json`);
    
  } catch (error) {
    console.error(`❌ 处理失败 ${file}:`, error.message);
    errorCount++;
  }
}

console.log('\n📊 处理完成统计:');
console.log(`   ✅ 成功处理: ${processedCount} 个文件`);
console.log(`   ⏭️ 跳过文件: ${skippedCount} 个文件`);
console.log(`   ❌ 处理失败: ${errorCount} 个文件`);
console.log(`   📁 总计文件: ${allFiles.length} 个文件`);

if (processedCount > 0) {
  console.log('\n🔄 正在更新index.json...');
  
  // 运行同步脚本
  const { execSync } = require('child_process');
  try {
    execSync('node scripts/sync-index.js', { stdio: 'inherit' });
    console.log('✅ index.json更新完成');
  } catch (error) {
    console.error('❌ 更新index.json失败:', error.message);
  }
}

console.log('\n🎉 批量处理完成！');