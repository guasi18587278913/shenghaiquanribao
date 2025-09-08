const fs = require('fs');
const path = require('path');

const REQUIRED_SECTIONS = [
  '今日热点 TOP 3',
  '工具动态',
  '实战经验',
  '行业情报',
  '实用资源',
  '热门问答',
  '风险提醒',
  '今日金句'
];

function checkDataIntegrity() {
  const dataDir = path.join(process.cwd(), 'data');
  const reports = [];
  const issues = [];

  // 读取所有JSON文件
  const files = fs.readdirSync(dataDir).filter(file => 
    file.endsWith('.json') && 
    file !== 'index.json' && 
    /^\d{4}-\d{2}-\d{2}\.json$/.test(file)
  );

  console.log(`\n🔍 检查 ${files.length} 个日报文件的数据完整性...\n`);

  files.forEach(file => {
    const filePath = path.join(dataDir, file);
    const date = file.replace('.json', '');
    
    try {
      const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
      const missingSections = [];
      const emptySections = [];
      
      // 检查必需的section是否存在
      REQUIRED_SECTIONS.forEach(section => {
        if (!data.sections || !data.sections[section]) {
          missingSections.push(section);
        } else if (data.sections[section]) {
          // 检查section是否为空
          const sectionData = data.sections[section];
          if (!sectionData.raw || sectionData.raw.trim() === '') {
            emptySections.push(section);
          }
        }
      });
      
      if (missingSections.length > 0 || emptySections.length > 0) {
        issues.push({
          date,
          missingSections,
          emptySections,
          file: filePath
        });
      }
      
      reports.push({
        date,
        sectionsCount: data.sections ? Object.keys(data.sections).length : 0,
        hasSections: !!data.sections,
        missingSections,
        emptySections
      });
      
    } catch (error) {
      console.error(`❌ 读取文件失败: ${file}`, error.message);
      issues.push({
        date,
        error: error.message,
        file: filePath
      });
    }
  });

  // 输出报告
  console.log('='.repeat(60));
  console.log('📊 数据完整性检查报告');
  console.log('='.repeat(60));
  
  if (issues.length === 0) {
    console.log('\n✅ 所有日报数据完整，没有发现缺失的板块！\n');
  } else {
    console.log(`\n⚠️  发现 ${issues.length} 个文件存在问题：\n`);
    
    issues.forEach(issue => {
      console.log(`\n📅 ${issue.date}`);
      if (issue.error) {
        console.log(`   ❌ 错误: ${issue.error}`);
      } else {
        if (issue.missingSections.length > 0) {
          console.log(`   🔴 缺失板块: ${issue.missingSections.join(', ')}`);
        }
        if (issue.emptySections.length > 0) {
          console.log(`   🟡 空白板块: ${issue.emptySections.join(', ')}`);
        }
      }
    });
  }
  
  // 统计信息
  console.log('\n' + '='.repeat(60));
  console.log('📈 统计信息');
  console.log('='.repeat(60));
  console.log(`总文件数: ${files.length}`);
  console.log(`问题文件数: ${issues.length}`);
  console.log(`完整文件数: ${files.length - issues.length}`);
  console.log(`完整率: ${((files.length - issues.length) / files.length * 100).toFixed(1)}%`);
  
  // 返回需要修复的文件列表
  return issues;
}

// 执行检查
const issues = checkDataIntegrity();

// 如果有问题，询问是否需要自动修复
if (issues.length > 0) {
  console.log('\n' + '='.repeat(60));
  console.log('💡 提示: 发现数据缺失问题');
  console.log('='.repeat(60));
  console.log('可以运行以下命令尝试自动修复：');
  console.log('node scripts/fix-missing-sections.js');
  
  // 保存问题列表到文件，供修复脚本使用
  const issuesFile = path.join(process.cwd(), 'scripts', 'missing-sections-report.json');
  fs.writeFileSync(issuesFile, JSON.stringify(issues, null, 2));
  console.log(`\n问题报告已保存到: ${issuesFile}`);
}