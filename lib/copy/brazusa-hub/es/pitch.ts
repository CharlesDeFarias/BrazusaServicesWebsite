import type { HubCopy } from '../types'

// Same facts and same limits as en/pitch.ts; see the note there.
export const pitch: Pick<HubCopy, 'why' | 'us' | 'ai' | 'job' | 'school'> = {
  why: {
    title: 'Más que un asistente',
    body: 'Un asistente tiene dos manos y un límite de horas al día. Con nosotros tienes un equipo pequeño de personas de verdad, y la herramienta que pida cada trabajo.',
    reasons: [
      { title: 'Uno de nosotros puede ir', detail: 'Charles no trabaja de nueve a cinco. Puede sentarse en tu cocina un martes, o pasar el día entero en un solo problema.' },
      { title: 'Uno de nosotros mantiene todo andando', detail: 'Vitor trabaja en línea desde Brasil y está al tanto de lo de todos los días. Si hace falta más gente, traemos a la persona indicada.' },
      { title: 'Empezamos desde donde estás', detail: 'Un cuaderno, WhatsApp, un cajón lleno de cartas. No tienes que cambiar tu manera de hacer las cosas para empezar. Primero a tu modo, y luego lo mejoramos paso a paso.' },
      { title: 'La herramienta indicada para cada cosa', detail: 'A veces es una llamada, una hoja de cálculo o ir en carro hasta allá. A veces es una aplicación nuestra, o la IA. Una persona decide, y una persona revisa el resultado.' },
    ],
    close: 'Así es como un equipo pequeño puede con tanto, por menos de lo que cuesta contratar a alguien de tiempo completo.',
  },
  us: {
    title: 'Charles y Vitor',
    body: [
      'Somos socios y trabajamos juntos desde enero de 2023. Charles está en el área de Boston y puede ir en persona. Vitor está en Brasil y mantiene todo andando en línea.',
      'Ya creábamos cosas antes de la IA. Charles hizo software en Wayfair y después llevó las operaciones de una empresa de limpieza. Vitor viene de la programación y los datos, e hizo la base de datos que usa esa empresa.',
    ],
    languages: 'Entre los dos hablamos español, inglés y portugués. ¿Hablas otro idioma? Usamos IA para traducir, y cuando el trabajo es constante podemos traer a alguien que hable el tuyo.',
    hours: 'Contestamos las 24 horas, todos los días del año.',
    privacy: 'Lo que nos das sigue siendo tuyo. Solo lo ve quien está trabajando en eso.',
    team: 'El equipo creció este año. Clara, la hermana de Vitor, se encarga de que los trabajos de cada día queden revisados y cerrados, y pensamos seguir creciendo.',
    photo: 'Aquí va una foto de los dos',
  },
  ai: {
    title: 'El trabajo lo hacen personas. La IA es solo una de nuestras herramientas.',
    body: 'Una persona lee tu mensaje, piensa el problema y revisa todo antes de que te llegue. La IA está en la caja de herramientas, junto al teléfono y la hoja de cálculo.',
    turn: 'Todos dicen que va a cambiar el mundo, y tú todavía le preguntas lo que le preguntarías a Google. Nosotros estamos en medio: dices lo que necesitas a tu manera, y le sacamos provecho por ti.',
    items: [
      { title: 'La usamos por ti', detail: 'Mándanos un audio. Escogemos la herramienta, hacemos el trabajo y revisamos lo que sale.' },
      { title: 'La configuramos contigo', detail: 'En tu teléfono o computadora, con tu tipo de trabajo. Te quedas sabiendo qué preguntarle.' },
      { title: 'Creamos cosas con ella', detail: 'Un sitio web, una aplicación pequeña, una hoja que se llena sola. Ya las hacíamos antes de la IA, y ahora las hacemos más rápido.' },
      { title: 'Te decimos cuándo no usarla', detail: 'Hay cosas que no deben ir a una IA, y a veces se equivoca con toda seguridad. Sabemos dónde mirar.' },
    ],
    builtTitle: 'Cosas que creamos y usamos',
    built: [
      'La aplicación que una empresa de limpieza usa todos los días',
      'Una base de datos con sus trabajos, equipos y facturas',
      'Una herramienta que convierte audios en texto, en tres idiomas',
      'Un escáner que permite buscar en papeles viejos',
      'Una aplicación para ordenar más de 30 mil fotos de nuestra propia familia',
      'Sitios web, incluido este',
    ],
    send: 'Pregúntanos sobre IA',
    ask: 'Quiero ayuda con la IA.',
  },
  job: {
    title: '¿Demasiado en tu escritorio?',
    body: 'Llevas un edificio, un equipo o un sistema que nadie más entiende, y te sigue hasta tu casa. Podemos quitarte mucho de eso sin ver nada que sea de tu empresa.',
    ruleTitle: 'Las reglas de tu empresa van primero',
    rule: 'Sin archivos de la empresa, sin contraseñas, sin fotos de la pantalla. Si hay reglas sobre ayuda de fuera o IA, las seguimos.',
    items: [
      { title: 'Investigamos', detail: 'Proveedores, reglas, precios, cómo lo resolvieron otros. Todo de fuentes públicas.' },
      { title: 'Te enseñamos las herramientas que ya tienes', detail: 'Excel, Outlook, los atajos que nadie te mostró. Practicamos con números inventados.' },
      { title: 'Te ayudamos a crear la tuya', detail: 'Una lista, una plantilla, una herramienta pequeña que hace la parte aburrida. La haces con nosotros al lado, así que es tuya.' },
      { title: 'Nos encargamos del resto de tu vida', detail: 'Citas, cuentas, el carro, el viaje. Nada de eso es asunto de tu empresa.' },
    ],
    inside: 'Si tu empresa quiere contratarnos, también podemos trabajar con los archivos reales, con el acceso y los límites que ponga.',
    send: 'Cuéntanos de tu trabajo',
    ask: 'Tengo demasiado en mi escritorio.',
  },
  school: {
    title: 'Los estudiantes ya usan IA. Les enseñamos a aprender con ella.',
    body: 'Cualquier nivel, desde la primaria hasta quien vuelve a estudiar a los cincuenta.',
    quote: 'Pídele al entrenador que te cuide, no que levante la pesa por ti.',
    quoteBy: 'Charles, a un estudiante este semestre',
    items: [
      { title: 'Empezamos desde donde está el estudiante', detail: 'Tal vez hoy la IA le hace casi toda la tarea. Sin sermones. Partimos de ahí y cada semana le devolvemos un poco más, hasta que pueda hacerlo y sepa que puede.' },
      { title: 'Práctica con sus propios errores', detail: 'Manda los exámenes viejos. Hacemos problemas nuevos con lo que salió mal.' },
      { title: 'El examen de práctica, primero en papel', detail: 'Números nuevos, y nada de ver las respuestas antes de intentarlo.' },
      { title: 'IA que explica', detail: 'Le pregunta por la que falló. No le pide la respuesta de la que tiene que entregar.' },
      { title: 'Los apuntes, en juego de preguntas', detail: 'Las que falla salen primero.' },
      { title: 'Un tema por día', detail: 'Un plan que termina la noche antes del examen, con tiempo para dormir.' },
      { title: 'En voz alta', detail: 'Diapositivas, una sola tarjeta y un ensayo antes de hablar frente a la clase.' },
    ],
    rule: 'El trabajo es del estudiante, y seguimos las reglas de IA de cada clase.',
    send: 'Cuéntanos del estudiante',
    ask: 'Quiero ayuda con la escuela.',
  },
}
