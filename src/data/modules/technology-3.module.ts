/**
 * TECNOLOGÍA — TECHNOLOGY-3 (CONTENIDO OFICIAL)
 * Enfoque: Protección básica de cuentas/datos, backups, accesos y cuándo buscar ayuda técnica profesional
 */

import { SalesModuleContent } from './sales.module';

export const TECHNOLOGY_3_MODULE: SalesModuleContent = {
  "moduleId": "technology-3",
  "title": "Blindaje Digital: Protege tus Datos y Asegura la Continuidad de tu Negocio",
  "description": "Aprende a proteger los activos digitales de tu empresa con sistemas de respaldo infalibles y gestión de accesos avanzada para evitar crisis operativas.",
  "objective": "Reducir a cero el riesgo de pérdida total de información operativa crítica en un plazo de 30 días.",
  "duration": "3 horas",
  "difficulty": "advanced",
  "lessons": [
    {
      "id": "lesson-1",
      "number": 1,
      "title": "Backups y recuperación: no perder el negocio por un clic",
      "duration": 30,
      "keyPoints": [
        "La regla 3-2-1 de respaldo",
        "Diferencia entre respaldo y sincronización",
        "Automatización de copias en la nube",
        "Pruebas de restauración periódicas"
      ],
      "content": "Para una PyME, perder la base de datos de clientes o los registros contables no es solo un error técnico, es el fin de la operación. Muchos emprendedores creen que tener sus archivos en Google Drive o Dropbox es hacer un backup. Error. Eso es sincronización, no respaldo. Si alguien borra un archivo por accidente o un virus cifra tu computadora, el error se replica instantáneamente en la nube.\n\nLa estrategia profesional es la regla 3-2-1: ten al menos 3 copias de tus datos, en 2 soportes distintos (ejemplo: disco externo y nube), y al menos 1 copia fuera de tus instalaciones físicas. Para negocios pequeños, esto significa automatizar copias diarias en servicios de almacenamiento cifrado que tengan versiones históricas (esto permite 'volver atrás' si un archivo se corrompe).\n\nNo confíes en que el sistema funciona hasta que no lo pruebes. Una vez al mes, intenta restaurar un archivo al azar desde tu copia de seguridad. Si no puedes hacerlo en menos de 10 minutos, tu sistema de respaldo no sirve. El costo de una suscripción premium de respaldo (aprox. 50-100 USD al año) es insignificante comparado con perder meses de facturación.",
      "caseStudy": {
        "company": "Distribuidora El Sol",
        "problem": "Un empleado eliminó accidentalmente la carpeta de facturación anual sincronizada con la nube.",
        "solution": "Implementación de software de backup con retención histórica de 30 días.",
        "result": "Recuperaron toda la información en 15 minutos sin impacto contable."
      },
      "actionItems": [
        "Configurar el respaldo automático en dos nubes distintas",
        "Comprar un disco duro externo para copias offline semanales",
        "Programar en tu calendario una prueba de restauración mensual",
        "Revisar la configuración de versiones previas en tu gestor de archivos"
      ],
      "resources": [
        {
          "id": "res-1-1",
          "title": "Checklist de respaldo 3-2-1",
          "type": "checklist",
          "description": "Pasos para verificar tu estrategia de backup"
        },
        {
          "id": "res-1-2",
          "title": "Calendario de pruebas de restauración",
          "type": "template",
          "description": "Planificador de mantenimiento de datos"
        },
        {
          "id": "res-1-3",
          "title": "Backblaze",
          "type": "tool",
          "description": "Software de respaldo automático ilimitado"
        }
      ]
    },
    {
      "id": "lesson-2",
      "number": 2,
      "title": "Contraseñas y accesos: lo mínimo indispensable",
      "duration": 25,
      "keyPoints": [
        "El peligro de la contraseña única",
        "Uso de gestores de contraseñas",
        "Autenticación de dos factores (2FA)",
        "Gestión de accesos de empleados"
      ],
      "content": "Si usas la misma clave para tu banco, tu correo y tus redes sociales, le estás dejando la puerta abierta a cualquier atacante. El primer paso para la seguridad de tu PyME es implementar un 'Password Manager'. Estos programas crean claves complejas y únicas para cada servicio y tú solo tienes que recordar una contraseña maestra.\n\nEl siguiente nivel es la autenticación de dos factores (2FA). Nunca, bajo ninguna circunstancia, operes sin ella en cuentas financieras o correos principales. Si alguien roba tu clave, aún necesitará el código único que llega a tu celular para entrar.\n\nEn cuanto a los accesos de tu equipo, aplica el principio de menor privilegio: un empleado solo debe tener acceso a las herramientas necesarias para su rol. Si alguien deja la empresa, el primer paso en su baja debe ser revocar todos los accesos digitales inmediatamente. Automatiza esta salida usando grupos de trabajo en lugar de compartir claves individuales.",
      "caseStudy": {
        "company": "Marketing Creativo S.A.",
        "problem": "Un ex-empleado mantuvo acceso a las cuentas publicitarias tras ser despedido.",
        "solution": "Migración a gestión de accesos corporativos centralizada.",
        "result": "Control total y revocación inmediata de privilegios al finalizar contratos."
      },
      "actionItems": [
        "Instalar Bitwarden en todos los equipos del equipo",
        "Activar 2FA en correo principal y banco",
        "Cambiar la contraseña maestra de todos los servicios",
        "Crear una lista de accesos por rol para empleados"
      ],
      "resources": [
        {
          "id": "res-2-1",
          "title": "Guía de 2FA",
          "type": "guide",
          "description": "Cómo activar 2FA en servicios comunes"
        },
        {
          "id": "res-2-2",
          "title": "Registro de accesos",
          "type": "template",
          "description": "Control de quién entra a qué"
        },
        {
          "id": "res-2-3",
          "title": "Bitwarden",
          "type": "tool",
          "description": "Gestor de contraseñas para equipos"
        }
      ]
    },
    {
      "id": "lesson-3",
      "number": 3,
      "title": "Antivirus y seguridad en la navegación",
      "duration": 20,
      "keyPoints": [
        "Seguridad de nivel profesional en sistemas operativos",
        "El phishing como principal amenaza",
        "Navegación segura y redes Wi-Fi",
        "Actualizaciones críticas de sistema"
      ],
      "content": "Los virus tradicionales han evolucionado a ataques dirigidos, como el phishing, donde engañan a tu personal para que entreguen credenciales. La protección aquí empieza por la cultura: nunca abras enlaces de correos que no esperas, aunque parezcan de un banco. \n\nTu sistema operativo (Windows o macOS) incluye herramientas de seguridad que son excelentes si están actualizadas. La mayoría de los hackeos ocurren porque alguien pospuso la 'actualización del sistema' por meses. Activa las actualizaciones automáticas. Si manejas información sensible, usa una VPN (red privada virtual) cuando te conectes desde redes públicas como aeropuertos o cafeterías.\n\nNo necesitas gastar fortunas en antivirus de terceros si mantienes tus sistemas al día. La clave es el sentido común reforzado con herramientas básicas de detección que ya vienen integradas.",
      "caseStudy": {
        "company": "Tienda Online Z",
        "problem": "Equipo infectado por ransomware tras descarga de un archivo falso.",
        "solution": "Implementación de políticas de actualización automática y antivirus corporativo.",
        "result": "Cero incidentes de malware en 12 meses."
      },
      "actionItems": [
        "Configurar actualizaciones automáticas en todos los PCs",
        "Capacitar al equipo en detección de phishing",
        "Instalar una VPN corporativa",
        "Limpiar el equipo de programas innecesarios"
      ],
      "resources": [
        {
          "id": "res-3-1",
          "title": "Protocolo de ciberseguridad",
          "type": "guide",
          "description": "Reglas para el uso de equipos"
        },
        {
          "id": "res-3-2",
          "title": "Video sobre Phishing",
          "type": "video",
          "description": "Cómo identificar correos maliciosos"
        },
        {
          "id": "res-3-3",
          "title": "NordVPN",
          "type": "tool",
          "description": "Seguridad en conexiones de red"
        }
      ]
    },
    {
      "id": "lesson-4",
      "number": 4,
      "title": "Cuando pedir ayuda técnica profesional",
      "duration": 20,
      "keyPoints": [
        "Identificando límites técnicos propios",
        "Señales de alerta de intrusión",
        "Cuándo contratar soporte externo",
        "Gestión de proveedores de TI"
      ],
      "content": "Como emprendedor, debes saber hacer mucho, pero no todo. Intentar configurar un firewall complejo o recuperar datos de un disco dañado sin conocimiento puede causar una pérdida definitiva. Debes saber identificar cuándo el problema supera tu capacidad.\n\nSi notas que tu equipo se pone lento sin razón, que hay archivos movidos, o que tu correo envía mensajes que tú no escribiste, busca ayuda profesional de inmediato. No intentes 'arreglarlo' reiniciando.\n\nCuando busques un técnico, no contrates al 'sobrino que sabe de computadoras'. Busca un consultor de TI con experiencia en PyMEs que ofrezca acuerdos de nivel de servicio (SLA). Lo que buscas es alguien que pueda garantizarte tiempo de respuesta ante una emergencia, no solo alguien que sepa formatear un PC.",
      "caseStudy": {
        "company": "Consultora Contable A&B",
        "problem": "Intento fallido de configurar un servidor propio por falta de experiencia.",
        "solution": "Contratación de servicios gestionados en la nube.",
        "result": "Reducción de costos de mantenimiento en un 30%."
      },
      "actionItems": [
        "Buscar al menos tres consultores de TI locales",
        "Solicitar referencias a otras empresas similares",
        "Preparar un presupuesto de contingencia para emergencias",
        "Redactar un contrato básico de soporte externo"
      ],
      "resources": [
        {
          "id": "res-4-1",
          "title": "Cuestionario de evaluación de técnicos",
          "type": "checklist",
          "description": "Qué preguntar antes de contratar"
        },
        {
          "id": "res-4-2",
          "title": "Contrato de servicios de TI",
          "type": "template",
          "description": "Modelo básico para soporte"
        },
        {
          "id": "res-4-3",
          "title": "Ficha de emergencias",
          "type": "worksheet",
          "description": "Lista de contactos de soporte técnico"
        }
      ]
    },
    {
      "id": "lesson-5",
      "number": 5,
      "title": "Plan de continuidad: qué hacer si todo falla",
      "duration": 25,
      "keyPoints": [
        "Definición de procesos críticos",
        "Plan de comunicación en crisis",
        "Documentación de procesos en papel",
        "Resiliencia operativa del negocio"
      ],
      "content": "Un plan de continuidad no es solo tecnológico, es de negocio. Si mañana se cae internet, se queman las oficinas o el sistema de ventas falla, ¿sabes qué sigue? Muchos emprendedores se detienen por completo. Eso es lo que debes evitar.\n\nTu plan debe incluir una lista de procesos que pueden ejecutarse offline. Ten copias físicas (en papel) de las rutas de entrega, listados de proveedores clave y contactos de emergencia. Asegúrate de que todos en el equipo sepan qué hacer en las primeras dos horas de una crisis tecnológica.\n\nLa resiliencia se trata de reducir el tiempo que pasas detenido. Si documentas cómo operar sin tecnología, ganarás horas valiosas mientras tu equipo técnico soluciona el problema de fondo. La tecnología es el acelerador, pero tu negocio debe saber caminar sin ella si es necesario.",
      "caseStudy": {
        "company": "Restaurante Gourmet",
        "problem": "Corte total de internet impidió el uso de puntos de venta y pedidos.",
        "solution": "Manual de operaciones manuales de contingencia.",
        "result": "Continuaron atendiendo clientes manualmente sin detener el servicio."
      },
      "actionItems": [
        "Redactar el manual de operaciones de emergencia",
        "Imprimir listados de contactos clave",
        "Realizar un simulacro de 'día sin tecnología'",
        "Definir quién es el responsable de comunicación en crisis"
      ],
      "resources": [
        {
          "id": "res-5-1",
          "title": "Plan de continuidad",
          "type": "template",
          "description": "Estructura del plan de contingencia"
        },
        {
          "id": "res-5-2",
          "title": "Guía de comunicación en crisis",
          "type": "guide",
          "description": "Qué decir a los clientes si fallas"
        },
        {
          "id": "res-5-3",
          "title": "Hoja de procesos manuales",
          "type": "worksheet",
          "description": "Listado de tareas offline"
        }
      ]
    }
  ],
  "tools": [
    {
      "id": "tool-1",
      "title": "Bitwarden",
      "type": "tool",
      "description": "Gestor de contraseñas seguro para equipos"
    },
    {
      "id": "tool-2",
      "title": "Backblaze",
      "type": "tool",
      "description": "Respaldo automatizado de archivos en nube"
    },
    {
      "id": "tool-3",
      "title": "NordVPN",
      "type": "tool",
      "description": "Cifrado de conexiones a internet"
    }
  ],
  "templates": [
    {
      "id": "tpl-1",
      "title": "Bitácora de Accesos",
      "type": "template",
      "description": "Control de usuarios y privilegios"
    },
    {
      "id": "tpl-2",
      "title": "Plan de Continuidad de Negocio",
      "type": "template",
      "description": "Estrategia ante desastres digitales"
    },
    {
      "id": "tpl-3",
      "title": "Checklist de Seguridad",
      "type": "template",
      "description": "Auditoría básica de riesgos digitales"
    }
  ],
  "successMetrics": [
    "100% de equipos con 2FA activo",
    "Reducción a <20 min del tiempo de restauración de un archivo",
    "Cero claves repetidas en todo el equipo"
  ],
  "nextModule": "technology-1"
} as unknown as SalesModuleContent;

export default TECHNOLOGY_3_MODULE;
