// Contenido editorial verificado (heredado del proyecto anterior, con sus fuentes).
const mincetur = 'https://consultasenlinea.mincetur.gob.pe/fichaInventario/index.aspx?cod_Ficha=';

export const falls = [
  {
    id: 'gocta', name: 'Gocta', district: 'Valera', lon: -77.887222, lat: -6.023056,
    img: '/img/gocta.webp', wide: '/img/gocta-panoramica.webp',
    line: 'Dos caídas entre bosques de montaña.',
    text: 'Una de las cascadas más altas del mundo, con dos saltos que caen entre bosque de neblina. Los accesos parten de los pueblos de Cocachimba y San Pablo.',
    facts: [['771 m', 'altura total en dos caídas'], ['Cocachimba', 'punto de partida habitual'], ['5–6 h', 'ida y vuelta a pie, ritmo moderado']],
    level: 'Moderada', source: mincetur + '2191', credit: 'Tanakochan · CC BY-SA 4.0',
  },
  {
    id: 'yumbilla', name: 'Yumbilla', district: 'Cuispes', lon: -77.9012, lat: -5.9199,
    img: '/img/yumbilla.webp', wide: '/img/yumbilla.webp',
    line: 'Cuatro caídas escondidas en el bosque.',
    text: 'Un recorrido desde Cuispes hacia el bosque y una catarata de cuatro caídas. Su entorno invita a observar la vegetación y a practicar barranquismo con operadores autorizados.',
    facts: [['895 m', 'altura total en cuatro caídas'], ['Cuispes', 'punto de partida'], ['4–5 h', 'ida y vuelta a pie']],
    level: 'Moderada', source: mincetur + '5882', credit: 'Ozesama · CC BY-SA 4.0',
  },
  {
    id: 'chinata', name: 'Chinata', district: 'San Carlos', lon: -77.919491, lat: -5.952128,
    img: '/img/chinata.webp', wide: '/img/chinata.webp',
    line: 'Agua de manantial entre rocas.',
    text: 'Cerca de San Carlos. Sus aguas nacen de riachuelos y manantiales y descienden entre formaciones rocosas y vegetación densa.',
    facts: [['San Carlos', 'punto de partida'], ['Manantiales', 'origen de sus aguas'], ['Media jornada', 'recorrido sugerido']],
    level: 'Moderada', source: mincetur + '750', credit: 'Fotografía de referencia',
  },
  {
    id: 'pabellon', name: 'Pabellón', district: 'Cuispes', lon: -77.9203, lat: -5.9363,
    img: '/img/velo-novia.webp', wide: '/img/velo-novia.webp',
    line: 'En el camino hacia Yumbilla.',
    text: 'Forma parte del conjunto de cataratas de Cuispes y se encuentra en el recorrido hacia Yumbilla. Ideal para quienes quieren sumar una parada más a la caminata.',
    facts: [['Cuispes', 'punto de partida'], ['En ruta', 'combinable con Yumbilla'], ['Corto', 'desvío desde el sendero']],
    level: 'Fácil', source: mincetur + '5882', credit: 'Fotografía de referencia',
  },
];

