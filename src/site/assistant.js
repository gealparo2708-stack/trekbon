// Asistente TREKBON: burbuja abajo a la derecha con respuestas guiadas.
// Funciona sin servidor: busca palabras clave en la pregunta y responde con el
// contenido del propio sitio. Las preguntas no se envían a ningún lado.
import '../styles/assistant.css';
import { app } from './data.js';

const norm = (t) => t.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '');

const topics = [
  {
    chip: 'Qué catarata elegir', keys: /elegir|cual|recomienda|mejor catarata|catarata|cataratas|visitar/,
    text: 'Gocta (771 m, dos caídas) es la más conocida: sales de Cocachimba y son 5–6 h ida y vuelta. Yumbilla es la más alta (895 m) y parte de Cuispes, unas 4–5 h. Chinata, desde San Carlos, es media jornada.',
    link: ['Comparar las cataratas', '/cataratas.html'],
  },
  {
    chip: 'Gocta', specific: true, keys: /gocta|cocachimba|valera/,
    text: 'Gocta tiene 771 m en dos caídas. El punto de partida habitual es Cocachimba (distrito de Valera) y la caminata toma 5–6 h ida y vuelta a ritmo moderado.',
    link: ['Ver la ficha de Gocta', '/cataratas.html#gocta'],
  },
  {
    chip: 'Yumbilla', specific: true, keys: /yumbilla|cuispes|pabellon/,
    text: 'Yumbilla mide 895 m en cuatro caídas y parte de Cuispes, unas 4–5 h ida y vuelta. Desde el mismo sendero puedes desviarte a la catarata Pabellón.',
    link: ['Ver la ficha de Yumbilla', '/cataratas.html#yumbilla'],
  },
  {
    chip: 'Cómo llegar', keys: /llegar|como voy|transporte|bus|pedro ruiz|chachapoyas|jaen|ruta|carretera|ubicacion|donde queda|mapa/,
    text: 'Llega a Amazonas por Jaén o Chachapoyas y sigue por carretera hasta Pedro Ruiz. Desde ahí hay movilidad a Valera (Cocachimba), Cuispes y San Carlos, que son los pueblos de partida.',
    link: ['Abrir el mapa 3D', '/mapa.html'],
  },
  {
    chip: 'Qué llevar', keys: /llevar|mochila|equipo|ropa|zapatos|botas|lluvia|poncho|lista/,
    text: 'Calzado con buena suela, poncho o casaca impermeable, agua, algo de comer, repelente y efectivo para el ingreso. En Planifica tienes una lista que puedes marcar y descargar.',
    link: ['Armar mi lista', '/planifica.html'],
  },
  {
    chip: 'Mejor época', keys: /epoca|temporada|mes|cuando ir|clima|lluvia|seco|hora|horario|temprano/,
    text: 'De mayo a septiembre llueve menos y el sendero está más seco. En época de lluvias hay más caudal pero más barro. Sal temprano y empieza el regreso antes de las 14:00 para volver con luz.',
    link: ['Ver un día en el sendero', '/planifica.html'],
  },
  {
    chip: 'Dificultad', keys: /dificil|dificultad|cansado|fisico|nivel|caballo|ninos|mayores/,
    text: 'Gocta y Yumbilla son de dificultad moderada, con subidas y bajadas sostenidas. Si caminas poco, puedes hacer parte del trayecto a caballo.',
    link: ['Preguntas frecuentes', '/planifica.html#faq-title'],
  },
  {
    chip: 'Precios y guía', keys: /precio|costo|cuanto|pagar|ingreso|entrada|ticket|guia|reserva/,
    text: 'Cada comunidad cobra un ingreso en su punto de registro; lleva efectivo porque no siempre hay señal. Recomendamos un guía local. Confirma tarifas y horarios en el lugar: esta web no vende entradas.',
    link: ['Ficha oficial de Gocta', 'https://consultasenlinea.mincetur.gob.pe/fichaInventario/index.aspx?cod_Ficha=2191'],
  },
  {
    chip: 'Fauna y flora', keys: /fauna|flora|animal|ave|gallito|mono|oso|colibri|orquidea|especie|naturaleza/,
    text: 'Cerca de los senderos se registran el gallito de las rocas, el mono choro de cola amarilla, el oso de anteojos y el colibrí cola de espátula, además de orquídeas y bromelias.',
    link: ['Ver la guía de especies', '/naturaleza.html'],
  },
  {
    chip: 'Descargar la app', keys: /app|aplicacion|aplicativo|descarg|android|iphone|ios|play store|app store|celular/,
    text: () => (app.android.url || app.ios.url
      ? 'Puedes descargar la app TREKBON para tu celular desde la sección de descarga: escanea el código QR o toca el botón de tu sistema.'
      : 'La app TREKBON para Android e iPhone está en preparación. En la sección de descarga verás los botones y códigos QR apenas se publique.'),
    link: ['Ir a la descarga', '/planifica.html#app'],
  },
  {
    chip: 'Seguridad', keys: /seguro|seguridad|peligro|banar|nadar|emergencia|perder|senal/,
    text: 'No te bañes al pie de las caídas: el agua es muy fría y puede haber desprendimientos. Camina con luz, avisa tu ruta y sigue la señalización. En gran parte del sendero no hay señal de celular.',
    link: ['Código del caminante', '/naturaleza.html'],
  },
];
const greetings = /^(hola|buenas|buenos|hey|que tal|saludos)/;
const thanks = /gracias|genial|perfecto|ok|listo/;

