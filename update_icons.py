import re

# Read the file
with open('src/App.jsx', 'r') as f:
    content = f.read()

# Update Featured section dots to planets
content = re.sub(
    r'<div className="absolute -left-\[2\.95rem\] top-5 w-4 h-4 bg-gradient-to-br from-teal-400 to-cyan-500 rounded-full border-4 border-gray-900 group-hover:scale-125 group-hover:shadow-lg group-hover:shadow-teal-400/50 transition-all duration-300"></div>',
    '''<div className="timeline-planet-container">
                        <div className="timeline-planet-orbit"></div>
                        <div className="timeline-planet"></div>
                      </div>''',
    content
)

# Update Featured shadow colors to purple
content = re.sub(
    r'(Featured.*?)<div className="mb-8 ml-2 bg-white/5 p-4 rounded-xl shadow-xl relative group hover:bg-white/10 hover:scale-\[1\.02\] hover:shadow-2xl hover:shadow-teal-500/20',
    r'\1<div className="mb-8 ml-2 bg-white/5 p-4 rounded-xl shadow-xl relative group hover:bg-white/10 hover:scale-[1.02] hover:shadow-2xl hover:shadow-purple-500/20',
    content,
    flags=re.DOTALL
)

# Update link colors in Featured to purple
content = re.sub(
    r'(<!-- .*?Highlights -->.*?className="text-teal-300 hover:text-teal-200)',
    lambda m: m.group(0).replace('text-teal-300 hover:text-teal-200', 'text-purple-300 hover:text-purple-200'),
    content,
    flags=re.DOTALL
)

# Update text colors in Featured to purple
content = re.sub(
    r'(<h2 className="text-2xl font-bold font-\[Lora\] mb-8 text-center text-white">Featured</h2>.*?)(text-teal-400/70)',
    lambda m: m.group(0).replace('text-teal-400/70', 'text-purple-400/70'),
    content,
    flags=re.DOTALL
)

# Write the updated content
with open('src/App.jsx', 'w') as f:
    f.write(content)

print("Featured section updated with planets!")
