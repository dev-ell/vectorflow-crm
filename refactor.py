import os
import re

root = os.path.abspath("..")

replacements = [
    ("zigweb", "vector"),
    ("zigclm", "vector"),
    ("zigwork", "vector"),
    ("zig", "vector"),
    ("Zig", "Vector"),
    ("ZIG", "VECTOR")
]

def replace_content(content):
    for old, new in replacements:
        content = content.replace(old, new)
    return content

def rename_item(path):
    dirname = os.path.dirname(path)
    basename = os.path.basename(path)
    new_basename = basename
    for old, new in replacements:
        new_basename = new_basename.replace(old, new)
    
    if new_basename != basename:
        new_path = os.path.join(dirname, new_basename)
        # Handle case where new_path already exists (e.g. merging directories)
        if os.path.exists(new_path) and os.path.isdir(new_path) and os.path.isdir(path):
            # This is a bit complex for a scratch script, but let's assume no collisions for now
            # or handle them manually if they occur.
            pass
        os.rename(path, new_path)
        return new_path
    return path

# Walk through all files and directories
# Using topdown=False to rename children before parents (important for directories)
for dirpath, dirnames, filenames in os.walk(root, topdown=False):
    # Skip sensitive directories
    if any(skip in dirpath for skip in [".git", "target", ".idea", ".gemini"]):
        continue
    
    for filename in filenames:
        filepath = os.path.join(dirpath, filename)
        try:
            # Only process text files
            if not filename.endswith(('.java', '.xml', '.properties', '.yml', '.yaml', '.sql', '.html', '.ftl', '.js', '.css', '.md')):
                continue
                
            with open(filepath, 'r', encoding='utf-8', errors='ignore') as f:
                content = f.read()
            
            new_content = replace_content(content)
            
            if new_content != content:
                with open(filepath, 'w', encoding='utf-8') as f:
                    f.write(new_content)
            
            # Rename file
            rename_item(filepath)
        except Exception as e:
            print(f"Error processing file {filepath}: {e}")

    for dirname in dirnames:
        dir_to_rename = os.path.join(dirpath, dirname)
        if any(skip in dir_to_rename for skip in [".git", "target", ".idea", ".gemini"]):
            continue
        try:
            rename_item(dir_to_rename)
        except Exception as e:
            print(f"Error processing directory {dir_to_rename}: {e}")
