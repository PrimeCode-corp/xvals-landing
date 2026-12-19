# Módulo home

Landing pública de XVals en `/`. Se conservan el escenario de ancho completo, la navegación original y los recursos de marca. `fondoInspo4.webp` cubre la página y el lienzo de `html`/`body`, incluido cualquier espacio fuera del hero.

## Composición

Los telones se mantienen en los extremos, sin deformaciones; los arreglos florales se reconstruyen con `copa.webp` y `rosas1.webp` a `rosas3.webp`. Cinco capas de nubes se concentran arriba, detrás de la frase y cerca de los telones. El texto «Los cuentos más hermosos los cuentas tú» usa Cormorant Garamond Italic, color ciruela, composición centrada en dos líneas y tamaños específicos para móvil. Jost se mantiene para navegación e interfaz. La corona conserva sus reflejos enmascarados y movimientos moderados.

## Carrusel sobre una cuerda fija

`SuspendedPhotos` repite las tres imágenes originales en nueve marcos. Hay una sola imagen de cuerda continua; ni la cuerda ni sus extremos recorren la pantalla. Los destinos de navegación están en anclas estáticas, independientes de las fotos móviles. No hay ampliación, botones en las imágenes ni lightbox.

`useRopeCarousel` desplaza las fotografías con GSAP a velocidad constante y recicla cada marco cuando está completamente fuera del viewport. Cada gancho sigue el perfil real de la cuerda, interpolado desde `constants/rope-profile.ts`, mediante las variables `--anchor-x` y `--rope-y`. Los anchos y la separación se adaptan al tamaño de pantalla. El contexto registra los estilos originales antes de los quickSetters para restaurarlos correctamente.

El recorrido completo se pausa exclusivamente al entrar el puntero sobre el área de una imagen y continúa al salir. Los marcos blancos, la cuerda y los huecos no pausan el carrusel. No se pausa por eventos táctiles. También se pausa al ocultar la pestaña o al salir del viewport. En movimiento reducido sólo se muestran tres fotos estáticas y se ocultan las repeticiones decorativas, que además quedan fuera del árbol accesible.

`useTheatreMotion` conserva la entrada cinematográfica, el parallax, el reflejo de la corona y el balanceo desde el gancho. Los movimientos de entrada y scroll se aplican al conjunto completo para no separar las pinzas de la cuerda. GSAP MatchMedia limpia animaciones y listeners al desmontar o cambiar preferencias.

## Verificación

Los tests comprueban navegación, tres fuentes de fotografías, copias decorativas, movimiento reducido, pausa exclusiva sobre imágenes y limpieza de GSAP/ScrollTriggers. `output/playwright/check-carousel.cjs` valida recorrido/pausa/reanudación, conexiones de los ganchos, fondo global y geometría responsive; guarda capturas y registros en `output/playwright/`.

API pública: `HomePage`.
