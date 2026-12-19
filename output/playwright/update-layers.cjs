const fs = require('fs')
const p = 'src/modules/home/pages/home/components/SceneDecorations.tsx'
let s = fs.readFileSync(p, 'utf8')
s = s
  .replace(
    "src: 'cortinaRosa1-640.webp', width: 640, height: 853",
    "src: 'cortinaRosa1-600.webp', width: 600, height: 1175",
  )
  .replace(
    "src: 'cortinaRosa1.1-640.webp', width: 640, height: 853",
    "src: 'cortinaRosa1.1-600.webp', width: 600, height: 1173",
  )
s = s.replace(/  \{ name: 'flower-.*\n/g, '')
s = s.replace(
  'return LAYERS.map((layer) => (',
  'return <div className="scene-decorations" aria-hidden="true">{LAYERS.map((layer) => (',
)
s = s
  .replace(
    'className="layer-scroll" data-depth={layer.depth}',
    "className={layer.name.startsWith('curtain') ? 'layer-scroll curtain-layer' : 'layer-scroll'} data-depth={layer.depth}",
  )
  .replace(
    'className="layer-pointer" data-depth={layer.depth}',
    "className={layer.name.startsWith('curtain') ? 'layer-pointer curtain-pointer' : 'layer-pointer'} data-depth={layer.depth}",
  )
s = s.replace(
  '  ))',
  "  ))}{['left','right'].map(side=><div key={side} className={'scene-layer theatre-flower-'+side}><div className=\"layer-scroll\" data-depth=\"6\"><div className=\"layer-pointer\" data-depth=\"4\"><div className=\"floral-pieces\">{['copa','rosas1','rosas2','rosas3'].map(piece=><img key={piece} className={'floral-piece floral-'+piece} src={'/images/optimized/'+piece+'-500.webp'} width=\"500\" height=\"800\" alt=\"\" draggable={false}/>)}</div></div></div></div>)}</div>",
)
fs.writeFileSync(p, s)
