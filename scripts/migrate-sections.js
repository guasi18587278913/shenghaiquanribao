const fs = require('fs');
const path = require('path');

// 新版块结构定义
const NEW_SECTIONS = [
  '今日热点 TOP 3',
  '工具动态', 
  '实战经验',
  '行业情报',
  '实用资源',
  '价格情报站',
  '热门问答',
  '风险提醒'
];

// 版块映射规则
const SECTION_MAPPING = {
  // 旧版emoji版块映射
  '📌 今日要点': '今日热点 TOP 3',
  '🔥 热门话题': '今日热点 TOP 3',
  '🛠 工具情报': '工具动态',
  '💡 实战干货': '实战经验', 
  '📊 行业动态': '行业情报',
  '💬 问答精选': '热门问答',
  '⚠️ 风险提示': '风险提醒',
  '🚨 风险提醒': '风险提醒',
  '💰 价格情报站': '价格情报站',
  
  // 简化版块映射
  '热门话题': '今日热点 TOP 3',
  '工具情报': '工具动态',
  '实战干货': '实战经验',
  '行业动态': '行业情报',
  '问答精选': '热门问答',
  '风险提示': '风险提醒',
  '今日要点': '今日热点 TOP 3',
  
  // 特殊版块处理
  '新发现': '工具动态',
  '使用技巧': '工具动态', 
  '问题解决': '工具动态',
  '技术突破': '实战经验',
  '技术实践': '实战经验',
  '基础设施': '工具动态',
  '开发环境': '工具动态',
  '账号安全': '风险提醒',
  '支付安全意识': '风险提醒',
  '隐私保护觉醒': '风险提醒',
  '工具生态': '行业情报',
  '技术趋势': '行业情报',
  'AI工具市场': '行业情报',
  'SEO生态': '行业情报',
  '出海创业': '行业情报',
  '支付生态': '行业情报',
  '大公司': '行业情报',
  '投融资': '行业情报', 
  '新产品': '行业情报'
};

// 内容特征识别，用于提取实用资源和价格情报
const CONTENT_EXTRACTORS = {
  '实用资源': (content) => {
    const keywords = ['链接', '教程', '文档', '资源', '工具推荐', '获取方式', 'https://', 'http://', '下载', '免费', '开源'];
    return keywords.some(keyword => content.toLowerCase().includes(keyword.toLowerCase()));
  },
  
  '价格情报站': (content) => {
    const keywords = ['价格', '费用', '订阅', '美元', '人民币', '¥', '$', '免费', '付费', '成本', '优惠', '折扣'];
    return keywords.some(keyword => content.toLowerCase().includes(keyword.toLowerCase()));
  }
};

