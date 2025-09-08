const fs = require('fs');
const path = require('path');

console.log('🔧 开始修复空数据问题...\n');

const dataDir = path.join(__dirname, '../data');
const sourceDir = path.join(__dirname, '../历史日报整理/原始文档');

// 8板块结构
const REQUIRED_SECTIONS = [
  '今日热点 TOP 3',
  '工具动态',
  '实战经验',
  '行业情报',
  '实用资源',
  '价格情报站',
  '热门问答',
  '风险提醒'
];

// 统计信息
const stats = {
  totalFiles: 0,
  fixedFiles: 0,
  errors: []
};

// 从原始markdown中提取板块内容的函数
function extractSectionsFromMarkdown(mdContent) {
  const sections = {};
  
  // 初始化所有板块
  REQUIRED_SECTIONS.forEach(section => {
    sections[section] = {
      raw: '',
      parsed: []
    };
  });

  // 常见的板块标题模式
  const sectionPatterns = {
    '今日热点 TOP 3': [
      /今日热点/i, /热门话题/i, /今日要点/i, /热点TOP/i, 
      /Q1[:：]/i, /高价值信息梳理/i, /热点讨论/i
    ],
    '工具动态': [
      /工具动态/i, /工具情报/i, /工具选择与使用/i, /新工具\/新功能/i,
      /AI编程\/辅助/i, /工具推荐/i, /工具使用/i
    ],
    '实战经验': [
      /实战经验/i, /实战干货/i, /技术实践/i, /实践案例/i,
      /学员项目/i, /项目进展/i, /商业案例/i
    ],
    '行业情报': [
      /行业情报/i, /行业动态/i, /大公司动态/i, /投融资/i,
      /技术趋势/i, /市场动态/i
    ],
    '实用资源': [
      /实用资源/i, /资源分享/i, /重要资源/i, /学习资源/i,
      /教程资源/i, /免费资源/i
    ],
    '价格情报': [
      /价格情报/i, /价格信息/i, /费用相关/i, /订阅价格/i,
      /优惠信息/i, /折扣信息/i
    ],
    '热门问答': [
      /热门问答/i, /问答精选/i, /常见问题/i, /Q&A/i,
      /问题解答/i, /社群问答/i
    ],
    '风险提醒': [
      /风险提醒/i, /风险提示/i, /安全提醒/i, /注意事项/i,
      /账号安全/i, /隐私保护/i
    ]
  };

  // 将内容按行分割
  const lines = mdContent.split('\n');
  let currentSection = null;
  let currentContent = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmedLine = line.trim();

    // 检查是否是板块标题
    let foundSection = null;
    for (const [sectionName, patterns] of Object.entries(sectionPatterns)) {
      if (patterns.some(pattern => pattern.test(trimmedLine))) {
        foundSection = sectionName;
        break;
      }
    }

    if (foundSection) {
      // 保存之前的板块内容
      if (currentSection && currentContent.length > 0) {
        const content = currentContent.join('\n').trim();
        if (content) {
          sections[currentSection].raw = content;
          // 简单的parsed结构
          sections[currentSection].parsed = [{
            type: 'text',
            text: content
          }];
        }
      }
      currentSection = foundSection;
      currentContent = [];
    } else if (currentSection && trimmedLine) {
      // 收集当前板块的内容
      currentContent.push(line);
    }
  }

  // 保存最后一个板块
  if (currentSection && currentContent.length > 0) {
    const content = currentContent.join('\n').trim();
    if (content) {
      sections[currentSection].raw = content;
      sections[currentSection].parsed = [{
        type: 'text',
        text: content
      }];
    }
  }

  // 特殊处理：从内容中提取特定板块
  extractSpecialSections(mdContent, sections);

  return sections;
}

// 从内容中提取特殊板块（如实用资源、价格情报等）
function extractSpecialSections(mdContent, sections) {
  const lines = mdContent.split('\n');
  
  // 提取实用资源
  const resourceKeywords = ['链接', '教程', '文档', '资源', 'https://', 'http://', '下载', '免费', '开源'];
  const resourceLines = [];
  
  // 提取价格情报
  const priceKeywords = ['价格', '费用', '订阅', '美元', '人民币', '¥', '$', '免费版', '付费版', '成本', '优惠', '折扣'];
  const priceLines = [];

  lines.forEach(line => {
    const lowerLine = line.toLowerCase();
    
    // 检查是否包含资源相关内容
    if (resourceKeywords.some(keyword => lowerLine.includes(keyword.toLowerCase()))) {
      // 避免重复添加
      if (!sections['实用资源'].raw.includes(line.trim())) {
        resourceLines.push(line);
      }
    }
    
    // 检查是否包含价格相关内容
    if (priceKeywords.some(keyword => lowerLine.includes(keyword.toLowerCase()))) {
      // 避免重复添加
      if (!sections['价格情报站'].raw.includes(line.trim())) {
        priceLines.push(line);
      }
    }
  });

  // 更新实用资源
  if (resourceLines.length > 0 && !sections['实用资源'].raw) {
    sections['实用资源'].raw = resourceLines.join('\n');
    sections['实用资源'].parsed = resourceLines.map(line => ({
      type: 'text',
      text: line.trim()
    }));
  }

  // 更新价格情报
  if (priceLines.length > 0 && !sections['价格情报站'].raw) {
    sections['价格情报站'].raw = priceLines.join('\n');
    sections['价格情报站'].parsed = priceLines.map(line => ({
      type: 'text',
      text: line.trim()
    }));
  }
}

