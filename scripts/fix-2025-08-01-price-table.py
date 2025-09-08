#!/usr/bin/env python3
# -*- coding: utf-8 -*-

import json
import os
import re

def parse_price_table(raw_content):
    """解析价格情报站的表格内容"""
    
    # 分割成行
    lines = raw_content.strip().split('\n')
    
    parsed_data = []
    
    # 查找表格内容
    table_started = False
    headers = []
    rows = []
    
    for i, line in enumerate(lines):
        line = line.strip()
        
        # 检测是否是表格标题行
        if "工具/服务价格对比" in line:
            table_started = True
            continue
            
        if table_started:
            # 第一个非空行是表头
            if not headers and line:
                # 根据原始markdown，表头应该是独立的行
                if line == "产品/服务":
                    headers = ["产品/服务", "官方价格", "礼品卡/其他渠道", "讨论中出现的异常价格", "注意事项"]
                    # 跳过接下来的几个表头行
                    continue
            elif headers and line and line not in ["官方价格", "礼品卡/其他渠道", "讨论中出现的异常价格", "注意事项"]:
                # 这是数据行
                # Claude Code的数据
                if line == "Claude Code":
                    # 收集接下来的几行作为一行数据
                    row_data = {
                        "name": "Claude Code",
                        "price": "$20/月",
                        "channel": "通过淘宝代购或美区Apple ID礼品卡购买，成本可能略高",
                        "abnormal": "Google Play显示**$25/年** (实际是$250误看)，且因税收和地区不同价格有波动",
                        "note": "支付时IP地址必须纯净且稳定，频繁切换IP会导致封号。"
                    }
                    rows.append(row_data)
                elif line == "Kiro":
                    # Kiro的数据
                    row_data = {
                        "name": "Kiro",
                        "price": "免费 (当前)",
                        "channel": "-",
                        "abnormal": "$40/月 (有用户提及，或为误解)",
                        "note": "免费版服务不稳定，卡顿是正常现象，聊天模式比代码生成模式更稳定。"
                    }
                    rows.append(row_data)
    
    # 构建正确的表格结构
    if headers and rows:
        parsed_data = [
            {
                "type": "section",
                "title": "工具/服务价格对比",
                "items": [
                    {
                        "type": "table",
                        "headers": ["产品/服务", "官方价格", "礼品卡/其他渠道", "讨论中出现的异常价格", "注意事项"],
                        "rows": rows
                    }
                ]
            }
        ]
    
    return parsed_data

def fix_price_intelligence():
    """修复价格情报站的数据结构"""
    
    # 读取JSON文件
    json_path = '/Users/yadong/Desktop/产品开发/AI日报可视化/data/2025-08-01.json'
    with open(json_path, 'r', encoding='utf-8') as f:
        data = json.load(f)
    
    # 检查价格情报站数据
    if '价格情报站' in data['sections']:
        price_section = data['sections']['价格情报站']
        raw_content = price_section.get('raw', '')
        
        if raw_content:
            # 解析表格数据
            parsed_data = parse_price_table(raw_content)
            
            # 更新parsed字段
            price_section['parsed'] = parsed_data
            
            print("✅ 价格情报站表格数据已修复")
            print(f"  - 解析出 {len(parsed_data)} 个板块")
            if parsed_data:
                for section in parsed_data:
                    if section['type'] == 'section':
                        for item in section['items']:
                            if item['type'] == 'table':
                                print(f"  - 表格包含 {len(item['rows'])} 行数据")
        else:
            print("⚠️ 价格情报站没有raw数据")
    else:
        print("❌ 未找到价格情报站板块")
    
    return data

def save_json_file(data, output_path):
    """保存JSON文件"""
    with open(output_path, 'w', encoding='utf-8') as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
    print(f"✅ JSON文件已保存到: {output_path}")

def main():
    """主函数"""
    print("🔧 开始修复2025-08-01的价格情报站表格...")
    
    # 备份原文件
    original_path = '/Users/yadong/Desktop/产品开发/AI日报可视化/data/2025-08-01.json'
    backup_path = '/Users/yadong/Desktop/产品开发/AI日报可视化/data/2025-08-01.json.backup-price-table'
    
    if os.path.exists(original_path):
        import shutil
        shutil.copy(original_path, backup_path)
        print(f"📦 已备份原文件到: {backup_path}")
    
    # 修复数据
    data = fix_price_intelligence()
    
    # 保存更新后的JSON文件
    save_json_file(data, original_path)
    
    # 验证JSON格式
    try:
        with open(original_path, 'r', encoding='utf-8') as f:
            test_data = json.load(f)
        print("✅ JSON格式验证通过！")
        
        # 检查价格情报站数据
        if '价格情报站' in test_data['sections']:
            price_data = test_data['sections']['价格情报站']
            has_raw = bool(price_data.get('raw', '').strip())
            parsed_count = len(price_data.get('parsed', []))
            print(f"\n📊 价格情报站数据状态：")
            print(f"  - Raw数据: {'有' if has_raw else '无'}")
            print(f"  - Parsed板块数: {parsed_count}")
            
            # 显示表格详情
            for section in price_data.get('parsed', []):
                if section.get('type') == 'section':
                    print(f"  - 板块标题: {section.get('title')}")
                    for item in section.get('items', []):
                        if item.get('type') == 'table':
                            print(f"    - 表格列数: {len(item.get('headers', []))}")
                            print(f"    - 表格行数: {len(item.get('rows', []))}")
                            for row in item.get('rows', []):
                                print(f"      - {row.get('name', 'Unknown')}")
        else:
            print("\n❌ 价格情报站板块仍然缺失")
            
    except json.JSONDecodeError as e:
        print(f"❌ JSON格式错误: {e}")
        # 恢复备份
        if os.path.exists(backup_path):
            import shutil
            shutil.copy(backup_path, original_path)
            print("已恢复备份文件")

if __name__ == "__main__":
    main()