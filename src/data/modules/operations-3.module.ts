/**
 * OPERACIONES — OPERATIONS-3 (CONTENIDO OFICIAL)
 * Enfoque: Ciclo PDCA, eliminar desperdicios, indicadores operativos simples y cultura de mejora incremental
 */

import { SalesModuleContent } from './sales.module';

export const OPERATIONS_3_MODULE: SalesModuleContent = {
  "moduleId": "operations-3",
  "title": "Máquina Eficiente: Optimiza tu Operación y Escala sin Estrés",
  "description": "Domina el ciclo de mejora continua para eliminar cuellos de botella y estandarizar tu negocio sin burocracia.",
  "objective": "Aumentar tu capacidad productiva en un 20% y reducir errores operativos en un 30% en 90 días.",
  "duration": "3 horas",
  "difficulty": "advanced",
  "lessons": [
    {
      "id": "lesson-1",
      "number": 1,
      "title": "Capacidad: Identifica tu techo antes de que colapse",
      "duration": 30,
      "keyPoints": [
        "Diferencia entre estar ocupado y ser productivo",
        "Cómo calcular tu capacidad máxima real",
        "Señales tempranas de sobrecarga operativa",
        "El costo oculto de los cuellos de botella"
      ],
      "content": "Muchos emprendedores confunden el caos con el crecimiento acelerado. Si tú o tu equipo están trabajando 12 horas al día para sacar exactamente el mismo volumen de producción que hace tres meses, no estás creciendo, simplemente estás operando al límite absoluto de tu capacidad instalada. La capacidad real no es una medida de cuántas horas logras exprimir de tus empleados, sino de cuánto valor eres capaz de entregar en un periodo de tiempo determinado sin que el sistema colapse. Si tu panadería tiene capacidad para hornear 100 panes por hora y recibes pedidos por 150, ahí tienes un cuello de botella crítico. Ignorar este límite genera clientes insatisfechos por retrasos, empleados quemados por el exceso de carga y una pérdida directa de dinero por ineficiencia.\n\nPara identificar si tu capacidad llegó a su límite, aplica la regla del 80/20: analiza qué tareas consumen el 80% del tiempo de tu equipo. Si la mayor parte del tiempo se va en corregir errores, atender urgencias o realizar tareas repetitivas de poco valor, tu capacidad está siendo secuestrada por la ineficiencia. Imaginemos el caso de una empresa llamada Logística Rápida, que gestionaba envíos de paquetería. Al notar que su personal administrativo dedicaba 6 horas diarias solo a reingresar datos manuales, descubrieron que su capacidad de entrega estaba limitada por el papeleo, no por la cantidad de camiones. Al automatizar el registro, su capacidad aumentó un 30% sin contratar a nadie.\n\nEs fundamental medir el tiempo de ciclo, que es el tiempo total desde que recibes un pedido hasta que lo entregas al cliente. Si ese indicador aumenta semana a semana, tu operación está sangrando eficacia. Otro ejemplo es una pequeña consultora de software que detectó que su capacidad estaba estancada porque sus programadores dedicaban la mitad de su jornada a responder correos de soporte técnico. Al separar los roles, lograron triplicar su capacidad de entrega de proyectos. El éxito no se trata de trabajar más duro, sino de liberar capacidad eliminando los obstáculos que impiden que tu negocio fluya con naturalidad. Recuerda: identificar tu techo es el primer paso para derribarlo y construir una estructura que pueda escalar sin romperse en el proceso.",
      "caseStudy": {
        "company": "Imprenta Rápida del Valle",
        "problem": "El dueño no podía aceptar más pedidos porque el equipo perdía 4 horas diarias buscando archivos de impresión.",
        "solution": "Implementaron un sistema de organización de archivos compartido y una hoja de ruta simple de flujo de trabajo.",
        "result": "Aumentaron su capacidad de producción en un 25% sin contratar más personal ni comprar máquinas nuevas."
      },
      "actionItems": [
        "Mide cuánto tiempo toma completar tu servicio principal hoy",
        "Identifica qué tarea específica causa más retrasos",
        "Calcula cuántas horas adicionales podrías liberar si eliminaras esa tarea",
        "Comunica al equipo la meta de reducir el tiempo de ciclo en un 10%"
      ],
      "resources": [
        {
          "id": "res-1-1",
          "title": "Calculadora de Capacidad",
          "type": "worksheet",
          "description": "Hoja de cálculo para medir tu productividad real"
        },
        {
          "id": "res-1-2",
          "title": "Guía de Cuellos de Botella",
          "type": "guide",
          "description": "Cómo identificar bloqueos en procesos"
        },
        {
          "id": "res-1-3",
          "title": "Checklist de Saturación",
          "type": "checklist",
          "description": "Señales de que tu equipo necesita optimización"
        }
      ]
    },
    {
      "id": "lesson-2",
      "number": 2,
      "title": "Procesos que se documentan solos con una plantilla",
      "duration": 35,
      "keyPoints": [
        "Documentar sin volverse un burócrata",
        "El poder de la captura en video vs texto",
        "La plantilla de 'paso a paso' infalible",
        "Cómo actualizar procesos en tiempo real"
      ],
      "content": "La mayoría de los manuales de procesos en las PyMEs terminan en un cajón olvidado porque fueron diseñados como libros académicos, largos, aburridos y excesivamente complejos. Para que una empresa sea ágil, la documentación debe ser viva, visual y altamente accionable. Si un proceso no se puede leer, comprender o visualizar en menos de 5 minutos, es altamente probable que nadie lo utilice cuando surja una duda. El objetivo no es crear una enciclopedia de tu negocio, sino capturar la realidad operativa para que el conocimiento sea compartido.\n\nEl secreto no es escribir páginas y páginas, es capturar la esencia. Usa herramientas modernas de grabación de pantalla o videos cortos con tu celular para explicar cómo se ejecuta una tarea. Luego, apóyate en una plantilla simple que contenga solo cuatro pilares: ¿Qué resultado esperamos obtener? ¿Cuáles son los pasos clave o hitos? ¿Qué herramientas específicas necesito para ejecutarlo? y ¿Qué hacer si algo sale mal o surge una excepción? Este enfoque modular permite que cualquier persona nueva absorba el conocimiento de forma intuitiva.\n\nConsideremos el caso de una empresa de servicios contables, Estudio Financiero ABC, que sufría constantemente porque los nuevos empleados cometían errores en la carga de impuestos. En lugar de crear un manual de 50 páginas, crearon videos de 3 minutos para cada formulario crítico. Como resultado, la curva de aprendizaje se redujo de dos semanas a apenas tres días. La documentación es, en última instancia, tu póliza de seguro contra la alta rotación de personal y los costosos errores derivados de la mala comunicación interna. Un proceso bien documentado es aquel que permite que una persona nueva realice la tarea con la misma calidad que tú, sin tener que preguntarte absolutamente nada. Deja de ser el dueño que debe estar presente para resolver cada duda y conviértete en el arquitecto de los sistemas que permiten que tu negocio funcione con autonomía. Cuando tus procesos hablan por ti, tu empresa finalmente se vuelve escalable y tú recuperas el tiempo necesario para enfocarte en la estrategia de crecimiento.",
      "caseStudy": {
        "company": "Tienda Online 'EcoModa'",
        "problem": "El proceso de empaquetado era inconsistente y dependía totalmente de la fundadora.",
        "solution": "Grabaron un video de 3 minutos y crearon una ficha técnica visual de una sola página.",
        "result": "Los nuevos empleados alcanzaron el nivel de calidad estándar en solo 2 días."
      },
      "actionItems": [
        "Elige la tarea que más te quita tiempo semanalmente",
        "Graba un video corto explicando cómo la haces tú",
        "Transfiere los pasos a la plantilla de proceso rápido",
        "Pide a alguien más que pruebe el proceso siguiendo solo tu documento"
      ],
      "resources": [
        {
          "id": "res-2-1",
          "title": "Plantilla de Proceso Rápido",
          "type": "template",
          "description": "Formato sencillo para estandarizar tareas"
        },
        {
          "id": "res-2-2",
          "title": "Guía de Videodocumentación",
          "type": "guide",
          "description": "Cómo grabar tutoriales internos efectivos"
        },
        {
          "id": "res-2-3",
          "title": "Checklist de Estandarización",
          "type": "checklist",
          "description": "Validación de que tu proceso es claro"
        }
      ]
    },
    {
      "id": "lesson-3",
      "number": 3,
      "title": "Elimina desperdicios: El arte de hacer más con menos",
      "duration": 30,
      "keyPoints": [
        "Los 8 desperdicios invisibles en tu empresa",
        "Cómo detectar el 'sobreprocesamiento'",
        "Eliminar esperas innecesarias entre equipos",
        "Ahorro de costos mediante la simplificación"
      ],
      "content": "En el mundo de las operaciones, llamamos 'desperdicio' a todo aquello que consume recursos pero no añade valor tangible al cliente final. Si pagas por ello, ya sea con dinero o con tiempo, pero el cliente no lo nota o no le genera ningún beneficio, es un gasto innecesario que debes eliminar sin piedad. El desperdicio es el enemigo silencioso de la rentabilidad en toda PyME. La clave es entrenar tu ojo para detectar estas fugas invisibles que drenan tu capital mes a mes. Pregúntate: ¿Tienes exceso de inventario acumulando polvo en la bodega? Eso es dinero atrapado que podría estar en tu flujo de caja. ¿Tus empleados esperan constantemente a que tú autorices cada decisión pequeña? Eso es tiempo de espera, un desperdicio letal. ¿Realizas informes detallados que nadie lee o reuniones que terminan sin acuerdos claros? Eso es sobreprocesamiento.\n\nNo intentes arreglar todo a la vez porque la parálisis por análisis te detendrá. Elige un área pequeña, obsérvala durante un día entero y anota cada vez que alguien pierde tiempo. Es sorprendente ver cuántas horas se pierden en movimientos innecesarios, re-trabajos por errores de comunicación o simplemente en esperas ineficientes. Tomemos como ejemplo a una empresa de diseño llamada Imprenta Creativa. Al observar sus procesos, se dieron cuenta de que sus diseñadores perdían 2 horas diarias buscando archivos en carpetas desorganizadas. Al implementar un sistema de nomenclatura estandarizado, eliminaron ese desperdicio y aumentaron su productividad en un 25% inmediato.\n\nOtro ejemplo: una cafetería de especialidad detectó que sus baristas caminaban demasiado entre la cafetera y la zona de insumos. Al reorganizar la barra para tener todo al alcance de la mano, redujeron el tiempo de entrega de cada café en 40 segundos, permitiendo atender a más clientes sin añadir más personal. Cada minuto que eliminas de desperdicio es un minuto que puedes dedicar a vender más, innovar en tu producto o atender mejor a quienes mantienen tu negocio a flote. La eficiencia no es recortar personal, es eliminar las barreras que impiden que tu gente trabaje con excelencia. Haz que cada recurso cuente y verás cómo tu margen de ganancia crece de forma sostenible.",
      "caseStudy": {
        "company": "Consultoría Tech Soluciones",
        "problem": "El equipo dedicaba 2 horas diarias a redactar reportes internos que nadie consultaba.",
        "solution": "Cambiaron los reportes por un tablero visual compartido con indicadores clave.",
        "result": "Liberaron 10 horas semanales por persona para dedicar a captación de nuevos clientes."
      },
      "actionItems": [
        "Identifica un proceso que tenga al menos dos esperas",
        "Lista todas las tareas que haces que no aportan valor directo",
        "Elimina o automatiza una de esas tareas esta semana",
        "Verifica si el cliente nota algún cambio en la calidad"
      ],
      "resources": [
        {
          "id": "res-3-1",
          "title": "Mapa de Desperdicios",
          "type": "worksheet",
          "description": "Identificador de fugas de tiempo y dinero"
        },
        {
          "id": "res-3-2",
          "title": "Lista de Verificación Lean",
          "type": "checklist",
          "description": "Para auditar tu operación semanal"
        },
        {
          "id": "res-3-3",
          "title": "Tutorial de Eliminación",
          "type": "video",
          "description": "Cómo recortar procesos sin perder calidad"
        }
      ]
    },
    {
      "id": "lesson-4",
      "number": 4,
      "title": "PDCA: Ciclo de mejora incremental para no estancarse",
      "duration": 30,
      "keyPoints": [
        "Planificar, Hacer, Verificar, Actuar (PDCA)",
        "El ciclo corto para pequeños ajustes",
        "Cómo aprender de los errores operativos",
        "La mejora continua como hábito, no como evento"
      ],
      "content": "La mejora continua no debe entenderse como una revolución dramática que cambia todo el ADN de tu negocio de la noche a la mañana, sino como una evolución constante y silenciosa. El ciclo PDCA es tu herramienta más poderosa para lograr este avance: Planificar (decide qué vas a mejorar), Hacer (ejecuta una prueba pequeña y controlada), Verificar (¿funcionó realmente este cambio?) y Actuar (impleméntalo de forma definitiva o ajústalo si no dio resultados). Muchos emprendedores fallan estrepitosamente porque intentan cambiar todo su proceso de ventas o producción de un solo golpe, lo que genera resistencia en el equipo y riesgos operativos innecesarios.\n\nEl error común es la búsqueda de la perfección desde el día uno. En lugar de eso, realiza experimentos rápidos. ¿Qué pasaría si cambiamos el orden de empaquetado para reducir los pasos? Pruébalo por tres días con un solo turno. Si los errores disminuyen y el tiempo mejora, estandariza el cambio. Si no, vuelve atrás sin haber perdido una fortuna. Por ejemplo, una pequeña fábrica de muebles, Muebles del Sur, decidió mejorar su proceso de pintura. En lugar de cambiar todo el taller, probaron una nueva pistola de aire en una sola estación durante una semana. Al verificar que el ahorro de pintura era de un 15%, decidieron escalarlo a toda la planta. Este enfoque minimiza el riesgo y permite que los empleados sean parte activa del cambio.\n\nLa clave absoluta del PDCA es la velocidad de ejecución. No busques la perfección, busca el avance constante. Al final de cada semana, siéntate con tu equipo y pregúntate: ¿Qué proceso logramos mejorar hoy, aunque sea un 1%? Si la respuesta es 'nada', estás perdiendo competitividad frente a tus competidores que sí están ajustando sus tuercas cada día. El estancamiento es el preludio de la obsolescencia. Cuando conviertes la mejora en un hábito semanal, creas una cultura de excelencia donde los problemas se ven como oportunidades para aprender y no como motivos de frustración. Tu negocio es un ente vivo que necesita evolucionar; dale el dinamismo que requiere para mantenerse en la cima de tu mercado.",
      "caseStudy": {
        "company": "Cafetería La Esquina",
        "problem": "Los pedidos demoraban mucho en las horas pico.",
        "solution": "Aplicaron un ciclo PDCA semanal: probaron cambiar la ubicación de la cafetera para acortar distancias.",
        "result": "Redujeron el tiempo de entrega de 8 a 5 minutos en un mes."
      },
      "actionItems": [
        "Selecciona un proceso simple para mejorar con PDCA",
        "Diseña una prueba de 3 días para esa mejora",
        "Registra los datos de antes y después de la prueba",
        "Toma la decisión de estandarizar o descartar el cambio"
      ],
      "resources": [
        {
          "id": "res-4-1",
          "title": "Bitácora PDCA",
          "type": "template",
          "description": "Formato para registrar experimentos operativos"
        },
        {
          "id": "res-4-2",
          "title": "Hoja de Experimentos",
          "type": "worksheet",
          "description": "Guía para validar cambios rápidos"
        },
        {
          "id": "res-4-3",
          "title": "Guía de Mejora Continua",
          "type": "guide",
          "description": "Cómo implementar cultura de mejora sin fricción"
        }
      ]
    },
    {
      "id": "lesson-5",
      "number": 5,
      "title": "Indicadores simples: Lo que no se mide, no mejora",
      "duration": 25,
      "keyPoints": [
        "Define tus 3 KPIs operativos vitales",
        "Evita la parálisis por análisis",
        "Cómo leer tus datos sin ser experto en finanzas",
        "Visualización simple para todo tu equipo"
      ],
      "content": "Si te pregunto hoy: ¿Cuántos errores hubo en tu proceso esta semana o cuál es tu tasa de cumplimiento en entregas? y no tienes el dato preciso en menos de un minuto, no estás operando realmente, estás adivinando. La falta de métricas claras es la causa principal de que muchas PyMEs se sientan estancadas. No necesitas cuadros de mando complejos o software de millones de dólares. Para una PyME, tres indicadores bien elegidos y monitoreados religiosamente valen mucho más que cien métricas abstractas que nadie entiende ni sabe cómo intervenir. La claridad operativa comienza por definir qué es lo que realmente importa para que tu negocio sea rentable y tu cliente esté satisfecho.\n\nEjemplos de indicadores operativos de alto valor incluyen la tasa de errores (pedidos devueltos dividido por el total de pedidos), el tiempo promedio de entrega desde el pago hasta la recepción, o el costo directo por unidad producida. Enfócate exclusivamente en las métricas que impactan tu rentabilidad y la felicidad del cliente. Imaginemos a una tienda de comercio electrónico, ShopDigital, que comenzó a medir su 'tasa de devoluciones por defecto de fábrica'. Al ver que el indicador subía, identificaron un proveedor de empaques de baja calidad que estaba dañando el producto en tránsito. Cambiar ese indicador les permitió ahorrar un 10% en costos de logística inversa en apenas un mes.\n\nLa transparencia es vital en este proceso. Comparte estos datos con tu equipo no con fines punitivos o para castigar errores, sino para que todos entiendan cómo su trabajo diario impacta directamente en el resultado final de la empresa. Cuando el equipo ve que el indicador de 'entregas a tiempo' sube gracias a una pequeña optimización que ellos mismos propusieron, la cultura de mejora se vuelve contagiosa y motivadora. Medir es la forma más honesta de celebrar el progreso. Cuando todos conocen los números, todos juegan en el mismo equipo hacia la misma meta. Empieza hoy mismo a medir lo esencial y verás cómo tu capacidad de tomar decisiones mejora radicalmente, alejándote de la incertidumbre para abrazar una gestión basada en hechos reales y metas claras.",
      "caseStudy": {
        "company": "Servicios de Limpieza LimpioYa",
        "problem": "Tenían reclamos por faltantes de insumos, pero no sabían cuánto perdían.",
        "solution": "Empezaron a medir el uso de insumos por cliente cada semana.",
        "result": "Redujeron el desperdicio de productos en un 15% al detectar qué empleados usaban demasiado producto."
      },
      "actionItems": [
        "Elige solo 3 indicadores que impacten tu negocio",
        "Crea un tablero simple (puede ser físico en una pared o Excel básico)",
        "Asigna a alguien la responsabilidad de actualizarlo semanalmente",
        "Revisa los números con tu equipo cada lunes 15 minutos"
      ],
      "resources": [
        {
          "id": "res-5-1",
          "title": "Dashboard Simple",
          "type": "template",
          "description": "Plantilla de Excel para tus 3 KPIs"
        },
        {
          "id": "res-5-2",
          "title": "Catálogo de KPIs",
          "type": "guide",
          "description": "Ideas de métricas para diferentes rubros"
        },
        {
          "id": "res-5-3",
          "title": "Checklist de Revisión",
          "type": "checklist",
          "description": "Cómo evaluar tus indicadores mes a mes"
        }
      ]
    }
  ],
  "tools": [
    {
      "id": "tool-1",
      "title": "Loom",
      "type": "tool",
      "description": "Para grabar procesos rápidamente"
    },
    {
      "id": "tool-2",
      "title": "Trello",
      "type": "tool",
      "description": "Para visualizar el flujo de tareas"
    },
    {
      "id": "tool-3",
      "title": "Google Sheets",
      "type": "tool",
      "description": "Para control de KPIs simples"
    }
  ],
  "templates": [
    {
      "id": "tpl-1",
      "title": "Plantilla de Proceso Maestro",
      "type": "template",
      "description": "Formato para documentar tareas"
    },
    {
      "id": "tpl-2",
      "title": "Bitácora PDCA",
      "type": "template",
      "description": "Registro de experimentos"
    },
    {
      "id": "tpl-3",
      "title": "Tablero de KPIs",
      "type": "template",
      "description": "Dashboard para métricas"
    }
  ],
  "successMetrics": [
    "Reducción del tiempo de ciclo en un 20%",
    "Disminución de errores operativos del 30%",
    "Aumento de la capacidad productiva sin costos fijos adicionales"
  ],
  "nextModule": "operations-1"
} as unknown as SalesModuleContent;

export default OPERATIONS_3_MODULE;
