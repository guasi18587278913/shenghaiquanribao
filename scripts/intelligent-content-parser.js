const fs = require('fs');
const path = require('path');

/**
 * 智能内容解析器
 * 能够自动识别不同格式的日报内容并进行相应的解析
 */
class IntelligentContentParser {
    
    /**
     * 检测内容类型
     */
    static detectContentType(content) {
        // 检测是否为群聊总结格式
        const groupChatIndicators = [
            '交流群', '群聊', '学员', '讨论', '助教', '教练',
            '分享人', '提问人', '群组', '社群', '圈友'
        ];
        
        // 检测是否有标准板块标记
        const standardMarkers = [
            '🔥 今日热点', '🛠️ 工具动态', '💡 实战干货',
            '📊 行业情报', '📚 实用资源', '💬 热门问答',
            '⚠️ 风险提醒', '💰 价格情报'
        ];
        
        const contentLower = content.toLowerCase();
        
        // 计算各种指标的出现频率
        const groupChatScore = groupChatIndicators.filter(indicator => 
            content.includes(indicator)
        ).length;
        
        const standardMarkerScore = standardMarkers.filter(marker => 
            content.includes(marker)
        ).length;
        
        // 判断内容类型
        if (standardMarkerScore >= 3) {
            return 'structured'; // 结构化日报
        } else if (groupChatScore >= 5) {
            return 'group-chat'; // 群聊总结
        } else if (content.length > 5000) {
            return 'long-form'; // 长文本格式
        } else {
            return 'generic'; // 通用格式
        }
    }
    
    /**
     * 解析群聊总结内容
     */
    static parseGroupChatContent(content) {
        const sections = {};
        
        // 提取核心讨论话题
        const topicsSection = this.extractTopics(content);
        if (topicsSection.length > 0) {
            sections['今日热点 TOP 3'] = {
                raw: content.substring(0, 3000),
                parsed: [{
                    title: '今日要闻',
                    content: topicsSection,
                    source: null
                }]
            };
        }
        
        // 提取工具相关讨论
        const toolsSection = this.extractToolDiscussions(content);
        if (toolsSection.items.length > 0) {
            sections['工具动态'] = {
                raw: toolsSection.raw,
                parsed: [{
                    type: 'topic',
                    title: '工具讨论',
                    items: toolsSection.items,
                    source: null
                }]
            };
        }
        
        // 提取项目分享
        const projectsSection = this.extractProjects(content);
        if (projectsSection.length > 0) {
            sections['实战经验'] = {
                raw: projectsSection.map(p => p.description).join('\n\n'),
                parsed: projectsSection.map(project => ({
                    title: project.title,
                    content: project.description,
                    link: project.link || null,
                    source: project.author || null
                }))
            };
        }
        
        // 提取问答内容
        const qaSection = this.extractQA(content);
        if (qaSection.length > 0) {
            sections['热门问答'] = {
                raw: qaSection.map(qa => `Q: ${qa.question}\nA: ${qa.answer}`).join('\n\n'),
                parsed: qaSection
            };
        }
        
        // 提取资源分享
        const resourcesSection = this.extractResources(content);
        if (resourcesSection.length > 0) {
            sections['实用资源'] = {
                raw: resourcesSection.map(r => r.description).join('\n'),
                parsed: resourcesSection
            };
        }
        
        // 填充空板块
        this.fillEmptySections(sections);
        
        return sections;
    }
    
