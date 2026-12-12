/**
 * TECNOLOGÍA — TECHNOLOGY-2 (CONTENIDO OFICIAL)
 * Enfoque: Qué automatizar primero, herramientas sin código, dashboards simples y reportes automáticos
 */

import { SalesModuleContent } from './sales.module';

export const TECHNOLOGY_2_MODULE: SalesModuleContent = {
  "moduleId": "technology-2",
  "title": "Automatiza tu Negocio: Del Caos a la Eficiencia sin Programar",
  "description": "Domina herramientas para eliminar tareas repetitivas y visualiza tus métricas clave sin tocar una sola línea de código.",
  "objective": "Implementar 3 flujos de automatización y un dashboard centralizado para ahorrar 10 horas semanales de gestión.",
  "duration": "3 horas",
  "difficulty": "intermediate",
  "lessons": [
    {
      "id": "lesson-1",
      "number": 1,
      "title": "Las 5 automatizaciones que todo negocio necesita primero",
      "duration": 25,
      "keyPoints": [
        "Identificación de tareas repetitivas y monótonas",
        "Gestión automatizada de leads entrantes",
        "Envío de facturas y recordatorios de pago",
        "Sincronización de inventario con ventas"
      ],
      "content": "Como dueño de negocio, tu tiempo vale oro. Si sigues copiando y pegando datos de un Excel a otro, estás perdiendo dinero.\n\nPrimero, nos enfocamos en el 'bajo esfuerzo, alto impacto'. Estas son las 5 automatizaciones que debes activar hoy:\n\n1. Captura de leads: Que cada contacto de tu web o redes sociales aterrice automáticamente en tu CRM o lista de correos.\n2. Seguimiento post-venta: Un correo automático que pide una reseña o agradece la compra, sin que tú muevas un dedo.\n3. Gestión de facturación: Si vendes productos, automatiza la emisión de facturas al detectar el pago.\n4. Notificaciones internas: Recibe una alerta en tu celular solo cuando una venta supere los $500 USD o falte stock crítico.\n5. Agendamiento de citas: Usa un enlace para que tus clientes elijan su horario, evitando el ida y vuelta de mensajes por WhatsApp.\n\nEjemplo: Una cafetería de especialidad con entrega a domicilio automatizó el recordatorio de pedidos recurrentes. En lugar de escribir a mano, el sistema envía un mensaje 24 horas antes del vencimiento del ciclo de suscripción. Resultado: 20% más de retención sin esfuerzo extra.",
      "caseStudy": {
        "company": "Distribuidora El Sol",
        "problem": "Perdían 15 horas semanales registrando pedidos de WhatsApp en un cuaderno.",
        "solution": "Implementaron un formulario web que vuelca la data directo a su hoja de control.",
        "result": "Reducción de errores en pedidos en un 40% y atención inmediata."
      },
      "actionItems": [
        "Lista todas las tareas que haces repetidamente en la semana",
        "Clasifica cuáles de ellas tienen un formato fijo de datos",
        "Elige la más simple para automatizar primero",
        "Calcula cuánto tiempo ahorras al mes con esta tarea"
      ],
      "resources": [
        {
          "id": "res-1-1",
          "title": "Matriz de Tareas Repetitivas",
          "type": "template",
          "description": "Formato para identificar qué automatizar."
        },
        {
          "id": "res-1-2",
          "title": "Guía de ahorro de tiempo",
          "type": "guide",
          "description": "Cálculo de retorno de inversión por tiempo ahorrado."
        },
        {
          "id": "res-1-3",
          "title": "Calculadora de ROI",
          "type": "tool",
          "description": "Calcula el ahorro monetario de automatizar."
        }
      ]
    },
    {
      "id": "lesson-2",
      "number": 2,
      "title": "Herramientas no-code que un dueño puede usar hoy",
      "duration": 30,
      "keyPoints": [
        "Introducción a conectores como Zapier o Make",
        "Bases de datos dinámicas con Airtable",
        "Formularios inteligentes con Typeform o Tally",
        "Integraciones sencillas para redes sociales"
      ],
      "content": "No necesitas contratar a un ingeniero. La era 'no-code' permite que cualquier emprendedor construya su propia infraestructura tecnológica.\n\nLa clave es entender que el software ahora 'habla' entre sí. Zapier o Make actúan como traductores: si pasa algo en la App A, dispara una acción en la App B.\n\nPor ejemplo, puedes conectar tu cuenta de Instagram con una hoja de cálculo en Google Sheets. Cada vez que alguien comenta una palabra clave, se guarda su perfil para que tu equipo comercial le escriba después.\n\nLas herramientas esenciales:\n- Airtable: Más potente que un Excel, ideal para manejar inventarios o proyectos.\n- Make: La mejor relación costo-beneficio para flujos complejos.\n- Tally: Formularios gratuitos y potentes para capturar datos sin límites.\n\nEmpieza pequeño. Conecta dos herramientas que ya usas y observa cómo fluye la información. No intentes construir una nave espacial el primer día; construye un puente entre dos islas.",
      "caseStudy": {
        "company": "Boutique Flores y Colores",
        "problem": "No tenían control de qué clientes preferían qué tipo de arreglo floral.",
        "solution": "Usaron Tally para encuestas y Airtable para guardar los gustos de cada cliente.",
        "result": "Aumento del 25% en ventas recurrentes por personalización."
      },
      "actionItems": [
        "Crea una cuenta en Make o Zapier",
        "Conecta tu correo electrónico con una hoja de Google",
        "Crea un formulario simple en Tally para tus clientes",
        "Prueba tu primer flujo con un envío de prueba"
      ],
      "resources": [
        {
          "id": "res-2-1",
          "title": "Mapa de Integraciones",
          "type": "checklist",
          "description": "Lista de herramientas que se conectan bien."
        },
        {
          "id": "res-2-2",
          "title": "Manual de Make",
          "type": "guide",
          "description": "Primeros pasos para configurar tu cuenta."
        },
        {
          "id": "res-2-3",
          "title": "Video de configuración",
          "type": "video",
          "description": "Cómo conectar un formulario a un sheet."
        }
      ]
    },
    {
      "id": "lesson-3",
      "number": 3,
      "title": "Tu primer dashboard: métricas que caben en una pantalla",
      "duration": 35,
      "keyPoints": [
        "Definición de KPIs de negocio realistas",
        "Conexión de fuentes de datos a Google Looker Studio",
        "Limpieza de datos antes de visualizar",
        "Diseño de dashboard enfocado en acción"
      ],
      "content": "Un error común es intentar medir TODO. Eso genera 'parálisis por análisis'. Un buen dashboard para un dueño de PyME debe responder solo 3 preguntas al verlo en 5 segundos: ¿Estamos vendiendo bien? ¿Cuánto dinero tenemos en caja? ¿Qué debemos priorizar hoy?\n\nUsa Google Looker Studio. Es gratuito, se conecta con casi todo y puedes visualizar tus ventas, gastos y consultas en un solo lugar.\n\nPasos para tu dashboard:\n1. Elige una fuente (ej: tu hoja de control de ventas).\n2. Elige visualizaciones simples: un gráfico de líneas para tendencia, un número grande para el total mensual, una tabla para productos estrella.\n3. Comparativa: siempre compáralo con el mes anterior.\n4. Limpieza: si un gráfico no te ayuda a tomar una decisión de compra o venta hoy, bórralo.\n\nLa información debe estar limpia. Si tus datos de entrada son basura, tu dashboard será basura. Asegúrate de que los registros se llenen de forma consistente.",
      "caseStudy": {
        "company": "Servicios de Limpieza Pro",
        "problem": "El dueño no sabía qué servicio era el más rentable por mes.",
        "solution": "Crearon un dashboard que cruzaba costos de insumos vs. precios cobrados.",
        "result": "Eliminaron servicios no rentables y subieron su margen neto un 8%."
      },
      "actionItems": [
        "Define tus 3 KPIs principales",
        "Exporta tus datos de ventas a un Google Sheet limpio",
        "Conecta el Sheet a Looker Studio",
        "Configura un gráfico de barras simple con tus ventas mensuales"
      ],
      "resources": [
        {
          "id": "res-3-1",
          "title": "Plantilla de Dashboard",
          "type": "template",
          "description": "Layout de Google Looker Studio para PyMEs."
        },
        {
          "id": "res-3-2",
          "title": "Lista de KPIs esenciales",
          "type": "checklist",
          "description": "Qué medir según tu tipo de negocio."
        },
        {
          "id": "res-3-3",
          "title": "Guía de limpieza de datos",
          "type": "guide",
          "description": "Cómo preparar Excel para un dashboard."
        }
      ]
    },
    {
      "id": "lesson-4",
      "number": 4,
      "title": "Backups y recuperación: no perder el negocio por un clic",
      "duration": 20,
      "keyPoints": [
        "La regla 3-2-1 de seguridad de datos",
        "Automatización de respaldos en la nube",
        "Gestión de permisos de archivos críticos",
        "Protocolo de emergencia ante hackeos"
      ],
      "content": "Tu negocio vive en tus archivos. Lista de clientes, facturas, catálogos. Si pierdes el acceso a tu Google Drive o Dropbox hoy, ¿tu negocio sigue funcionando mañana?\n\nLa regla de oro es la 3-2-1: 3 copias de tus datos, en 2 medios distintos, 1 de ellos fuera de tu oficina o dispositivo principal.\n\nEn la práctica:\n- Google Drive/iCloud son tu primera copia.\n- Un disco duro externo (offline) es tu segunda copia.\n- Descargar una copia mensual a una computadora física es tu tercera.\n\nAdemás, asegúrate de que no seas el único con acceso. Si tú eres el único que tiene la llave de la base de datos de clientes, eres un cuello de botella y un riesgo. Crea accesos compartidos pero controlados para tu equipo de confianza.",
      "caseStudy": {
        "company": "Estudio Contable ABC",
        "problem": "Un empleado borró accidentalmente una carpeta con declaraciones de impuestos de 3 años.",
        "solution": "Tenían respaldo automático en la nube y configuración de recuperación.",
        "result": "Recuperaron todo en menos de 10 minutos sin pérdida de data."
      },
      "actionItems": [
        "Activa el respaldo automático en tu nube",
        "Compra un disco externo de al menos 1TB",
        "Realiza una prueba de restauración de un archivo borrado",
        "Crea un usuario secundario con permisos de lectura"
      ],
      "resources": [
        {
          "id": "res-4-1",
          "title": "Checklist de Seguridad",
          "type": "checklist",
          "description": "Puntos de control para tus archivos."
        },
        {
          "id": "res-4-2",
          "title": "Plan de Desastre",
          "type": "template",
          "description": "Qué hacer si pierdes acceso a tus datos."
        },
        {
          "id": "res-4-3",
          "title": "Guía de nube",
          "type": "guide",
          "description": "Diferencias entre Drive, OneDrive y Dropbox."
        }
      ]
    },
    {
      "id": "lesson-5",
      "number": 5,
      "title": "Contraseñas y accesos: lo mínimo indispensable",
      "duration": 20,
      "keyPoints": [
        "Uso obligatorio de gestores de contraseñas",
        "Autenticación de dos pasos (2FA) como escudo",
        "Limpieza de accesos de ex-empleados",
        "Creación de correos corporativos vs personales"
      ],
      "content": "La mayoría de las pequeñas empresas no son hackeadas por hackers expertos, sino por negligencia. La contraseña '123456' o 'Empresa2024' es una invitación al desastre.\n\nTu estrategia de defensa debe basarse en tres pilares:\n1. Gestor de contraseñas: Bitwarden o 1Password. Nunca vuelvas a escribir una contraseña a mano.\n2. 2FA (Autenticación de dos pasos): Actívala en TODO. Si no tiene 2FA, busca otra herramienta. Es la diferencia entre un susto y una quiebra.\n3. Accesos compartidos: Usa las funciones de equipo de las plataformas. No compartas la contraseña de tu cuenta principal, invita a tu empleado a colaborar con su propio usuario.\n\nCuando alguien sale de tu equipo, su acceso debe ser revocado en menos de 5 minutos. Si todos usan tu cuenta personal, estás regalando las llaves de tu negocio cada vez que alguien se va.",
      "caseStudy": {
        "company": "Comercializadora de Granos",
        "problem": "Un ex-empleado entró a sus redes sociales meses después de renunciar.",
        "solution": "Implementaron un gestor de contraseñas y accesos compartidos individuales.",
        "result": "Control total sobre quién entra a qué plataforma."
      },
      "actionItems": [
        "Instala un gestor de contraseñas",
        "Cambia tus 5 contraseñas más críticas",
        "Activa el 2FA en tu correo principal y redes sociales",
        "Haz una lista de quién tiene acceso a qué cuentas hoy"
      ],
      "resources": [
        {
          "id": "res-5-1",
          "title": "Matriz de Accesos",
          "type": "template",
          "description": "Para registrar quién tiene qué contraseña."
        },
        {
          "id": "res-5-2",
          "title": "Guía de Bitwarden",
          "type": "guide",
          "description": "Cómo empezar a usar un gestor."
        },
        {
          "id": "res-5-3",
          "title": "Checklist de renuncia",
          "type": "checklist",
          "description": "Pasos para cerrar accesos tras salida de personal."
        }
      ]
    }
  ],
  "tools": [
    {
      "id": "tool-1",
      "title": "Make",
      "type": "tool",
      "description": "Automatización de flujos de trabajo."
    },
    {
      "id": "tool-2",
      "title": "Airtable",
      "type": "tool",
      "description": "Base de datos y organización flexible."
    },
    {
      "id": "tool-3",
      "title": "Google Looker Studio",
      "type": "tool",
      "description": "Visualización de datos y reportes."
    },
    {
      "id": "tool-4",
      "title": "Bitwarden",
      "type": "tool",
      "description": "Gestor seguro de contraseñas."
    }
  ],
  "templates": [
    {
      "id": "tpl-1",
      "title": "Dashboard PyME",
      "type": "template",
      "description": "Layout de métricas de ventas y costos."
    },
    {
      "id": "tpl-2",
      "title": "Matriz de Automatización",
      "type": "template",
      "description": "Hoja para priorizar procesos a automatizar."
    },
    {
      "id": "tpl-3",
      "title": "Plan de Recuperación",
      "type": "template",
      "description": "Protocolo ante pérdidas de datos."
    }
  ],
  "successMetrics": [
    "Horas ahorradas semanalmente en tareas manuales",
    "Número de flujos automatizados activos",
    "Implementación de 2FA en herramientas críticas"
  ],
  "nextModule": "technology-3"
} as unknown as SalesModuleContent;

export default TECHNOLOGY_2_MODULE;
