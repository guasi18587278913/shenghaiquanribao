const fs = require('fs');
const path = require('path');

/**
 * 修复7月25日工具动态内容不完整的问题
 */

// 完整的工具动态内容（从原始文档提取）
const completeToolNewsContent = `新工具/新功能

Claude Code - Sub agents
功能描述：允许在主Agent中定义多个子Agent，每个子Agent拥有独立的上下文和工作流，专注于特定任务，最后由主Agent整合结果。
亮点：实现复杂任务的模块化，极大提升代码生成和工作流自动化的可控性与专业性，可复现Kiro等高级Agent框架。
使用方法：在Claude Code中定义 sub_agents 结构，配置每个agent的name, instructions, 和 tools。
用户反馈："Amazing！规范驱动开发时代正式到来。"

Traffic.cv - 流量查询工具
功能描述：由AITDK作者开发的独立流量查询网站，支持单个/批量域名查询、多后缀查询、关键词查询等。
亮点：功能专注，查询便捷。数据源为Similarweb。
获取方式：https://traffic.cv/
用户反馈："作者前段时间把 AITDK 官网的流量查询功能独立出来了。"

Submitdirs.com - 产品提交平台
功能描述：同样由AITDK作者开发，用于将新产品批量提交到各大产品目录网站。
亮点：简化产品冷启动时的分发流程。
获取方式：https://submitdirs.com/
用户反馈：有成员发现并分享，但暂无使用反馈。

工具对比与迁移

Clash Verge Rev vs. 其他Clash客户端
迁移原因：许多旧版Clash客户端（如Clash Meta内核）已停止维护，存在网络变卡、无响应等bug。
Clash Verge Rev优势：持续维护、跨平台（Mac/Windows/Ubuntu）、协议优化好、性能稳定。
解决方案：Mac用户可通过brew直接安装。其他用户可从其GitHub页面下载。
GitHub: https://github.com/clash-verge-rev/clash-verge-rev

实用技巧与问题解决

问题：无法创建Gemini API Key或领取$300免费额度。
解决过程：用户尝试多种登录方式（Google, GitHub, Amazon Builder）失败，后发现是IP地址问题。
最终方案：使用**指纹浏览器**配合**美国住宅IP**成功创建API Key。领取免费额度时，国内VISA卡可能失败，需尝试其他支付方式或寻求代操作。
知识点：主流AI服务商对IP地址的风控日益严格，普通机房IP易被识别，住宅IP是解决访问和注册问题的关键。

问题：PC网络异常，仅微信/知识星球能用，网页无法打开。
解决过程：群友诊断为典型的代理配置问题。
最终方案：代理客户端开启了"系统代理"，但代理服务本身未正常连接或已关闭。在代理软件中**关闭"自动配置系统代理"或"设置为系统代理"**选项即可恢复网络。
知识点：该现象是由于所有HTTP/HTTPS流量被强制通过一个无效的代理端口导致，而微信等应用可能走其他协议，不受影响。`;

/**
 * 解析完整的工具动态内容
 * @param {string} rawContent - 原始内容
 * @returns {Array} 解析后的结构
 */
function parseCompleteToolNews(rawContent) {
  const result = [];
  const lines = rawContent.split('\n');
  
  let currentSection = null;
  let currentTopic = null;
  let currentItems = [];
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    
    // 识别主要板块标题
    if (line === '新工具/新功能') {
      if (currentTopic && currentItems.length > 0) {
        currentTopic.items = [...currentItems];
        result.push(currentTopic);
      }
      result.push({
        type: 'topic',
        title: '新工具/新功能',
        items: [],
        source: null
      });
      currentSection = '新工具/新功能';
      currentTopic = null;
      currentItems = [];
      continue;
    }
    
    if (line === '工具对比与迁移') {
      if (currentTopic && currentItems.length > 0) {
        currentTopic.items = [...currentItems];
        result.push(currentTopic);
      }
      result.push({
        type: 'topic',
        title: '工具对比与迁移',
        items: [],
        source: null
      });
      currentSection = '工具对比与迁移';
      currentTopic = null;
      currentItems = [];
      continue;
    }
    
    if (line === '实用技巧与问题解决') {
      if (currentTopic && currentItems.length > 0) {
        currentTopic.items = [...currentItems];
        result.push(currentTopic);
      }
      result.push({
        type: 'topic',
        title: '实用技巧与问题解决',
        items: [],
        source: null
      });
      currentSection = '实用技巧与问题解决';
      currentTopic = null;
      currentItems = [];
      continue;
    }
    
    // 处理工具名称或问题标题
    const isToolOrProblem = 
      (line.includes(' - ') && !line.includes('：')) ||
      line.startsWith('问题：') ||
      (line.includes('vs.') || line.includes('vs '));
    
    if (isToolOrProblem && line.length > 0) {
      // 保存前一个topic
      if (currentTopic && currentItems.length > 0) {
        currentTopic.items = [...currentItems];
        result.push(currentTopic);
      }
      
      currentTopic = {
        type: 'topic',
        title: line.replace('问题：', '').trim(),
        items: [],
        source: null
      };
      currentItems = [];
      continue;
    }
    
    // 处理具体内容
    if (currentTopic && line.length > 0) {
      // 处理特殊格式的内容点
      if (line.startsWith('功能描述：') || line.startsWith('亮点：') || 
          line.startsWith('使用方法：') || line.startsWith('用户反馈：') ||
          line.startsWith('获取方式：') || line.startsWith('迁移原因：') ||
          line.startsWith('解决过程：') || line.startsWith('最终方案：') ||
          line.startsWith('知识点：') || line.includes('优势：') ||
          line.startsWith('解决方案：') || line.startsWith('GitHub:')) {
        currentItems.push({
          type: 'list',
          prefix: '-',
          text: line,
          source: null
        });
      }
    }
  }
  
  // 保存最后的topic
  if (currentTopic && currentItems.length > 0) {
    currentTopic.items = [...currentItems];
    result.push(currentTopic);
  }
  
  return result;
}

// 主函数
function fixJuly25ToolNews() {
  const filePath = path.join(process.cwd(), 'data', '2025-07-25.json');
  
  try {
    // 读取文件
    const content = fs.readFileSync(filePath, 'utf8');
    const data = JSON.parse(content);
    
    // 备份原文件
    const backupPath = filePath.replace('.json', '.json.backup-complete-fix');
    fs.copyFileSync(filePath, backupPath);
    console.log(`✅ 备份已创建: ${path.basename(backupPath)}`);
    
    // 更新工具动态内容
    data.sections['工具动态'] = {
      raw: completeToolNewsContent,
      parsed: parseCompleteToolNews(completeToolNewsContent)
    };
    
    // 写回文件
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
    console.log('✅ 2025-07-25.json 工具动态内容已更新完成！');
    
    // 显示更新后的内容统计
    const parsed = data.sections['工具动态'].parsed;
    const toolCount = parsed.filter(item => 
      item.type === 'topic' && item.title !== '新工具/新功能' && 
      item.title !== '工具对比与迁移' && item.title !== '实用技巧与问题解决'
    ).length;
    
    console.log('\n📊 更新统计:');
    console.log(`   - 工具/功能: ${parsed.filter(item => item.title.includes(' - ')).length} 个`);
    console.log(`   - 对比迁移: ${parsed.filter(item => item.title.includes('vs')).length} 个`);
    console.log(`   - 技巧问题: ${parsed.filter(item => item.title.startsWith('无法') || item.title.startsWith('PC')).length} 个`);
    
  } catch (error) {
    console.error('❌ 处理失败:', error.message);
  }
}

// 运行修复
fixJuly25ToolNews();