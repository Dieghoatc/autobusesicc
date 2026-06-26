// AutoBuses I.C.C. — website content (brand-accurate)

export const FLEET = [
  { id: 'legacy-inter', name: 'Legacy', cls: 'Intermunicipal', tag: 'Nuevo', img: '/assets/img/legacy-sunset.jpg',
    seats: '40', length: '12.4 m', fuel: 'Diésel', segment: 'Intermunicipal',
    desc: 'Coche de pasajeros para ruta larga: confort, gran bodega y diseño aerodinámico.' },
  { id: 'legacy-turismo', name: 'Legacy Turismo', cls: 'Turismo & especial', img: '/assets/img/legacy-hero-side.jpg',
    seats: '46', length: '13.2 m', fuel: 'Diésel', segment: 'Turismo',
    desc: 'Acabados premium e iluminación ambiental para servicio especial y turismo.' },
  { id: 'design', name: 'Legacy Pro', cls: 'Larga distancia', tag: 'Tope de gama', img: '/assets/img/design-front.jpg',
    seats: '36', length: '13.8 m', fuel: 'Diésel', segment: 'Turismo',
    desc: 'Frontal de nueva generación, faros full-LED y estructura reforzada.' },
  { id: 'urbano', name: 'Legacy Urbano', cls: 'Servicio urbano', img: '/assets/img/led-headlight.jpg',
    seats: '28', length: '10.5 m', fuel: 'Diésel / GNV', segment: 'Urbano',
    desc: 'Acceso bajo, pasillo amplio y maniobrabilidad para ciudad.' },
  { id: 'cargo', name: 'Legacy Carga', cls: 'Mixto carga', tag: 'Versátil', img: '/assets/img/cargo-rear.jpg',
    seats: '32', length: '12.0 m', fuel: 'Diésel', segment: 'Intermunicipal',
    desc: 'Gran capacidad de bodega para rutas con encomiendas y equipaje.' },
  { id: 'confort', name: 'Legacy Confort', cls: 'Ejecutivo', img: '/assets/img/interior.jpg',
    seats: '30', length: '12.4 m', fuel: 'Diésel', segment: 'Turismo',
    desc: 'Butacas reclinables, USB por silla y climatización de doble zona.' },
];

export const SEGMENTS = ['Todos', 'Intermunicipal', 'Turismo', 'Urbano'];

export const FEATURES = [
  { icon: 'led',    title: 'Iluminación LED',         desc: 'Faros full-LED, DRL y direccionales secuenciales. Potencia y seguridad en la ruta.', img: '/assets/img/led-headlight.jpg' },
  { icon: 'cargo',  title: 'Gran capacidad de carga', desc: 'Bodegas amplias de piso plano para equipaje voluminoso y encomiendas.',              img: '/assets/img/cargo-rear.jpg' },
  { icon: 'seat',   title: 'Espacio y confort',       desc: 'Butacas ergonómicas, mayor distancia entre filas y pasillo iluminado.',              img: '/assets/img/interior.jpg' },
  { icon: 'shield', title: 'Seguridad estructural',   desc: 'Estructura reforzada y absorción de impactos según normativa nacional.',             img: '/assets/img/design-front.jpg' },
  { icon: 'aero',   title: 'Diseño aerodinámico',     desc: 'Frontal de nueva generación que reduce consumo y mejora estabilidad.',               img: '/assets/img/legacy-sunset.jpg' },
  { icon: 'snow',   title: 'Clima controlado',        desc: 'Climatización de doble zona para viajes cómodos en cualquier ruta.',                 img: '/assets/img/seat-detail.jpg' },
];

export const STEPS = [
  { n: '01', t: 'Cotización', d: 'Definimos chasís, capacidad y configuración según tu operación.' },
  { n: '02', t: 'Diseño',     d: 'Ingeniería y planos a la medida de tu ruta y marca.' },
  { n: '03', t: 'Carrozado',  d: 'Estructura, latonería, pintura y montaje en planta.' },
  { n: '04', t: 'Control de calidad', d: 'Pruebas de ruta, estanqueidad y seguridad antes de entregar.' },
  { n: '05', t: 'Entrega',    d: 'Matrícula, capacitación y soporte posventa permanente.' },
];

export const TESTIMONIALS = [
  { q: 'La flota Legacy bajó nuestros tiempos en taller y los pasajeros notan el confort de inmediato.', name: 'Daniel Ríos', role: 'Gerente · Flota del Café' },
  { q: 'El acompañamiento desde la cotización hasta la entrega fue impecable. Calidad que se siente.', name: 'Marcela Ospina', role: 'Coordinadora · Transportes Andinos' },
  { q: 'Diseño moderno y gran bodega: justo lo que necesitábamos para la ruta intermunicipal.', name: 'Jorge Betancur', role: 'Propietario · Rutas del Eje' },
];

