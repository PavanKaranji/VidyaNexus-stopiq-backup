import re

with open('lib/teachers/academics/academics_tab.dart', 'r') as f:
    content = f.read()

# Find _showPublishDialog
match_pub = re.search(r'  Future<void> _showPublishDialog\([\s\S]*?\n  }\n', content)
# Find _showMarksDialog
match_marks = re.search(r'  Future<void> _showMarksDialog\([\s\S]*?\n  }\n', content)

if match_pub and match_marks:
    pub_code = match_pub.group(0)
    marks_code = match_marks.group(0)
    
    # Remove them from original
    content = content.replace(pub_code, '')
    content = content.replace(marks_code, '')
    
    # Find end of _TeacherAcademicsTabState
    class_end = content.find('  }\n}\n\nclass _MaterialsPane')
    if class_end != -1:
        # insert before the last }
        insert_pos = class_end + 4
        new_content = content[:insert_pos] + '\n' + pub_code + '\n' + marks_code + content[insert_pos:]
        
        with open('lib/teachers/academics/academics_tab.dart', 'w') as f:
            f.write(new_content)
        print("Success")
    else:
        print("Could not find insertion point")
else:
    print("Could not find functions")

