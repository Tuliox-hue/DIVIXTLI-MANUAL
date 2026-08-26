/* =========================================================
   DIVIXTLI · GUÍA RÁPIDA
   INTERACCIONES Y ANIMACIONES
========================================================= */


/* =========================================================
   ELEMENTOS PRINCIPALES
========================================================= */

const botonMenu =
  document.querySelector(
    ".boton-menu"
  );


const menu =
  document.querySelector(
    ".menu-principal"
  );


const enlacesMenu =
  document.querySelectorAll(
    ".menu-principal a"
  );


const volverArriba =
  document.querySelector(
    ".volver-arriba"
  );


const barraSuperior =
  document.querySelector(
    ".barra-superior"
  );


const barraProgreso =
  document.querySelector(
    ".progreso-pagina-barra"
  );


const elementosReflejo =
  document.querySelectorAll(
    "[data-reflejo]"
  );


const tarjetasGlass =
  document.querySelectorAll(
    ".tarjeta-glass"
  );


const seccionesAnimadas =
  document.querySelectorAll(
    ".seccion-animada"
  );



/* =========================================================
   MENÚ MÓVIL
========================================================= */

function cerrarMenu() {


  if (!botonMenu || !menu) {
    return;
  }


  botonMenu.setAttribute(
    "aria-expanded",
    "false"
  );


  menu.classList.remove(
    "abierto"
  );


  document.body.classList.remove(
    "menu-abierto"
  );


}



if (botonMenu && menu) {


  botonMenu.addEventListener(

    "click",

    () => {


      const abierto =

        botonMenu.getAttribute(
          "aria-expanded"
        )

        ===

        "true";


      botonMenu.setAttribute(

        "aria-expanded",

        String(!abierto)

      );


      menu.classList.toggle(

        "abierto",

        !abierto

      );


      document.body.classList.toggle(

        "menu-abierto",

        !abierto

      );


    }

  );


}



/* =========================================================
   NAVEGACIÓN SUAVE ENTRE APARTADOS
========================================================= */

function enfocarSeccion(
  seccion
) {


  if (!seccion) {
    return;
  }


  seccion.classList.remove(
    "en-foco"
  );


  /*
    Forzamos un reflow para que
    la animación pueda reiniciarse
    aunque se haya ejecutado antes.
  */

  void seccion.offsetWidth;


  seccion.classList.add(
    "en-foco"
  );


  clearTimeout(
    seccion.focusTimeout
  );


  seccion.focusTimeout =
    setTimeout(() => {


      seccion.classList.remove(
        "en-foco"
      );


    }, 1050);


}



function navegarASeccion(
  destino
) {


  if (!destino) {
    return;
  }


  cerrarMenu();


  destino.scrollIntoView({

    behavior:
      "smooth",

    block:
      "start"

  });


  /*
    Dejamos que comience el scroll
    y después lanzamos el efecto
    de entrada de la sección.
  */

  setTimeout(() => {

    enfocarSeccion(
      destino
    );

  }, 420);


}



document
  .querySelectorAll('a[href^="#"]')
  .forEach(enlace => {


    enlace.addEventListener(

      "click",

      evento => {


        const href =
          enlace.getAttribute(
            "href"
          );


        if (
          !href ||
          href === "#"
        ) {

          return;

        }


        const destino =
          document.querySelector(
            href
          );


        if (!destino) {
          return;
        }


        evento.preventDefault();


        navegarASeccion(
          destino
        );


        /*
          Actualizamos la URL sin
          provocar un salto inmediato.
        */

        if (
          history.pushState
        ) {


          history.pushState(

            null,
            "",
            href

          );


        }


      }

    );


  });



/* =========================================================
   ACORDEONES
========================================================= */

const acordeones =
  document.querySelectorAll(
    ".acordeon-item"
  );


acordeones.forEach(
  item => {


    const boton =
      item.querySelector(
        ".acordeon-boton"
      );


    const panel =
      item.querySelector(
        ".acordeon-panel"
      );


    if (
      !boton ||
      !panel
    ) {

      return;

    }


    boton.addEventListener(

      "click",

      () => {


        const abierto =

          boton.getAttribute(
            "aria-expanded"
          )

          ===

          "true";


        boton.setAttribute(

          "aria-expanded",

          String(!abierto)

        );


        panel.classList.toggle(

          "abierto",

          !abierto

        );


        activarReflejo(
          item
        );


      }

    );


  }
);



/* =========================================================
   REVEAL AL HACER SCROLL
========================================================= */

const elementosReveal =
  document.querySelectorAll(
    ".revelar"
  );


