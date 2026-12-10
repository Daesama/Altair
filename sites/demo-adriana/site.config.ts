/**
 * Contenido de la demo «Adriana Mancera Peluquería & Estética».
 * Todo sale del material del cliente: ver clientes/adriana/fuentes.md.
 * No hay precios: no agregue tarifas que el negocio no haya dado.
 */

export const negocio = {
  nombre: 'Adriana Mancera',
  linea: 'Peluquería & Estética',
  nombreCompleto: 'Adriana Mancera Peluquería & Estética',
  concepto: 'Un espacio para tu estilo',
  direccion: 'Cra. 18 #93-25, Chapinero, Bogotá',
  sector: 'Parque de la 93',
  telefono: '+57 301 711 1129',
  instagram: 'https://instagram.com/adrianamancerapeluqueria', // POR CONFIRMAR: validar titularidad
  instagramUsuario: '@adrianamancerapeluqueria',
  maps: 'https://maps.google.com/?cid=1130315553618178588',
};

/** Dato registrado el 7 de diciembre de 2026; no es un contador en vivo. */
export const reputacion = { nota: '4,9', resenas: 508, fecha: 'diciembre de 2026' };

export const horario = [
  { dias: 'Lunes a viernes', horas: '9:00 a. m. – 7:00 p. m.' },
  { dias: 'Sábado', horas: '8:00 a. m. – 7:00 p. m.' }, // POR CONFIRMAR
  { dias: 'Domingo', horas: 'Cerrado' },
];

/** `detalle` solo lleva lo que aparece en el material (reseñas incluidas). */
export const servicios = [
  { id: 'corte', nombre: 'Corte de cabello y peluquería', detalle: ['Corte en capas', 'Cambios de look'] },
  { id: 'color', nombre: 'Coloración y balayage', detalle: ['Coloración', 'Balayage'] },
  { id: 'tratamientos', nombre: 'Tratamientos capilares', detalle: [] },
  { id: 'peinados', nombre: 'Peinados', detalle: ['Lavado', 'Cepillado', 'Brushing con movimiento', 'Cabello con rizos'] },
  { id: 'manos', nombre: 'Manicure y pedicure', detalle: [] },
  { id: 'estetica', nombre: 'Estética', detalle: [] },
];

/** Transcripción literal de las capturas de Google. `cortada`: la captura termina en «Más». */
export const resenas = [
  { autor: null, cuando: 'Hace 5 meses', cortada: true,
    texto: 'Muy contenta con la experiencia, mi primera vez en este sitio. Mi estilista fué Angie y tiene un carisma muy bonito para atender, adicional por fin alguien que arregló mi corte de cabello, lo tenía muy muy mal cortado y sin forma,' },
  { autor: 'DAVID CASTILLO', cuando: 'Hace 3 meses', cortada: false,
    texto: 'Fui con mi pareja y quedó muy contenta, el color le quedó divino, claro que volveremos sin dudarlo !!!' },
  { autor: 'miriam peña', cuando: 'Hace 3 meses', cortada: true,
    texto: 'Exelente servicio, la srta Angie me atendio, realizo tecnica de balayage, Corte en capas, lavado y cepillado, la experiencia fue fenomenal, quede contenta con el resultado, de cortecia medieron un capuchino delicioso.' },
  { autor: null, cuando: 'Hace un año', cortada: false,
    texto: 'Experiencia maravillosa en la peluquería. Llegué justo en el proceso de remodelación, me atendieron rápido y súper bien. Muy conforme con el servicio y la atención de Adriana, que señora más amable. Si vuelvo a su tierra será una parada obligatoria para mimarme' },
  { autor: 'Camila Piramanrique', cuando: 'Hace 5 meses', cortada: true,
    texto: 'Es la primera vez que asistí a este lugar, me deje guiar por la puntuación y las recomendaciones de las redes sociales y de Google. Fuí atendida por la Srita Angie y tuve una gran experiencia, muy contenta con el trabajo (vine por corte de' },
  { autor: 'Miguel Angel', cuando: 'Hace 3 meses', cortada: true,
    texto: 'Fui a este lugar para haceme un cambio de look, me recibieron muy cálidamente y la atención fue excelente, el transcurso del corte fue muy cálido y nada incómodo luego me lavaron y me secaron el pelo' },
];

/** Mensaje base del documento maestro. */
export const mensajeWa = (servicios: string[], fecha?: string, nota?: string) => {
  const lista = servicios.length ? servicios.join(', ').toLowerCase() : 'sus servicios';
  let m = `Hola, quisiera consultar precios y disponibilidad para ${lista}.`;
  if (fecha) m += ` Mi fecha preferida es ${fecha}.`;
  if (nota) m += ` ${nota}`;
  return m + ' Gracias.';
};

export const seo = {
  url: 'https://altairdev.com/demos/adriana',
  titulo: 'Adriana Mancera — Peluquería & Estética en el Parque de la 93 (demo)',
  descripcion: 'Peluquería & Estética en la Cra. 18 #93-25, Chapinero, Bogotá. Corte, coloración y balayage, peinados, manicure y pedicure. Consulta tu cita por WhatsApp.',
  ogImage: '/demos/adriana/og.png',
};

export const demo = { texto: 'Página de demostración creada por Altair Studio · datos por confirmar con el negocio', url: '/' };
