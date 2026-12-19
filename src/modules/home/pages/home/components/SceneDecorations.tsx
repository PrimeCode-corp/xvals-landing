const LAYERS = [
  { name: 'curtain-left', src: 'cortinaRosa1-600.webp', width: 600, height: 1175, depth: 8 },
  { name: 'curtain-right', src: 'cortinaRosa1.1-600.webp', width: 600, height: 1173, depth: -8 },
  { name: 'cloud-far', src: 'nubes3-1000.webp', width: 1000, height: 563, depth: 4 },
  { name: 'cloud-left', src: 'nubes3.1-640.webp', width: 640, height: 853, depth: 7 },
  { name: 'cloud-near', src: 'nubes3.2-700.webp', width: 700, height: 700, depth: 12 },
  { name: 'cloud-top-left', src: 'nubes3-1000.webp', width: 1000, height: 563, depth: 3 },
  { name: 'cloud-top-right', src: 'nubes3-1000.webp', width: 1000, height: 563, depth: 5 },
] as const

export function SceneDecorations() {
  return (
    <div className="scene-decorations" aria-hidden="true">
      {LAYERS.map((layer) => (
        <div className={`scene-layer theatre-${layer.name}`} key={layer.name} aria-hidden="true">
          <div
            className={
              layer.name.startsWith('curtain') ? 'layer-scroll curtain-layer' : 'layer-scroll'
            }
            data-depth={layer.depth}
          >
            <div
              className={
                layer.name.startsWith('curtain') ? 'layer-pointer curtain-pointer' : 'layer-pointer'
              }
              data-depth={layer.depth}
            >
              <img
                className="layer-art"
                src={`/images/optimized/${layer.src}`}
                width={layer.width}
                height={layer.height}
                alt=""
                decoding="async"
                draggable={false}
              />
            </div>
          </div>
        </div>
      ))}
      {['left', 'right'].map((side) => (
        <div key={side} className={'scene-layer theatre-flower-' + side}>
          <div className="layer-scroll" data-depth="6">
            <div className="layer-pointer" data-depth="4">
              <div className="floral-pieces">
                {['copa', 'rosas1', 'rosas2', 'rosas3'].map((piece) => (
                  <img
                    key={piece}
                    className={'floral-piece floral-' + piece}
                    src={'/images/optimized/' + piece + '-500.webp'}
                    width="500"
                    height="800"
                    alt=""
                    draggable={false}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
