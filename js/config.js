/* ============================================================
   CONFIGURACIÓN PERSONAL · "Tú y yo"
   ------------------------------------------------------------
   Este es el ÚNICO archivo que necesitas editar para
   personalizar el regalo. Los textos entre {llaves} se
   reemplazan automáticamente con tus datos:
     {pareja} {yo} {ciudad} {pais} {fecha} {hora}
   ============================================================ */

window.CONFIG = {
  /* ---------- 1. Ustedes ---------- */
  couple: {
    partnerName: "Karen Anchundia", // Nombre de tu pareja
    myName: "Johantony Cedeño",     // Tu nombre
    title: "Tú y yo"
  },

  /* ---------- 2. El comienzo de la relación ----------
     La MISMA fecha y hora se usan para el contador y para
     calcular el cielo estrellado. No se pide ni se usa la
     fecha en que se conocieron. */
  relationship: {
    date: "17/04/2026", // DD/MM/AAAA
    time: "02:30",      // HH:MM en formato de 24 horas
    city: "Manta",
    country: "Ecuador",
    latitude: -0.9677,   // Latitud de Manta (grados, sur = negativo)
    longitude: -80.7089, // Longitud de Manta (grados, oeste = negativo)
    utcOffset: -5        // Zona horaria de Ecuador continental (UTC-5)
  },

  /* ---------- 3. Textos del desbloqueo ---------- */
  unlock: {
    holdMs: 2600, // Tiempo (ms) que hay que mantener presionada la huella
    eyebrow: "Un pedacito de mi corazón, hecho para ti",
    title: "Para ti, mi amor",
    hint: "Mantén presionada la huella",
    scanning: "Leyendo tu corazón…",
    almost: "No sueltes… ya casi está",
    success: "Huella reconocida",
    note: "Simulación interactiva · No se recopilan datos biométricos"
  },

  /* ---------- 4. Pantalla principal ----------
     "forLine" es la línea dedicada a ella.
     "welcome" es un arreglo: cada elemento es un párrafo
     y se muestra con aparición suave. La dedicatoria larga
     ahora vive en la sección "Una carta para ti" (letter.body). */
  hero: {
    kicker: "Nuestra historia de amor",
    forLine: "Para mi amor lindo, que lleva el hermoso nombre de Karen",
    welcome: [
      "Preparé este pequeño rincón del universo para ti, para recordarte cuánto te amo y lo afortunado que soy de tenerte en mi vida. Cada detalle guarda un pedacito de mi corazón"
    ],
    // "\n" separa la despedida de la firma
    sign: "Con todo mi amor,\nLa persona que te ama, {yo}.",
    cue: "Desliza"
  },

  /* ---------- 5. Contador ---------- */
  counter: {
    eyebrow: "Nuestro tiempo juntos",
    days: "Días",
    hours: "Horas",
    minutes: "Minutos",
    seconds: "Segundos",
    since: "Desde el {fecha} · {hora} · {ciudad}, {pais}"
  },

  /* ---------- 6. Galería de recuerdos ----------
     Fotografías reales de Karen en assets/images/karen/.
     "provisional" en false = fotografía definitiva.
     La dedicatoria va en "caption". */
  photos: [
    {
      src: "assets/images/karen/WhatsApp Image 1.jpeg",
      caption: "Me encanta descubrir pequeños pedacitos de tu historia, porque cada uno de ellos forma parte de la mujer de la que hoy estoy profundamente enamorado.",
      provisional: false
    },
    {
      src: "assets/images/karen/WhatsApp Image 2026-12-17 at 18.42.09.jpeg",
      caption: "Aunque no tuve la suerte de conocerte desde pequeña, deseo estar a tu lado para acompañarte en todas las etapas que aún te quedan por vivir.",
      provisional: false
    },
    {
      src: "assets/images/karen/WhatsApp Image.jpeg",
      caption: "Esa niña creció hasta convertirse en la mujer que conquistó mi corazón, sin imaginar que algún día sería el amor más bonito de mi vida.",
      provisional: false
    },
    {
      src: "assets/images/karen/WhatsApp Image 3.jpeg",
      caption: "Me enamoré de tus ojitos, de tu sonrisa y de esa manera tan tuya de hacer que mi corazón se acelere con solo mirarte.",
      provisional: false
    },
    {
      src: "assets/images/karen/WhatsApp Image 4.jpeg",
      caption: "No solamente me enamoré de tu belleza, sino también de tu inteligencia, tu esfuerzo, tus sueños y esa capacidad que tienes de salir adelante.",
      provisional: false
    },
    {
      src: "assets/images/karen/WhatsApp Image 2.jpeg",
      caption: "Me enamoré de tu forma de ser, de tus ocurrencias, de tu carácter y hasta de esos pequeños detalles que quizás tú no notas, pero que para mí lo significan todo.",
      provisional: false
    },
    {
      src: "assets/images/karen/WhatsApp Image 5.jpeg",
      caption: "Si me preguntaran qué fue lo que me hizo enamorarme de ti, no podría elegir una sola cosa, porque me enamoré de todo lo que eres. Y si pudiera volver a empezar, te elegiría nuevamente, mi amor.",
      provisional: false
    }
  ],

  gallery: {
    eyebrow: "Todo lo que amo de ti",
    title: "La mujer que amo",
    subtitle:
      "No me enamoré solamente de lo hermosa que eres, sino de cada pequeño detalle " +
      "que te hace ser tú. Y eso es precisamente lo que te convierte en mi persona favorita.",
    hint: "Desliza o toca una fotografía para ampliarla"
  },

  /* ---------- 7. El cielo de aquella noche ---------- */
  sky: {
    eyebrow: "El cielo de aquella noche",
    title: "Así empezó todo",
    intro:
      "Este es el cielo de hoy sobre {ciudad}. Retrocede en el tiempo " +
      "y descubre cómo se veía la noche en que nos hicimos novios.",
    now: "Ahora",
    rewinding: "Retrocediendo en el tiempo",
    arrived: "La noche en que todo comenzó",
    hold: "Mantén presionado para retroceder en el tiempo",
    holding: "Sigue presionando…",
    back: "Volver a vivir el presente",
    dragHint: "Arrastra el cielo para mirar alrededor",
    finaleKicker: "El día que comenzó nuestra historia",
    dedication:
      "Así estaba el cielo cuando comenzó nuestra historia. Sin saberlo, " +
      "aquel día comenzamos a construir mi recuerdo favorito: nosotros",
    credits:
      "Posiciones estelares reales para la fecha y hora indicadas · Horizonte y estelas: representación artística"
  },

  /* ---------- 8. Música ----------
     Ruta del archivo: assets/music/cancion.mp3
     Canción: "Te amaré" — Alejandro Fernández.
     La música arranca sola, con fundido suave, cuando la huella
     es reconocida, y suena en bucle durante toda la experiencia:
     no se detiene ni se reinicia al desplazarse, al abrir la
     carta ni al ver las fotografías.
     Si el archivo no existe, el reproductor flotante
     queda en estado "Pendiente" y NO se reproduce nada. */
  music: {
    file: "assets/music/cancion.mp3", // Ruta de la canción
    title: "Te amaré",               // Nombre de la canción
    artist: "Alejandro Fernández",   // Intérprete
    volume: 0.55,     // Volumen final (0 a 1)
    fadeInMs: 2800    // Duración del fundido de entrada (ms)
  },

  /* ---------- 9. Una carta para ti ----------
     Sobre interactivo + carta romántica (cierre de la
     experiencia). La carta es el desenlace final: no hay
     ninguna sorpresa posterior.
     "heading" es el encabezado de la carta.
     "body" es un arreglo: cada elemento es un párrafo.
     Un elemento puede ser un objeto { text, cls } para
     darle un estilo especial (saludo, cita, frase final).
     "sign" es un arreglo con las dos líneas de la firma. */
  letter: {
    eyebrow: "Mis palabras para ti",
    title: "Una carta para ti",
    instruction: "Toca el sobre, amor mío",
    hintOpen: "Toca el sobre, amor mío",
    hintClose: "La carta está abierta · Tócala para leerla",
    openLabel: "Abrir la carta",
    closeLabel: "Cerrar la carta",
    heading: "Al amor de mi vida, Karen.",
    headingNote: "Palabras escritas con el corazón",
    body: [
      { text: "Mi amor lindo:", cls: "letter-card__sal" },
      "Hay algo que nunca me cansaré de agradecerle a la vida, y es haberme permitido coincidir contigo. Entre tantos caminos, tantas personas y tantas casualidades, tuve la hermosa suerte de encontrarte y descubrir que alguien podía hacer latir mi corazón de una manera tan bonita.",
      "Desde aquella madrugada del 17 de abril, hay una parte de mí que sonríe diferente. Y es que llegaste a mi vida sin imaginar que terminarías convirtiéndote en mi pensamiento favorito al despertar y en mi último suspiro antes de dormir.",
      "Me encanta todo de ti. Me encanta tu nombre, tu voz, tu sonrisa, tu mirada y esa manera tan tuya de hacer que mi corazón se derrita. Amo hasta esos pequeños detalles que para ti pueden pasar desapercibidos, pero que a mis ojos son las cosas más hermosas del mundo.",
      "Si pudieras mirarte por un instante a través de mis ojos, entenderías por qué me enamoré tanto de ti. Comprenderías por qué podría pasar horas admirándote y aun así sentir que me faltó tiempo. Porque para mí no existe una forma más bonita de contemplar la vida que cuando te tengo frente a mí.",
      "Quisiera detener el tiempo cada vez que te abrazo, quedarme un poquito más cerca de ti y hacer de tus brazos mi lugar favorito. Quisiera llenarte de besitos, acariciar tu rostro y susurrarte al oído lo mucho que te amo, hasta que jamás tengas que preguntarte lo importante que eres para mí.",
      "Sueño con despertar a tu lado, con besarte la frente mientras duermes, con compartir nuestras mañanas y nuestras noches. Sueño con una vida llena de pequeños momentos contigo, porque no necesito que todos los días sean extraordinarios; me basta con que seas tú quien esté a mi lado.",
      "Quiero conocer todas tus versiones, amar cada una de tus etapas y acompañarte mientras la vida nos va cambiando. Quiero seguir enamorándome de ti incluso cuando los años hayan pasado y nuestras manos cuenten la historia de todo lo que vivimos.",
      "Hice este pequeño universo para ti porque quería regalarte algo que llevara un pedacito de mi corazón. Cada estrella, cada fotografía, cada palabra y cada detalle tienen una misma razón de existir: tú.",
      "Y aunque pudiera regalarte el cielo entero, todavía sentiría que es demasiado pequeño para representar todo lo que siento por ti.",
      "Mi niña hermosa, si alguna vez me preguntaran cuál es mi lugar favorito en el mundo, no mencionaría ninguna ciudad ni ningún paisaje. Diría que es allí donde pueda abrazarte, escuchar tu corazón y sentir que, por un instante, no necesito absolutamente nada más.",
      "Te amo de una manera que no siempre sé explicar, pero que deseo demostrarte con cada abrazo, cada beso y cada día que la vida me permita compartir contigo.",
      "Y cuando seamos viejitos, cuando nuestros cabellos se hayan llenado de canas y tengamos miles de recuerdos que contar, quiero seguir mirándote con los mismos ojos enamorados con los que te miro hoy, acercarme a ti y decirte:",
      { text: "«Qué hermosa decisión fue amarte».", cls: "letter-card__quote" },
      "Porque si tuviera mil vidas, en cada una de ellas desearía encontrarte. Y si tuviera mil corazones, todos llevarían tu nombre.",
      { text: "Te amo infinitamente, mi hermosa Karen.", cls: "letter-card__final" }
    ],
    sign: [
      "Con todo mi amor, mi alma y mi corazón,",
      "La persona que desea seguir enamorándote durante toda la vida. ❤️"
    ]
  }
};
