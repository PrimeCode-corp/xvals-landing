import { CrownAura } from './components/CrownAura'
import { SceneDecorations } from './components/SceneDecorations'
import { SuspendedPhotos } from './components/SuspendedPhotos'
import { homeStyles as styles } from './home.styles'
import { useTheatreMotion } from './hooks/useTheatreMotion'

import './home.decorations.css'
import './home.theatre.css'
import './home.crown.css'

export function HomePage() {
  const pageRef = useTheatreMotion()
  return (
    <div className={styles.page} id="inicio" ref={pageRef}>
      <div className="theatre-paper" aria-hidden="true" />
      <a className={styles.skipLink} href="#hero">
        Ir al contenido
      </a>
      <header className={styles.header}>
        <a className={styles.brand} href="#inicio" aria-label="XVals — Inicio">
          <img
            className={styles.logo}
            src="/images/brand/xvals-logo.png"
            width="550"
            height="205"
            alt="XVals, tus quince, a tu ritmo"
          />
        </a>
        <nav className={styles.navigation} aria-label="Navegación principal">
          <a className={styles.navLink} href="#la-noche">
            La noche
          </a>
          <a className={styles.navLink} href="#tu-sello">
            Tu sello
          </a>
          <a className={styles.chapterLink} href="#mi-capitulo-xv">
            Mi capítulo XV
          </a>
        </nav>
      </header>
      <main className={styles.main} id="hero" tabIndex={-1}>
        <section className={styles.scene} aria-labelledby="hero-title">
          <SceneDecorations />
          <h1 className="sr-only" id="hero-title">
            Tus quince a tu ritmo
          </h1>
          <div className="theatre-crown" id="tu-sello">
            <div className="crown-scroll">
              <div className="crown-motion">
                <div className="crown-float">
                  <CrownAura />
                  <img
                    className="crown-image"
                    src="/images/corona12-texturizada.webp"
                    width="1672"
                    height="941"
                    alt="Tus quince a tu Ritmo"
                    fetchPriority="high"
                  />
                  <div className="crown-metal" aria-hidden="true">
                    <div className="crown-sheen" />
                    <div className="crown-glint crown-glint-one" />
                    <div className="crown-glint crown-glint-two" />
                    <div className="crown-glint crown-glint-three" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <SuspendedPhotos />
        </section>
      </main>
    </div>
  )
}
