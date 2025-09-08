const fs = require('fs');
const path = require('path');

function fixPracticeSection() {
  const filePath = path.join(__dirname, '..', 'data', '2025-07-25.json');
  
  // 备份原文件
  const backupPath = filePath + '.backup-practice-fix';
  const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
  fs.writeFileSync(backupPath, JSON.stringify(data, null, 2));
  console.log(`备份已创建: ${backupPath}`);
  
  // 修复实战经验板块
  if (data.sections && data.sections['实战经验']) {
    const practiceSection = data.sections['实战经验'];
    
    // 重新构建parsed数组
    practiceSection.parsed = [
      {
        title: "解决Supabase多表操作的事务不一致问题",
        method: "当使用supabase-js在一个函数内执行多个表的update或insert时，默认操作不具备原子性。为了保证数据一致性，建议的生产级方案是使用PostgreSQL的rpc（远程过程调用）。将多步数据库操作封装在一个数据库函数中，然后在前端通过supabase.rpc('your_function_name', {params})一次性调用，确保事务完整性。",
        insights: "让Cursor或O3等AI工具根据你的数据库表结构和业务逻辑，直接生成rpc函数的SQL代码，能极大提高效率。",
        source: null
      },
      {
        title: "注册美国公司以解决收款和订阅难题",
        keyData: "总花费$154完成公司注册、EIN申请和BOI文件提交。后续年审维护费约$85/年。",
        successFactors: "通过注册美国公司，成功开通了Mercury（水星银行）账户。相比Wise，Mercury对地址验证更严格（需水电账单等），但被认为是更稳定可靠的商业收款方案。",
        learnings: "对于需要稳定收取美元或订阅海外服务的独立开发者，这是一条清晰、成本可控的路径。",
        source: null
      }
    ];
    
    // 保持raw字段不变
    if (!practiceSection.raw) {
      practiceSection.raw = `案例名称：解决Supabase多表操作的事务不一致问题
实现方法：当使用supabase-js在一个函数内执行多个表的update或insert时，默认操作不具备原子性。为了保证数据一致性，建议的生产级方案是使用PostgreSQL的rpc（远程过程调用）。将多步数据库操作封装在一个数据库函数中，然后在前端通过supabase.rpc('your_function_name', {params})一次性调用，确保事务完整性。
可复用经验：让Cursor或O3等AI工具根据你的数据库表结构和业务逻辑，直接生成rpc函数的SQL代码，能极大提高效率。

项目/产品：注册美国公司以解决收款和订阅难题
关键数据：总花费$154完成公司注册、EIN申请和BOI文件提交。后续年审维护费约$85/年。
成功要素：通过注册美国公司，成功开通了Mercury（水星银行）账户。相比Wise，Mercury对地址验证更严格（需水电账单等），但被认为是更稳定可靠的商业收款方案。
可借鉴点：对于需要稳定收取美元或订阅海外服务的独立开发者，这是一条清晰、成本可控的路径。`;
    }
    
    console.log('实战经验板块已修复');
    console.log('修复后的数据结构：');
    console.log(JSON.stringify(practiceSection.parsed, null, 2));
  }
  
  // 保存修复后的文件
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
  console.log(`文件已更新: ${filePath}`);
}

// 执行修复
try {
  fixPracticeSection();
  console.log('✅ 修复完成！');
} catch (error) {
  console.error('❌ 修复失败:', error);
  process.exit(1);
}