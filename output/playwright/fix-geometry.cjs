const fs = require('fs')
const root = 'src/modules/home/pages/home/'
let s = fs
  .readFileSync(root + 'home.decorations.css', 'utf8')
  .replace('.602485', '.58581')
  .replace('.620185', '.604885')
  .replace('.57604', '.55654')
  .replace('.5958', '.57781')
  .replace('top:490px', 'top:calc(240px + 15vw)')
  .replace('14vw,235px', '12vw,225px')
  .replace('top:560px', 'top:528px')
fs.writeFileSync(root + 'home.decorations.css', s)
let t = fs
  .readFileSync(root + 'home.motion.test.tsx', 'utf8')
  .replace(
    "querySelectorAll('.photo-cord')).toHaveLength(3)",
    "querySelectorAll('.photo-cord')).toHaveLength(1)",
  )
  .replace("fireEvent.focus(card.querySelector('button')!)", 'fireEvent.pointerEnter(card)')
  .replace("const button = card.querySelector('button')!", 'const button = card')
  .replaceAll('fireEvent.focus(button)', 'fireEvent.pointerEnter(button)')
  .replace('reacciona al foco', 'reacciona al cursor')
t = t.replace(
  "expect(container.querySelectorAll('figcaption')).toHaveLength(0)",
  "expect(container.querySelectorAll('figcaption')).toHaveLength(0)\n    expect(container.querySelectorAll('dialog, .photo-open, .photo-zoom')).toHaveLength(0)",
)
fs.writeFileSync(root + 'home.motion.test.tsx', t)
