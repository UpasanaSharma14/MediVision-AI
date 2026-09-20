import os
import re

files_to_fix = {
    r"src\pages\History\History.jsx": ["fetchHistory"],
    r"src\pages\Profile\Profile.jsx": ["fetchProfile"],
    r"src\pages\Settings\Settings.jsx": ["fetchUser"],
    r"src\components\dashboard\RecentScans.jsx": ["fetchRecentScans", "fetchHistory"],
    r"src\components\dashboard\StatsGrid.jsx": ["fetchStats"],
    r"src\components\landing\AIDemo.jsx": ["startDemo"],
    r"src\components\layout\Navbar.jsx": ["fetchUser"],
    r"src\components\layout\Sidebar.jsx": ["fetchUser"],
}

def move_function_above_use_effect(content, func_name):
    # Regex to find the function block
    # It starts with `const func_name =` or `async function func_name`
    # We will just find the definition and extract it.
    
    # Match `const func_name = async () => { ... };` or `const func_name = () => { ... };` or `async function func_name() { ... };`
    pattern = re.compile(r'(?:const\s+' + func_name + r'\s*=\s*(?:async\s*)?\(\)\s*=>\s*\{|async\s+function\s+' + func_name + r'\(\)\s*\{)(.*?^\s*\};?)', re.MULTILINE | re.DOTALL)
    
    match = pattern.search(content)
    if not match:
        return content
        
    func_block = match.group(0)
    content = content[:match.start()] + content[match.end():]
    
    # Now find useEffect and insert the function block right before it
    use_effect_pattern = re.compile(r'\s*useEffect\(\(\)\s*=>\s*\{\s*' + func_name + r'\(\);\s*\},?\s*\[\]\);', re.MULTILINE | re.DOTALL)
    ue_match = use_effect_pattern.search(content)
    
    if ue_match:
        content = content[:ue_match.start()] + '\n\n' + func_block + '\n\n' + content[ue_match.start():]
        
    return content

for filepath, funcs in files_to_fix.items():
    full_path = os.path.join("c:\\AI-Medical-Diagnosis\\frontend", filepath)
    if os.path.exists(full_path):
        with open(full_path, "r", encoding="utf-8") as f:
            content = f.read()
        
        for func in funcs:
            content = move_function_above_use_effect(content, func)
            
        with open(full_path, "w", encoding="utf-8") as f:
            f.write(content)
        print(f"Fixed {filepath}")
