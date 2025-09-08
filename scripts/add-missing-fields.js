const fs = require('fs');
const path = require('path');

// 获取星期几
function getDayOfWeek(dateStr) {
    const days = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
    const date = new Date(dateStr);
    return days[date.getDay()];
}

// 从sections生成summary
function generateSummary(sections, dateStr) {
    const summaryParts = [];
    
    // 从今日热点提取
    if (sections['今日热点 TOP 3'] && sections['今日热点 TOP 3'].parsed) {
        const hotTopics = sections['今日热点 TOP 3'].parsed;
        if (hotTopics.length > 0 && hotTopics[0].content) {
            summaryParts.push(hotTopics[0].content.substring(0, 100));
        }
    }
    
    // 从工具动态提取
    if (sections['工具动态'] && sections['工具动态'].parsed) {
        const tools = sections['工具动态'].parsed;
        if (tools.length > 0) {
            if (tools[0].items && tools[0].items.length > 0) {
                const firstItem = typeof tools[0].items[0] === 'string' 
                    ? tools[0].items[0] 
                    : (tools[0].items[0].title || tools[0].items[0].content || JSON.stringify(tools[0].items[0]));
                summaryParts.push('工具更新：' + String(firstItem).substring(0, 50));
            } else if (tools[0].content) {
                summaryParts.push('工具动态：' + tools[0].content.substring(0, 50));
            }
        }
    }
    
    // 从实战经验提取
    if (sections['实战经验'] && sections['实战经验'].parsed) {
        const practice = sections['实战经验'].parsed;
        if (practice.length > 0 && practice[0].content) {
            summaryParts.push('实战分享：' + practice[0].content.substring(0, 50));
        }
    }
    
    // 如果没有内容，生成默认summary
    if (summaryParts.length === 0) {
        // 尝试从raw内容生成
        for (const [sectionName, sectionData] of Object.entries(sections)) {
            if (sectionData.raw && sectionData.raw.length > 20) {
                summaryParts.push(sectionData.raw.substring(0, 100));
                if (summaryParts.length >= 2) break;
            }
        }
    }
    
    // 如果还是没有，返回默认文本
    if (summaryParts.length === 0) {
        return `${dateStr} AI社群精华内容汇总`;
    }
    
    return summaryParts.join(' | ').substring(0, 200);
}

// 从sections生成highlights
function generateHighlights(sections) {
    const highlights = [];
    
    // 优先级1：今日热点
    if (sections['今日热点 TOP 3'] && sections['今日热点 TOP 3'].parsed) {
        const hotTopics = sections['今日热点 TOP 3'].parsed;
        hotTopics.slice(0, 2).forEach(topic => {
            if (topic.title && topic.title !== '要点1' && topic.title !== '热点1') {
                highlights.push(topic.title);
            } else if (topic.content) {
                // 提取第一句话作为highlight
                const firstSentence = topic.content.split(/[。！？]/)[0];
                if (firstSentence && firstSentence.length > 5) {
                    highlights.push(firstSentence.substring(0, 30));
                }
            }
        });
    }
    
    // 优先级2：工具动态
    if (highlights.length < 3 && sections['工具动态'] && sections['工具动态'].parsed) {
        const tools = sections['工具动态'].parsed;
        tools.forEach(tool => {
            if (highlights.length >= 3) return;
            
            if (tool.title && tool.title !== '工具更新') {
                highlights.push('🛠 ' + tool.title);
            } else if (tool.items && tool.items[0]) {
                const firstItem = typeof tool.items[0] === 'string'
                    ? tool.items[0]
                    : (tool.items[0].title || tool.items[0].content || JSON.stringify(tool.items[0]));
                highlights.push('🛠 ' + String(firstItem).substring(0, 30));
            }
        });
    }
    
    // 优先级3：实战经验
    if (highlights.length < 3 && sections['实战经验'] && sections['实战经验'].parsed) {
        const practice = sections['实战经验'].parsed;
        practice.forEach(item => {
            if (highlights.length >= 3) return;
            
            if (item.title && item.title !== '内容1') {
                highlights.push('💡 ' + item.title);
            } else if (item.content) {
                highlights.push('💡 ' + item.content.substring(0, 30));
            }
        });
    }
    
    // 优先级4：热门问答
    if (highlights.length < 3 && sections['热门问答'] && sections['热门问答'].parsed) {
        const qa = sections['热门问答'].parsed;
        qa.forEach(item => {
            if (highlights.length >= 3) return;
            
            if (item.question && item.question !== '今日讨论要点') {
                highlights.push('❓ ' + item.question.substring(0, 30));
            }
        });
    }
    
    // 如果还不够，从其他板块提取
    if (highlights.length < 3) {
        for (const [sectionName, sectionData] of Object.entries(sections)) {
            if (highlights.length >= 3) break;
            
            if (sectionData.raw && sectionData.raw.length > 30) {
                const content = sectionData.raw.split(/[。\n]/)[0];
                if (content && content.length > 10) {
                    highlights.push(content.substring(0, 30));
                }
            }
        }
    }
    
    // 确保至少有一个highlight
    if (highlights.length === 0) {
        highlights.push('AI社群每日精华');
    }
    
    return highlights.slice(0, 3); // 最多返回3个
}

