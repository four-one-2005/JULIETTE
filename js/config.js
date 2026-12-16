/**
 * ============================================================
 * CONFIGURACIÓN DE LA INVITACIÓN (EDITA SOLO ESTE ARCHIVO)
 * ============================================================
 * Cambia los textos, fechas, fotos, música y enlaces aquí.
 * Al guardar y recargar index.html, todo se actualiza solo.
 */
window.INVITACION_CONFIG = {
  // --- DATOS PRINCIPALES ---
  nombre: 'Juliette',
  subtituloPortada: 'MI PRIMER AÑITO',
  bannerPuertas: '★ BIENVENIDOS AL RANCHO ★',
  expresionHero: '¡Yeehaw!',
  tituloHero: 'Mi Primer Añito',
  textoBotonAbrir: '🤠 ¡Toca para entrar!',
  textoVolumen: '🔊 Sube el volumen',

  // --- FECHA Y HORA DEL EVENTO ---
  // Formato ISO: 'AAAA-MM-DDTHH:MM:SS-04:00' (ajusta la zona horaria si hace falta)
  fechaISO: '2026-12-26T15:00:00-04:00',
  duracionHoras: 5, // Para el botón de Google Calendar
  diaSemana: 'Sábado',
  diaNumero: '26',
  mesTexto: 'Diciembre',
  anioTexto: '2026',
  horaTexto: '3:00 PM',
  textoCuentaCero: '¡Hoy es mi fiesta! 🤠💖',

  // --- FOTO PRINCIPAL EN EL HERO (FOTO REAL DE ELLA) ---
  fotoHero: {
    // Cambia esto por tu foto real, ej: 'img/foto-principal.png' o 'img/ella.webp'
    src: 'img/foto-principal.png',
    alt: 'Foto de la cumpleañera con su pony',
    // 'sin-fondo' = ideal para foto PNG/WebP recortada sin fondo
    // 'marco' = ideal si cambias a una foto normal con fondo (la pone en marco vaquero dorado)
    modo: 'sin-fondo',
    // Posición del encuadre (solo aplica en modo 'marco')
    enfoque: 'center 25%',
    // Mostrar sombrerito vaquero animado en la esquina del marco (solo en modo 'marco')
    sombreroDecorativo: false,
  },

  // --- TARJETA DE BIENVENIDA ---
  bienvenida: {
    etiqueta: '¡Atención, vaqueros!',
    titulo: '¡Alista tu sombrero y tus botas!',
    parrafos: [
      'Mi primera vuelta al sol llega al rancho y quiero celebrarla con mis vaqueros favoritos. Habrá juegos, risas, torta y mucha diversión.',
    ],
    remate: '¡No faltes, compañero!',
  },

  // --- PAPÁS / FAMILIA ---
  papas: {
    mostrar: true,
    etiqueta: 'Con amor',
    titulo: 'Mis papitos',
    papa: 'Josué Abdon Mercado Sánchez',
    mama: 'Jennifer Salinas Oliva',
  },

  // --- PROGRAMA / ITINERARIO ---
  programa: {
    mostrar: true,
    etiqueta: 'Sábado 26 de diciembre',
    titulo: 'Programa',
    eventos: [
      { icono: '🤠', hora: '3:00 PM', titulo: '¡Arranca la fiesta!', detalle: 'Bienvenida al rancho' },
      { icono: '🎨', hora: '3:30 PM', titulo: 'Pinta carita', detalle: '¡Ponte guapo, vaquero!' },
      { icono: '🎂', hora: '6:00 PM', titulo: 'Torta y piñata', detalle: '¡No te lo pierdas!' },
    ],
  },

  // --- CÓDIGO DE VESTIMENTA ---
  vestimenta: {
    mostrar: true,
    etiqueta: 'Código de vestimenta',
    titulo: '¡Ven de vaquero!',
    descripcion: 'Para quienes gusten, ¡vengan vestidos de vaqueros! Sombrero, botas, pañuelo… y muchas ganas de celebrar.',
  },

  // --- UBICACIÓN ---
  ubicacion: {
    etiqueta: '¿Dónde?',
    lugar: 'Quinta Las Palmeras',
    detalle: 'Sábado 26 de diciembre · desde las 3:00 PM',
    direccionTexto: 'Quinta Las Palmeras',
    linkMaps: 'https://maps.app.goo.gl/3WoVTq1gLKM9viAg7',
  },

  // --- CONFIRMACIÓN POR WHATSAPP (RSVP) ---
  rsvp: {
    etiqueta: 'Confirma tu asistencia',
    titulo: '¿Vienes al rancho?',
    placeholderNombre: 'Ej.: Familia Mercado',
    // Número con código de país SIN el signo + ni espacios (ej. Bolivia 591XXXXXXXX, México 52XXXXXXXXXX)
    whatsappNumero: '59177621266',
    mostrarSelectorPersonas: false,
    mostrarGoogleCalendar: true,
  },

  // --- DESPEDIDA FINAL ---
  despedida: {
    titulo: '¡Te espero, vaquero!',
    mensaje: 'Gracias por ser parte de este día tan especial.',
  },

  // --- MÚSICA DE FONDO ---
  // Coloca tu canción en la carpeta audio/ con el nombre musica.mp3 (o cambia la ruta aquí)
  musica: {
    src: 'audio/musica.mp3',
    volumen: 0.85,
  },

  // --- PIE DE PÁGINA (DEDICATORIA Y BOTÓN PARA COTIZAR POR WHATSAPP) ---
  footer: {
    dedicatoria: 'Un detallito hecho con mucho cariño por su tío Samir Oliva 🎁🤠',
    texto: '✨ ¿Te gustó esta invitación? Cotiza aquí',
    whatsappNumero: '59178063455',
    urlReferencia: 'https://four-one-2005.github.io/JULIETTE/',
    mensaje: '¡Hola Samir! ✨ Vi la invitación digital de "Mi Primer Añito · Juliette" 🤠 y me encantó. Me gustaría cotizar una parecida para mi evento.\n\nReferencia: {URL}',
  },
};
