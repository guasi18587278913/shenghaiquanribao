const fs = require('fs');
const path = require('path');

// 修复7月份数据混乱的问题
function fixJulyDataChaos(jsonPath) {
  try {
    const content = fs.readFileSync(jsonPath, 'utf-8');
    const data = JSON.parse(content);
    
    if (!data.sections) return false;
    
    let modified = false;
    
    // 1. 检查行业情报是否包含了今日热点的内容
    if (data.sections['行业情报'] && data.sections['行业情报'].raw) {
      const industryRaw = data.sections['行业情报'].raw;
      
      // 如果行业情报包含"今日要点"，说明内容放错地方了
      if (industryRaw.includes('今日要点')) {
        console.log('  🔄 发现内容混乱，正在重新组织...');
        
        // 提取今日要点部分
        const todayPointsMatch = industryRaw.match(/今日要点[\s\S]*?(?=\n\n[^\n]*\n|$)/);
        if (todayPointsMatch) {
          const todayPoints = todayPointsMatch[0];
          
          // 如果今日热点为空，移动内容
          if (!data.sections['今日热点 TOP 3'].raw || data.sections['今日热点 TOP 3'].raw === '') {
            // 提取前3个要点作为今日热点
            const pointsRegex = /\d+\.\s*\*\*(.*?)\*\*[\s\S]*?(?=\n\n\d+\.|$)/g;
            const matches = [...todayPoints.matchAll(pointsRegex)];
            
            if (matches.length >= 3) {
              const top3 = matches.slice(0, 3).map(m => m[0]).join('\n\n');
              data.sections['今日热点 TOP 3'].raw = top3;
              data.sections['今日热点 TOP 3'].parsed = [];
              console.log('  ✅ 已修复今日热点 TOP 3');
              modified = true;
            }
          }
          
          // 清理行业情报中的重复内容
          const cleanedIndustry = industryRaw.replace(/今日要点[\s\S]*$/g, '').trim();
          
          // 查找行业情报的真实内容（通常在专业开发工具之后）
          const toolsIndex = industryRaw.indexOf('专业开发工具');
          if (toolsIndex !== -1) {
            const realIndustryContent = industryRaw.substring(toolsIndex);
            
            // 提取到问答精选之前的内容作为行业情报
            const qaIndex = realIndustryContent.indexOf('问答精选');
            if (qaIndex !== -1) {
              data.sections['行业情报'].raw = realIndustryContent.substring(0, qaIndex).trim();
              
              // 提取问答精选内容
              const qaContent = realIndustryContent.substring(qaIndex);
              if ((!data.sections['热门问答'].raw || data.sections['热门问答'].raw === '') && qaContent) {
                data.sections['热门问答'].raw = qaContent;
                data.sections['热门问答'].parsed = [];
                console.log('  ✅ 已修复热门问答');
                modified = true;
              }
            } else {
              data.sections['行业情报'].raw = realIndustryContent;
            }
            
            data.sections['行业情报'].parsed = [];
            console.log('  ✅ 已清理行业情报');
            modified = true;
          }
        }
      }
    }
    
    // 2. 检查工具动态是否实际包含了今日热点内容
    if (data.sections['工具动态'] && data.sections['工具动态'].raw) {
      const toolsRaw = data.sections['工具动态'].raw;
      
      // 如果工具动态的内容看起来像是今日热点（包含编号的要点）
      if (toolsRaw.match(/^\d+\.\s*\*\*.*?\*\*/m) && !toolsRaw.includes('新发现') && !toolsRaw.includes('工具名称')) {
        // 如果今日热点为空，将工具动态的内容移过去
        if (!data.sections['今日热点 TOP 3'].raw || data.sections['今日热点 TOP 3'].raw === '') {
          data.sections['今日热点 TOP 3'].raw = toolsRaw;
          data.sections['今日热点 TOP 3'].parsed = [];
          data.sections['工具动态'].raw = '';
          data.sections['工具动态'].parsed = [];
          console.log('  ✅ 已将工具动态内容移至今日热点');
          modified = true;
        }
      }
    }
    
    // 3. 清理parsed数组中的错误格式
    Object.keys(data.sections).forEach(sectionName => {
      const section = data.sections[sectionName];
      if (section.parsed && Array.isArray(section.parsed)) {
        // 检查是否有错误的解析结果
        if (section.parsed.some(item => item.type === 'tool' && item.features && item.features.length > 3)) {
          // 工具动态不应该有超过3个features
          section.parsed = [];
          modified = true;
          console.log(`  🔧 清理了 ${sectionName} 的错误解析结果`);
        }
      }
    });
    
    if (modified) {
      // 备份原文件
      const backupPath = jsonPath + '.backup-chaos-fix';
      fs.writeFileSync(backupPath, content);
      
      // 写入修复后的文件
      fs.writeFileSync(jsonPath, JSON.stringify(data, null, 2), 'utf-8');
      return true;
    }
    
    return false;
  } catch (error) {
    console.error(`  ❌ 处理失败: ${error.message}`);
    return false;
  }
}

// 获取7月份的文件
const julyFiles = fs.readdirSync(path.join(__dirname, '../data'))
  .filter(f => f.startsWith('2025-07-') && f.endsWith('.json'))
  .sort();

console.log('🔧 修复7月份数据混乱问题...\n');

let fixedCount = 0;
julyFiles.forEach(filename => {
  const jsonPath = path.join(__dirname, '../data', filename);
  console.log(`📋 处理 ${filename}:`);
  
  if (fixJulyDataChaos(jsonPath)) {
    fixedCount++;
    console.log(`  ✅ 已修复\n`);
  } else {
    console.log(`  ℹ️  无需修复\n`);
  }
});

console.log(`\n✅ 修复完成！共修复 ${fixedCount} 个文件`);