const fs = require('fs');
const path = require('path');

// 详细分析空数据问题
const dataDir = path.join(__dirname, '../data');

// 特别关注的文件
const focusFiles = ['2025-05-24.json', '2025-05-25.json', '2025-07-09.json', '2025-07-23.json'];

console.log('=== 空数据详细分析 ===\n');

focusFiles.forEach(file => {
    const filePath = path.join(dataDir, file);
    if (!fs.existsSync(filePath)) {
        console.log(`文件不存在: ${file}`);
        return;
    }
    
    const content = fs.readFileSync(filePath, 'utf8');
    const data = JSON.parse(content);
    
    console.log(`\n--- ${file} ---`);
    console.log(`日期: ${data.date}`);
    console.log(`标题: ${data.title}`);
    console.log(`摘要: ${data.summary}\n`);
    
    // 分析每个section
    Object.entries(data.sections).forEach(([sectionName, sectionData]) => {
        const rawEmpty = !sectionData.raw || sectionData.raw === '';
        const parsedEmpty = !sectionData.parsed || sectionData.parsed.length === 0;
        
        if (rawEmpty || parsedEmpty) {
            console.log(`[${sectionName}]`);
            console.log(`  - raw数据: ${rawEmpty ? '空' : `有内容(${sectionData.raw.length}字符)`}`);
            console.log(`  - parsed数据: ${parsedEmpty ? '空数组' : `有${sectionData.parsed.length}项`}`);
            
            // 如果parsed不为空但内容有问题，显示parsed结构
            if (!parsedEmpty && sectionData.parsed.length > 0) {
                console.log(`  - parsed结构示例:`);
                const firstItem = sectionData.parsed[0];
                console.log(`    类型: ${firstItem.type || '无type字段'}`);
                console.log(`    字段: ${Object.keys(firstItem).join(', ')}`);
            }
        }
    });
});

// 分析所有文件的parsed格式统计
console.log('\n\n=== Parsed格式统计 ===\n');

const formatStats = {
    'type:section': [],
    'type:list': [],
    'type:topic': [],
    'has title+content': [],
    'other': []
};

const allFiles = fs.readdirSync(dataDir)
    .filter(file => file.endsWith('.json') && file.startsWith('2025-'))
    .filter(file => !file.includes('backup'));

allFiles.forEach(file => {
    const filePath = path.join(dataDir, file);
    const content = fs.readFileSync(filePath, 'utf8');
    const data = JSON.parse(content);
    
    if (data.sections) {
        Object.values(data.sections).forEach(sectionData => {
            if (sectionData.parsed && sectionData.parsed.length > 0) {
                const firstItem = sectionData.parsed[0];
                if (firstItem.type === 'section') {
                    if (!formatStats['type:section'].includes(file)) {
                        formatStats['type:section'].push(file);
                    }
                } else if (firstItem.type === 'list') {
                    if (!formatStats['type:list'].includes(file)) {
                        formatStats['type:list'].push(file);
                    }
                } else if (firstItem.type === 'topic') {
                    if (!formatStats['type:topic'].includes(file)) {
                        formatStats['type:topic'].push(file);
                    }
                } else if (firstItem.title && firstItem.content) {
                    if (!formatStats['has title+content'].includes(file)) {
                        formatStats['has title+content'].push(file);
                    }
                } else {
                    if (!formatStats['other'].includes(file)) {
                        formatStats['other'].push(file);
                    }
                }
            }
        });
    }
});

Object.entries(formatStats).forEach(([format, files]) => {
    if (files.length > 0) {
        console.log(`${format}: ${files.length}个文件`);
        if (files.length <= 10) {
            console.log(`  文件: ${files.join(', ')}`);
        }
        console.log();
    }
});