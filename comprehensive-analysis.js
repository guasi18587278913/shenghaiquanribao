const fs = require('fs');
const path = require('path');

// 更详细的数据分析脚本
function comprehensiveAnalysis() {
    const dataDir = '/Users/yadong/Desktop/产品开发/AI日报可视化/data';
    const mdDir = '/Users/yadong/Desktop/产品开发/AI日报可视化/历史日报整理/原始文档';
    
    // 从MD文件名解析日期范围
    function parseMdFileName(filename) {
        const dates = [];
        
        // 处理各种格式
        if (filename.includes('+')) {
            // 例如: 2025-06-14+15.md -> [2025-06-14, 2025-06-15]
            const baseMatch = filename.match(/(\d{4}-\d{2}-\d{2})\+(\d{1,2})/);
            if (baseMatch) {
                const [, baseDate, endDay] = baseMatch;
                const [year, month] = baseDate.split('-');
                dates.push(baseDate);
                dates.push(`${year}-${month}-${endDay.padStart(2, '0')}`);
            }
        } else if (filename.includes('(-') && filename.includes(')')) {
            // 例如: 2025-06-17(-24).md -> [2025-06-17 到 2025-06-24]
            const rangeMatch = filename.match(/(\d{4}-\d{2}-\d{2})\(-(\d{1,2})\)/);
            if (rangeMatch) {
                const [, startDate, endDay] = rangeMatch;
                const [year, month, startDay] = startDate.split('-');
                const start = parseInt(startDay);
                const end = parseInt(endDay);
                for (let day = start; day <= end; day++) {
                    dates.push(`${year}-${month}-${day.toString().padStart(2, '0')}`);
                }
            }
        } else if (filename.includes('-') && filename.includes(')')) {
            // 例如: 2025-06-27(-29).md -> [2025-06-27, 2025-06-28, 2025-06-29]
            const rangeMatch = filename.match(/(\d{4}-\d{2}-\d{2})\(-(\d{1,2})\)/);
            if (rangeMatch) {
                const [, startDate, endDay] = rangeMatch;
                const [year, month, startDay] = startDate.split('-');
                const start = parseInt(startDay);
                const end = parseInt(endDay);
                for (let day = start; day <= end; day++) {
                    dates.push(`${year}-${month}-${day.toString().padStart(2, '0')}`);
                }
            }
        } else if (filename.includes('(+') && filename.includes(')')) {
            // 例如: 2025-06-30(+7.1).md -> [2025-06-30, 2025-07-01]
            const match = filename.match(/(\d{4}-\d{2}-\d{2})\(\+(\d+)\.(\d+)\)/);
            if (match) {
                const [, startDate, nextMonth, nextDay] = match;
                const [year, month] = startDate.split('-');
                dates.push(startDate);
                dates.push(`${year}-${nextMonth.padStart(2, '0')}-${nextDay.padStart(2, '0')}`);
            }
        } else if (filename.includes('(-') && filename.includes('-') && filename.includes(')')) {
            // 例如: 2025-07-11(-7.13).md -> [2025-07-11, 2025-07-12, 2025-07-13]
            const match = filename.match(/(\d{4}-\d{2}-\d{2})\(-(\d+)\.(\d+)\)/);
            if (match) {
                const [, startDate, endMonth, endDay] = match;
                const [year, startMonth, startDay] = startDate.split('-');
                const start = parseInt(startDay);
                const end = parseInt(endDay);
                
                if (startMonth === endMonth.padStart(2, '0')) {
                    for (let day = start; day <= end; day++) {
                        dates.push(`${year}-${startMonth}-${day.toString().padStart(2, '0')}`);
                    }
                }
            }
        } else {
            // 单个日期
            const dateMatch = filename.match(/(\d{4}-\d{2}-\d{2})/);
            if (dateMatch) {
                dates.push(dateMatch[1]);
            }
        }
        
        return dates;
    }

    const report = {
        summary: {
            totalJsonFiles: 0,
            totalMdFiles: 0,
            dateRange: {
                earliest: null,
                latest: null
            },
            coverage: {
                daysWithBothFormats: 0,
                daysJsonOnly: 0,
                daysMdOnly: 0,
                totalCoveredDays: 0
            }
        },
        jsonFiles: {
            byMonth: {},
            linkedContent: [],
            formatTypes: {
                standard: [],
                chatSummary: [],
                empty: [],
                ranges: []
            },
            issues: []
        },
        mdFiles: {
            byMonth: {},
            ranges: {},
            coveredDates: []
        },
        dataIntegrity: {
            bothFormats: [],
            jsonOnlyDates: [],
            mdOnlyDates: [],
            missingDays: [],
            duplicatedRanges: []
        },
        recommendations: {
            priority1: [],
            priority2: [],
            priority3: [],
            priority4: []
        }
    };

    // 分析JSON文件
    const jsonFiles = fs.readdirSync(dataDir)
        .filter(file => file.endsWith('.json') && !file.includes('.backup') && !file.includes('index.json'));
    
    report.summary.totalJsonFiles = jsonFiles.length;
    const allJsonDates = new Set();

    for (const file of jsonFiles) {
        const dateMatch = file.match(/(\d{4}-\d{2}-\d{2})/);
        if (!dateMatch) continue;
        
        const date = dateMatch[1];
        const [year, month] = date.split('-');
        const monthKey = `${year}-${month}`;
        
        allJsonDates.add(date);
        
        if (!report.jsonFiles.byMonth[monthKey]) {
            report.jsonFiles.byMonth[monthKey] = [];
        }
        report.jsonFiles.byMonth[monthKey].push(date);
        
        try {
            const filePath = path.join(dataDir, file);
            const content = fs.readFileSync(filePath, 'utf-8');
            const data = JSON.parse(content);
            
            // 分析内容类型
            if (data.linkedContent) {
                report.jsonFiles.linkedContent.push(date);
                report.jsonFiles.formatTypes.empty.push(date);
            } else if (file.includes('to')) {
                report.jsonFiles.formatTypes.ranges.push(date);
            } else if (data.sections && Object.keys(data.sections).length > 0) {
                let hasContent = false;
                for (const section of Object.values(data.sections)) {
                    if (section && 
                        ((typeof section === 'string' && section.trim() !== '') ||
                         (typeof section === 'object' && section.raw && section.raw.trim() !== ''))) {
                        hasContent = true;
                        break;
                    }
                }
                
                if (hasContent) {
                    const contentStr = JSON.stringify(data).toLowerCase();
                    if (contentStr.includes('群聊') || contentStr.includes('总结')) {
                        report.jsonFiles.formatTypes.chatSummary.push(date);
                    } else {
                        report.jsonFiles.formatTypes.standard.push(date);
                    }
                } else {
                    report.jsonFiles.formatTypes.empty.push(date);
                }
            } else {
                report.jsonFiles.formatTypes.empty.push(date);
            }
            
        } catch (error) {
            report.jsonFiles.issues.push({
                date: date,
                error: error.message,
                file: file
            });
        }
    }

    // 分析Markdown文件
    const allMdDates = new Set();
    if (fs.existsSync(mdDir)) {
        const mdFiles = fs.readdirSync(mdDir).filter(file => file.endsWith('.md'));
        report.summary.totalMdFiles = mdFiles.length;
        
        for (const file of mdFiles) {
            const dates = parseMdFileName(file);
            
            report.mdFiles.ranges[file] = dates;
            
            for (const date of dates) {
                allMdDates.add(date);
                const [year, month] = date.split('-');
                const monthKey = `${year}-${month}`;
                
                if (!report.mdFiles.byMonth[monthKey]) {
                    report.mdFiles.byMonth[monthKey] = [];
                }
                if (!report.mdFiles.byMonth[monthKey].includes(date)) {
                    report.mdFiles.byMonth[monthKey].push(date);
                }
            }
        }
        
        report.mdFiles.coveredDates = Array.from(allMdDates).sort();
    }

    // 数据完整性分析
    for (const date of allJsonDates) {
        if (allMdDates.has(date)) {
            report.dataIntegrity.bothFormats.push(date);
        } else {
            report.dataIntegrity.jsonOnlyDates.push(date);
        }
    }
    
    for (const date of allMdDates) {
        if (!allJsonDates.has(date)) {
            report.dataIntegrity.mdOnlyDates.push(date);
        }
    }

    // 计算覆盖统计
    report.summary.coverage.daysWithBothFormats = report.dataIntegrity.bothFormats.length;
    report.summary.coverage.daysJsonOnly = report.dataIntegrity.jsonOnlyDates.length;
    report.summary.coverage.daysMdOnly = report.dataIntegrity.mdOnlyDates.length;
    
    const allDates = new Set([...allJsonDates, ...allMdDates]);
    report.summary.coverage.totalCoveredDays = allDates.size;
    
    const sortedDates = Array.from(allDates).sort();
    report.summary.dateRange.earliest = sortedDates[0];
    report.summary.dateRange.latest = sortedDates[sortedDates.length - 1];

    // 生成建议
    if (report.jsonFiles.issues.length > 0) {
        report.recommendations.priority1.push(`修复${report.jsonFiles.issues.length}个JSON解析错误`);
    }
    
    if (report.jsonFiles.formatTypes.empty.length > 0) {
        report.recommendations.priority2.push(`处理${report.jsonFiles.formatTypes.empty.length}个空内容文件`);
    }
    
    if (report.dataIntegrity.mdOnlyDates.length > 0) {
        report.recommendations.priority3.push(`将${report.dataIntegrity.mdOnlyDates.length}个仅有MD的日期转换为JSON`);
    }
    
    if (report.jsonFiles.formatTypes.chatSummary.length > 0) {
        report.recommendations.priority4.push(`统一${report.jsonFiles.formatTypes.chatSummary.length}个群聊格式为标准格式`);
    }

    return report;
}