// 转换单个文件
function migrateFile(filePath) {
  console.log(`处理文件: ${path.basename(filePath)}`);
  
  try {
    const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    
    if (!data.sections) {
      console.log('  ⚠️ 跳过：无sections字段');
      return false;
    }
    
    const oldSections = data.sections;
    const newSections = {};
    
    // 初始化新版块结构
    NEW_SECTIONS.forEach(section => {
      newSections[section] = {
        raw: '',
        parsed: []
      };
    });
    
    // 收集所有内容用于特征提取
    let allContent = '';
    
    // 处理旧版块映射
    Object.entries(oldSections).forEach(([oldKey, sectionData]) => {
      // 跳过日期标题等特殊key
      if (oldKey.includes('（') || oldKey.includes('至') || oldKey.includes('AI日报')) {
        return;
      }
      
      // 查找映射目标
      let targetSection = SECTION_MAPPING[oldKey];
      
      if (!targetSection) {
        // 如果没有直接映射，尝试模糊匹配
        if (oldKey.includes('热门') || oldKey.includes('要点')) {
          targetSection = '今日热点 TOP 3';
        } else if (oldKey.includes('工具') || oldKey.includes('发现')) {
          targetSection = '工具动态';
        } else if (oldKey.includes('实战') || oldKey.includes('干货') || oldKey.includes('经验')) {
          targetSection = '实战经验';
        } else if (oldKey.includes('行业') || oldKey.includes('动态') || oldKey.includes('情报')) {
          targetSection = '行业情报';
        } else if (oldKey.includes('问答') || oldKey.includes('精选')) {
          targetSection = '热门问答';
        } else if (oldKey.includes('风险') || oldKey.includes('提醒') || oldKey.includes('提示')) {
          targetSection = '风险提醒';
        } else {
          console.log(`  ⚠️ 未知版块: ${oldKey}，放入行业情报`);
          targetSection = '行业情报';
        }
      }
      
      // 合并内容
      if (newSections[targetSection]) {
        newSections[targetSection].raw += (newSections[targetSection].raw ? '\\n\\n' : '') + (sectionData.raw || '');
        
        if (sectionData.parsed && Array.isArray(sectionData.parsed)) {
          newSections[targetSection].parsed.push(...sectionData.parsed);
        }
        
        allContent += ' ' + (sectionData.raw || '');
      }
    });
    
    // 特征提取：寻找实用资源内容
    Object.entries(newSections).forEach(([sectionName, sectionData]) => {
      if (sectionName !== '实用资源' && sectionData.raw) {
        const resourceContent = extractResourceContent(sectionData.raw);
        if (resourceContent) {
          newSections['实用资源'].raw += (newSections['实用资源'].raw ? '\\n\\n' : '') + resourceContent;
          console.log(`  📋 从 ${sectionName} 提取实用资源内容`);
        }
        
        const priceContent = extractPriceContent(sectionData.raw);
        if (priceContent) {
          newSections['价格情报站'].raw += (newSections['价格情报站'].raw ? '\\n\\n' : '') + priceContent;
          console.log(`  💰 从 ${sectionName} 提取价格情报内容`);
        }
      }
    });
    
    // 更新数据结构
    data.sections = newSections;
    
    // 备份原文件
    const backupPath = filePath + '.backup';
    fs.writeFileSync(backupPath, JSON.stringify(JSON.parse(fs.readFileSync(filePath, 'utf8')), null, 2));
    
    // 写入新文件
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
    
    console.log('  ✅ 转换完成');
    return true;
    
  } catch (error) {
    console.log(`  ❌ 错误: ${error.message}`);
    return false;
  }
}

// 提取资源相关内容
function extractResourceContent(content) {
  const lines = content.split('\\n');
  const resourceLines = [];
  
  lines.forEach(line => {
    if (CONTENT_EXTRACTORS['实用资源'](line)) {
      resourceLines.push(line);
    }
  });
  
  return resourceLines.length > 0 ? resourceLines.join('\\n') : '';
}

// 提取价格相关内容  
function extractPriceContent(content) {
  const lines = content.split('\\n');
  const priceLines = [];
  
  lines.forEach(line => {
    if (CONTENT_EXTRACTORS['价格情报站'](line)) {
      priceLines.push(line);
    }
  });
  
  return priceLines.length > 0 ? priceLines.join('\\n') : '';
}

// 批量处理
function migrateAllFiles(testMode = false) {
  const dataDir = path.join(__dirname, '..', 'data');
  const files = fs.readdirSync(dataDir)
    .filter(f => f.endsWith('.json') && f !== 'index.json')
    .sort();
    
  console.log(`开始处理 ${files.length} 个文件...`);
  console.log('='.repeat(50));
  
  let successCount = 0;
  let failCount = 0;
  
  const filesToProcess = testMode ? files.slice(0, 3) : files;
  
  filesToProcess.forEach((file, index) => {
    
    const filePath = path.join(dataDir, file);
    const success = migrateFile(filePath);
    
    if (success) {
      successCount++;
    } else {
      failCount++;
    }
  });
  
  console.log('\\n' + '='.repeat(50));
  console.log(`处理完成: ${successCount} 成功, ${failCount} 失败`);
}

// 如果直接运行脚本
if (require.main === module) {
  const args = process.argv.slice(2);
  const testMode = args.includes('--test');
  
  if (testMode) {
    console.log('🧪 测试模式：只处理前3个文件');
  }
  
  migrateAllFiles(testMode);
}

module.exports = { migrateFile, migrateAllFiles };