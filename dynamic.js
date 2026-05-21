/* ========== TÍTULO DINÁMICO DE PESTAÑA ========== */

document.addEventListener('DOMContentLoaded', () => {

  // Configuración
  const TITULO_ORIGINAL = document.title; // "HoneyLife RP"

  const MENSAJES = [
    "El servidor sigue online 🔥",
    "La ciudad te espera...🏙️",
    "Tu personaje te extraña...",
    "No te vayas, vuelve",
    "Te estamos esperando ⏳",
    "Tu historia continúa...",
  ];

  let mensajeIndex = 0;
  let intervalo = null;
  let faviconOriginal = null;

  // Obtener el favicon actual
  const faviconLink = document.querySelector('link[rel*="icon"]');
  if (faviconLink) {
    faviconOriginal = faviconLink.href;
  }

  // Función para cambiar el favicon (opcional - si quieres cambiarlo también)
  function cambiarFavicon(nuevoSrc) {
    let link = document.querySelector('link[rel*="icon"]');
    if (!link) {
      link = document.createElement('link');
      link.rel = 'icon';
      document.head.appendChild(link);
    }
    link.href = nuevoSrc;
  }

  // Función para rotar mensajes
  function rotarMensaje() {
    document.title = MENSAJES[mensajeIndex];
    mensajeIndex = (mensajeIndex + 1) % MENSAJES.length;
  }

  // Detectar cuando el usuario cambia de pestaña
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      // Usuario se fue a otra pestaña
      rotarMensaje();
      intervalo = setInterval(rotarMensaje, 3000); // Cambia cada 3 segundos
    } else {
      // Usuario volvió a la pestaña
      clearInterval(intervalo);
      document.title = TITULO_ORIGINAL;
      if (faviconOriginal) cambiarFavicon(faviconOriginal);
    }
  });

});