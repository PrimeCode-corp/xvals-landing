import { PHOTOS } from '../constants/photos'
import { useRopeCarousel } from '../hooks/useRopeCarousel'

const CAROUSEL_PHOTOS = Array.from({ length: 9 }, (_, index) => PHOTOS[index % PHOTOS.length])

export function SuspendedPhotos() {
  const carouselRef = useRopeCarousel()
  return (
    <div className="suspended-gallery" aria-label="Fotografías de la celebración" ref={carouselRef}>
      <span className="gallery-anchor" id="la-noche" />
      <span className="gallery-anchor" id="mi-capitulo-xv" />
      <span className="gallery-anchor" id="recuerdos" />
      <div className="suspension-scroll">
        <div className="suspension-body">
          <div className="rope-assembly" aria-hidden="true">
            <img
              className="photo-cord"
              src="/images/Cuerda de yute natural.png"
              width="2145"
              height="733"
              alt=""
              draggable={false}
            />
          </div>
          {CAROUSEL_PHOTOS.map((photo, index) => (
            <figure
              className={'hanging-polaroid suspension-' + photo.id}
              key={`${photo.id}-${index}`}
              data-photo={photo.id}
              data-copy={index >= 3 ? 'true' : undefined}
              aria-hidden={index >= 3 || undefined}
            >
              <span className="wooden-photo-clip" aria-hidden="true">
                <i className="clip-pivot" />
              </span>
              <img
                className="photo-image"
                src={photo.src}
                width={photo.width}
                height={photo.height}
                alt={index >= 3 ? '' : photo.alt}
                decoding="async"
                draggable={false}
              />
            </figure>
          ))}
        </div>
      </div>
    </div>
  )
}
