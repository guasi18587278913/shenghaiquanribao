const fs = require('fs');
const path = require('path');

// 修复7月22日实战经验显示问题 - 移除title中的###符号
function fixJuly22Practice() {
  const jsonPath = path.join(process.cwd(), 'data', '2025-07-22.json');
  
  // 备份原文件
  const backupPath = jsonPath + '.backup-practice-fix';
  if (!fs.existsSync(backupPath)) {
    fs.copyFileSync(jsonPath, backupPath);
    console.log('✅ 已创建备份文件:', backupPath);
  }
  
  // 读取现有数据
  const data = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
  
  // 修复实战经验部分 - 移除title中的###符号，保留正确的结构
  if (data.sections && data.sections['实战经验']) {
    data.sections['实战经验'] = {
      "raw": data.sections['实战经验'].raw,
      "parsed": [
        {
          "type": "section",
          "title": "技术实践",
          "cases": [
            {
              "title": "AI实习生军团并行开发工作流",
              "method": "开设十几个独立终端窗口，每个窗口运行Claude Code，从不同角度分析、测试或修改同一个项目",
              "data": "极大提高并行处理问题的效率，能同时探索多个解决方案",
              "insight": "需要对代码进行多角度验证、生成文档或进行探索性编程时非常有效。需配合强大的Git管理策略避免冲突",
              "source": "良辰美 | 助教"
            }
          ]
        },
        {
          "type": "section", 
          "title": "商业案例",
          "cases": [
            {
              "title": "MVP需求验证的低成本测试法",
              "method": "创建简单落地页，设置三个选项：'6元插队'、'5元正常排队'、'我不想付款了'",
              "data": "多位用户选择'插队'选项，证明需求真实性和付费可能性",
              "insight": "快速、低成本验证产品是否是真痛点、用户是否愿意付费",
              "source": "社群实践分享"
            }
          ]
        }
      ]
    };
  }
  
  // 写回文件
  fs.writeFileSync(jsonPath, JSON.stringify(data, null, 2), 'utf8');
  
  console.log('✅ 7月22日实战经验已修复！');
  console.log('修改内容：');
  console.log('- 移除了title中的###符号');
  console.log('- 重新组织为正确的嵌套section结构');
  console.log('- 第一个案例: AI实习生军团并行开发工作流');
  console.log('- 第二个案例: MVP需求验证的低成本测试法');
}

// 执行修复
fixJuly22Practice();