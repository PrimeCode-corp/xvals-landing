import { fireEvent, waitFor } from '@testing-library/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { renderWithProviders } from '@/test/render'

import { HomePage } from './home'

function motionPreference(allowed: boolean) {
  vi.stubGlobal(
    'matchMedia',
    vi.fn((query: string) => ({
      media: query,
      matches:
        allowed &&
        [
          '(prefers-reduced-motion: no-preference)',
          '(min-width: 1024px)',
          '(hover: hover) and (pointer: fine)',
        ].includes(query),
      addListener: vi.fn(),
      removeListener: vi.fn(),
    })),
  )
}
afterEach(() => {
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

describe('Escena de XVals', () => {
  it('repite sólo las tres fotografías originales sin leyendas y conserva la navegación', () => {
    motionPreference(false)
    const { container } = renderWithProviders(<HomePage />)
    const photos = Array.from(container.querySelectorAll<HTMLImageElement>('.photo-image'))
    expect(photos).toHaveLength(9)
    expect(new Set(photos.map((photo) => photo.src)).size).toBe(3)
    expect(container.querySelectorAll('figcaption')).toHaveLength(0)
    expect(container.querySelectorAll('dialog, .photo-open, .photo-zoom')).toHaveLength(0)
    expect(container.querySelectorAll('nav a')).toHaveLength(3)
    for (const link of container.querySelectorAll<HTMLAnchorElement>('nav a'))
      expect(container.querySelector(link.hash)).not.toBeNull()
    expect(container.querySelectorAll('.photo-cord')).toHaveLength(1)
    expect(container.querySelectorAll('.wooden-photo-clip')).toHaveLength(9)
  })
  it('respeta movimiento reducido sin ocultar imágenes ni activar efectos al enfocar', () => {
    motionPreference(false)
    const { container } = renderWithProviders(<HomePage />)
    const card = container.querySelector<HTMLElement>('.hanging-polaroid')!
    fireEvent.pointerEnter(card)
    expect(gsap.getTweensOf(card)).toHaveLength(0)
    expect(card.style.opacity).toBe('')
    expect(card.style.getPropertyValue('--card-scale')).toBe('')
    expect(container.querySelector<HTMLElement>('.theatre-crown')!.style.opacity).toBe('')
    const light = container.querySelector<HTMLElement>('.crown-light')!
    expect(gsap.getTweensOf(light)).toHaveLength(0)
    expect(light.style.opacity).toBe('')
    expect(container.querySelector('.crown-atmosphere')).toHaveAttribute('aria-hidden', 'true')
    expect(container.querySelector('.suspended-gallery')).not.toHaveAttribute(
      'data-carousel-active',
    )
  })
  it('pausa el recorrido sólo sobre la imagen y lo reanuda al salir', async () => {
    motionPreference(true)
    vi.spyOn(document, 'hidden', 'get').mockReturnValue(false)
    const { container, unmount } = renderWithProviders(<HomePage />)
    const card = container.querySelector<HTMLElement>('.hanging-polaroid')!
    const image = card.querySelector('img')!
    const position = () => card.style.getPropertyValue('--anchor-x')
    const before = position()
    fireEvent.pointerEnter(card)
    await waitFor(() => expect(position()).not.toBe(before))
    fireEvent.pointerEnter(image)
    const paused = position()
    await new Promise((resolve) => setTimeout(resolve, 90))
    expect(position()).toBe(paused)
    fireEvent.pointerLeave(image)
    await waitFor(() => expect(position()).not.toBe(paused))
    unmount()
    expect(card.style.getPropertyValue('--anchor-x')).toBe('')
  })
  it('reacciona al cursor y limpia animaciones, ScrollTriggers y eventos al desmontar', async () => {
    motionPreference(true)
    const visibility = vi.spyOn(document, 'hidden', 'get').mockReturnValue(false)
    const initialTriggers = ScrollTrigger.getAll().length
    const { container, unmount } = renderWithProviders(<HomePage />)
    const card = container.querySelector<HTMLElement>('.hanging-polaroid')!
    const light = container.querySelector<HTMLElement>('.crown-light')!
    const halo = container.querySelector<HTMLElement>('.crown-halo')!
    const emitter = gsap.getTweensOf(light)[0].parent!
    const crown = container.querySelector<HTMLElement>('.theatre-crown')!
    expect(emitter.paused()).toBe(true)
    gsap.getTweensOf(crown)[0].parent!.progress(1)
    expect(emitter.paused()).toBe(false)
    visibility.mockReturnValue(true)
    fireEvent(document, new Event('visibilitychange'))
    expect(emitter.paused()).toBe(true)
    visibility.mockReturnValue(false)
    fireEvent(document, new Event('visibilitychange'))
    expect(emitter.paused()).toBe(false)
    const button = card
    fireEvent.pointerEnter(button)
    await waitFor(() =>
      expect(parseFloat(card.style.getPropertyValue('--card-scale'))).toBeGreaterThan(1),
    )
    unmount()
    expect(gsap.getTweensOf(card)).toHaveLength(0)
    expect(gsap.getTweensOf(light)).toHaveLength(0)
    expect(gsap.getTweensOf(halo)).toHaveLength(0)
    expect(light.style.opacity).toBe('')
    expect(ScrollTrigger.getAll()).toHaveLength(initialTriggers)
    expect(card.style.getPropertyValue('--card-scale')).toBe('')
    fireEvent.pointerEnter(button)
    expect(gsap.getTweensOf(card)).toHaveLength(0)
  })
})
