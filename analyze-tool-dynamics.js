const fs = require('fs');
const path = require('path');

// 分析工具动态部分的数据结构
function analyzeToolDynamics() {
    const dataDir = './data';
    const results = [];
    const issues = [];
    
    // 获取所有JSON文件
    const files = fs.readdirSync(dataDir)
        .filter(file => file.endsWith('.json') && file !== 'index.json')
        .sort();
    
    console.log(`开始分析 ${files.length} 个JSON文件的工具动态部分...`);
    
    for (const file of files) {
        const filePath = path.join(dataDir, file);
        
        try {
            const content = fs.readFileSync(filePath, 'utf8');
            const data = JSON.parse(content);
            
            const analysis = {
                file: file,
                date: data.date || '未知',
                hasToolDynamics: false,
                format: '无数据',
                parsedStructure: 'N/A',
                dataTypes: [],
                issueLevel: 'normal',
                issues: [],
                rawLength: 0,
                parsedLength: 0
            };
            
            // 检查是否有工具动态部分
            if (data.sections && data.sections['工具动态']) {
                const toolSection = data.sections['工具动态'];
                analysis.hasToolDynamics = true;
                analysis.rawLength = toolSection.raw ? toolSection.raw.length : 0;
                analysis.parsedLength = Array.isArray(toolSection.parsed) ? toolSection.parsed.length : 0;
                
                // 分析parsed数据结构
                if (Array.isArray(toolSection.parsed) && toolSection.parsed.length > 0) {
                    const types = new Set();
                    const structures = [];
                    
                    toolSection.parsed.forEach((item, index) => {
                        types.add(item.type || 'unknown');
                        
                        // 详细分析每个项目的结构
                        const itemAnalysis = {
                            index,
                            type: item.type || 'unknown',
                            hasTitle: !!item.title,
                            hasContent: !!item.content,
                            hasItems: !!item.items,
                            hasSource: item.source !== undefined
                        };
                        
                        if (item.type === 'section') {
                            itemAnalysis.sectionTitle = item.title;
                            itemAnalysis.itemCount = item.items ? item.items.length : 0;
                            if (item.items) {
                                itemAnalysis.itemTypes = [...new Set(item.items.map(subItem => subItem.type))];
                            }
                        }
                        
                        structures.push(itemAnalysis);
                    });
                    
                    analysis.dataTypes = [...types];
                    analysis.parsedStructure = structures;
                    
                    // 确定主要格式类型
                    if (types.has('section')) {
                        analysis.format = 'section格式';
                    } else if (types.has('topic')) {
                        analysis.format = 'topic格式';
                    } else if (types.has('text')) {
                        analysis.format = 'text格式';
                    } else {
                        analysis.format = '混合格式';
                    }
                    
                    // 检查潜在问题
                    checkIssues(analysis, toolSection);
                    
                } else if (toolSection.parsed && toolSection.parsed.length === 0) {
                    analysis.format = '空parsed数组';
                    analysis.issues.push('parsed数组为空但raw有内容');
                    analysis.issueLevel = 'warning';
                } else {
                    analysis.format = 'parsed格式异常';
                    analysis.issues.push('parsed不是数组或格式异常');
                    analysis.issueLevel = 'error';
                }
                
            } else {
                analysis.issues.push('缺少工具动态部分');
                analysis.issueLevel = 'warning';
            }
            
            results.push(analysis);
            
            if (analysis.issueLevel !== 'normal') {
                issues.push(analysis);
            }
            
        } catch (error) {
            console.error(`处理文件 ${file} 时出错:`, error.message);
            results.push({
                file: file,
                format: 'JSON解析错误',
                issues: [error.message],
                issueLevel: 'error'
            });
        }
    }
    
    return { results, issues };
}

