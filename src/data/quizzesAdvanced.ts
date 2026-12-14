// Evaluaciones de los módulos intermedios y avanzados (-2/-3).
// Cada quiz mide los conceptos específicos de su módulo, no los del módulo -1.

import type { Quiz } from './quizzes';

const q = (
  id: string,
  question: string,
  options: string[],
  correctAnswer: number,
  explanation: string
) => ({ id, question, type: 'multiple-choice' as const, options, correctAnswer, explanation, points: 25 });

const tf = (
  id: string,
  question: string,
  options: ['Verdadero', 'Falso'],
  correctAnswer: number,
  explanation: string
) => ({ id, question, type: 'true-false' as const, options, correctAnswer, explanation, points: 25 });

const base = { passingScore: 70, timeLimit: 15, attemptsAllowed: 3 };

export const advancedQuizzesByArea: Record<string, Quiz[]> = {
  sales: [
    {
      id: 'quiz-sales-2',
      moduleId: 'sales-2',
      title: 'Evaluación: Negociación Consultiva y Cierre sin Presión',
      description: 'Valida tu dominio sobre escucha activa, manejo de objeciones y cierre basado en valor.',
      questions: [
        q('s2-q1', 'En una venta consultiva, ¿qué proporción ideal de la conversación debe ocupar el cliente?', [
          'El vendedor debe hablar al menos el 70% del tiempo',
          'El cliente debe hablar la mayor parte del tiempo mientras el vendedor guía con preguntas',
          'La conversación debe dividirse exactamente 50/50',
          'El vendedor solo debe hablar al final para cerrar'
        ], 1, 'La venta consultiva se basa en que el cliente articule su problema. Cuando él habla, la solución se vuelve obvia.'),
        q('s2-q2', 'Un prospecto dice "está caro". La respuesta más consultiva es:', [
          'Ofrecer un descuento inmediato del 20%',
          'Defender el precio listando todas las características',
          'Reformular el valor: cuánto le cuesta el problema que resuelves frente a tu solución',
          'Decir que es el precio de mercado y terminar la reunión'
        ], 2, 'El precio solo se percibe caro cuando el valor no está claro. Conecta el costo con el problema que elimina.'),
        tf('s2-q3', 'Usar la presión y la urgencia artificial es la estrategia de cierre más efectiva en ventas B2B.', ['Verdadero', 'Falso'], 1, 'La presión genera rechazo defensivo. La urgencia real viene de que el cliente reconozca el costo de no actuar.'),
        q('s2-q4', '¿Cuál de estas preguntas es más poderosa en una negociación consultiva?', [
          '¿Tiene presupuesto aprobado para esto?',
          '¿Qué impacto concreto tiene este problema en la operación de su empresa?',
          '¿Cuándo pueden firmar el contrato?',
          '¿Prefiere la opción A o la B?'
        ], 1, 'Las preguntas sobre impacto hacen que el cliente cuantifique el dolor por sí mismo, creando la urgencia de forma honesta.')
      ],
      ...base
    },
    {
      id: 'quiz-sales-3',
      moduleId: 'sales-3',
      title: 'Evaluación: Ventas Recurrentes, Pipeline y Lealtad',
      description: 'Demuestra tu dominio sobre seguimiento, pipeline simple y maximización del valor del cliente.',
      questions: [
        q('s3-q1', 'Un follow-up que sí vende se caracteriza por:', [
          'Insistir hasta que el cliente responda',
          'Aportar valor nuevo en cada contacto: un dato, una idea o un caso de éxito',
          'Enviar solo el recordatorio del precio',
          'Contactar una vez y esperar indefinidamente'
        ], 1, 'El seguimiento que aporta valor posiciona al vendedor como aliado, no como molestia.'),
        q('s3-q2', 'El pipeline de ventas simple de un dueño de PyME debe responder a:', [
          'Cuántas cotizaciones envió esta semana',
          'En qué etapa está cada prospecto y qué acción sigue para cada uno',
          'Cuántas llamadas hizo al mes',
          'El volumen total de contactos en redes sociales'
        ], 1, 'Un pipeline útil muestra el estado real de cada oportunidad y el siguiente paso concreto, no solo actividad.'),
        q('s3-q3', 'El Lifetime Value (LTV) de un cliente es:', [
          'El precio de su primera compra',
          'Los ingresos totales que genera durante toda su relación con tu empresa',
          'El costo de adquirirlo',
          'Su nivel de satisfacción en una escala del 1 al 10'
        ], 1, 'El LTV mide el valor total de la relación. Un cliente recurrente vale mucho más que su primera factura.'),
        tf('s3-q4', 'Conseguir un cliente nuevo siempre cuesta menos en tiempo y dinero que retener a uno existente.', ['Verdadero', 'Falso'], 1, 'Falso. Adquirir cuesta 5-7 veces más que retener. La recurrencia es la vía más rentable de escalar ventas.')
      ],
      ...base
    }
  ],
  finance: [
    {
      id: 'quiz-finance-2',
      moduleId: 'finance-2',
      title: 'Evaluación: Presupuesto Real y Control de Fugas',
      description: 'Valida tu dominio sobre presupuestos vivos, categorización de gastos y detección de fugas.',
      questions: [
        q('f2-q1', 'La principal razón por la que los presupuestos empresariales fallan es:', [
          'Que son demasiado simples',
          'Que se hacen una vez y nunca se revisan contra la realidad',
          'Que usan demasiadas categorías',
          'Que requieren software especializado'
        ], 1, 'Un presupuesto es un instrumento vivo: se compara con lo real cada mes y se ajusta. Sin revisión, es ficción.'),
        q('f2-q2', '¿Cuál de estos es un gasto "fijo" en un negocio típico?', [
          'La comisión de un vendedor por cierre',
          'El arriendo del local',
          'Las materias primas por producción',
          'Los imprevistos de mantenimiento'
        ], 1, 'Los costos fijos existen aunque no vendas nada (arriendo, nómina base). Los variables escalan con la producción.'),
        q('f2-q3', 'Las "fugas de dinero" más comunes en PyMEs son:', [
          'Pagar impuestos a tiempo',
          'Suscripciones olvidadas, compras impulsivas y gastos hormiga acumulados',
          'Invertir en capacitación del equipo',
          'Mantener una reserva de emergencia'
        ], 1, 'Las fugas son gastos pequeños y repetidos que nadie revisa. Detectarlas es la primera victoria del presupuesto real.'),
        tf('f2-q4', 'Un presupuesto útil debe revisarse al menos una vez al mes comparando lo presupuestado contra lo real.', ['Verdadero', 'Falso'], 0, 'Correcto. La revisión mensual es lo que convierte un documento en una herramienta de decisión.')
      ],
      ...base
    },
    {
      id: 'quiz-finance-3',
      moduleId: 'finance-3',
      title: 'Evaluación: Optimización de Costos y Análisis de Márgenes',
      description: 'Demuestra tu dominio sobre reducción inteligente de costos y rentabilidad por producto/servicio.',
      questions: [
        q('f3-q1', 'La fórmula del margen de un producto o servicio es:', [
          'Precio de venta − costo total',
          '(Precio de venta − costo) ÷ precio de venta × 100',
          'Costo ÷ precio de venta',
          'Ingresos totales − gastos fijos'
        ], 1, 'El margen porcentual permite comparar rentabilidad entre productos distintos sin importar su precio.'),
        q('f3-q2', 'Al reducir costos de forma inteligente, la regla de oro es:', [
          'Eliminar el gasto más grande sin importar el impacto',
          'Cortar lo que no afecta los ingresos ni la calidad del cliente',
          'Reducir todo un 20% de una vez',
          'Negociar solo con el proveedor más barato'
        ], 1, 'Cortar "la grasa, no el músculo": todo gasto que protege ingreso o calidad se mantiene; el resto se optimiza.'),
        tf('f3-q3', 'El producto con más unidades vendidas siempre es el más rentable para el negocio.', ['Verdadero', 'Falso'], 1, 'Falso. Un producto puede vender mucho y dejar poco margen. Analizar márgenes por línea revela dónde está el dinero real.'),
        q('f3-q4', 'Para negociar mejor con proveedores, la palanca más efectiva es:', [
          'Amenazar con cambiar de proveedor en la primera conversación',
          'Ofrecer volumen, pago anticipado o compromiso de compra a cambio de mejor precio',
          'Pedir el precio más bajo sin dar nada a cambio',
          'Esperar a que el proveedor baje el precio solo'
        ], 1, 'Los proveedores ceden precio cuando el cliente ofrece certeza: volumen, puntualidad o exclusividad.')
      ],
      ...base
    }
  ],
  marketing: [
    {
      id: 'quiz-marketing-2',
      moduleId: 'marketing-2',
      title: 'Evaluación: Embudo de Conversión y Mensajes que Actúan',
      description: 'Valida tu dominio sobre las etapas del embudo, puntos de fricción y copywriting orientado a acción.',
      questions: [
        q('mk2-q1', 'El embudo de ventas de una PyME se resume en tres etapas:', [
          'Publicar, vender, cobrar',
          'Atraer visitantes, convertirlos en clientes, fidelizarlos',
          'Diseñar, producir, entregar',
          'Contratar, capacitar, retener'
        ], 1, 'El embudo ordena el recorrido: primero que te conozcan, luego que compren, y finalmente que vuelvan.'),
        q('mk2-q2', 'El copywriting que genera acción combina:', [
          'Largo historial de la empresa y premios recibidos',
          'Beneficio claro para el cliente + llamada a la acción específica',
          'Lenguaje técnico y terminología del sector',
          'Múltiples ofertas contradictorias en el mismo texto'
        ], 1, 'El cliente actúa cuando entiende qué gana y qué paso dar. Demasiadas opciones paralizan la decisión.'),
        tf('mk2-q3', 'La mayoría de los negocios pierde clientes en el mismo punto del embudo: conviene medir cada etapa por separado.', ['Verdadero', 'Falso'], 0, 'Correcto. Sin medir cada etapa no sabes si el problema es falta de tráfico, mala conversión o mala retención.'),
        q('mk2-q4', 'Un "punto de fricción" en el embudo es:', [
          'Un momento donde el cliente está muy contento',
          'Cualquier paso que confunde, retrasa o frustra al cliente y lo hace abandonar',
          'Una promoción temporal de precios',
          'El canal de atención al cliente'
        ], 1, 'La fricción es el enemigo silencioso: formularios largos, respuestas lentas o pasos innecesarios matan conversiones.')
      ],
      ...base
    },
    {
      id: 'quiz-marketing-3',
      moduleId: 'marketing-3',
      title: 'Evaluación: Marketing con Datos, Email y Tests A/B',
      description: 'Demuestra tu dominio sobre métricas accionables, email marketing y experimentación controlada.',
      questions: [
        q('mk3-q1', 'El ROAS (Return on Ad Spend) se calcula como:', [
          'Gasto total en publicidad ÷ ingresos del período',
          'Ingresos atribuibles a la publicidad ÷ gasto en publicidad',
          'Número de clics ÷ número de impresiones',
          'Seguidores ganados ÷ publicaciones realizadas'
        ], 1, 'ROAS > 1 significa que cada peso invertido en ads devuelve más de un peso. Es la métrica que decide presupuesto.'),
        q('mk3-q2', 'En un test A/B básico, la regla de oro es:', [
          'Cambiar todas las variables a la vez para ver el efecto completo',
          'Cambiar una sola variable por test para saber qué causó el resultado',
          'Hacer el test solo una vez con todo el público',
          'Elegir siempre la opción que más te gusta'
        ], 1, 'Cambiar una variable a la vez aísla la causa del resultado. Si cambias todo, no sabes qué funcionó.'),
        q('mk3-q3', 'La secuencia de email marketing mínima para una PyME incluye:', [
          'Solo ofertas de descuento una vez al mes',
          'Bienvenida con valor, contenido útil regular y ofertas segmentadas',
          'Correos masivos idénticos a toda la base sin segmentación',
          'Un solo email de presentación y nada más'
        ], 1, 'El email que aporta valor constante construye confianza; la oferta llega cuando el cliente ya confía.'),
        tf('mk3-q4', 'Medir "vanity metrics" (seguidores, visitas) es suficiente para decidir en qué invertir el presupuesto de marketing.', ['Verdadero', 'Falso'], 1, 'Falso. Las vanity metrics inflan el ego pero no el ingreso. Solo las métricas ligadas a conversión y margen guían decisiones de presupuesto.')
      ],
      ...base
    }
  ],
  management: [
    {
      id: 'quiz-management-2',
      moduleId: 'management-2',
      title: 'Evaluación: Delegación, Equipos y Feedback',
      description: 'Valida tu dominio sobre matriz de delegación, transferencia de contexto y feedback efectivo.',
      questions: [
        q('mg2-q1', 'Delegar bien implica transferir cuatro elementos:', [
          'Tarea, contexto, criterios de éxito y autonomía',
          'Título del cargo, salario, horario y ubicación',
          'Manual completo, certificación, uniforme y credencial',
          'Solo la instrucción verbal del primer día'
        ], 0, 'Sin contexto ni criterios de éxito, la persona improvisa. La autonomía define hasta dónde puede decidir sola.'),
        q('mg2-q2', 'El feedback que las personas sí reciben bien es:', [
          'General y guardado para la evaluación anual',
          'Específico, oportuno y con una acción concreta sugerida',
          'Siempre positivo aunque el desempeño sea malo',
          'Anónimo para evitar incomodidad'
        ], 1, '"En la reunión de ayer interrumpiste 3 veces; propongo que esperes a que terminen" es feedback útil. "Te portas mal" no lo es.'),
        q('mg2-q3', 'El cuello de botella más común del fundador en una PyME en crecimiento es:', [
          'No tener suficientes empleados',
          'Concentrar decisiones y tareas que solo él puede hacer',
          'Pagar sueldos muy altos',
          'Tener oficinas demasiado grandes'
        ], 1, 'Cuando todo pasa por el fundador, la empresa no escala. Delegar decisiones con criterios claros es la salida.'),
        tf('mg2-q4', 'Documentar un proceso antes de delegarlo es opcional si la persona es muy capaz.', ['Verdadero', 'Falso'], 1, 'Falso. La documentación es lo que permite que cualquier persona capacitada ejecute con el mismo estándar. La memoria del fundador no escala.')
      ],
      ...base
    },
    {
      id: 'quiz-management-3',
      moduleId: 'management-3',
      title: 'Evaluación: Cultura de Crecimiento y Escalamiento',
      description: 'Demuestra tu dominio sobre contratación del primer equipo, sistemas y liderazgo en crecimiento.',
      questions: [
        q('mg3-q1', 'El primer empleado de una PyME debería contratarse como:', [
          'Un "ayudante general" que haga de todo',
          'Un rol con resultado medible y responsabilidades claras',
          'Un socio sin sueldo fijo',
          'Alguien con el mismo perfil del fundador'
        ], 1, 'Un rol con resultado medible se puede evaluar y mejorar. "Ayudante general" es un pozo sin fondo de tareas.'),
        q('mg3-q2', 'Escalar una PyME sin perder la esencia cultural requiere:', [
          'Contratar la mayor cantidad de personas posible rápido',
          'Sistemas documentados + personas alineadas con los valores',
          'Contratar solo gente con más experiencia que tú',
          'Copiar la cultura de una empresa grande'
        ], 1, 'La cultura se protege con sistemas (procesos que ya funcionan) y personas que los ejecutan con los mismos valores.'),
        q('mg3-q3', 'Cuando el equipo crece rápido, el liderazgo más efectivo es:', [
          'Mantener las mismas reuniones de 2 personas',
          'Comunicación de prioridades frecuente y mecanismos simples de alineación',
          'Dejar que cada quien improvise su forma de trabajar',
          'Reuniones diarias de 3 horas para control total'
        ], 1, 'El crecimiento diluye la información. Rituales cortos y frecuentes mantienen al equipo apuntando al mismo norte.'),
        tf('mg3-q4', 'La cultura de una empresa se transmite sola a medida que el equipo crece.', ['Verdadero', 'Falso'], 1, 'Falso. Sin intencionalidad, la cultura se diluye o muta. Hay que documentar valores y reforzarlos en cada contratación y decisión.')
      ],
      ...base
    }
  ],
  operations: [
    {
      id: 'quiz-operations-2',
      moduleId: 'operations-2',
      title: 'Evaluación: Procesos Documentados y Cuellos de Botella',
      description: 'Valida tu dominio sobre SOPs de una página, identificación de cuellos de botella y procesos sin caos.',
      questions: [
        q('op2-q1', 'Un SOP (Standard Operating Procedure) de una página debe contener:', [
          'Historial completo de la empresa y organigrama detallado',
          'Objetivo, pasos numerados, responsable y errores comunes',
          'Solo el resultado esperado sin explicar cómo llegar',
          'Todos los manuales de proveedor en un solo documento'
        ], 1, 'El SOP útil es corto y accionable: qué hay que lograr, cómo se hace paso a paso y qué suele salir mal.'),
        q('op2-q2', 'Un cuello de botella en un proceso es:', [
          'La etapa más rápida del flujo',
          'La etapa donde el trabajo se acumula y retrasa todo lo demás',
          'Un empleado con muchas vacaciones',
          'Una herramienta de software costosa'
        ], 1, 'El sistema completo avanza a la velocidad de su paso más lento. Identificarlo es la primera mejora con mayor impacto.'),
        q('op2-q3', '¿Por qué documentar procesos NO es burocracia?', [
          'Porque siempre se puede delegar sin explicación',
          'Porque permite que cualquier persona capacitada ejecute con el mismo estándar sin depender del fundador',
          'Porque los clientes exigen ver los documentos internos',
          'Porque es un requisito legal en todos los países'
        ], 1, 'La documentación es la diferencia entre "solo yo sé hacerlo" y "cualquiera del equipo puede hacerlo bien".'),
        tf('op2-q4', 'Mejorar un paso que no es el cuello de botella acelera la velocidad total del proceso.', ['Verdadero', 'Falso'], 1, 'Falso. Optimizar etapas que no limitan el flujo no acelera el sistema. Hay que atacar el cuello de botella primero.')
      ],
      ...base
    },
    {
      id: 'quiz-operations-3',
      moduleId: 'operations-3',
      title: 'Evaluación: Capacidad, Estandarización y Mejora Continua',
      description: 'Demuestra tu dominio sobre medición de capacidad, procesos estandarizados y ciclo de mejora.',
      questions: [
        q('op3-q1', 'La "capacidad" de un negocio es:', [
          'Cuántos empleados tiene en total',
          'Cuántas unidades de trabajo puede entregar el sistema actual sin saturarse ni bajar calidad',
          'El tamaño del local o almacén',
          'El presupuesto anual de marketing'
        ], 1, 'Conocer la capacidad evita el caos: vender más de lo que puedes entregar destruye la reputación y al equipo.'),
        q('op3-q2', 'Un proceso "estandarizado" significa:', [
          'Que todos deben hacerlo exactamente igual sin excepciones nunca',
          'Que hay una forma documentada y probada de hacerlo bien, que cualquiera puede seguir',
          'Que se hace una sola vez y se archiva',
          'Que requiere aprobación del dueño para cada caso'
        ], 1, 'Estandarizar no es rigidez: es tener el mejor método conocido documentado, con margen para mejorar cuando aparezca uno mejor.'),
        q('op3-q3', 'El ciclo de mejora continua en una PyME consiste en:', [
          'Hacer cambios grandes una vez al año',
          'Medir → ajustar → documentar → repetir en ciclos cortos',
          'Esperar a que el problema sea grave para actuar',
          'Contratar consultores externos para cada mejora'
        ], 1, 'Las mejoras pequeñas y frecuentes componen resultados grandes. El ciclo corto permite corregir antes de que el error escale.'),
        tf('op3-q4', 'Se puede aumentar las ventas de forma sostenible sin conocer la capacidad real de entrega del negocio.', ['Verdadero', 'Falso'], 1, 'Falso. Vender por encima de la capacidad genera retrasos, errores y clientes insatisfechos. Primero capacidad, luego ventas.')
      ],
      ...base
    }
  ],
  talent: [
    {
      id: 'quiz-talent-2',
      moduleId: 'talent-2',
      title: 'Evaluación: Selección de Talento y Entrevista por Competencias',
      description: 'Valida tu dominio sobre perfiles de cargo, filtrado de candidatos y entrevistas basadas en comportamiento.',
      questions: [
        q('tl2-q1', 'Un buen perfil de cargo describe:', [
          'Una lista larga de tareas operativas',
          'El resultado que debe lograr la persona y las competencias necesarias para lograrlo',
          'Solo los años de experiencia requeridos',
          'El salario máximo disponible'
        ], 1, 'El perfil orientado a resultados atrae candidatos que entienden el impacto esperado, no solo las tareas.'),
        q('tl2-q2', 'La entrevista por competencias se basa en:', [
          'Preguntas hipotéticas: "¿qué harías si...?"',
          'Preguntas sobre comportamiento pasado: "cuéntame de una vez que..."',
          'Test de personalidad y coeficiente intelectual',
          'Referencias personales del candidato'
        ], 1, 'El comportamiento pasado es el mejor predictor del futuro. Las preguntas hipotéticas invitan a respuestas teóricas.'),
        q('tl2-q3', 'Un filtro práctico antes de la entrevista final puede ser:', [
          'Pedir la hoja de vida y revisarla solo',
          'Una micro-prueba relacionada con el trabajo real del cargo',
          'Una llamada telefónica de 5 minutos',
          'Una evaluación de ortografía en papel'
        ], 1, 'La micro-prueba revela cómo trabaja realmente la persona, no cómo se describe en la entrevista.'),
        tf('tl2-q4', 'En la entrevista ideal, la simpatía y personalidad del candidato pesan más que sus competencias demostrables.', ['Verdadero', 'Falso'], 1, 'Falso. La simpatía inicial engaña. Las competencias demostradas con ejemplos concretos predicen el desempeño real.')
      ],
      ...base
    },
    {
      id: 'quiz-talent-3',
      moduleId: 'talent-3',
      title: 'Evaluación: Retención de Talento y Compensación Inteligente',
      description: 'Demuestra tu dominio sobre señales de fuga, conversaciones 1:1 y paquetes de compensación equilibrados.',
      questions: [
        q('tl3-q1', 'Las señales de que un empleado valioso está pensando en irse incluyen:', [
          'Llegar temprano y participar en reuniones',
          'Desmotivación, ausencias frecuentes y menor iniciativa en proyectos',
          'Pedir más responsabilidades',
          'Cumplir con sus horarios siempre'
        ], 1, 'Los cambios de comportamiento son la alerta temprana. Detectarlas permite actuar antes de la renuncia.'),
        q('tl3-q2', 'Una conversación 1:1 efectiva con un colaborador clave debe:', [
          'Ser una evaluación del desempeño del trimestre',
          'Escuchar primero sus inquietudes, dar feedback y acordar acciones concretas',
          'Ser un monólogo del jefe sobre expectativas',
          'Ocurrir solo cuando hay un problema grave'
        ], 1, 'El 1:1 es un espacio de confianza: el colaborador habla de su realidad y juntos definen el siguiente paso.'),
        q('tl3-q3', 'La compensación inteligente para retener talento en una PyME es:', [
          'Pagar siempre el sueldo más alto del mercado sin importar la caja',
          'Un mix equilibrado: salario justo + beneficios + oportunidades de crecimiento',
          'Prometer bonos que nunca se pagan',
          'Ofrecer solo flexibilidad horaria sin revisar el sueldo base'
        ], 1, 'Las personas se quedan por combinación de dinero, crecimiento y sentido. No todo se resuelve con sueldo.'),
        tf('tl3-q4', 'Un empleado que presenta quejas o insatisfacción es más riesgoso para la empresa que uno silencioso y compliant.', ['Verdadero', 'Falso'], 1, 'Falso. El que se queja está comunicando; el silencioso puede irse sin aviso. Las quejas son oportunidad de retenerlo.')
      ],
      ...base
    }
  ],
  technology: [
    {
      id: 'quiz-technology-2',
      moduleId: 'technology-2',
      title: 'Evaluación: Automatización sin Programar',
      description: 'Valida tu dominio sobre tareas automatizables, herramientas no-code y retorno de la automatización.',
      questions: [
        q('tc2-q1', 'Las primeras automatizaciones que toda PyME debería implementar son las que:', [
          'Requieren programación avanzada en Python',
          'Eliminan tareas repetitivas ya dominadas: respuestas, recordatorios, reportes y seguimiento',
          'Cambian todo el modelo de negocio',
          'Solo funcionan con inteligencia artificial costosa'
        ], 1, 'Automatiza primero lo repetitivo y predecible. Las herramientas no-code lo resuelven sin programar.'),
        q('tc2-q2', 'Las herramientas "no-code" para automatización se caracterizan por:', [
          'Requerir un equipo de desarrollo dedicado',
          'Permitir crear flujos visuales sin escribir código',
          'Ser gratis siempre y para siempre',
          'Solo funcionar en grandes empresas'
        ], 1, 'No-code democratiza la automatización: conectores visuales tipo "si pasa X, haz Y" que un dueño puede configurar.'),
        tf('tc2-q3', 'Lo correcto es automatizar todos los procesos del negocio desde el primer día.', ['Verdadero', 'Falso'], 1, 'Falso. Se automatiza lo que ya funciona y es repetitivo. Automatizar un proceso caótico solo produce caos más rápido.'),
        q('tc2-q4', 'El ROI de una automatización se estima calculando:', [
          'El precio de la herramienta de software',
          'Horas ahorradas por semana × valor de la hora − costo mensual de la herramienta',
          'El número de empleados que usa la herramienta',
          'Cuántas veces se actualiza el software'
        ], 1, 'Si la automatización devuelve más de lo que cuesta en horas recuperadas, se paga sola. Ese es el criterio de decisión.')
      ],
      ...base
    },
    {
      id: 'quiz-technology-3',
      moduleId: 'technology-3',
      title: 'Evaluación: Seguridad Digital y Continuidad del Negocio',
      description: 'Demuestra tu dominio sobre respaldos 3-2-1, gestión de contraseñas y protección de activos digitales.',
      questions: [
        q('tc3-q1', 'La regla de respaldo 3-2-1 consiste en:', [
          '3 respaldos por semana, 2 personas responsables, 1 nube',
          '3 copias de los datos, en 2 medios distintos, con 1 copia fuera del sitio',
          '3 contraseñas diferentes, 2 dispositivos, 1 seguro',
          '3 antivirus, 2 firewalls, 1 contraseña maestra'
        ], 1, '3-2-1 es el estándar mínimo: si el disco muere, el local se quema y el ransomware llega, los datos sobreviven.'),
        q('tc3-q2', 'La gestión mínima indispensable de contraseñas en un negocio es:', [
          'Usar la misma contraseña en todas las cuentas para no olvidarla',
          'Un gestor de contraseñas con claves únicas por servicio + doble factor donde sea posible',
          'Anotar las claves en una hoja pegada al monitor',
          'Cambiar la contraseña una vez al año'
        ], 1, 'Las claves reutilizadas convierten una filtración en acceso total. Un gestor resuelve el problema de memoria.'),
        tf('tc3-q3', 'Un respaldo que nunca se ha probado restaurando no garantiza nada.', ['Verdadero', 'Falso'], 0, 'Correcto. Los backups corruptos o incompletos solo se descubren en la emergencia. Probar la restauración es parte del respaldo.'),
        q('tc3-q4', 'El activo digital más crítico que una PyME debe proteger es:', [
          'El logo de la empresa en alta resolución',
          'Datos de clientes, facturación y documentos legales',
          'Las fotos del equipo en redes sociales',
          'El dominio web registrado'
        ], 1, 'Perder datos de clientes o facturación puede cerrar el negocio. El resto es reemplazable; esto no.')
      ],
      ...base
    }
  ],
  customer: [
    {
      id: 'quiz-customer-2',
      moduleId: 'customer-2',
      title: 'Evaluación: Experiencia del Cliente y Mapa de Journey',
      description: 'Valida tu dominio sobre etapas del journey, momentos de verdad y eliminación de fricción.',
      questions: [
        q('cu2-q1', 'El "customer journey" de un negocio es:', [
          'El camino físico que hace el cliente hasta tu local',
          'El conjunto de etapas que vive el cliente desde conocerte hasta recomendarte',
          'La ruta que sigue tu equipo de ventas',
          'El proceso de producción de tu producto'
        ], 1, 'Mapear el journey revela dónde el cliente se ilusiona, dónde duda y dónde se va. Eso es oro para mejorar.'),
        q('cu2-q2', 'Los "momentos de verdad" que más definen la reputación de un negocio son:', [
          'El diseño del local y el uniforme del equipo',
          'Primera impresión, entrega del producto/servicio y atención post-venta',
          'El presupuesto de publicidad',
          'La antigüedad de la empresa en el mercado'
        ], 1, 'Las personas recuerdan cómo los hicieron sentir en los momentos clave, no el folleto. Ahí se gana o pierde la recompra.'),
        q('cu2-q3', 'Una forma concreta de eliminar fricción en la experiencia del cliente es:', [
          'Agregar más pasos de verificación "por seguridad"',
          'Reducir formularios largos, tiempos de respuesta y pasos innecesarios',
          'Responder solo en horario de oficina',
          'Ocultar los precios hasta la última etapa'
        ], 1, 'Cada fricción es una razón para abandonar. Menos pasos, respuestas más rápidas y transparencia siempre ganan.'),
        tf('cu2-q4', 'La experiencia del cliente solo importa durante el momento de la venta.', ['Verdadero', 'Falso'], 1, 'Falso. La experiencia abarca todo el journey: antes de comprar, durante el uso y después. La post-venta es donde se decide la recompra.')
      ],
      ...base
    },
    {
      id: 'quiz-customer-3',
      moduleId: 'customer-3',
      title: 'Evaluación: Fidelización, NPS y Programas de Lealtad',
      description: 'Demuestra tu dominio sobre medición de lealtad, recuperación de clientes y recompra rentable.',
      questions: [
        q('cu3-q1', 'El NPS (Net Promoter Score) se calcula como:', [
          'Promedio de calificaciones del 1 al 10',
          '% de promotores − % de detractores (escala 0-10)',
          'Número de clientes que vuelven ÷ total de clientes',
          'Ingresos por cliente ÷ costo de adquisición'
        ], 1, 'NPS mide disposición a recomendar, que predice crecimiento. Por encima de 50 se considera excelente.'),
        q('cu3-q2', 'Un programa de fidelización rentable premia:', [
          'Cualquier compra sin importar el margen',
          'El comportamiento que genera margen: recompra, referidos y mayor ticket',
          'Solo a los clientes que más reclaman',
          'Descuentos indiscriminados a toda la base'
        ], 1, 'Recompensar lo que quieres que se repita: el cliente que refiere o compra más merece el beneficio, no el que solo busca rebajas.'),
        q('cu3-q3', 'Un cliente que se queja insatisfecho es:', [
          'Un cliente perdido que conviene ignorar',
          'Una oportunidad: está comunicando y aún no se fue',
          'Un cliente que nunca volverá a comprar',
          'Un problema que debe resolver el equipo legal'
        ], 1, 'La queja es un regalo: el cliente te dice qué arreglar antes de irse. Recuperarlo cuesta menos que reemplazarlo.'),
        tf('cu3-q4', 'La recompra es una de las métricas más rentables de fidelización porque el cliente ya conoce y confía en el negocio.', ['Verdadero', 'Falso'], 0, 'Correcto. Vender a quien ya compró elimina el costo de adquisición y suele tener mayor ticket y menor fricción.')
      ],
      ...base
    }
  ]
};
