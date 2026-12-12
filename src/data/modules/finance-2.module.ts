/**
 * FINANZAS — FINANCE-2 (CONTENIDO OFICIAL)
 * Enfoque: Crear y ejecutar un presupuesto real, identificar fugas de dinero y reducir costos sin sacrificar calidad
 */

import { SalesModuleContent } from './sales.module';

export const FINANCE_2_MODULE: SalesModuleContent = {
  "moduleId": "finance-2",
  "title": "Domina tu flujo: Crea un presupuesto real que proteja tu margen",
  "description": "Aprende a presupuestar como los grandes sin burocracia, detectando fugas de dinero y optimizando tus costos operativos para maximizar tu rentabilidad.",
  "objective": "Implementar un sistema de presupuesto y control que reduzca tus gastos innecesarios en un 15% en los próximos 90 días.",
  "duration": "3 horas",
  "difficulty": "intermediate",
  "lessons": [
    {
      "id": "lesson-1",
      "number": 1,
      "title": "Por qué los presupuestos fallan y cómo hacer uno que sí se use",
      "duration": 30,
      "keyPoints": [
        "El mito del presupuesto anual en una PyME dinámica",
        "Por qué la mayoría confunde presupuesto con adivinanza",
        "El enfoque de abajo hacia arriba para mayor precisión",
        "La diferencia entre presupuesto operativo y flujo de caja"
      ],
      "content": "La mayoría de los emprendedores odian los presupuestos porque sienten que son camisas de fuerza. Pero el problema no es el presupuesto, es la forma en que lo haces. Si te sientas en diciembre a planear todo el año siguiente, estás perdiendo el tiempo; tu PyME cambia demasiado rápido.\n\nUn presupuesto que sí funciona es un mapa vivo. Imagina a 'Doña Rosa', que tiene una cafetería. Ella solía anotar todo en un cuaderno y al final del mes esperaba que sobrara dinero. Eso no es gestionar, es rezar. Para que un presupuesto funcione, debe basarse en lo que realmente ocurrió los últimos tres meses, no en deseos.\n\nPrimero, deja de usar hojas de cálculo de 50 pestañas. Necesitas algo que puedas entender en 5 minutos. Empieza por lo que sabes que vas a gastar sí o sí: nómina, renta, servicios básicos. Luego, estima lo variable. Si no tienes claro cuánto gastaste el mes pasado, el presupuesto será basura. La clave es la simplicidad: si no puedes explicar tu presupuesto en una servilleta, es demasiado complejo.\n\nRecuerda: el presupuesto es un acuerdo contigo mismo sobre dónde quieres que se vaya tu dinero. Si no lo controlas, él terminará controlándote a ti. En esta lección, aprenderemos a crear una estructura que sea lo suficientemente flexible para sobrevivir a los cambios del mercado, pero lo suficientemente rígida para evitar que gastes de más.",
      "caseStudy": {
        "company": "Cafetería 'El Grano Feliz'",
        "problem": "La dueña intentaba proyectar ventas anuales sin revisar costos variables mensuales, resultando en un déficit constante.",
        "solution": "Implementó un presupuesto mensual basado en gastos reales de los últimos 90 días.",
        "result": "Reducción del 10% en desperdicios de insumos y mayor claridad en la toma de decisiones diarias."
      },
      "actionItems": [
        "Revisa tus estados de cuenta de los últimos 3 meses",
        "Clasifica tus gastos totales en 5 categorías generales",
        "Define un margen de error del 10% para imprevistos",
        "Dibuja el esquema básico de tus ingresos vs gastos mensuales"
      ],
      "resources": [
        {
          "id": "res-1-1",
          "title": "Checklist de gastos mensuales",
          "type": "checklist",
          "description": "Lista para asegurar que no olvidas ningún gasto"
        },
        {
          "id": "res-1-2",
          "title": "Guía de categorización",
          "type": "guide",
          "description": "Cómo agrupar tus gastos sin complicarte"
        },
        {
          "id": "res-1-3",
          "title": "Video: Errores comunes",
          "type": "video",
          "description": "Lo que debes evitar al iniciar"
        }
      ]
    },
    {
      "id": "lesson-2",
      "number": 2,
      "title": "Costos fijos vs variables: dónde está fugando tu dinero",
      "duration": 35,
      "keyPoints": [
        "Identificación de costos que puedes cortar hoy mismo",
        "El peligro de los 'gastos hormiga' empresariales",
        "Cómo la estructura de costos afecta tu punto de equilibrio",
        "Diferencia entre gasto necesario e inversión opcional"
      ],
      "content": "Muchos emprendedores creen que sus costos fijos son inamovibles. 'Tengo que pagar el internet', dicen. Sí, es cierto, pero ¿estás pagando por el paquete que realmente necesitas o por el que te vendieron? Los costos fijos se convierten en una trampa de confort.\n\nAnalicemos los costos variables. Son aquellos que suben cuando vendes más. Si tus costos variables suben más rápido que tus ingresos, estás escalando hacia la quiebra. Un ejemplo real: una pequeña agencia de diseño pagaba suscripciones de software para 10 empleados, aunque solo 6 estaban activos en proyectos. Esos 4 puestos eran una fuga silenciosa de cientos de dólares al mes.\n\nPara identificar fugas, toma tu lista de gastos y asígnales una etiqueta: 'Imprescindible', 'Necesario pero optimizable' o 'Prescindible'. Los gastos 'Prescindibles' son tus primeras víctimas. ¿Esas suscripciones de herramientas que nadie usa? Cancélalas. ¿Esa oficina más grande de lo que necesitas? Subarrienda o múdate.\n\nLa clave aquí es la visibilidad. A veces, las fugas de dinero no están en los gastos grandes, sino en la ineficiencia de los procesos que causan gastos variables inflados. Si tus envíos de producto cuestan el doble por falta de planeación logística, eso es una fuga, no un costo necesario.",
      "caseStudy": {
        "company": "Distribuidora de Repuestos 'AutoFast'",
        "problem": "Pagaban servicios de logística tercerizados sin comparar precios por volumen mensual.",
        "solution": "Auditó facturas y renegoció contratos basándose en el volumen real de envíos.",
        "result": "Ahorro del 20% en costos de logística y entrega en el primer mes."
      },
      "actionItems": [
        "Haz una lista de todos los pagos automáticos que salen de tu cuenta",
        "Cancela al menos 2 suscripciones que no usas hace un mes",
        "Pregunta a cada proveedor si hay un descuento por pago pronto o volumen",
        "Identifica qué costo variable ha subido más en los últimos 3 meses"
      ],
      "resources": [
        {
          "id": "res-2-1",
          "title": "Hoja de auditoría de costos",
          "type": "worksheet",
          "description": "Tabla para listar y clasificar gastos"
        },
        {
          "id": "res-2-2",
          "title": "Plantilla de renegociación",
          "type": "template",
          "description": "Scripts para hablar con proveedores"
        },
        {
          "id": "res-2-3",
          "title": "Checklist de suscripciones",
          "type": "checklist",
          "description": "Qué auditar en tus herramientas digitales"
        }
      ]
    },
    {
      "id": "lesson-3",
      "number": 3,
      "title": "El presupuesto de 13 semanas para PyMEs",
      "duration": 30,
      "keyPoints": [
        "Por qué 13 semanas es el periodo ideal para el control",
        "Proyectando ingresos realistas con base en historial",
        "Anticipación de picos y valles de efectivo",
        "Ajuste trimestral del plan maestro"
      ],
      "content": "Olvídate del año completo. Tres meses, o 13 semanas, es el tiempo perfecto para una PyME. Te permite ver lo suficientemente lejos para anticipar problemas de liquidez, pero lo suficientemente cerca para ejecutar cambios rápidos.\n\nEl presupuesto de 13 semanas se trata de flujo de caja. No nos importa cuándo facturas, sino cuándo entra el dinero a tu banco. En América Latina, los tiempos de cobro pueden variar. Si tienes un proyecto grande que paga a 60 días, tu presupuesto debe reflejar esa falta de efectivo hoy para que no te quedes sin pagar la nómina el próximo viernes.\n\nEstructura tu plan de 13 semanas dividiendo cada semana en columnas. En la primera línea, pon tus saldos de efectivo iniciales. Debajo, estima tus ingresos por ventas reales (seamos conservadores, no optimistas). Debajo, tus gastos fijos y variables. La última línea es el saldo final de la semana. Si alguna semana sale en rojo, tienes 13 semanas de ventaja para buscar financiamiento, ajustar gastos o presionar cobranza.\n\nEste método te quita la ansiedad de no saber si tendrás dinero para el fin de mes. Te convierte en un capitán que ve el iceberg antes de chocar, no cuando ya tienes el agujero en el barco.",
      "caseStudy": {
        "company": "Taller de Manufactura 'Metalúrgica del Sur'",
        "problem": "Tenía periodos de inactividad por falta de efectivo para comprar materia prima, a pesar de tener pedidos grandes.",
        "solution": "Adoptó el ciclo de 13 semanas para planificar compras según los pagos de clientes.",
        "result": "Eliminó paros de producción y mejoró la relación con proveedores."
      },
      "actionItems": [
        "Crea una hoja de cálculo con 13 columnas (semanas)",
        "Llena los gastos fijos que sabes que ocurrirán sí o sí",
        "Estima tus ingresos basados en tus promedios históricos",
        "Calcula el saldo final semanal y marca semanas críticas"
      ],
      "resources": [
        {
          "id": "res-3-1",
          "title": "Plantilla Presupuesto 13 Semanas",
          "type": "template",
          "description": "Excel preconfigurado para tus proyecciones"
        },
        {
          "id": "res-3-2",
          "title": "Guía de flujo de caja",
          "type": "guide",
          "description": "Cómo leer y ajustar el flujo semanal"
        },
        {
          "id": "res-3-3",
          "title": "Video tutorial de Excel",
          "type": "video",
          "description": "Cómo llenar la plantilla paso a paso"
        }
      ]
    },
    {
      "id": "lesson-4",
      "number": 4,
      "title": "Reducir costos sin dañar la operación",
      "duration": 25,
      "keyPoints": [
        "El principio de Pareto aplicado a tus gastos",
        "Optimización de procesos para gastar menos tiempo/dinero",
        "Cómo involucrar a tu equipo en la cultura del ahorro",
        "Evitar la 'tacañería' que mata la calidad"
      ],
      "content": "Hay una diferencia enorme entre ser eficiente y ser tacaño. Si reduces la calidad de tu materia prima para ahorrar 5 centavos, perderás clientes. Eso no es ahorro, es suicidio comercial. El objetivo aquí es recortar grasa, no músculo.\n\nAplica el principio de Pareto: el 80% de tus problemas de costos probablemente vienen del 20% de tus actividades. Analiza tus procesos. ¿Pasas mucho tiempo corrigiendo errores de producción? Ese re-trabajo te cuesta dinero en materiales y horas hombre. Mejorar la calidad de entrada reduce costos de salida.\n\nInvolucra a tu equipo. Ellos saben exactamente dónde se desperdicia material. A veces, una simple conversación con los empleados sobre el costo de los insumos genera soluciones creativas que tú no verías desde la oficina. Premia las sugerencias que ahorren dinero sin bajar la calidad.\n\nAnaliza tus canales de venta. ¿Tienes uno que genera muchas ventas pero tiene un costo de adquisición altísimo y márgenes pobres? Quizás reducir la inversión ahí y enfocarte en el canal más rentable sea la forma inteligente de reducir costos. Recuerda: menos es más cuando se trata de enfoque.",
      "caseStudy": {
        "company": "Empresa de Limpieza 'BrillaTodo'",
        "problem": "El costo de químicos de limpieza era muy alto debido a que los empleados no dosificaban correctamente.",
        "solution": "Implementó dispensadores automáticos y capacitó al equipo sobre el costo por litro.",
        "result": "Reducción del 30% en desperdicio de insumos sin cambiar de proveedores."
      },
      "actionItems": [
        "Identifica el 20% de tus gastos que más impacto tienen",
        "Reúne a tu equipo para pedir ideas de ahorro",
        "Elimina o automatiza una tarea manual repetitiva",
        "Calcula el costo real de una unidad de tu producto o servicio"
      ],
      "resources": [
        {
          "id": "res-4-1",
          "title": "Guía de optimización",
          "type": "guide",
          "description": "Cómo auditar procesos paso a paso"
        },
        {
          "id": "res-4-2",
          "title": "Plantilla de ideas de ahorro",
          "type": "template",
          "description": "Para recoger sugerencias del equipo"
        },
        {
          "id": "res-4-3",
          "title": "Calculadora de costo unitario",
          "type": "tool",
          "description": "Herramienta para saber cuánto cuesta realmente tu producto"
        }
      ]
    },
    {
      "id": "lesson-5",
      "number": 5,
      "title": "Revisiones financieras semanales de 30 minutos",
      "duration": 20,
      "keyPoints": [
        "Qué mirar exactamente en tu estado de cuenta",
        "La diferencia entre lo presupuestado y lo real",
        "Tomar decisiones correctivas en el momento",
        "Convertir la revisión en un hábito innegociable"
      ],
      "content": "La mayoría de los dueños de PyMEs revisan sus números solo cuando están en crisis. Eso es como conducir mirando por el espejo retrovisor. La revisión financiera semanal de 30 minutos es tu mejor defensa.\n\nReserva un bloque, preferiblemente el viernes a última hora o el lunes temprano. No intentes hacer contabilidad pesada, solo revisa tres cosas: ¿Cuánto entró? ¿Cuánto salió? y ¿Cómo se compara contra mi presupuesto de 13 semanas? Si gastaste más en marketing de lo planeado, pregúntate por qué y decide si ese gasto está justificado por las ventas.\n\nSi no revisas tus números cada semana, no tienes un presupuesto, tienes un documento histórico. La revisión semanal te permite corregir el rumbo. Si ves que una semana gastaste de más en servicios, puedes ajustar el presupuesto de la siguiente semana para compensar. Es el poder del ajuste continuo.\n\nNo busques la perfección contable, busca control operativo. Si ves una cifra extraña, investiga. A menudo descubrirás un cargo doble, una suscripción olvidada o una fuga pequeña que, de no haberse visto a tiempo, se habría convertido en un problema mayor al final del mes. La disciplina de estos 30 minutos es lo que diferencia a los emprendedores que sobreviven de los que crecen.",
      "caseStudy": {
        "company": "Consultora de Marketing 'Digital Grow'",
        "problem": "El dueño no revisaba gastos y se sorprendía con facturas de anuncios digitales que excedían su presupuesto por errores de configuración.",
        "solution": "Implementó una revisión semanal de 30 minutos para monitorear el gasto publicitario.",
        "result": "Evitó sobregiros del 15% en campañas fallidas y mejoró la tasa de retorno."
      },
      "actionItems": [
        "Bloquea 30 minutos en tu calendario para el 'viernes financiero'",
        "Compara los gastos de la semana contra tu presupuesto",
        "Anota 3 lecciones aprendidas de los gastos de la semana",
        "Ajusta la proyección de las siguientes 12 semanas según lo aprendido"
      ],
      "resources": [
        {
          "id": "res-5-1",
          "title": "Guía de revisión semanal",
          "type": "guide",
          "description": "Pasos para tu sesión de 30 minutos"
        },
        {
          "id": "res-5-2",
          "title": "Checklist de cierre semanal",
          "type": "checklist",
          "description": "Qué verificar antes de cerrar la semana"
        },
        {
          "id": "res-5-3",
          "title": "Plantilla de resumen ejecutivo",
          "type": "template",
          "description": "Formato para registrar tu progreso"
        }
      ]
    }
  ],
  "tools": [
    {
      "id": "tool-1",
      "title": "Calculadora de Punto de Equilibrio",
      "type": "tool",
      "description": "Define cuánto necesitas vender para cubrir tus costos"
    },
    {
      "id": "tool-2",
      "title": "Dashboard de control visual",
      "type": "tool",
      "description": "Gráfico simple para ver salud financiera"
    },
    {
      "id": "tool-3",
      "title": "App de rastreo de gastos",
      "type": "tool",
      "description": "Herramienta sugerida para digitalizar facturas"
    }
  ],
  "templates": [
    {
      "id": "tpl-1",
      "title": "Presupuesto Maestro 13 Semanas",
      "type": "template",
      "description": "Hoja de cálculo base para tus finanzas"
    },
    {
      "id": "tpl-2",
      "title": "Bitácora de Gastos Variables",
      "type": "template",
      "description": "Registro diario para no perder detalle"
    },
    {
      "id": "tpl-3",
      "title": "Script de negociación con proveedores",
      "type": "template",
      "description": "Guía para obtener mejores precios"
    }
  ],
  "successMetrics": [
    "Reducción del 15% en gastos operativos en 90 días",
    "Completar 12 revisiones financieras semanales seguidas",
    "Precisión del presupuesto vs real mayor al 80%"
  ],
  "nextModule": "finance-3"
} as unknown as SalesModuleContent;

export default FINANCE_2_MODULE;