// 生成详细报告
function generateDetailedReport(report) {
    console.log('\n' + '='.repeat(100));
    console.log('AI日报数据完整性分析详细报告');
    console.log('='.repeat(100));
    
    // 执行摘要
    console.log('\n📋 执行摘要:');
    console.log(`  数据覆盖期间: ${report.summary.dateRange.earliest} 至 ${report.summary.dateRange.latest}`);
    console.log(`  总覆盖天数: ${report.summary.coverage.totalCoveredDays} 天`);
    console.log(`  JSON文件数量: ${report.summary.totalJsonFiles} 个`);
    console.log(`  Markdown文件数量: ${report.summary.totalMdFiles} 个`);
    
    // 数据完整性概览
    console.log('\n🔍 数据完整性概览:');
    console.log(`  双格式覆盖: ${report.summary.coverage.daysWithBothFormats} 天 (${((report.summary.coverage.daysWithBothFormats/report.summary.coverage.totalCoveredDays)*100).toFixed(1)}%)`);
    console.log(`  仅JSON格式: ${report.summary.coverage.daysJsonOnly} 天 (${((report.summary.coverage.daysJsonOnly/report.summary.coverage.totalCoveredDays)*100).toFixed(1)}%)`);
    console.log(`  仅MD格式: ${report.summary.coverage.daysMdOnly} 天 (${((report.summary.coverage.daysMdOnly/report.summary.coverage.totalCoveredDays)*100).toFixed(1)}%)`);
    
    // JSON格式分布
    console.log('\n📊 JSON内容格式分布:');
    const totalJson = report.summary.totalJsonFiles;
    console.log(`  标准格式: ${report.jsonFiles.formatTypes.standard.length} 个 (${((report.jsonFiles.formatTypes.standard.length/totalJson)*100).toFixed(1)}%)`);
    console.log(`  群聊总结格式: ${report.jsonFiles.formatTypes.chatSummary.length} 个 (${((report.jsonFiles.formatTypes.chatSummary.length/totalJson)*100).toFixed(1)}%)`);
    console.log(`  日期范围文件: ${report.jsonFiles.formatTypes.ranges.length} 个 (${((report.jsonFiles.formatTypes.ranges.length/totalJson)*100).toFixed(1)}%)`);
    console.log(`  空内容/链接: ${report.jsonFiles.formatTypes.empty.length} 个 (${((report.jsonFiles.formatTypes.empty.length/totalJson)*100).toFixed(1)}%)`);
    
    // 按月统计
    console.log('\n📅 按月统计 (JSON文件):');
    const sortedMonths = Object.keys(report.jsonFiles.byMonth).sort();
    for (const month of sortedMonths) {
        const dates = report.jsonFiles.byMonth[month].sort();
        console.log(`  ${month}: ${dates.length} 天`);
    }
    
    // 问题识别
    console.log('\n❌ 问题识别:');
    if (report.jsonFiles.issues.length > 0) {
        console.log(`  JSON解析错误: ${report.jsonFiles.issues.length} 个`);
        report.jsonFiles.issues.forEach(issue => {
            console.log(`    ${issue.date}: ${issue.error}`);
        });
    }
    
    console.log(`  空内容文件: ${report.jsonFiles.formatTypes.empty.length} 个`);
    if (report.jsonFiles.formatTypes.empty.length > 0) {
        console.log(`    ${report.jsonFiles.formatTypes.empty.sort().join(', ')}`);
    }
    
    // 缺失数据
    console.log('\n📭 数据缺失分析:');
    console.log(`  仅有MD无JSON: ${report.dataIntegrity.mdOnlyDates.length} 天`);
    if (report.dataIntegrity.mdOnlyDates.length > 0) {
        console.log(`    ${report.dataIntegrity.mdOnlyDates.sort().join(', ')}`);
    }
    
    // Markdown文件范围分析
    console.log('\n📄 Markdown文件范围分析:');
    const rangeFiles = Object.entries(report.mdFiles.ranges).filter(([file, dates]) => dates.length > 1);
    console.log(`  多日期范围文件: ${rangeFiles.length} 个`);
    rangeFiles.forEach(([file, dates]) => {
        console.log(`    ${file}: 覆盖 ${dates.length} 天 (${dates[0]} 至 ${dates[dates.length-1]})`);
    });
    
    // 处理建议
    console.log('\n💡 处理建议 (按优先级排序):');
    if (report.recommendations.priority1.length > 0) {
        console.log('  🔴 优先级1 (紧急):');
        report.recommendations.priority1.forEach(rec => console.log(`    - ${rec}`));
    }
    if (report.recommendations.priority2.length > 0) {
        console.log('  🟡 优先级2 (高):');
        report.recommendations.priority2.forEach(rec => console.log(`    - ${rec}`));
    }
    if (report.recommendations.priority3.length > 0) {
        console.log('  🟢 优先级3 (中):');
        report.recommendations.priority3.forEach(rec => console.log(`    - ${rec}`));
    }
    if (report.recommendations.priority4.length > 0) {
        console.log('  🔵 优先级4 (低):');
        report.recommendations.priority4.forEach(rec => console.log(`    - ${rec}`));
    }
    
    // 质量评分
    console.log('\n⭐ 数据质量评分:');
    const qualityScore = calculateQualityScore(report);
    console.log(`  综合质量评分: ${qualityScore.total}/100`);
    console.log(`    - 完整性: ${qualityScore.completeness}/30`);
    console.log(`    - 一致性: ${qualityScore.consistency}/25`);
    console.log(`    - 可用性: ${qualityScore.usability}/25`);
    console.log(`    - 结构性: ${qualityScore.structure}/20`);
    
    return report;
}

