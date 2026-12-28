import type { HubCopy } from '../types'

// Same facts and same limits as en/more.ts; see the note there.
export const more: Pick<HubCopy, 'ideas' | 'faq'> = {
  ideas: {
    title: 'Y todo lo demás que nos puedes pasar',
    intro: 'Algunas cosas las hacemos cada semana, otras nos encantaría hacerlas por ti. Toca todo lo que te sirva y te decimos por dónde empezaríamos.',
    groups: [
      {
        name: 'Tu vida',
        topic: 'life',
        items: ['Encontrar un terapeuta', 'Encontrar un doctor', 'Cambiar de carrera', 'Planear un viaje', 'Metas que puedas cumplir', 'Alguien que te dé seguimiento', 'Más diversión en el calendario', 'El libro o juego que traes en la cabeza', 'Una rutina que te quede bien', 'Una decisión grande'],
        reply: 'Para tu vida, primero una conversación: qué quieres más y qué siempre se atraviesa. Saldrías con un plan corto y alguien pendiente de cómo va.',
      },
      {
        name: 'Escuela',
        topic: 'school',
        items: ['Un examen que viene', 'Un plan de estudio', 'Usar IA sin copiar', 'Entrar a la universidad', 'Escoger materias', 'Una presentación', 'Volver a estudiar'],
        reply: 'Para la escuela, manda el programa de la clase y lo último que te calificaron. Haríamos la práctica con lo que salió mal.',
      },
      {
        name: 'Tu familia',
        topic: 'family',
        items: ['Citas con el doctor', 'Alguien que vaya a traducir', 'Papás en otro país', 'Una mudanza', 'Fotos escaneadas y ordenadas', 'Álbumes, impresos o en línea', 'Teléfonos para los abuelos'],
        reply: 'Para la familia, dinos para quién es y a quién le avisamos. Haríamos una sola lista que todos puedan ver, y empezaríamos a llamar.',
      },
      {
        name: 'Tu casa',
        topic: 'home',
        items: ['Cartas y cuentas', 'Suscripciones que no usas', 'Planes de internet y teléfono', 'Wi-Fi, tele y cámaras', 'Papeles viejos escaneados', 'Vender un carro', 'Una compra grande', 'Cartas del seguro'],
        reply: 'Para la casa, manda fotos de la pila. Separaríamos lo urgente, lo que puede esperar y lo que es basura.',
      },
      {
        name: 'Tu negocio',
        topic: 'business',
        items: ['Facturas y quién te debe', 'Horarios y listas del día', 'Horas para el pago', 'Anuncios de trabajo y entrevistas', 'Mensajes de clientes', 'Un sitio web o tienda en línea', 'Aparecer en Google', 'Papeleo del estado', 'Preparar todo para el contador', 'Dejar un programa muy caro'],
        reply: 'Para el negocio, muéstranos cómo lo haces hoy, aunque sea en un cuaderno. Tomaríamos primero una tarea de la semana, para que notes la diferencia antes de pasarnos más.',
      },
      {
        name: 'Tu trabajo',
        topic: 'job',
        items: ['Hojas de cálculo', 'Un reporte que haces cada semana', 'Correo y calendario', 'Aprender las herramientas que ya tienes', 'Una herramienta pequeña solo tuya', 'Currículum y LinkedIn', 'Buscar trabajo', 'Trabajar en línea por primera vez'],
        reply: 'Para tu trabajo, dinos qué parte de la semana te pesa más y qué permite tu empresa. Empezaríamos por ahí, sin usar archivos de la empresa.',
      },
      {
        name: 'Tu creación',
        topic: 'creative',
        items: ['Una historia atorada', 'Una idea de juego', 'Canciones o videos', 'Muchas notas y nada de orden', 'Alguien con quien pensar en voz alta', 'Investigación para una escena', 'Un plan para terminarlo'],
        reply: 'Para lo creativo, cuéntanos la idea como se la contarías a un amigo. Haríamos preguntas, lo anotaríamos todo, y saldrías con el siguiente paso.',
      },
      {
        name: 'IA',
        topic: 'ai',
        items: ['Empezar a usar IA', 'Cuál vale la pena pagar', 'Ponerla en tu teléfono', 'Un asistente de IA para tu negocio', 'Una tarea que haría cada semana', 'Revisar lo que te contestó', 'Cuidar lo que es privado'],
        reply: 'Para la IA, cuéntanos algo de esta semana que te tomó demasiado tiempo. Lo haríamos una vez contigo, con IA, y verías enseguida si vale la pena.',
      },
    ],
    replyTitle: 'Por aquí empezaríamos',
    send: 'Mandarnos estas',
    clear: 'Borrar',
    note: 'Escogí',
  },
  faq: {
    title: 'Lo que la gente pregunta',
    items: [
      { title: '¿Lo mío es muy poca cosa?', detail: 'No. Una carta o una llamada es buena manera de probarnos.' },
      { title: '¿Cuánto cuesta?', detail: 'Depende del trabajo, así que primero lo vemos. Recibes un precio antes de empezar nada, y si dices que no, ahí termina.' },
      { title: '¿Quién hace el trabajo?', detail: 'Charles, Vitor y Clara. Si alguien más va a ver tus cosas, te avisamos antes.' },
      { title: '¿Esto no es pura IA?', detail: 'No. La IA no va contigo al banco ni nota que estás cansado. El trabajo lo hacemos nosotros, y usamos IA donde ahorra tiempo, como un contador usa la calculadora.' },
      { title: '¿Cuándo puedo hablar con ustedes?', detail: 'Cuando quieras. Contestamos las 24 horas, todos los días del año.' },
      { title: '¿Ponen mis cosas privadas en la IA?', detail: 'Solo cuando ayuda con tu trabajo. Si prefieres que no, dinos y esa parte la hacemos a mano.' },
      { title: '¿Pueden ayudarme si mi empresa es estricta?', detail: 'Sí. Trabajamos sin sus archivos, contraseñas ni fotos de la pantalla. Si no permite ninguna ayuda de fuera, todavía podemos encargarnos de lo de tu casa.' },
      { title: 'No hablo bien inglés. ¿Es problema?', detail: 'No. Hablamos español y portugués. Para otros idiomas usamos IA para traducir, y para trabajo constante podemos buscar a alguien que hable el tuyo.' },
      { title: '¿Van a mi casa?', detail: 'Charles va, en el área de Boston. Lo demás lo hacemos por teléfono, WhatsApp o video.' },
      { title: '¿Qué no hacen?', detail: 'No somos abogados, contadores ni doctores, y no damos consejos de inmigración. No guardamos tu dinero. Podemos preparar tus papeles y ayudarte a encontrar a la persona indicada.' },
    ],
    other: 'Preguntar otra cosa',
  },
}
