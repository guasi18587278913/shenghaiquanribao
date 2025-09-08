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
    # 查找今日热点部分
    hot_topics_match = re.search(r'今日热点 TOP 3\s*\n+(.*?)(?=\n🛠️|$)', content, re.DOTALL)
    if not hot_topics_match:
        return ""
    
    hot_topics_content = hot_topics_match.group(1).strip()
    
    # 清理内容，确保正确的转义
    # 移除多余的换行
    hot_topics_content = re.sub(r'\n\s*\n', '\n    \n', hot_topics_content)
    
    return hot_topics_content

def create_json_structure():
    """创建完整的JSON结构"""
    
    # 读取原始markdown文件
    markdown_path = '/Users/yadong/Desktop/产品开发/AI日报可视化/历史日报整理/原始文档/2025-08-04.md'
    content = read_markdown_file(markdown_path)
    
    # 提取各个部分的内容
    sections = {}
    
    # 提取今日热点 TOP 3
    hot_topics_raw = extract_hot_topics(content)
    sections['今日热点 TOP 3'] = {
        "raw": hot_topics_raw,
        "parsed": []
    }
    
    # 提取工具动态
    tool_match = re.search(r'🛠️ 工具动态\s*\n+(.*?)(?=\n💡|$)', content, re.DOTALL)
    if tool_match:
        sections['工具动态'] = {
            "raw": tool_match.group(1).strip(),
            "parsed": []
        }
    
    # 提取实战经验
    practice_match = re.search(r'💡 实战经验\s*\n+(.*?)(?=\n🎯|$)', content, re.DOTALL)
    if practice_match:
        sections['实战经验'] = {
            "raw": practice_match.group(1).strip(),
            "parsed": []
        }
    
    # 提取实用资源
    resources_match = re.search(r'🎯 实用资源\s*\n+(.*?)(?=\n❓|$)', content, re.DOTALL)
    if resources_match:
        sections['实用资源'] = {
            "raw": resources_match.group(1).strip(),
            "parsed": []
        }
    
    # 提取热门问答
    qa_match = re.search(r'❓ 热门问答\s*\n+(.*?)(?=\n🚨|$)', content, re.DOTALL)
    if qa_match:
        sections['热门问答'] = {
            "raw": qa_match.group(1).strip(),
            "parsed": []
        }
    
    # 提取风险提醒
    risk_match = re.search(r'🚨 风险提醒\s*\n+(.*?)(?=\n🌟|$)', content, re.DOTALL)
    if risk_match:
        sections['风险提醒'] = {
            "raw": risk_match.group(1).strip(),
            "parsed": []
        }
    
    # 提取今日金句
    quote_match = re.search(r'🌟 今日金句\s*\n+(.*?)$', content, re.DOTALL)
    if quote_match:
        sections['今日金句'] = {
            "raw": quote_match.group(1).strip(),
            "parsed": []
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
    print("🔧 开始修复2025-08-04的JSON文件...")
    
    # 备份原文件
    original_path = '/Users/yadong/Desktop/产品开发/AI日报可视化/data/2025-08-04.json'
    backup_path = '/Users/yadong/Desktop/产品开发/AI日报可视化/data/2025-08-04.json.backup-fix'
    
    if os.path.exists(original_path):
        os.rename(original_path, backup_path)
        print(f"📦 已备份原文件到: {backup_path}")
    
    # 创建新的JSON结构
    json_data = create_json_structure()
    
    # 保存新的JSON文件
    save_json_file(json_data, original_path)
    
    # 验证JSON格式
    try:
        with open(original_path, 'r', encoding='utf-8') as f:
            json.load(f)
        print("✅ JSON格式验证通过！")
    except json.JSONDecodeError as e:
        print(f"❌ JSON格式错误: {e}")
        # 恢复备份
        if os.path.exists(backup_path):
            os.rename(backup_path, original_path)
            print("已恢复备份文件")

if __name__ == "__main__":
    main()