import os
import re

root = "/home/moglix/personal/Vectorium"

replacements = [
    (r'@PreAuthorize\(.*?\)', ''),
    (r'@Secured\(.*?\)', ''),
    (r'@EnableWebSecurity', ''),
    (r'@EnableMethodSecurity\(.*?\)', ''),
    (r'@EnableGlobalMethodSecurity\(.*?\)', ''),
    (r'@EnableMethodSecurity', ''),
    (r'import com\.vector\.auth\..*?;', ''),
    (r'import com\.vector\.ui\.security\..*?;', ''),
    (r'import org\.springframework\.security\..*?;', ''),
]

def cleanup_file(filepath):
    try:
        with open(filepath, 'r', encoding='utf-8', errors='ignore') as f:
            content = f.read()
        
        for pattern, repl in replacements:
            content = re.sub(pattern, repl, content, flags=re.DOTALL)
        
        # Remove parameters
        content = re.sub(r',\s*(?:@\w+\s+)?CustomUserDetails\s+\w+', '', content)
        content = re.sub(r'(?:@\w+\s+)?CustomUserDetails\s+\w+\s*,', '', content)
        content = re.sub(r'\((?:@\w+\s+)?CustomUserDetails\s+\w+\)', '()', content)
        
        # Clean up common artifacts from previous failed run
        content = content.replace('\n    ")\n', '\n')
        content = content.replace('    ")\n', '\n')
        content = content.replace('    "\n', '\n')
        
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