// 处理单个文件
async function processFile(jsonFile) {
  const jsonPath = path.join(dataDir, jsonFile);
  const date = jsonFile.replace('.json', '');
  
  try {
    // 读取JSON文件
    const jsonContent = fs.readFileSync(jsonPath, 'utf8');
    const data = JSON.parse(jsonContent);
    
    if (!data.sections) {
      console.log(`⚠️  ${jsonFile}: 无sections字段，跳过`);
      return;
    }
    
    // 检查是否有空板块
    const emptySections = [];
    Object.entries(data.sections).forEach(([sectionName, sectionData]) => {
      if (!sectionData.raw || sectionData.raw === '' || 
          !sectionData.parsed || sectionData.parsed.length === 0) {
        emptySections.push(sectionName);
      }
    });
    
    if (emptySections.length === 0) {
      console.log(`✓ ${jsonFile}: 所有板块数据完整`);
      return;
    }
    
    console.log(`🔍 ${jsonFile}: 发现 ${emptySections.length} 个空板块`);
    
    // 尝试从原始markdown文件恢复
    const possibleMdFiles = [
      `${date}.md`,
      `${date.replace(/-/g, '.')}.md`,
      // 处理特殊格式的文件名
      ...fs.readdirSync(sourceDir)
        .filter(f => f.includes(date.replace('2025-', '')) && f.endsWith('.md'))
    ];
    
    let mdContent = null;
    let mdFile = null;
    
    for (const mdFileName of possibleMdFiles) {
      const mdPath = path.join(sourceDir, mdFileName);
      if (fs.existsSync(mdPath)) {
        mdContent = fs.readFileSync(mdPath, 'utf8');
        mdFile = mdFileName;
        break;
      }
    }
    
    if (!mdContent) {
      console.log(`  ❌ 未找到对应的markdown文件`);
      stats.errors.push(`${jsonFile}: 未找到源文件`);
      return;
    }
    
    console.log(`  📄 找到源文件: ${mdFile}`);
    
    // 从markdown中提取板块内容
    const extractedSections = extractSectionsFromMarkdown(mdContent);
    
    // 修复空板块
    let fixedCount = 0;
    emptySections.forEach(sectionName => {
      if (extractedSections[sectionName] && extractedSections[sectionName].raw) {
        data.sections[sectionName] = extractedSections[sectionName];
        fixedCount++;
        console.log(`  ✅ 修复板块: ${sectionName}`);
      }
    });
    
    if (fixedCount > 0) {
      // 备份原文件
      const backupPath = jsonPath + '.backup-empty-fix';
      fs.writeFileSync(backupPath, jsonContent);
      
      // 保存修复后的文件
      fs.writeFileSync(jsonPath, JSON.stringify(data, null, 2));
      
      console.log(`  💾 已修复 ${fixedCount}/${emptySections.length} 个板块`);
      stats.fixedFiles++;
    } else {
      console.log(`  ⚠️  无法修复任何板块`);
    }
    
  } catch (error) {
    console.error(`❌ 处理 ${jsonFile} 时出错:`, error.message);
    stats.errors.push(`${jsonFile}: ${error.message}`);
  }
  
  stats.totalFiles++;
}

// 主函数
async function main() {
  // 获取所有JSON文件
  const jsonFiles = fs.readdirSync(dataDir)
    .filter(file => file.endsWith('.json') && file.startsWith('2025-'))
    .filter(file => !file.includes('backup'))
    .sort();
  
  console.log(`找到 ${jsonFiles.length} 个JSON文件\n`);
  
  // 重点处理的文件
  const priorityFiles = ['2025-05-24.json', '2025-05-25.json', '2025-07-09.json', '2025-07-23.json'];
  
  // 先处理重点文件
  console.log('=== 处理重点文件 ===\n');
  for (const file of priorityFiles) {
    if (jsonFiles.includes(file)) {
      await processFile(file);
    }
  }
  
  console.log('\n=== 处理其他文件 ===\n');
  // 处理其他文件
  for (const file of jsonFiles) {
    if (!priorityFiles.includes(file)) {
      await processFile(file);
    }
  }
  
  // 输出统计结果
  console.log('\n=== 处理完成 ===');
  console.log(`总文件数: ${stats.totalFiles}`);
  console.log(`修复文件数: ${stats.fixedFiles}`);
  console.log(`错误数: ${stats.errors.length}`);
  
  if (stats.errors.length > 0) {
    console.log('\n错误详情:');
    stats.errors.forEach(error => console.log(`  - ${error}`));
  }
}

// 执行主函数
main().catch(console.error);