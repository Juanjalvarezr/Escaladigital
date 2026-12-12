/**
 * FINANZAS — FINANCE-3 (CONTENIDO OFICIAL)
 * Enfoque: Leer estados financieros, calcular márgenes por producto/cliente y tomar decisiones con datos
 */

import { SalesModuleContent } from './sales.module';

export const FINANCE_3_MODULE: SalesModuleContent = {
  "moduleId": "finance-3",
  "title": "Domina tus costos: La guía para aumentar la rentabilidad de tu PyME",
  "description": "Aprende a analizar tus estados financieros, optimizar márgenes y tomar decisiones basadas en datos reales para maximizar tu flujo de caja.",
  "objective": "Aumentar el margen neto de tu negocio en un 10% mediante la optimización de costos y revisiones estratégicas en 90 días.",
  "duration": "3 horas",
  "difficulty": "advanced",
  "lessons": [
    {
      "id": "lesson-1",
      "number": 1,
      "title": "Reducción de costos inteligentes: Cortar la grasa sin tocar el músculo",
      "duration": 35,
      "keyPoints": [
        "Diferenciar entre costos necesarios y gastos superfluos",
        "Analizar el impacto del costo directo en el precio final",
        "Estrategias de negociación con proveedores actuales",
        "Evitar recortes que afecten la calidad del servicio al cliente"
      ],
      "content": "La mayoría de los emprendedores cometen el error estratégico de recortar presupuesto de forma lineal, una práctica peligrosa que puede comprometer la supervivencia de la empresa. Reducir el 10% de tu presupuesto de marketing, por ejemplo, puede ofrecer un alivio financiero inmediato, pero tiene el potencial destructivo de aniquilar tus ventas futuras. Debes aprender a pensar como un cirujano experimentado: tu bisturí debe separar con precisión la grasa del tejido vital. El primer paso es una auditoría rigurosa para clasificar todos tus egresos en dos categorías: generadores de valor y costos operativos básicos. Si un gasto no contribuye directamente a tu propuesta de valor, a la captación de clientes o a la mejora tangible de la experiencia del usuario, es el primer candidato a revisión.\n\nImagina el caso de Cafetería Aroma, una PyME boutique local. Cuando decidieron optimizar sus costos, descubrieron que el gasto en granos de especialidad era un generador de valor innegociable, pues es lo que los distingue de la competencia masiva. Sin embargo, detectaron una suscripción anual de software de gestión contable que nadie en el equipo sabía utilizar, lo cual constituía grasa pura. Otro ejemplo es una pequeña empresa de logística que detectó que el mantenimiento preventivo de sus tres furgonetas era un generador de valor, ya que evitaba paradas inesperadas; pero el pago de seguros contra incendios en oficinas donde ya no tenían inventario físico era un costo muerto. La clave del éxito aquí reside en la renegociación sistemática. Llama a tus tres principales proveedores este mes sin falta y solicita descuentos por pronto pago o por volumen acumulado. Muchos dueños de PyMEs pagan precios de lista simplemente por una inercia pasiva de no preguntar. Además, analiza la eficiencia de tus procesos internos: ¿estás desperdiciando materia prima en la producción?, ¿tus empleados pierden horas valiosas en tareas manuales que podrían automatizarse? El ahorro real que sostiene una empresa no proviene de una austeridad extrema que ahoga la operación, sino de la excelencia operativa y la optimización de recursos. Tu misión es maximizar la eficiencia sin sacrificar la esencia que hace que tus clientes te elijan día tras día. Cuando aprendes a podar lo innecesario, le das espacio a tu empresa para que el músculo financiero crezca con salud.",
      "caseStudy": {
        "company": "Taller de Muebles 'Madera Viva'",
        "problem": "Sus costos de materiales subieron 20% y el margen se redujo a casi cero.",
        "solution": "Cambiaron la gestión de inventarios para reducir desperdicios y renegociaron con el proveedor de madera por volumen.",
        "result": "Ahorraron un 12% en costos directos manteniendo la misma calidad de mueble."
      },
      "actionItems": [
        "Lista todos tus gastos de los últimos 3 meses",
        "Identifica 3 gastos que no aportan valor directo",
        "Contacta a tu proveedor principal para negociar mejores términos",
        "Elimina una suscripción o servicio innecesario esta semana"
      ],
      "resources": [
        {
          "id": "res-1-1",
          "title": "Matriz de Priorización de Gastos",
          "type": "template",
          "description": "Clasifica qué recortar y qué mantener."
        },
        {
          "id": "res-1-2",
          "title": "Guía de Negociación con Proveedores",
          "type": "guide",
          "description": "Scripts para pedir mejores precios."
        },
        {
          "id": "res-1-3",
          "title": "Checklist de Eficiencia Operativa",
          "type": "checklist",
          "description": "Lista de verificación para procesos."
        }
      ]
    },
    {
      "id": "lesson-2",
      "number": 2,
      "title": "Análisis de márgenes: Descubre qué productos te hacen ganar dinero",
      "duration": 30,
      "keyPoints": [
        "Cálculo del margen bruto por producto o servicio",
        "Identificar el punto de equilibrio por unidad vendida",
        "El peligro de los clientes que consumen demasiado tiempo",
        "Cómo dejar de vender productos que solo generan volumen pero no utilidad"
      ],
      "content": "No todo lo que vendes es rentable, y este es un mito que ha llevado a muchas PyMEs a la insolvencia. Existe una creencia popular que dicta que si vendes mucho, necesariamente ganarás mucho, pero la realidad contable suele ser más cruda. Si tu margen neto es apenas del 5%, un pequeño error en el cálculo de costos operativos o una ligera alza en los insumos te coloca automáticamente en terreno de pérdidas. Debes dominar el cálculo del costo de venta directo de cada unidad o servicio: materiales, mano de obra directa aplicada y las comisiones de venta. Con mucha frecuencia, el producto que más factura o el servicio más popular es, irónicamente, el que menos margen deja en la caja.\n\nConsideremos el caso de la Agencia Creativa Digital Nova, una PyME de servicios. Al analizar sus números, se dieron cuenta de que sus servicios de diseño web consumían tantas horas-hombre de sus programadores y diseñadores que la rentabilidad real era negativa al compararla con sus servicios de gestión de pauta publicitaria. Aunque diseñar sitios web les daba mucho prestigio, les robaba el tiempo y el margen que necesitaban para escalar. De igual manera, una panificadora local podría descubrir que, aunque los pasteles decorados son su producto estrella, la cantidad de horas que dedica el maestro pastelero los hace menos rentables que la venta de pan artesanal de alto volumen. Debes desglosar tu margen bruto para cada línea de negocio. Si un producto específico te entrega menos del 20% de utilidad bruta, tienes un problema estructural. Las opciones son claras: o ajustas el precio al mercado, optimizas el proceso productivo para reducir costos, o simplemente eliminas ese producto de tu catálogo sin sentimentalismos. Tu meta como dueño de PyME no es inflar la facturación total a cualquier precio, sino maximizar la rentabilidad real que queda al final del mes. Los datos te dirán qué productos son los motores de tu crecimiento y cuáles son solo pesos muertos. Aprender a decir que no a una venta que no deja margen es la señal definitiva de un empresario maduro y enfocado en la rentabilidad sostenible.",
      "caseStudy": {
        "company": "Distribuidora 'Lácteos del Valle'",
        "problem": "Vendían mucho pero el flujo de caja era escaso.",
        "solution": "Analizaron el margen por producto y descubrieron que el queso tipo exportación dejaba 5% y el yogur 40%.",
        "result": "Dieron de baja el queso y duplicaron la producción de yogur, aumentando la utilidad neta 30%."
      },
      "actionItems": [
        "Calcula el margen bruto de tus 3 productos estrella",
        "Identifica el producto con menor margen",
        "Ajusta el precio de un producto poco rentable",
        "Calcula cuántas unidades debes vender para cubrir tus costos fijos"
      ],
      "resources": [
        {
          "id": "res-2-1",
          "title": "Calculadora de Márgenes",
          "type": "tool",
          "description": "Excel para calcular rentabilidad real."
        },
        {
          "id": "res-2-2",
          "title": "Análisis de Rentabilidad por Cliente",
          "type": "template",
          "description": "Plantilla de hoja de cálculo."
        },
        {
          "id": "res-2-3",
          "title": "Video sobre Punto de Equilibrio",
          "type": "video",
          "description": "Explicación visual del concepto."
        }
      ]
    },
    {
      "id": "lesson-3",
      "number": 3,
      "title": "Revisiones financieras semanales: Tu brújula de 30 minutos",
      "duration": 30,
      "keyPoints": [
        "Qué KPIs revisar cada semana obligatoriamente",
        "Cómo leer el flujo de caja vs. el estado de resultados",
        "Identificación temprana de desvíos presupuestarios",
        "Ritual de cierre financiero de 30 minutos los viernes"
      ],
      "content": "Si el único momento en que miras tus estados financieros es una vez al año, cuando el contador te pide los papeles para los impuestos, estás volando a ciegas en medio de una tormenta. La revisión financiera no es una tarea administrativa opcional, es el hábito más importante que garantiza la supervivencia de tu negocio. Debes instaurar la revisión financiera semanal como una práctica innegociable. Dedica 30 minutos cada viernes antes de cerrar tu semana laboral. Este ritual consta de tres pasos críticos: primero, revisa tu saldo bancario real comparado contra tu flujo proyectado. Es vital confirmar que el dinero que esperabas que entrara realmente esté disponible. Segundo, coteja tus gastos ejecutados contra el presupuesto que habías definido. ¿Por qué gastaste un 15% más en transporte esta semana? ¿Fue un evento extraordinario o una fuga recurrente? Si detectas un desvío, la respuesta debe ser inmediata.\n\nImagina a la empresa Distribuidora del Valle. Gracias a su revisión semanal, se dieron cuenta de que un cliente importante siempre pagaba con un retraso de 20 días sobre lo acordado, lo que les generaba un problema de liquidez cada tercer viernes. Al identificar esto, pudieron ajustar sus políticas de cobranza y negociar condiciones más estrictas, evitando así que el problema se convirtiera en un agujero financiero. Otro ejemplo es una pequeña consultora que, al revisar sus gastos semanales, notó que estaban pagando licencias de software por usuarios que ya no trabajaban con ellos. Estos 30 minutos de disciplina te permiten corregir el rumbo antes de que sea demasiado tarde. Si detectas una fuga de capital el 10 de marzo, puedes cerrarla ese mismo día, en lugar de enterarte cuando el dinero ya no esté en la cuenta en diciembre, cuando el daño ya es irreparable. La consistencia es infinitamente más importante que la perfección. No buscas una contabilidad académica de Harvard, buscas una visión clara y transparente de tu realidad operativa. Este hábito te da la paz mental de saber que estás al mando de tu barco y que cada centavo tiene un propósito claro dentro de tu estrategia de crecimiento.",
      "caseStudy": {
        "company": "Consultora 'TecnoSoluciones'",
        "problem": "Gastos hormiga en licencias de software que sumaban $800 USD mensuales sin uso.",
        "solution": "Implementaron la revisión semanal de estados de cuenta.",
        "result": "Detectaron el gasto en la segunda semana y ahorraron casi $10,000 USD anuales."
      },
      "actionItems": [
        "Bloquea 30 minutos en tu agenda para los viernes",
        "Crea un reporte simple de 3 métricas clave",
        "Compara lo gastado vs lo presupuestado semanalmente",
        "Revisa tu lista de clientes morosos"
      ],
      "resources": [
        {
          "id": "res-3-1",
          "title": "Dashboard Financiero Semanal",
          "type": "template",
          "description": "Formato para reporte rápido."
        },
        {
          "id": "res-3-2",
          "title": "Checklist de Revisión de Cierre",
          "type": "checklist",
          "description": "Pasos para los 30 min."
        },
        {
          "id": "res-3-3",
          "title": "Guía de Lectura de Estados Financieros",
          "type": "guide",
          "description": "Para entender conceptos básicos."
        }
      ]
    },
    {
      "id": "lesson-4",
      "number": 4,
      "title": "Toma de decisiones con datos: Del 'me parece' al 'los números dicen'",
      "duration": 25,
      "keyPoints": [
        "Evitar sesgos emocionales al invertir",
        "Uso de proyecciones basadas en datos históricos",
        "Validación de nuevas ideas de negocio con un presupuesto mínimo",
        "Cuándo escalar un negocio basándose en métricas de rentabilidad"
      ],
      "content": "El mayor peligro para cualquier PyME es caer en la trampa de tomar decisiones estratégicas basadas en corazonadas, deseos o el famoso me parece. Frases como creo que deberíamos abrir otra sucursal o me parece que es momento de contratar a alguien más son, con frecuencia, los primeros pasos hacia una crisis de flujo de caja si no están respaldadas por un análisis numérico serio. Antes de comprometer capital en cualquier inversión o expansión, debes hacerte una pregunta fundamental: ¿qué dice el dato histórico? Si vas a lanzar un producto nuevo, no te lances a la aventura sin un modelo de negocio. Crea tres escenarios claros: un presupuesto base, uno optimista y uno pesimista. Si en tu escenario pesimista el negocio pierde dinero de tal forma que la empresa no sobrevive, la decisión es demasiado arriesgada para tu estadio actual.\n\nTomemos el caso de la empresa de logística urbana Trans-Rápido. Ellos querían comprar cinco camiones nuevos para ampliar su capacidad de entrega. En lugar de endeudarse de inmediato, aplicaron el principio de validación: rentaron tres camiones por un mes para testear si la demanda era real y sostenible. Los datos les mostraron que, aunque había más pedidos, el margen bajaba drásticamente debido a los costos de mantenimiento y horas extra de los conductores. Gracias a esa prueba pequeña, decidieron no comprar los camiones y, en su lugar, optimizaron sus rutas con el software que ya tenían, aumentando su rentabilidad sin aumentar su deuda. Este enfoque de medir antes de escalar es vital. Invierte poco, mide el resultado, analiza el retorno de inversión y, solo si los números validan la tesis, procede a escalar con confianza. Los datos no son tus enemigos ni el fin de tu creatividad; son el mapa que te dice si el terreno por el que caminas es firme o movedizo. Al basar tus decisiones en hechos y no en intuiciones, dejas de apostar el dinero de tu empresa y empiezas a gestionarlo con la precisión y el rigor que requiere un negocio exitoso en el entorno competitivo actual.",
      "caseStudy": {
        "company": "Tienda de Ropa 'Moda Urbana'",
        "problem": "Querían abrir un local físico tras el éxito online.",
        "solution": "Hicieron un estudio de flujo de caja basado en datos de envíos actuales por zona.",
        "result": "Descubrieron que no era rentable y en su lugar abrieron un showroom pequeño con bajo costo fijo."
      },
      "actionItems": [
        "Definir un indicador clave para tu próxima inversión",
        "Crear un escenario pesimista para un gasto mayor a $1,000 USD",
        "Realizar una prueba de concepto antes de un gasto grande",
        "Consultar tus datos históricos antes de decidir"
      ],
      "resources": [
        {
          "id": "res-4-1",
          "title": "Plantilla de Proyección de Inversión",
          "type": "template",
          "description": "Evalúa el retorno de un gasto."
        },
        {
          "id": "res-4-2",
          "title": "Guía de KPIs para Emprendedores",
          "type": "guide",
          "description": "Qué medir según tu etapa."
        },
        {
          "id": "res-4-3",
          "title": "Calculadora de ROI",
          "type": "tool",
          "description": "Calcula el retorno de inversión."
        }
      ]
    },
    {
      "id": "lesson-5",
      "number": 5,
      "title": "Blindaje financiero: Mantener el control a largo plazo",
      "duration": 20,
      "keyPoints": [
        "Creación de un fondo de emergencia para la empresa",
        "Separación total de finanzas personales y del negocio",
        "Optimización de impuestos y cumplimiento legal",
        "Construcción de un plan de crecimiento financiado por flujo"
      ],
      "content": "Finalmente, todo el esfuerzo por controlar costos y aumentar la rentabilidad carece de sentido si no existe una estructura que proteja el dinero generado. El error número uno, cometido por una gran mayoría de dueños de PyMEs en Latinoamérica, es mezclar las finanzas personales con las de la empresa. Usar la tarjeta de crédito de la compañía para gastos del hogar o sacar dinero de la caja chica para emergencias personales impide ver la realidad de tus costos operativos. La empresa debe ser una entidad independiente. El primer paso de este blindaje es asignarte un sueldo fijo, digno y profesional. No saques dinero cuando se necesite o cuando haya caja, ya que eso hace que la planificación financiera sea imposible. Tu sueldo es un gasto fijo que la empresa debe ser capaz de cubrir; si no lo cubre, el problema es de rentabilidad del negocio y no de falta de disciplina.\n\nConsidera la historia de la empresa Constructora Soluciones, que solía vivir al día porque el dueño retiraba utilidades de forma errática. Al institucionalizarse y asignar un sueldo fijo, descubrieron que tenían un excedente mensual que antes se diluía en gastos hormiga. Ese excedente lo destinaron a crear un fondo de emergencia equivalente a tres meses de gastos fijos operativos. Este fondo fue su salvavidas cuando una crisis económica inesperada redujo sus contratos a la mitad. Ese ahorro les dio la paz mental para negociar mejores condiciones con proveedores y no verse obligados a aceptar contratos desesperados con márgenes negativos por pura necesidad de efectivo. Otro ejemplo es una distribuidora de alimentos que blindó su caja al separar sus cuentas bancarias y establecer un protocolo estricto de egresos. La disciplina financiera no es un castigo, ni es una limitación a tu libertad como empresario. Por el contrario, es la herramienta de liberación más poderosa que existe. Al blindar tus finanzas, dejas de ser un esclavo de las urgencias de efectivo y te conviertes en un estratega que domina su tiempo, su patrimonio y el destino de su empresa. El control total es la base de la tranquilidad y el crecimiento sostenible a largo plazo.",
      "caseStudy": {
        "company": "Servicios de Limpieza 'CleanExpert'",
        "problem": "El dueño pagaba sus deudas personales con dinero de la empresa.",
        "solution": "Establecieron un sueldo fijo para el dueño y separaron cuentas bancarias.",
        "result": "El negocio pudo ahorrar para comprar su propia maquinaria sin endeudarse."
      },
      "actionItems": [
        "Separa tus cuentas bancarias hoy mismo",
        "Establece tu sueldo fijo y cúmplelo",
        "Define el monto de tu fondo de emergencia",
        "Revisa tu cumplimiento fiscal al día"
      ],
      "resources": [
        {
          "id": "res-5-1",
          "title": "Plan de Fondo de Emergencia",
          "type": "worksheet",
          "description": "Calcula cuánto ahorrar."
        },
        {
          "id": "res-5-2",
          "title": "Guía de Separación de Finanzas",
          "type": "guide",
          "description": "Pasos para formalizar."
        },
        {
          "id": "res-5-3",
          "title": "Checklist de Cierre Fiscal",
          "type": "checklist",
          "description": "Evita multas."
        }
      ]
    }
  ],
  "tools": [
    {
      "id": "tool-1",
      "title": "Calculadora de Márgenes PyME",
      "type": "tool",
      "description": "Hoja de cálculo para medir rentabilidad por producto."
    },
    {
      "id": "tool-2",
      "title": "Dashboard Financiero en Excel",
      "type": "tool",
      "description": "Tablero visual para ver flujo de caja y gastos."
    },
    {
      "id": "tool-3",
      "title": "Generador de Escenarios Financieros",
      "type": "tool",
      "description": "Simula el impacto de decisiones en el margen."
    }
  ],
  "templates": [
    {
      "id": "tpl-1",
      "title": "Plantilla de Presupuesto Semanal",
      "type": "template",
      "description": "Formato para registrar gastos y ventas semanales."
    },
    {
      "id": "tpl-2",
      "title": "Plantilla de Negociación con Proveedores",
      "type": "template",
      "description": "Carta/script para solicitar mejores precios."
    },
    {
      "id": "tpl-3",
      "title": "Bitácora de Decisiones Financieras",
      "type": "template",
      "description": "Lleva control de por qué se gastó el dinero."
    }
  ],
  "successMetrics": [
    "Reducción de costos operativos innecesarios del 10%",
    "Mejora en el margen neto del 5%",
    "Disponibilidad de reporte financiero actualizado semanalmente"
  ],
  "nextModule": "finance-1"
} as unknown as SalesModuleContent;

export default FINANCE_3_MODULE;
