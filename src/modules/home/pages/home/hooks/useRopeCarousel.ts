import gsap from 'gsap'
import { useLayoutEffect, useRef } from 'react'

import { getRopeHeight } from '../constants/rope-profile'

export function useRopeCarousel() {
  const galleryRef = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const gallery = galleryRef.current
    if (!gallery || typeof window.matchMedia !== 'function') return
    const media = gsap.matchMedia(gallery)
    media.add(
      { motion: '(prefers-reduced-motion: no-preference)', mobile: '(max-width: 640px)' },
      (context) => {
        if (!context.conditions?.motion) return
        const cards = Array.from(gallery.querySelectorAll<HTMLElement>('.hanging-polaroid'))
        const spacing = context.conditions.mobile ? 32 : 24
        const cycleLength = cards.length * spacing
        const wrap = gsap.utils.wrap(-40, cycleLength - 40)
        const hovered = new Set<HTMLImageElement>()
        let visible = true
        const travel = { distance: 0 }
        gallery.dataset.carouselActive = 'true'
        const setters = cards.map((card) => {
          const style = getComputedStyle(card)
          // Register the starting styles in the context before using quickSetter.
          gsap.set(card, {
            '--anchor-x': style.getPropertyValue('--anchor-x'),
            '--rope-y': style.getPropertyValue('--rope-y'),
          })
          return { x: gsap.quickSetter(card, '--anchor-x'), y: gsap.quickSetter(card, '--rope-y') }
        })
        const render = () =>
          setters.forEach((set, index) => {
            const x = wrap(14 + index * spacing - travel.distance)
            set.x(`${x}%`)
            set.y(getRopeHeight(x))
          })
        render()
        const carousel = gsap.to(travel, {
          distance: cycleLength,
          duration: cycleLength / 2,
          repeat: -1,
          ease: 'none',
          onUpdate: render,
        })
        const sync = () => carousel.paused(document.hidden || !visible || hovered.size > 0)
        const removeListeners: Array<() => void> = []
        cards.forEach((card) => {
          const image = card.querySelector<HTMLImageElement>('.photo-image')!
          const enter = (event: PointerEvent) => {
            if (event.pointerType === 'touch') return
            hovered.add(image)
            sync()
          }
          const leave = () => {
            hovered.delete(image)
            sync()
          }
          image.addEventListener('pointerenter', enter, { passive: true })
          image.addEventListener('pointerleave', leave, { passive: true })
          image.addEventListener('pointercancel', leave, { passive: true })
          removeListeners.push(() => {
            image.removeEventListener('pointerenter', enter)
            image.removeEventListener('pointerleave', leave)
            image.removeEventListener('pointercancel', leave)
          })
        })
        const observer =
          typeof IntersectionObserver === 'function'
            ? new IntersectionObserver(([entry]) => {
                visible = entry.isIntersecting
                sync()
              })
            : null
        observer?.observe(gallery)
        document.addEventListener('visibilitychange', sync)
        sync()
        return () => {
          observer?.disconnect()
          document.removeEventListener('visibilitychange', sync)
          removeListeners.forEach((remove) => remove())
          hovered.clear()
          delete gallery.dataset.carouselActive
        }
      },
    )
    return () => media.revert()
  }, [])
  return galleryRef
}