const observadorReveal =
  new IntersectionObserver(

    entradas => {


      entradas.forEach(
        entrada => {


          if (
            entrada.isIntersecting
          ) {


            entrada.target
              .classList
              .add(
                "visible"
              );


            observadorReveal
              .unobserve(
                entrada.target
              );


          }


        }
      );


    },

    {

      threshold:
        0.12,

      rootMargin:
        "0px 0px -45px 0px"

    }

  );


elementosReveal.forEach(
  elemento => {


    observadorReveal.observe(
      elemento
    );


  }
);



/* =========================================================
   REFLEJO LIQUID GLASS
========================================================= */

function activarReflejo(
  elemento
) {


  if (!elemento) {
    return;
  }


  /*
    Si todavía estaba corriendo,
    reiniciamos la animación.
  */

  elemento.classList.remove(
    "reflejo-activo"
  );


  void elemento.offsetWidth;


  elemento.classList.add(
    "reflejo-activo"
  );


  clearTimeout(
    elemento.reflectionTimeout
  );


  elemento.reflectionTimeout =
    setTimeout(() => {


      elemento.classList.remove(
        "reflejo-activo"
      );


    }, 1250);


}



elementosReflejo.forEach(
  elemento => {


    /*
      pointerdown funciona tanto con
      mouse como con pantalla táctil.
    */

    elemento.addEventListener(

      "pointerdown",

      () => {


        activarReflejo(
          elemento
        );


      },

      {
        passive:
          true
      }

    );


  }
);



/* =========================================================
   LUZ QUE SIGUE AL CURSOR
========================================================= */

tarjetasGlass.forEach(
  tarjeta => {


    tarjeta.addEventListener(

      "pointermove",

      evento => {


        /*
          En pantallas táctiles no hace falta
          perseguir el dedo constantemente.
        */

        if (
          evento.pointerType ===
          "touch"
        ) {

          return;

        }


        const rect =
          tarjeta.getBoundingClientRect();


        const x =

          evento.clientX
          -
          rect.left;


        const y =

          evento.clientY
          -
          rect.top;


        const porcentajeX =

          (
            x /
            rect.width
          )

          *
          100;


        const porcentajeY =

          (
            y /
            rect.height
          )

          *
          100;


        tarjeta.style.setProperty(

          "--mouse-x",

          `${porcentajeX}%`

        );


        tarjeta.style.setProperty(

          "--mouse-y",

          `${porcentajeY}%`

        );


      }

    );



    tarjeta.addEventListener(

      "pointerleave",

      () => {


        tarjeta.style.setProperty(

          "--mouse-x",

          "20%"

        );


        tarjeta.style.setProperty(

          "--mouse-y",

          "0%"

        );


      }

    );


  }
);



/* =========================================================
   BARRA DE PROGRESO
========================================================= */

function actualizarProgreso() {


  if (!barraProgreso) {
    return;
  }


  const scrollActual =

    window.scrollY

    ||

    document.documentElement
      .scrollTop;


  const alturaDocumento =

    document.documentElement
      .scrollHeight

    -

    window.innerHeight;


  let progreso =
    0;


  if (
    alturaDocumento >
    0
  ) {


    progreso =

      (
        scrollActual /
        alturaDocumento
      )

      *
      100;


  }


  progreso = Math.min(

    100,

    Math.max(
      0,
      progreso
    )

  );


  barraProgreso.style.width =

    `${progreso}%`;


}



/* =========================================================
   CABECERA COMPACTA
========================================================= */

function actualizarCabecera() {


  if (!barraSuperior) {
    return;
  }


  barraSuperior.classList.toggle(

    "compacta",

    window.scrollY >
    45

  );


}



/* =========================================================
   BOTÓN VOLVER ARRIBA
========================================================= */

function actualizarVolverArriba() {


  if (!volverArriba) {
    return;
  }


  volverArriba.classList.toggle(

    "visible",

    window.scrollY >
    650

  );


}



if (volverArriba) {


  volverArriba.addEventListener(

    "click",

    () => {


      activarReflejo(
        volverArriba
      );


      window.scrollTo({

        top:
          0,

        behavior:
          "smooth"

      });


      setTimeout(() => {


        const hero =
          document.querySelector(
            ".hero"
          );


        enfocarSeccion(
          hero
        );


      }, 350);


    }

  );


}



/* =========================================================
   SECCIÓN ACTIVA EN EL MENÚ
========================================================= */

const seccionesMenu =
  Array.from(
    enlacesMenu
  )

    .map(enlace => {


      const id =
        enlace.dataset.seccion;


      if (!id) {
        return null;
      }


      const seccion =
        document.getElementById(
          id
        );


      if (!seccion) {
        return null;
      }


      return {

        enlace,
        seccion

      };


    })

    .filter(Boolean);



