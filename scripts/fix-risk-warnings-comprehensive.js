const fs = require('fs');
const path = require('path');

// 风险提醒的标准格式
const RISK_WARNING_STRUCTURE = {
  '商标域名风险': '使用大厂模型词作为域名进行SEO引流，存在极高的法律风险',
  '账号封禁风险': '通过淘宝等渠道进行代充或购买成品号，因支付来源不明或账号多人使用，存在被官方封禁的风险',
  '虚拟信用卡风险': '大量虚拟信用卡提供商已被AI服务平台封禁，卡内余额可能无法使用，风险极高',
  '野卡风险': '大量虚拟信用卡提供商已被AI服务平台封禁',
  'IP风控风险': 'AI服务商对IP地址的风控日益严格',
  '代理工具稳定性风险': '无法访问Claude、GPT等AI工具',
  'AI服务高成本风险': 'Claude Code重度使用成本极高',
  '支付渠道封禁风险': '使用非官方支付渠道导致账号被封'
};

// 从原始文档提取风险提醒内容
function extractRiskWarningsFromMarkdown(markdownPath) {
  try {
    const content = fs.readFileSync(markdownPath, 'utf8');
    const lines = content.split('\n');
    
    // 查找风险提醒部分
    let riskStart = -1;
    let riskEnd = -1;
    
    for (let i = 0; i < lines.length; i++) {
      if (lines[i].includes('🚨 风险提醒') || lines[i].includes('风险提醒')) {
        riskStart = i + 1;
        continue;
      }
      
      // 找到下一个主要板块作为结束点
      if (riskStart > 0 && (
        lines[i].includes('📅 重要时间节点') ||
        lines[i].includes('🌟 今日金句') ||
        lines[i].includes('今日金句') ||
        lines[i].includes('重要时间节点') ||
        (lines[i].startsWith('##') && i > riskStart + 2)
      )) {
        riskEnd = i;
        break;
      }
    }
    
    if (riskStart === -1) {
      console.log('  ⚠️ 未找到风险提醒部分');
      return null;
    }
    
    if (riskEnd === -1) {
      riskEnd = lines.length;
    }
    
    // 提取风险内容
    const riskContent = lines.slice(riskStart, riskEnd)
      .filter(line => line.trim())
      .join('\n');
    
    // 解析风险项
    const risks = [];
    const riskLines = riskContent.split('\n');
    
    for (let line of riskLines) {
      line = line.trim();
      if (!line) continue;
      
      // 匹配不同的风险格式
      if (line.includes('风险：') || line.includes('风险:')) {
        // 提取风险类型和描述
        const match = line.match(/(.+?风险)[：:]\s*(.+)/);
        if (match) {
          risks.push({
            type: match[1].replace(/^[-•·]\s*/, '').trim(),
            description: match[2].trim()
          });
        }
      } else if (line.startsWith('-') || line.startsWith('•') || line.startsWith('·')) {
        // 列表项格式
        const cleanLine = line.replace(/^[-•·]\s*/, '').trim();
        if (cleanLine.includes('风险')) {
          risks.push({
            type: 'text',
            text: cleanLine
          });
        }
      }
    }
    
    return {
      raw: riskContent,
      parsed: risks
    };
  } catch (error) {
    console.error(`  ❌ 读取原始文档失败: ${error.message}`);
    return null;
  }
}

// 检查并修复单个文件
async function checkAndFixFile(date) {
  const jsonPath = path.join(process.cwd(), 'data', `${date}.json`);
  const markdownPath = path.join(process.cwd(), '历史日报整理', '原始文档');
  
  // 查找对应的原始文档
  let originalDoc = null;
  const possibleNames = [
    `${date}.md`,
    `${date.replace('2025-', '2025-')}(-.*)?\.md`, // 匹配日期范围格式
  ];
  
  // 列出目录中的所有文件
  try {
    const files = fs.readdirSync(markdownPath);
    for (const file of files) {
      if (file.includes(date.substring(5))) { // 只匹配月-日部分
        originalDoc = path.join(markdownPath, file);
        break;
      }
    }
  } catch (error) {
    console.log(`  ⚠️ 无法访问原始文档目录: ${date}`);
    return { date, status: 'no_source' };
  }
  
  if (!originalDoc || !fs.existsSync(originalDoc)) {
    console.log(`  ⚠️ 未找到原始文档: ${date}`);
    return { date, status: 'no_source' };
  }
  
  if (!fs.existsSync(jsonPath)) {
    console.log(`  ⚠️ JSON文件不存在: ${date}`);
    return { date, status: 'no_json' };
  }
  
  // 读取JSON文件
  const jsonContent = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
  
  // 从原始文档提取风险提醒
  console.log(`  📖 从原始文档提取: ${path.basename(originalDoc)}`);
  const extractedRisks = extractRiskWarningsFromMarkdown(originalDoc);
  
  if (!extractedRisks) {
    return { date, status: 'no_risks_in_source' };
  }
  
  // 比较现有内容
  const currentRisks = jsonContent.sections?.['风险提醒'];
  let needsUpdate = false;
  
  if (!currentRisks) {
    needsUpdate = true;
    console.log(`  ➕ 添加缺失的风险提醒部分`);
  } else if (currentRisks.raw !== extractedRisks.raw) {
    needsUpdate = true;
    console.log(`  🔄 更新风险提醒内容`);
    console.log(`    当前: ${(currentRisks.raw || '').substring(0, 50)}...`);
    console.log(`    正确: ${extractedRisks.raw.substring(0, 50)}...`);
  }
  
  if (needsUpdate) {
    // 备份文件
    const backupPath = jsonPath + '.backup-risk-fix';
    fs.copyFileSync(jsonPath, backupPath);
    
    // 更新内容
    if (!jsonContent.sections) {
      jsonContent.sections = {};
    }
    
    jsonContent.sections['风险提醒'] = extractedRisks;
    
    // 写回文件
    fs.writeFileSync(jsonPath, JSON.stringify(jsonContent, null, 2), 'utf8');
    
    return { 
      date, 
      status: 'fixed',
      changes: {
        before: currentRisks?.parsed?.length || 0,
        after: extractedRisks.parsed.length
      }
    };
  }
  
  return { date, status: 'correct' };
}

