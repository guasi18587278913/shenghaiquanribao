const fs = require('fs');
const path = require('path');

const dataDir = path.join(__dirname, '..', 'data');

// 定义需要合并的日期范围（基于你的原始文档）
const dateRanges = [
  {
    id: '2025-06-14to15',
    displayName: '6月14-15日',
    dateRange: '2025-06-14 至 2025-06-15',
    dayOfWeek: '周五-周六',
    includeDates: ['2025-06-14', '2025-06-15'],
    mainDate: '2025-06-14', // 以哪个日期的内容为主
    title: 'AI日报',
    summary: 'AI工具链协作策略成型，多模型配合成为开发新模式，产品分享进入活跃期'
  },
  {
    id: '2025-06-17to24',
    displayName: '6月17-24日',
    dateRange: '2025-06-17 至 2025-06-24',
    dayOfWeek: '周二-周二',
    includeDates: ['2025-06-17', '2025-06-18', '2025-06-19', '2025-06-20', '2025-06-21', '2025-06-22', '2025-06-23', '2025-06-24'],
    mainDate: '2025-06-17', // 以哪个日期的内容为主
    title: 'AI日报',
    summary: 'AI开发工具生态持续演进，实战应用深度增强，技术交流活跃发展'
  },
  {
    id: '2025-06-27to29',
    displayName: '6月27-29日',
    dateRange: '2025-06-27 至 2025-06-29',
    dayOfWeek: '周五-周日',
    includeDates: ['2025-06-27', '2025-06-28', '2025-06-29'],
    mainDate: '2025-06-27',
    title: 'AI日报',
    summary: 'Claude Code成本问题引发热议，Mac开发环境优势凸显，国内外AI模型差异化应用'
  },
  {
    id: '2025-06-30to0701',
    displayName: '6月30日-7月1日',
    dateRange: '2025-06-30 至 2025-07-01',
    dayOfWeek: '周一-周二',
    includeDates: ['2025-06-30', '2025-07-01'],
    mainDate: '2025-06-30',
    title: 'AI日报',
    summary: '线下交流需求激增，支付安全问题凸显，代码隐私成为关注焦点'
  },
  {
    id: '2025-07-05to06',
    displayName: '7月5-6日',
    dateRange: '2025-07-05 至 2025-07-06',
    dayOfWeek: '周六-周日',
    includeDates: ['2025-07-05', '2025-07-06'],
    mainDate: '2025-07-05',
    title: 'AI日报',
    summary: 'Cursor CEO发致歉信澄清定价，Agent Mode引发热议，成本控制成开发者核心关注'
  },
  {
    id: '2025-07-10to11',
    displayName: '7月10-11日',
    dateRange: '2025-07-10 至 2025-07-11',
    dayOfWeek: '周四-周五',
    includeDates: ['2025-07-10', '2025-07-11'],
    mainDate: '2025-07-10',
    title: 'AI日报',
    summary: 'AI编程工具大洗牌，山海经内容爆火，用户成AI游牧民族'
  },
  {
    id: '2025-07-11to13',
    displayName: '7月11-13日',
    dateRange: '2025-07-11 至 2025-07-13',
    dayOfWeek: '周五-周日',
    includeDates: ['2025-07-11', '2025-07-12', '2025-07-13'],
    mainDate: '2025-07-11',
    title: 'AI日报',
    summary: 'WildCard虚拟卡疑似跑路引发支付危机，Claude Code Pro/Max体验差异巨大，出海实战经验引热议'
  },
  {
    id: '2025-07-18to20',
    displayName: '7月18-20日',
    dateRange: '2025-07-18 至 2025-07-20',
    dayOfWeek: '周五-周日',
    includeDates: ['2025-07-18', '2025-07-19', '2025-07-20'],
    mainDate: '2025-07-18',
    title: 'AI日报',
    summary: '新站SEO现实残酷引发策略反思，Claude封号潮推动K2崛起，出海成功案例激发学习热潮'
  }
];

// 创建范围日期的JSON文件
function createRangeFiles() {
  let createdCount = 0;
  let errorCount = 0;

  dateRanges.forEach(range => {
    const filePath = path.join(dataDir, `${range.id}.json`);
    
    // 检查主日期文件是否存在
    const mainDateFile = path.join(dataDir, `${range.mainDate}.json`);
    if (!fs.existsSync(mainDateFile)) {
      console.log(`⚠️  Main date file not found: ${range.mainDate}.json`);
      return;
    }

    try {
      // 读取主日期的内容
      const mainContent = JSON.parse(fs.readFileSync(mainDateFile, 'utf8'));
      
      // 创建范围日期的内容
      const rangeContent = {
        ...mainContent,
        date: range.id,
        dateRange: range.dateRange,
        dayOfWeek: range.dayOfWeek,
        title: range.title,
        summary: range.summary,
        isDateRange: true,
        includeDates: range.includeDates,
        displayName: range.displayName
      };

      fs.writeFileSync(filePath, JSON.stringify(rangeContent, null, 2), 'utf8');
      console.log(`✅ Created range file: ${range.id}.json`);
      createdCount++;
    } catch (error) {
      console.error(`❌ Error creating ${range.id}.json:`, error.message);
      errorCount++;
    }
  });

  console.log(`\n📊 Summary:`);
  console.log(`✅ Created: ${createdCount} range files`);
  console.log(`❌ Errors: ${errorCount} files`);
}

// 更新索引文件
function updateIndex() {
  const indexPath = path.join(dataDir, 'index.json');
  const indexData = JSON.parse(fs.readFileSync(indexPath, 'utf8'));
  
  // 获取需要移除的单独日期
  const datesToRemove = new Set();
  dateRanges.forEach(range => {
    range.includeDates.forEach(date => datesToRemove.add(date));
  });
  
  // 移除被合并的单独日期
  const filteredReports = indexData.reports.filter(report => !datesToRemove.has(report.date));
  
  // 添加范围日期
  const rangeReports = dateRanges.map(range => ({
    date: range.id,
    dateRange: range.dateRange,
    dayOfWeek: range.dayOfWeek,
    title: range.title,
    summary: range.summary,
    isDateRange: true,
    displayName: range.displayName
  }));
  
  // 合并并排序
  const allReports = [...filteredReports, ...rangeReports];
  allReports.sort((a, b) => {
    // 提取日期进行比较
    const getDate = (item) => {
      if (item.isDateRange) {
        // 对于范围日期，使用第一个日期
        return item.date.split('to')[0].replace(/(\d{4})-/, '$1-').replace(/(\d{4})/, '$1-01-01');
      }
      return item.date;
    };
    return new Date(getDate(a)) - new Date(getDate(b));
  });
  
  // 更新索引文件
  indexData.reports = allReports;
  fs.writeFileSync(indexPath, JSON.stringify(indexData, null, 2), 'utf8');
  console.log(`✅ Updated index.json with ${rangeReports.length} range dates`);
}

// 执行创建
console.log('🔧 Creating date range files...\n');
createRangeFiles();
console.log('\n🔧 Updating index...\n');
updateIndex();

module.exports = { dateRanges };