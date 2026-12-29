import type { HubCopy } from '../types'
import { mixedScene } from '../helpers/mixed-scene'

// Eight lines per tab. A small screen shows fewer until someone asks for the rest (hub.css).
// `to` is a finished case in work.ts. Keep each line short enough for one row on a phone.
const scenes: HubCopy['hero']['scenes'] = [
  {
    tab: 'Vida',
    topic: 'life',
    lines: ['Todos tenemos', 'un plan pendiente.', 'Nos encargamos.'],
    pile: [
      { text: 'Encontrar un terapeuta', detail: 'Buscamos quién acepta tu seguro y tiene citas. Tú escoges.' },
      { text: 'Hacer la cita del chequeo', detail: 'Llamamos, buscamos una hora y la ponemos en tu calendario.' },
      { text: '¿Todavía quiero este trabajo?', detail: 'Ponemos tus opciones lado a lado, para que no esté todo en tu cabeza.' },
      { text: 'Algo divertido este mes', detail: 'Dinos qué te gusta. Lo buscamos, lo reservamos y te recordamos.' },
      { text: 'Pregúntame el viernes', detail: 'Lo haremos. El viernes.' },
      { text: 'Planear el viaje', detail: 'Fechas, vuelos y dónde quedarse, en una página.' },
      { text: 'Esa meta de enero', detail: 'La dividimos en pasos pequeños y vemos cómo va cada uno.' },
      { text: 'Tomar una decisión grande', detail: 'Precios, reglas y lo que podría salir mal, en una página. Tú escoges.' },
    ],
  },
  {
    tab: 'Escuela',
    topic: 'school',
    lines: ['Todos tenemos', 'fechas encima.', 'Nos encargamos.'],
    pile: [
      { text: 'Examen el viernes', detail: 'Convertimos los exámenes viejos en práctica nueva.', to: 'students' },
      { text: 'Solicitud para el domingo', detail: 'Cada formulario y documento en una lista, para que no falte nada.' },
      { text: '¿Puedo usar IA en esto?', detail: 'Primero vemos las reglas de la clase, luego te mostramos qué se puede.' },
      { text: 'Apuntes de tres clases', detail: 'Se vuelven un juego de preguntas.', to: 'students' },
      { text: 'Escoger las materias', detail: 'Qué es obligatorio, qué cabe en tu semana y qué puede esperar.' },
      { text: 'Diapositivas para el martes', detail: 'Ayudamos a que se vean bien, y ensayas en voz alta con nosotros.', to: 'students' },
      { text: 'Todas esas fechas', detail: 'Una sola lista, con recordatorios.', to: 'students' },
      { text: 'No entiendo Excel', detail: 'Una fórmula a la vez, hasta que lo entiendas.', to: 'students' },
    ],
  },
  {
    tab: 'Familia',
    topic: 'family',
    lines: ['Todos tenemos', 'citas pendientes.', 'Nos encargamos.'],
    pile: [
      { text: 'Doctor de mamá, martes', detail: 'Hacemos la cita, anotamos las preguntas y podemos ir también.', to: 'move' },
      { text: 'Alguien que traduzca', detail: 'En persona cerca de Boston, o por teléfono.', to: 'move' },
      { text: 'Un teléfono que sirva allá', detail: 'Comparamos teléfonos y planes, y te ayudamos a configurarlo.', to: 'move' },
      { text: 'Qué va en el contenedor', detail: 'Una sola lista, del sofá al papeleo.', to: 'move' },
      { text: 'Pasajes para dos', detail: 'Precios comparados, con las maletas incluidas.', to: 'move' },
      { text: 'Cajas de fotos viejas', detail: 'Escaneadas, ordenadas y fáciles de encontrar.', to: 'photos' },
      { text: 'Papeles para el notario', detail: 'Los preparamos y ponemos la hora.', to: 'move' },
      { text: '¿Quién llama a papá?', detail: 'Nosotros, y recibes una nota.' },
    ],
  },
  {
    tab: 'Casa',
    topic: 'home',
    lines: ['Todos tenemos', 'cartas sin abrir.', 'Nos encargamos.'],
    pile: [
      { text: 'Carta de la ciudad', detail: 'Manda una foto. Te decimos qué quiere y para cuándo.', to: 'owner' },
      { text: 'Se vence el seguro del carro', detail: 'Cuidamos la fecha y te avisamos antes.', to: 'owner' },
      { text: 'Una cuenta que no cuadra', detail: 'La leemos y te ayudamos a llamar y preguntar.', to: 'owner' },
      { text: 'Otra vez sin Wi-Fi', detail: 'Lo resolvemos contigo por teléfono, o pasamos si estás cerca.' },
      { text: 'La contraseña, otra vez', detail: 'Te ayudamos a guardarlas todas en un lugar seguro.' },
      { text: 'Suscripciones que nadie usa', detail: 'Dejar, cancelar o buscar más barato. Tú decides.' },
      { text: 'Internet más barato', detail: 'Comparamos los planes que hay donde vives.', to: 'owner' },
      { text: 'Ese cajón de papeles', detail: 'Escaneado, con nombres y fácil de buscar.', to: 'owner' },
    ],
  },
  {
    tab: 'Trabajo',
    topic: 'business',
    lines: ['Todos tenemos', 'un cobro atrasado.', 'Nos encargamos.'],
    pile: [
      { text: 'Mandar las facturas', detail: 'Las hacemos, las mandamos y vemos quién pagó.', to: 'cleaning' },
      { text: '¿Quién trabaja el lunes?', detail: 'Todos reciben la lista el día antes.', to: 'cleaning' },
      { text: 'Un cliente pide precio', detail: 'Tú dices el precio. Nosotros lo escribimos y lo mandamos.' },
      { text: 'El formulario del seguro', detail: 'Llenamos lo que se puede y te preguntamos lo demás.' },
      { text: 'El sitio está desactualizado', detail: 'Texto nuevo, diseño nuevo, otra vez en línea.', to: 'zyon' },
      { text: 'Contratar a dos personas', detail: 'El anuncio, las llamadas, las entrevistas y el día de prueba.', to: 'cleaning' },
      { text: 'Horas para el pago', detail: 'Sumadas cada semana, listas para pagar.', to: 'cleaning' },
      { text: 'Un panel que sí voy a usar', detail: 'Hacemos una página solo con lo que necesitas.', to: 'cleaning' },
    ],
  },
  {
    tab: 'IA',
    topic: 'ai',
    lines: ['Todos tenemos', 'dudas sobre la IA.', 'Nos encargamos.'],
    pile: [
      { text: '¿Qué IA me sirve?', detail: 'Muchas veces basta con una. Te decimos cuál.' },
      { text: '¿Está bien esta respuesta?', detail: 'La revisamos en la fuente.' },
      { text: 'Ponerla en mi teléfono', detail: 'Juntos, con tu tipo de trabajo.' },
      { text: '¿Puedo pegar esto aquí?', detail: 'Te decimos qué debe quedarse fuera.' },
      { text: 'Usarla para más que Google', detail: 'Trae una tarea de verdad. La hacemos contigo.' },
      { text: 'Convertir audios en texto', detail: 'Hicimos una herramienta para eso, en tres idiomas.' },
      { text: 'Una tarea cada semana', detail: 'La configuramos, y una persona revisa lo que sale.' },
      { text: '¿Vale la pena pagarla?', detail: 'Vemos cómo la usarías antes de que pagues.' },
    ],
  },
]

export const hero: HubCopy['hero'] = {
  scenes: [mixedScene('Todo', ['Todos tenemos', 'algo pendiente.', 'Nos encargamos.'], scenes), ...scenes],
  intro: 'Las horas que pierdes y las oportunidades que se van casi siempre son por no tener a alguien que simplemente se encargue. Somos Charles y Vitor, dos personas de verdad que se encargan.',
  languages: 'Hablamos español, inglés y portugués. Cualquier otro idioma también funciona, con una herramienta de traducción de por medio.',
  tellUs: 'Cuéntanos qué necesitas',
  seeWork: 'Mira lo que hemos hecho',
  scenesLabel: 'Mostrar pendientes de',
  hint: 'Marca la casilla para ponerlo en tu lista. Toca la frase para ver qué haríamos.',
}