// 主函数
async function main() {
  console.log('🔍 开始综合检查和修复风险提醒内容...\n');
  
  // 首先修复7月25日
  console.log('📌 优先修复7月25日...');
  const july25Result = await checkAndFixFile('2025-07-25');
  console.log(`  结果: ${july25Result.status}`);
  if (july25Result.changes) {
    console.log(`  变更: ${july25Result.changes.before}项 → ${july25Result.changes.after}项`);
  }
  console.log('');
  
  // 获取所有JSON文件
  const dataDir = path.join(process.cwd(), 'data');
  const files = fs.readdirSync(dataDir)
    .filter(f => f.match(/^\d{4}-\d{2}-\d{2}\.json$/))
    .sort();
  
  console.log(`📊 检查 ${files.length} 个文件的风险提醒内容...\n`);
  
  const results = {
    fixed: [],
    correct: [],
    no_source: [],
    no_json: [],
    no_risks_in_source: [],
    errors: []
  };
  
  // 批量检查和修复
  for (const file of files) {
    const date = file.replace('.json', '');
    
    // 跳过已处理的7月25日
    if (date === '2025-07-25') {
      if (july25Result.status === 'fixed') {
        results.fixed.push(july25Result);
      }
      continue;
    }
    
    console.log(`\n🔍 检查 ${date}...`);
    
    try {
      const result = await checkAndFixFile(date);
      results[result.status].push(result);
    } catch (error) {
      console.error(`  ❌ 处理失败: ${error.message}`);
      results.errors.push({ date, error: error.message });
    }
  }
  
  // 生成报告
  console.log('\n' + '='.repeat(60));
  console.log('📊 修复报告');
  console.log('='.repeat(60));
  
  console.log(`\n✅ 已修复: ${results.fixed.length} 个文件`);
  if (results.fixed.length > 0) {
    results.fixed.forEach(r => {
      console.log(`  - ${r.date}: ${r.changes.before}项 → ${r.changes.after}项`);
    });
  }
  
  console.log(`\n✓ 内容正确: ${results.correct.length} 个文件`);
  
  console.log(`\n⚠️ 无原始文档: ${results.no_source.length} 个文件`);
  if (results.no_source.length > 0 && results.no_source.length <= 10) {
    results.no_source.forEach(r => console.log(`  - ${r.date}`));
  }
  
  console.log(`\n⚠️ 原始文档无风险提醒: ${results.no_risks_in_source.length} 个文件`);
  if (results.no_risks_in_source.length > 0 && results.no_risks_in_source.length <= 10) {
    results.no_risks_in_source.forEach(r => console.log(`  - ${r.date}`));
  }
  
  if (results.errors.length > 0) {
    console.log(`\n❌ 处理错误: ${results.errors.length} 个文件`);
    results.errors.forEach(r => console.log(`  - ${r.date}: ${r.error}`));
  }
  
  // 保存详细报告
  const reportPath = path.join(process.cwd(), 'RISK_WARNING_FIX_REPORT.md');
  const report = `# 风险提醒内容修复报告

生成时间: ${new Date().toLocaleString('zh-CN')}

## 📊 统计摘要

- ✅ 已修复: ${results.fixed.length} 个文件
- ✓ 内容正确: ${results.correct.length} 个文件  
- ⚠️ 无原始文档: ${results.no_source.length} 个文件
- ⚠️ 原始文档无风险提醒: ${results.no_risks_in_source.length} 个文件
- ❌ 处理错误: ${results.errors.length} 个文件

## 详细结果

### 已修复的文件
${results.fixed.map(r => `- **${r.date}**: ${r.changes.before}项 → ${r.changes.after}项`).join('\n')}

### 内容正确的文件
${results.correct.length > 20 ? `共 ${results.correct.length} 个文件内容正确` : results.correct.map(r => `- ${r.date}`).join('\n')}

### 无原始文档的文件
${results.no_source.map(r => `- ${r.date}`).join('\n')}

### 原始文档无风险提醒的文件
${results.no_risks_in_source.map(r => `- ${r.date}`).join('\n')}

### 处理错误的文件
${results.errors.map(r => `- **${r.date}**: ${r.error}`).join('\n')}

## 修复说明

1. 所有修复都基于原始Markdown文档的内容
2. 修复前的文件已备份为 .backup-risk-fix
3. 修复过程保持了原有的数据结构和格式

## 验证方法

可以通过以下命令验证修复效果：
\`\`\`bash
npm run dev
# 访问修复的日期页面，检查风险提醒部分
\`\`\`
`;
  
  fs.writeFileSync(reportPath, report, 'utf8');
  console.log(`\n📄 详细报告已保存至: ${reportPath}`);
  
  console.log('\n✨ 风险提醒内容综合修复完成！');
}

// 执行
main().catch(console.error);