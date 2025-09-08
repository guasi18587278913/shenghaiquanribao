const fs = require('fs');
const path = require('path');

// 生成2025-05-23的JSON数据
const data = {
  "date": "2025-05-23",
  "dayOfWeek": "周四",
  "title": "AI日报",
  "summary": "AI编程交流群开营首日，学员破冰活跃，工具配置与账号注册成核心议题",
  "highlights": [
    "AI编程交流群正式开营，两大群组学员积极参与破冰自我介绍",
    "Dia浏览器成为讨论焦点，大量学员求邀请码及安装指导",
    "Claude 4.0在Cursor中可用，消耗积分较少成为优势"
  ],
  "sections": {
    "今日热点 TOP 3": {
      "raw": `1. AI编程交流群正式开营，学员破冰活跃
核心内容：今日为AI编程交流群的开营预热与破冰日，两大群组气氛活跃。社群管理员及助教团队正式亮相，并组织了破冰自我介绍活动，大量学员积极参与，分享了各自的背景、学习目标以及能提供的资源与需求。
关键数据：两大群组活跃，超过10位助教团队成员亮相，数十位学员参与破冰活动。
重要观点：刘小排老师强调了学习的本质是自学，课程是拐杖，鼓励学员利用Dia等工具提升学习效率。

2. Dia浏览器成为焦点工具，Mac用户需求强烈
核心内容：Dia浏览器成为本日焦点工具，Dave分享其用于网站分析的高效体验。大量学员求邀请码或咨询安装，多位学员积极分享邀请码或指出用海外EDU邮箱可直接注册。
关键数据：超过20位学员求邀请码，对Mac M系列芯片和较新macOS有要求。
重要观点："对Mac M系列芯片有要求，Windows用户面临兼容性问题。"

3. Claude 4.0在Cursor中应用受关注
核心内容：Claude 4.0已在Cursor中可用，春天里、王马扎、顺利讨论了Claude 4.0 Sonnet在Cursor中消耗积分较少（0.75x）的优势。Super黄已开始使用Claude 4进行全自动化产品流程测试。
关键数据：Claude 4.0 Sonnet消耗积分仅为0.75x。
重要观点："有学员询问学生优惠及年费问题，部分学员表示已通过闲鱼等渠道获取优惠账号。"`,
      "parsed": [
        {
          "title": "AI编程交流群正式开营，学员破冰活跃",
          "content": "核心内容：今日为AI编程交流群的开营预热与破冰日，两大群组气氛活跃。社群管理员及助教团队正式亮相，并组织了破冰自我介绍活动，大量学员积极参与，分享了各自的背景、学习目标以及能提供的资源与需求。\n关键数据：两大群组活跃，超过10位助教团队成员亮相，数十位学员参与破冰活动。\n重要观点：刘小排老师强调了学习的本质是自学，课程是拐杖，鼓励学员利用Dia等工具提升学习效率。",
          "source": null
        },
        {
          "title": "Dia浏览器成为焦点工具，Mac用户需求强烈",
          "content": "核心内容：Dia浏览器成为本日焦点工具，Dave分享其用于网站分析的高效体验。大量学员求邀请码或咨询安装，多位学员积极分享邀请码或指出用海外EDU邮箱可直接注册。\n关键数据：超过20位学员求邀请码，对Mac M系列芯片和较新macOS有要求。\n重要观点：\"对Mac M系列芯片有要求，Windows用户面临兼容性问题。\"",
          "source": null
        },
        {
          "title": "Claude 4.0在Cursor中应用受关注",
          "content": "核心内容：Claude 4.0已在Cursor中可用，春天里、王马扎、顺利讨论了Claude 4.0 Sonnet在Cursor中消耗积分较少（0.75x）的优势。Super黄已开始使用Claude 4进行全自动化产品流程测试。\n关键数据：Claude 4.0 Sonnet消耗积分仅为0.75x。\n重要观点：\"有学员询问学生优惠及年费问题，部分学员表示已通过闲鱼等渠道获取优惠账号。\"",
          "source": null
        }
      ]
    },
    "工具动态": {
      "raw": `新工具/新功能
工具名称：Dia浏览器
亮点：网站分析的高效AI浏览器，成为开营首日焦点工具。Dave分享其高效体验，刘小排老师建议在星球分享。
使用方法：
需要Mac M系列芯片和较新macOS系统。
海外EDU邮箱可直接注册。
通过邀请码方式加入（大量学员分享邀请码）。
用户反馈：
"用于网站分析非常高效。" - Dave
超过20位学员求邀请码，显示出极高的关注度。

工具名称：Fellou浏览器
亮点：新兴AI浏览器工具，作为Dia的替代选择被提及。
使用方法：通过邀请码方式注册使用。
用户反馈：Eliot、木白等学员积极分享邀请码。

工具名称：Yeka.ai
亮点：提供海外手机号及虚拟信用卡服务，可用于注册Claude、OpenAI等海外服务。
使用方法：通过邀请链接注册使用。
用户反馈：舒未读、超人Lee分享使用体验，解决了海外服务注册难题。

实用技巧与问题解决
问题1：Claude 4.0在Cursor中的使用优势
解决过程：学员讨论发现Claude 4.0 Sonnet在Cursor中消耗积分较少。
最终方案：使用Claude 4.0 Sonnet版本，消耗积分仅为0.75x，性价比高。
知识点：Super黄已将其用于全自动化产品流程测试。

问题2：Google账号注册手机验证问题
解决过程：姚盛旺遇到国内手机号无法注册的问题。
最终方案：柯南建议使用Gmail App注册可跳过手机验证步骤。
知识点：避免了国内手机号无法注册的困扰。

问题3：X (Twitter)账号注册困难
解决过程：舒未读尝试多重方法注册失败。
最终方案：采纳冰钊建议用Apple ID方式成功注册X账号。
知识点：Apple ID注册方式可绕过X平台的严格注册限制。`,
      "parsed": [
        {
          "type": "section",
          "title": "新工具/新功能",
          "items": [
            {
              "type": "tool",
              "name": "Dia浏览器",
              "description": "网站分析的高效AI浏览器，成为开营首日焦点工具。Dave分享其高效体验，刘小排老师建议在星球分享。",
              "usage": "需要Mac M系列芯片和较新macOS系统。海外EDU邮箱可直接注册。通过邀请码方式加入（大量学员分享邀请码）。",
              "feedback": [
                "用于网站分析非常高效。 - Dave",
                "超过20位学员求邀请码，显示出极高的关注度。"
              ]
            },
            {
              "type": "tool",
              "name": "Fellou浏览器",
              "description": "新兴AI浏览器工具，作为Dia的替代选择被提及。",
              "usage": "通过邀请码方式注册使用。",
              "feedback": [
                "Eliot、木白等学员积极分享邀请码。"
              ]
            },
            {
              "type": "tool",
              "name": "Yeka.ai",
              "description": "提供海外手机号及虚拟信用卡服务，可用于注册Claude、OpenAI等海外服务。",
              "usage": "通过邀请链接注册使用。",
              "feedback": [
                "舒未读、超人Lee分享使用体验，解决了海外服务注册难题。"
              ]
            }
          ]
        },
        {
          "type": "section",
          "title": "实用技巧与问题解决",
          "items": [
            {
              "type": "problem-solution",
              "problem": "Claude 4.0在Cursor中的使用优势",
              "process": "学员讨论发现Claude 4.0 Sonnet在Cursor中消耗积分较少。",
              "solution": "使用Claude 4.0 Sonnet版本，消耗积分仅为0.75x，性价比高。",
              "insight": "Super黄已将其用于全自动化产品流程测试。"
            },
            {
              "type": "problem-solution",
              "problem": "Google账号注册手机验证问题",
              "process": "姚盛旺遇到国内手机号无法注册的问题。",
              "solution": "柯南建议使用Gmail App注册可跳过手机验证步骤。",
              "insight": "避免了国内手机号无法注册的困扰。"
            },
            {
              "type": "problem-solution",
              "problem": "X (Twitter)账号注册困难",
              "process": "舒未读尝试多重方法注册失败。",
              "solution": "采纳冰钊建议用Apple ID方式成功注册X账号。",
              "insight": "Apple ID注册方式可绕过X平台的严格注册限制。"
            }
          ]
        }
      ]
    },
    "实战经验": {
      "raw": `技术实践
案例名称：获取EDU邮箱用于各类教育优惠
实现方法：通过ASU、CSUSM、SFSU等大学的自助申请链接获取免费EDU邮箱，或通过edumail.vip等平台购买。
关键数据：🥷🏿 发呆.分享了多个可自助申请EDU邮箱的大学链接。
成功要素：获得EDU邮箱后可直接注册Dia浏览器等工具，享受教育优惠。
可复用经验：EDU邮箱是获取各类教育优惠的关键，包括软件折扣、云服务优惠等。

商业案例
项目/产品：YouTube分析网站
关键数据：A梦 (知牧)制作了YouTube分析网站（概念和初步成果）。
成功要素：与刘小排老师就其旧项目summarize.ing进行了交流，获得指导。
可借鉴点：开营首日即有学员展示项目成果，体现了社群的实践导向。`,
      "parsed": [
        {
          "type": "section",
          "title": "技术实践",
          "cases": [
            {
              "title": "获取EDU邮箱用于各类教育优惠",
              "method": "通过ASU、CSUSM、SFSU等大学的自助申请链接获取免费EDU邮箱，或通过edumail.vip等平台购买。",
              "insight": "EDU邮箱是获取各类教育优惠的关键，包括软件折扣、云服务优惠等。",
              "data": "🥷🏿 发呆.分享了多个可自助申请EDU邮箱的大学链接。",
              "factors": "获得EDU邮箱后可直接注册Dia浏览器等工具，享受教育优惠。",
              "resource": "",
              "source": null
            }
          ]
        },
        {
          "type": "section",
          "title": "商业案例",
          "cases": [
            {
              "title": "YouTube分析网站",
              "method": "",
              "insight": "开营首日即有学员展示项目成果，体现了社群的实践导向。",
              "data": "A梦 (知牧)制作了YouTube分析网站（概念和初步成果）。",
              "factors": "与刘小排老师就其旧项目summarize.ing进行了交流，获得指导。",
              "resource": "",
              "source": null
            }
          ]
        }
      ]
    },
    "行业情报": {
      "raw": `公司动态
产品名称：Cursor学生优惠计划
功能特点：Cursor提供学生优惠及年费优惠，部分学员通过闲鱼等渠道获取优惠账号。
目标用户：学生群体及寻求优惠的开发者。
定价策略：Perplexity三个月兑换码被提及，但部分已失效。

新品发布
产品名称：Claude 4.0
功能特点：Claude 4.0正式发布，已在Cursor中可用，Sonnet版本消耗积分较少（0.75x）。
目标用户：AI编程开发者，特别是Cursor用户。
定价策略：通过Cursor调用时积分消耗更优惠。`,
      "parsed": [
        {
          "type": "section",
          "title": "公司动态",
          "items": [
            {
              "company": "Cursor学生优惠计划",
              "news": "Cursor提供学生优惠及年费优惠，部分学员通过闲鱼等渠道获取优惠账号。目标用户：学生群体及寻求优惠的开发者。定价策略：Perplexity三个月兑换码被提及，但部分已失效。",
              "action": "general"
            }
          ]
        },
        {
          "type": "section",
          "title": "新品发布",
          "items": [
            {
              "name": "Claude 4.0",
              "features": "Claude 4.0正式发布，已在Cursor中可用，Sonnet版本消耗积分较少（0.75x）。",
              "target": "AI编程开发者，特别是Cursor用户。",
              "pricing": "通过Cursor调用时积分消耗更优惠。"
            }
          ]
        }
      ]
    },
    "实用资源": {
      "raw": `工具推荐
工具名称：Monica.im
用途：官方AI工具的替代
价格：支持支付宝付款
获取方式：Moore助教推荐，直接访问网站注册

工具名称：2233.ai
用途：Claude的镜像服务
价格：支持支付宝，无需海外卡
获取方式：Moore助教推荐，无需梯子直接访问

工具名称：Ismaque.org
用途：API测试的低成本选择
价格：约5-6折
获取方式：Moore助教推荐

教程与文档
资源名称：Claude团队编程理念网站
适合人群：AI编程学习者
获取链接：The Way of Code (https://wayofcode.com/) - 大铭🌱分享

资源名称：GitHub使用指南
适合人群：需要使用GitHub的开发者
获取链接：捏丹在知识星球整理的指南`,
      "parsed": [
        {
          "type": "section",
          "title": "工具推荐",
          "tools": [
            {
              "name": "Monica.im",
              "purpose": "官方AI工具的替代",
              "price": "支持支付宝付款",
              "access": "Moore助教推荐，直接访问网站注册"
            },
            {
              "name": "2233.ai",
              "purpose": "Claude的镜像服务",
              "price": "支持支付宝，无需海外卡",
              "access": "Moore助教推荐，无需梯子直接访问"
            },
            {
              "name": "Ismaque.org",
              "purpose": "API测试的低成本选择",
              "price": "约5-6折",
              "access": "Moore助教推荐"
            }
          ]
        },
        {
          "type": "section",
          "title": "教程与文档",
          "resources": [
            {
              "name": "Claude团队编程理念网站",
              "audience": "AI编程学习者",
              "link": "The Way of Code (https://wayofcode.com/) - 大铭🌱分享"
            },
            {
              "name": "GitHub使用指南",
              "audience": "需要使用GitHub的开发者",
              "link": "捏丹在知识星球整理的指南"
            }
          ]
        }
      ]
    },
    "价格情报站": {
      "raw": `工具/服务价格对比
产品/服务：Cursor订阅
官方价格：年费计划（具体价格未明确）
优惠渠道：学生优惠、闲鱼优惠账号
注意事项：Perplexity三个月兑换码部分已失效

产品/服务：Bolt.new
官方价格：免费额度有限
优惠渠道：闲鱼有年费兑换码
注意事项：免费Token消耗快，需考虑付费

产品/服务：EDU邮箱
官方价格：免费（通过大学申请）
付费渠道：edumail.vip等平台购买
注意事项：ASU申请链接可能已失效`,
      "parsed": [
        {
          "service": "Cursor订阅",
          "officialPrice": "年费计划（具体价格未明确）",
          "alternativePrice": "学生优惠、闲鱼优惠账号",
          "notes": "Perplexity三个月兑换码部分已失效",
          "source": null
        },
        {
          "service": "Bolt.new",
          "officialPrice": "免费额度有限",
          "alternativePrice": "闲鱼有年费兑换码",
          "notes": "免费Token消耗快，需考虑付费",
          "source": null
        },
        {
          "service": "EDU邮箱",
          "officialPrice": "免费（通过大学申请）",
          "alternativePrice": "edumail.vip等平台购买",
          "notes": "ASU申请链接可能已失效",
          "source": null
        }
      ]
    },
    "热门问答": {
      "raw": `Q1: Dia浏览器是否支持Windows用户？
问题描述：多位Windows用户询问Dia浏览器的兼容性问题。
最佳答案：Dia浏览器目前主要支持Mac M系列芯片和较新的macOS系统，Windows用户面临兼容性问题。建议Windows用户考虑使用其他AI浏览器工具如Fellou浏览器。

Q2: 如何获取Cursor的学生优惠？
问题描述：学员询问Cursor的学生优惠及年费问题。
最佳答案：可以通过官方学生认证获取优惠，部分学员也通过闲鱼等渠道获取优惠账号。需要注意的是，Perplexity三个月兑换码部分已失效。

Q3: 如何解决海外服务账号注册难题？
问题描述：Google、X、Claude等海外服务账号注册困难。
最佳答案：
Google账号：使用Gmail App注册可跳过手机验证。
X账号：使用Apple ID方式注册。
Claude账号：使用Yeka.ai获取海外手机号，或直接使用镜像服务如2233.ai。
补充说明：科学上网环境的纯净度对注册成功率有重要影响。`,
      "parsed": [
        {
          "question": "Dia浏览器是否支持Windows用户？",
          "description": "多位Windows用户询问Dia浏览器的兼容性问题。",
          "answer": "Dia浏览器目前主要支持Mac M系列芯片和较新的macOS系统，Windows用户面临兼容性问题。建议Windows用户考虑使用其他AI浏览器工具如Fellou浏览器。",
          "source": null
        },
        {
          "question": "如何获取Cursor的学生优惠？",
          "description": "学员询问Cursor的学生优惠及年费问题。",
          "answer": "可以通过官方学生认证获取优惠，部分学员也通过闲鱼等渠道获取优惠账号。需要注意的是，Perplexity三个月兑换码部分已失效。",
          "source": null
        },
        {
          "question": "如何解决海外服务账号注册难题？",
          "description": "Google、X、Claude等海外服务账号注册困难。",
          "answer": "Google账号：使用Gmail App注册可跳过手机验证。X账号：使用Apple ID方式注册。Claude账号：使用Yeka.ai获取海外手机号，或直接使用镜像服务如2233.ai。",
          "note": "科学上网环境的纯净度对注册成功率有重要影响。",
          "source": null
        }
      ]
    },
    "风险提醒": {
      "raw": `风险类型：账号注册风控风险
影响范围：尝试注册Google、X、Claude等海外服务的学员。
应对建议：官方Claude注册难度大、易封号已成共识。建议使用镜像服务或在Cursor内调用，避免直接注册。注意保持科学上网节点的纯净度。

风险类型：优惠码失效风险
影响范围：寻求Cursor、Bolt等工具优惠的学员。
应对建议：Perplexity三个月兑换码等优惠信息时效性差，建议在使用前先验证有效性。考虑官方渠道或可靠的第三方平台。

风险类型：工具兼容性风险
影响范围：Windows用户尝试使用Mac专属工具。
应对建议：Dia浏览器等工具对Mac M系列芯片有要求，Windows用户需提前了解工具的系统要求，寻找合适的替代方案。`,
      "parsed": [
        {
          "type": "账号注册风控风险",
          "scope": "尝试注册Google、X、Claude等海外服务的学员。",
          "advice": "官方Claude注册难度大、易封号已成共识。建议使用镜像服务或在Cursor内调用，避免直接注册。注意保持科学上网节点的纯净度。",
          "source": null
        },
        {
          "type": "优惠码失效风险",
          "scope": "寻求Cursor、Bolt等工具优惠的学员。",
          "advice": "Perplexity三个月兑换码等优惠信息时效性差，建议在使用前先验证有效性。考虑官方渠道或可靠的第三方平台。",
          "source": null
        },
        {
          "type": "工具兼容性风险",
          "scope": "Windows用户尝试使用Mac专属工具。",
          "advice": "Dia浏览器等工具对Mac M系列芯片有要求，Windows用户需提前了解工具的系统要求，寻找合适的替代方案。",
          "source": null
        }
      ]
    }
  },
  "source": "原始文档",
  "originalFile": "2025-05-23.md"
};