function calculateQualityScore(report) {
    const total = report.summary.coverage.totalCoveredDays;
    const withJson = report.summary.coverage.daysJsonOnly + report.summary.coverage.daysWithBothFormats;
    
    // 完整性 (30分): 有JSON数据的比例
    const completeness = Math.round((withJson / total) * 30);
    
    // 一致性 (25分): 标准格式比例
    const standardRatio = report.jsonFiles.formatTypes.standard.length / report.summary.totalJsonFiles;
    const consistency = Math.round(standardRatio * 25);
    
    // 可用性 (25分): 非空内容比例
    const emptyRatio = report.jsonFiles.formatTypes.empty.length / report.summary.totalJsonFiles;
    const usability = Math.round((1 - emptyRatio) * 25);
    
    // 结构性 (20分): 无解析错误的比例
    const errorRatio = report.jsonFiles.issues.length / report.summary.totalJsonFiles;
    const structure = Math.round((1 - errorRatio) * 20);
    
    return {
        completeness,
        consistency,
        usability,
        structure,
        total: completeness + consistency + usability + structure
    };
}

// 执行分析
try {
    console.log('开始执行综合数据分析...');
    const report = comprehensiveAnalysis();
    generateDetailedReport(report);
    
    // 保存详细报告
    const reportPath = '/Users/yadong/Desktop/产品开发/AI日报可视化/COMPREHENSIVE_DATA_REPORT.json';
    fs.writeFileSync(reportPath, JSON.stringify(report, null, 2), 'utf-8');
    console.log(`\n详细数据报告已保存到: ${reportPath}`);
    
} catch (error) {
    console.error('分析过程中出现错误:', error);
}