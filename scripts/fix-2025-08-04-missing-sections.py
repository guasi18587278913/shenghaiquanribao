#!/usr/bin/env python3
# -*- coding: utf-8 -*-

import json
import os

def read_json_file(file_path):
    """读取JSON文件"""
    with open(file_path, 'r', encoding='utf-8') as f:
        return json.load(f)

def add_missing_section():
    """添加缺失的价格情报站板块"""
    
    # 读取现有的JSON文件
    json_path = '/Users/yadong/Desktop/产品开发/AI日报可视化/data/2025-08-04.json'
    json_data = read_json_file(json_path)
    
    # 添加价格情报站板块（空内容）
    if '价格情报站' not in json_data['sections']:
        json_data['sections']['价格情报站'] = {
            "raw": "",
            "parsed": []
        }
        print("✅ 已添加价格情报站板块（空内容）")
    
    # 确保行业情报板块存在且为空
    if '行业情报' not in json_data['sections']:
        json_data['sections']['行业情报'] = {
            "raw": "",
            "parsed": []
        }
        print("✅ 已添加行业情报板块（空内容）")
    
    return json_data

def save_json_file(data, output_path):
    """保存JSON文件"""
    with open(output_path, 'w', encoding='utf-8') as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
    print(f"✅ JSON文件已保存到: {output_path}")

def main():
    """主函数"""
    print("🔧 开始修复2025-08-04缺失的板块...")
    
    # 备份原文件
    original_path = '/Users/yadong/Desktop/产品开发/AI日报可视化/data/2025-08-04.json'
    backup_path = '/Users/yadong/Desktop/产品开发/AI日报可视化/data/2025-08-04.json.backup-sections'
    
    if os.path.exists(original_path):
        import shutil
        shutil.copy(original_path, backup_path)
        print(f"📦 已备份原文件到: {backup_path}")
    
    # 添加缺失板块
    json_data = add_missing_section()
    
    # 保存更新后的JSON文件
    save_json_file(json_data, original_path)
    
    # 验证JSON格式
    try:
        with open(original_path, 'r', encoding='utf-8') as f:
            data = json.load(f)
        print("✅ JSON格式验证通过！")
        
        # 检查所有板块
        required_sections = [
            '今日热点 TOP 3',
            '工具动态', 
            '实战经验',
            '行业情报',
            '实用资源',
            '热门问答',
            '风险提醒',
            '今日金句',
            '价格情报站'
        ]
        
        print("\n📊 板块完整性检查：")
        for section in required_sections:
            if section in data['sections']:
                has_content = bool(data['sections'][section].get('raw', '').strip())
                status = "有内容" if has_content else "空内容（将显示'暂无'）"
                print(f"  ✅ {section}: {status}")
            else:
                print(f"  ❌ {section}: 缺失")
                
    except json.JSONDecodeError as e:
        print(f"❌ JSON格式错误: {e}")
        # 恢复备份
        if os.path.exists(backup_path):
            import shutil
            shutil.copy(backup_path, original_path)
            print("已恢复备份文件")

if __name__ == "__main__":
    main()