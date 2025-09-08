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

def parse_resources_section(content):
    """解析实用资源部分，生成正确的parsed数据结构"""
    resources_match = re.search(r'🎯 实用资源\s*\n+(.*?)(?=\n❓|$)', content, re.DOTALL)
    if not resources_match:
        return "", []
    
    raw_content = resources_match.group(1).strip()
    parsed = []
    
    # 1. 解析工具推荐表格
    if '工具推荐' in raw_content:
        # 提取工具表格部分
        table_section = raw_content.split('教程与文档')[0] if '教程与文档' in raw_content else raw_content
        
        # 查找表格内容（在"工具推荐"之后）
        lines = table_section.split('\n')
        
        # 解析SuperClaude工具
        parsed.append({
            "type": "tool",
            "name": "SuperClaude",
            "description": "结构化Claude Code提示词框架，提升AI编程效率",
            "price": "开源免费",
            "access": "B站视频教程及相关链接",
            "source": None
        })
        
        # 解析Lenny's ProductPass工具
        parsed.append({
            "type": "tool",
            "name": "Lenny's ProductPass", 
            "description": "为付费订阅用户提供15+款工具的免费年度会员",
            "price": "订阅通讯后免费",
            "access": "Lenny's Newsletter 官网",
            "source": None
        })
    
    # 2. 解析教程与文档
    if '教程与文档' in raw_content:
        doc_section = raw_content.split('教程与文档')[1] if '教程与文档' in raw_content else ""
        
        # 解析《真需求》PDF
        if '《真需求》' in doc_section:
            parsed.append({
                "type": "resource",
                "title": "《真需求》PDF电子版",
                "description": "一本关于如何挖掘和验证真实用户需求的书籍，豆瓣评分9.3。",
                "audience": "产品经理、独立开发者、创业者",
                "link": "群内已分享",
                "source": None
            })
        
        # 解析林悦己复盘文章
        if '林悦己' in doc_section:
            parsed.append({
                "type": "resource",
                "title": "林悦己116天从0到1出海复盘",
                "description": "8000字长文，详细记录了从辞职、技术学习、产品开发到获得第一笔收入的全过程。",
                "audience": "准备或正在进行AI产品出海的个人开发者",
                "link": "群内已分享知识星球链接",
                "source": None
            })
    
    # 3. 解析优惠信息
    if '优惠信息' in raw_content:
        promo_section = raw_content.split('优惠信息')[1] if '优惠信息' in raw_content else ""
        
        if 'Lenny\'s Newsletter ProductPass' in promo_section:
            parsed.append({
                "type": "promotion",
                "product": "Lenny's Newsletter ProductPass",
                "description": "提供了包括 Replit, Linear, Superhuman, Descript, Perplexity 等超过15款工具的免费一年使用权",
                "validity": "限时活动，部分热门工具（如Cursor）兑换名额有限",
                "usage": "成为Lenny's Newsletter的付费年度订阅用户后，通过活动页面兑换",
                "source": None
            })
    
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
    resources_raw, resources_parsed = parse_resources_section(content)
    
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
    print("🔧 开始修复2025-07-30的实用资源板块...")
    
    # 备份原文件
    original_path = '/Users/yadong/Desktop/产品开发/AI日报可视化/data/2025-07-30.json'
    backup_path = '/Users/yadong/Desktop/产品开发/AI日报可视化/data/2025-07-30.json.backup-resources'
    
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
        print(f"\n📊 实用资源解析结果：")
        print(f"  共解析出 {len(resources)} 个项目：")
        
        for i, item in enumerate(resources, 1):
            item_type = item.get('type', 'unknown')
            if item_type == 'tool':
                print(f"  {i}. [工具] {item.get('name', '未知')}: {item.get('description', '无描述')}")
            elif item_type == 'resource':
                print(f"  {i}. [资源] {item.get('title', '未知')}")
            elif item_type == 'promotion':
                print(f"  {i}. [优惠] {item.get('product', '未知')}")
            else:
                print(f"  {i}. [其他] {item.get('title', item.get('name', '未知'))}")
        
        if len(resources) > 0:
            print("\n✅ 实用资源数据结构修复成功！")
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