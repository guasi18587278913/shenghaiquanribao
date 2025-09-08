#!/usr/bin/env python3
# -*- coding: utf-8 -*-

import json
import re
import os

def read_markdown_file(file_path):
    """读取markdown文件内容"""
    with open(file_path, 'r', encoding='utf-8') as f:
        return f.read()

def extract_hot_topics(content):
    """从markdown内容中提取今日热点TOP 3"""
    hot_topics_match = re.search(r'今日热点 TOP 3\s*\n+(.*?)(?=\n🛠️|$)', content, re.DOTALL)
    if not hot_topics_match:
        return "", []
    
    raw_content = hot_topics_match.group(1).strip()
    parsed = []
    
    # 分割成3个热点
    topics = re.split(r'\n\s*\n', raw_content)
    topic_texts = []
    current_topic = []
    
    for line in topics:
        if line.strip():
            if re.match(r'^[A-Za-z\u4e00-\u9fa5].*[：:]', line) and len(current_topic) > 0:
                # 新热点开始
                topic_texts.append('\n'.join(current_topic))
                current_topic = [line]
            else:
                current_topic.append(line)
    
    if current_topic:
        topic_texts.append('\n'.join(current_topic))
    
    # 解析每个热点
    for i, topic_text in enumerate(topic_texts[:3]):  # 只取前3个
        lines = topic_text.split('\n')
        title = lines[0] if lines else f"热点 {i+1}"
        
        # 提取标题（第一行主要内容）
        title_match = re.match(r'^(.+?)(?:\n|$)', title)
        if title_match:
            title = title_match.group(1).strip()
        
        parsed.append({
            "type": "topic",
            "title": title,
            "content": topic_text.strip(),
            "source": None
        })
    
    return raw_content, parsed

def parse_tool_dynamics(content):
    """解析工具动态部分"""
    tool_match = re.search(r'🛠️ 工具动态\s*\n+(.*?)(?=\n💡|$)', content, re.DOTALL)
    if not tool_match:
        return "", []
    
    raw_content = tool_match.group(1).strip()
    parsed = []
    
    # 解析新工具/新功能部分
    if '新工具/新功能' in raw_content:
        parsed.append({
            "type": "topic",
            "title": "新工具/新功能",
            "items": [],
            "source": None
        })
    
    # 解析具体工具
    tool_pattern = r'工具名称：(.+?)\n(.*?)(?=\n工具名称：|\n工具对比|$)'
    tools = re.findall(tool_pattern, raw_content, re.DOTALL)
    
    for tool_name, tool_content in tools:
        items = []
        for line in tool_content.split('\n'):
            line = line.strip()
            if line and (line.startswith('亮点：') or line.startswith('使用方法：') or line.startswith('用户反馈：')):
                items.append({
                    "type": "list",
                    "prefix": "-",
                    "text": line,
                    "source": None
                })
        
        parsed.append({
            "type": "topic",
            "title": tool_name.strip(),
            "items": items,
            "source": None
        })
    
    return raw_content, parsed