    /**
     * 解析结构化日报内容
     */
    static parseStructuredContent(content) {
        const sections = {};
        
        // 标准板块映射
        const sectionMappings = [
            { marker: '🔥 今日热点', name: '今日热点 TOP 3' },
            { marker: '🛠️ 工具动态', name: '工具动态' },
            { marker: '💡 实战干货', name: '实战经验' },
            { marker: '📊 行业情报', name: '行业情报' },
            { marker: '📚 实用资源', name: '实用资源' },
            { marker: '💰 价格情报', name: '价格情报站' },
            { marker: '💬 热门问答', name: '热门问答' },
            { marker: '⚠️ 风险提醒', name: '风险提醒' }
        ];
        
        for (const mapping of sectionMappings) {
            const sectionContent = this.extractSectionByMarker(content, mapping.marker);
            if (sectionContent) {
                sections[mapping.name] = this.parseSectionContent(sectionContent, mapping.name);
            }
        }
        
        // 填充空板块
        this.fillEmptySections(sections);
        
        return sections;
    }
    
    /**
     * 通用内容解析
     */
    static parseGenericContent(content) {
        const sections = {};
        
        // 将内容智能分配到各个板块
        const contentSegments = this.segmentContent(content);
        
        // 默认板块
        const defaultSections = [
            '今日热点 TOP 3', '工具动态', '实战经验', 
            '行业情报', '实用资源', '价格情报站', 
            '热门问答', '风险提醒'
        ];
        
        // 为每个板块分配内容
        defaultSections.forEach((sectionName, index) => {
            if (index === 0 && contentSegments.length > 0) {
                // 第一个板块总是有内容
                sections[sectionName] = {
                    raw: contentSegments[0] || content.substring(0, 2000),
                    parsed: [{
                        title: '今日要闻',
                        content: contentSegments[0] || content.substring(0, 2000),
                        source: null
                    }]
                };
            } else if (index < contentSegments.length) {
                sections[sectionName] = this.createSectionFromSegment(
                    contentSegments[index], 
                    sectionName
                );
            } else {
                sections[sectionName] = { raw: '', parsed: [] };
            }
        });
        
        return sections;
    }
    
    /**
     * 提取主要话题
     */
    static extractTopics(content) {
        // 查找包含数字标记的段落（如 1. 2. 3.）
        const numberedTopics = content.match(/\d+\.\s+[^\n]+/g) || [];
        
        // 查找包含要点标记的段落
        const bulletPoints = content.match(/[•·-]\s+[^\n]+/g) || [];
        
        // 查找加粗内容
        const boldContent = content.match(/\*\*[^*]+\*\*/g) || [];
        
        // 合并并去重
        const allTopics = [...numberedTopics, ...bulletPoints, ...boldContent];
        
        if (allTopics.length > 0) {
            return allTopics.slice(0, 5).join('\n');
        }
        
        // 如果没有找到，返回前1000个字符
        return content.substring(0, 1000);
    }
    
    /**
     * 提取工具相关讨论
     */
    static extractToolDiscussions(content) {
        const tools = [
            'Cursor', 'Claude', 'ChatGPT', 'GPT', 'Gemini', 'O3', 
            'Supabase', 'Vercel', 'API', 'MCP', 'Bolt', 'v0',
            'Cloudflare', 'GitHub', 'Docker', 'Next.js'
        ];
        
        const items = [];
        const sentences = content.match(/[^。！？\n]+[。！？]/g) || [];
        
        for (const sentence of sentences) {
            for (const tool of tools) {
                if (sentence.includes(tool) && items.length < 10) {
                    items.push(sentence.trim());
                    break;
                }
            }
        }
        
        return {
            raw: items.join('\n'),
            items: items.slice(0, 5)
        };
    }
    
    /**
     * 提取项目分享
     */
    static extractProjects(content) {
        const projects = [];
        
        // 查找包含链接的段落
        const urlPattern = /https?:\/\/[^\s]+/g;
        const urls = content.match(urlPattern) || [];
        
        for (const url of urls) {
            // 查找URL周围的上下文
            const index = content.indexOf(url);
            const start = Math.max(0, index - 200);
            const end = Math.min(content.length, index + 200);
            const context = content.substring(start, end);
            
            // 提取项目信息
            const project = {
                title: this.extractProjectTitle(context) || '项目分享',
                description: context.trim(),
                link: url
            };
            
            projects.push(project);
            
            if (projects.length >= 3) break;
        }
        
        return projects;
    }
    
