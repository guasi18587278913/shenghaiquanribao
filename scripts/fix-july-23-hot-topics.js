const fs = require('fs');
const path = require('path');

// 修复7月23日今日热点显示问题
function fixJuly23HotTopics() {
  const jsonPath = path.join(process.cwd(), 'data', '2025-07-23.json');
  
  // 备份原文件
  const backupPath = jsonPath + '.backup-hot-topics-fix';
  if (!fs.existsSync(backupPath)) {
    fs.copyFileSync(jsonPath, backupPath);
    console.log('✅ 已创建备份文件:', backupPath);
  }
  
  // 读取现有数据
  const data = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
  
  // 修复今日热点TOP 3
  if (data.sections) {
    // 今日热点
    data.sections['今日热点 TOP 3'] = {
      raw: '',
      parsed: [
        {
          title: 'AI编程助手热议：从"辅助"到"主导"，机遇与陷阱并存',
          content: '核心内容：社区围绕Trae SOLO、Cursor、Qwen Code等新一代AI编程工具展开激烈讨论。焦点从"哪个工具更好用"转向"如何与AI高效协作"。Trae SOLO的"一句话需求到部署"模式备受瞩目，但其生成的代码质量和可维护性也引发了对"黑盒开发"的担忧。\n关键数据：Trae SOLO首月订阅价 **3美元**，次月**10美元**。有用户在Cursor上单次任务消耗高达**280万**Tokens。\n重要观点：\n"我发现大部分人不能和AI很好协作的原因是看不懂代码。必须大概看懂代码，不然就像在开盲盒。"\n"AI目前阶段只能替代初级程序员，大的逻辑和框架自己把握，细节AI补全就行。"',
          source: null
        },
        {
          title: '内容工具引法律风险：Get笔记被腾讯举报敲响警钟',
          content: '核心内容：笔记工具"Get 笔记"因提供视频去水印下载功能，被腾讯以侵权为由举报并遭遇联合执法。此事引发了对AI时代"工具边界"和"法律风险"的深刻讨论。社群普遍认为，爬取、下载、去水印等伤害平台利益的工具，无论技术实现如何，都面临巨大的法律和商业风险，尤其是在欧美日等市场。\n重要观点：\n"去水印下载，理论上都是有风险的。这个属于影响部分账号的完播+留存+观看了。"\n"之前考虑过类似的功能，问了问法律风险，尤其是欧美日，还挺大的…"',
          source: null
        },
        {
          title: '"像素级复刻"网站AI引关注：产品开发门槛再被颠覆',
          content: '核心内容：群内分享了一款能通过AI技术"像素级拷贝"任意网站前端的工具。该工具旨在帮助用户快速生成精美网站，用于申请广告联盟等场景，引发了关于产品开发门槛的讨论。多数成员认为，在AI时代，技术实现（尤其是前端）的门槛急剧降低，真正的壁垒已转向需求挖掘、流量获取和用户运营。\n重要观点：\n"做产品的门槛从来不是编程啊，而是获取流量的获取用户的效率。"\n"搞个原型就能上广告联盟赚钱？"',
          source: null
        }
      ]
    };
    
    // 热门问答
    data.sections['热门问答'] = {
      raw: '',
      parsed: [
        {
          question: '在Git中，功能分支合并到主干后，可以删除吗？',
          description: '',
          answer: '技术上可以删除，但最佳实践是**"如果没有必要，最好不删"**。保留分支有助于未来追溯代码历史、问题排查或基于该分支再次开发新功能。',
          source: null
        },
        {
          question: '本地运行OCR模型，CPU占用100%但长时间不出结果，如何解决？',
          description: '',
          answer: '放弃本地部署，**直接调用成熟的云服务商OCR API**。本地部署不仅配置复杂，还可能因机器性能、环境依赖等问题导致效率低下。API调用成本可控，且稳定高效。',
          source: null
        },
        {
          question: '如何获取Trae SOLO的邀请码？',
          description: '',
          answer: '目前没有公开的获取渠道。在二手平台（如咸鱼）上未搜索到。有群友反馈是通过**腾讯的某个内测渠道**拿到的码，建议关注相关官方渠道的动态。',
          source: null
        }
      ]
    };
    
    // 价格情报站
    data.sections['价格情报站'] = {
      raw: '',
      parsed: [
        {
          type: 'priceTable',
          items: [
            {
              product: 'Claude Code',
              officialPrice: '约$20/月',
              thirdParty: '约 ¥80/月',
              otherChannel: '尼区代充',
              notes: '需通过特定区域（如尼日利亚）礼品卡充值，可能存在账号风险',
              source: null
            },
            {
              product: 'Trae SOLO',
              officialPrice: '$10/月',
              thirdParty: '-',
              otherChannel: '首月优惠 $3',
              notes: '官方渠道，需要邀请码',
              source: null
            }
          ]
        }
      ]
    };
    
    // 重要时间节点
    data.sections['重要时间节点'] = {
      raw: '',
      parsed: [
        {
          event: '北京线下活动：8小时快速完成从Idea到产品落地',
          time: '本周六（2025年7月26日）',
          preparation: '感兴趣者可联系群内组织者报名',
          source: null
        }
      ]
    };
    
    // 今日金句
    data.sections['今日金句'] = {
      raw: '"挖需求和搞流量是最耗时间的，开发反而最简单。"',
      parsed: [
        {
          quote: '挖需求和搞流量是最耗时间的，开发反而最简单。',
          author: null,
          source: null
        }
      ]
    };
  }
  
  // 写回文件
  fs.writeFileSync(jsonPath, JSON.stringify(data, null, 2), 'utf8');
  
  console.log('✅ 7月23日今日热点已修复！');
  console.log('\n修复内容：');
  console.log('1. 今日热点 TOP 3 - 添加了三个完整的热点话题:');
  console.log('   - AI编程助手热议：从"辅助"到"主导"');
  console.log('   - 内容工具引法律风险：Get笔记被腾讯举报');
  console.log('   - "像素级复刻"网站AI引关注');
  console.log('2. 热门问答 - 添加了3个问答');
  console.log('3. 价格情报站 - 添加了价格对比表');
  console.log('4. 重要时间节点 - 添加了北京线下活动信息');
  console.log('5. 今日金句 - 添加了经典语录');
}

// 执行修复
fixJuly23HotTopics();