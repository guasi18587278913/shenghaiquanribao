const fs = require('fs');
const path = require('path');

console.log('🚀 修复版批量处理脚本...');

const projectRoot = process.cwd();
const sourceDir = path.join(projectRoot, '历史日报整理/原始文档');
const dailyDir = path.join(projectRoot, 'daily');
const dataDir = path.join(projectRoot, 'data');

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

// 安全的字符串清理函数
const cleanString = (str) => {
  if (!str) return '';
  return str
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F-\u009F]/g, '') // 移除控制字符但保留换行符
    .replace(/\r\n/g, '\n') // 标准化换行符
    .replace(/\r/g, '\n')
    .replace(/"/g, '"') // 替换智能引号
    .replace(/"/g, '"')
    .replace(/'/g, "'")
    .replace(/'/g, "'")
    .replace(/—/g, '-') // 替换长破折号
    .replace(/–/g, '-') // 替换短破折号
    .replace(/…/g, '...') // 替换省略号
    .trim();
};

// 改进的Markdown解析函数
const parseMarkdownContent = (content, filename) => {
  const cleanContent = cleanString(content);
  const lines = cleanContent.split('\n').filter(line => line.trim());
  const sections = {};
  let currentSection = null;
  let currentContent = [];
  
  // 提取今日要点（通常在文档开头的概述部分）
  const highlights = [];
  let inSummary = true;
  let summaryContent = [];
  
  for (const line of lines) {
    const trimmed = cleanString(line);
    
    if (!trimmed || trimmed.startsWith('---')) continue;
    
    // 检测各种章节标题格式 - 更精确的匹配
    const isSection = 
      trimmed.match(/^[一二三四五六七八九十]+、\s*[^0-9]/) || // 中文序号（核心格式），后面不跟数字
      trimmed.match(/^[一二三四五六七八九十]+[．]\s*[^0-9]/) || // 中文序号（其他格式）
      trimmed.match(/^#+ /) || // markdown标题
      trimmed.match(/^[🔥📌💡🛠📊💬⚠️]/) || // emoji标题
      trimmed.match(/^\*\*.*\*\*$/) || // 粗体标题
      (
        (trimmed.includes('讨论') || trimmed.includes('工具') || trimmed.includes('项目') || 
         trimmed.includes('技术') || trimmed.includes('学习') || trimmed.includes('资源') || 
         trimmed.includes('分享') || trimmed.includes('商业化')) && 
        trimmed.length < 50 && 
        !trimmed.includes('【') && // 排除带群标记的内容
        !trimmed.includes('-') && // 排除列表项
        !trimmed.match(/^\d+\./) // 排除数字列表项
      );
    
    if (isSection) {
      // 结束摘要部分
      if (inSummary) {
        inSummary = false;
        // 将摘要内容转换为highlights
        summaryContent.forEach(content => {
          if (content.includes('- ')) {
            const bulletPoints = content.split('- ').filter(p => p.trim());
            bulletPoints.forEach(point => {
              const cleanPoint = cleanString(point);
              if (cleanPoint.length > 10) {
                highlights.push(cleanPoint.substring(0, 200)); // 限制长度
              }
            });
          }
        });
      }
      
      // 保存前一个章节
      if (currentSection && currentContent.length > 0) {
        const cleanedContent = currentContent.map(text => cleanString(text)).filter(text => text);
        if (cleanedContent.length > 0) {
          sections[currentSection] = {
            raw: cleanedContent.join('\n'),
            parsed: cleanedContent.map(text => ({ text: text.substring(0, 500) })) // 限制长度
          };
        }
      }
      
      // 确定章节名称
      let sectionTitle = trimmed
        .replace(/^[一二三四五六七八九十]+、\s*/, '')
        .replace(/^[一二三四五六七八九十]+[．]\s*/, '')
        .replace(/^#+\s*/, '')
        .replace(/^\*\*|\*\*$/g, '')
        .replace(/^\d+[\.、]\s*/, '')
        .trim();
      
      // 标准化章节名称
      if (sectionTitle.includes('工具') || sectionTitle.includes('编程') || sectionTitle.includes('技术') || 
          sectionTitle.includes('AI工具') || sectionTitle.includes('环境')) {
        currentSection = '🛠 工具情报';
      } else if (sectionTitle.includes('项目') || sectionTitle.includes('商业') || sectionTitle.includes('进展') ||
                 sectionTitle.includes('商业化')) {
        currentSection = '💡 实战干货';
      } else if (sectionTitle.includes('讨论') || sectionTitle.includes('交流') || sectionTitle.includes('热点')) {
        currentSection = '🔥 热门话题';
      } else if (sectionTitle.includes('问答') || sectionTitle.includes('Q') || sectionTitle.includes('答疑')) {
        currentSection = '💬 问答精选';
      } else if (sectionTitle.includes('风险') || sectionTitle.includes('注意') || sectionTitle.includes('警告')) {
        currentSection = '⚠️ 风险提示';
      } else if (sectionTitle.includes('行业') || sectionTitle.includes('动态') || sectionTitle.includes('新闻')) {
        currentSection = '📊 行业动态';
      } else if (sectionTitle.includes('学习') || sectionTitle.includes('方法') || sectionTitle.includes('心得')) {
        currentSection = '🔥 热门话题';
      } else if (sectionTitle.includes('资源') || sectionTitle.includes('分享') || sectionTitle.includes('精华')) {
        currentSection = '💡 实战干货';
      } else {
        currentSection = cleanString(sectionTitle);
      }
      
      currentContent = [];
    } else {
      // 添加内容
      if (inSummary) {
        summaryContent.push(trimmed);
      } else if (currentSection && trimmed.length > 0) {
        currentContent.push(trimmed);
      }
    }
  }
  
  // 保存最后一个章节
  if (currentSection && currentContent.length > 0) {
    const cleanedContent = currentContent.map(text => cleanString(text)).filter(text => text);
    if (cleanedContent.length > 0) {
      sections[currentSection] = {
        raw: cleanedContent.join('\n'),
        parsed: cleanedContent.map(text => ({ text: text.substring(0, 500) })) // 限制长度
      };
    }
  }
  
  // 如果没有从摘要中提取到highlights，尝试从第一个章节提取
  if (highlights.length === 0) {
    const firstSection = Object.values(sections)[0];
    if (firstSection && firstSection.parsed.length > 0) {
      firstSection.parsed.slice(0, 3).forEach(item => {
        if (item.text && item.text.length > 20) {
          highlights.push(cleanString(item.text.substring(0, 100)));
        }
      });
    }
  }
  
  // 确保有今日要点section
  if (highlights.length > 0) {
    sections['📌 今日要点'] = {
      raw: highlights.join('\n'),
      parsed: highlights.map(text => ({ text: cleanString(text) }))
    };
  }
  
  return sections;
};

// 生成摘要
const generateSummary = (sections, content) => {
  // 从原始内容的前几句话生成摘要
  const cleanContent = cleanString(content);
  const firstParagraph = cleanContent.split('\n').find(line => line.trim().length > 50);
  if (firstParagraph) {
    return cleanString(firstParagraph).substring(0, 120).replace(/[。！？].*$/, '') + '...';
  }
  
  const highlights = sections['📌 今日要点'];
  if (highlights && highlights.parsed.length > 0) {
    return highlights.parsed.slice(0, 2).map(item => cleanString(item.text)).join(', ').substring(0, 120) + '...';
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
    
    if (content.trim().length < 100) {
      console.log(`⚠️ 文件内容过短: ${file} (${content.trim().length} 字符)`);
      skippedCount++;
      continue;
    }
    
    const sections = parseMarkdownContent(content, file);
    
    if (Object.keys(sections).length === 0) {
      // 如果没有找到章节，但内容足够长，尝试将整个内容作为一个默认章节
      if (content.trim().length > 500) {
        sections['📌 今日要点'] = {
          raw: content.trim().substring(0, 1000),
          parsed: [{ text: content.trim().substring(0, 500) }]
        };
        console.log(`⚡ 没有检测到章节，使用默认格式处理: ${file}`);
      } else {
        console.log(`⚠️ 无法解析章节: ${file}`);
        skippedCount++;
        continue;
      }
    }
    
    // 创建JSON结构
    const jsonData = {
      date: targetDate,
      dayOfWeek: getDayOfWeek(targetDate),
      title: 'AI日报',
      summary: generateSummary(sections, content),
      highlights: (sections['📌 今日要点'] || { parsed: [] }).parsed.map(item => cleanString(item.text)),
      sections: sections,
      source: source,
      originalFile: file
    };
    
    // 验证JSON结构
    try {
      JSON.stringify(jsonData);
    } catch (jsonError) {
      console.log(`❌ JSON序列化失败 ${file}: ${jsonError.message}`);
      errorCount++;
      continue;
    }
    
    // 写入JSON文件
    fs.writeFileSync(jsonPath, JSON.stringify(jsonData, null, 2), 'utf8');
    
    // 验证写入的文件
    try {
      JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
      processedCount++;
      console.log(`✅ 成功处理: ${targetDate}.json (${Object.keys(sections).length} 个章节)`);
    } catch (verifyError) {
      console.log(`❌ 文件验证失败 ${file}: ${verifyError.message}`);
      fs.unlinkSync(jsonPath); // 删除有问题的文件
      errorCount++;
    }
    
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
  
  const { execSync } = require('child_process');
  try {
    execSync('node scripts/sync-index.js', { stdio: 'inherit' });
    console.log('✅ index.json更新完成');
  } catch (error) {
    console.error('❌ 更新index.json失败:', error.message);
  }
}

console.log('\n🎉 修复版处理完成！');