    /**
     * 提取问答内容
     */
    static extractQA(content) {
        const qaList = [];
        
        // 查找问题模式
        const questionPatterns = [
            /问[：:]\s*([^\n？?]+)[？?]/g,
            /Q[：:]\s*([^\n]+)/g,
            /提问[：:]\s*([^\n]+)/g
        ];
        
        for (const pattern of questionPatterns) {
            const matches = content.matchAll(pattern);
            for (const match of matches) {
                const question = match[1].trim();
                // 尝试找到答案
                const answerStart = content.indexOf(match[0]) + match[0].length;
                const answerEnd = answerStart + 500;
                const answer = content.substring(answerStart, answerEnd).trim();
                
                if (question && answer) {
                    qaList.push({
                        question: question,
                        answer: answer.substring(0, 300) + '...',
                        source: null
                    });
                }
                
                if (qaList.length >= 3) break;
            }
            if (qaList.length >= 3) break;
        }
        
        return qaList;
    }
    
    /**
     * 提取资源分享
     */
    static extractResources(content) {
        const resources = [];
        
        // 查找资源相关关键词
        const resourceKeywords = [
            '分享', '推荐', '资源', '工具', '教程', '文档',
            'GitHub', '仓库', '链接', '地址'
        ];
        
        const sentences = content.match(/[^。！？\n]+[。！？]/g) || [];
        
        for (const sentence of sentences) {
            for (const keyword of resourceKeywords) {
                if (sentence.includes(keyword)) {
                    resources.push({
                        title: '资源分享',
                        description: sentence.trim(),
                        link: this.extractUrl(sentence)
                    });
                    break;
                }
            }
            if (resources.length >= 5) break;
        }
        
        return resources;
    }
    
    /**
     * 从文本中提取URL
     */
    static extractUrl(text) {
        const urlMatch = text.match(/https?:\/\/[^\s]+/);
        return urlMatch ? urlMatch[0] : null;
    }
    
    /**
     * 提取项目标题
     */
    static extractProjectTitle(context) {
        // 尝试提取项目名称
        const patterns = [
            /项目[：:]\s*([^\n,，。]+)/,
            /分享[：:]\s*([^\n,，。]+)/,
            /网站[：:]\s*([^\n,，。]+)/,
            /\*\*([^*]+)\*\*/
        ];
        
        for (const pattern of patterns) {
            const match = context.match(pattern);
            if (match) {
                return match[1].trim();
            }
        }
        
        return null;
    }
    
    /**
     * 根据标记提取板块内容
     */
    static extractSectionByMarker(content, marker) {
        const startIndex = content.indexOf(marker);
        if (startIndex === -1) return null;
        
        // 查找下一个板块标记
        const markers = ['🔥', '🛠️', '💡', '📊', '📚', '💰', '💬', '⚠️'];
        let endIndex = content.length;
        
        for (const nextMarker of markers) {
            const nextIndex = content.indexOf(nextMarker, startIndex + marker.length);
            if (nextIndex !== -1 && nextIndex < endIndex) {
                endIndex = nextIndex;
            }
        }
        
        return content.substring(startIndex + marker.length, endIndex).trim();
    }
    
    /**
     * 解析板块内容
     */
    static parseSectionContent(content, sectionName) {
        const parsed = [];
        
        // 根据板块类型进行不同的解析
        if (sectionName === '工具动态') {
            // 提取工具相关的条目
            const items = content.match(/[^。！？\n]+[。！？]/g) || [];
            parsed.push({
                type: 'topic',
                title: '工具更新',
                items: items.slice(0, 5),
                source: null
            });
        } else if (sectionName === '热门问答') {
            // 解析问答格式
            const qaMatches = content.matchAll(/Q[：:]\s*([^\n]+)\s*A[：:]\s*([^\n]+)/g);
            for (const match of qaMatches) {
                parsed.push({
                    question: match[1].trim(),
                    answer: match[2].trim(),
                    source: null
                });
            }
        } else {
            // 通用解析
            const paragraphs = content.split(/\n\n+/).filter(p => p.trim());
            for (const para of paragraphs.slice(0, 3)) {
                parsed.push({
                    title: this.extractTitle(para) || '内容',
                    content: para.trim(),
                    source: null
                });
            }
        }
        
        return {
            raw: content,
            parsed: parsed.length > 0 ? parsed : []
        };
    }
    
