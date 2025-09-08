const fs = require('fs');
const path = require('path');

// 分析结果存储
const analysisResults = {
    totalFiles: 0,
    filesWithEmptyRaw: {},
    filesWithEmptyParsed: {},
    dataFormats: {
        detailedFormat: [], // 5月23日这种详细格式
        listFormat: [],     // 5月24日这种列表格式
        otherFormats: []
    },
    sectionStatistics: {}
};

// 获取所有JSON文件
const dataDir = path.join(__dirname, '../data');
const jsonFiles = fs.readdirSync(dataDir)
    .filter(file => file.endsWith('.json') && file.startsWith('2025-'))
    .filter(file => !file.includes('backup'))
    .sort();

console.log(`找到 ${jsonFiles.length} 个JSON文件\n`);

// 分析每个文件
jsonFiles.forEach(file => {
    const filePath = path.join(dataDir, file);
    try {
        const content = fs.readFileSync(filePath, 'utf8');
        const data = JSON.parse(content);
        
        analysisResults.totalFiles++;
        
        // 检查sections结构
        if (data.sections) {
            const emptySections = [];
            const parsedFormats = new Set();
            
            Object.entries(data.sections).forEach(([sectionName, sectionData]) => {
                // 统计section出现次数
                if (!analysisResults.sectionStatistics[sectionName]) {
                    analysisResults.sectionStatistics[sectionName] = {
                        count: 0,
                        emptyRaw: 0,
                        emptyParsed: 0,
                        formats: new Set()
                    };
                }
                analysisResults.sectionStatistics[sectionName].count++;
                
                // 检查空数据
                if (!sectionData.raw || sectionData.raw === '') {
                    emptySections.push(`${sectionName} (raw为空)`);
                    analysisResults.sectionStatistics[sectionName].emptyRaw++;
                }
                
                if (!sectionData.parsed || sectionData.parsed.length === 0) {
                    emptySections.push(`${sectionName} (parsed为空)`);
                    analysisResults.sectionStatistics[sectionName].emptyParsed++;
                } else {
                    // 分析parsed的格式
                    const firstItem = sectionData.parsed[0];
                    if (firstItem) {
                        if (firstItem.type === 'section') {
                            parsedFormats.add('detailed');
                            analysisResults.sectionStatistics[sectionName].formats.add('detailed');
                        } else if (firstItem.type === 'list') {
                            parsedFormats.add('list');
                            analysisResults.sectionStatistics[sectionName].formats.add('list');
                        } else if (firstItem.title && firstItem.content) {
                            parsedFormats.add('simple');
                            analysisResults.sectionStatistics[sectionName].formats.add('simple');
                        } else {
                            parsedFormats.add('other');
                            analysisResults.sectionStatistics[sectionName].formats.add('other');
                        }
                    }
                }
            });
            
            // 记录有空数据的文件
            if (emptySections.length > 0) {
                if (emptySections.some(s => s.includes('raw为空'))) {
                    analysisResults.filesWithEmptyRaw[file] = emptySections.filter(s => s.includes('raw为空'));
                }
                if (emptySections.some(s => s.includes('parsed为空'))) {
                    analysisResults.filesWithEmptyParsed[file] = emptySections.filter(s => s.includes('parsed为空'));
                }
            }
            
            // 分类数据格式
            if (parsedFormats.has('detailed')) {
                analysisResults.dataFormats.detailedFormat.push(file);
            } else if (parsedFormats.has('list')) {
                analysisResults.dataFormats.listFormat.push(file);
            } else if (parsedFormats.size > 0) {
                analysisResults.dataFormats.otherFormats.push(file);
            }
        }
    } catch (error) {
        console.error(`解析文件 ${file} 时出错:`, error.message);
    }
});

// 输出分析结果
console.log('=== 数据空缺情况分析 ===\n');

console.log(`总文件数: ${analysisResults.totalFiles}`);
console.log(`有raw空数据的文件数: ${Object.keys(analysisResults.filesWithEmptyRaw).length}`);
console.log(`有parsed空数据的文件数: ${Object.keys(analysisResults.filesWithEmptyParsed).length}\n`);

// 输出有空数据的文件详情
if (Object.keys(analysisResults.filesWithEmptyRaw).length > 0) {
    console.log('--- Raw数据为空的文件 ---');
    Object.entries(analysisResults.filesWithEmptyRaw).forEach(([file, sections]) => {
        console.log(`${file}: ${sections.join(', ')}`);
    });
    console.log();
}

if (Object.keys(analysisResults.filesWithEmptyParsed).length > 0) {
    console.log('--- Parsed数据为空的文件 ---');
    Object.entries(analysisResults.filesWithEmptyParsed).forEach(([file, sections]) => {
        console.log(`${file}: ${sections.join(', ')}`);
    });
    console.log();
}

// 输出数据格式分析
console.log('\n=== 数据格式分析 ===\n');
console.log(`使用详细格式(type:section)的文件数: ${analysisResults.dataFormats.detailedFormat.length}`);
console.log(`使用列表格式(type:list)的文件数: ${analysisResults.dataFormats.listFormat.length}`);
console.log(`使用其他格式的文件数: ${analysisResults.dataFormats.otherFormats.length}\n`);

if (analysisResults.dataFormats.detailedFormat.length > 0) {
    console.log('--- 详细格式文件 ---');
    console.log(analysisResults.dataFormats.detailedFormat.join(', '));
    console.log();
}

if (analysisResults.dataFormats.listFormat.length > 0) {
    console.log('--- 列表格式文件 ---');
    console.log(analysisResults.dataFormats.listFormat.join(', '));
    console.log();
}

// 输出板块统计
console.log('\n=== 板块统计分析 ===\n');
Object.entries(analysisResults.sectionStatistics).forEach(([sectionName, stats]) => {
    console.log(`${sectionName}:`);
    console.log(`  出现次数: ${stats.count}`);
    console.log(`  raw为空: ${stats.emptyRaw} 次`);
    console.log(`  parsed为空: ${stats.emptyParsed} 次`);
    console.log(`  使用的格式: ${Array.from(stats.formats).join(', ') || '无'}`);
    console.log();
});

// 保存详细分析结果
const reportPath = path.join(__dirname, '../JSON_ANALYSIS_REPORT.json');
fs.writeFileSync(reportPath, JSON.stringify(analysisResults, null, 2));
console.log(`\n详细分析结果已保存到: ${reportPath}`);