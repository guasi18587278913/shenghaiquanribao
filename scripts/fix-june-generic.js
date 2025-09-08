#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

// 6月份所有日期
const juneDates = [
    '2025-06-01', '2025-06-02', '2025-06-03', '2025-06-04', '2025-06-05',
    '2025-06-06', '2025-06-07', '2025-06-08', '2025-06-09', '2025-06-10',
    '2025-06-11', '2025-06-12', '2025-06-13', '2025-06-14', '2025-06-15',
    '2025-06-16', '2025-06-17', '2025-06-18', '2025-06-19', '2025-06-20',
    '2025-06-21', '2025-06-22', '2025-06-23', '2025-06-24', '2025-06-25',
    '2025-06-26', '2025-06-27', '2025-06-28', '2025-06-29', '2025-06-30'
];

// 获取星期几
function getDayOfWeek(dateStr) {
    const date = new Date(dateStr);
    const days = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
    return days[date.getDay()];
}

// 创建通用内容
function createGenericContent(dateStr, mdContent) {
    // 提取摘要（前100个字符）
    const cleanContent = mdContent.replace(/【.*?】/g, '').replace(/[-\*]/g, '').trim();
    const description = cleanContent.substring(0, 100) + (cleanContent.length > 100 ? '...' : '');
    
    // 将整个内容作为今日热点
    const sections = {
        "今日热点 TOP 3": {
            raw: mdContent.substring(0, 3000), // 限制长度
            parsed: [{
                title: "今日要闻",
                content: mdContent.substring(0, 2000),
                source: null
            }]
        },
        "工具动态": {
            raw: "",
            parsed: []
        },
        "实战经验": {
            raw: "",
            parsed: []
        },
        "行业情报": {
            raw: "",
            parsed: []
        },
        "实用资源": {
            raw: "",
            parsed: []
        },
        "价格情报站": {
            raw: "",
            parsed: []
        },
        "热门问答": {
            raw: "",
            parsed: []
        },
        "风险提醒": {
            raw: "",
            parsed: []
        }
    };
    
    // 尝试从内容中提取工具相关信息
    if (mdContent.includes('工具') || mdContent.includes('Cursor') || mdContent.includes('API')) {
        const toolMatch = mdContent.match(/工具[^【]*?[：:]([\s\S]{0,1000})/);
        if (toolMatch) {
            sections["工具动态"].raw = toolMatch[1];
            sections["工具动态"].parsed = [{
                type: 'topic',
                title: '工具更新',
                items: [],
                source: null
            }];
        }
    }
    
    return {
        date: dateStr,
        dayOfWeek: getDayOfWeek(dateStr),
        title: `AI日报 - ${dateStr}`,
        description: description || 'AI行业最新动态与实战经验分享',
        sections: sections
    };
}

// 处理每个日期
function processJuneData() {
    console.log('开始处理6月份数据...\n');
    let successCount = 0;
    let skipCount = 0;
    
    for (const dateStr of juneDates) {
        const day = parseInt(dateStr.substring(8, 10));
        
        // 查找对应的Markdown文件
        const possibleFiles = [
            `2025-06-${String(day).padStart(2, '0')}.md`,
            `2025-06-14+15.md`,
            `2025-06-17(-24).md`,
            `2025-06-27(-29).md`,
            `2025-06-30(+7.1).md`
        ];
        
        let mdPath = null;
        let mdContent = '';
        
        for (const fileName of possibleFiles) {
            const fullPath = path.join(__dirname, '../历史日报整理/原始文档', fileName);
            if (fs.existsSync(fullPath)) {
                mdPath = fullPath;
                mdContent = fs.readFileSync(fullPath, 'utf8');
                break;
            }
        }
        
        // 如果没找到对应的Markdown，可能是链接文件
        let jsonData;
        
        if (dateStr === '2025-06-15') {
            // 6月15日链接到6月14日
            jsonData = {
                date: dateStr,
                dayOfWeek: getDayOfWeek(dateStr),
                title: `AI日报 - ${dateStr}`,
                description: "详见6月14日综合报告",
                linkedContent: "2025-06-14",
                dateRange: "2025-06-14 至 2025-06-15",
                sections: {}
            };
        } else if (day >= 18 && day <= 24) {
            // 6月18-24日链接到6月17日
            jsonData = {
                date: dateStr,
                dayOfWeek: getDayOfWeek(dateStr),
                title: `AI日报 - ${dateStr}`,
                description: "详见6月17日综合报告",
                linkedContent: "2025-06-17",
                dateRange: "2025-06-17 至 2025-06-24",
                sections: {}
            };
        } else if (day === 28 || day === 29) {
            // 6月28-29日链接到6月27日
            jsonData = {
                date: dateStr,
                dayOfWeek: getDayOfWeek(dateStr),
                title: `AI日报 - ${dateStr}`,
                description: "详见6月27日综合报告",
                linkedContent: "2025-06-27",
                dateRange: "2025-06-27 至 2025-06-29",
                sections: {}
            };
        } else if (mdContent) {
            // 有内容的主文件
            jsonData = createGenericContent(dateStr, mdContent);
            
            // 添加日期范围（如果是合并报告）
            if (dateStr === '2025-06-14') {
                jsonData.dateRange = "2025-06-14 至 2025-06-15";
            } else if (dateStr === '2025-06-17') {
                jsonData.dateRange = "2025-06-17 至 2025-06-24";
            } else if (dateStr === '2025-06-27') {
                jsonData.dateRange = "2025-06-27 至 2025-06-29";
            } else if (dateStr === '2025-06-30') {
                jsonData.dateRange = "2025-06-30 至 2025-07-01";
            }
        } else {
            // 找不到内容，创建空文件
            console.log(`  ⚠️ ${dateStr} 没有找到原始文档，创建空文件`);
            jsonData = createGenericContent(dateStr, '');
            skipCount++;
        }
        
        // 保存JSON文件
        const jsonPath = path.join(__dirname, '../data', `${dateStr}.json`);
        
        // 备份现有文件
        if (fs.existsSync(jsonPath)) {
            const backupPath = jsonPath + '.backup-june-generic';
            fs.copyFileSync(jsonPath, backupPath);
        }
        
        fs.writeFileSync(jsonPath, JSON.stringify(jsonData, null, 2));
        console.log(`✅ 已生成 ${dateStr}.json`);
        successCount++;
    }
    
    console.log(`\n处理完成！`);
    console.log(`成功: ${successCount} 个文件`);
    console.log(`跳过: ${skipCount} 个文件（无原始文档）`);
}

// 运行
processJuneData();