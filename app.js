const botonMenu = document.querySelector('.boton-menu');
const menu = document.querySelector('.menu-principal');
const enlacesMenu = document.querySelectorAll('.menu-principal a');
const volverArriba = document.querySelector('.volver-arriba');

function cerrarMenu() {
  botonMenu.setAttribute('aria-expanded', 'false');
  menu.classList.remove('abierto');
  document.body.classList.remove('menu-abierto');
}

botonMenu.addEventListener('click', () => {
  const abierto = botonMenu.getAttribute('aria-expanded') === 'true';
  botonMenu.setAttribute('aria-expanded', String(!abierto));
  menu.classList.toggle('abierto', !abierto);
  document.body.classList.toggle('menu-abierto', !abierto);
});

enlacesMenu.forEach(enlace => enlace.addEventListener('click', cerrarMenu));

const acordeones = document.querySelectorAll('.acordeon-item');
acordeones.forEach(item => {
  const boton = item.querySelector('.acordeon-boton');
  const panel = item.querySelector('.acordeon-panel');
  boton.addEventListener('click', () => {
    const abierto = boton.getAttribute('aria-expanded') === 'true';
    boton.setAttribute('aria-expanded', String(!abierto));
    panel.classList.toggle('abierto', !abierto);
  });
});

const observador = new IntersectionObserver((entradas) => {
  entradas.forEach(entrada => {
    if (entrada.isIntersecting) {
      entrada.target.classList.add('visible');
      observador.unobserve(entrada.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px' });

document.querySelectorAll('.revelar').forEach(el => observador.observe(el));

window.addEventListener('scroll', () => {
  volverArriba.classList.toggle('visible', window.scrollY > 650);
}, { passive: true });

volverArriba.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
