/**
 * TALENTO HUMANO — TALENT-3 (CONTENIDO OFICIAL)
 * Enfoque: Clima laboral, comunicación interna, compensación justa y señales de alerta de rotación
 */

import { SalesModuleContent } from './sales.module';

export const TALENT_3_MODULE: SalesModuleContent = {
  "moduleId": "talent-3",
  "title": "Blindaje de Talento: Retén a tus mejores sin gastar de más",
  "description": "Aprende a detectar cuándo tu equipo quiere irse y diseña esquemas de compensación competitivos para retener el talento clave de tu PyME.",
  "objective": "Reducir la tasa de rotación voluntaria de personal clave en un 20% durante los próximos 6 meses.",
  "duration": "3 horas",
  "difficulty": "advanced",
  "lessons": [
    {
      "id": "lesson-1",
      "number": 1,
      "title": "Detectando señales de fuga antes de que sea tarde",
      "duration": 25,
      "keyPoints": [
        "Cambios sutiles en la actitud y compromiso",
        "La caída en la productividad como indicador silencioso",
        "El lenguaje no verbal en las reuniones de equipo",
        "Por qué las entrevistas de salida suelen ser engañosas"
      ],
      "content": "Como dueño de negocio, no necesitas una bola de cristal para saber quién está buscando trabajo afuera. El talento no se va de un día para otro; empieza a desconectarse semanas antes. \n\nObserva los cambios de patrón: si ese empleado que siempre proponía mejoras ahora se queda callado, o si alguien que nunca faltaba empieza a llegar tarde o pedir permisos constantes por 'citas médicas', estás ante una bandera roja. No es rebeldía, es desapego emocional.\n\nEn una agencia de marketing pequeña, una diseñadora estrella empezó a ausentarse de las reuniones de café tras el almuerzo. Antes era el alma del grupo, pero su energía cambió. El dueño lo notó, pero no hizo nada hasta que recibió la renuncia. El error fue no preguntar '¿cómo te sientes?' cuando el cambio era evidente. \n\nDebes implementar conversaciones de retención, no de evaluación. Cuando detectes el patrón, invita a la persona a un café fuera de la oficina. Haz preguntas abiertas: '¿Qué parte de tu rol te está drenando más energía esta semana?' o '¿Qué debería cambiar aquí para que te sientas con más impulso?'. No intentes venderle por qué debería quedarse, escucha lo que no te están diciendo. A veces, solo necesitan sentir que su frustración es validada o que tienen un camino de crecimiento que hoy no ven claro.",
      "caseStudy": {
        "company": "Logística Express Local",
        "problem": "Perdieron a 3 jefes de ruta en 2 meses sin aviso previo.",
        "solution": "Implementaron un check-in mensual de 10 minutos enfocado solo en el bienestar personal.",
        "result": "Redujeron la rotación imprevista a cero en el siguiente trimestre."
      },
      "actionItems": [
        "Identifica a tus 3 empleados críticos y observa su comportamiento semanal.",
        "Programa reuniones 1:1 informales esta semana con tu equipo clave.",
        "Lleva un registro discreto de cambios en actitud o desempeño.",
        "Prepara una pregunta de apertura empática para evitar defensivas."
      ],
      "resources": [
        {
          "id": "res-1-1",
          "title": "Checklist de señales de alerta",
          "type": "checklist",
          "description": "Lista de comportamientos que indican desconexión."
        },
        {
          "id": "res-1-2",
          "title": "Guía de conversación 1:1",
          "type": "guide",
          "description": "Cómo hablar sin que parezca una entrevista."
        },
        {
          "id": "res-1-3",
          "title": "Plantilla de bitácora de talento",
          "type": "template",
          "description": "Formato para seguimiento discreto."
        }
      ]
    },
    {
      "id": "lesson-2",
      "number": 2,
      "title": "Compensación inteligente: Pagar lo justo sin quebrar la caja",
      "duration": 30,
      "keyPoints": [
        "El sueldo no es el único motor de retención",
        "Estructura de bonos basados en objetivos medibles",
        "Beneficios no monetarios que los empleados valoran",
        "Cómo negociar aumentos cuando el presupuesto es limitado"
      ],
      "content": "Tu PyME no puede competir con Google en sueldos base, y no pasa nada. Si intentas ganar la guerra de salarios, vas a quebrar. El secreto está en la 'compensación total'. \n\nPrimero, audita tu mercado. Usa portales de empleo locales para saber el rango salarial de tu industria. Si pagas el promedio, estás bien. Si pagas menos, necesitas compensar con flexibilidad. \n\nImplementa bonos variables atados a rentabilidad o eficiencia. En lugar de subir el sueldo fijo un 15% (lo cual aumenta tus cargas sociales y compromete tu flujo de caja), diseña un bono trimestral si el equipo logra reducir desperdicios o aumentar las ventas. Así, el dinero sale de los resultados generados, no de tu ahorro.\n\nPiensa en los beneficios con alto valor percibido y bajo costo real: el viernes de salida a las 2 PM, la posibilidad de trabajar desde casa dos días a la semana, o un pequeño presupuesto para capacitación técnica. Para un padre de familia, salir temprano un viernes vale más que un bono de 50 dólares. La clave es preguntar qué valoran ellos. A veces, la mejor retención es simplemente darles autonomía real sobre sus procesos.",
      "caseStudy": {
        "company": "Panadería Boutique",
        "problem": "Costos laborales altos y baja rentabilidad.",
        "solution": "Cambiaron sueldos base fijos por un sistema de salario base + bono por reducción de merma.",
        "result": "Los empleados aumentaron su ingreso mensual y el desperdicio bajó 25%."
      },
      "actionItems": [
        "Investiga los sueldos promedio de tu sector hoy.",
        "Define un KPI simple para un bono por productividad.",
        "Encuesta a tu equipo sobre qué beneficios no monetarios valoran.",
        "Calcula el costo máximo que puedes asumir por empleado adicional."
      ],
      "resources": [
        {
          "id": "res-2-1",
          "title": "Calculadora de bonos",
          "type": "tool",
          "description": "Hoja de cálculo para simular bonos."
        },
        {
          "id": "res-2-2",
          "title": "Encuesta de beneficios",
          "type": "template",
          "description": "Plantilla para conocer las preferencias del equipo."
        },
        {
          "id": "res-2-3",
          "title": "Guía de compensación total",
          "type": "guide",
          "description": "Manual para diseñar paquetes atractivos."
        }
      ]
    },
    {
      "id": "lesson-3",
      "number": 3,
      "title": "Clima laboral: El impacto de una cultura sin fricciones",
      "duration": 25,
      "keyPoints": [
        "Eliminar las jerarquías tóxicas y el micro-management",
        "La importancia de la claridad en los procesos",
        "Celebrar las pequeñas victorias para elevar la moral",
        "Cómo manejar a una persona negativa que contagia al resto"
      ],
      "content": "El clima laboral no se construye con mesas de ping-pong, se construye con respeto y claridad. El trabajador promedio de una PyME no se va porque el trabajo sea duro, se va porque su jefe es errático o porque siente que nadie valora su esfuerzo.\n\nLa fricción innecesaria mata la motivación. Si cada vez que un empleado quiere tomar una decisión, tiene que pasar por ti y esperar 3 días, estás creando un cuello de botella que agota a cualquiera. La retención empieza por delegar y confiar. \n\nCuando alguien comete un error, la reacción define tu cultura. Si gritas, creas miedo. Si analizas el proceso, creas aprendizaje. La gente se queda en empresas donde siente que puede crecer, no donde siente que debe esconder sus errores para no ser sancionada. Si tienes a alguien que es un 'cáncer' en el equipo (aunque sea productivo), retenerlo te costará más caro a largo plazo porque ahuyentará a los mejores.",
      "caseStudy": {
        "company": "Taller Mecánico Especializado",
        "problem": "Alta rotación de ayudantes técnicos.",
        "solution": "Implementaron un tablero visual donde cada quien registra su logro diario y se celebra el viernes.",
        "result": "El clima mejoró y se redujo la rotación en un 30%."
      },
      "actionItems": [
        "Identifica un proceso que genere fricción y simplifícalo.",
        "Establece una política de 'error constructivo' esta semana.",
        "Haz un ejercicio de reconocimiento público por un logro menor.",
        "Evalúa si alguien en tu equipo está dañando la moral grupal."
      ],
      "resources": [
        {
          "id": "res-3-1",
          "title": "Plan de mejora de clima",
          "type": "worksheet",
          "description": "Formato para autodiagnóstico."
        },
        {
          "id": "res-3-2",
          "title": "Manual de delegación efectiva",
          "type": "guide",
          "description": "Cómo soltar el control sin perder calidad."
        },
        {
          "id": "res-3-3",
          "title": "Checklist de cultura sana",
          "type": "checklist",
          "description": "Puntos de control para el dueño."
        }
      ]
    },
    {
      "id": "lesson-4",
      "number": 4,
      "title": "Comunicación interna: La herramienta de retención más barata",
      "duration": 20,
      "keyPoints": [
        "Mantener al equipo alineado con la visión real",
        "Escucha activa frente a la instrucción unidireccional",
        "El valor de las reuniones breves (daily stand-ups)",
        "Transparencia financiera moderada para generar confianza"
      ],
      "content": "La mayoría de los empleados renuncia a su jefe, no a su trabajo. Y esto ocurre casi siempre por falta de comunicación clara. ¿Saben ellos hacia dónde va la empresa? ¿Entienden cómo su trabajo diario contribuye al éxito del negocio?\n\nNo asumas que ellos saben lo que tú tienes en la cabeza. Necesitas establecer rituales de comunicación. Una reunión breve de 10 minutos cada lunes para alinear prioridades y una reunión mensual para revisar metas es más que suficiente. \n\nSé transparente con los desafíos. Si el mes fue difícil, comunícalo. Si fue excelente, compártelo. Cuando los empleados entienden el 'por qué' de las decisiones, su compromiso aumenta. La comunicación no es solo informar, es invitar al equipo a ser parte de la solución. Si escuchas sus ideas para mejorar el negocio, automáticamente les estás dando un motivo de peso para quedarse: se sienten dueños de los resultados, no solo empleados cumpliendo órdenes.",
      "caseStudy": {
        "company": "Software para PyMES",
        "problem": "El equipo de desarrollo se sentía desconectado del propósito.",
        "solution": "Comenzaron a mostrarles el feedback positivo de los clientes finales cada semana.",
        "result": "Aumentó la motivación y la retención del equipo técnico."
      },
      "actionItems": [
        "Instaura una reunión semanal de 15 minutos de alineación.",
        "Comparte un éxito o un reto real con el equipo.",
        "Pregunta a tu equipo: ¿Qué información necesitan para hacer mejor su trabajo?",
        "Crea un canal de comunicación centralizado para evitar chismes."
      ],
      "resources": [
        {
          "id": "res-4-1",
          "title": "Guion para reunión semanal",
          "type": "template",
          "description": "Estructura para reuniones de 15 min."
        },
        {
          "id": "res-4-2",
          "title": "Matriz de comunicación interna",
          "type": "tool",
          "description": "Para saber qué comunicar y cuándo."
        },
        {
          "id": "res-4-3",
          "title": "Plantilla de feedback constructivo",
          "type": "template",
          "description": "Formato para dar retroalimentación."
        }
      ]
    },
    {
      "id": "lesson-5",
      "number": 5,
      "title": "Construyendo tu plan de retención a largo plazo",
      "duration": 30,
      "keyPoints": [
        "Diseño de un plan de carrera (aunque sea pequeño)",
        "La importancia de la capacitación continua",
        "Crear una marca empleadora desde dentro",
        "Evaluación final de riesgos de rotación en tu empresa"
      ],
      "content": "Retener no es un acto heroico puntual, es una estrategia constante. Ahora que tienes las herramientas, es momento de formalizar un plan. No necesitas un departamento de Recursos Humanos de 10 personas, necesitas un sistema sencillo que funcione sin que tú tengas que estar encima todo el día.\n\nDefine qué significa crecer en tu empresa. Si no tienen un horizonte de crecimiento, se irán al primer competidor que les ofrezca una silla más cómoda o un título más llamativo. ¿Puedes ofrecerles aprender una nueva habilidad o manejar un proyecto especial? \n\nInvierte en su formación. Pagar un curso online de 50 dólares sobre un tema que les apasione puede ser la diferencia entre que se queden un año más o se vayan mañana. Finalmente, crea una cultura de 'puertas abiertas' donde cualquier persona se sienta cómoda de hablar antes de buscar otro empleo. Si logras que tu equipo se sienta escuchado, valorado y compensado con justicia, te convertirás en el empleador donde todos quieren trabajar en tu zona. Eso es, a la larga, lo que hará que tu PyME sea invencible.",
      "caseStudy": {
        "company": "Consultora de Negocios",
        "problem": "Talento senior se iba por falta de retos.",
        "solution": "Crearon un programa de intraemprendimiento donde los empleados lideran nuevas líneas de negocio.",
        "result": "Retuvieron al equipo principal y aumentaron la facturación un 40%."
      },
      "actionItems": [
        "Define 3 metas de crecimiento para tus empleados clave.",
        "Asigna un presupuesto anual pequeño para formación individual.",
        "Realiza una auditoría final de rotación posible hoy.",
        "Escribe tu visión de empleador ideal y compártela."
      ],
      "resources": [
        {
          "id": "res-5-1",
          "title": "Plan de desarrollo individual",
          "type": "template",
          "description": "Documento para trazar el crecimiento."
        },
        {
          "id": "res-5-2",
          "title": "Checklist de retención anual",
          "type": "checklist",
          "description": "Pasos para asegurar el talento año tras año."
        },
        {
          "id": "res-5-3",
          "title": "Guía de marca empleadora",
          "type": "guide",
          "description": "Cómo hacer que tu empresa sea un lugar deseado."
        }
      ]
    }
  ],
  "tools": [
    {
      "id": "tool-1",
      "title": "Calculadora de Costos de Rotación",
      "type": "tool",
      "description": "Mide cuánto dinero pierdes cada vez que alguien se va."
    },
    {
      "id": "tool-2",
      "title": "Matriz de Talento (9-box simplificada)",
      "type": "tool",
      "description": "Clasifica a tu personal por desempeño y potencial."
    },
    {
      "id": "tool-3",
      "title": "Tablero de Control de Clima (Dashboard)",
      "type": "tool",
      "description": "Tracking mensual de satisfacción del equipo."
    }
  ],
  "templates": [
    {
      "id": "tpl-1",
      "title": "Plantilla de Entrevista de Permanencia",
      "type": "template",
      "description": "Preguntas clave para retener antes de que renuncien."
    },
    {
      "id": "tpl-2",
      "title": "Modelo de Bonos por Desempeño",
      "type": "template",
      "description": "Estructura legal y operativa para bonos."
    },
    {
      "id": "tpl-3",
      "title": "Plan de Carrera 1-a-1",
      "type": "template",
      "description": "Hoja de ruta para el crecimiento del empleado."
    }
  ],
  "successMetrics": [
    "Tasa de rotación anual medida",
    "Incremento en el puntaje de satisfacción del clima laboral",
    "Reducción de costos en procesos de reclutamiento"
  ],
  "nextModule": "talent-1"
} as unknown as SalesModuleContent;

export default TALENT_3_MODULE;
