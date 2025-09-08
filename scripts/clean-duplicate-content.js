const fs = require('fs');
const path = require('path');

// 清理板块中的重复内容
function cleanDuplicateContent(jsonPath) {
  try {
    const content = fs.readFileSync(jsonPath, 'utf-8');
    const data = JSON.parse(content);
    
    if (!data.sections) return false;
    
    let modified = false;
    
    Object.keys(data.sections).forEach(sectionName => {
      const section = data.sections[sectionName];
      if (section.raw && typeof section.raw === 'string') {
        const originalLength = section.raw.length;
        
        // 检测重复的模式
        // 1. 完全相同的段落重复
        const paragraphs = section.raw.split('\n\n');
        const uniqueParagraphs = [];
        const seen = new Set();
        
        paragraphs.forEach(para => {
          const trimmed = para.trim();
          if (trimmed && !seen.has(trimmed)) {
            seen.add(trimmed);
            uniqueParagraphs.push(para);
          }
        });
        
        // 如果有重复内容被删除
        if (uniqueParagraphs.length < paragraphs.length) {
          section.raw = uniqueParagraphs.join('\n\n');
          console.log(`  🧹 ${sectionName}: 删除了 ${paragraphs.length - uniqueParagraphs.length} 个重复段落`);
          modified = true;
        }
        
        // 2. 检测整个板块内容重复的模式（如"今日要点"重复多次）
        const contentBlocks = section.raw.split(/\n(?=今日要点|问答精选|专业开发工具)/);
        if (contentBlocks.length > 1) {
          // 检查是否有完全相同的内容块
          const uniqueBlocks = [];
          const blockSet = new Set();
          
          contentBlocks.forEach(block => {
            const normalized = block.trim();
            if (normalized && !blockSet.has(normalized)) {
              blockSet.add(normalized);
              uniqueBlocks.push(block);
            }
          });
          
          if (uniqueBlocks.length < contentBlocks.length) {
            section.raw = uniqueBlocks.join('\n');
            console.log(`  🧹 ${sectionName}: 删除了 ${contentBlocks.length - uniqueBlocks.length} 个重复内容块`);
            modified = true;
          }
        }
        
        // 3. 特别处理热门问答 - 只保留以Q开头的内容
        if (sectionName === '热门问答' && section.raw.includes('问答精选')) {
          const lines = section.raw.split('\n');
          const qaContent = [];
          let inQA = false;
          let currentQA = [];
          
          lines.forEach(line => {
            if (line.includes('问答精选')) {
              inQA = true;
              qaContent.push(line);
            } else if (inQA) {
              if (line.match(/^\*\*Q\d+:/)) {
                // 新问题开始
                if (currentQA.length > 0) {
                  qaContent.push(currentQA.join('\n'));
                }
                currentQA = [line];
              } else if (line.startsWith('A:') || (currentQA.length > 0 && line.trim())) {
                // 答案部分
                currentQA.push(line);
              } else if (!line.trim() && currentQA.length > 0) {
                // 空行，结束当前问答
                qaContent.push(currentQA.join('\n'));
                qaContent.push('');
                currentQA = [];
              }
            }
          });
          
          if (currentQA.length > 0) {
            qaContent.push(currentQA.join('\n'));
          }
          
          // 只保留第一个问答精选部分
          const firstQASection = qaContent.join('\n').split('问答精选')[0] + '问答精选' + qaContent.join('\n').split('问答精选')[1];
          if (firstQASection !== section.raw) {
            section.raw = firstQASection;
            console.log(`  🧹 ${sectionName}: 清理了重复的问答内容`);
            modified = true;
          }
        }
      }
    });
    
    if (modified) {
      // 备份原文件
      const backupPath = jsonPath + '.backup-clean';
      fs.writeFileSync(backupPath, content);
      
      // 写入清理后的文件
      fs.writeFileSync(jsonPath, JSON.stringify(data, null, 2), 'utf-8');
      return true;
    }
    
    return false;
  } catch (error) {
    console.error(`  ❌ 处理失败: ${error.message}`);
    return false;
  }
}

// 获取所有JSON文件
const dataDir = path.join(__dirname, '../data');
const jsonFiles = fs.readdirSync(dataDir)
  .filter(f => f.endsWith('.json') && !f.includes('index') && !f.includes('backup'))
  .sort();

console.log('🧹 清理重复内容...\n');

let cleanedCount = 0;
jsonFiles.forEach(filename => {
  const jsonPath = path.join(dataDir, filename);
  
  // 检查文件大小，大文件更可能有重复内容
  const stats = fs.statSync(jsonPath);
  const fileSizeKB = stats.size / 1024;
  
  if (fileSizeKB > 50) { // 大于50KB的文件
    console.log(`📋 检查 ${filename} (${fileSizeKB.toFixed(1)}KB):`);
    
    if (cleanDuplicateContent(jsonPath)) {
      cleanedCount++;
      
      // 检查清理后的文件大小
      const newStats = fs.statSync(jsonPath);
      const newSizeKB = newStats.size / 1024;
      const reduction = ((fileSizeKB - newSizeKB) / fileSizeKB * 100).toFixed(1);
      
      console.log(`  ✅ 已清理，文件大小减少 ${reduction}%\n`);
    } else {
      console.log(`  ℹ️  无重复内容\n`);
    }
  }
});

console.log(`\n✅ 清理完成！共清理 ${cleanedCount} 个文件`);

// 现在重新运行综合修复脚本
console.log('\n🔄 重新运行综合修复脚本...\n');
const { execSync } = require('child_process');
try {
  execSync('node scripts/fix-empty-sections-comprehensive.js', { 
    stdio: 'inherit',
    cwd: path.join(__dirname, '..')
  });
} catch (error) {
  console.error('运行综合修复脚本时出错:', error.message);
}