    /**
     * 从段落中提取标题
     */
    static extractTitle(paragraph) {
        // 尝试提取第一行作为标题
        const lines = paragraph.split('\n');
        if (lines[0].length < 50) {
            return lines[0].replace(/[•·-]\s*/, '').trim();
        }
        
        // 尝试提取加粗内容
        const boldMatch = paragraph.match(/\*\*([^*]+)\*\*/);
        if (boldMatch) {
            return boldMatch[1];
        }
        
        // 返回前20个字符
        return paragraph.substring(0, 20) + '...';
    }
    
    /**
     * 内容分段
     */
    static segmentContent(content) {
        // 按段落分割
        const paragraphs = content.split(/\n\n+/).filter(p => p.trim().length > 50);
        
        // 将段落组合成几个大的段落
        const segments = [];
        let currentSegment = '';
        
        for (const para of paragraphs) {
            currentSegment += para + '\n\n';
            if (currentSegment.length > 1000) {
                segments.push(currentSegment.trim());
                currentSegment = '';
            }
        }
        
        if (currentSegment) {
            segments.push(currentSegment.trim());
        }
        
        return segments;
    }
    
    /**
     * 根据内容段创建板块
     */
    static createSectionFromSegment(segment, sectionName) {
        const section = {
            raw: segment,
            parsed: []
        };
        
        // 根据板块名称决定如何解析
        if (sectionName === '工具动态') {
            const items = segment.match(/[^。！？\n]+[。！？]/g) || [];
            section.parsed.push({
                type: 'topic',
                title: '相关更新',
                items: items.slice(0, 5),
                source: null
            });
        } else {
            section.parsed.push({
                title: '内容',
                content: segment,
                source: null
            });
        }
        
        return section;
    }
    
    /**
     * 填充空板块
     */
    static fillEmptySections(sections) {
        const defaultSections = [
            '今日热点 TOP 3', '工具动态', '实战经验', 
            '行业情报', '实用资源', '价格情报站', 
            '热门问答', '风险提醒'
        ];
        
        for (const sectionName of defaultSections) {
            if (!sections[sectionName]) {
                sections[sectionName] = { raw: '', parsed: [] };
            }
        }
    }
    
    /**
     * 主解析方法
     */
    static parse(content) {
        if (!content || typeof content !== 'string') {
            return this.getEmptySections();
        }
        
        // 检测内容类型
        const contentType = this.detectContentType(content);
        console.log(`  检测到内容类型: ${contentType}`);
        
        // 根据内容类型选择解析策略
        switch (contentType) {
            case 'structured':
                return this.parseStructuredContent(content);
            case 'group-chat':
                return this.parseGroupChatContent(content);
            case 'long-form':
                return this.parseGroupChatContent(content); // 长文本也用群聊解析
            default:
                return this.parseGenericContent(content);
        }
    }
    
    /**
     * 获取空板块结构
     */
    static getEmptySections() {
        const sections = {};
        const defaultSections = [
            '今日热点 TOP 3', '工具动态', '实战经验', 
            '行业情报', '实用资源', '价格情报站', 
            '热门问答', '风险提醒'
        ];
        
        for (const sectionName of defaultSections) {
            sections[sectionName] = { raw: '', parsed: [] };
        }
        
        return sections;
    }
}

module.exports = IntelligentContentParser;