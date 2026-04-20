import os
import re

root = "/home/moglix/personal/Vectorium"

def cleanup_file(filepath):
    try:
        with open(filepath, 'r', encoding='utf-8', errors='ignore') as f:
            content = f.read()
        
        # Remove imports
        content = re.sub(r'^import (com\.vector\.auth|com\.vector\.ui\.security|org\.springframework\.security)\..*?;?\n', '', content, flags=re.MULTILINE)
        
        # Remove annotations
        content = re.sub(r'@(PreAuthorize|Secured|EnableWebSecurity|EnableMethodSecurity|EnableGlobalMethodSecurity)\(.*?\)[\s\n]*', '', content, flags=re.DOTALL)
        content = re.sub(r'@(PreAuthorize|Secured|EnableWebSecurity|EnableMethodSecurity|EnableGlobalMethodSecurity)[\s\n]*', '', content)

        # Remove CustomUserDetails from parameters
        # (CustomUserDetails userDetails, ...) -> (...)
        # (... , CustomUserDetails userDetails) -> (...)
        # (CustomUserDetails userDetails) -> ()
        content = re.sub(r',\s*(?:@\w+\s+)?CustomUserDetails\s+\w+', '', content)
        content = re.sub(r'(?:@\w+\s+)?CustomUserDetails\s+\w+\s*,', '', content)
        content = re.sub(r'\((?:@\w+\s+)?CustomUserDetails\s+\w+\)', '()', content)
        
        # Do the same for Role, OrgRole, IndustryType if they were in auth package
        # but be careful as they might be used elsewhere.
        # Since I deleted the package, they ARE gone.
        for entity in ['Role', 'OrgRole', 'IndustryType', 'OrganizationEntity']:
            content = re.sub(r',\s*(?:@\w+\s+)?' + entity + r'\s+\w+', '', content)
            content = re.sub(r'(?:@\w+\s+)?' + entity + r'\s+\w+\s*,', '', content)
            content = re.sub(r'\((?:@\w+\s+)?' + entity + r'\s+\w+\)', '()', content)

        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(content)
    except Exception as e:
        print(f"Error processing {filepath}: {e}")

for dirpath, dirnames, filenames in os.walk(root):
    if any(skip in dirpath for skip in [".git", "target", ".idea", ".gemini"]):
        continue
    for filename in filenames:
        if filename.endswith('.java'):
            cleanup_file(os.path.join(dirpath, filename))