// 检查具体问题
function checkIssues(analysis, toolSection) {
    const { parsed, raw } = toolSection;
    
    // 1. 检查section格式是否可能导致标题重复
    if (analysis.format === 'section格式') {
        const sectionItems = parsed.filter(item => item.type === 'section');
        for (const section of sectionItems) {
            if (section.title && section.items) {
                // 检查子项目中是否有重复的标题内容
                const titleRepeats = section.items.some(item => 
                    item.title && section.title.includes(item.title)
                );
                if (titleRepeats) {
                    analysis.issues.push(`section "${section.title}" 可能存在标题重复问题`);
                    analysis.issueLevel = 'warning';
                }
                
                // 检查是否有复杂的嵌套结构
                if (section.items.some(item => item.items && item.items.length > 0)) {
                    analysis.issues.push(`section "${section.title}" 包含复杂嵌套结构`);
                    if (analysis.issueLevel === 'normal') analysis.issueLevel = 'info';
                }
            }
        }
    }
    
    // 2. 检查raw和parsed长度差异
    if (raw && raw.length > 0 && parsed.length === 0) {
        analysis.issues.push('raw有内容但parsed为空');
        analysis.issueLevel = 'error';
    } else if (raw && raw.length > 3000 && parsed.length < 5) {
        analysis.issues.push('raw内容很长但parsed项目很少，可能解析不完整');
        analysis.issueLevel = 'warning';
    }
    
    // 3. 检查text类型过多的情况
    const textCount = parsed.filter(item => item.type === 'text').length;
    const totalCount = parsed.length;
    if (textCount > 0 && textCount / totalCount > 0.7) {
        analysis.issues.push('text类型占比过高，可能结构化程度不够');
        analysis.issueLevel = 'warning';
    }
    
    // 4. 检查异常的数据类型组合
    const types = new Set(parsed.map(item => item.type));
    if (types.has('section') && types.has('text') && types.size > 2) {
        analysis.issues.push('混合了section和text格式，可能导致显示不一致');
        if (analysis.issueLevel === 'normal') analysis.issueLevel = 'info';
    }
}

// 生成分析报告
function generateReport(results, issues) {
    console.log('\n=== 工具动态部分分析报告 ===\n');
    
    // 统计信息
    const stats = {
        total: results.length,
        hasToolDynamics: results.filter(r => r.hasToolDynamics).length,
        sectionFormat: results.filter(r => r.format === 'section格式').length,
        topicFormat: results.filter(r => r.format === 'topic格式').length,
        textFormat: results.filter(r => r.format === 'text格式').length,
        emptyParsed: results.filter(r => r.format === '空parsed数组').length,
        errors: results.filter(r => r.issueLevel === 'error').length,
        warnings: results.filter(r => r.issueLevel === 'warning').length
    };
    
    console.log('📊 总体统计:');
    console.log(`- 总文件数: ${stats.total}`);
    console.log(`- 包含工具动态: ${stats.hasToolDynamics} (${((stats.hasToolDynamics/stats.total)*100).toFixed(1)}%)`);
    console.log(`- section格式: ${stats.sectionFormat} 个`);
    console.log(`- topic格式: ${stats.topicFormat} 个`);
    console.log(`- text格式: ${stats.textFormat} 个`);
    console.log(`- parsed为空: ${stats.emptyParsed} 个`);
    console.log(`- 错误: ${stats.errors} 个`);
    console.log(`- 警告: ${stats.warnings} 个`);
    
    // 问题文件列表
    if (issues.length > 0) {
        console.log('\n🚨 需要关注的文件:');
        issues.forEach(issue => {
            console.log(`\n📁 ${issue.file} (${issue.date})`);
            console.log(`   格式: ${issue.format}`);
            console.log(`   问题级别: ${issue.issueLevel}`);
            console.log(`   具体问题:`);
            issue.issues.forEach(problem => {
                console.log(`   - ${problem}`);
            });
            
            if (issue.parsedStructure && Array.isArray(issue.parsedStructure)) {
                console.log(`   数据结构: ${issue.dataTypes.join(', ')}`);
                if (issue.format === 'section格式') {
                    const sections = issue.parsedStructure.filter(item => item.type === 'section');
                    if (sections.length > 0) {
                        console.log(`   section详情:`);
                        sections.forEach(section => {
                            console.log(`     - "${section.sectionTitle}": ${section.itemCount} 项, 类型: ${section.itemTypes ? section.itemTypes.join(', ') : 'N/A'}`);
                        });
                    }
                }
            }
        });
    }
    
    // 格式分析
    console.log('\n📋 格式类型详细分析:');
    
    const formatGroups = {
        'section格式': results.filter(r => r.format === 'section格式'),
        'topic格式': results.filter(r => r.format === 'topic格式'),
        'text格式': results.filter(r => r.format === 'text格式'),
        '其他': results.filter(r => !['section格式', 'topic格式', 'text格式'].includes(r.format))
    };
    
    Object.entries(formatGroups).forEach(([format, files]) => {
        if (files.length > 0) {
            console.log(`\n${format} (${files.length}个文件):`);
            files.forEach(file => {
                const status = file.issueLevel === 'normal' ? '✅' : 
                             file.issueLevel === 'info' ? 'ℹ️' : 
                             file.issueLevel === 'warning' ? '⚠️' : '❌';
                console.log(`  ${status} ${file.file} - ${file.issues.length > 0 ? file.issues[0] : '正常'}`);
            });
        }
    });
    
    // 修复建议
    console.log('\n💡 修复建议:');
    
    const errorFiles = issues.filter(i => i.issueLevel === 'error');
    const warningFiles = issues.filter(i => i.issueLevel === 'warning');
    const sectionFormatFiles = results.filter(r => r.format === 'section格式' && r.issueLevel !== 'normal');
    
    if (errorFiles.length > 0) {
        console.log('\n🔴 高优先级 (错误):');
        errorFiles.forEach(file => {
            console.log(`- ${file.file}: 需要修复JSON解析或数据结构问题`);
        });
    }
    
    if (warningFiles.length > 0) {
        console.log('\n🟡 中优先级 (警告):');
        warningFiles.forEach(file => {
            if (file.format === '空parsed数组') {
                console.log(`- ${file.file}: 需要重新解析raw内容到parsed数组`);
            } else if (file.issues.some(i => i.includes('标题重复'))) {
                console.log(`- ${file.file}: 检查section格式的标题重复问题`);
            } else if (file.issues.some(i => i.includes('text类型占比过高'))) {
                console.log(`- ${file.file}: 考虑提升结构化程度，减少简单text类型`);
            }
        });
    }
    
    if (sectionFormatFiles.length > 0) {
        console.log('\n🔵 低优先级 (section格式优化):');
        sectionFormatFiles.forEach(file => {
            console.log(`- ${file.file}: 验证section格式在前端的正确显示`);
        });
    }
    
    console.log('\n=== 分析完成 ===');
}

