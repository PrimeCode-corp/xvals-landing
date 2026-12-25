# Módulo home

Landing pública de XVals en `/`. Se conservan el escenario de ancho completo, la navegación original y los recursos de marca. `fondoInspo4.webp` cubre la página y el lienzo de `html`/`body`, incluido cualquier espacio fuera del hero.

## Composición

Los telones se mantienen en los extremos, sin deformaciones; los arreglos florales se reconstruyen con `copa.webp` y `rosas1.webp` a `rosas3.webp`. Cinco capas de nubes se concentran arriba y cerca de los telones. La corona `corona12-texturizada.webp` ocupa la parte superior central, con proporciones naturales y ancho adaptable a escritorio, tablet y móvil, reducido un 25 % respecto de la versión anterior. Las versiones texturizadas 10, 12 y 13, con terciopelo burdeos y oro envejecido sobre fondo transparente, están en `public/images`; los PNG maestros y los prompts de generación están en `output/imagegen`. El encabezado «Tus quince a tu ritmo» queda disponible para lectores de pantalla. Jost se mantiene para navegación e interfaz. La corona conserva sus reflejos enmascarados y movimientos moderados.

La escena recupera su distribución anterior: altura amplia en escritorio y proporciones específicas para tablet y móvil, sin limitar la portada a una sola pantalla. `CrownAura` rodea la corona con filigranas finas, halos dorados y rosados, ondas de luz y partículas que se alejan suavemente de las letras. GSAP coordina la aparición y los ciclos de luz con la entrada de la escena; los efectos se pausan al ocultar la pestaña o salir del viewport y se limpian al desmontar. Con movimiento reducido se conservan los detalles estáticos y no se activan las ondas ni las animaciones.

## Carrusel sobre una cuerda fija

`SuspendedPhotos` repite las tres imágenes originales en nueve marcos. Hay una sola imagen de cuerda continua; ni la cuerda ni sus extremos recorren la pantalla. Los destinos de navegación están en anclas estáticas, independientes de las fotos móviles. No hay ampliación, botones en las imágenes ni lightbox.

`useRopeCarousel` desplaza las fotografías con GSAP a velocidad constante y recicla cada marco cuando está completamente fuera del viewport. Cada gancho sigue el perfil real de la cuerda, interpolado desde `constants/rope-profile.ts`, mediante las variables `--anchor-x` y `--rope-y`. Los anchos y la separación se adaptan al tamaño de pantalla. El contexto registra los estilos originales antes de los quickSetters para restaurarlos correctamente.

El recorrido completo se pausa exclusivamente al entrar el puntero sobre el área de una imagen y continúa al salir. Los marcos blancos, la cuerda y los huecos no pausan el carrusel. No se pausa por eventos táctiles. También se pausa al ocultar la pestaña o al salir del viewport. En movimiento reducido sólo se muestran tres fotos estáticas y se ocultan las repeticiones decorativas, que además quedan fuera del árbol accesible.

`useTheatreMotion` conserva la entrada cinematográfica, el parallax, el reflejo de la corona y el balanceo desde el gancho. Los movimientos de entrada y scroll se aplican al conjunto completo para no separar las pinzas de la cuerda. GSAP MatchMedia limpia animaciones y listeners al desmontar o cambiar preferencias.

## Verificación

Los tests comprueban navegación, tres fuentes de fotografías, copias decorativas, movimiento reducido, pausa exclusiva sobre imágenes y limpieza de GSAP/ScrollTriggers. `output/playwright/check-carousel.cjs` valida recorrido/pausa/reanudación, conexiones de los ganchos, fondo global y geometría responsive; guarda capturas y registros en `output/playwright/`.

API pública: `HomePage`.