export const species = [
  { kind: 'fauna', name: 'Mono choro de cola amarilla', latin: 'Lagothrix flavicauda', img: 'mono', text: 'Habitante endémico de los bosques de neblina del Perú. Su presencia está registrada en el entorno de Gocta y Chinata.', tip: 'Observa a distancia: el bosque es su hogar.', credit: 'Platyrrhinus · CC BY-SA 3.0', source: mincetur + '2191' },
  { kind: 'fauna', name: 'Gallito de las rocas', latin: 'Rupicola peruvianus', img: 'gallito', text: 'El intenso plumaje naranja del macho destaca entre el verde. Figura en los inventarios turísticos de Gocta y Chinata.', tip: 'Escucha y espera en silencio. Evita el flash.', credit: 'Ricardo Sánchez · CC BY 2.0', source: mincetur + '2191' },
  { kind: 'fauna', name: 'Oso de anteojos', latin: 'Tremarctos ornatus', img: 'oso-anteojos', text: 'Su presencia está registrada en el entorno de Gocta. Conocerlo es una invitación a cuidar los bosques que forman su hogar.', tip: 'Nunca te acerques ni lo alimentes.', credit: 'Wilfredor · CC0', source: mincetur + '2191' },
  { kind: 'fauna', name: 'Colibrí cola de espátula', latin: 'Loddigesia mirabilis', img: 'colibri-espatula', text: 'Ave emblemática de Amazonas. En el macho destacan las largas plumas de la cola terminadas en espátulas.', tip: 'Disfruta su vuelo sin sonidos para atraerlo.', credit: 'thibaudaronson · CC BY-SA 4.0', source: mincetur + '2191' },
  { kind: 'fauna', name: 'Tucán andino', latin: 'Andigena hypoglauca', img: 'tucan-andino', text: 'Incluido en el inventario de Gocta. Su pico de colores y su pecho gris lo hacen inolvidable.', tip: 'Usa binoculares y deja que siga su camino.', credit: 'Charles J. Sharp · CC BY-SA 4.0', source: mincetur + '2191' },
  { kind: 'fauna', name: 'Venado', latin: 'Familia Cervidae', img: 'venado', text: 'El inventario de Chinata lo menciona sin precisar la especie; la foto muestra un venado del género Mazama como referencia.', tip: 'Camina sin perseguir a los animales.', credit: 'Whaldener Endo · CC BY 2.5', source: mincetur + '750' },
  { kind: 'flora', name: 'Orquídea zapatito', latin: 'Phragmipedium kovachii', img: 'zapatito', text: 'Pétalos amplios y un labelo que recuerda a un pequeño zapato. Kew registra su distribución nativa en Amazonas.', tip: 'No recolectes plantas ni flores.', credit: 'Achamore · Dominio público', source: 'https://powo.science.kew.org/taxon/323332-2' },
  { kind: 'flora', name: 'Color de montaña', latin: 'Epidendrum secundum', img: 'secundum', text: 'Pequeñas flores de color intenso, mencionadas en los inventarios oficiales del entorno de Gocta y Chinata.', tip: 'Fotografía sin salir del sendero.', credit: 'Filipe Fortes · CC BY-SA 2.0', source: mincetur + '2191' },
  { kind: 'flora', name: 'Orquídea nocturna', latin: 'Epidendrum nocturnum', img: 'nocturnum', text: 'Sus piezas florales largas y finas dibujan una estrella. Registrada en el paisaje de Gocta y Chinata.', tip: 'Su aroma es más intenso al anochecer.', credit: 'João Medeiros · CC BY 2.0', source: mincetur + '750' },
  { kind: 'flora', name: 'Bromelia de montaña', latin: 'Tillandsia tetrantha', img: 'bromelia', text: 'Conocida como wicungo en el estudio de las cabeceras de Gocta, Chinata y Yumbilla.', tip: 'Guarda agua de lluvia: es refugio de insectos y ranas.', credit: 'Dick Culbert · CC BY 2.0', source: 'https://www.scielo.org.pe/scielo.php?pid=S2413-32992020000200459&script=sci_arttext' },
  { kind: 'flora', name: 'Orquídea Fernandezia', latin: 'Fernandezia ionanthera', img: 'orquidea-fernandezia', text: 'Registrada en el estudio de las cabeceras de las cataratas. Un pequeño acento de color en el bosque.', tip: 'Mira de cerca: mide apenas unos centímetros.', credit: 'snotch · CC BY 2.0', source: 'https://www.scielo.org.pe/scielo.php?pid=S2413-32992020000200459&script=sci_arttext' },
];

// Descarga de la app. Cuando esté publicada, pega aquí el enlace de cada tienda
// (o la ruta a un APK dentro de public/, por ejemplo '/app/trekbon.apk').
// Mientras un enlace esté vacío, el sitio muestra "Próximamente" para ese sistema.
export const app = {
  android: { store: 'Google Play', url: '' },
  ios: { store: 'App Store', url: '' },
};
