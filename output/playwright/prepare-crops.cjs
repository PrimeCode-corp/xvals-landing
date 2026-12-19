const fs = require('fs')
let s = fs.readFileSync('output/playwright/optimize.cjs', 'utf8')
s = s.replace(
  /const sources = .*?;/,
  "const sources = [['cortinaRosa1.webp',600],['cortinaRosa1.1.webp',600],['copa.webp',500],['rosas1.webp',500],['rosas2.webp',500],['rosas3.webp',500]];",
)
s = s.replace(
  "const canvas = document.createElement('canvas'); canvas.width=width; canvas.height=Math.round(img.naturalHeight*width/img.naturalWidth);\n      canvas.getContext('2d').drawImage(img,0,0,canvas.width,canvas.height);",
  "const rect=name==='cortinaRosa1.webp'?[200,26,568,1112]:name==='cortinaRosa1.1.webp'?[110,58,536,1048]:[0,0,img.naturalWidth,img.naturalHeight]; const canvas=document.createElement('canvas'); canvas.width=width; canvas.height=Math.round(rect[3]*width/rect[2]); canvas.getContext('2d').drawImage(img,...rect,0,0,canvas.width,canvas.height);",
)
fs.writeFileSync('output/playwright/optimize-corrections.cjs', s)
