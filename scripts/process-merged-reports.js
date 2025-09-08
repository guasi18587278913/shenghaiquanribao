#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// 处理合并日报（如2025-08-01(-03).md）
function processMergedReport(mdFilePath) {
    const content = fs.readFileSync(mdFilePath, 'utf8');
    const fileName = path.basename(mdFilePath, '.md');
    
    // 解析日期范围
    let mainDate, endDate;
    const rangeMatch = fileName.match(/(\d{4}-\d{2}-\d{2})\([-+](\d{2}-\d{2})\)/);
    const altRangeMatch = fileName.match(/(\d{4}-\d{2}-\d{2})\(-(\d{2}\.\d{2})\)/);
    
    if (rangeMatch) {
        mainDate = rangeMatch[1];
        const endPart = rangeMatch[2];
        // 构建结束日期
        endDate = `${mainDate.substring(0, 5)}${endPart}`;
    } else if (altRangeMatch) {
        mainDate = altRangeMatch[1];
        const endPart = altRangeMatch[2].replace('.', '-');
        endDate = `${mainDate.substring(0, 5)}${endPart}`;
    } else {
        console.log(`无法解析日期范围: ${fileName}`);
        return;
    }
    
    console.log(`处理合并日报: ${mainDate} 到 ${endDate}`);
    
    // 先处理主日期的完整内容
    const mainJsonPath = path.join(__dirname, `../data/${mainDate}.json`);
    console.log(`生成主日期数据: ${mainDate}`);
    
    // 运行转换脚本生成主日期的JSON
    execSync(`node ${path.join(__dirname, 'convert-md-to-json.js')} "${mdFilePath}"`, {
        stdio: 'inherit'
    });
    
    // 为范围内的其他日期创建链接文件
    const startDate = new Date(mainDate);
    const end = new Date(endDate);
    
    // 生成日期范围内的所有日期
    const currentDate = new Date(startDate);
    currentDate.setDate(currentDate.getDate() + 1); // 从第二天开始
    
    while (currentDate <= end) {
        const dateStr = currentDate.toISOString().split('T')[0];
        const linkedJsonPath = path.join(__dirname, `../data/${dateStr}.json`);
        
        // 创建链接文件
        const linkedData = {
            date: dateStr,
            dayOfWeek: getDayOfWeek(dateStr),
            title: `AI日报 - ${dateStr}`,
            description: `详见${mainDate.substring(5).replace('-', '月')}日综合报告`,
            linkedContent: mainDate,
            dateRange: `${mainDate} 至 ${endDate}`,
            sections: {}
        };
        
        // 备份现有文件（如果存在）
        if (fs.existsSync(linkedJsonPath)) {
            const backupPath = linkedJsonPath + '.backup-' + Date.now();
            fs.copyFileSync(linkedJsonPath, backupPath);
            console.log(`  备份: ${path.basename(backupPath)}`);
        }
        
        fs.writeFileSync(linkedJsonPath, JSON.stringify(linkedData, null, 2));
        console.log(`  创建链接文件: ${dateStr} -> ${mainDate}`);
        
        currentDate.setDate(currentDate.getDate() + 1);
    }
}

// 获取星期几
function getDayOfWeek(dateStr) {
    const date = new Date(dateStr);
    const days = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
    return days[date.getDay()];
}

