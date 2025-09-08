const fs = require('fs');
const path = require('path');

// 读取当前JSON文件
const jsonPath = path.join(__dirname, '../data/2025-07-28.json');
const data = JSON.parse(fs.readFileSync(jsonPath, 'utf-8'));

// 备份
fs.writeFileSync(jsonPath + '.backup-industry-fix', JSON.stringify(data, null, 2));

// 修复行业情报部分的raw内容
data.sections["行业情报"].raw = `新品发布
产品名称：智谱 GLM-4.5 系列模型
功能特点：全面开源，高性能，低成本，高透明度（公开评测轨迹）。在代码、推理、Agent能力上进行了重点优化，支持一键兼容Claude Code框架。
目标用户：AI应用开发者、研究人员、需要高性价比大模型API的用户。
定价策略：国内价格极具颠覆性，输入0.8元/百万tokens，输出2元/百万tokens。`;

// 保存
fs.writeFileSync(jsonPath, JSON.stringify(data, null, 2), 'utf-8');

console.log('成功修复行业情报部分的raw内容');