export const FAQS = [
  { q: '¿Cómo solicito una cotización?', a: 'Escríbenos a info@autobusesicc.com, llena el formulario de contacto o llámanos al 313 720 5856. Un asesor te responde en menos de 24 horas.' },
  { q: '¿Sobre qué chasís construyen?', a: 'Carrozamos sobre chasís homologados para Colombia: Chevrolet, Hino, Agrale, Volkswagen, International y Foton, entre otros.' },
  { q: '¿Cuánto tarda la entrega?', a: 'El tiempo promedio de carrozado es de 8 a 12 semanas según la especificación y disponibilidad de chasís.' },
  { q: '¿Ofrecen garantía y posventa?', a: 'Sí. Todas nuestras carrocerías incluyen garantía estructural y soporte posventa con repuestos originales.' },
  { q: '¿Puedo personalizar la configuración?', a: 'Totalmente. Definimos capacidad, distribución de sillas, acabados, color y branding de tu empresa.' },
];

export const CHASSIS = ['Chevrolet', 'Hino', 'Agrale', 'Volkswagen', 'International', 'Foton'];

export const STATS = [
  { v: '40', u: '+', l: 'Años de pasión' },
  { v: '1.2', u: 'k+', l: 'Buses entregados' },
  { v: '100', u: '%', l: 'Hecho en Colombia' },
  { v: '8', u: '', l: 'Líneas de producto' },
  { v: '24/7', u: '', l: 'Soporte posventa' },
];

export const GALLERY = [
  { img: '/assets/img/legacy-sunset.jpg', cap: 'Legacy en ruta' },
  { img: '/assets/img/interior.jpg', cap: 'Interior · confort' },
  { img: '/assets/img/front-detail.jpg', cap: 'Frontal · LED' },
  { img: '/assets/img/cargo-rear.jpg', cap: 'Gran bodega' },
  { img: '/assets/img/seat-detail.jpg', cap: 'Tapicería Legacy' },
];

export const NAV_LINKS = [
  { label: 'Inicio', href: '/' },
  { label: 'Nosotros', href: '/nosotros' },
  { label: 'Flota', href: '/#flota' },
  { label: 'Modelos', href: '/#servicios' },
  { label: 'Servicios', href: '/#servicios' },
  { label: 'Contacto', href: '/#contacto' },
];

// ---- Nosotros / Nuestra empresa ----
export const MISSION =
  'AutoBuses I.C.C. S.A.S. fabrica y repara carrocerías para servicio público, colectivo y especial de pasajeros; brindando un producto apto para la sociedad, creando fuentes de empleo, y adquiriendo y compartiendo conocimientos que generen rentabilidad para la empresa.';

export const VISION =
  'Ser una empresa reconocida en el mercado nacional de las carrocerías, ofreciendo calidad en sus productos y buen servicio al cliente, cumpliendo con la normatividad aplicable y certificando todos sus procesos, para lograr un alto nivel de confianza y competitividad.';

export const HISTORY = [
  { year: '1997', text: 'AutoBuses I.C.C. nace como taller el 7 de mayo de 1997, prestando servicios de reparación a carrocerías de transporte de pasajeros.', img: '/assets/img/seat-detail.jpg' },
  { year: '2004', text: 'La empresa evoluciona y gana reconocimiento en el medio carrocero por la calidad de sus productos y su buen servicio, dando origen a su primer modelo: Visión Futuro.', img: '/assets/img/interior.jpg' },
  { year: '2007', text: 'Se lanza al mercado el modelo Venus, diseñado especialmente para los trayectos de larga distancia.', img: '/assets/img/legacy-hero-side.jpg' },
  { year: '2009', text: 'Llega el modelo Orix para buseta y busetón, que se convierte en un éxito para la compañía.', img: '/assets/img/led-headlight.jpg' },
  { year: '2013', text: 'La empresa invierte en diseño, desarrollo y tecnología, y lanza el Azor Midi: un busetón de gran capacidad para servicio intermunicipal y turístico de mediana y larga distancia.', img: '/assets/img/design-front.jpg' },
  { year: '2015', text: 'Se lanza el modelo Viator, que integra puerta estándar y puerta adelantada para ofrecer mayor versatilidad.', img: '/assets/img/front-detail.jpg' },
  { year: '2017', text: 'AutoBuses I.C.C. celebra un nuevo aniversario manteniendo su compromiso con la excelente calidad en sus productos.', img: '/assets/img/legacy-sunset.jpg' },
];
