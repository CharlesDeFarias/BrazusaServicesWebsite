import type { HubCopy } from '../types'

export const hero: HubCopy['hero'] = {
  scenes: [
    {
      tab: 'Todo',
      lines: ['¿El papeleo?', 'Nos encargamos.'],
      pile: ['Mandar las facturas', 'Carta de la ciudad', 'Doctor de mamá, martes', 'Otra vez sin Wi-Fi', 'Necesitamos un sitio web'],
    },
    {
      tab: 'Vida',
      lines: ['¿Los planes?', 'Nos encargamos.'],
      pile: ['Encontrar un terapeuta', 'Hacer la cita del chequeo', '¿Todavía quiero este trabajo?', 'Algo divertido este mes', 'Pregúntame el viernes si lo hice'],
    },
    {
      tab: 'Escuela',
      lines: ['¿Las fechas?', 'Nos encargamos.'],
      pile: ['Examen el viernes', 'La solicitud es para el domingo', '¿Puedo usar IA en esto?', 'Apuntes de tres clases', 'Escoger las materias'],
    },
    {
      tab: 'Familia',
      lines: ['¿Las llamadas?', 'Nos encargamos.'],
      pile: ['Doctor de mamá, martes', 'Alguien que traduzca', 'Un teléfono que sirva allá', 'Qué va en el contenedor', 'Pasajes para dos'],
    },
    {
      tab: 'Casa',
      lines: ['¿Las cartas?', 'Nos encargamos.'],
      pile: ['Carta de la ciudad', 'Se vence el seguro del carro', 'Una cuenta que no cuadra', 'Otra vez sin Wi-Fi', 'La contraseña, otra vez'],
    },
    {
      tab: 'Trabajo',
      lines: ['¿Las facturas?', 'Nos encargamos.'],
      pile: ['Mandar las facturas', '¿Quién trabaja el lunes?', 'Un cliente pide precio', 'El formulario del seguro', 'El sitio está desactualizado'],
    },
    {
      tab: 'IA',
      lines: ['¿La famosa IA?', 'Nos encargamos.'],
      pile: ['¿Qué IA me sirve?', '¿Está bien esta respuesta?', 'Ponerla en mi teléfono', '¿Puedo pegar esto aquí?', 'Usarla para más que Google'],
    },
  ],
  intro: 'Tienes un trabajo, un negocio o una familia, tal vez en dos países. Somos Charles y Vitor, dos personas de verdad que toman lo que se está acumulando y lo resuelven.',
  languages: 'Hablamos español, inglés y portugués. Cualquier otro idioma también funciona, con una herramienta de traducción de por medio.',
  tellUs: 'Cuéntanos qué necesitas',
  seeWork: 'Mira lo que hemos hecho',
  scenesLabel: 'Mostrar pendientes de',
  pileLabel: 'Una pila desordenada de pendientes que se acomoda y se va resolviendo',
}
