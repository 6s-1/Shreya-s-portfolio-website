#!/bin/bash

# Update Education section title
sed -i '' 's/<h2 className="text-2xl font-bold font-\[Lora\] mb-8 text-center">Education<\/h2>/<h2 className="text-3xl font-bold font-[Lora] mb-10 text-center bg-gradient-to-r from-teal-400 to-cyan-300 bg-clip-text text-transparent">Education<\/h2>/' src/App.jsx

# Update Featured section title
sed -i '' 's/<h2 className="text-2xl font-bold font-\[Lora\] mb-8 text-center">Featured<\/h2>/<h2 className="text-3xl font-bold font-[Lora] mb-10 text-center bg-gradient-to-r from-teal-400 to-cyan-300 bg-clip-text text-transparent">Featured<\/h2>/' src/App.jsx

# Update Education timeline borders
sed -i '' 's/border-l-4 border-white\/60/border-l-2 border-teal-400\/40 ml-2/g' src/App.jsx

# Update blue links to teal
sed -i '' 's/text-blue-400 hover:text-blue-300/text-teal-300 hover:text-teal-200/g' src/App.jsx