// 处理2025-08-01(-03)的特殊情况
function processAugust1to3() {
    const mdPath = path.join(__dirname, '../历史日报整理/原始文档/2025-08-01(-03).md');
    
    if (!fs.existsSync(mdPath)) {
        console.log('找不到文件:', mdPath);
        return;
    }
    
    console.log('处理8月1日至3日的合并日报...\n');
    
    // 先转换主文件（8月1日）
    const content = fs.readFileSync(mdPath, 'utf8');
    const mainDate = '2025-08-01';
    const mainJsonPath = path.join(__dirname, `../data/${mainDate}.json`);
    
    // 使用转换脚本处理内容
    const tempMdPath = path.join(__dirname, '../data/temp-2025-08-01.md');
    fs.writeFileSync(tempMdPath, content);
    
    try {
        execSync(`node ${path.join(__dirname, 'convert-md-to-json.js')} "${tempMdPath}"`, {
            stdio: 'inherit'
        });
        
        // 重命名生成的文件
        const tempJsonPath = path.join(__dirname, '../data/temp-2025-08-01.json');
        if (fs.existsSync(tempJsonPath)) {
            // 备份现有文件
            if (fs.existsSync(mainJsonPath)) {
                const backupPath = mainJsonPath + '.backup-' + Date.now();
                fs.copyFileSync(mainJsonPath, backupPath);
                console.log(`备份: ${path.basename(backupPath)}`);
            }
            
            fs.renameSync(tempJsonPath, mainJsonPath);
            console.log(`✅ 生成主日期数据: ${mainDate}`);
        }
        
        // 清理临时文件
        if (fs.existsSync(tempMdPath)) {
            fs.unlinkSync(tempMdPath);
        }
        
    } catch (error) {
        console.error('转换失败:', error.message);
        // 清理临时文件
        if (fs.existsSync(tempMdPath)) {
            fs.unlinkSync(tempMdPath);
        }
        return;
    }
    
    // 为8月2日和8月3日创建链接文件
    const linkedDates = ['2025-08-02', '2025-08-03'];
    
    linkedDates.forEach(dateStr => {
        const linkedJsonPath = path.join(__dirname, `../data/${dateStr}.json`);
        
        const linkedData = {
            date: dateStr,
            dayOfWeek: getDayOfWeek(dateStr),
            title: `AI日报 - ${dateStr}`,
            description: '详见8月1日综合报告',
            linkedContent: mainDate,
            dateRange: '2025-08-01 至 2025-08-03',
            sections: {}
        };
        
        // 备份现有文件（如果存在）
        if (fs.existsSync(linkedJsonPath)) {
            const backupPath = linkedJsonPath + '.backup-' + Date.now();
            fs.copyFileSync(linkedJsonPath, backupPath);
            console.log(`备份: ${path.basename(backupPath)}`);
        }
        
        fs.writeFileSync(linkedJsonPath, JSON.stringify(linkedData, null, 2));
        console.log(`✅ 创建链接文件: ${dateStr} -> ${mainDate}`);
    });
    
    console.log('\n处理完成！');
}

// 更新索引文件
function updateIndex() {
    const indexPath = path.join(__dirname, '../data/index.json');
    const dataDir = path.join(__dirname, '../data');
    
    // 读取所有JSON文件
    const files = fs.readdirSync(dataDir)
        .filter(f => f.endsWith('.json') && !f.includes('backup') && f !== 'index.json')
        .sort();
    
    const reports = [];
    
    files.forEach(file => {
        const filePath = path.join(dataDir, file);
        try {
            const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
            
            // 构建索引项
            const indexItem = {
                date: data.date,
                dayOfWeek: data.dayOfWeek || getDayOfWeek(data.date),
                title: data.title || `AI日报 - ${data.date}`,
                summary: data.description || data.summary || ''
            };
            
            // 如果是链接内容，添加额外信息
            if (data.linkedContent) {
                indexItem.linkedContent = data.linkedContent;
                if (data.dateRange) {
                    indexItem.dateRange = data.dateRange;
                }
            }
            
            reports.push(indexItem);
            
        } catch (error) {
            console.error(`处理 ${file} 时出错:`, error.message);
        }
    });
    
    // 按日期排序
    reports.sort((a, b) => new Date(b.date) - new Date(a.date));
    
    // 保存索引
    const indexData = { reports };
    fs.writeFileSync(indexPath, JSON.stringify(indexData, null, 2));
    console.log(`\n更新索引文件: ${reports.length} 条记录`);
}

// 主函数
function main() {
    const args = process.argv.slice(2);
    
    if (args.length === 0 || args[0] === '--help') {
        console.log('用法:');
        console.log('  node process-merged-reports.js --august   # 处理8月1-3日的合并日报');
        console.log('  node process-merged-reports.js <md-file>  # 处理指定的合并日报文件');
        console.log('  node process-merged-reports.js --update-index  # 更新索引文件');
        return;
    }
    
    if (args[0] === '--august') {
        processAugust1to3();
        updateIndex();
    } else if (args[0] === '--update-index') {
        updateIndex();
    } else {
        const mdPath = args[0];
        if (fs.existsSync(mdPath)) {
            processMergedReport(mdPath);
            updateIndex();
        } else {
            console.error('文件不存在:', mdPath);
        }
    }
}

// 运行主函数
main();