def parse_resources(content):
    """解析实用资源部分，包括工具推荐表格和教程文档"""
    resources_match = re.search(r'🎯 实用资源\s*\n+(.*?)(?=\n❓|$)', content, re.DOTALL)
    if not resources_match:
        return "", []
    
    raw_content = resources_match.group(1).strip()
    parsed = []
    
    # 解析工具推荐表格
    if '工具推荐' in raw_content:
        # 提取表格内容
        table_lines = []
        in_table = False
        
        for line in raw_content.split('\n'):
            if '工具名称' in line:
                in_table = True
            elif '教程与文档' in line:
                in_table = False
            elif in_table and line.strip():
                table_lines.append(line.strip())
        
        # 解析表格行（每4行为一组：工具名、用途、价格、获取方式）
        if len(table_lines) >= 4:
            # 跳过表头
            data_lines = []
            for line in table_lines:
                if line not in ['工具名称', '用途', '价格', '获取方式']:
                    data_lines.append(line)
            
            # 按组解析
            tools = []
            i = 0
            while i < len(data_lines):
                if i + 3 < len(data_lines):
                    tools.append({
                        "name": data_lines[i],
                        "usage": data_lines[i+1],
                        "price": data_lines[i+2],
                        "access": data_lines[i+3]
                    })
                    i += 4
                else:
                    break
            
            # 生成parsed数据
            for tool in tools:
                parsed.append({
                    "type": "paragraph",
                    "text": f"{tool['name']} - {tool['usage']} ({tool['price']})",
                    "source": None
                })
    
    # 解析教程与文档
    if '教程与文档' in raw_content:
        doc_section = raw_content.split('教程与文档')[1] if '教程与文档' in raw_content else ""
        
        # 查找所有资源
        resource_pattern = r'资源名称：(.+?)\n\s*简介：(.+?)\n\s*适合人群：(.+?)\n\s*获取链接：(.+?)(?=\n\s*资源名称：|\n\s*优惠信息|$)'
        resources = re.findall(resource_pattern, doc_section, re.DOTALL)
        
        for name, intro, audience, link in resources:
            parsed.append({
                "type": "paragraph",
                "text": name.strip(),
                "source": None
            })
            parsed.append({
                "type": "paragraph",
                "text": f"简介：{intro.strip()}",
                "source": None
            })
            parsed.append({
                "type": "paragraph",
                "text": f"适合人群：{audience.strip()}",
                "source": None
            })
            parsed.append({
                "type": "paragraph",
                "text": f"获取链接：{link.strip()}",
                "source": None
            })
    
    # 解析优惠信息
    if '优惠信息' in raw_content:
        promo_section = raw_content.split('优惠信息')[1] if '优惠信息' in raw_content else ""
        
        # 查找所有优惠
        promo_pattern = r'产品\+优惠：(.+?)\n\s*有效期：(.+?)\n\s*使用方法：(.+?)(?=\n\s*产品\+优惠：|$)'
        promos = re.findall(promo_pattern, promo_section, re.DOTALL)
        
        for product, validity, method in promos:
            parsed.append({
                "type": "paragraph",
                "text": f"产品+优惠：{product.strip()}",
                "source": None
            })
            parsed.append({
                "type": "paragraph",
                "text": f"有效期：{validity.strip()}",
                "source": None
            })
            parsed.append({
                "type": "paragraph",
                "text": f"使用方法：{method.strip()}",
                "source": None
            })
    
    return raw_content, parsed

def parse_qa(content):
    """解析热门问答部分"""
    qa_match = re.search(r'❓ 热门问答\s*\n+(.*?)(?=\n🚨|$)', content, re.DOTALL)
    if not qa_match:
        return "", []
    
    raw_content = qa_match.group(1).strip()
    parsed = []
    
    # 匹配Q1, Q2, Q3格式
    qa_pattern = r'(Q\d+[:：].+?)\n(.*?)(?=\nQ\d+[:：]|$)'
    questions = re.findall(qa_pattern, raw_content, re.DOTALL)
    
    for question, answer in questions:
        parsed.append({
            "type": "qa",
            "question": question.strip(),
            "answer": answer.strip(),
            "source": None
        })
    
    return raw_content, parsed

def parse_risk_warning(content):
    """解析风险提醒部分"""
    risk_match = re.search(r'🚨 风险提醒\s*\n+(.*?)(?=\n🌟|$)', content, re.DOTALL)
    if not risk_match:
        return "", []
    
    raw_content = risk_match.group(1).strip()
    parsed = []
    
    # 按段落分割风险项
    risks = raw_content.split('\n')
    for risk in risks:
        if risk.strip() and '风险' in risk:
            parsed.append({
                "type": "paragraph",
                "text": risk.strip(),
                "source": None
            })
    
    return raw_content, parsed

def parse_daily_quote(content):
    """解析今日金句部分"""
    quote_match = re.search(r'🌟 今日金句\s*\n+(.*?)$', content, re.DOTALL)
    if not quote_match:
        return "", []
    
    raw_content = quote_match.group(1).strip()
    parsed = []
    
    lines = raw_content.split('\n')
    for line in lines:
        if line.strip():
            parsed.append({
                "type": "paragraph",
                "text": line.strip(),
                "source": None
            })
    
    return raw_content, parsed

