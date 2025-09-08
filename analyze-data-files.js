const fs = require('fs');
const path = require('path');

// 分析数据文件的脚本
function analyzeDataFiles() {
    const dataDir = '/Users/yadong/Desktop/产品开发/AI日报可视化/data';
    const mdDir = '/Users/yadong/Desktop/产品开发/AI日报可视化/历史日报整理/原始文档';
    
    const report = {
        jsonFiles: {
            total: 0,
            byMonth: {},
            linkedContent: [],
            emptySections: [],
            formatTypes: {
                standard: [],
                chatSummary: [],
                empty: [],
                malformed: [],
                ranges: []
            }
        },
        mdFiles: {
            total: 0,
            ranges: [],
            singles: []
        },
        dataIntegrity: {
            jsonOnlyDates: [],
            mdOnlyDates: [],
            bothFormats: []
        },
        issues: {
            parseErrors: [],
            emptySections: [],
            malformedStructure: []
        }
    };

    // 获取所有JSON文件（排除备份）
    const files = fs.readdirSync(dataDir);
    const jsonFiles = files.filter(file => 
        file.endsWith('.json') && 
        !file.includes('.backup') && 
        !file.includes('index.json')
    );

    console.log(`正在分析 ${jsonFiles.length} 个JSON文件...`);
    
    for (const file of jsonFiles) {
        try {
            const filePath = path.join(dataDir, file);
            const content = fs.readFileSync(filePath, 'utf-8');
            
            // 提取日期
            const dateMatch = file.match(/(\d{4}-\d{2}-\d{2})/);
            if (!dateMatch) continue;
            
            const date = dateMatch[1];
            const [year, month] = date.split('-');
            const monthKey = `${year}-${month}`;
            
            // 按月统计
            if (!report.jsonFiles.byMonth[monthKey]) {
                report.jsonFiles.byMonth[monthKey] = [];
            }
            report.jsonFiles.byMonth[monthKey].push(date);
            
            // 检查日期范围文件
            if (file.includes('to')) {
                report.jsonFiles.formatTypes.ranges.push(date);
            }
            
            try {
                const data = JSON.parse(content);
                
                // 检查是否为链接内容
                if (data.linkedContent) {
                    report.jsonFiles.linkedContent.push(date);
                }
                
                // 检查sections是否全部为空
                let allSectionsEmpty = true;
                if (data.sections && typeof data.sections === 'object') {
                    for (const section of Object.values(data.sections)) {
                        if (section && 
                            ((typeof section === 'string' && section.trim() !== '') ||
                             (typeof section === 'object' && Object.keys(section).length > 0 && section.raw && section.raw.trim() !== ''))) {
                            allSectionsEmpty = false;
                            break;
                        }
                    }
                } else {
                    allSectionsEmpty = Object.keys(data.sections || {}).length === 0;
                }
                
                if (allSectionsEmpty) {
                    report.jsonFiles.emptySections.push(date);
                    report.jsonFiles.formatTypes.empty.push(date);
                } else {
                    // 检查内容格式类型
                    const contentStr = JSON.stringify(data).toLowerCase();
                    if (contentStr.includes('群聊') || contentStr.includes('总结')) {
                        report.jsonFiles.formatTypes.chatSummary.push(date);
                    } else if (data.sections && Object.keys(data.sections).length > 0) {
                        report.jsonFiles.formatTypes.standard.push(date);
                    }
                }
                
            } catch (parseError) {
                report.issues.parseErrors.push({
                    date: date,
                    error: parseError.message
                });
                report.jsonFiles.formatTypes.malformed.push(date);
            }
            
        } catch (error) {
            console.error(`处理文件 ${file} 时出错:`, error.message);
        }
    }
    
    report.jsonFiles.total = jsonFiles.length;
    
    // 分析Markdown文件
    if (fs.existsSync(mdDir)) {
        const mdFiles = fs.readdirSync(mdDir).filter(file => file.endsWith('.md'));
        report.mdFiles.total = mdFiles.length;
        
        for (const file of mdFiles) {
            if (file.includes('(') || file.includes('+') || file.includes('-')) {
                report.mdFiles.ranges.push(file);
            } else {
                const dateMatch = file.match(/(\d{4}-\d{2}-\d{2})/);
                if (dateMatch) {
                    report.mdFiles.singles.push(dateMatch[1]);
                }
            }
        }
    }
    
    // 数据完整性分析
    const allJsonDates = new Set();
    for (const monthDates of Object.values(report.jsonFiles.byMonth)) {
        monthDates.forEach(date => allJsonDates.add(date));
    }
    
    const allMdDates = new Set(report.mdFiles.singles);
    
    // 找出只有JSON或只有MD的日期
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
    
    return report;
}

