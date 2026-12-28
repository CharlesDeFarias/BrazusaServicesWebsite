import type { HubCopy } from '../types'

export const hero: HubCopy['hero'] = {
  scenes: [
    {
      tab: 'Todo',
      lines: ['Todos tenemos', 'algo pendiente.', 'Nos encargamos.'],
      pile: ['Mandar las facturas', 'Carta de la ciudad', 'Doctor de mamá, martes', 'Otra vez sin Wi-Fi', 'Necesitamos un sitio web'],
    },
    {
      tab: 'Vida',
      lines: ['Todos tenemos', 'un plan pendiente.', 'Nos encargamos.'],
      pile: ['Encontrar un terapeuta', 'Hacer la cita del chequeo', '¿Todavía quiero este trabajo?', 'Algo divertido este mes', 'Pregúntame el viernes si lo hice'],
    },
    {
      tab: 'Escuela',
      lines: ['Todos tenemos', 'fechas encima.', 'Nos encargamos.'],
      pile: ['Examen el viernes', 'La solicitud es para el domingo', '¿Puedo usar IA en esto?', 'Apuntes de tres clases', 'Escoger las materias'],
    },
    {
      tab: 'Familia',
      lines: ['Todos tenemos', 'citas pendientes.', 'Nos encargamos.'],
      pile: ['Doctor de mamá, martes', 'Alguien que traduzca', 'Un teléfono que sirva allá', 'Qué va en el contenedor', 'Pasajes para dos'],
    },
    {
      tab: 'Casa',
      lines: ['Todos tenemos', 'cartas sin abrir.', 'Nos encargamos.'],
      pile: ['Carta de la ciudad', 'Se vence el seguro del carro', 'Una cuenta que no cuadra', 'Otra vez sin Wi-Fi', 'La contraseña, otra vez'],
    },
    {
      tab: 'Trabajo',
      lines: ['Todos tenemos', 'un cobro atrasado.', 'Nos encargamos.'],
      pile: ['Mandar las facturas', '¿Quién trabaja el lunes?', 'Un cliente pide precio', 'El formulario del seguro', 'El sitio está desactualizado'],
    },
    {
      tab: 'IA',
      lines: ['Todos tenemos', 'dudas sobre la IA.', 'Nos encargamos.'],
      pile: ['¿Qué IA me sirve?', '¿Está bien esta respuesta?', 'Ponerla en mi teléfono', '¿Puedo pegar esto aquí?', 'Usarla para más que Google'],
    },
  ],
  intro: 'Las horas que pierdes y las oportunidades que se van casi siempre son por no tener a alguien que simplemente se encargue. Somos Charles y Vitor, dos personas de verdad que se encargan.',
  languages: 'Hablamos español, inglés y portugués. Cualquier otro idioma también funciona, con una herramienta de traducción de por medio.',
  tellUs: 'Cuéntanos qué necesitas',
  seeWork: 'Mira lo que hemos hecho',
  scenesLabel: 'Mostrar pendientes de',
  pileLabel: 'Una pila desordenada de pendientes que se acomoda y se va resolviendo',
}