// 备份当前文件
const jsonPath = path.join(__dirname, '../data/2025-05-23.json');
if (fs.existsSync(jsonPath)) {
  fs.writeFileSync(jsonPath + '.backup-before-regenerate', fs.readFileSync(jsonPath));
}

// 写入文件
fs.writeFileSync(jsonPath, JSON.stringify(data, null, 2), 'utf-8');

console.log('成功重新生成 2025-05-23.json');
console.log('文件保存在:', jsonPath);

// 验证各板块内容
console.log('\n各板块内容统计:');
console.log('- 今日热点 TOP 3:', data.sections['今日热点 TOP 3'].parsed.length, '条');
console.log('- 工具动态:', 
  data.sections['工具动态'].parsed[0].items.length, '个新工具,',
  data.sections['工具动态'].parsed[1].items.length, '个技巧');
console.log('- 实战经验:', 
  data.sections['实战经验'].parsed[0].cases.length + 
  data.sections['实战经验'].parsed[1].cases.length, '个案例');
console.log('- 行业情报:', 
  data.sections['行业情报'].parsed[0].items.length + 
  data.sections['行业情报'].parsed[1].items.length, '条');
console.log('- 实用资源:', 
  data.sections['实用资源'].parsed[0].tools.length, '个工具,',
  data.sections['实用资源'].parsed[1].resources.length, '个文档');
console.log('- 价格情报站:', data.sections['价格情报站'].parsed.length, '条');
console.log('- 热门问答:', data.sections['热门问答'].parsed.length, '个问题');
console.log('- 风险提醒:', data.sections['风险提醒'].parsed.length, '条');