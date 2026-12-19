const fs = require('fs')
const root = 'src/modules/home/pages/home/'
fs.writeFileSync(
  root + 'components/SuspendedPhotos.tsx',
  `import { PHOTOS } from '../constants/photos'

export function SuspendedPhotos() {
  return <div className="suspended-gallery" aria-label="Fotografías de la celebración">
    <div className="suspension-scroll"><div className="suspension-body">
      <div className="rope-assembly" aria-hidden="true"><img className="photo-cord" src="/images/Cuerda de yute natural.png" width="2145" height="733" alt="" draggable={false} /></div>
      {PHOTOS.map(photo=><figure className={'hanging-polaroid suspension-'+photo.id} id={photo.anchor} key={photo.id} data-photo={photo.id}>
        <span className="wooden-photo-clip" aria-hidden="true"><i className="clip-pivot" /></span>
        <img className="photo-image" src={photo.src} width={photo.width} height={photo.height} alt={photo.alt} decoding="async" draggable={false} />
      </figure>)}
    </div></div>
  </div>
}
`,
)
let s = fs.readFileSync(root + 'hooks/useTheatreMotion.ts', 'utf8')
s = s.replace(
  "const rigs = Array.from(page.querySelectorAll<HTMLElement>('.suspension-rig'))",
  "const rigs = Array.from(page.querySelectorAll<HTMLElement>('.suspended-gallery'))",
)
s = s.replace("        const dialog = page.querySelector('dialog')", '')
s = s.replace(' || !!dialog?.open', '').replace(' || dialog?.open', '')
s = s.replace(/scaleX: 1.15, /g, '')
const start = s.indexOf('          const button = card.querySelector')
const end = s.indexOf('\n        })', start)
s =
  s.slice(0, start) +
  `          const enter = (event: PointerEvent) => { if (fine && event.pointerType !== 'touch') hover.play() }
          const leave = () => hover.reverse()
          card.addEventListener('pointerenter', enter)
          card.addEventListener('pointerleave', leave)
          listeners.push(() => { card.removeEventListener('pointerenter', enter); card.removeEventListener('pointerleave', leave) })` +
  s.slice(end)
s = s
  .replace(/        dialog\?\.addEventListener\('toggle', sync\)/g, '')
  .replace(/          dialog\?\.removeEventListener\('toggle', sync\)/g, '')
s = s.replace("'.layer-pointer, .suspension-body'", "'.layer-pointer'")
// Keep curtains anchored to the viewport even while the other layers react.
s = s.replace(
  'const depth = Math.abs(Number(layer.dataset.depth))',
  "const depth = Math.abs(Number(layer.dataset.depth))\n          if (layer.closest('.curtain-layer')) return",
)
s = s.replace(
  "page.querySelectorAll<HTMLElement>('.layer-pointer')",
  "page.querySelectorAll<HTMLElement>('.layer-pointer:not(.curtain-pointer)')",
)
fs.writeFileSync(root + 'hooks/useTheatreMotion.ts', s)
// Keep the existing wooden clip artwork, replace only suspension geometry.
let css = fs.readFileSync(root + 'home.decorations.css', 'utf8')
const clip = css.slice(
  css.indexOf('.wooden-photo-clip {'),
  css.indexOf('@media (max-width: 1023px)'),
)
fs.writeFileSync(
  root + 'home.decorations.css',
  `/* Shared rope. Hook heights follow the sampled pixels of the original PNG. */
.suspended-gallery { --rope-height:160px; position:absolute; z-index:12; top:490px; left:0; width:100%; height:340px; pointer-events:none; }
.suspension-scroll,.suspension-body { position:relative; width:100%; height:100%; }
.rope-assembly { position:absolute; top:0; left:0; width:100%; height:var(--rope-height); }
.photo-cord { display:block; width:100%; height:100%; object-fit:fill; }
.hanging-polaroid { --sway:0deg; --settle:0deg; --hover-turn:0deg; --card-scale:1; --pitch:0deg; position:absolute; top:calc(var(--rope-y) * var(--rope-height) + 8px); left:var(--anchor-x); width:clamp(150px,15vw,260px); margin:0; padding:8px 8px 24px; background:#fffcf6; box-shadow:2px 7px 8px #4a1d3f0d,6px 20px 26px #4a1d3f22; transform:translateX(-50%) rotate(calc(var(--angle) + var(--sway) + var(--settle) + var(--hover-turn))) perspective(950px) rotateX(var(--pitch)) scale(var(--card-scale)); transform-origin:50% -8px; pointer-events:auto; }
.suspension-night { --anchor-x:21%; --rope-y:.602485; --angle:-4deg; }
.suspension-portrait { --anchor-x:50%; --rope-y:.71952; --angle:2deg; width:clamp(145px,14vw,235px); }
.suspension-petals { --anchor-x:79%; --rope-y:.620185; --angle:-3deg; }
.photo-image { display:block; width:100%; height:auto; user-select:none; }
.suspension-night .photo-image { aspect-ratio:4/3; object-fit:cover; }
.suspension-portrait .photo-image { aspect-ratio:3/4; object-fit:cover; }
` +
    clip +
    `
@media (max-width:1023px) { .suspended-gallery { top:calc(195px + 34vw); --rope-height:120px; } .hanging-polaroid { width:21vw; } .suspension-portrait { width:19vw; } }
@media (max-width:640px) { .suspended-gallery { top:calc(160px + 43vw); --rope-height:85px; height:210px; } .hanging-polaroid { width:25vw; padding:4px 4px 14px; } .suspension-portrait { width:24vw; } .suspension-night { --anchor-x:18%; --rope-y:.57604; } .suspension-petals { --anchor-x:82%; --rope-y:.5958; } .wooden-photo-clip { width:9px; } }
`,
)
// Remove obsolete modal CSS, keep crown and existing visual treatment.
css = fs.readFileSync(root + 'home.theatre.css', 'utf8')
css = css.replace(/\.photo-dialog[^}]*\}/g, '')
fs.writeFileSync(root + 'home.theatre.css', css)