function actualizarMenuActivo() {


  if (
    seccionesMenu.length ===
    0
  ) {

    return;

  }


  /*
    Usamos aproximadamente el 38 %
    de la ventana como línea virtual.
    La sección que cruce esa zona
    se considera activa.
  */

  const referencia =

    window.innerHeight
    *
    0.38;


  let actual =
    null;


  seccionesMenu.forEach(
    item => {


      const rect =
        item.seccion
          .getBoundingClientRect();


      if (
        rect.top <=
        referencia
      ) {


        actual =
          item;


      }


    }
  );



  enlacesMenu.forEach(
    enlace => {


      enlace.classList.remove(
        "activo"
      );


    }
  );



  if (actual) {


    actual.enlace.classList.add(
      "activo"
    );


  }


}



/* =========================================================
   EFECTO DE ENTRADA DE SECCIÓN
========================================================= */

const observadorSecciones =
  new IntersectionObserver(

    entradas => {


      entradas.forEach(
        entrada => {


          /*
            Solo añadimos un pequeño efecto
            cuando una sección entra de forma
            suficientemente clara en pantalla.
          */

          if (
            entrada.isIntersecting &&
            entrada.intersectionRatio >
            0.18
          ) {


            const seccion =
              entrada.target;


            if (
              !seccion.classList
                .contains(
                  "seccion-vista"
                )
            ) {


              seccion.classList.add(
                "seccion-vista"
              );


              enfocarSeccion(
                seccion
              );


            }


          }


        }
      );


    },

    {

      threshold: [
        0.18,
        0.35
      ],

      rootMargin:
        "-8% 0px -28% 0px"

    }

  );


seccionesAnimadas.forEach(
  seccion => {


    observadorSecciones.observe(
      seccion
    );


  }
);



/* =========================================================
   EFECTO AL ABRIR EL MANUAL
========================================================= */

const botonManual =
  document.querySelector(
    'a[href="Manual_DIVIXTLI_v1.0.pdf"]'
  );


if (botonManual) {


  botonManual.addEventListener(

    "click",

    () => {


      activarReflejo(
        botonManual
      );


    }

  );


}



/* =========================================================
   EVENTO GENERAL DE SCROLL
========================================================= */

let frameScrollPendiente =
  false;


function procesarScroll() {


  actualizarProgreso();

  actualizarCabecera();

  actualizarVolverArriba();

  actualizarMenuActivo();


  frameScrollPendiente =
    false;


}



window.addEventListener(

  "scroll",

  () => {


    if (
      frameScrollPendiente
    ) {

      return;

    }


    frameScrollPendiente =
      true;


    requestAnimationFrame(
      procesarScroll
    );


  },

  {
    passive:
      true
  }

);



/* =========================================================
   REDIMENSIONADO
========================================================= */

let resizeTimeout;


window.addEventListener(

  "resize",

  () => {


    clearTimeout(
      resizeTimeout
    );


    resizeTimeout =
      setTimeout(() => {


        actualizarProgreso();

        actualizarMenuActivo();


      }, 120);


  },

  {
    passive:
      true
  }

);



/* =========================================================
   TECLA ESCAPE
========================================================= */

document.addEventListener(

  "keydown",

  evento => {


    if (
      evento.key ===
      "Escape"
    ) {


      cerrarMenu();


    }


  }

);



/* =========================================================
   CERRAR MENÚ AL CAMBIAR DE TAMAÑO
========================================================= */

window.addEventListener(

  "resize",

  () => {


    if (
      window.innerWidth >
      920
    ) {


      cerrarMenu();


    }


  },

  {
    passive:
      true
  }

);



/* =========================================================
   INICIALIZACIÓN
========================================================= */

function inicializarInterfaz() {


  /*
    Aplicamos estado inicial de la página.
  */

  actualizarProgreso();

  actualizarCabecera();

  actualizarVolverArriba();

  actualizarMenuActivo();



  /*
    Si abrimos la página en la parte superior,
    hacemos que el Hero aparezca inmediatamente.
  */

  if (
    window.scrollY <
    80
  ) {


    document
      .querySelectorAll(
        ".hero .revelar"
      )
      .forEach(
        elemento => {


          elemento.classList.add(
            "visible"
          );


        }
      );


  }



  /*
    Si entramos mediante un enlace con hash,
    esperamos a que cargue el diseño y luego
    enfocamos la sección correspondiente.
  */

  if (
    window.location.hash
  ) {


    const destino =
      document.querySelector(
        window.location.hash
      );


    if (destino) {


      setTimeout(() => {


        enfocarSeccion(
          destino
        );


      }, 400);


    }


  }


}



if (
  document.readyState ===
  "loading"
) {


  document.addEventListener(

    "DOMContentLoaded",

    inicializarInterfaz

  );


}

else {


  inicializarInterfaz();


}