// 格式化输出报告
function formatReport(report) {
    console.log('\n' + '='.repeat(80));
    console.log('AI日报数据分析报告');
    console.log('='.repeat(80));
    
    // 基本统计
    console.log('\n📊 基本统计信息:');
    console.log(`  JSON数据文件总数: ${report.jsonFiles.total}`);
    console.log(`  Markdown文件总数: ${report.mdFiles.total}`);
    
    // 按月统计
    console.log('\n📅 按月份分布:');
    const sortedMonths = Object.keys(report.jsonFiles.byMonth).sort();
    for (const month of sortedMonths) {
        const dates = report.jsonFiles.byMonth[month];
        console.log(`  ${month}: ${dates.length}天 (${dates.sort().join(', ')})`);
    }
    
    // 链接内容
    console.log('\n🔗 链接内容日期:');
    if (report.jsonFiles.linkedContent.length > 0) {
        console.log(`  共${report.jsonFiles.linkedContent.length}天: ${report.jsonFiles.linkedContent.sort().join(', ')}`);
    } else {
        console.log('  无');
    }
    
    // 内容格式分布
    console.log('\n📝 内容格式分布:');
    console.log(`  标准格式: ${report.jsonFiles.formatTypes.standard.length}天`);
    if (report.jsonFiles.formatTypes.standard.length > 0) {
        console.log(`    ${report.jsonFiles.formatTypes.standard.sort().join(', ')}`);
    }
    
    console.log(`  群聊总结格式: ${report.jsonFiles.formatTypes.chatSummary.length}天`);
    if (report.jsonFiles.formatTypes.chatSummary.length > 0) {
        console.log(`    ${report.jsonFiles.formatTypes.chatSummary.sort().join(', ')}`);
    }
    
    console.log(`  日期范围文件: ${report.jsonFiles.formatTypes.ranges.length}个`);
    if (report.jsonFiles.formatTypes.ranges.length > 0) {
        console.log(`    ${report.jsonFiles.formatTypes.ranges.sort().join(', ')}`);
    }
    
    console.log(`  空内容文件: ${report.jsonFiles.formatTypes.empty.length}天`);
    if (report.jsonFiles.formatTypes.empty.length > 0) {
        console.log(`    ${report.jsonFiles.formatTypes.empty.sort().join(', ')}`);
    }
    
    console.log(`  格式错误文件: ${report.jsonFiles.formatTypes.malformed.length}天`);
    if (report.jsonFiles.formatTypes.malformed.length > 0) {
        console.log(`    ${report.jsonFiles.formatTypes.malformed.sort().join(', ')}`);
    }
    
    // Markdown文件分析
    console.log('\n📄 Markdown文件分析:');
    console.log(`  日期范围文件: ${report.mdFiles.ranges.length}个`);
    if (report.mdFiles.ranges.length > 0) {
        console.log(`    ${report.mdFiles.ranges.sort().join(', ')}`);
    }
    
    // 数据完整性
    console.log('\n🔍 数据完整性分析:');
    console.log(`  同时存在JSON和MD: ${report.dataIntegrity.bothFormats.length}天`);
    console.log(`  仅有JSON文件: ${report.dataIntegrity.jsonOnlyDates.length}天`);
    if (report.dataIntegrity.jsonOnlyDates.length > 0) {
        console.log(`    ${report.dataIntegrity.jsonOnlyDates.sort().join(', ')}`);
    }
    
    console.log(`  仅有MD文件: ${report.dataIntegrity.mdOnlyDates.length}天`);
    if (report.dataIntegrity.mdOnlyDates.length > 0) {
        console.log(`    ${report.dataIntegrity.mdOnlyDates.sort().join(', ')}`);
    }
    
    // 问题汇总
    console.log('\n❌ 问题汇总:');
    console.log(`  JSON解析错误: ${report.issues.parseErrors.length}个`);
    if (report.issues.parseErrors.length > 0) {
        for (const error of report.issues.parseErrors) {
            console.log(`    ${error.date}: ${error.error}`);
        }
    }
    
    console.log(`  空内容sections: ${report.jsonFiles.emptySections.length}天`);
    if (report.jsonFiles.emptySections.length > 0) {
        console.log(`    ${report.jsonFiles.emptySections.sort().join(', ')}`);
    }
    
    // 处理建议
    console.log('\n💡 处理建议:');
    console.log('  优先级1 (紧急): JSON解析错误 - 需要立即修复格式问题');
    console.log('  优先级2 (高): 空内容sections - 需要重新提取或生成内容');
    console.log('  优先级3 (中): 仅有MD无JSON的日期 - 需要转换处理');
    console.log('  优先级4 (低): 格式统一化 - 将群聊格式转为标准格式');
    
    return report;
}

// 执行分析
try {
    const report = analyzeDataFiles();
    formatReport(report);
    
    // 保存详细报告到JSON文件
    const reportPath = '/Users/yadong/Desktop/产品开发/AI日报可视化/DATA_ANALYSIS_REPORT.json';
    fs.writeFileSync(reportPath, JSON.stringify(report, null, 2), 'utf-8');
    console.log(`\n详细报告已保存到: ${reportPath}`);
    
} catch (error) {
    console.error('分析过程中出现错误:', error);
}