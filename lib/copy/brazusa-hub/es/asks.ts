import type { HubCopy } from '../types'

// Tapping a group shows what people say about it; tapping one of those shows what we'd do.
export const asks: HubCopy['asks'] = {
  title: '¿Qué tienes encima?',
  intro: 'Escoge la que más se parezca. Te mostramos qué haríamos y dónde mirar en esta página.',
  groups: [
    {
      title: 'Mi vida siempre queda para después',
      topic: 'life',
      items: [
        {
          text: 'Tengo que tomar una decisión grande y no tengo tiempo de investigar.',
          steps: [
            'Cuéntanos qué estás decidiendo y qué te preocupa.',
            'Buscamos precios, reglas, opiniones y lo que podría salir mal.',
            'Recibes una página con las opciones lado a lado. Tú escoges.',
          ],
        },
        {
          text: 'Siempre me dejo para el final.',
          steps: [
            'Cuéntanos eso que siempre aplazas.',
            'Buscamos el lugar, la hora y el precio.',
            'Va a tu calendario, y después te preguntamos cómo te fue.',
          ],
        },
      ],
    },
    {
      title: 'La escuela, mía o de mi hijo',
      topic: 'school',
      items: [
        {
          text: 'Mi hijo quiere ir a la universidad y no sé por dónde empezar.',
          steps: [
            'Mándanos la lista de universidades, si ya hay una.',
            'Ponemos cada fecha, formulario y documento en un solo lugar.',
            'Tu hijo escribe los ensayos. Nosotros cuidamos que lo demás no se atrase.',
          ],
        },
        {
          text: 'Hay un examen y no sé cómo estudiar.',
          steps: [
            'Mándanos los exámenes viejos y tus apuntes.',
            'Hacemos un plan, un tema por día.',
            'Practicas hasta que los difíciles parezcan normales.',
          ],
        },
      ],
    },
    {
      title: 'Mi familia me necesita para todo',
      topic: 'family',
      items: [
        {
          text: 'Mis papás están en Brasil y todo pasa por mí.',
          steps: [
            'Hacemos una sola lista: doctores, cuentas, teléfonos, a quién llamar.',
            'Hacemos citas, llamamos y damos seguimiento, en portugués.',
            'Recibes una nota de lo que se hizo, y deja de pasar todo por ti.',
          ],
        },
        {
          text: 'Alguien tiene que ir a cada cita.',
          steps: [
            'Dinos quién, cuándo y dónde.',
            'Hacemos la cita, anotamos las preguntas y podemos ir a traducir.',
            'Después recibes un resumen sencillo.',
          ],
        },
      ],
    },
    {
      title: 'Las cartas, las cuentas, la casa',
      topic: 'home',
      items: [
        {
          text: 'Llegó una carta y no sé qué me piden.',
          steps: [
            'Mándanos una foto.',
            'Te decimos qué dice, qué piden y para cuándo.',
            'Te ayudamos a contestarla. Si hace falta un abogado o un contador, te lo decimos.',
          ],
        },
        {
          text: 'Pago por cosas que ni uso.',
          steps: [
            'Revisamos contigo tus suscripciones y cuentas del mes.',
            'Recibes una lista: dejar, cancelar o buscar más barato.',
            'Tú decides, y te ayudamos a cancelar.',
          ],
        },
        {
          text: 'En esta casa nada se conecta con nada.',
          steps: [
            'Cuéntanos qué tienes. Las fotos de las cajas y los cables ayudan.',
            'Ponemos a funcionar juntos el Wi-Fi, la tele, la impresora y los teléfonos.',
            'Las contraseñas quedan anotadas donde las puedas encontrar.',
          ],
        },
      ],
    },
    {
      title: 'Mi negocio me maneja a mí',
      topic: 'business',
      items: [
        {
          text: 'Todavía hago facturas de noche.',
          steps: [
            'Muéstranos cómo lo haces hoy, aunque sean fotos de un cuaderno.',
            'Hacemos las facturas y las mandamos como tus clientes ya las conocen.',
            'Llevamos la cuenta de quién pagó y a quién hay que recordarle.',
          ],
        },
        {
          text: 'Necesito más clientes y no tengo sitio web.',
          steps: [
            'Cuéntanos qué haces y dónde trabajas. Con un audio basta.',
            'Lo escribimos, lo diseñamos y lo ponemos en línea.',
            'Te ponemos en Google, para que la gente cerca te encuentre y te llame.',
          ],
        },
        {
          text: 'Me pierdo en mis propias hojas y aplicaciones.',
          steps: [
            'Muéstranos el desorden. Hemos visto peores.',
            'Vemos qué miras todos los días y qué no usa nadie.',
            'Te hacemos una página sencilla para eso.',
          ],
        },
      ],
    },
    {
      title: 'El trabajo se viene conmigo a casa',
      topic: 'job',
      items: [
        {
          text: 'Paso los domingos poniéndome al día con el trabajo.',
          steps: [
            'Muéstranos qué te quita el tiempo: correo, reportes, calendario, pendientes.',
            'Tomamos lo que puedas soltar, según las reglas de tu empresa.',
            'Cada semana recibes una lista corta: hecho, en espera, te toca a ti.',
          ],
        },
        {
          text: 'Nadie más sabe hacer mi trabajo.',
          steps: [
            'Tú hablas, nosotros escribimos.',
            'Se vuelve una guía que otra persona puede seguir.',
            'Puedes tomarte un día libre.',
          ],
        },
      ],
    },
    {
      title: 'Algo que quiero crear',
      topic: 'creative',
      items: [
        {
          text: 'Tengo una idea y ningún lugar donde ponerla.',
          steps: [
            'Mándala en audios, en cualquier orden.',
            'La ordenamos y dejamos tus palabras.',
            'Sales con el siguiente paso.',
          ],
        },
        {
          text: 'Lo empecé y nunca lo terminé.',
          steps: [
            'Muéstranos lo que ya hay.',
            'Buscamos dónde se atoró y lo platicamos.',
            'Escogemos un paso para esta semana y te preguntamos cómo te fue.',
          ],
        },
      ],
    },
    {
      title: 'La IA, y por dónde empezar',
      topic: 'ai',
      items: [
        {
          text: 'Todos hablan de la IA y no sé por dónde empezar.',
          steps: [
            'Cuéntanos cómo es tu día. Buscamos los dos o tres lugares donde ayudaría.',
            'La usamos por ti, o la configuramos y te enseñamos.',
            'Recibes el resultado, revisado por una persona.',
          ],
        },
        {
          text: 'Le pregunto cosas y ya.',
          steps: [
            'Trae una tarea que haces cada semana.',
            'La hacemos juntos con IA, una vez, de principio a fin.',
            'Te quedas con los pasos, para usarlos otra vez.',
          ],
        },
      ],
    },
  ],
  other: 'Es otra cosa.',
}
