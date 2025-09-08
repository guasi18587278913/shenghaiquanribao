const fs = require('fs');
const path = require('path');

// 需要优化的文件列表（text类型占比过高的文件）
const fragmentedFiles = [
  '2025-07-23.json',
  '2025-07-24.json'
];

// 从text类型数组重新构建结构化工具信息
function restructureToolContent(textItems) {
  const result = [];
  let currentTool = null;
  let currentSection = '';
  
  for (let item of textItems) {
    if (!item.text) continue;
    
    const text = item.text.trim();
    
    // 检测工具名称（单独一行，不包含冒号的行）
    if (isToolName(text)) {
      // 保存前一个工具
      if (currentTool) {
        result.push(currentTool);
      }
      
      // 开始新工具
      currentTool = {
        type: 'tool',
        name: text,
        description: '',
        highlight: '',
        usage: '',
        feedback: [],
        category: 'general'
      };
    } else if (currentTool) {
      // 解析工具属性
      if (text.startsWith('功能：')) {
        currentTool.description = text.replace('功能：', '').trim();
      } else if (text.startsWith('亮点：')) {
        currentTool.highlight = text.replace('亮点：', '').trim();
      } else if (text.startsWith('使用方法：')) {
        currentTool.usage = text.replace('使用方法：', '').trim();
      } else if (text.startsWith('正面：') || text.startsWith('负面：') || text.includes('"')) {
        // 用户反馈
        let feedback = text.replace(/^(正面：|负面：)/, '').trim();
        feedback = feedback.replace(/^"/, '').replace(/"$/, '');
        if (feedback) {
          currentTool.feedback.push(feedback);
        }
      } else if (text.startsWith('用户反馈：')) {
        // 标记开始收集反馈，但不添加这个文本本身
        continue;
      }
    } else if (text.includes('工具') || text.includes('功能') || text.includes('新增')) {
      // 通用工具信息
      result.push({
        type: 'info', 
        text: text
      });
    }
  }
  
  // 添加最后一个工具
  if (currentTool) {
    result.push(currentTool);
  }
  
  return result;
}

// 判断是否是工具名称
function isToolName(text) {
  // 工具名称特征：
  // 1. 不包含冒号（排除描述性文本）
  // 2. 长度适中
  // 3. 包含特定关键词或英文名称
  if (!text || text.includes('：') || text.includes('- ') || text.startsWith('•')) {
    return false;
  }
  
  if (text.length < 3 || text.length > 50) {
    return false;
  }
  
  // 工具名称通常包含英文、数字或专有名词
  const toolKeywords = [
    'AI', 'Code', 'Agent', 'GPT', 'Claude', 'Cursor', 'SOLO', 'Qwen', 'MiniMax',
    'Github', 'Trae', '工具', '平台', '助手', '编程', '开发'
  ];
  
  return toolKeywords.some(keyword => text.includes(keyword));
}

// 主修复函数
function fixFragmentedToolContent(filename) {
  const filePath = path.join(__dirname, '..', 'data', filename);
  
  if (!fs.existsSync(filePath)) {
    console.log(`文件不存在: ${filename}`);
    return false;
  }
  
  try {
    const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    
    // 检查工具动态的parsed结构
    const toolDynamics = data.sections['工具动态'];
    if (!toolDynamics || !toolDynamics.parsed || toolDynamics.parsed.length === 0) {
      console.log(`ℹ️  ${filename} 工具动态为空，跳过`);
      return false;
    }
    
    // 检查是否大部分都是text类型
    const textCount = toolDynamics.parsed.filter(item => item.type === 'text').length;
    const totalCount = toolDynamics.parsed.length;
    
    if (textCount / totalCount > 0.8 && textCount > 10) {
      console.log(`正在优化 ${filename} 的碎片化内容...`);
      console.log(`  原始text项目数: ${textCount}/${totalCount}`);
      
      // 重新构建结构化内容
      const restructured = restructureToolContent(toolDynamics.parsed);
      
      if (restructured.length > 0 && restructured.length < textCount) {
        // 创建备份
        const backupPath = filePath + '.backup-restructure';
        if (!fs.existsSync(backupPath)) {
          fs.writeFileSync(backupPath, fs.readFileSync(filePath));
        }
        
        // 更新数据
        data.sections['工具动态'].parsed = restructured;
        
        // 保存修复后的文件
        fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
        
        console.log(`✅ 已优化 ${filename}`);
        console.log(`  优化后项目数: ${restructured.length}`);
        console.log(`  工具数量: ${restructured.filter(item => item.type === 'tool').length}`);
        return true;
      } else {
        console.log(`⚠️  ${filename} 重构失败或无显著改善`);
        return false;
      }
    } else {
      console.log(`ℹ️  ${filename} text占比不高，跳过`);
      return false;
    }
  } catch (error) {
    console.error(`❌ 处理 ${filename} 时出错:`, error.message);
    return false;
  }
}

// 批量处理
console.log('开始优化碎片化工具内容...\n');

let fixedCount = 0;
let totalCount = fragmentedFiles.length;

for (let filename of fragmentedFiles) {
  if (fixFragmentedToolContent(filename)) {
    fixedCount++;
  }
}

console.log(`\n优化完成！`);
console.log(`总文件数: ${totalCount}`);
console.log(`成功优化: ${fixedCount}`); 
console.log(`跳过文件: ${totalCount - fixedCount}`);

if (fixedCount > 0) {
  console.log('\n✨ 建议重启开发服务器查看优化效果');
}