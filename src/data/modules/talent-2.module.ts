/**
 * TALENTO HUMANO — TALENT-2 (CONTENIDO OFICIAL)
 * Enfoque: Definir el perfil correcto, entrevista por competencias y onboarding que retiene
 */

import { SalesModuleContent } from './sales.module';

export const TALENT_2_MODULE: SalesModuleContent = {
  "moduleId": "talent-2",
  "title": "Contratar Bien: Cómo armar tu equipo de ensueño sin perder tiempo ni dinero",
  "description": "Aprende a captar, entrevistar y retener el talento que tu PyME necesita para escalar con solidez.",
  "objective": "Reducir tu rotación de personal en un 30% en los próximos 6 meses mediante procesos de selección y retención validados.",
  "duration": "3 horas",
  "difficulty": "intermediate",
  "lessons": [
    {
      "id": "lesson-1",
      "number": 1,
      "title": "El perfil de cargo que atrae a la persona correcta",
      "duration": 25,
      "keyPoints": [
        "Define resultados, no solo tareas",
        "El salario emocional como ventaja competitiva",
        "Evita la 'búsqueda del unicornio'",
        "Cómo redactar una oferta que filtre a los mediocres"
      ],
      "content": "Muchos emprendedores cometen el error de redactar perfiles basados en 'tareas' (ej: 'atender clientes'). Esto atrae a gente que busca cumplir un horario, no gente que busca resultados. Para una PyME, cada persona debe ser una inversión que genere retorno inmediato.\n\nEl secreto está en definir el 'resultado clave'. ¿Qué problema específico debe resolver esta persona en 90 días? Si contratas a un vendedor, el resultado no es 'vender', es 'cerrar 5 cuentas nuevas por mes'.\n\nTu oferta de empleo debe ser un imán para quienes realmente pueden lograr ese resultado. No publiques un listado aburrido de requisitos. Describe el reto y el impacto que tendrán en el negocio. Si tu presupuesto es limitado, resalta la autonomía, el aprendizaje acelerado o la flexibilidad, que son beneficios que las grandes corporaciones no pueden igualar fácilmente.\n\nRecuerda: si pides 10 años de experiencia y un dominio perfecto de 5 herramientas para un sueldo de nivel inicial, solo atraerás a personas desesperadas o sin visión clara. Sé realista sobre lo que realmente necesitas hoy para crecer, no lo que necesitarías si fueras una empresa de 500 empleados.",
      "caseStudy": {
        "company": "Distribuidora Los Andes",
        "problem": "Perdían tiempo entrevistando candidatos que no sabían ni usar un Excel básico para inventarios.",
        "solution": "Cambiaron la oferta de 'Auxiliar administrativo' a 'Gestor de inventario con meta de cero errores en stock', filtrando desde el anuncio.",
        "result": "Redujeron las entrevistas en un 60% y contrataron a alguien que optimizó el almacén en un mes."
      },
      "actionItems": [
        "Define el resultado clave único del puesto",
        "Escribe 3 beneficios no monetarios que ofreces",
        "Publica una vacante basada en retos, no en tareas",
        "Crea un requisito eliminatorio simple"
      ],
      "resources": [
        {
          "id": "res-1-1",
          "title": "Plantilla Perfil de Cargo",
          "type": "template",
          "description": "Formato para definir resultados y expectativas"
        },
        {
          "id": "res-1-2",
          "title": "Guía de beneficios no monetarios",
          "type": "guide",
          "description": "Cómo atraer talento sin disparar tu nómina"
        },
        {
          "id": "res-1-3",
          "title": "Checklist de publicación",
          "type": "checklist",
          "description": "Qué verificar antes de lanzar tu oferta"
        }
      ]
    },
    {
      "id": "lesson-2",
      "number": 2,
      "title": "Entrevista por competencias en 45 minutos",
      "duration": 30,
      "keyPoints": [
        "La regla del 80/20 en el habla",
        "Preguntas de comportamiento pasado",
        "Identifica 'banderas rojas' de actitud",
        "Toma de decisiones basada en datos"
      ],
      "content": "La mayoría de las entrevistas son una pérdida de tiempo porque el candidato cuenta lo que quiere y tú escuchas lo que esperas. Para contratar bien en una PyME, necesitas ser un detective.\n\nLa entrevista por competencias se basa en una premisa simple: la mejor forma de predecir el comportamiento futuro es observar el comportamiento pasado. Deja de preguntar '¿Cómo manejarías un cliente enojado?' y empieza a preguntar 'Cuéntame de la última vez que un cliente te gritó, ¿qué hiciste exactamente?'.\n\nTu entrevista debe durar máximo 45 minutos. Divide el tiempo: 5 minutos para romper el hielo, 35 minutos de preguntas de 'cuéntame cuándo...' y 5 minutos para que ellos pregunten. Si el candidato habla más del 80% del tiempo, vas por buen camino.\n\nBusca evidencias específicas: nombres, fechas, resultados numéricos. Si alguien dice 'siempre logramos las metas', presiona: 'Dame un ejemplo de un mes difícil donde no llegaron y cómo lo resolvieron'. Las personas que no tienen experiencia real se irán por las ramas, las personas capaces te darán detalles concretos. No contrates basándote en que 'te cayó bien' o 'se ve que tiene buena vibra'. Contrata basándote en la evidencia de su capacidad para resolver problemas.",
      "caseStudy": {
        "company": "Software SaaS 'NubeTec'",
        "problem": "Contrataban programadores simpáticos pero que nunca terminaban los proyectos a tiempo.",
        "solution": "Implementaron preguntas de 'situación-acción-resultado' sobre proyectos fallidos.",
        "result": "Filtraron el 80% de candidatos que no asumían responsabilidad personal por los errores."
      },
      "actionItems": [
        "Prepara 5 preguntas de comportamiento pasado",
        "Define qué competencia es negociable y cuál no",
        "Practica escuchar más de lo que hablas",
        "Evalúa objetivamente cada respuesta al terminar"
      ],
      "resources": [
        {
          "id": "res-2-1",
          "title": "Banco de preguntas por competencia",
          "type": "guide",
          "description": "Preguntas probadas para evaluar habilidades"
        },
        {
          "id": "res-2-2",
          "title": "Formato de evaluación",
          "type": "template",
          "description": "Puntúa a tus candidatos de forma justa"
        },
        {
          "id": "res-2-3",
          "title": "Video: Técnicas de entrevista",
          "type": "video",
          "description": "Demostración de una entrevista efectiva"
        }
      ]
    },
    {
      "id": "lesson-3",
      "number": 3,
      "title": "Los primeros 90 días: onboarding que retiene",
      "duration": 35,
      "keyPoints": [
        "El miedo del primer día es real",
        "Crea victorias tempranas (quick wins)",
        "Designa un mentor interno",
        "Revisión de expectativas a los 30, 60 y 90 días"
      ],
      "content": "El error más común en PyMEs es contratar a alguien, darle una laptop y decirle 'ahí está el trabajo'. Esto garantiza que la persona se sienta desorientada y renuncie antes del tercer mes.\n\nEl onboarding no es inducción, es integración. La meta de los primeros 90 días es que el nuevo empleado sea autónomo y productivo. Asigna un mentor: alguien de confianza que responda las preguntas 'tontas' que no se atreverán a hacerte a ti.\n\nDefine victorias tempranas para los primeros 15 días. Si es un vendedor, que haga su primera llamada; si es un administrativo, que procese su primer pago. Sentir que están aportando valor desde el principio aumenta la motivación y el compromiso.\n\nAgenda reuniones cortas de feedback a los 30, 60 y 90 días. No esperes a que algo salga mal para hablar. Pregunta: '¿Qué ha sido lo más difícil hasta ahora?', '¿Qué recursos te faltan?'. Si detectas que algo no encaja, corrígelo a tiempo o decide si fue una mala contratación antes de que pase más tiempo.",
      "caseStudy": {
        "company": "Cafetería La Esquina",
        "problem": "Los baristas nuevos renunciaban en menos de un mes porque se sentían sobrepasados en las horas pico.",
        "solution": "Crearon un plan de 90 días con entrenamiento gradual y un compañero guía.",
        "result": "Bajaron la rotación de 40% a 10% anual."
      },
      "actionItems": [
        "Diseña el plan de actividades para la primera semana",
        "Define una tarea de 'éxito temprano' para el día 15",
        "Agenda los hitos de feedback a 30-60-90 días",
        "Asigna un mentor para el nuevo colaborador"
      ],
      "resources": [
        {
          "id": "res-3-1",
          "title": "Plan de Onboarding 90 días",
          "type": "template",
          "description": "Hoja de ruta paso a paso"
        },
        {
          "id": "res-3-2",
          "title": "Checklist primer día",
          "type": "checklist",
          "description": "No olvides nada al recibir a alguien"
        },
        {
          "id": "res-3-3",
          "title": "Guía de Feedback",
          "type": "guide",
          "description": "Qué decir en las reuniones de 30/60/90 días"
        }
      ]
    },
    {
      "id": "lesson-4",
      "number": 4,
      "title": "Señales de que alguien va a renunciar (y qué hacer)",
      "duration": 25,
      "keyPoints": [
        "Cambios sutiles en la energía",
        "Menos participación en reuniones",
        "El lenguaje corporal de la desconexión",
        "Cómo tener la conversación de retención"
      ],
      "content": "Nadie renuncia de un día para otro, aunque te parezca así. La renuncia es un proceso silencioso que empieza semanas antes. Como dueño de PyME, tú eres el primero en notar los cambios si prestas atención.\n\nSeñales clave: la persona que antes proponía ideas se queda callada, se toma más días libres de repente, llega a la hora justa y se va a la hora justa, o muestra irritabilidad con sus compañeros. Esto no significa que sean malas personas, significa que ya no sienten que su futuro está en tu empresa.\n\n¿Qué hacer? No entres en pánico ni intentes retenerlos con promesas vacías. Ten una conversación honesta. 'He notado que tu energía es diferente y me gustaría saber si estamos fallando en algo o si tus metas personales han cambiado'. A veces, la persona solo necesita un cambio de responsabilidades, no un aumento de sueldo.\n\nA veces, dejar ir a alguien que ya no tiene compromiso es lo mejor para el equipo. La mediocridad se contagia rápido; un empleado desconectado baja el rendimiento de todos los que lo rodean.",
      "caseStudy": {
        "company": "Agencia de Marketing Digital X",
        "problem": "Un diseñador clave empezó a entregar tarde y sin calidad, afectando a otros clientes.",
        "solution": "El fundador tuvo una conversación abierta y descubrió que el diseñador estaba aburrido. Le dio la oportunidad de liderar un proyecto nuevo.",
        "result": "El diseñador recuperó su pasión y se quedó 2 años más."
      },
      "actionItems": [
        "Observa cambios de comportamiento en tu equipo",
        "Realiza una reunión 1 a 1 de 'ajuste de expectativas'",
        "Analiza si el problema es de motivación o de capacidad",
        "Prepara un plan de contingencia por si alguien renuncia"
      ],
      "resources": [
        {
          "id": "res-4-1",
          "title": "Escala de compromiso",
          "type": "tool",
          "description": "Evalúa el nivel de motivación de tu equipo"
        },
        {
          "id": "res-4-2",
          "title": "Guía conversación de retención",
          "type": "guide",
          "description": "Qué preguntar para salvar la relación"
        },
        {
          "id": "res-4-3",
          "title": "Worksheet de análisis",
          "type": "worksheet",
          "description": "Identifica riesgos de fuga de talento"
        }
      ]
    },
    {
      "id": "lesson-5",
      "number": 5,
      "title": "Compensación justa sin quebrar el presupuesto",
      "duration": 25,
      "keyPoints": [
        "Salario base vs. bonos por resultados",
        "Transparencia como política",
        "Revisión anual del desempeño",
        "Entiende el mercado sin ser esclavo de él"
      ],
      "content": "Pagar 'lo que dice el mercado' es peligroso para una PyME porque el mercado incluye a empresas gigantes con presupuestos infinitos. Si intentas competir solo por salario, vas a quebrar.\n\nLa estrategia ganadora es la estructura variable. Paga un salario base competitivo pero no de lujo, y vincula una parte importante del ingreso a resultados medibles. Si tu empresa gana más porque ellos producen más, todos ganan. Esto alinea los intereses de tu equipo con la salud financiera de tu negocio.\n\nSé transparente con los criterios de compensación. Si alguien quiere ganar más, debe saber exactamente qué debe lograr para obtener ese aumento. Esto elimina las peticiones de aumento basadas en 'necesidades personales' (que no son tu responsabilidad) y las cambia por peticiones basadas en 'valor aportado'.\n\nNo tengas miedo de revisar los sueldos anualmente. La inflación y el crecimiento de tu empresa deben reflejarse. Un equipo bien pagado y con metas claras es la mejor inversión para evitar los costos ocultos de la rotación, que pueden ser hasta 3 veces el salario mensual de un empleado.",
      "caseStudy": {
        "company": "Taller de Muebles Finos",
        "problem": "El dueño no podía subir salarios por falta de flujo, y sus mejores artesanos empezaban a irse.",
        "solution": "Implementó un bono mensual por cada mueble entregado sin defectos.",
        "result": "Aumentaron su productividad, bajaron el desperdicio y los artesanos ganan más por su calidad."
      },
      "actionItems": [
        "Revisa tu presupuesto de nómina actual",
        "Crea un esquema de bonos basado en metas",
        "Define claramente qué resultados disparan un aumento",
        "Comunica la política de compensación al equipo"
      ],
      "resources": [
        {
          "id": "res-5-1",
          "title": "Calculadora de bonos",
          "type": "tool",
          "description": "Determina cuánto pagar por resultados"
        },
        {
          "id": "res-5-2",
          "title": "Matriz salarial",
          "type": "template",
          "description": "Define bandas salariales para tu PyME"
        },
        {
          "id": "res-5-3",
          "title": "Checklist de compensación",
          "type": "checklist",
          "description": "Asegúrate de ser justo y sostenible"
        }
      ]
    }
  ],
  "tools": [
    {
      "id": "tool-1",
      "title": "Calculadora de Costo de Rotación",
      "type": "tool",
      "description": "Mide cuánto dinero pierdes cada vez que alguien se va"
    },
    {
      "id": "tool-2",
      "title": "CRM de Candidatos",
      "type": "tool",
      "description": "Organiza a tus prospectos de talento"
    },
    {
      "id": "tool-3",
      "title": "Matriz de Competencias",
      "type": "tool",
      "description": "Herramienta visual para evaluar habilidades"
    }
  ],
  "templates": [
    {
      "id": "tpl-1",
      "title": "Formato de Vacante Irresistible",
      "type": "template",
      "description": "Estructura de anuncio que atrae talento"
    },
    {
      "id": "tpl-2",
      "title": "Guion de Entrevista Estructurada",
      "type": "template",
      "description": "Preguntas clave para estandarizar el proceso"
    },
    {
      "id": "tpl-3",
      "title": "Plan de 90 días",
      "type": "template",
      "description": "Hoja de ruta para nuevos empleados"
    }
  ],
  "successMetrics": [
    "Disminución del tiempo de contratación",
    "Aumento en la retención a 1 año",
    "Mejora en los resultados de KPIs por empleado"
  ],
  "nextModule": "talent-3"
} as unknown as SalesModuleContent;

export default TALENT_2_MODULE;
