import os
import re

root = "/home/moglix/personal/Vectorium"

def refactor_file(filepath):
    try:
        with open(filepath, 'r', encoding='utf-8', errors='ignore') as f:
            content = f.read()
        
        # 1. Replace types
        content = content.replace('CustomUserDetails', 'UserDTO')
        content = content.replace('OrganizationEntity', 'OrganizationDTO')
        
        # 2. Fix variable types and add imports
        needed_imports = [
            'import com.vector.commons.dto.UserDTO;',
            'import com.vector.commons.dto.OrganizationDTO;',
            'import com.vector.commons.dto.IndustryType;',
            'import com.vector.commons.dto.OrgRole;'
        ]
        
        for imp in needed_imports:
            base_type = imp.split('.')[-1].replace(';', '')
            if base_type in content and imp not in content:
                # Add import after package
                content = re.sub(r'^(package .*?;)', r'\1\n' + imp, content)

        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(content)
    except Exception as e:
        print(f"Error processing {filepath}: {e}")

for dirpath, dirnames, filenames in os.walk(root):
    if any(skip in dirpath for skip in [".git", "target", ".idea", ".gemini"]):
        continue
    for filename in filenames:
        if filename.endswith('.java'):
            refactor_file(os.path.join(dirpath, filename))
