const fs = require('fs');
const path = require('path');

// 生成2025-07-28的JSON数据
const data = {
  "date": "2025-07-28",
  "dayOfWeek": "周一",
  "title": "AI日报",
  "summary": "智谱发布开源旗舰GLM-4.5直逼Claude-4，Claude Code实用性探讨升温，AI产品出海公司注册策略明确",
  "highlights": [
    "智谱GLM-4.5全面开源，355B参数性能强劲价格极具竞争力",
    "Claude Code实用技巧分享，从API对接到Sub-agent构建",
    "AI产品出海首选美国LLC，支付渠道接入更便捷"
  ],
  "sections": {
    "今日热点 TOP 3": {
      "raw": "1. 智谱发布开源旗舰模型 GLM-4.5，性能直逼 Claude-4\n核心内容：智谱深夜突发新一代旗舰模型GLM-4.5，并全面开源（MIT协议）。该模型在参数效率、性能和定价上均展现出强大竞争力。GLM-4.5以355B总参数（32B激活）在综合评测中登顶开源模型SOTA，并号称在部分场景中可平替Claude-4-Sonnet。为保证透明度，官方甚至公开了所有评测的题目和Agent轨迹，此举在行业内极为罕见，彰显了其技术自信。\n关键数据：\n模型：GLM-4.5 (355B参数) 和 GLM-4.5-Air (106B参数)。\n训练数据：15万亿token通用数据 + 8万亿token领域数据。\n定价：API调用价格低至输入**0.8元/百万tokens**，输出**2元/百万tokens**。\n重要观点：\n\"海外疯狂涨价、国内疯狂开源。这个生态，也是挺有意思的。\"\n\"为了保证透明度，还把测试题目和Agent轨迹全部公开了……这种透明度，在模型厂商里真的少见，非常牛逼且自信。\"\n\n2. Claude Code 实用性深入探讨：从API对接到Sub-agent构建\n核心内容：社区围绕Claude Code的实际应用展开了热烈讨论。核心议题包括如何将其接入第三方服务（如Supabase、智谱API）以及如何通过构建Sub-agent提升开发效率。成员分享了从踩坑到解决问题的全过程，强调了阅读官方文档的重要性，并贡献了高质量的Code Review Agent提示词。\n关键数据：一条export命令解决了困扰一天的API对接问题。\n重要观点：\n\"遇事不决，看官方文档。以后每次遇到类似问题，就先默念3遍。\"\n\"推荐每个同类任务，都建一个sub agent来做。\"\n\n3. AI产品出海第一步：美/英公司注册与支付渠道选择\n核心内容：针对AI产品出海，群内讨论了注册美国公司与英国公司的利弊。结论是，面向全球化、追求快速接入主流支付渠道（Stripe, Mercury）的SaaS或数字产品，首选美国LLC。若重点服务英欧客户或寻求更低成本，可选择英国公司。\n关键数据：英国公司注册成本约**1300元**，显著低于美国。\n重要观点：\n\"大部分线上 SaaS / 课程 / 数字产品 ，开美国 LLC，Stripe、Mercury 秒接，出海收美元最快。有条件就都开。\"",
      "parsed": [
        {
          "title": "智谱发布开源旗舰模型 GLM-4.5，性能直逼 Claude-4",
          "content": "核心内容：智谱深夜突发新一代旗舰模型GLM-4.5，并全面开源（MIT协议）。该模型在参数效率、性能和定价上均展现出强大竞争力。GLM-4.5以355B总参数（32B激活）在综合评测中登顶开源模型SOTA，并号称在部分场景中可平替Claude-4-Sonnet。为保证透明度，官方甚至公开了所有评测的题目和Agent轨迹，此举在行业内极为罕见，彰显了其技术自信。\n关键数据：\n模型：GLM-4.5 (355B参数) 和 GLM-4.5-Air (106B参数)。\n训练数据：15万亿token通用数据 + 8万亿token领域数据。\n定价：API调用价格低至输入**0.8元/百万tokens**，输出**2元/百万tokens**。\n重要观点：\n\"海外疯狂涨价、国内疯狂开源。这个生态，也是挺有意思的。\"\n\"为了保证透明度，还把测试题目和Agent轨迹全部公开了……这种透明度，在模型厂商里真的少见，非常牛逼且自信。\"",
          "source": null
        },
        {
          "title": "Claude Code 实用性深入探讨：从API对接到Sub-agent构建",
          "content": "核心内容：社区围绕Claude Code的实际应用展开了热烈讨论。核心议题包括如何将其接入第三方服务（如Supabase、智谱API）以及如何通过构建Sub-agent提升开发效率。成员分享了从踩坑到解决问题的全过程，强调了阅读官方文档的重要性，并贡献了高质量的Code Review Agent提示词。\n关键数据：一条export命令解决了困扰一天的API对接问题。\n重要观点：\n\"遇事不决，看官方文档。以后每次遇到类似问题，就先默念3遍。\"\n\"推荐每个同类任务，都建一个sub agent来做。\"",
          "source": null
        },
        {
          "title": "AI产品出海第一步：美/英公司注册与支付渠道选择",
          "content": "核心内容：针对AI产品出海，群内讨论了注册美国公司与英国公司的利弊。结论是，面向全球化、追求快速接入主流支付渠道（Stripe, Mercury）的SaaS或数字产品，首选美国LLC。若重点服务英欧客户或寻求更低成本，可选择英国公司。\n关键数据：英国公司注册成本约**1300元**，显著低于美国。\n重要观点：\n\"大部分线上 SaaS / 课程 / 数字产品 ，开美国 LLC，Stripe、Mercury 秒接，出海收美元最快。有条件就都开。\"",
          "source": null
        }
      ]
    },
    "工具动态": {
      "raw": "新工具/新功能\n工具名称：智谱 GLM-4.5\n亮点：国产开源新标杆，性能强劲，价格极具竞争力。官方宣称在编程、推理和Agent能力上表现卓越，可作为Claude Code的高性价比替代方案。\n使用方法：\n免费体验：访问 z.ai。\nAPI调用：注册 BigModel.cn 获取API Key。\n兼容Claude Code：通过设置环境变量（详见【实用技巧】部分）。\n用户反馈：\n\"看这图比claude-4还牛。\"\n\"GLM-4.5 + CC（Claude Code）可能会成为主流。\"\n\n实用技巧与问题解决\n问题1：在Cursor中使用Claude Code，通过Clash Verge全局代理出现API错误。\n解决过程：群友建议更换代理工具，并推荐了Clash Meta。\n最终方案：更换为 Clash Meta 客户端解决了连接问题。\n\n问题2：Kiro IDE（或类似终端工具）出现花屏、乱码。\n解决过程：排除了显卡、驱动和系统问题，确定是IDE内部渲染bug。\n最终方案：**拖动一下终端窗口的大小**，即可恢复正常显示。\n\n问题3：Claude Code无法调用Supabase MCP修改数据库，反复提示重启。\n解决过程：用户最初尝试让AI解决，但无效。最终在群友指导下查阅官方文档。\n最终方案：**严格遵循官方文档**进行配置。若使用智谱GLM作为Claude Code后端，需设置以下环境变量，用一条命令解决：\nexport ANTHROPIC_BASE_URL=https://open.bigmodel.cn/api/anthropic\nexport ANTHROPIC_AUTH_TOKEN={YOUR_API_KEY}\n知识点：配置第三方服务API时，官方文档的优先级远高于AI的回答。",
      "parsed": [
        {
          "type": "section",
          "title": "新工具/新功能",
          "items": [
            {
              "type": "tool",
              "name": "智谱 GLM-4.5",
              "description": "国产开源新标杆，性能强劲，价格极具竞争力。官方宣称在编程、推理和Agent能力上表现卓越，可作为Claude Code的高性价比替代方案。",
              "usage": "免费体验：访问 z.ai。API调用：注册 BigModel.cn 获取API Key。兼容Claude Code：通过设置环境变量（详见【实用技巧】部分）。",
              "feedback": [
                "看这图比claude-4还牛。",
                "GLM-4.5 + CC（Claude Code）可能会成为主流。"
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
              "problem": "在Cursor中使用Claude Code，通过Clash Verge全局代理出现API错误",
              "process": "群友建议更换代理工具，并推荐了Clash Meta。",
              "solution": "更换为 Clash Meta 客户端解决了连接问题。"
            },
            {
              "type": "problem-solution",
              "problem": "Kiro IDE（或类似终端工具）出现花屏、乱码",
              "process": "排除了显卡、驱动和系统问题，确定是IDE内部渲染bug。",
              "solution": "**拖动一下终端窗口的大小**，即可恢复正常显示。"
            },
            {
              "type": "problem-solution",
              "problem": "Claude Code无法调用Supabase MCP修改数据库，反复提示重启",
              "process": "用户最初尝试让AI解决，但无效。最终在群友指导下查阅官方文档。",
              "solution": "**严格遵循官方文档**进行配置。若使用智谱GLM作为Claude Code后端，需设置环境变量：export ANTHROPIC_BASE_URL=https://open.bigmodel.cn/api/anthropic export ANTHROPIC_AUTH_TOKEN={YOUR_API_KEY}",
              "insight": "配置第三方服务API时，官方文档的优先级远高于AI的回答。"
            }
          ]
        }
      ]
    },
    "实战经验": {
      "raw": "技术实践\n案例名称：构建用于代码检视（Code Review）的Claude Code Sub-agent\n实现方法：创建一个新的Sub-agent，并使用以下高质量Prompt：\n你是代码检视专家，当前git修改了很多文件，由于是AI生成的，因此需要详细的测试和代码检视之后才能commit。你需要首先看所有git修改，从大体上告诉我每个文件或者哪几个文件修改的主要目的是什么？然后，给我排序，哪些可以直接commit，哪些文件修改较大，风险较大的，需要详细检视，测试。例如，代码的format，typo，修复warning等是基本可以确定没有问题可以直接commit的。对于UI修改则需要启动dev服务器进行测试不同尺寸的屏幕的适配。对于代码逻辑修改则需要进行详尽的DT测试。你需要从简单到难，给我一份commit清单，告诉我哪些可以先commit，哪些需要补充测试，哪些需要人工检视代码确保没有问题等。\n可复用经验：针对代码生成、代码简化、任务分析等高频重复性任务，创建专用的Sub-agent可以极大地提升工作流效率。\n\n商业案例\n项目/产品：取件码App（来自【生财精选】分享）\n关键数据：上线首月收入超1000美元，70天通过小红书0成本获客1万+。\n成功要素：切入痛点：解决了取快递时信息繁杂、手动输入不便的高频刚需问题。体验优化：现有解决方案体验差，为新产品留出了市场空间。精准获客：利用小红书平台进行0成本内容营销，高效触达目标用户。\n可借鉴点：寻找高频、刚需但现有解决方案体验不佳的细分领域，通过低成本渠道快速验证和获取早期用户。",
      "parsed": [
        {
          "type": "section",
          "title": "技术实践",
          "cases": [
            {
              "title": "构建用于代码检视（Code Review）的Claude Code Sub-agent",
              "method": "创建一个新的Sub-agent，并使用以下高质量Prompt：你是代码检视专家，当前git修改了很多文件，由于是AI生成的，因此需要详细的测试和代码检视之后才能commit。你需要首先看所有git修改，从大体上告诉我每个文件或者哪几个文件修改的主要目的是什么？然后，给我排序，哪些可以直接commit，哪些文件修改较大，风险较大的，需要详细检视，测试。例如，代码的format，typo，修复warning等是基本可以确定没有问题可以直接commit的。对于UI修改则需要启动dev服务器进行测试不同尺寸的屏幕的适配。对于代码逻辑修改则需要进行详尽的DT测试。你需要从简单到难，给我一份commit清单，告诉我哪些可以先commit，哪些需要补充测试，哪些需要人工检视代码确保没有问题等。",
              "insight": "针对代码生成、代码简化、任务分析等高频重复性任务，创建专用的Sub-agent可以极大地提升工作流效率。",
              "data": "",
              "factors": "",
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
              "title": "取件码App（来自【生财精选】分享）",
              "method": "",
              "insight": "寻找高频、刚需但现有解决方案体验不佳的细分领域，通过低成本渠道快速验证和获取早期用户。",
              "data": "上线首月收入超1000美元，70天通过小红书0成本获客1万+。",
              "factors": "切入痛点：解决了取快递时信息繁杂、手动输入不便的高频刚需问题。体验优化：现有解决方案体验差，为新产品留出了市场空间。精准获客：利用小红书平台进行0成本内容营销，高效触达目标用户。",
              "resource": "",
              "source": null
            }
          ]
        }
      ]
    },
    "行业情报": {
      "raw": "新品发布\n产品名称：智谱 GLM-4.5 系列模型\n功能特点：全面开源，高性能，低成本，高透明度（公开评测轨迹）。在代码、推理、Agent能力上进行了重点优化，支持一键兼容Claude Code框架。\n目标用户：AI应用开发者、研究人员、需要高性价比大模型API的用户。\n定价策略：国内价格极具颠覆性，输入0.8元/百万tokens，输出2元/百万tokens。",
      "parsed": [
        {
          "type": "section",
          "title": "新品发布",
          "items": [
            {
              "name": "智谱 GLM-4.5 系列模型",
              "features": "全面开源，高性能，低成本，高透明度（公开评测轨迹）。在代码、推理、Agent能力上进行了重点优化，支持一键兼容Claude Code框架。",
              "target": "AI应用开发者、研究人员、需要高性价比大模型API的用户。",
              "pricing": "国内价格极具颠覆性，输入0.8元/百万tokens，输出2元/百万tokens。"
            }
          ]
        }
      ]
    },
    "实用资源": {
      "raw": "工具推荐\n工具名称：Clash Meta\n用途：代理工具\n价格：免费\n获取方式：群内分享了Mac版ClashX.Meta.zip\n\n工具名称：GLM-4.5\n用途：大语言模型\n价格：免费试用/API付费\n获取方式：z.ai, BigModel.cn\n\n教程与文档\n资源名称：GLM-4.5 开源仓库及模型\n适合人群：开发者、技术爱好者\n获取链接：\nGitHub: https://github.com/zai-org/GLM-4.5\nHuggingFace: https://huggingface.co/collections/zai-org/glm-45-687c621d34bda8c9e4bf503b\n评测轨迹数据集: https://huggingface.co/datasets/zai-org/CC-Bench-trajectories\n\n资源名称：三天搞定美国公司注册教程\n适合人群：计划出海的独立开发者和创业者\n获取链接：群友分享的微信公众号文章（具体链接略）",
      "parsed": [
        {
          "type": "section",
          "title": "工具推荐",
          "tools": [
            {
              "name": "Clash Meta",
              "purpose": "代理工具",
              "price": "免费",
              "access": "群内分享了Mac版ClashX.Meta.zip"
            },
            {
              "name": "GLM-4.5",
              "purpose": "大语言模型",
              "price": "免费试用/API付费",
              "access": "z.ai, BigModel.cn"
            }
          ]
        },
        {
          "type": "section",
          "title": "教程与文档",
          "resources": [
            {
              "name": "GLM-4.5 开源仓库及模型",
              "audience": "开发者、技术爱好者",
              "link": "GitHub: https://github.com/zai-org/GLM-4.5 HuggingFace: https://huggingface.co/collections/zai-org/glm-45-687c621d34bda8c9e4bf503b 评测轨迹数据集: https://huggingface.co/datasets/zai-org/CC-Bench-trajectories"
            },
            {
              "name": "三天搞定美国公司注册教程",
              "audience": "计划出海的独立开发者和创业者",
              "link": "群友分享的微信公众号文章（具体链接略）"
            }
          ]
        }
      ]
    },
    "价格情报站": {
      "raw": "工具/服务价格对比\n产品/服务：GLM-4.5\n官方价格：输入: ¥0.8/M 输出: ¥2/M\nOpenRouter价格：输入: $0.6/M 输出: $2.2/M\n注意事项：官方人民币价格比第三方美元价格更具优势，存在汇率和渠道差异。\n\n产品/服务：GLM-4.5-Air\n官方价格：-\nOpenRouter价格：输入: $0.2/M 输出: $1.1/M\n注意事项：官方暂未公布独立Air版人民币价格。",
      "parsed": [
        {
          "service": "GLM-4.5",
          "officialPrice": "输入: ¥0.8/M 输出: ¥2/M",
          "alternativePrice": "输入: $0.6/M 输出: $2.2/M",
          "notes": "官方人民币价格比第三方美元价格更具优势，存在汇率和渠道差异。",
          "source": null
        },
        {
          "service": "GLM-4.5-Air",
          "officialPrice": "-",
          "alternativePrice": "输入: $0.2/M 输出: $1.1/M",
          "notes": "官方暂未公布独立Air版人民币价格。",
          "source": null
        }
      ]
    },
    "热门问答": {
      "raw": "Q1: 准备出海做SaaS，应该注册美国公司还是英国公司？\n问题描述：为海外业务注册公司，在纠结美国和英国。想了解二者区别及哪个更推荐。\n最佳答案：首选美国LLC：如果你的产品是线上SaaS、课程或数字产品，目标是全球用户，特别是需要快速收款美元。美国LLC可以方便地接入Stripe和Mercury等主流金融服务。考虑英国公司：如果你的主要客户在英国或欧盟，或者你对初始成本非常敏感，英国公司是更便宜的选择（注册费约1300元）。终极建议：**\"有条件就都开\"**。\n补充说明：税务方面，美国有免税州政策，但具体到公司业务免税需要详细咨询专业人士。\n\nQ2: 如何购买用于App测试的美区Google Play账号？\n问题描述：需要美区Google Play账号用于App测试，但在闲鱼等平台无法搜到。\n最佳答案：直接购买成品美区账号很困难，因为涉及支付信息绑定。推荐**自行注册谷歌账号，然后通过绑定有效的美国支付方式（如美区信用卡）并将地址信息更改为美国，从而将账号转为美区**。可以使用虚拟信用卡（如4242开头的测试卡）进行尝试，但这不一定能成功完成真实支付。",
      "parsed": [
        {
          "question": "准备出海做SaaS，应该注册美国公司还是英国公司？",
          "description": "为海外业务注册公司，在纠结美国和英国。想了解二者区别及哪个更推荐。",
          "answer": "首选美国LLC：如果你的产品是线上SaaS、课程或数字产品，目标是全球用户，特别是需要快速收款美元。美国LLC可以方便地接入Stripe和Mercury等主流金融服务。考虑英国公司：如果你的主要客户在英国或欧盟，或者你对初始成本非常敏感，英国公司是更便宜的选择（注册费约1300元）。终极建议：**\"有条件就都开\"**。",
          "note": "税务方面，美国有免税州政策，但具体到公司业务免税需要详细咨询专业人士。",
          "source": null
        },
        {
          "question": "如何购买用于App测试的美区Google Play账号？",
          "description": "需要美区Google Play账号用于App测试，但在闲鱼等平台无法搜到。",
          "answer": "直接购买成品美区账号很困难，因为涉及支付信息绑定。推荐**自行注册谷歌账号，然后通过绑定有效的美国支付方式（如美区信用卡）并将地址信息更改为美国，从而将账号转为美区**。可以使用虚拟信用卡（如4242开头的测试卡）进行尝试，但这不一定能成功完成真实支付。",
          "source": null
        }
      ]
    },
    "风险提醒": {
      "raw": "风险类型：第三方/学生账号封禁风险\n影响范围：通过闲鱼等非官方渠道购买Cursor等工具学生会员的用户。\n应对建议：群内有用户反馈，有效期内的学生会员账号突然无法使用，提示地区限制。这表明官方正在加强对非合规账号的清理。建议尽量使用官方渠道订阅服务，避免因账号问题影响开发工作。\n\n风险类型：支付/收款渠道KYC审核失败\n影响范围：使用Creem等新兴支付渠道的开发者。\n应对建议：有圈友反馈，Stripe审核通过后，在申请Creem时，即使是无风险的AI问答游戏应用，也遭遇了KYC自动验证失败且人工审核无下文的情况。官方回复模糊，等于申请失败。建议准备多个备选收款方案，不要把所有希望寄托在单一渠道上。",
      "parsed": [
        {
          "type": "第三方/学生账号封禁风险",
          "scope": "通过闲鱼等非官方渠道购买Cursor等工具学生会员的用户。",
          "advice": "群内有用户反馈，有效期内的学生会员账号突然无法使用，提示地区限制。这表明官方正在加强对非合规账号的清理。建议尽量使用官方渠道订阅服务，避免因账号问题影响开发工作。",
          "source": null
        },
        {
          "type": "支付/收款渠道KYC审核失败",
          "scope": "使用Creem等新兴支付渠道的开发者。",
          "advice": "有圈友反馈，Stripe审核通过后，在申请Creem时，即使是无风险的AI问答游戏应用，也遭遇了KYC自动验证失败且人工审核无下文的情况。官方回复模糊，等于申请失败。建议准备多个备选收款方案，不要把所有希望寄托在单一渠道上。",
          "source": null
        }
      ]
    }
  },
  "source": "原始文档",
  "originalFile": "2025-07-28.md"
};

// 写入文件
const outputPath = path.join(__dirname, '../data/2025-07-28.json');
fs.writeFileSync(outputPath, JSON.stringify(data, null, 2), 'utf-8');

console.log('成功重新生成 2025-07-28.json');
console.log('文件保存在:', outputPath);