def parse_practice(content):
    """解析实战经验部分"""
    practice_match = re.search(r'💡 实战经验\s*\n+(.*?)(?=\n🎯|$)', content, re.DOTALL)
    if not practice_match:
        return "", []
    
    raw_content = practice_match.group(1).strip()
    parsed = []
    
    # 解析技术实践和商业案例
    sections = re.split(r'\n(?=技术实践|商业案例)', raw_content)
    
    for section in sections:
        if section.strip():
            lines = section.split('\n')
            if lines:
                # 第一行作为标题
                title = lines[0].strip()
                parsed.append({
                    "type": "topic",
                    "title": title,
                    "items": [],
                    "source": None
                })
                
                # 解析案例内容
                case_content = '\n'.join(lines[1:]) if len(lines) > 1 else ""
                if '案例名称：' in case_content or '项目/产品：' in case_content:
                    # 提取案例详情
                    items = []
                    for line in case_content.split('\n'):
                        line = line.strip()
                        if line and not line.startswith('案例名称：') and not line.startswith('项目/产品：'):
                            items.append({
                                "type": "list",
                                "prefix": "-",
                                "text": line,
                                "source": None
                            })
                    
                    if items:
                        parsed.append({
                            "type": "topic",
                            "title": re.search(r'(?:案例名称：|项目/产品：)(.+?)(?:\n|$)', case_content).group(1) if re.search(r'(?:案例名称：|项目/产品：)(.+?)(?:\n|$)', case_content) else "案例",
                            "items": items,
                            "source": None
                        })
    
    return raw_content, parsed

def create_complete_json_structure():
    """创建完整的JSON结构，包含所有parsed数据"""
    
    # 读取原始markdown文件
    markdown_path = '/Users/yadong/Desktop/产品开发/AI日报可视化/历史日报整理/原始文档/2025-08-04.md'
    content = read_markdown_file(markdown_path)
    
    sections = {}
    
    # 提取并解析各个部分
    hot_topics_raw, hot_topics_parsed = extract_hot_topics(content)
    sections['今日热点 TOP 3'] = {
        "raw": hot_topics_raw,
        "parsed": hot_topics_parsed
    }
    
    tool_raw, tool_parsed = parse_tool_dynamics(content)
    sections['工具动态'] = {
        "raw": tool_raw,
        "parsed": tool_parsed
    }
    
    practice_raw, practice_parsed = parse_practice(content)
    sections['实战经验'] = {
        "raw": practice_raw,
        "parsed": practice_parsed
    }
    
    resources_raw, resources_parsed = parse_resources(content)
    sections['实用资源'] = {
        "raw": resources_raw,
        "parsed": resources_parsed
    }
    
    qa_raw, qa_parsed = parse_qa(content)
    sections['热门问答'] = {
        "raw": qa_raw,
        "parsed": qa_parsed
    }
    
    risk_raw, risk_parsed = parse_risk_warning(content)
    sections['风险提醒'] = {
        "raw": risk_raw,
        "parsed": risk_parsed
    }
    
    quote_raw, quote_parsed = parse_daily_quote(content)
    sections['今日金句'] = {
        "raw": quote_raw,
        "parsed": quote_parsed
    }
    
    # 行业情报（8月4日没有这个部分）
    sections['行业情报'] = {
        "raw": "",
        "parsed": []
    }
    
    # 创建完整的JSON结构
    json_data = {
        "date": "2025-08-04",
        "dayOfWeek": "周一",
        "title": "AI日报 - 2025-08-04",
        "description": "AI行业最新动态与实战经验分享",
        "sections": sections
    }
    
    return json_data

def save_json_file(data, output_path):
    """保存JSON文件"""
    with open(output_path, 'w', encoding='utf-8') as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
    print(f"✅ JSON文件已保存到: {output_path}")

def main():
    """主函数"""
    print("🔧 开始完整修复2025-08-04的JSON文件...")
    
    # 备份原文件
    original_path = '/Users/yadong/Desktop/产品开发/AI日报可视化/data/2025-08-04.json'
    backup_path = '/Users/yadong/Desktop/产品开发/AI日报可视化/data/2025-08-04.json.backup-complete'
    
    if os.path.exists(original_path):
        os.rename(original_path, backup_path)
        print(f"📦 已备份原文件到: {backup_path}")
    
    # 创建新的JSON结构
    json_data = create_complete_json_structure()
    
    # 保存新的JSON文件
    save_json_file(json_data, original_path)
    
    # 验证JSON格式
    try:
        with open(original_path, 'r', encoding='utf-8') as f:
            data = json.load(f)
        print("✅ JSON格式验证通过！")
        
        # 统计各部分的parsed数据
        print("\n📊 各板块parsed数据统计：")
        for section_name, section_data in data['sections'].items():
            parsed_count = len(section_data.get('parsed', []))
            has_raw = bool(section_data.get('raw', '').strip())
            print(f"  - {section_name}: {parsed_count} 条parsed数据, {'有' if has_raw else '无'}raw数据")
            
    except json.JSONDecodeError as e:
        print(f"❌ JSON格式错误: {e}")
        # 恢复备份
        if os.path.exists(backup_path):
            os.rename(backup_path, original_path)
            print("已恢复备份文件")

if __name__ == "__main__":
    main()