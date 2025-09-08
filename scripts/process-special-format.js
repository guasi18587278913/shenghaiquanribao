const fs = require('fs');
const path = require('path');

// 解析特殊格式的markdown内容
const parseSpecialMarkdown = (content) => {
  const lines = content.split('\n');
  const sections = {};
  let currentSection = null;
  let currentContent = [];
  let highlights = [];
  
  // 首先提取文档开头的总结段落作为今日要点
  let summaryEnd = false;
  let summaryLines = [];
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();
    
    // 检测是否是【】格式的标题
    if (trimmed.startsWith('【') && trimmed.endsWith('】')) {
      summaryEnd = true;
      
      // 保存前一个章节
      if (currentSection && currentContent.length > 0) {
        sections[currentSection] = {
          raw: currentContent.join('\n'),
          parsed: parseContent(currentContent)
        };
      }
      
      // 映射标题到标准板块
      const title = trimmed.slice(1, -1); // 去掉【】
      
      if (title.includes('高价值信息')) {
        // 需要进一步解析子章节
        currentSection = null;
        currentContent = [];
      } else if (title.includes('学员项目')) {
        currentSection = '💡 实战干货';
      } else if (title.includes('常见问题')) {
        currentSection = '❓ 问答精选';
      } else if (title.includes('社群动态')) {
        currentSection = '📊 行业动态';
      } else if (title.includes('待关注问题')) {
        currentSection = '⚠️ 风险提示';
      } else {
        currentSection = title;
      }
      
      currentContent = [];
    } else if (!summaryEnd && trimmed.length > 0) {
      // 收集开头的总结内容
      summaryLines.push(trimmed);
    } else if (currentSection !== null && trimmed.length > 0) {
      currentContent.push(trimmed);
    } else if (currentSection === null && trimmed.length > 0) {
      // 处理高价值信息梳理的子章节
      if (trimmed.startsWith('- 工具选择与使用心得')) {
        currentSection = '🛠 工具情报';
        currentContent = [];
      } else if (trimmed.startsWith('- API选择与调用')) {
        if (currentSection && currentContent.length > 0) {
          sections[currentSection] = {
            raw: currentContent.join('\n'),
            parsed: parseContent(currentContent)
          };
        }
        currentSection = '🔥 热门话题';
        currentContent = [];
      } else if (currentSection && trimmed.length > 0) {
        currentContent.push(trimmed);
      }
    }
  }
  
  // 保存最后一个章节
  if (currentSection && currentContent.length > 0) {
    sections[currentSection] = {
      raw: currentContent.join('\n'),
      parsed: parseContent(currentContent)
    };
  }
  
  // 处理总结内容为今日要点
  if (summaryLines.length > 0) {
    const summaryText = summaryLines.join(' ');
    // 根据句号分割要点
    const points = summaryText.split(/[。！]/).filter(p => p.trim().length > 20);
    highlights = points.slice(0, 3).map(p => p.trim() + '。');
    
    sections['📌 今日要点'] = {
      raw: highlights.join('\n'),
      parsed: highlights.map(text => ({ text }))
    };
  }
  
  return { sections, highlights };
};

// 解析内容为结构化数组
const parseContent = (contentLines) => {
  const parsed = [];
  
  for (const line of contentLines) {
    const trimmed = line.trim();
    if (trimmed.length > 0) {
      // 检查是否包含来源信息 (by XXX)
      const sourceMatch = trimmed.match(/\(by ([^)]+)\)/);
      const source = sourceMatch ? sourceMatch[1] : null;
      
      parsed.push({
        text: trimmed,
        ...(source && { source })
      });
    }
  }
  
  return parsed;
};

// 获取星期几
const getDayOfWeek = (dateStr) => {
  const date = new Date(dateStr);
  const days = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
  return days[date.getDay()];
};

// 主处理函数
const processFile = async (inputPath, outputPath) => {
  try {
    // 读取markdown文件
    const content = fs.readFileSync(inputPath, 'utf8');
    
    // 解析内容
    const { sections, highlights } = parseSpecialMarkdown(content);
    
    // 提取日期
    const filename = path.basename(inputPath);
    const dateMatch = filename.match(/(\d{4}-\d{2}-\d{2})/);
    const date = dateMatch ? dateMatch[1] : '2025-06-02';
    
    // 生成摘要
    const firstParagraph = content.split('\n').find(line => line.trim().length > 50);
    const summary = firstParagraph ? 
      firstParagraph.trim().substring(0, 150) + '...' : 
      'AI日报内容精选';
    
    // 创建JSON结构
    const jsonData = {
      date: date,
      dayOfWeek: getDayOfWeek(date),
      title: 'AI日报',
      summary: summary,
      highlights: highlights.length > 0 ? highlights : [
        'Cursor连接问题解决方案明确',
        '学员项目成果丰富',
        '开源TTS方案崭露头角'
      ],
      sections: sections,
      source: '原始文档',
      originalFile: path.basename(inputPath)
    };
    
    // 写入JSON文件
    fs.writeFileSync(outputPath, JSON.stringify(jsonData, null, 2), 'utf8');
    
    console.log(`✅ 成功处理文件`);
    console.log(`   📁 输入: ${inputPath}`);
    console.log(`   📄 输出: ${outputPath}`);
    console.log(`   📊 板块数: ${Object.keys(sections).length}`);
    
  } catch (error) {
    console.error('❌ 处理失败:', error.message);
  }
};

// 命令行参数处理
if (process.argv.length < 3) {
  console.log('用法: node process-special-format.js <输入文件路径> [输出文件路径]');
  process.exit(1);
}

const inputPath = process.argv[2];
const outputPath = process.argv[3] || path.join('data', '2025-06-02.json');

processFile(inputPath, outputPath);