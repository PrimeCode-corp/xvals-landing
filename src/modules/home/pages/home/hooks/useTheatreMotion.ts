import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLayoutEffect, useRef } from 'react'

// A pendulum released from rest, with damping and zero residual displacement.
const settleEase = (t: number) =>
  t === 1
    ? 1
    : 1 -
      Math.exp(-6 * t) *
        (Math.cos(4 * Math.PI * t) + (6 / (4 * Math.PI)) * Math.sin(4 * Math.PI * t))

export function useTheatreMotion() {
  const pageRef = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const page = pageRef.current
    if (!page || typeof window.matchMedia !== 'function') return
    gsap.registerPlugin(ScrollTrigger)
    const media = gsap.matchMedia(page)
    media.add(
      {
        motion: '(prefers-reduced-motion: no-preference)',
        desktop: '(min-width: 1024px)',
        fine: '(hover: hover) and (pointer: fine)',
      },
      (context) => {
        if (!context.conditions?.motion) return
        const desktop = !!context.conditions.desktop
        const fine = !!context.conditions.fine
        const scene = page.querySelector<HTMLElement>('.theatre-scene')!
        const cards = Array.from(page.querySelectorAll<HTMLElement>('.hanging-polaroid'))
        const rigs = Array.from(page.querySelectorAll<HTMLElement>('.suspended-gallery'))
        const listeners: Array<() => void> = []
        const ambient: gsap.core.Animation[] = []
        let introduced = false
        let inView = true

        const sync = () => {
          const paused = !introduced || !inView || document.hidden
          ambient.forEach((animation) => animation.paused(paused))
          intro.paused(document.hidden)
        }
        const intro = gsap.timeline({
          defaults: { ease: 'power2.out' },
          onComplete: () => {
            introduced = true
            sync()
          },
        })
        intro
          .from('.theatre-paper', { opacity: 0, duration: 1.1 }, 0)
          .from('.theatre-curtain-left', { xPercent: 85, duration: 2.2, ease: 'power2.inOut' }, 0.1)
          .from(
            '.theatre-curtain-right',
            { xPercent: -85, duration: 2.2, ease: 'power2.inOut' },
            0.1,
          )
          .from(
            '.scene-layer[class*="theatre-cloud"]',
            { opacity: 0, y: 18, duration: 1.6, stagger: 0.12 },
            0.45,
          )
          .from(
            '.theatre-flower-left, .theatre-flower-right',
            { opacity: 0, y: 28, duration: 1.4, stagger: 0.12 },
            0.65,
          )
          .from(
            '.theatre-crown',
            {
              opacity: 0,
              y: 26,
              scale: 0.89,
              rotationX: 9,
              duration: 1.7,
              transformPerspective: 1000,
            },
            1.1,
          )
          .from('.rope-assembly', { opacity: 0, duration: 0.7, stagger: 0.15 }, 1.8)
          .from(rigs, { opacity: 0, y: 16, duration: 1, stagger: 0.16 }, 1.9)
          .from(cards, { opacity: 0, duration: 0.9, stagger: 0.16 }, 2)
          .fromTo(
            '.crown-sheen',
            { xPercent: -100, opacity: 0 },
            { xPercent: 100, opacity: 0.75, duration: 1.7, ease: 'sine.inOut' },
            2,
          )
          .set('.crown-sheen', { opacity: 0 }, 3.7)
          .from('.crown-atmosphere', { opacity: 0, duration: 1.6 }, 1.3)
          .from(
            '.crown-flourish',
            { strokeDasharray: 1, strokeDashoffset: 1, duration: 2.2, stagger: 0.12 },
            1.5,
          )
        cards.forEach((card, index) => {
          intro.fromTo(
            card,
            { '--settle': `${index % 2 ? -7 : 7}deg` },
            { '--settle': '0deg', duration: 2, ease: settleEase },
            2 + index * 0.16,
          )
          ambient.push(
            gsap.fromTo(
              card,
              { '--sway': '-.35deg' },
              {
                '--sway': '.35deg',
                duration: 3.8 + index * 0.85,
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut',
                paused: true,
                immediateRender: false,
              },
            ),
          )
          const hover = gsap.timeline({ paused: true }).to(card, {
            '--hover-turn': `${index % 2 ? -1.5 : 1.5}deg`,
            '--card-scale': 1.035,
            '--pitch': '-3deg',
            duration: 0.8,
            ease: settleEase,
          })
          const enter = (event: PointerEvent) => {
            if (fine && event.pointerType !== 'touch') hover.play()
          }
          const leave = () => hover.reverse()
          card.addEventListener('pointerenter', enter)
          card.addEventListener('pointerleave', leave)
          listeners.push(() => {
            card.removeEventListener('pointerenter', enter)
            card.removeEventListener('pointerleave', leave)
          })
        })
        ambient.push(
          gsap.to('.crown-float', {
            y: -5,
            rotationZ: 0.25,
            duration: 4.8,
            ease: 'sine.inOut',
            repeat: -1,
            yoyo: true,
            paused: true,
          }),
        )
        page.querySelectorAll('.crown-halo').forEach((halo, index) => {
          ambient.push(
            gsap.to(halo, {
              scale: 1.12 + index * 0.06,
              opacity: index ? 0.8 : 1,
              duration: 4.6 + index * 1.2,
              repeat: -1,
              yoyo: true,
              ease: 'sine.inOut',
              paused: true,
            }),
          )
        })
        page.querySelectorAll('.crown-light-wave').forEach((wave, index) => {
          ambient.push(
            gsap
              .timeline({ paused: true, repeat: -1, repeatDelay: 3, delay: index * 3.4 })
              .fromTo(
                wave,
                { scale: 0.72, opacity: 0 },
                { scale: 0.92, opacity: 0.28, duration: 1.8, ease: 'sine.out' },
              )
              .to(wave, { scale: 1.2, opacity: 0, duration: 3.8, ease: 'sine.out' }),
          )
        })
        page.querySelectorAll<HTMLElement>('.crown-light').forEach((light, index) => {
          // Percent positions adapt to the logo; only transforms and opacity animate.
          const driftX = (Number(light.dataset.lightX) - 50) * 0.65
          const driftY = (Number(light.dataset.lightY) - 38) * 0.6
          ambient.push(
            gsap
              .timeline({
                paused: true,
                repeat: -1,
                repeatDelay: 1.2 + (index % 3) * 0.8,
                delay: (index % 6) * 0.65,
              })
              .fromTo(
                light,
                { x: -driftX, y: -driftY, scale: 0.3, opacity: 0 },
                { x: 0, y: 0, scale: 1, opacity: 0.9, duration: 2.5, ease: 'sine.out' },
              )
              .to(light, {
                x: driftX * 0.35,
                y: driftY * 0.35,
                opacity: 0,
                scale: 0.45,
                duration: 2,
                ease: 'sine.inOut',
              }),
          )
        })
        page
          .querySelectorAll<HTMLElement>('[class*="theatre-cloud"] .layer-art')
          .forEach((cloud, index) => {
            ambient.push(
              gsap.to(cloud, {
                x: 8 + index * 3,
                y: -5,
                duration: 8 + index * 2,
                ease: 'sine.inOut',
                repeat: -1,
                yoyo: true,
                paused: true,
              }),
            )
          })
        const sheen = gsap
          .timeline({ paused: true, repeat: -1, repeatDelay: 13, delay: 9 })
          .fromTo(
            '.crown-sheen',
            { xPercent: -100, opacity: 0 },
            {
              xPercent: 100,
              opacity: 0.55,
              duration: 2,
              ease: 'sine.inOut',
              immediateRender: false,
            },
          )
          .set('.crown-sheen', { opacity: 0 })
        ambient.push(sheen)
        page.querySelectorAll('.crown-glint').forEach((glint, index) => {
          const twinkle = gsap
            .timeline({
              paused: true,
              repeat: -1,
              repeatDelay: 7 + index * 3,
              delay: 2 + index * 3,
            })
            .to(glint, { opacity: 0.9, scale: 1.08, duration: 0.5, ease: 'sine.out' })
            .to(glint, { opacity: 0, scale: 0.8, duration: 0.9, ease: 'sine.in' })
          ambient.push(twinkle)
        })
        ScrollTrigger.create({
          trigger: scene,
          start: 'top bottom',
          end: 'bottom top',
          onToggle: ({ isActive }) => {
            inView = isActive
            sync()
          },
        })
        page.querySelectorAll<HTMLElement>('.layer-scroll').forEach((layer) => {
          const depth = Math.abs(Number(layer.dataset.depth))
          if (layer.closest('.curtain-layer')) return
          gsap.to(layer, {
            y: -(desktop ? depth * 3 : depth),
            ease: 'none',
            scrollTrigger: { trigger: scene, start: 'top top', end: 'bottom top', scrub: 1.2 },
          })
        })
        gsap.to('.crown-scroll', {
          y: desktop ? -26 : -12,
          ease: 'none',
          scrollTrigger: { trigger: scene, start: 'top top', end: 'bottom top', scrub: 1.3 },
        })
        rigs.forEach((rig, index) => {
          gsap.to(rig.querySelector('.suspension-scroll'), {
            y: -10 - index * 6,
            ease: 'none',
            scrollTrigger: { trigger: scene, start: 'top top', end: 'bottom top', scrub: 1.5 },
          })
          if (!desktop) {
            gsap.from(rig.querySelector('.suspension-body'), {
              opacity: 0.25,
              duration: 1,
              scrollTrigger: { trigger: rig, start: 'top 94%', once: true },
            })
          }
        })
        if (fine) {
          const controls = Array.from(
            page.querySelectorAll<HTMLElement>('.layer-pointer:not(.curtain-pointer)'),
          ).map((layer) => ({
            depth: Number(layer.dataset.depth),
            x: gsap.quickTo(layer, 'x', { duration: 1.4, ease: 'power2.out' }),
            y: gsap.quickTo(layer, 'y', { duration: 1.4, ease: 'power2.out' }),
          }))
          const crown = page.querySelector('.crown-motion')!
          const crownX = gsap.quickTo(crown, 'rotationY', { duration: 1.5, ease: 'power2.out' })
          const crownY = gsap.quickTo(crown, 'rotationX', { duration: 1.5, ease: 'power2.out' })
          const move = (event: PointerEvent) => {
            if (event.pointerType === 'touch' || !inView || document.hidden) return
            const bounds = scene.getBoundingClientRect()
            const x = gsap.utils.clamp(
              -1,
              1,
              ((event.clientX - bounds.left) / bounds.width - 0.5) * 2,
            )
            const y = gsap.utils.clamp(
              -1,
              1,
              ((event.clientY - bounds.top) / Math.min(bounds.height, window.innerHeight) - 0.5) *
                2,
            )
            controls.forEach((control) => {
              control.x(x * control.depth * (desktop ? 0.7 : 0.35))
              control.y(y * control.depth * 0.35)
            })
            crownX(x * 3)
            crownY(-y * 2)
          }
          const reset = () => {
            controls.forEach((control) => {
              control.x(0)
              control.y(0)
            })
            crownX(0)
            crownY(0)
          }
          scene.addEventListener('pointermove', move, { passive: true })
          scene.addEventListener('pointerleave', reset)
          listeners.push(() => {
            scene.removeEventListener('pointermove', move)
            scene.removeEventListener('pointerleave', reset)
          })
        }
        document.addEventListener('visibilitychange', sync)

        return () => {
          listeners.forEach((remove) => remove())
          document.removeEventListener('visibilitychange', sync)
        }
      },
    )
    return () => media.revert()
  }, [])
  return pageRef
}