// 处理单个文件
function processFile(filePath) {
    const fileName = path.basename(filePath);
    
    try {
        const content = fs.readFileSync(filePath, 'utf8');
        const data = JSON.parse(content);
        
        let needsUpdate = false;
        const updates = [];
        
        // 检查并补充dayOfWeek
        if (!data.dayOfWeek) {
            data.dayOfWeek = getDayOfWeek(data.date);
            needsUpdate = true;
            updates.push('dayOfWeek');
        }
        
        // 检查并补充summary
        if (!data.summary || data.summary.length < 10) {
            if (data.sections) {
                data.summary = generateSummary(data.sections, data.date);
                needsUpdate = true;
                updates.push('summary');
            }
        }
        
        // 检查并补充highlights
        if (!data.highlights || !Array.isArray(data.highlights) || data.highlights.length === 0) {
            if (data.sections) {
                data.highlights = generateHighlights(data.sections);
                needsUpdate = true;
                updates.push('highlights');
            }
        }
        
        if (needsUpdate) {
            // 备份原文件
            const backupPath = filePath + '.backup-missing-fields';
            if (!fs.existsSync(backupPath)) {
                fs.copyFileSync(filePath, backupPath);
            }
            
            // 保存更新后的文件
            fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
            console.log(`✅ ${fileName} - 已更新: ${updates.join(', ')}`);
            return true;
        } else {
            console.log(`⏭️  ${fileName} - 字段完整，跳过`);
            return false;
        }
    } catch (error) {
        console.log(`❌ ${fileName} - 处理失败: ${error.message}`);
        return false;
    }
}

// 主函数
function main() {
    console.log('========================================');
    console.log('🔧 补充缺失的 summary 和 highlights 字段');
    console.log('========================================\n');
    
    const dataDir = path.join(__dirname, '..', 'data');
    const files = fs.readdirSync(dataDir).filter(f => 
        f.endsWith('.json') && 
        f !== 'index.json' &&
        /^\d{4}-\d{2}-\d{2}/.test(f)
    );
    
    console.log(`找到 ${files.length} 个数据文件\n`);
    
    let updatedCount = 0;
    let skippedCount = 0;
    let failedCount = 0;
    
    files.forEach(file => {
        const filePath = path.join(dataDir, file);
        const result = processFile(filePath);
        
        if (result === true) {
            updatedCount++;
        } else if (result === false) {
            skippedCount++;
        } else {
            failedCount++;
        }
    });
    
    console.log('\n========================================');
    console.log('📊 处理结果统计');
    console.log('========================================');
    console.log(`✅ 更新: ${updatedCount} 个文件`);
    console.log(`⏭️  跳过: ${skippedCount} 个文件`);
    console.log(`❌ 失败: ${failedCount} 个文件`);
    console.log('\n✨ 处理完成！');
}

// 执行
main();