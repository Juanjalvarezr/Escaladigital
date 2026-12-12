/**
 * OPERACIONES — OPERATIONS-2 (CONTENIDO OFICIAL)
 * Enfoque: Documentar procesos clave (SOPs), eliminar cuellos de botella y que el negocio funcione sin el dueño
 */

import { SalesModuleContent } from './sales.module';

export const OPERATIONS_2_MODULE: SalesModuleContent = {
  "moduleId": "operations-2",
  "title": "Procesos Sin Caos: Libera tu tiempo y escala tu negocio sin depender de ti",
  "description": "Domina la documentación de procesos y elimina cuellos de botella para que tu PyME opere con fluidez.",
  "objective": "Documentar tus 3 procesos críticos y eliminar al menos dos cuellos de botella operativos en 30 días.",
  "duration": "3 horas",
  "difficulty": "intermediate",
  "lessons": [
    {
      "id": "lesson-1",
      "number": 1,
      "title": "El SOP: documentar tu proceso estrella en 1 página",
      "duration": 25,
      "keyPoints": [
        "Un SOP no es un manual de 50 páginas, es una hoja de ruta simple.",
        "Identifica tu proceso estrella: el que más dinero genera o más problemas causa.",
        "La estructura ideal: Quién, Qué, Cuándo y Cómo.",
        "El objetivo es la replicabilidad, no la perfección burocrática."
      ],
      "content": "La mayoría de los dueños de PyMEs tienen los procesos en su cabeza. Eso es una bomba de tiempo. Si te enfermas o quieres tomar vacaciones, todo se detiene. Un SOP (Standard Operating Procedure) es simplemente la forma correcta de hacer una tarea para que el resultado sea siempre igual, sin importar quién la ejecute. \n\nNo intentes escribir un libro. Si tu proceso requiere más de una página, es que estás complicando el trabajo. Para documentar tu proceso estrella, elige una tarea repetitiva (como el proceso de venta o la atención de un reclamo). \n\nUsa el formato 5W: Who (quién lo hace), What (qué herramientas necesita), When (cuándo inicia), Why (por qué es importante) y How (los pasos exactos). Si puedes grabarte haciendo la tarea mientras explicas qué haces en voz alta, ya tienes el 80% del SOP hecho. La clave es que cualquier empleado nuevo pueda leer la hoja y completar la tarea sin hacerte ni una sola pregunta. Recuerda: si no está escrito, no existe.",
      "caseStudy": {
        "company": "Repostería Dulce Aroma",
        "problem": "La dueña perdía 2 horas diarias explicando cómo decorar pasteles porque cada pastelero lo hacía a su modo.",
        "solution": "Documentaron el proceso en una hoja con fotos de referencia y tiempos exactos de horneado.",
        "result": "El desperdicio de materia prima bajó un 20% y la dueña dejó de supervisar la cocina diariamente."
      },
      "actionItems": [
        "Identifica cuál es el proceso que más tiempo te consume hoy.",
        "Grábate en video realizando ese proceso paso a paso.",
        "Transcribe el video a un documento de máximo una página.",
        "Entrega el documento a un colaborador y observa si puede ejecutarlo sin tu ayuda."
      ],
      "resources": [
        {
          "id": "res-1-1",
          "title": "Plantilla SOP de una página",
          "type": "template",
          "description": "Formato listo para rellenar."
        },
        {
          "id": "res-1-2",
          "title": "Guía de redacción simple",
          "type": "guide",
          "description": "Cómo escribir para que te entiendan."
        },
        {
          "id": "res-1-3",
          "title": "Herramienta de captura de pantalla",
          "type": "tool",
          "description": "Software recomendado para grabar procesos."
        }
      ]
    },
    {
      "id": "lesson-2",
      "number": 2,
      "title": "Cuellos de botella: encontrarlos y abrirlos",
      "duration": 30,
      "keyPoints": [
        "Un cuello de botella ocurre donde el flujo de trabajo se detiene.",
        "Busca el lugar donde se acumulan los pendientes o las quejas de clientes.",
        "El dueño suele ser el principal cuello de botella en negocios de menos de 10 personas.",
        "La regla de oro: delegar, automatizar o eliminar."
      ],
      "content": "Imagina una autopista de cuatro carriles que de repente se reduce a uno solo. Eso es un cuello de botella. En tu negocio, ocurre lo mismo. Puedes tener al mejor equipo de ventas, pero si el proceso de facturación tarda tres días, el cliente se enfría y pierdes la venta. \n\nPara encontrar tus cuellos de botella, observa dónde hay fricción. ¿Tus colaboradores siempre te preguntan lo mismo? ¿Hay tareas que se quedan estancadas en tu escritorio? ¿Los clientes reclaman que no les responden a tiempo? Esos son tus puntos rojos. \n\nUna vez detectado, aplícale el filtro de tres preguntas: ¿Se puede eliminar? (¿realmente es necesario este paso?). ¿Se puede automatizar? (¿un software puede hacerlo?). ¿Se puede delegar? (¿alguien más puede aprender esto?). Si el cuello de botella eres tú porque quieres aprobar todo, estás limitando el crecimiento de tu empresa a tu propia capacidad física. Abre el paso dejando que otros tomen decisiones pequeñas bajo una guía clara.",
      "caseStudy": {
        "company": "Agencia de Diseño Creativo",
        "problem": "El dueño aprobaba cada diseño final, causando retrasos de 48 horas en las entregas.",
        "solution": "Crearon una lista de criterios de calidad y permitieron que el líder de equipo aprobara los diseños.",
        "result": "La velocidad de entrega aumentó un 40% y el dueño recuperó 10 horas semanales."
      },
      "actionItems": [
        "Mapea tu proceso actual en un papel dibujando los pasos.",
        "Marca con rojo dónde se detiene el flujo más de 24 horas.",
        "Identifica si el responsable de ese paso eres tú.",
        "Establece una regla de delegación para ese paso específico."
      ],
      "resources": [
        {
          "id": "res-2-1",
          "title": "Mapa de flujo de procesos",
          "type": "worksheet",
          "description": "Formato para dibujar tus cuellos de botella."
        },
        {
          "id": "res-2-2",
          "title": "Matriz de delegación",
          "type": "template",
          "description": "Para decidir qué soltar."
        },
        {
          "id": "res-2-3",
          "title": "Video de análisis de flujo",
          "type": "video",
          "description": "Ejemplo real de auditoría operativa."
        }
      ]
    },
    {
      "id": "lesson-3",
      "number": 3,
      "title": "Checklists que eliminan errores costosos",
      "duration": 25,
      "keyPoints": [
        "Las checklists evitan errores por distracción, no por falta de capacidad.",
        "Úsalas para tareas de alto riesgo o alta frecuencia.",
        "Una checklist debe ser acción pura: verbos de ejecución.",
        "Revisa la checklist cada trimestre para mantenerla vigente."
      ],
      "content": "Los errores más costosos en una PyME rara vez ocurren por falta de inteligencia; ocurren por olvido. Olvidaste adjuntar el archivo, olvidaste confirmar la dirección, olvidaste cerrar la caja. Las checklists son el escudo contra el 'se me olvidó'. \n\nLa clave de una buena checklist no es la cantidad de ítems, sino la claridad. Si tienes 50 ítems, nadie la leerá. Mantén las listas en menos de 10 puntos clave. Divide las tareas en grupos lógicos. Por ejemplo, si tienes una empresa de servicios de limpieza, tu lista debería estar dividida por 'Preparación', 'Ejecución' y 'Cierre'. \n\nNo intentes recordar todo. Tu cerebro es para pensar, no para almacenar listas de tareas. Al implementar checklists, elevas el estándar de calidad de tu negocio automáticamente. Si alguien comete un error, la solución no es gritarle, es revisar si la checklist está completa o si necesita una actualización. Haz que el proceso sea el responsable, no la persona.",
      "caseStudy": {
        "company": "Taller Mecánico Rápido",
        "problem": "Había quejas frecuentes por autos entregados sin líquidos revisados o con manchas en los asientos.",
        "solution": "Implementaron una checklist obligatoria de 7 puntos que el mecánico debe firmar antes de entregar el auto.",
        "result": "Las quejas por mala entrega bajaron a cero en el primer mes."
      },
      "actionItems": [
        "Identifica una tarea donde se cometan errores frecuentes.",
        "Crea una checklist de máximo 10 puntos para esa tarea.",
        "Imprímela o ponla en formato digital accesible para el equipo.",
        "Pide al equipo que la use por una semana y recoge su retroalimentación."
      ],
      "resources": [
        {
          "id": "res-3-1",
          "title": "Biblioteca de checklists modelo",
          "type": "checklist",
          "description": "Varios ejemplos para diferentes áreas."
        },
        {
          "id": "res-3-2",
          "title": "Cómo crear checklists infalibles",
          "type": "guide",
          "description": "Principios básicos de diseño."
        },
        {
          "id": "res-3-3",
          "title": "Plantilla de checklist en Excel",
          "type": "template",
          "description": "Formato listo para imprimir."
        }
      ]
    },
    {
      "id": "lesson-4",
      "number": 4,
      "title": "Capacidad: saber cuándo ya no das abasto",
      "duration": 30,
      "keyPoints": [
        "La capacidad es la cantidad máxima de trabajo que tu sistema puede procesar.",
        "Detecta el límite antes de que el servicio al cliente colapse.",
        "Utiliza indicadores de capacidad: horas hombre, stock, tiempo de entrega.",
        "Crecer sin medir capacidad es la forma más rápida de quebrar."
      ],
      "content": "Muchos emprendedores confunden 'estar ocupado' con 'ser productivo'. La capacidad es el techo de tu negocio. Si tu negocio puede procesar 10 pedidos al día pero tú aceptas 15, vas a entregar mal, vas a quedar mal y vas a perder clientes. \n\nPara conocer tu capacidad, mide cuánto tiempo real toma cada proceso principal. No lo que 'debería' tardar, sino lo que 'realmente' tarda. Si tu equipo de ventas tarda 4 horas en cerrar un cliente y tienes dos vendedores, tu capacidad máxima semanal está limitada a las horas disponibles de ellos. \n\nEl problema ocurre cuando ignoras este techo. Cuando te acercas al 80% de tu capacidad, la calidad empieza a bajar inevitablemente. En ese punto, tienes dos opciones: o subes tus precios para filtrar demanda y mantener la calidad, o inviertes en más recursos (tecnología o personal). Nunca sacrifiques la calidad por el volumen, porque recuperar la reputación es mucho más caro que haber dicho 'no' a un cliente extra.",
      "caseStudy": {
        "company": "Consultora de Marketing",
        "problem": "Aceptaron demasiados clientes y perdieron 3 cuentas grandes por falta de seguimiento.",
        "solution": "Definieron que cada ejecutivo solo podía manejar 5 clientes a la vez.",
        "result": "Estabilizaron los ingresos y aumentaron el valor del servicio al ser más exclusivos."
      },
      "actionItems": [
        "Calcula cuántas horas hombre tienes disponibles por semana.",
        "Mide cuánto tiempo promedio toma completar una venta o servicio.",
        "Define tu capacidad máxima operativa actual.",
        "Establece una política clara sobre qué hacer cuando llegas al 80% de capacidad."
      ],
      "resources": [
        {
          "id": "res-4-1",
          "title": "Calculadora de capacidad operativa",
          "type": "tool",
          "description": "Calcula tus horas disponibles."
        },
        {
          "id": "res-4-2",
          "title": "Guía de medición de rendimiento",
          "type": "guide",
          "description": "Qué indicadores seguir."
        },
        {
          "id": "res-4-3",
          "title": "Plantilla de plan de escalado",
          "type": "template",
          "description": "Prepara tu crecimiento."
        }
      ]
    },
    {
      "id": "lesson-5",
      "number": 5,
      "title": "El proceso que se documenta solo con una plantilla",
      "duration": 20,
      "keyPoints": [
        "Estandariza la forma en que el conocimiento se guarda en tu empresa.",
        "Crea un repositorio central donde todos puedan ver los procesos.",
        "La plantilla debe ser fácil de llenar para evitar la pereza operativa.",
        "Cultura de mejora: si encuentras una forma mejor de hacer algo, actualiza el doc."
      ],
      "content": "La mayor excusa para no documentar es 'no tengo tiempo'. Por eso, necesitas que el proceso de documentar sea parte del trabajo diario. No esperes a fin de mes para 'escribir los procesos'. Crea una cultura donde, cada vez que alguien resuelve un problema nuevo, llena una plantilla simple y la sube al repositorio común. \n\nSi documentar se siente como una tarea pesada, nadie lo hará. Por eso la plantilla debe ser extremadamente simple: Problema, Solución, Pasos para ejecutarla. Si el equipo sabe que esa documentación les ahorra preguntas futuras, lo verán como una inversión y no como un gasto. \n\nConvierte a tu negocio en una organización que aprende. Cada proceso es un activo. Cuando un empleado se va, no se lleva el conocimiento; el conocimiento se queda en tu repositorio. La automatización de tu empresa empieza con este hábito simple. Si todos en tu empresa saben dónde buscar el 'cómo se hace' antes de preguntarte a ti, finalmente habrás logrado un negocio que funciona sin tu intervención constante.",
      "caseStudy": {
        "company": "Empresa de Logística",
        "problem": "Cada vez que había un problema con una ruta, cada chofer lo resolvía distinto.",
        "solution": "Implementaron una 'Wiki de Soluciones' donde cada chofer debe anotar cómo resolvió una incidencia.",
        "result": "El tiempo de resolución de problemas bajó un 50% al haber una base de conocimientos compartida."
      },
      "actionItems": [
        "Crea una carpeta compartida en la nube (Drive/Dropbox) para todos los SOPs.",
        "Crea una 'Plantilla Maestra' simple para nuevos procesos.",
        "Enseña a tu equipo cómo subir sus propias soluciones a la carpeta.",
        "Revisa la carpeta semanalmente y celebra las nuevas aportaciones."
      ],
      "resources": [
        {
          "id": "res-5-1",
          "title": "Plantilla Maestra de Procesos",
          "type": "template",
          "description": "Formato para registrar cualquier tarea."
        },
        {
          "id": "res-5-2",
          "title": "Manual de uso del repositorio",
          "type": "guide",
          "description": "Instrucciones para tu equipo."
        },
        {
          "id": "res-5-3",
          "title": "Lista de control de mejora continua",
          "type": "checklist",
          "description": "Para actualizar procesos."
        }
      ]
    }
  ],
  "tools": [
    {
      "id": "tool-1",
      "title": "Loom",
      "type": "tool",
      "description": "Grabación rápida de pantalla para documentar."
    },
    {
      "id": "tool-2",
      "title": "Notion",
      "type": "tool",
      "description": "Base de conocimientos para centralizar tus SOPs."
    },
    {
      "id": "tool-3",
      "title": "Trello",
      "type": "tool",
      "description": "Gestión visual de tareas para ver cuellos de botella."
    }
  ],
  "templates": [
    {
      "id": "tpl-1",
      "title": "SOP de una página",
      "type": "template",
      "description": "Estructura base para cualquier tarea."
    },
    {
      "id": "tpl-2",
      "title": "Checklist maestra",
      "type": "template",
      "description": "Formato para evitar errores operativos."
    },
    {
      "id": "tpl-3",
      "title": "Mapa de procesos",
      "type": "template",
      "description": "Visualización de flujo de trabajo."
    }
  ],
  "successMetrics": [
    "Número de procesos documentados (objetivo: 3).",
    "Tiempo medio ahorrado en explicaciones a empleados.",
    "Reducción del número de errores en la tarea estrella (objetivo: 50%)."
  ],
  "nextModule": "operations-3"
} as unknown as SalesModuleContent;

export default OPERATIONS_2_MODULE;