export function mountAssistant() {
  const root = document.createElement('div');
  root.className = 'bot';
  root.innerHTML = `
    <section class="bot__panel" id="bot-panel" role="dialog" aria-label="Asistente TREKBON" aria-modal="false" hidden>
      <header class="bot__head">
        <span class="bot__avatar"><img src="/brand/trekbon-mark-96.webp" alt="" width="40" height="40"><i></i></span>
        <div><b>Guía TREKBON</b><small>Respuestas sobre rutas y cataratas</small></div>
        <button type="button" class="bot__close" aria-label="Cerrar asistente"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
      </header>
      <div class="bot__log" aria-live="polite"></div>
      <div class="bot__chips"></div>
      <form class="bot__form">
        <label class="sr-only" for="bot-q">Escribe tu pregunta</label>
        <input id="bot-q" maxlength="200" autocomplete="off" placeholder="Pregunta por rutas, clima, la app…">
        <button type="submit" aria-label="Enviar"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>
      </form>
      <p class="bot__note">Tus preguntas no salen de este dispositivo.</p>
    </section>
    <button type="button" class="bot__fab" aria-expanded="false" aria-controls="bot-panel">
      <span class="bot__fab-ring"></span>
      <img src="/brand/trekbon-mark-96.webp" alt="" width="56" height="56">
      <span class="bot__fab-label">¿Te ayudo?</span>
    </button>`;
  document.body.append(root);

  const fab = root.querySelector('.bot__fab');
  const panel = root.querySelector('.bot__panel');
  const log = root.querySelector('.bot__log');
  const chips = root.querySelector('.bot__chips');
  const form = root.querySelector('.bot__form');
  const input = root.querySelector('#bot-q');
  let started = false;

  const scrollDown = () => log.scrollTo({ top: log.scrollHeight, behavior: 'smooth' });
  function say(who, html) {
    const m = document.createElement('div');
    m.className = `bot__msg bot__msg--${who}`;
    m.innerHTML = html;
    log.append(m);
    scrollDown();
    return m;
  }
  function reply(html) {
    const typing = say('bot', '<span class="bot__typing"><i></i><i></i><i></i></span>');
    setTimeout(() => { typing.innerHTML = html; scrollDown(); }, 650 + Math.random() * 350);
  }
  const answer = (t) => {
    const text = typeof t.text === 'function' ? t.text() : t.text;
    const [label, href] = t.link;
    const ext = href.startsWith('http') ? ' target="_blank" rel="noopener"' : '';
    return `<p>${text}</p><a href="${href}"${ext}>${label} <span aria-hidden="true">↗</span></a>`;
  };
  function ask(q) {
    const n = norm(q.trim());
    if (!n) return;
    say('me', `<p>${q.replace(/[<>&]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;' })[c])}</p>`);
    if (greetings.test(n) && n.length < 18) return reply('<p>¡Hola! Pregúntame por una catarata, cómo llegar, qué llevar o la app.</p>');
    if (thanks.test(n) && n.length < 20) return reply('<p>¡Buen camino! Si necesitas algo más, aquí estoy.</p>');
    // la coincidencia más específica gana: primero los nombres de catarata
    const hit = [...topics.filter((t) => t.specific), ...topics.filter((t) => !t.specific)].find((t) => t.keys.test(n));
    reply(hit ? answer(hit) : '<p>Todavía no tengo una respuesta para eso. Prueba con uno de los temas de abajo o revisa la información oficial del destino.</p><a href="https://consultasenlinea.mincetur.gob.pe/fichaInventario/index.aspx?cod_Ficha=2191" target="_blank" rel="noopener">Inventario turístico MINCETUR <span aria-hidden="true">↗</span></a>');
  }

  chips.innerHTML = topics.filter((t) => !t.specific).map((t) => `<button type="button">${t.chip}</button>`).join('');
  chips.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) ask(b.textContent); });
  form.addEventListener('submit', (e) => { e.preventDefault(); ask(input.value); input.value = ''; });

  function open(state) {
    const on = state ?? panel.hidden;
    panel.hidden = !on;
    root.classList.toggle('is-open', on);
    fab.setAttribute('aria-expanded', String(on));
    if (on) {
      if (!started) { started = true; reply('<p>¡Hola! Soy la guía de TREKBON. ¿Qué te gustaría saber de las cataratas de Bongará?</p>'); }
      setTimeout(() => input.focus({ preventScroll: true }), 50);
    } else fab.focus({ preventScroll: true });
  }
  fab.addEventListener('click', () => open());
  root.querySelector('.bot__close').addEventListener('click', () => open(false));
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && !panel.hidden) open(false); });
  // la etiqueta "¿Te ayudo?" aparece una vez y luego se esconde
  setTimeout(() => root.classList.add('is-hinting'), 2500);
  setTimeout(() => root.classList.remove('is-hinting'), 8500);
}
