#!/usr/bin/env python3
# -*- coding: utf-8 -*-

import json
import os

def fix_risk_warning_key():
    """修复风险提醒的键名（去除特殊字符）"""
    
    # 读取JSON文件
    json_path = '/Users/yadong/Desktop/产品开发/AI日报可视化/data/2025-08-01.json'
    with open(json_path, 'r', encoding='utf-8') as f:
        data = json.load(f)
    
    # 检查是否存在错误的键名
    if '风险提醒®ß' in data['sections']:
        # 复制数据到正确的键名
        data['sections']['风险提醒'] = data['sections']['风险提醒®ß']
        # 删除错误的键名
        del data['sections']['风险提醒®ß']
        print("✅ 已修复风险提醒的键名")
    elif '风险提醒' in data['sections']:
        print("ℹ️ 风险提醒键名已经正确")
    else:
        # 如果都不存在，创建一个空的风险提醒
        data['sections']['风险提醒'] = {
            "raw": "",
            "parsed": []
        }
        print("⚠️ 未找到风险提醒数据，已创建空板块")
    
    return data

def save_json_file(data, output_path):
    """保存JSON文件"""
    with open(output_path, 'w', encoding='utf-8') as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
    print(f"✅ JSON文件已保存到: {output_path}")

def main():
    """主函数"""
    print("🔧 开始修复2025-08-01的风险提醒键名...")
    
    # 备份原文件
    original_path = '/Users/yadong/Desktop/产品开发/AI日报可视化/data/2025-08-01.json'
    backup_path = '/Users/yadong/Desktop/产品开发/AI日报可视化/data/2025-08-01.json.backup-risk'
    
    if os.path.exists(original_path):
        import shutil
        shutil.copy(original_path, backup_path)
        print(f"📦 已备份原文件到: {backup_path}")
    
    # 修复键名
    data = fix_risk_warning_key()
    
    # 保存更新后的JSON文件
    save_json_file(data, original_path)
    
    # 验证JSON格式
    try:
        with open(original_path, 'r', encoding='utf-8') as f:
            test_data = json.load(f)
        print("✅ JSON格式验证通过！")
        
        # 检查风险提醒数据
        if '风险提醒' in test_data['sections']:
            risk_data = test_data['sections']['风险提醒']
            has_raw = bool(risk_data.get('raw', '').strip())
            parsed_count = len(risk_data.get('parsed', []))
            print(f"\n📊 风险提醒数据状态：")
            print(f"  - Raw数据: {'有' if has_raw else '无'}")
            print(f"  - Parsed数据: {parsed_count}条")
        else:
            print("\n❌ 风险提醒板块仍然缺失")
            
    except json.JSONDecodeError as e:
        print(f"❌ JSON格式错误: {e}")
        # 恢复备份
        if os.path.exists(backup_path):
            import shutil
            shutil.copy(backup_path, original_path)
            print("已恢复备份文件")

if __name__ == "__main__":
    main()