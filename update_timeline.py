import re

# Read the file
with open('src/App.jsx', 'r') as f:
    content = f.read()

# Pattern for Education/Featured timeline items (old style)
old_item_pattern = r'(<div className="mb-8 ml-8 bg-white/10 p-[34] rounded-lg shadow-lg relative">)\s*(<div className="absolute -left-4 top-1/2 transform -translate-y-1/2 w-0 h-0 border-t-\[(?:8|10)px\] border-t-transparent border-b-\[(?:8|10)px\] border-b-transparent border-r-\[(?:8|10)px\] border-r-white/60"></div>)'

# New design for timeline items
new_item_start = r'\1\n                      <div className="absolute -left-[2.95rem] top-6 w-5 h-5 bg-gradient-to-br from-teal-400 to-cyan-500 rounded-full border-4 border-gray-900 group-hover:scale-125 group-hover:shadow-lg group-hover:shadow-teal-400/50 transition-all duration-300"></div>'

# Replace timeline item containers
content = re.sub(
    r'<div className="mb-8 ml-8 bg-white/10 p-[34] rounded-lg shadow-lg relative">',
    '<div className="mb-10 ml-10 bg-white/5 p-5 rounded-xl shadow-xl relative group hover:bg-white/10 hover:scale-[1.02] hover:shadow-2xl hover:shadow-teal-500/20 transition-all duration-300">',
    content
)

# Replace arrow indicators with dots for Education section (between lines 213-246)
content = re.sub(
    r'<div className="absolute -left-4 top-1/2 transform -translate-y-1/2 w-0 h-0 border-t-\[10px\] border-t-transparent border-b-\[10px\] border-b-transparent border-r-\[10px\] border-r-white/60"></div>',
    '<div className="absolute -left-[2.95rem] top-6 w-5 h-5 bg-gradient-to-br from-teal-400 to-cyan-500 rounded-full border-4 border-gray-900 group-hover:scale-125 group-hover:shadow-lg group-hover:shadow-teal-400/50 transition-all duration-300"></div>',
    content
)

# Replace smaller arrow indicators with smaller dots for Featured section
content = re.sub(
    r'<div className="absolute -left-4 top-1/2 transform -translate-y-1/2 w-0 h-0 border-t-\[8px\] border-t-transparent border-b-\[8px\] border-b-transparent border-r-\[8px\] border-r-white/60"></div>',
    '<div className="absolute -left-[2.95rem] top-5 w-4 h-4 bg-gradient-to-br from-teal-400 to-cyan-500 rounded-full border-4 border-gray-900 group-hover:scale-125 group-hover:shadow-lg group-hover:shadow-teal-400/50 transition-all duration-300"></div>',
    content
)

# Update text styles in Education section
content = re.sub(
    r'<h3 className="text-xl font-semibold font-\[Lora\]">',
    '<h3 className="text-lg font-bold font-[Lora] text-teal-300 mb-2">',
    content
)

content = re.sub(
    r'<p className="italic mb-2 text-sm">',
    '<p className="text-sm text-teal-400/80 font-semibold mb-3">',
    content
)

# Update Featured link style
content = re.sub(
    r'className="text-teal-300 hover:text-teal-200 underline text-sm font-semibold"',
    'className="text-teal-300 hover:text-teal-200 underline text-base font-bold font-[Lora] block mb-2 transition-colors duration-200"',
    content
)

# Write the updated content
with open('src/App.jsx', 'w') as f:
    f.write(content)

print("Timeline sections updated successfully!")
