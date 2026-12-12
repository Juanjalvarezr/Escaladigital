/**
 * MARKETING — MARKETING-3 (CONTENIDO OFICIAL)
 * Enfoque: Métricas esenciales (CTR, CAC, LTV, ROAS), lectura de resultados y decisiones basadas en datos
 */

import { SalesModuleContent } from './sales.module';

export const MARKETING_3_MODULE: SalesModuleContent = {
  "moduleId": "marketing-3",
  "title": "Domina tus números: Marketing de alta precisión para PyMEs",
  "description": "Deja de adivinar y empieza a crecer. Aprende a medir qué campañas funcionan y cómo optimizar cada dólar para maximizar tus ventas reales.",
  "objective": "Optimizar tu retorno de inversión publicitaria (ROAS) en un 20% mediante la toma de decisiones basada en datos.",
  "duration": "3 horas",
  "difficulty": "advanced",
  "lessons": [
    {
      "id": "lesson-1",
      "number": 1,
      "title": "Email marketing para PyMEs: la guía mínima",
      "duration": 30,
      "keyPoints": [
        "El email no ha muerto, es tu canal más rentable",
        "Segmentación básica para no aburrir a tu cliente",
        "Por qué la tasa de apertura no es lo más importante",
        "Cómo evitar caer en la carpeta de SPAM"
      ],
      "content": "Muchos emprendedores creen que el email marketing es solo enviar ofertas masivas a una lista comprada. Nada más lejos de la realidad. Para tu PyME, el email es una línea directa con clientes que ya confían en ti. El objetivo aquí no es enviar correos por enviar, sino construir una relación que genere compras recurrentes.\n\nEl primer paso es entender la diferencia entre 'tasa de apertura' y 'tasa de clics' (CTR). La apertura depende de tu asunto (o 'subject line'), pero el CTR depende de que tu contenido realmente ayude o interese al lector. Si vendes zapatos, no envíes un correo que diga 'compra zapatos'. Envía uno que diga '3 trucos para que tus zapatos duren el doble'. Eso genera clics.\n\nLa segmentación es tu mejor aliada. No trates igual a quien te compró ayer que a quien no abre tus correos hace seis meses. Usa etiquetas sencillas: 'Cliente reciente', 'Interesado en categoría X', 'Suscriptor inactivo'. Esto aumenta tu relevancia y evita que los filtros de correo marquen tus mensajes como basura.\n\nRecuerda: menos es más. Un email debe tener un solo objetivo claro (una llamada a la acción o CTA). Si pides que compren, que se registren, que lean un blog y que te sigan en Instagram en el mismo mensaje, el cliente no hará nada. Enfócate, simplifica y mide quién hace clic realmente en tu oferta.",
      "caseStudy": {
        "company": "Café Aroma Local",
        "problem": "Enviaban ofertas mensuales a toda su lista con bajas ventas.",
        "solution": "Segmentaron en 'compradores frecuentes' y 'suscriptores dormidos', enviando ofertas personalizadas según su historial.",
        "result": "Aumentaron la tasa de clics del 1.2% al 4.5% y las ventas directas por email crecieron un 30% en un trimestre."
      },
      "actionItems": [
        "Limpia tu lista de correos eliminando contactos inactivos de más de 6 meses",
        "Define dos segmentos básicos basados en el comportamiento de compra",
        "Crea una secuencia automática de bienvenida para nuevos suscriptores",
        "Escribe un asunto de correo basado en beneficio, no en promoción"
      ],
      "resources": [
        {
          "id": "res-1-1",
          "title": "Plantilla de secuencia de bienvenida",
          "type": "template",
          "description": "Guion para los 3 primeros emails"
        },
        {
          "id": "res-1-2",
          "title": "Checklist de entrega de emails",
          "type": "checklist",
          "description": "Puntos para evitar el SPAM"
        },
        {
          "id": "res-1-3",
          "title": "Calculadora de retorno de email",
          "type": "tool",
          "description": "Estima ingresos por email enviado"
        }
      ]
    },
    {
      "id": "lesson-2",
      "number": 2,
      "title": "Test A/B básico: qué medir y qué ignorar",
      "duration": 30,
      "keyPoints": [
        "El error común de probar demasiadas variables",
        "La regla de oro: una sola variable por test",
        "Cuándo detener un test y declarar un ganador",
        "La importancia de la significancia estadística"
      ],
      "content": "Hacer pruebas A/B suena a ciencia de cohetes, pero en el mundo PyME es simplemente sentido común sistematizado. Un test A/B consiste en mostrar dos versiones de algo (un anuncio, un botón, un asunto de email) a audiencias similares para ver cuál rinde mejor. Si pruebas todo a la vez, nunca sabrás qué causó el cambio.\n\nEl error número uno es cambiar el color del botón, la imagen y el texto al mismo tiempo. Si la versión B gana, ¿qué fue lo que funcionó? No lo sabes. Mantén la consistencia: cambia solo el título o solo la imagen. Dale suficiente tiempo al experimento; no saques conclusiones a las dos horas de haber lanzado la prueba. Necesitas una muestra representativa, lo que llamamos significancia estadística.\n\n¿Qué ignorar? Ignora las métricas de vanidad. Si tu anuncio tiene muchos 'me gusta' pero no genera ventas, no es un éxito, es una distracción. En marketing avanzado, el único número que importa es la conversión (ventas, leads, registros).\n\nPara una PyME con poco tráfico, el mejor consejo es hacer pruebas de alto impacto. No pierdas tiempo probando el tono de gris de un botón. Prueba cambios en la oferta: ¿funciona mejor '10% de descuento' o 'envío gratis'? Esa es la clase de cambio que mueve la aguja de tu negocio y te ayuda a entender qué valora realmente tu cliente. La experimentación no es para adivinar, es para eliminar la incertidumbre paso a paso.",
      "caseStudy": {
        "company": "Tienda de Ropa Online MODA-X",
        "problem": "Alta tasa de abandono en el carrito de compras.",
        "solution": "Realizaron un test A/B en el botón de pago: 'Comprar' vs 'Continuar al envío'.",
        "result": "El botón 'Continuar al envío' aumentó la conversión en un 12% al reducir la fricción psicológica."
      },
      "actionItems": [
        "Identifica tu página o anuncio con más tráfico para realizar el primer test",
        "Define una hipótesis clara: Si cambio X, entonces pasará Y",
        "Configura una prueba A/B cambiando solo una variable",
        "Establece una fecha límite de 7 días para analizar resultados"
      ],
      "resources": [
        {
          "id": "res-2-1",
          "title": "Bitácora de experimentos",
          "type": "worksheet",
          "description": "Registro de pruebas y resultados"
        },
        {
          "id": "res-2-2",
          "title": "Guía de significancia estadística",
          "type": "guide",
          "description": "Entiende cuándo un test es válido"
        },
        {
          "id": "res-2-3",
          "title": "Calculadora de pruebas A/B",
          "type": "tool",
          "description": "Herramienta para validar resultados"
        }
      ]
    },
    {
      "id": "lesson-3",
      "number": 3,
      "title": "Métricas de crecimiento: CAC y LTV",
      "duration": 35,
      "keyPoints": [
        "Entendiendo el Costo de Adquisición de Cliente (CAC)",
        "El Valor de Vida del Cliente (LTV): tu métrica real",
        "La relación saludable entre CAC y LTV",
        "Cómo reducir costos sin perder calidad"
      ],
      "content": "Si no sabes cuánto te cuesta atraer a un cliente, estás volando a ciegas. El CAC (Costo de Adquisición de Cliente) es simple: suma todo lo que gastaste en marketing y ventas en un mes y divídelo por el número de clientes nuevos que conseguiste. Si gastaste 500 USD y conseguiste 10 clientes, tu CAC es 50 USD.\n\nPero el CAC por sí solo no dice nada. Necesitas el LTV (Life Time Value), que es cuánto dinero te deja un cliente durante toda la relación contigo. Si ese cliente de 50 USD te compra una vez y nunca vuelve, estás perdiendo dinero. Pero si ese cliente te compra 100 USD cada mes durante un año, el LTV es 1,200 USD. Ahí es donde está la ganancia real.\n\nPara una PyME, la regla de oro es mantener un ratio LTV:CAC de al menos 3 a 1. Es decir, que el cliente te genere al menos tres veces lo que te costó atraerlo. Si tu ratio es menor a 2, tu negocio es vulnerable ante cualquier aumento en costos publicitarios.\n\n¿Cómo optimizar? Puedes bajar el CAC mejorando la conversión de tu sitio (para que más gente compre sin gastar más en anuncios) o puedes aumentar el LTV creando programas de lealtad, haciendo up-selling (ofreciendo productos adicionales) o simplemente mejorando el servicio para que el cliente regrese. Enfócate en retener, es siempre más barato que adquirir.",
      "caseStudy": {
        "company": "Servicio de Limpieza HogarLimpo",
        "problem": "Crecían rápido pero siempre tenían flujo de caja apretado.",
        "solution": "Calcularon que su CAC era alto y su LTV bajo. Implementaron suscripciones mensuales.",
        "result": "El LTV aumentó 4x al asegurar la recurrencia, permitiéndoles escalar el presupuesto publicitario."
      },
      "actionItems": [
        "Calcula tu CAC del último mes",
        "Estima el LTV promedio de tu cliente basándote en el último año",
        "Calcula el ratio actual LTV/CAC de tu negocio",
        "Identifica una táctica para aumentar la compra recurrente"
      ],
      "resources": [
        {
          "id": "res-3-1",
          "title": "Plantilla de cálculo CAC/LTV",
          "type": "template",
          "description": "Hoja de cálculo automatizada"
        },
        {
          "id": "res-3-2",
          "title": "Guía de estrategias de retención",
          "type": "guide",
          "description": "Formas de aumentar el LTV"
        },
        {
          "id": "res-3-3",
          "title": "Video de análisis de márgenes",
          "type": "video",
          "description": "Tutorial sobre rentabilidad"
        }
      ]
    },
    {
      "id": "lesson-4",
      "number": 4,
      "title": "Dominando el ROAS: ROI publicitario sin tecnicismos",
      "duration": 30,
      "keyPoints": [
        "Qué es el ROAS y por qué no es lo mismo que beneficio",
        "Los umbrales mínimos de rentabilidad por canal",
        "Cómo leer el ROAS en Facebook e Google Ads",
        "Cuándo apagar una campaña que parece funcionar"
      ],
      "content": "ROAS significa 'Return on Ad Spend' o retorno sobre el gasto publicitario. Es la métrica más peligrosa si no se entiende bien. Se calcula dividiendo los ingresos generados por los anuncios entre lo que gastaste en ellos. Si gastas 100 USD y vendes 500 USD, tu ROAS es 5. Eso suena genial, ¿verdad?\n\nPero cuidado: el ROAS no considera tus costos operativos, el costo de tu producto o los impuestos. Si tu margen de ganancia es bajo, un ROAS de 3 podría significar que estás perdiendo dinero. Por eso, antes de mirar el ROAS de tus campañas, debes calcular tu 'ROAS de equilibrio' (el punto donde no ganas ni pierdes).\n\nEn las plataformas como Facebook o Google, el algoritmo siempre te mostrará el ROAS más alto posible, pero ese número puede estar inflado por atribuciones (cuando el sistema se adjudica ventas que hubieran ocurrido de todos modos). Aprende a mirar las conversiones asistidas y a comparar los resultados con tus ventas totales en el banco.\n\nNunca tomes decisiones basadas en un solo día. Los algoritmos de publicidad necesitan ciclos de aprendizaje. Evalúa el desempeño semanalmente y busca tendencias. Si una campaña tiene un ROAS altísimo pero muy pocas ventas totales, quizá el problema es la escala, no la campaña. El objetivo es encontrar el equilibrio entre un ROAS saludable y un volumen de ventas que realmente mueva tu negocio.",
      "caseStudy": {
        "company": "Venta de accesorios electrónicos 'TechGadget'",
        "problem": "Tenían un ROAS de 6 pero estaban cerrando el mes en negativo.",
        "solution": "Calcularon el margen real de producto y descubrieron que su ROAS de equilibrio era de 7.5.",
        "result": "Ajustaron sus campañas para priorizar productos con mayor margen, alcanzando un ROAS real de 8.2."
      },
      "actionItems": [
        "Calcula tu ROAS de equilibrio (Precio de venta / Costo de producto)",
        "Revisa el ROAS por campaña de los últimos 30 días",
        "Desactiva las campañas que estén por debajo de tu punto de equilibrio",
        "Analiza la diferencia entre ROAS publicitario y beneficio real en tu cuenta bancaria"
      ],
      "resources": [
        {
          "id": "res-4-1",
          "title": "Calculadora de ROAS de equilibrio",
          "type": "tool",
          "description": "Define tu objetivo mínimo"
        },
        {
          "id": "res-4-2",
          "title": "Guía de lectura de reportes Ads",
          "type": "guide",
          "description": "Cómo evitar métricas engañosas"
        },
        {
          "id": "res-4-3",
          "title": "Checklist de optimización diaria",
          "type": "checklist",
          "description": "Rutina para gestionar anuncios"
        }
      ]
    },
    {
      "id": "lesson-5",
      "number": 5,
      "title": "Toma de decisiones: cuándo escalar y cuándo cortar",
      "duration": 25,
      "keyPoints": [
        "El peligro de escalar demasiado rápido",
        "Cómo detectar que una campaña ha saturado",
        "El ciclo de aprendizaje de los algoritmos",
        "Cuándo confiar en los datos vs intuición"
      ],
      "content": "Has medido todo, has hecho tus test y tus números son positivos. ¿Ahora qué? La tentación de duplicar el presupuesto mañana mismo es enorme, pero suele ser el error que mata a las PyMEs. El escalado debe ser gradual y basado en la estabilidad de los datos.\n\nEscalar significa aumentar el presupuesto de una campaña que funciona. La regla general es no aumentar más del 20% cada 3 o 4 días. Esto permite que el algoritmo de Facebook o Google se ajuste sin entrar en una fase de 'aprendizaje' caótica que arruinaría tus resultados. Si aumentas de 10 a 100 USD de un día para otro, el sistema pierde el rastro de quién es tu cliente ideal.\n\n¿Y cuándo cortar? Corta cuando una campaña, después de un periodo de aprendizaje (usualmente 7 días), no alcanza tu ROAS de equilibrio. No te enamores de tus anuncios. Si después de un cambio de imagen o de texto la métrica no mejora, apaga y prueba algo totalmente nuevo. La data es fría y objetiva, no tiene sentimientos.\n\nLa intuición sirve para crear el anuncio, la data para decidir cuánto dinero ponerle. Combina ambos. Si sientes que un mensaje es potente pero los datos muestran que nadie hace clic, la data siempre tiene la razón. Escucha a tu cliente a través de sus clics y compras, no a través de lo que tú crees que es bonito. La optimización es un camino sin fin, pero ahora ya tienes la brújula para no perderte.",
      "caseStudy": {
        "company": "Florería Online 'Detalles que Hablan'",
        "problem": "Escalaron sus anuncios en San Valentín y el CAC se disparó, perdiendo rentabilidad.",
        "solution": "Aplicaron un modelo de escalado gradual del 15% diario mientras monitoreaban el CAC en tiempo real.",
        "result": "Mantuvieron la rentabilidad a pesar del alto volumen de tráfico, logrando un récord de ventas."
      },
      "actionItems": [
        "Establece una regla de escalado (ej: +20% cada 4 días) para tus campañas ganadoras",
        "Define el límite máximo de costo por adquisición que estás dispuesto a pagar",
        "Revisa el reporte de frecuencia en tus anuncios para detectar saturación",
        "Crea un plan de acción para 'rescatar' campañas que pierden rendimiento"
      ],
      "resources": [
        {
          "id": "res-5-1",
          "title": "Plan de escalado gradual",
          "type": "template",
          "description": "Cronograma de presupuesto"
        },
        {
          "id": "res-5-2",
          "title": "Checklist de escalado",
          "type": "checklist",
          "description": "Condiciones para subir presupuesto"
        },
        {
          "id": "res-5-3",
          "title": "Guía de resolución de problemas",
          "type": "guide",
          "description": "Qué hacer si el rendimiento cae"
        }
      ]
    }
  ],
  "tools": [
    {
      "id": "tool-1",
      "title": "Meta Ads Manager",
      "type": "tool",
      "description": "Gestión centralizada de anuncios"
    },
    {
      "id": "tool-2",
      "title": "Google Analytics 4",
      "type": "tool",
      "description": "Medición de tráfico web"
    },
    {
      "id": "tool-3",
      "title": "Hotjar",
      "type": "tool",
      "description": "Análisis de comportamiento en web"
    }
  ],
  "templates": [
    {
      "id": "tpl-1",
      "title": "Dashboard de Métricas Clave",
      "type": "template",
      "description": "Resumen ejecutivo mensual"
    },
    {
      "id": "tpl-2",
      "title": "Calendario de Experimentos",
      "type": "template",
      "description": "Registro de cambios realizados"
    },
    {
      "id": "tpl-3",
      "title": "Brief de Campaña Rentable",
      "type": "template",
      "description": "Estructura para crear anuncios"
    }
  ],
  "successMetrics": [
    "Reducción del 10% en el CAC en 90 días",
    "Estabilización del ROAS por encima del punto de equilibrio",
    "Aumento del 15% en la tasa de recurrencia de clientes"
  ],
  "nextModule": "marketing-1"
} as unknown as SalesModuleContent;

export default MARKETING_3_MODULE;