// 保存详细报告到文件
function saveDetailedReport(results, issues) {
    const report = {
        timestamp: new Date().toISOString(),
        summary: {
            totalFiles: results.length,
            hasToolDynamics: results.filter(r => r.hasToolDynamics).length,
            formatDistribution: {
                section: results.filter(r => r.format === 'section格式').length,
                topic: results.filter(r => r.format === 'topic格式').length,
                text: results.filter(r => r.format === 'text格式').length,
                empty: results.filter(r => r.format === '空parsed数组').length,
                other: results.filter(r => !['section格式', 'topic格式', 'text格式', '空parsed数组'].includes(r.format)).length
            },
            issueCount: {
                error: results.filter(r => r.issueLevel === 'error').length,
                warning: results.filter(r => r.issueLevel === 'warning').length,
                info: results.filter(r => r.issueLevel === 'info').length
            }
        },
        allFiles: results,
        issueFiles: issues,
        recommendations: {
            highPriority: issues.filter(i => i.issueLevel === 'error').map(i => ({
                file: i.file,
                action: 'Fix JSON parsing or data structure issues'
            })),
            mediumPriority: issues.filter(i => i.issueLevel === 'warning').map(i => ({
                file: i.file,
                action: i.format === '空parsed数组' ? 'Re-parse raw content to parsed array' : 'Review structure and fix identified issues'
            })),
            lowPriority: issues.filter(i => i.issueLevel === 'info').map(i => ({
                file: i.file,
                action: 'Verify correct display of section format in frontend'
            }))
        }
    };
    
    fs.writeFileSync('TOOL_DYNAMICS_ANALYSIS_REPORT.json', JSON.stringify(report, null, 2));
    console.log('\n📄 详细报告已保存到: TOOL_DYNAMICS_ANALYSIS_REPORT.json');
}

// 主函数
function main() {
    const { results, issues } = analyzeToolDynamics();
    generateReport(results, issues);
    saveDetailedReport(results, issues);
}

if (require.main === module) {
    main();
}

module.exports = { analyzeToolDynamics, generateReport };