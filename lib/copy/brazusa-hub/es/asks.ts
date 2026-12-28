import type { HubCopy } from '../types'

export const asks: HubCopy['asks'] = {
  title: '¿Qué tienes encima?',
  intro: 'Toca la frase que suene a ti y mira qué haríamos.',
  send: 'Mandarnos esta',
  items: [
    {
      text: 'Todavía hago facturas de noche.',
      topic: 'business',
      inMessage: true,
      steps: [
        'Muéstranos cómo lo haces hoy, aunque sean fotos de un cuaderno.',
        'Hacemos las facturas y las mandamos como tus clientes ya las conocen.',
        'Llevamos la cuenta de quién pagó y a quién hay que recordarle.',
      ],
    },
    {
      text: 'Necesito más clientes y no tengo sitio web.',
      topic: 'business',
      inMessage: true,
      steps: [
        'Cuéntanos qué haces y dónde trabajas. Con un audio basta.',
        'Lo escribimos, lo diseñamos y lo ponemos en línea.',
        'Te ponemos en Google, para que la gente cerca te encuentre y te llame.',
      ],
    },
    {
      text: 'Todos hablan de la IA y no sé por dónde empezar.',
      topic: 'ai',
      inMessage: true,
      steps: [
        'Cuéntanos cómo es tu día. Buscamos los dos o tres lugares donde ayudaría.',
        'La usamos por ti, o la configuramos y te enseñamos.',
        'Recibes el resultado, revisado por una persona.',
      ],
    },
    {
      text: 'Paso los domingos poniéndome al día con el trabajo.',
      topic: 'job',
      inMessage: true,
      steps: [
        'Muéstranos qué te quita el tiempo: correo, reportes, calendario, pendientes.',
        'Tomamos lo que puedas soltar, según las reglas de tu empresa.',
        'Cada semana recibes una lista corta: hecho, en espera, te toca a ti.',
      ],
    },
    {
      text: 'Llegó una carta y no sé qué me piden.',
      topic: 'home',
      inMessage: true,
      steps: [
        'Mándanos una foto.',
        'Te decimos qué dice, qué piden y para cuándo.',
        'Te ayudamos a contestarla. Si hace falta un abogado o un contador, te lo decimos.',
      ],
    },
    {
      text: 'Mi hijo quiere ir a la universidad y no sé por dónde empezar.',
      topic: 'school',
      inMessage: true,
      steps: [
        'Mándanos la lista de universidades, si ya hay una.',
        'Ponemos cada fecha, formulario y documento en un solo lugar.',
        'Tu hijo escribe los ensayos. Nosotros cuidamos que lo demás no se atrase.',
      ],
    },
    {
      text: 'Mis papás están en Brasil y todo pasa por mí.',
      topic: 'family',
      inMessage: true,
      steps: [
        'Hacemos una sola lista: doctores, cuentas, teléfonos, a quién llamar.',
        'Hacemos citas, llamamos y damos seguimiento, en portugués.',
        'Recibes una nota de lo que se hizo, y deja de pasar todo por ti.',
      ],
    },
    {
      text: 'Pago por cosas que ni uso.',
      topic: 'home',
      inMessage: true,
      steps: [
        'Revisamos contigo tus suscripciones y cuentas del mes.',
        'Recibes una lista: dejar, cancelar o buscar más barato.',
        'Tú decides, y te ayudamos a cancelar.',
      ],
    },
    {
      text: 'En esta casa nada se conecta con nada.',
      topic: 'home',
      inMessage: true,
      steps: [
        'Cuéntanos qué tienes. Las fotos de las cajas y los cables ayudan.',
        'Ponemos a funcionar juntos el Wi-Fi, la tele, la impresora y los teléfonos.',
        'Las contraseñas quedan anotadas donde las puedas encontrar.',
      ],
    },
    {
      text: 'Tengo que tomar una decisión grande y no tengo tiempo de investigar.',
      topic: 'other',
      inMessage: true,
      steps: [
        'Cuéntanos qué estás decidiendo y qué te preocupa.',
        'Buscamos precios, reglas, opiniones y lo que podría salir mal.',
        'Recibes una página con las opciones lado a lado. Tú escoges.',
      ],
    },
    { text: 'Es otra cosa.', topic: 'other', inMessage: false, steps: [] },
  ],
}
