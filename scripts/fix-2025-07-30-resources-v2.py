#!/usr/bin/env python3
# -*- coding: utf-8 -*-

import json
import re
import os

def read_json_file(file_path):
    """读取JSON文件"""
    with open(file_path, 'r', encoding='utf-8') as f:
        return json.load(f)

def read_markdown_file(file_path):
    """读取markdown文件内容"""
    with open(file_path, 'r', encoding='utf-8') as f:
        return f.read()

def parse_resources_section_v2(content):
    """解析实用资源部分，使用8月5日的格式"""
    resources_match = re.search(r'🎯 实用资源\s*\n+(.*?)(?=\n❓|💰|$)', content, re.DOTALL)
    if not resources_match:
        return "", []
    
    raw_content = resources_match.group(1).strip()
    parsed = []
    
    # 1. 解析工具推荐表格
    if '工具推荐' in raw_content:
        # 创建工具推荐section
        tool_section = {
            "type": "section",
            "title": "工具推荐",
            "items": [
                {
                    "type": "table",
                    "headers": ["工具名称", "用途", "价格", "获取方式"],
                    "rows": []
                }
            ]
        }
        
        # 添加SuperClaude工具
        tool_section["items"][0]["rows"].append({
            "name": "SuperClaude",
            "usage": "结构化Claude Code提示词框架，提升AI编程效率",
            "price": "开源免费",
            "access": "B站视频教程及相关链接"
        })
        
        # 添加Lenny's ProductPass工具
        tool_section["items"][0]["rows"].append({
            "name": "Lenny's ProductPass",
            "usage": "为付费订阅用户提供15+款工具的免费年度会员",
            "price": "订阅通讯后免费",
            "access": "Lenny's Newsletter 官网"
        })
        
        parsed.append(tool_section)
    
    # 2. 解析教程与文档
    if '教程与文档' in raw_content:
        doc_section = {
            "type": "section",
            "title": "教程与文档",
            "items": []
        }
        
        # 解析《真需求》PDF
        if '《真需求》' in raw_content:
            doc_section["items"].append({
                "type": "resource",
                "title": "《真需求》PDF电子版",
                "description": "一本关于如何挖掘和验证真实用户需求的书籍，豆瓣评分9.3。",
                "audience": "产品经理、独立开发者、创业者。",
                "link": "群内已分享。"
            })
        
        # 解析林悦己复盘文章
        if '林悦己' in raw_content:
            doc_section["items"].append({
                "type": "resource",
                "title": "林悦己116天从0到1出海复盘",
                "description": "8000字长文，详细记录了从辞职、技术学习、产品开发到获得第一笔收入的全过程。",
                "audience": "准备或正在进行AI产品出海的个人开发者。",
                "link": "群内已分享知识星球链接。"
            })
        
        if doc_section["items"]:
            parsed.append(doc_section)
    
    # 3. 解析优惠信息
    if '优惠信息' in raw_content:
        promo_section = {
            "type": "section",
            "title": "优惠信息",
            "items": []
        }
        
        if 'Lenny\'s Newsletter ProductPass' in raw_content:
            promo_section["items"].append({
                "type": "promotion",
                "title": "Lenny's Newsletter ProductPass",
                "description": "提供了包括 Replit, Linear, Superhuman, Descript, Perplexity 等超过15款工具的免费一年使用权。",
                "validity": "限时活动，部分热门工具（如Cursor）兑换名额有限。",
                "usage": "成为Lenny's Newsletter的付费年度订阅用户后，通过活动页面兑换。"
            })
        
        if promo_section["items"]:
            parsed.append(promo_section)
    
    return raw_content, parsed

def update_resources_only():
    """只更新实用资源部分"""
    
    # 读取现有的JSON文件
    json_path = '/Users/yadong/Desktop/产品开发/AI日报可视化/data/2025-07-30.json'
    json_data = read_json_file(json_path)
    
    # 读取原始markdown文件
    markdown_path = '/Users/yadong/Desktop/产品开发/AI日报可视化/历史日报整理/原始文档/2025-07-30.md'
    content = read_markdown_file(markdown_path)
    
    # 重新解析实用资源
    resources_raw, resources_parsed = parse_resources_section_v2(content)
    
    # 保留原始raw内容（如果新的为空）
    if not resources_raw and json_data['sections'].get('实用资源', {}).get('raw'):
        resources_raw = json_data['sections']['实用资源']['raw']
    
    # 更新JSON中的实用资源部分
    json_data['sections']['实用资源'] = {
        "raw": resources_raw,
        "parsed": resources_parsed
    }
    
    return json_data

def save_json_file(data, output_path):
    """保存JSON文件"""
    with open(output_path, 'w', encoding='utf-8') as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
    print(f"✅ JSON文件已保存到: {output_path}")

def main():
    """主函数"""
    print("🔧 开始修复2025-07-30的实用资源板块（使用8月5日格式）...")
    
    # 备份原文件
    original_path = '/Users/yadong/Desktop/产品开发/AI日报可视化/data/2025-07-30.json'
    backup_path = '/Users/yadong/Desktop/产品开发/AI日报可视化/data/2025-07-30.json.backup-resources-v2'
    
    if os.path.exists(original_path):
        import shutil
        shutil.copy(original_path, backup_path)
        print(f"📦 已备份原文件到: {backup_path}")
    
    # 更新实用资源
    json_data = update_resources_only()
    
    # 保存更新后的JSON文件
    save_json_file(json_data, original_path)
    
    # 验证JSON格式和实用资源解析结果
    try:
        with open(original_path, 'r', encoding='utf-8') as f:
            data = json.load(f)
        print("✅ JSON格式验证通过！")
        
        # 检查实用资源parsed数据
        resources = data['sections']['实用资源']['parsed']
        print(f"\n📊 实用资源解析结果（8月5日格式）：")
        print(f"  共 {len(resources)} 个板块：")
        
        for i, section in enumerate(resources, 1):
            section_type = section.get('type', 'unknown')
            section_title = section.get('title', '未知')
            items = section.get('items', [])
            
            print(f"\n  {i}. [{section_type}] {section_title}")
            
            if section_type == 'section' and section_title == '工具推荐':
                # 显示表格内容
                for item in items:
                    if item.get('type') == 'table':
                        rows = item.get('rows', [])
                        print(f"     表格包含 {len(rows)} 个工具：")
                        for row in rows:
                            print(f"       - {row.get('name', '未知')}: {row.get('usage', '无描述')}")
            elif section_type == 'section':
                # 显示其他section的项目
                print(f"     包含 {len(items)} 个项目")
                for item in items:
                    if item.get('type') == 'resource':
                        print(f"       - [资源] {item.get('title', '未知')}")
                    elif item.get('type') == 'promotion':
                        print(f"       - [优惠] {item.get('title', '未知')}")
        
        if len(resources) > 0:
            print("\n✅ 实用资源数据结构修复成功（8月5日格式）！")
        else:
            print("\n⚠️ 未能解析出实用资源数据")
            
    except json.JSONDecodeError as e:
        print(f"❌ JSON格式错误: {e}")
        # 恢复备份
        if os.path.exists(backup_path):
            import shutil
            shutil.copy(backup_path, original_path)
            print("已恢复备份文件")

if __name__ == "__main__":
    main()