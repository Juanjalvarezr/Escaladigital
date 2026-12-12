/**
 * AUTO-GENERADO por scripts/generate-checkpoints.js — checkpoints por módulo.
 * Se consultan ANTES que AREA_CHECKPOINTS en moduleLoader.getLessonData.
 * Regenerar: node scripts/generate-checkpoints.js
 */

export interface LessonCheckpoint {
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

export const MODULE_CHECKPOINTS: Record<string, Record<number, LessonCheckpoint>> = {
  'customer-2': {
    1: {
      question: "Identificaste que tus clientes suelen abandonar el proceso después de pedir una cotización por WhatsApp. ¿Cuál es la mejor forma de aplicar el Customer Journey Map en este caso?",
      options: ["Esperar a tener más clientes para ver si el patrón se repite naturalmente","Analizar qué siente y hace el cliente en ese paso específico y simplificar o acelerar la respuesta","Contactar a cada cliente que no compró para pedirles una encuesta de satisfacción","Subir los precios para que solo compren los clientes más pacientes"],
      correct: 1,
      explanation: "El mapa sirve para identificar cuellos de botella operativos; si detectas que ahí pierdes la venta, debes intervenir en la fricción de ese paso concreto."
    },
    2: {
      question: "Un cliente te contacta por primera vez y tienes una falla menor en tu local. Siguiendo los 3 momentos de verdad, ¿cuál debería ser tu prioridad absoluta?",
      options: ["Darle un descuento agresivo antes de que pregunte el precio","Asegurar una respuesta rápida en el momento de búsqueda y resolver la falla con profesionalismo total","Ignorar la falla y enfocarte únicamente en entregar el producto a tiempo","Prometer un regalo extra para que olvide el error sin resolver la causa raíz"],
      correct: 1,
      explanation: "La reputación se construye combinando rapidez en la captación y profesionalismo al gestionar errores (momento de falla), no solo mediante regalos."
    },
    3: {
      question: "Un cliente importante está muy enojado porque su pedido llegó incompleto. ¿Cuál es el paso más efectivo para convertir esta molestia en lealtad?",
      options: ["Explicarle detalladamente quién tuvo la culpa en tu equipo para que entienda que fue un error humano","Escuchar sin interrumpir, validar su molestia con empatía y ofrecer una solución inmediata","Esperar 48 horas a que se calme antes de responder para evitar un conflicto","Ofrecerle un descuento permanente en todos sus futuros pedidos para compensar la mala experiencia"],
      correct: 1,
      explanation: "La validación emocional y la solución rápida son la base del protocolo para transformar a un detractor en un aliado leal."
    },
    4: {
      question: "Acabas de implementar la encuesta NPS y un cliente recurrente te calificó con un 6. ¿Qué acción te dará más valor para mejorar tu negocio?",
      options: ["Ignorar la nota porque los clientes que dan 6 no son ni promotores ni detractores","Ofrecerle un descuento inmediato para que suba su calificación a 10 en la próxima encuesta","Preguntarle específicamente por qué dio esa nota y qué puedes cambiar para mejorar su experiencia","Publicar su comentario en redes sociales para demostrar que aceptas críticas constructivas"],
      correct: 2,
      explanation: "El valor del NPS no es el número, sino el feedback cualitativo ('¿por qué?') que te indica qué procesos específicos debes corregir."
    },
    5: {
      question: "Quieres fidelizar a tus mejores clientes sin sacrificar tus márgenes de ganancia. ¿Qué estrategia es la más adecuada?",
      options: ["Ofrecer un 20% de descuento en todas sus compras para asegurar que vuelvan","Crear un grupo de acceso prioritario a nuevos productos o contenido exclusivo para clientes frecuentes","Regalar productos de alto costo cada vez que alcancen un número de compras","Eliminar los costos de envío para todos los clientes sin importar su historial"],
      correct: 1,
      explanation: "La fidelización efectiva recompensa la lealtad con valor percibido (estatus, exclusividad, prioridad) en lugar de erosionar la rentabilidad con descuentos."
    }
  },
  'customer-3': {
    1: {
      question: "El dueño de una boutique de ropa nota que el 90% de sus clientes responden estar 'satisfechos' en sus encuestas, pero las ventas por recomendación no aumentan. ¿Cuál es la falla principal en su forma de medir según el concepto de NPS?",
      options: ["Preguntar sobre satisfacción general en lugar de evaluar la disposición real a recomendar el negocio a un conocido.","No ofrecer un descuento inmediato a quienes responden de manera positiva la encuesta.","Faltar a la medición trimestral de satisfacción en lugar de hacer encuestas semanales.","Considerar a los clientes de calificación 7 u 8 como promotores activos de la marca."],
      correct: 0,
      explanation: "La satisfacción suele generar respuestas amables pero pasivas. La pregunta clave del NPS mide la probabilidad de recomendación, que es la única métrica que realmente predice la lealtad y el crecimiento orgánico."
    },
    2: {
      question: "La dueña de una lavandería desea implementar un programa de fidelidad para incentivar visitas recurrentes sin sacrificar sus márgenes de ganancia. ¿Qué alternativa aplica correctamente el principio de 'alto valor percibido y bajo costo real'?",
      options: ["Descontar un 15% en el total del servicio cada tres visitas del cliente.","Regalar el planchado de una prenda delicada tras acumular cinco servicios de lavado.","Ofrecer devoluciones de dinero en efectivo acumulables en una tarjeta digital.","Permitir que el cliente canjee sus puntos por productos de tiendas aliadas."],
      correct: 1,
      explanation: "Regalar el planchado de una prenda implica un costo marginal muy bajo para la lavandería (ya cuenta con el equipo y personal operando), pero el cliente lo percibe como un beneficio valioso, protegiendo así el margen de la PyME."
    },
    3: {
      question: "Una barbería detecta que varios clientes habituales no han agendado cita en los últimos 45 días. Siguiendo las mejores prácticas para recuperar clientes perdidos, ¿cómo debería proceder el dueño?",
      options: ["Enviar un correo masivo automático a toda su base de datos con la frase '¡Te extrañamos, vuelve pronto!'.","Dar por perdidos a esos clientes y reasignar todo el presupuesto a campañas para captar clientes nuevos.","Enviar un mensaje directo y personalizado mencionando el tiempo de ausencia y ofreciéndoles una atención puntual.","Esperar a que cumplan 6 meses de inactividad para confirmar que realmente cambiaron de barbería."],
      correct: 2,
      explanation: "Los mensajes masivos suelen ignorarse. La recuperación efectiva requiere personalizar la comunicación para reactivar a un cliente que ya conoce la marca, lo cual es mucho más económico que captar uno nuevo."
    },
    4: {
      question: "Un cliente compra una laptop de gama media para trabajo de diseño gráfico en tu tienda de tecnología. ¿Cuál de las siguientes acciones representa una venta cruzada (cross-selling) genuinamente consultiva?",
      options: ["Presionarlo para que cambie su compra por una computadora del doble de precio antes de pagar.","Ofrecerle un cupón de descuento para la compra de un televisor en su próxima visita.","Venderle una garantía extendida obligatoria sin explicarle los beneficios específicos para su equipo.","Sugerirle una tableta digitalizadora que se conecta a la laptop para facilitar su trabajo de ilustración."],
      correct: 3,
      explanation: "El cross-selling consultivo no consiste en vender productos al azar, sino en ofrecer un complemento que resuelva mejor la necesidad específica del cliente en el contexto de su compra."
    },
    5: {
      question: "Un cliente llega molesto a un restaurante porque su platillo no llegó con la cocción adecuada. ¿Qué situación demuestra una cultura de servicio empoderada en el equipo del local?",
      options: ["Que el mesero deba interrumpir al dueño en su oficina para solicitar autorización antes de cambiar el plato.","Que el mesero tenga la autoridad de retirar el plato, pedir el cambio inmediato y ofrecer una cortesia sin pedir permiso previo.","Que el mesero le explique al cliente las políticas del restaurante para justificar por qué la cocina tardará en corregirlo.","Que el dueño sea la única persona capacitada para acercarse a la mesa a resolver el problema del cliente."],
      correct: 1,
      explanation: "Empoderar al personal con límites claros para resolver problemas al instante elimina cuellos de botella y genera una experiencia memorable que la competencia no puede copiar fácilmente."
    }
  },
  'finance-2': {
    1: {
      question: "Don Roberto quiere estructurar el presupuesto del próximo año para su taller mecánico. ¿Cuál de las siguientes acciones demuestra la aplicación correcta del concepto de 'presupuesto vivo'?",
      options: ["Proyectar los gastos e ingresos de los 12 meses en diciembre y mantener ese plan fijo durante todo el año.","Calcular sus gastos proyectados duplicando el saldo disponible actual en el banco para dar margen de crecimiento.","Construir la proyección basándose en los datos reales de los últimos tres meses y ajustarla constantemente según el ritmo del negocio.","Anotar diariamente solo los ingresos en un cuaderno y esperar a fin de mes para comprobar si sobró dinero."],
      correct: 2,
      explanation: "Un presupuesto funcional para una PyME es un mapa vivo que se nutre del historial reciente (últimos 3 meses) y se ajusta continuamente, en lugar de ser un plan rígido anual o un simple registro de esperanza."
    },
    2: {
      question: "Una fábrica de muebles aumentó sus ventas un 30%, pero el dinero disponible en el banco disminuyó porque la materia prima y las horas extra subieron un 45%. Además, pagan 5 líneas telefónicas corporativas que nadie utiliza. ¿Qué diagnóstico describe mejor esta situación?",
      options: ["Sus costos variables están creciendo más rápido que sus ingresos y tienen una fuga de dinero en costos fijos innecesarios.","Los costos fijos siempre aumentan de forma automática cuando sube el volumen de ventas, lo cual es normal.","El problema principal es que vendieron a crédito y por eso no ven el dinero en el banco.","Los costos variables están bien gestionados porque siempre deben crecer en mayor proporción que la facturación."],
      correct: 0,
      explanation: "Si los costos variables crecen a mayor ritmo que las ventas, la empresa escala hacia la quiebra; paralelamente, pagar servicios no utilizados en costos fijos representa una trampa de confort y fuga de liquidez."
    },
    3: {
      question: "Mariana cerró un contrato de $15,000 USD que cobrará a 60 días. Sin embargo, la próxima semana debe pagar la nómina de su equipo. ¿Cómo debe registrar esta operación en su presupuesto de 13 semanas?",
      options: ["Registrar los $15,000 USD como ingreso de efectivo en la semana actual porque el contrato ya está firmado.","Dividir los $15,000 USD en partes iguales a lo largo de las 13 semanas para promediar la facturación.","Omite el cobro y registrar la operación como un gasto de ventas para reducir el impacto fiscal.","Registrar $0 de ingreso en las semanas inmediatas y colocar la entrada de efectivo en la semana 8, reflejando que hoy no cuenta con ese dinero para la nómina."],
      correct: 3,
      explanation: "El presupuesto de 13 semanas evalúa el flujo de caja real (cuándo entra efectivamente el dinero al banco), no la fecha de facturación, evitando sorpresas de liquidez para obligaciones inmediatas como la nómina."
    },
    4: {
      question: "El dueño de una imprenta desea reducir costos para mejorar sus márgenes de ganancia. ¿Qué decisión aplica el principio de 'recortar grasa y no músculo'?",
      options: ["Comprar papel de menor calidad que perjudica la nitidez del producto para ahorrar en insumos directos.","Capacitar al personal y optimizar procesos para eliminar el re-trabajo provocado por errores en las impresiones.","Despedir a su técnico especializado más experimentado para contratar a un practicante sin experiencia.","Cancelar el mantenimiento preventivo de las maquinarias principales para ahorrar efectivo este mes."],
      correct: 1,
      explanation: "Eliminar re-trabajos y fallas operativas es recortar 'grasa' (desperdicio), lo cual reduce costos de materiales y horas hombre sin comprometer la calidad del producto final para el cliente."
    },
    5: {
      question: "Durante su revisión financiera semanal de 30 minutos del viernes, Sofía nota que gastó un 40% más de lo proyectado en publicidad digital. ¿Qué acción corresponde al objetivo de esta rutina?",
      options: ["Iniciar una auditoría contable exhaustiva de los últimos dos años para revisar la clasificación fiscal.","Cerrar temporalmente la inversión de la empresa hasta que el contador externo entregue el balance anual.","Evaluar la causa de la desviación y decidir si las ventas generadas justifican mantener o ajustar ese gasto para la siguiente semana.","Ignorar la diferencia en el presupuesto y esperar al cierre de año para ver si afectó las utilidades globales."],
      correct: 2,
      explanation: "La revisión semanal busca comparar lo real contra el presupuesto de 13 semanas para detectar desviaciones a tiempo y tomar decisiones correctivas de forma ágil, antes de que se conviertan en una crisis."
    }
  },
  'finance-3': {
    1: {
      question: "Tienes una pequeña panadería y tus ventas han bajado un 5%. Para proteger la rentabilidad rápidamente, decides revisar la estructura de costos. ¿Cuál de las siguientes acciones representa un recorte inteligente de 'grasa' sin tocar el 'músculo' del negocio?",
      options: ["Recortar un 10% el presupuesto de publicidad en redes sociales que te trae clientes nuevos todos los días.","Cancelar la suscripción de un sistema de gestión duplicado que el personal ya no utiliza.","Comprar ingredientes de menor calidad para reducir el costo de elaboración del pan.","Reducir un 15% el salario de los panaderos principales para bajar la nómina."],
      correct: 1,
      explanation: "Cancelar herramientas redundantes o en desuso elimina 'grasa' operativa sin degradar la calidad del producto ni detener la captación de clientes."
    },
    2: {
      question: "Una empresa de servicios ofrece 'diseño gráfico' y 'mantenimiento web'. El diseño gráfico genera el 70% de la facturación, pero requiere decenas de horas de trabajo manual. ¿Cómo debe analizar el dueño la rentabilidad real de esta línea?",
      options: ["Asumiendo que el diseño gráfico es el más rentable porque representa la mayor parte de los ingresos totales.","Comparando únicamente el precio de venta de su servicio contra lo que cobra la competencia.","Restando los costos directos de cada servicio (incluidas las horas de equipo dedicadas) de sus ingresos correspondientes.","Aumentando la pauta publicitaria del servicio de diseño para elevar aún más el volumen de ventas."],
      correct: 2,
      explanation: "Para saber qué producto o servicio deja dinero real, es indispensable restar sus costos directos (como la mano de obra directa) del precio de venta, en lugar de guiarse solo por el volumen de facturación."
    },
    3: {
      question: "Durante la rutina semanal de 30 minutos de revisión financiera, ¿cuál de las siguientes tareas es prioritaria para mantener el flujo de caja bajo control?",
      options: ["Revisar la lista de cuentas por cobrar para gestionar el cobro a clientes con facturas próximas a vencer o vencidas.","Reorganizar las carpetas físicas de facturas para entregárselas al contador a fin de año.","Diseñar la estrategia de marketing del próximo semestre basándose en la intuición de ventas.","Pagar por adelantado todos los proveedores del año para evitar revisiones futuras."],
      correct: 0,
      explanation: "La revisión semanal busca identificar a tiempo facturas vencidas o por cobrar para gestionar la liquidez antes de que se convierta en una crisis de caja."
    },
    4: {
      question: "Quieres abrir una segunda sucursal de tu tienda de accesorios. Para tomar la decisión basada en datos reales y no en corazonadas, ¿cuál es el procedimiento correcto?",
      options: ["Firmar el contrato de alquiler a 3 años confiando en que el tráfico peatonal será suficiente.","Preguntar a tus amigos y familiares si consideran que la nueva ubicación es atractiva.","Proyectar escenarios (base, optimista y pesimista) y realizar una venta piloto o espacio temporal antes de comprometer gran capital.","Invertir todo el capital de trabajo acumulado para inaugurar la sucursal más grande posible."],
      correct: 2,
      explanation: "Tomar decisiones con datos implica evaluar escenarios de riesgo (especialmente el pesimista) y aplicar la validación mediante pruebas pequeñas antes de arriesgar el capital de la empresa."
    },
    5: {
      question: "El dueño de un taller mecánico tuvo un mes con pocas ventas y no pudo pagar el arriendo del local porque usó el dinero de la empresa para gastos personales semanas atrás. ¿Qué medida de blindaje financiero le faltó implementar?",
      options: ["Contratar a más personal operativo para atender más vehículos simultáneamente.","Solicitar un préstamo bancario a largo plazo para pagar los gastos personales del dueño.","Cambiar de proveedor de repuestos para obtener crédito a 90 días.","Separar las finanzas personales de las del negocio, asignarse un sueldo fijo y mantener un fondo de emergencia de 3 meses de gastos fijos."],
      correct: 3,
      explanation: "El blindaje financiero exige no mezclar cuentas personales con las del negocio, asignarse un salario fijo y contar con un fondo de reserva para absorber bajas temporales en los ingresos."
    }
  },
  'management-2': {
    1: {
      question: "Tu diseñador gráfico ha cometido errores en los últimos tres artes. ¿Cuál es la forma correcta de delegar esta tarea para recuperar el control sin volver a hacer el trabajo tú mismo?",
      options: ["Reunirte con él cada hora para supervisar cada trazo que hace en el programa de diseño.","Grabar un video breve mostrando el proceso paso a paso y el resultado final que esperas obtener.","Pedirle que observe cómo diseñas tú durante todo el día para que aprenda por imitación.","Asumir que el empleado no tiene la capacidad necesaria y retomar tú la tarea indefinidamente."],
      correct: 1,
      explanation: "Documentar el 'cómo' mediante un video o guía permite que el empleado entienda el estándar de calidad esperado sin que el dueño deba intervenir en cada detalle."
    },
    2: {
      question: "Un colaborador entregó un reporte tarde, lo que causó que perdieras una oportunidad con un cliente. ¿Cómo aplicarías la técnica de feedback efectivo?",
      options: ["Decirle: 'Nunca entregas nada a tiempo, siempre me haces quedar mal con los clientes'.","Esperar a la evaluación anual para mencionárselo y no dañar la relación ahora.","Decirle: 'Cuando el reporte se entregó después de la fecha, el cliente canceló la reunión; esto nos hace perder ventas'.","Ignorar el tema para evitar conflictos y pedirle a otro compañero que siempre revise su trabajo."],
      correct: 2,
      explanation: "La estructura correcta separa el hecho (reporte tarde) del impacto (pérdida de venta), evitando ataques personales o generalizaciones como 'siempre' o 'nunca'."
    },
    3: {
      question: "Durante tu reunión semanal de 30 minutos, un miembro del equipo plantea un problema técnico complejo que requiere debate profundo. ¿Qué debes hacer según la metodología recomendada?",
      options: ["Extender la reunión lo necesario hasta que el problema quede resuelto por todos.","Pedirle al equipo que se quede más tiempo para encontrar la solución inmediata.","Dejar que hablen de ello durante los 15 minutos de bloqueos sin interrumpir.","Anotar el tema, sacarlo de la agenda actual y programar una sesión breve solo con los involucrados."],
      correct: 3,
      explanation: "La reunión semanal es para alinear y destrabar rápido. Si un tema consume más de 10 minutos, debe tratarse fuera para no perder la eficiencia del resto del equipo."
    },
    4: {
      question: "Estás contratando a tu primer vendedor. ¿Qué estrategia te dará mejores resultados para evaluar su desempeño real antes de ofrecerle el puesto?",
      options: ["Hacerle una entrevista de una hora preguntándole sobre sus metas a largo plazo.","Pedirle que realice un simulacro de llamada de ventas para resolver una objeción difícil.","Revisar únicamente su CV para comprobar que haya trabajado en empresas grandes.","Pedirle referencias de sus antiguos jefes para asegurar que es una persona amable."],
      correct: 1,
      explanation: "En una PyME, una prueba técnica o simulacro revela cómo reacciona el candidato ante la incertidumbre y el trabajo real, superando lo que pueda decir un CV."
    },
    5: {
      question: "Tu empresa pasó de 3 a 10 empleados y sientes que el caos aumenta. ¿Qué medida es la más efectiva para mantener el orden sin microgestionar?",
      options: ["Llamar a cada empleado individualmente cada mañana para verificar sus tareas.","Crear un documento sencillo de 'Cómo trabajamos aquí' que defina expectativas y prioridades.","Elegir un empleado de confianza para que vigile a los demás y te reporte todo.","Aumentar las horas de oficina para que puedas supervisar personalmente a todos durante más tiempo."],
      correct: 1,
      explanation: "Al crecer, el líder debe dejar de controlar personas y empezar a gestionar procesos; documentar la cultura y las expectativas evita que cada quien trabaje a su manera."
    }
  },
  'management-3': {
    1: {
      question: "Tienes un exceso de tareas administrativas que te impiden salir a prospectar clientes. ¿Cuál es el criterio correcto para seleccionar a tu primer empleado?",
      options: ["Contratar a alguien de confianza que sepa hacer un poco de todo para ayudarte en emergencias.","Identificar las tareas operativas que más tiempo te quitan y buscar a alguien con habilidades específicas para liberarte y enfocarte en vender.","Publicar una vacante con muchos requisitos para encontrar a un 'todoterreno' que trabaje tan duro como tú.","Contratar a un conocido con buena actitud aunque no tenga experiencia técnica, para ahorrar en capacitación."],
      correct: 1,
      explanation: "La lección enfatiza que el primer empleado debe liberar tu tiempo estratégico, no ser un clon ni un 'todoterreno' generalista."
    },
    2: {
      question: "Tu equipo creció a 10 personas y sientes que todo se detiene si no estás presente. ¿Cómo debes ajustar tu liderazgo según lo aprendido?",
      options: ["Aumentar la frecuencia de revisión de cada tarea para asegurar que todo salga exactamente como tú quieres.","Delegar tareas y convocar a reuniones semanales enfocadas en desbloquear obstáculos y alinear prioridades, no en reportar micro-avances.","Contratar a un supervisor que informe todo lo que hace cada empleado para mantener el control total.","Hacer reuniones diarias extensas para que todos sepan qué están haciendo los demás en cada momento."],
      correct: 1,
      explanation: "La clave es pasar del micro-management a la alineación estratégica, permitiendo que el equipo tome decisiones con claridad."
    },
    3: {
      question: "Quieres instaurar el valor de 'Innovación'. ¿Qué acción es necesaria para que este valor sea real y no solo una palabra decorativa?",
      options: ["Poner un cartel con la palabra 'Innovación' en la pared de la oficina para que todos lo recuerden siempre.","Premia a un empleado que propuso una mejora que falló, reconociendo su iniciativa en lugar de castigarlo.","Contratar a un consultor experto para que capacite al personal sobre cómo ser más creativos.","Ignorar los errores y enfocarse únicamente en los resultados de ventas para no perder dinero en pruebas."],
      correct: 1,
      explanation: "Los valores se viven cuando tus acciones (como no castigar el error si se busca aprender) respaldan lo que dices."
    },
    4: {
      question: "Decides implementar un nuevo software de gestión que cambiará la forma en que el equipo trabaja. ¿Cuál es la mejor estrategia para minimizar la resistencia al cambio?",
      options: ["Explicar técnicamente cómo funciona el software y las nuevas políticas de uso obligatorio.","Enfatizar los beneficios personales para ellos, como reducir las horas extra o facilitarles su tarea diaria.","Avisarles solo el día del cambio para evitar que se pongan nerviosos por adelantado.","Amenazar con despidos a quien no aprenda a usar la herramienta nueva en menos de una semana."],
      correct: 1,
      explanation: "El cambio se acepta mejor cuando el equipo entiende el beneficio directo que obtendrán personalmente, más allá de la eficiencia de la empresa."
    },
    5: {
      question: "Tu equipo comercial está vendiendo mucho, pero el operativo está colapsado por la mala calidad de los clientes. ¿Cómo alineas los incentivos?",
      options: ["Aumentar las comisiones del equipo comercial para que vendan aún más volumen y compensen los problemas.","Crear un bono trimestral basado en la utilidad neta de la empresa para que ambos equipos busquen clientes rentables.","Pedir al equipo operativo que trabaje el doble sin recompensas para alcanzar el ritmo de ventas.","Eliminar los bonos para evitar que los empleados se enfoquen solo en el dinero y no en el trabajo bien hecho."],
      correct: 1,
      explanation: "La alineación se logra con incentivos compartidos, evitando que un área gane a costa del mal funcionamiento de la otra."
    }
  },
  'marketing-2': {
    1: {
      question: "Tienes un presupuesto publicitario limitado y notas que mucha gente hace clic en tus anuncios, pero nadie compra. Según lo aprendido sobre el embudo, ¿qué deberías priorizar?",
      options: ["Aumentar el presupuesto en publicidad para captar más tráfico","Revisar el camino que sigue el cliente desde el clic hasta la venta para detectar fugas","Cambiar el logo de la empresa para que se vea más profesional","Hacer anuncios más largos para explicar mejor todo el catálogo de productos"],
      correct: 1,
      explanation: "El embudo trata sobre el proceso de conversión. Si el tráfico ya llega pero no compra, el problema no es el alcance, sino las fallas en el proceso de conversión (fugas)."
    },
    2: {
      question: "Estás escribiendo un anuncio para tu servicio de consultoría contable usando el modelo AIDA. ¿Cuál de estas opciones aplica correctamente la etapa de 'Atención'?",
      options: ["'Nuestra firma tiene 15 años de trayectoria y expertos certificados.'","'¿Sientes que el pago de impuestos cada mes está asfixiando el flujo de caja de tu negocio?'","'Te ofrecemos una auditoría completa por un precio muy competitivo.'","'Somos los mejores contadores de la ciudad, contáctanos hoy.'"],
      correct: 1,
      explanation: "La etapa de Atención requiere tocar un punto de dolor o problema inmediato del cliente, en lugar de hablar de las características o antigüedad de la empresa."
    },
    3: {
      question: "Cuál de los siguientes Lead Magnets es más efectivo para una PyME de servicios de mantenimiento de aires acondicionados?",
      options: ["Una 'Guía general sobre la historia y evolución de la refrigeración'.","Un 'Checklist de 5 minutos para detectar por qué tu aire acondicionado está fallando'.","Un 'Ebook de 50 páginas sobre cómo instalar sistemas de climatización'.","Un boletín mensual con noticias generales sobre el clima en la región."],
      correct: 1,
      explanation: "Un buen lead magnet debe ser específico, rápido de consumir y resolver un problema inmediato, como lo hace un checklist de diagnóstico rápido."
    },
    4: {
      question: "Un cliente potencial acaba de descargar tu Lead Magnet. ¿Cuál es la estrategia de seguimiento más efectiva para convertirlo en cliente?",
      options: ["Esperar una semana y enviarle un catálogo completo de todos tus servicios.","Enviar un correo inmediato con el recurso, seguido de un consejo de valor al día siguiente y una oferta directa al segundo día.","Llamarlo por teléfono inmediatamente para intentar venderle sin haberle enviado el material.","No enviarle nada más para evitar que se moleste con correos no deseados."],
      correct: 1,
      explanation: "La secuencia de bienvenida automatizada permite entregar valor y generar confianza antes de realizar la oferta comercial directa, maximizando la conversión."
    },
    5: {
      question: "Quieres mejorar la tasa de apertura de tus correos electrónicos. ¿Cómo aplicarías correctamente un test A/B?",
      options: ["Cambiar completamente el asunto, el cuerpo del correo y la imagen al mismo tiempo.","Probar un asunto enfocado en el miedo a perder algo frente a un asunto enfocado en un beneficio exclusivo, manteniendo todo lo demás igual.","Preguntar a tus empleados qué título les gusta más y elegir el favorito.","Cambiar el color del botón de llamada a la acción esperando que esto aumente la apertura."],
      correct: 1,
      explanation: "La regla de oro del test A/B es cambiar solo una variable a la vez. Al comparar dos asuntos manteniendo el resto del correo igual, identificas qué enfoque motiva la apertura."
    }
  },
  'marketing-3': {
    1: {
      question: "Tienes una lista de clientes y quieres mejorar la efectividad de tus correos. ¿Qué estrategia refleja mejor un uso profesional del email marketing?",
      options: ["Enviar promociones diarias a toda la lista para asegurar ventas constantes.","Segmentar a los clientes según sus intereses para enviar contenido útil que genere clics.","Comprar una base de datos externa para aumentar el alcance rápidamente.","Centrarse únicamente en el asunto del correo para asegurar una tasa de apertura del 100%."],
      correct: 1,
      explanation: "El email marketing efectivo se basa en la relevancia y la relación, no en el volumen. Segmentar permite enviar contenido que realmente interese al lector, mejorando el CTR."
    },
    2: {
      question: "Quieres saber por qué tus anuncios de Instagram están funcionando mejor últimamente. ¿Qué configuración de prueba A/B es la correcta?",
      options: ["Cambiar la imagen, el color del botón y el texto del anuncio simultáneamente.","Probar primero con un diseño minimalista y luego con uno cargado de información.","Mantener el mismo texto y diseño, pero cambiar solo la imagen en dos anuncios distintos.","Comparar un anuncio de video contra un anuncio de texto enviado a audiencias totalmente diferentes."],
      correct: 2,
      explanation: "Para aislar qué funciona, solo debes variar un elemento a la vez. Cambiar solo la imagen permite atribuir cualquier diferencia en los resultados a ese cambio específico."
    },
    3: {
      question: "Tu campaña actual tiene un CAC de 40 USD. ¿Qué situación indica que tu modelo de negocio es saludable según la relación CAC-LTV?",
      options: ["El cliente te hace una compra única por valor de 50 USD y no regresa.","El cliente te compra 20 USD mensuales durante 6 meses.","El cliente te compra 30 USD una sola vez y lo refieres a otra tienda.","El cliente te compra 40 USD una sola vez y recomienda tu negocio a un amigo."],
      correct: 1,
      explanation: "El LTV debe superar significativamente al CAC. Si el cliente compra 20 USD durante 6 meses, su LTV es 120 USD, lo cual cubre ampliamente el CAC de 40 USD."
    },
    4: {
      question: "Tu campaña de anuncios reporta un ROAS de 3. ¿Por qué deberías ser cauteloso antes de decir que es un éxito rotundo?",
      options: ["Porque el ROAS solo mide clics y no ventas reales.","Porque un ROAS de 3 siempre indica que estás operando con pérdidas.","Porque el ROAS no descuenta el costo de tu producto ni los gastos operativos.","Porque el ROAS es una métrica que solo sirve para empresas de servicios, no para productos."],
      correct: 2,
      explanation: "El ROAS ignora márgenes y costos operativos. Un retorno de 3 puede ser insuficiente si el margen de beneficio de tu producto es menor a 33%."
    },
    5: {
      question: "Una de tus campañas está teniendo excelentes resultados y quieres aumentar su presupuesto. ¿Cuál es la forma técnica más segura de hacerlo?",
      options: ["Duplicar el presupuesto de inmediato para captar más ventas rápido.","Aumentar un 20% el presupuesto cada 3 o 4 días para no romper la estabilidad.","Cambiar el público objetivo cada 24 horas para maximizar el alcance.","Invertir todo el presupuesto del mes en esa única campaña en un solo día."],
      correct: 1,
      explanation: "Los algoritmos necesitan estabilidad. Aumentar el presupuesto de forma gradual permite que el sistema se ajuste sin reiniciar su fase de aprendizaje."
    }
  },
  'operations-2': {
    1: {
      question: "Carlos tiene una imprenta y redactó un manual de 15 páginas para el área de pre-prensa, pero su equipo nunca lo consulta y le siguen haciendo las mismas preguntas. Según la metodología SOP, ¿cuál es el ajuste clave que debe realizar?",
      options: ["Sintetizar el proceso en un documento de máximo 1 página enfocado en la tarea repetitiva principal y bajo el formato 5W.","Obligar al equipo a memorizar el manual completo evaluándolos semanalmente con exámenes teóricos.","Contratar a un consultor corporativo para expandir el manual a 30 páginas con mayor detalle técnico.","Eliminar la documentación por completo, ya que los procesos en empresas pequeñas deben ser improvisados."],
      correct: 0,
      explanation: "Un SOP efectivo para una PyME debe ser conciso (máximo 1 página) y práctico; si supera esa longitud, se vuelve inoperante para el equipo de trabajo."
    },
    2: {
      question: "En una fábrica de calzado, la producción avanza rápido pero el despacho de pedidos tarda 3 días porque todas las guías de envío requieren la firma manual del dueño. ¿Cómo debe resolverse este cuello de botella?",
      options: ["Contratar más choferes de reparto para compensar la demora en el despacho de los paquetes.","Aumentar el gasto en publicidad para captar clientes que no tengan prisa con sus entregas.","Aplicar el filtro de 3 preguntas a la aprobación de guías para eliminar, automatizar o delegar ese paso.","Exigir al personal de empaque que trabaje horas extra para agilizar el etiquetado manual."],
      correct: 2,
      explanation: "Los cuellos de botella suelen generarse por tareas estancadas en el escritorio del líder; la solución es pasar el punto crítico por el filtro de eliminar, automatizar o delegar."
    },
    3: {
      question: "Una empresa de limpieza de oficinas sufre reclamos constantes porque el personal olvida reponer el jabón o apagar las luces al terminar. ¿Cómo debe diseñarse una checklist para erradicar estos errores?",
      options: ["Crear un listado de más de 40 puntos detallados para asegurar que no se pase por alto ningún rincón.","Limitar la lista a menos de 10 puntos clave divididos en bloques lógicos como 'Preparación', 'Ejecución' y 'Cierre'.","Confiar en el criterio y la memoria de los empleados con más experiencia sin utilizar soporte escrito.","Establecer penalizaciones económicas inmediatas a los trabajadores por cada olvido registrado."],
      correct: 1,
      explanation: "Una checklist efectiva previene descuidos si es breve (menos de 10 ítems) y estructurada en etapas claras para que el personal realmente la revise."
    },
    4: {
      question: "Un taller de reparación de laptops sabe que arreglar un equipo toma 3 horas reales. Si tienen 2 técnicos trabajando 30 horas a la semana pero aceptan 30 laptops semanales para reparar, ¿qué consecuencia operativa enfrentarán?",
      options: ["La productividad de los técnicos aumentará automáticamente para absorber la demanda extra.","Los costos operativos bajarán debido a la economía de escala en los repuestos.","Se reducirá el tiempo de reparación a la mitad sin afectar la calidad del diagnóstico.","Superarán la capacidad máxima de su negocio, provocando retrasos en las entregas y pérdida de clientes."],
      correct: 3,
      explanation: "La capacidad instalada determina el límite de trabajo realizable en tiempo real (60 horas disponibles = máximo 20 laptops). Aceptar más allá del techo genera mal servicio y clientes descontentos."
    },
    5: {
      question: "En un equipo de atención al cliente, el dueño pasa horas resolviendo las mismas dudas complejas porque 'nadie tiene tiempo para documentar'. ¿Cuál es la mejor estrategia para documentar sin frenar la operación?",
      options: ["Cerrar la empresa un día al mes para redactar la totalidad de las guías operativas.","Adoptar una plantilla simple (Problema, Solución, Pasos) que se llene al instante cuando surja y se resuelva un caso nuevo.","Prohibir al equipo hacer preguntas para forzarlos a buscar sus propias soluciones sin registrar nada.","Contratar a un redactor externo que observe y documente en secreto las tareas del equipo."],
      correct: 1,
      explanation: "Para evitar la excusa del tiempo, la documentación debe integrarse a la rutina diaria usando plantillas mínimas que registren la solución a un problema en el momento en que ocurre."
    }
  },
  'operations-3': {
    1: {
      question: "En un taller textil, el equipo trabaja 12 horas diarias pero produce exactamente la misma cantidad de prendas que cuando trabajaba 8 horas, y los entregables sufren retrasos. ¿Qué diagnóstico operativo describe mejor esta situación?",
      options: ["Falta de motivación del personal al empaquetar las prendas.","La empresa alcanzó el techo de su capacidad instalada y la operación colapsó.","Un problema de estrategia comercial enfocado en precios bajos.","Necesidad inmediata de duplicar la nómina sin revisar los procesos."],
      correct: 1,
      explanation: "Trabajar más horas para obtener el mismo resultado indica que la capacidad instalada llegó a su límite; extender la jornada solo genera cansancio y cuellos de botella sin agregar valor."
    },
    2: {
      question: "Un restaurante quiere estandarizar la preparación de sus platillos estrella para que cualquier cocinero los elabore igual, pero nadie lee el manual de 30 páginas. ¿Cómo debería documentar este proceso según la lección?",
      options: ["Crear una plantilla visual breve con pasos clave, herramientas, resultado esperado y qué hacer ante fallas, apoyada en videos cortos.","Obligar al personal a memorizar el manual largo mediante evaluaciones semanales con nota mínima.","Contratar a una firma consultora para redactar un manual aún más detallado de 100 páginas.","Eliminar todo registro escrito y dejar que cada cocinero aplique su propio criterio."],
      correct: 0,
      explanation: "La documentación en una PyME debe ser viva y rápida de consultar (menos de 5 minutos), enfocada en resultados, pasos esenciales, herramientas y contingencias."
    },
    3: {
      question: "En una empresa de repuestos, los despachadores deben esperar 2 horas diarias a que el dueño firme físicamente las órdenes de salida antes de empaquetar. ¿Qué tipo de desperdicio operativo se evidencia?",
      options: ["Exceso de inventario sin rotación en las estanterías.","Sobreprocesamiento por el uso de empaques de alta calidad.","Tiempo de espera por centralización de decisiones que no aporta valor al cliente.","Defectos directos en la calidad del repuesto vendido."],
      correct: 2,
      explanation: "El tiempo que los empleados o materiales pasan detenidos esperando autorizaciones es un desperdicio de espera, ya que el cliente no paga por ese retraso."
    },
    4: {
      question: "Para reducir los errores en el envío de paquetes, el dueño de una tienda en línea decide cambiar al mismo tiempo el proveedor de empaques, el sistema de inventario y la empresa de transporte. ¿Por qué este enfoque contradice el principio del ciclo PDCA?",
      options: ["Porque el ciclo PDCA exige renovar toda la operación de golpe para ver resultados drásticos.","Porque la metodología requiere realizar experimentos pequeños y controlados para medir el impacto real de cada cambio.","Porque el ciclo PDCA solo es aplicable a plantas industriales de gran tamaño.","Porque primero se debe sancionar al responsable del área antes de planificar un cambio."],
      correct: 1,
      explanation: "El ciclo PDCA promueve la mejora incremental mediante cambios pequeños. Al modificar múltiples variables a la vez, resulta imposible saber qué ajuste resolvió o empeoró el problema."
    },
    5: {
      question: "Una empresa de servicios recibe quejas constantes por facturas mal emitidas, pero el dueño no sabe cuántos errores ocurren al mes ni en qué área se originan. ¿Cuál es la primera acción operativa recomendada?",
      options: ["Definir e implementar un indicador simple como la tasa de errores en facturación y compartirlo con el equipo.","Instalar un software corporativo costoso con decenas de métricas avanzadas que abarquen toda la empresa.","Reducir el sueldo del departamento de contabilidad hasta que bajen los reclamos.","Ignorar las quejas menores y concentrar la medición únicamente en las ventas totales."],
      correct: 0,
      explanation: "Para gestionar y mejorar un proceso se debe medir su desempeño mediante indicadores simples y visibles, permitiendo tomar decisiones basadas en datos reales y no en suposiciones."
    }
  },
  'sales-2': {
    1: {
      question: "Un cliente potencial te dice: 'Necesito una solución de software porque mi equipo pierde mucho tiempo'. ¿Cuál es la mejor respuesta para aplicar la negociación consultiva?",
      options: ["Explicar en detalle cómo tu software reduce el tiempo operativo en un 30%.","¿Qué tareas específicas están ocupando más tiempo de tu equipo actualmente?","Ese es un problema común; mi solución es la mejor del mercado para eso.","Dime tu presupuesto y te digo qué plan se ajusta a lo que necesitas."],
      correct: 1,
      explanation: "La negociación consultiva requiere indagar profundamente sobre el dolor del cliente antes de ofrecer tu solución, permitiendo que él mismo reconozca la necesidad."
    },
    2: {
      question: "Un cliente te dice: 'Tu servicio es muy caro en comparación con lo que me cobran ahora'. Usando la técnica 'sentir-sentido-encontrado', ¿cuál es tu respuesta ideal?",
      options: ["Es caro porque ofrecemos calidad premium que otros no tienen.","Comprendo que te preocupe el costo; entiendo cómo te sientes. Otros clientes sintieron lo mismo, pero encontraron que al evitar errores legales, nuestra inversión se pagaba sola.","Entiendo, pero la calidad tiene un precio y no podemos bajar nuestras tarifas actuales.","Olvídate del precio, miremos todo el valor agregado que incluye nuestro paquete."],
      correct: 1,
      explanation: "Esta técnica valida la emoción, normaliza la duda y dirige la conversación hacia el valor tangible, que es la forma correcta de rebatir una objeción de precio."
    },
    3: {
      question: "Estás terminando la reunión de ventas y quieres cerrar. ¿Cuál de estas opciones aplica correctamente la técnica de 'cierre con opciones'?",
      options: ["¿Entonces, le gustaría que le enviemos la propuesta hoy mismo?","¿Qué le parece si comenzamos con el paquete básico este mes o prefiere el plan integral desde el próximo trimestre?","Si no tiene más dudas, ¿podemos proceder con la contratación ahora?","¿Considera que nuestro servicio le servirá para mejorar sus ventas?"],
      correct: 1,
      explanation: "El cierre con opciones asume la compra y centra la atención del cliente en el cómo empezar, eliminando la opción de decir 'no' de forma directa."
    },
    4: {
      question: "Ha pasado una semana desde que enviaste una propuesta y no tienes noticias. ¿Cuál es la mejor estrategia para hacer un seguimiento efectivo?",
      options: ["Enviar un correo preguntando si ya lo pensó y si tiene alguna duda pendiente.","Llamar por teléfono diariamente para mostrar interés constante en cerrar el trato.","Enviar un artículo breve sobre cómo empresas de su sector resolvieron un problema similar al suyo.","Esperar a que el cliente te contacte para no parecer desesperado por la venta."],
      correct: 2,
      explanation: "El seguimiento efectivo no debe centrarse en pedir una respuesta, sino en aportar valor para mantenerte presente como un asesor útil."
    },
    5: {
      question: "Revisas tu pipeline el viernes y notas que un cliente lleva 35 días en la etapa de 'Propuesta enviada'. Según la metodología propuesta, ¿qué debes hacer?",
      options: ["Moverlo a la etapa de 'Cerrado/Ganado' para mantener el pipeline limpio.","Ignorarlo y enfocarte solo en los clientes nuevos que entran esta semana.","Contactar al cliente para reactivarlo o sacarlo del pipeline si no hay interés real.","Mantenerlo ahí hasta que el cliente decida llamarte para no presionarlo."],
      correct: 2,
      explanation: "El pipeline sirve para enfocar esfuerzos. Si un cliente está estancado, debe ser calificado nuevamente o descartado para evitar que sea una distracción."
    }
  },
  'sales-3': {
    1: {
      question: "Un cliente potencial no te ha respondido tras tu primera oferta. ¿Cuál de estas estrategias de seguimiento refleja mejor tu rol de asesor y no de vendedor insistente?",
      options: ["Esperar dos semanas y enviar un mensaje preguntando si ya tomó una decisión de compra.","Compartirle un consejo o recurso útil relacionado con un problema que su empresa está enfrentando actualmente.","Llamarlo diariamente para mostrarle que tienes interés genuino en cerrar el trato.","Enviar un correo con una promoción agresiva de descuento para intentar cerrar la venta rápido."],
      correct: 1,
      explanation: "El seguimiento como asesor se centra en aportar valor y mantenerse presente mediante la ayuda, no mediante la presión de compra."
    },
    2: {
      question: "Tienes a un cliente en etapa de 'Negociación' porque le parece caro tu servicio. ¿Qué acción define mejor la gestión efectiva de tu pipeline en esta etapa?",
      options: ["Moverlo inmediatamente a 'Ganado' si promete comprar pronto para que no se vea mal el reporte.","Omitir el registro de las dudas del cliente para no complicar el sistema de ventas.","Registrar específicamente las objeciones y condiciones que le impiden avanzar para ajustar tu oferta o respuesta.","Eliminar al cliente del pipeline porque si está dudando, es una pérdida de tiempo."],
      correct: 2,
      explanation: "La etapa de negociación requiere identificar y registrar las barreras específicas para poder destrabar la venta de forma estratégica."
    },
    3: {
      question: "Has cerrado una venta exitosa de consultoría técnica. ¿Cuál es el momento y la estrategia ideal para aplicar un cross-sell?",
      options: ["Ofrecerle un servicio de soporte técnico adicional justo al recibir el primer pago, para aprovechar que está en modo gasto.","Esperar a que el cliente implemente y valide los resultados de tu consultoría para luego sugerir herramientas complementarias que potencien su éxito.","No ofrecer nunca nada más, para evitar que el cliente se sienta presionado y se vaya con la competencia.","Intentar venderle un curso de capacitación el mismo día que firmó el contrato principal."],
      correct: 1,
      explanation: "El cross-sell debe basarse en la confianza y el valor percibido, lo cual ocurre después de que el cliente ha experimentado resultados positivos, no durante el cierre inicial."
    },
    4: {
      question: "Un cliente acaba de enviarte un mensaje agradeciendo por un proyecto entregado con éxito. ¿Cómo aplicas la técnica de referidos de manera proactiva y específica?",
      options: ["Agradecerle el mensaje y pedirle que publique una reseña en Google Maps cuando tenga tiempo.","Decirle que es muy amable y preguntarle si conoce a algún colega en su mismo rubro que esté buscando resultados similares.","No pedir nada para no arruinar la relación profesional ni parecer necesitado de clientes nuevos.","Preguntarle si conoce a alguien en cualquier sector que quiera comprar lo que sea que vendes."],
      correct: 1,
      explanation: "La solicitud de referidos debe ser específica (misma industria, mismo problema) para facilitar que el cliente pueda identificar candidatos adecuados en su red."
    },
    5: {
      question: "Identificaste que el 20% de tus clientes te da el 80% de tus ingresos. ¿Qué acción demuestra un plan de lealtad orientado a este grupo de alto valor?",
      options: ["Enviarle un cupón de descuento genérico del 5% que también reciban los clientes nuevos de una sola vez.","Crear una dinámica de comunicación directa, como una llamada semestral exclusiva para conocer sus sugerencias de mejora.","Ignorarlos ya que, como son clientes fieles, no necesitan incentivos ni atención extra para quedarse.","Aumentarles los precios automáticamente para maximizar la ganancia de ese 80% sin darles nada a cambio."],
      correct: 1,
      explanation: "El trato diferenciado para clientes de alto valor busca fortalecer la relación humana y el sentido de pertenencia, no ofrecer descuentos masivos o genéricos."
    }
  },
  'talent-2': {
    1: {
      question: "Estás buscando un asistente administrativo. ¿Cuál de estas opciones en tu perfil de cargo atraerá a alguien enfocado en generar valor para tu PyME?",
      options: ["Responsable de organizar archivos, contestar el teléfono y enviar correos diariamente.","Gestionar la agenda para reducir en un 20% el tiempo de respuesta a proveedores en los primeros 90 días.","Persona proactiva con ganas de aprender y disponibilidad para trabajar en horario completo.","Encargado de tareas administrativas generales para apoyar al equipo y mantener el orden de la oficina."],
      correct: 1,
      explanation: "El perfil efectivo define un resultado medible (reducir el tiempo de respuesta) en un plazo determinado, en lugar de listar tareas operativas rutinarias."
    },
    2: {
      question: "Durante la entrevista, un candidato dice: 'Normalmente trato de ser empático con los clientes difíciles'. ¿Qué deberías hacer para aplicar la entrevista por competencias?",
      options: ["Asumir que es empático y anotar que tiene buen servicio al cliente.","Preguntar: '¿Cómo reaccionarías si un cliente te insulta en plena oficina mañana?'.","Pedir un ejemplo concreto: 'Háblame de una situación específica donde un cliente estuvo molesto, ¿cómo actuaste y cuál fue el resultado?'.","Pedirle que redacte un correo tipo para calmar a un cliente enojado."],
      correct: 2,
      explanation: "La entrevista por competencias busca evidencia de comportamientos pasados, no opiniones o situaciones hipotéticas, para predecir el desempeño futuro."
    },
    3: {
      question: "Has contratado a un nuevo vendedor. ¿Qué acción asegura mejor su retención y productividad en sus primeros 90 días?",
      options: ["Dejar que observe al resto del equipo por dos semanas para que entienda cómo funciona todo.","Asignarle un mentor para resolver dudas operativas y definirle una 'victoria temprana' para su segunda semana.","Entregarle el manual de la empresa y una lista de contactos para que empiece a llamar desde el primer día.","Tener reuniones diarias de seguimiento conmigo para controlar cada paso que da en su trabajo."],
      correct: 1,
      explanation: "El onboarding efectivo busca la autonomía a través de un mentor que resuelva dudas prácticas y metas pequeñas que generan confianza inmediata."
    },
    4: {
      question: "Uno de tus mejores empleados, que siempre proponía mejoras, lleva dos semanas en silencio, llegando justo a la hora y yéndose a tiempo sin interactuar. ¿Qué indica esto según la lección?",
      options: ["Que está en una etapa de mayor madurez y enfoque, por lo que es más productivo.","Que el empleado está atravesando una crisis personal temporal y debemos darle más días libres.","Que ha comenzado un proceso silencioso de desvinculación y es momento de tener una conversación honesta sobre sus expectativas.","Que necesita un aumento de sueldo inmediato para recuperar la motivación que tenía antes."],
      correct: 2,
      explanation: "El cambio en el comportamiento (silencio y cumplimiento estricto del horario) es una señal de desconexión emocional que requiere una conversación directa."
    },
    5: {
      question: "Para evitar que los costos salariales asfixien a tu PyME, ¿cuál es la mejor estrategia al contratar a alguien nuevo?",
      options: ["Ofrecer un salario base alto para asegurar que el candidato no se vaya con la competencia.","Pagar el salario promedio del mercado para evitar riesgos legales.","Implementar un sueldo base competitivo y vincular un porcentaje significativo a metas medibles de resultados.","Ofrecer beneficios no monetarios, como fruta en la oficina o viernes cortos, en lugar de un salario base digno."],
      correct: 2,
      explanation: "La estructura variable alinea el crecimiento de tu empresa con el ingreso del empleado, permitiendo atraer talento sin comprometer tu flujo de caja."
    }
  },
  'talent-3': {
    1: {
      question: "Uno de tus colaboradores más activos ha dejado de aportar ideas en las reuniones y ahora cumple con su horario de forma rígida, sin ninguna interacción social extra. Según lo visto, ¿cuál es la mejor interpretación de este cambio?",
      options: ["Está pasando por una crisis personal temporal y debemos ignorarlo para que no se sienta presionado.","Es una señal clara de desapego emocional y es probable que esté buscando una salida laboral.","Su productividad está mejorando porque ahora se enfoca solo en sus tareas, eliminando distracciones.","Está tratando de ahorrar energía para un proyecto nuevo que quiere proponerte pronto."],
      correct: 1,
      explanation: "El cambio en los patrones de comportamiento (silencio, falta de interacción) es una bandera roja de desapego que precede a la renuncia."
    },
    2: {
      question: "Tienes un presupuesto limitado y no puedes igualar los salarios de las grandes empresas. ¿Qué estrategia de compensación es más sostenible para tu PyME?",
      options: ["Aumentar el sueldo fijo un 20% para asegurar que nadie se vaya, aunque eso reduzca tu capital de maniobra.","Ofrecer flexibilidad y bonos trimestrales basados únicamente en métricas de cumplimiento de horario.","Mantener el sueldo promedio del mercado y complementar con bonos variables vinculados a la rentabilidad del negocio.","Ofrecer solo beneficios no monetarios, ya que el sueldo base es irrelevante para los empleados actuales."],
      correct: 2,
      explanation: "El sueldo promedio + bonos variables permite alinear los intereses del empleado con el éxito financiero sin comprometer el flujo de caja con cargas fijas."
    },
    3: {
      question: "Un empleado clave comete un error en un pedido importante para un cliente. ¿Qué enfoque ayuda a construir una mejor cultura y retener talento?",
      options: ["Analizar el proceso con él para identificar la falla y evitar que se repita, sin buscar culpables.","Reprenderlo frente al equipo para asegurar que el resto entienda la gravedad de la falta.","Asumir tú mismo todas las tareas futuras para garantizar que no vuelva a ocurrir, aunque te satures.","Despedirlo inmediatamente para mantener la reputación de la empresa ante el cliente."],
      correct: 0,
      explanation: "La cultura se fortalece cuando se analizan errores sin miedo, fomentando el aprendizaje en lugar del castigo."
    },
    4: {
      question: "Para evitar que el personal sienta que su trabajo no tiene impacto, ¿cuál es la práctica de comunicación interna más efectiva?",
      options: ["Enviar un correo masivo detallando todos los problemas financieros de la empresa cada lunes.","Mantener rituales breves de alineación para conectar las tareas diarias con el éxito general del negocio.","Evitar hablar de los desafíos del mes para no preocupar a los empleados y que se sientan motivados.","Esperar a la reunión anual para informarles sobre sus objetivos y cómo han contribuido."],
      correct: 1,
      explanation: "La comunicación constante permite que el empleado comprenda su valor real en el negocio, lo cual es un factor clave de retención."
    },
    5: {
      question: "Tu mejor empleado siente que no tiene futuro en tu PyME. Para evitar su salida, ¿qué acción concreta deberías implementar?",
      options: ["Prometerle un aumento de sueldo futuro, aunque no tengas clara la ruta de crecimiento en la empresa.","Asignarle un proyecto desafiante o patrocinar una formación que desarrolle una nueva habilidad valiosa.","Darle el título de 'Gerente' sin cambiar sus responsabilidades para que se sienta más importante.","Ignorar el tema y esperar a que el empleado mismo proponga cómo quiere crecer."],
      correct: 1,
      explanation: "La retención a largo plazo requiere ofrecer horizontes de crecimiento real, ya sea a través de nuevos retos o capacitación continua."
    }
  },
  'technology-2': {
    1: {
      question: "Un dueño de negocio dedica 2 horas todas las noches a revisar los pagos recibidos en el banco y emitir manualmente cada factura. Siguiendo el criterio de 'bajo esfuerzo y alto impacto', ¿cuál es la mejor decisión para este proceso?",
      options: ["Contratar un desarrollador para crear un sistema contable a medida desde cero.","Configurar una automatización que detecte la confirmación del pago y emita la factura sin intervención manual.","Contratar a un asistente de tiempo completo dedicado a la facturación nocturna.","Enviar un mensaje manual por WhatsApp solicitando los datos fiscales al final de la semana."],
      correct: 1,
      explanation: "Automatizar la emisión de facturas al detectar el pago es una de las 5 automatizaciones prioritarias de alto impacto y bajo esfuerzo, eliminando tareas repetitivas y liberando tiempo estratégico."
    },
    2: {
      question: "Tu equipo de ventas pierde clientes porque tardan hasta 3 días en responder los comentarios de Instagram. Quieres guardar automáticamente los datos de los interesados en un tablero de control sin contratar un programador. ¿Cómo resolverías esto con tecnología no-code?",
      options: ["Exportar el historial de chats de Instagram manualmente a un PDF una vez a la semana.","Exigir al equipo de ventas que revise las notificaciones de Instagram en su celular personal las 24 horas.","Conectar Instagram con una herramienta como Airtable usando Zapier o Make para guardar cada contacto al comentar.","Reemplazar las redes sociales por un formulario web avanzado programado en código nativo."],
      correct: 2,
      explanation: "Zapier y Make actúan como integradores no-code que conectan aplicaciones (como Instagram y Airtable), permitiendo transferir datos automáticamente en tiempo real sin escribir código."
    },
    3: {
      question: "Un comerciante crea un tablero con 28 gráficos detallados sobre el clima diario, el uso de insumos de limpieza y el tráfico vehicular frente al local. Al revisarlo, le toma más de 10 minutos saber si el negocio dio ganancia hoy. ¿Qué error fundamental de diseño está cometiendo?",
      options: ["Saturar el tablero midiendo métricas irrelevantes en lugar de enfocarlo en 3 preguntas clave visibles en 5 segundos.","Usar Google Looker Studio en vez de adquirir un software corporativo de inteligencia de negocios.","Incluir gráficos de líneas en lugar de presentar toda la información en tablas numéricas extensas.","No haber integrado inteligencia artificial predicitiva para analizar el tráfico vehicular."],
      correct: 0,
      explanation: "Un dashboard efectivo debe evitar la 'parálisis por análisis' y permitir al dueño responder en 5 segundos si se vendió bien, cuánto dinero hay en caja y qué priorizar hoy."
    },
    4: {
      question: "Una agencia guarda toda la información de sus clientes e historial de contratos únicamente en la cuenta personal de Google Drive del fundador. ¿Por qué esta estructura contraviene la regla 3-2-1 y expone al negocio a un riesgo grave?",
      options: ["Porque las plataformas en la nube no permiten restaurar archivos eliminados accidentalmente.","Porque obliga a la empresa a pagar licencias físicas de software contable.","Porque es obligatorio almacenar todos los documentos en papel dentro de la oficina.","Porque no existen 3 copias en 2 medios distintos (offline/local) y depende de un único punto de acceso personal."],
      correct: 3,
      explanation: "La regla 3-2-1 exige 3 copias en 2 medios diferentes (incluyendo respaldo offline/disco externo) y evitar que una sola persona controle en exclusiva la única llave de acceso a la información."
    },
    5: {
      question: "Para atender las consultas de los clientes, los 3 empleados del área comercial ingresan diariamente usando la contraseña de administrador principal del correo del dueño. ¿Cuál es la forma correcta y segura de gestionar este acceso según la lección?",
      options: ["Compartir la clave máster en una nota guardada dentro de un gestor de contraseñas público.","Crear accesos individuales para cada empleado con permisos de equipo y activar la autenticación de dos pasos (2FA).","Desactivar la autenticación de dos pasos (2FA) para que los empleados no pierdan tiempo al ingresar.","Cambiar la contraseña única del administrador todos los días y enviársela por chat grupal."],
      correct: 1,
      explanation: "La gestión segura de accesos exige no compartir la clave principal del administrador, sino invitar al personal mediante cuentas/permisos individuales de equipo y proteger todas las cuentas con 2FA."
    }
  },
  'technology-3': {
    1: {
      question: "Tu empresa utiliza Google Drive para guardar documentos y, tras un error humano, un colaborador borra accidentalmente la base de datos de clientes. ¿Por qué esto confirma que tu estrategia de respaldo no es suficiente?",
      options: ["Porque el espacio de almacenamiento gratuito se llena rápido","Porque la sincronización en la nube refleja el borrado al instante, sin actuar como un respaldo real","Porque Google Drive no permite compartir archivos con varios usuarios simultáneamente","Porque deberías haber usado un servidor físico dentro de la oficina en lugar de la nube"],
      correct: 1,
      explanation: "La sincronización no es respaldo; si borras un archivo, la nube lo borra en todos los dispositivos vinculados. Necesitas una copia externa independiente bajo la regla 3-2-1."
    },
    2: {
      question: "Un empleado te comenta que le resulta difícil recordar tantas contraseñas y decide anotar todas en un post-it pegado a su monitor. ¿Cuál es la mejor solución técnica para mejorar la seguridad sin sacrificar la operatividad?",
      options: ["Usar un gestor de contraseñas y activar el 2FA en las cuentas críticas","Solicitarle que utilice la fecha de nacimiento de su mascota en todas las cuentas","Cambiar la contraseña cada semana para evitar que sea adivinada","Instalar un software que bloquee el teclado si no se usa cada 5 minutos"],
      correct: 0,
      explanation: "Un gestor de contraseñas permite gestionar claves robustas y únicas, mientras que el 2FA añade una capa de seguridad física indispensable si la contraseña es vulnerada."
    },
    3: {
      question: "Has notado que tu sistema operativo solicita actualizaciones de seguridad con frecuencia, pero prefieres posponerlas para no interrumpir el trabajo diario. ¿Qué riesgo real estás asumiendo?",
      options: ["Que tu equipo se vuelva más lento al procesar los archivos de la empresa","Que la suscripción a tu correo electrónico caduque por falta de uso","Que los atacantes exploten vulnerabilidades de seguridad conocidas que ya han sido corregidas en la versión nueva","Que tu proveedor de internet bloquee tu conexión por falta de mantenimiento"],
      correct: 2,
      explanation: "Las actualizaciones incluyen parches para fallas de seguridad que los hackers ya conocen; ignorarlas es dejar la puerta abierta a ataques conocidos."
    },
    4: {
      question: "Tu computadora comienza a enviar correos extraños a tus contactos sin que tú los hayas redactado. ¿Cuál es el paso correcto a seguir según las mejores prácticas?",
      options: ["Reinstalar el sistema operativo tú mismo siguiendo un tutorial de YouTube","Contactar a un profesional de TI con experiencia en PyMEs para contener el incidente de inmediato","Cambiar el fondo de pantalla para ver si el error desaparece","Esperar un par de días para ver si el problema se soluciona solo al reiniciar"],
      correct: 1,
      explanation: "Comportamientos inusuales sugieren una brecha de seguridad; intentar resolverlo sin conocimientos técnicos especializados suele agravar el daño o borrar evidencia crucial."
    },
    5: {
      question: "Si tu oficina se queda sin internet o energía eléctrica mañana, ¿qué elemento es fundamental para demostrar que tienes un plan de continuidad operativa?",
      options: ["Tener un presupuesto mensual asignado para comprar computadoras nuevas","Contar con un listado impreso de contactos clave y procesos manuales para seguir operando","Tener contratados dos proveedores de internet diferentes en la misma oficina","Haber capacitado a todo el personal en programación básica de sistemas"],
      correct: 1,
      explanation: "Un plan de continuidad se basa en la resiliencia: tener información crítica accesible offline permite que el negocio no se detenga totalmente mientras se resuelve la falla técnica."
    }
  }
};

export const AREA_CHECKPOINTS: Record<string, Record<number, { question: string; options: string[]; correct: number; explanation: string }>> = {
  finance: {
    1: {
      question: 'Si un cliente te compra un proyecto de $10,000 USD pero te paga en 90 días, ¿cómo afecta a tu negocio hoy?',
      options: [
        'Tu empresa tiene $10,000 más en caja inmediatamente para gastar.',
        'Tienes una ganancia en papel, pero tu caja está en cero y podrías tener problemas de liquidez hoy.',
        'No tiene ningún efecto contable ni operativo.',
        'El banco te aumenta el crédito de inmediato.'
      ],
      correct: 1,
      explanation: 'Facturar no es cobrar. La liquidez manda. Si gastas antes de recibir el efectivo, quiebras siendo rentable en papel.'
    },
    2: {
      question: '¿Cuál es el objetivo principal de un presupuesto con visión de flujo de caja?',
      options: [
        'Limitar cualquier inversión e impedir que el equipo gaste.',
        'Asignar a cada peso una misión antes de que empiece el mes y proyectar contingencias.',
        'Cumplir un requisito de los inversionistas sin mirarlo después.',
        'Calcular los impuestos del año pasado.'
      ],
      correct: 1,
      explanation: 'El presupuesto es una brújula de control proactivo, no un candado ciego.'
    },
    3: {
      question: '¿Qué es el "Cash Runway" de una empresa?',
      options: [
        'La pista de aterrizaje donde viajan los directivos.',
        'El total de facturas emitidas en el último trimestre.',
        'Los meses que la empresa puede sobrevivir sin ventas con el efectivo actual en banco.',
        'El interés que cobra el banco por un sobregiro.'
      ],
      correct: 2,
      explanation: 'Runway = Efectivo en banco ÷ Quema mensual (Burn rate). Te da tranquilidad o alerta de emergencia.'
    },
    4: {
      question: '¿Por qué aumentar precios puede ser más rentable que duplicar clientes?',
      options: [
        'Porque vender más barato siempre destruye la reputación.',
        'Porque un aumento de precio va directo al margen neto sin incrementar costos operativos ni capacidad del equipo.',
        'Porque los clientes pagan más solo si los obligas.',
        'No es más rentable, siempre es mejor tener más clientes a cualquier precio.'
      ],
      correct: 1,
      explanation: 'El precio es la palanca financiera más directa al beneficio neto. Duplicar clientes duplica soporte y costos.'
    },
    5: {
      question: '¿Cuál es la diferencia entre margen bruto y margen neto?',
      options: [
        'No hay diferencia, son sinónimos.',
        'El bruto resta costos directos de entrega; el neto resta costos directos, gastos operativos, nóminas e impuestos.',
        'El margen neto siempre es más alto que el bruto.',
        'El margen bruto solo aplica a empresas que venden productos físicos.'
      ],
      correct: 1,
      explanation: 'El margen bruto te dice si tu producto es viable; el margen neto te dice si tu empresa es rentable en su conjunto.'
    }
  },
  sales: {
    1: {
      question: '¿Cuál es el error número 1 al iniciar una conversación con un prospecto?',
      options: [
        'Presentar el catálogo técnico de inmediato sin descubrir su dolor o necesidad real.',
        'Saludar educadamente y preguntar cómo está.',
        'Saber el nombre de la empresa del prospecto.',
        'Dar un precio por escrito tras entender su problema.'
      ],
      correct: 0,
      explanation: 'Los clientes no compran características; compran soluciones a problemas que les duelen o les cuestan dinero.'
    },
    2: {
      question: 'Cuando un cliente dice "tu precio es muy caro", ¿qué significa realmente?',
      options: [
        'Que no tiene dinero en lo absoluto.',
        'Que el valor percibido de la solución aún no supera el riesgo o costo del dinero solicitado.',
        'Que te odia y debes terminar la reunión inmediatamente.',
        'Que debes hacer un 50% de descuento de inmediato.'
      ],
      correct: 1,
      explanation: 'El precio es relativo al valor. Cuando el cliente entiende que tu solución le ahorrará $10,000, pagar $2,000 es una ganga.'
    },
    3: {
      question: '¿En qué etapa de la venta se pierden más oportunidades por falta de sistema?',
      options: [
        'En la primera llamada de prospección.',
        'En el saludo inicial.',
        'En el seguimiento (follow-up) después de enviar la propuesta.',
        'Al momento de emitir la factura.'
      ],
      correct: 2,
      explanation: 'El 80% de las ventas se cierran entre el 5to y 12vo contacto, pero la mayoría de vendedores se rinden tras el primero.'
    },
    4: {
      question: '¿Qué es una pregunta de calificación en ventas B2B?',
      options: [
        'Una pregunta para saber el signo zodiacal del cliente.',
        'Una pregunta para validar si tiene presupuesto, autoridad para decidir, necesidad real y plazo claro (BANT).',
        'Una pregunta para calificar del 1 al 10 el servicio del mes pasado.',
        'Una encuesta genérica de satisfacción.'
      ],
      correct: 1,
      explanation: 'Calificar a tiempo te evita invertir horas en prospectos que no tienen poder de decisión ni presupuesto.'
    },
    5: {
      question: '¿Cuál es la mejor manera de cerrar una venta con indecisión?',
      options: [
        'Presionar y llamar 10 veces al día.',
        'Definir un siguiente paso concreto con fecha, hora y compromiso mutuo.',
        'Esperar semanas a que el cliente te busque solo.',
        'Bajar el precio a la mitad sin que lo hayan pedido.'
      ],
      correct: 1,
      explanation: 'Un cierre profesional no es truco mágico; es acordar el siguiente paso natural en la conversación.'
    }
  },
  marketing: {
    1: {
      question: '¿Qué es un posicionamiento de marca efectivo?',
      options: [
        'Tener un logotipo bonito con colores llamativos.',
        'El lugar específico y diferenciado que ocupas en la mente del cliente ideal frente a tu competencia.',
        'Pagar anuncios en todas las redes sociales sin segmentar.',
        'Tener más de 10,000 seguidores en Instagram.'
      ],
      correct: 1,
      explanation: 'El posicionamiento responde con claridad: ¿por qué debería comprarte a ti y no a cualquier otra alternativa?'
    },
    2: {
      question: '¿Cuál es la regla de oro para crear contenido que genere clientes reales?',
      options: [
        'Publicar bailes virales y memes sin relación con tu negocio.',
        'Resolver dudas frecuentes y dolores específicos de tu cliente ideal para demostrar autoridad.',
        'Publicar únicamente promociones y descuentos diarios.',
        'Copiar palabra por palabra a la competencia más grande.'
      ],
      correct: 1,
      explanation: 'El contenido educativo orientado al problema genera confianza y atrae a prospectos calificados listos para comprar.'
    },
    3: {
      question: '¿Qué mide el Costo de Adquisición de Clientes (CAC)?',
      options: [
        'Cuánto cuesta producir tu producto.',
        'La inversión total en marketing y ventas dividida entre los nuevos clientes obtenidos.',
        'El salario del gerente de marketing.',
        'El precio de los anuncios de Google.'
      ],
      correct: 1,
      explanation: 'Si tu CAC es mayor que el valor de vida de tu cliente (LTV), tu negocio pierde dinero con cada venta.'
    },
    4: {
      question: '¿Qué significa la métrica LTV (Life Time Value)?',
      options: [
        'El tiempo que dura un empleado en la empresa.',
        'El valor total en ingresos o margen que un cliente genera a lo largo de toda su relación comercial con tu empresa.',
        'La velocidad de carga de tu sitio web.',
        'El número de visualizaciones de un video.'
      ],
      correct: 1,
      explanation: 'Un LTV alto te permite invertir con agresividad y rentabilidad en adquirir más clientes que tu competencia.'
    },
    5: {
      question: '¿Por qué un embudo de conversión necesita diferentes etapas (Top, Middle, Bottom)?',
      options: [
        'Porque un cliente desconocido no está listo para comprar en el primer segundo.',
        'Para complicar el proceso de compra de los usuarios.',
        'Porque las redes sociales lo exigen obligatoriamente.',
        'Solo aplica para empresas que venden en Amazon.'
      ],
      correct: 0,
      explanation: 'Las personas primero descubren su problema, luego evalúan opciones y finalmente eligen al proveedor de mayor confianza.'
    }
  },
  operations: {
    1: {
      question: '¿Qué es un Procedimiento Operativo Estándar (SOP o Proceso)?',
      options: [
        'Un documento aburrido que se guarda en una carpeta y nunca se abre.',
        'Una guía paso a paso clara que permite que cualquier persona del equipo ejecute una tarea con calidad uniforme.',
        'Una ley gubernamental para cobrar impuestos.',
        'Un contrato de despido laboral.'
      ],
      correct: 1,
      explanation: 'Los procesos documentados son los que permiten que el dueño delegue y la empresa funcione sin su presencia continua.'
    },
    2: {
      question: '¿Cuál es el principal síntoma de una operación con "cuello de botella"?',
      options: [
        'Todos los empleados salen a tiempo sin estrés.',
        'Un paso del flujo acumula trabajo pendiente y detiene todo el ritmo de entrega al cliente.',
        'Las ventas superan la capacidad de cobro del banco.',
        'Se compran demasiadas computadoras.'
      ],
      correct: 1,
      explanation: 'El rendimiento de un sistema está determinado por su eslabón más lento. Optimizar el cuello de botella acelera todo.'
    },
    3: {
      question: '¿Cómo reduce una empresa sus errores repetitivos más costosos?',
      options: [
        'Regañando al equipo en público.',
        'Implementando checklists de verificación antes de cada entrega crítica.',
        'Esperando a que el cliente se queje para actuar.',
        'Cambiando de personal cada mes.'
      ],
      correct: 1,
      explanation: 'Los checklists simples previenen el 90% de los descuidos operativos en aviación, medicina y empresas de alto rendimiento.'
    },
    4: {
      question: '¿Qué significa el principio de "Automatizar lo repetitivo"?',
      options: [
        'Despedir a todo el equipo humano.',
        'Usar software o integraciones para tareas mecánicas para que las personas se enfoquen en tareas de alto valor.',
        'Comprar robots industriales costosos para una oficina.',
        'Enviar correos masivos a listas compradas.'
      ],
      correct: 1,
      explanation: 'Automatizar tareas mecánicas ahorra horas semanales y elimina errores de digitación o traspaso de datos.'
    },
    5: {
      question: '¿Cuál es el objetivo de medir los tiempos de ciclo (Lead Time)?',
      options: [
        'Cronometrar a los empleados cuando van al baño.',
        'Reducir el tiempo total desde que el cliente pide un servicio hasta que lo recibe con satisfacción.',
        'Aumentar los días de vacaciones del gerente.',
        'Demorar los envíos a propósito.'
      ],
      correct: 1,
      explanation: 'Entregar más rápido y con máxima calidad es una de las ventajas competitivas más difíciles de copiar.'
    }
  },
  management: {
    1: {
      question: '¿Qué ocurre cuando un líder define 10 prioridades para el mes?',
      options: [
        'El equipo trabaja con un 100% de motivación.',
        'Al haber tantas prioridades, ninguna es prioridad real y la ejecución se dispersa.',
        'Se logran todos los objetivos en la mitad del tiempo.',
        'La empresa escala automáticamente.'
      ],
      correct: 1,
      explanation: 'Tener más de 3 prioridades equivale a no tener ninguna. La claridad de enfoque es la principal labor directiva.'
    },
    2: {
      question: '¿Qué diferencia a un negocio que escala de un autoempleo esclavizante?',
      options: [
        'El tamaño de la oficina.',
        'Tener sistemas y líderes capacitados que toman decisiones sin requerir la aprobación del fundador en cada detalle.',
        'Facturar con facturación electrónica.',
        'Trabajar 16 horas diarias todos los días.'
      ],
      correct: 1,
      explanation: 'Si el negocio depende de ti para abrir la puerta y contestar cada duda, tienes un empleo exigente, no una empresa.'
    },
    3: {
      question: '¿Cuál es la frecuencia ideal para una reunión de alineación semanal (Weekly Sprint)?',
      options: [
        '4 horas todos los días.',
        '30 a 45 minutos semanales para revisar métricas, avances contra metas del mes y destrabar bloqueos.',
        'Una vez al año en diciembre.',
        'Solo cuando haya una crisis o discusión.'
      ],
      correct: 1,
      explanation: 'Reuniones cortas, estructuradas y con agenda fija mantienen al equipo sincronizado sin robar tiempo productivo.'
    },
    4: {
      question: '¿Cómo debe estructurarse un OKR (Objective & Key Result)?',
      options: [
        'Una lista interminable de tareas pendientes.',
        'Un Objetivo cualitativo inspirador acompañado de 2 o 3 Resultados Clave numéricos y medibles.',
        'Un resumen de gastos contables.',
        'Una opinión del gerente general.'
      ],
      correct: 1,
      explanation: 'Los OKRs vinculan la visión estratégica con indicadores numéricos concretos que todos pueden medir.'
    },
    5: {
      question: '¿Cuál es el rol de un dueño de negocio al delegar una responsabilidad?',
      options: [
        'Abandonar la tarea y culpar al empleado si sale mal.',
        'Definir el resultado esperado, dar recursos, acordar puntos de control y permitir autonomía en la ejecución.',
        'Estar encima cada 5 minutos revisando la pantalla.',
        'Hacer la tarea uno mismo en secreto.'
      ],
      correct: 1,
      explanation: 'Delegar con éxito exige transferir contexto y criterios de éxito, no micromanagear la actividad.'
    }
  },
  technology: {
    1: {
      question: '¿Cuál es la regla principal al elegir una herramienta digital para tu empresa?',
      options: [
        'Comprar el software más costoso y complejo del mercado.',
        'Elegir la herramienta más simple que resuelva el problema actual y que el equipo realmente vaya a usar a diario.',
        'Desarrollar todo el software desde cero internamente.',
        'No usar ninguna herramienta digital.'
      ],
      correct: 1,
      explanation: 'La mejor herramienta no es la más sofisticada; es la que se adopta con menor fricción y resuelve el cuello de botella.'
    },
    2: {
      question: '¿Por qué un CRM centralizado supera a las hojas de cálculo en ventas?',
      options: [
        'Porque es más difícil de usar.',
        'Porque evita prospectos olvidados, guarda el historial de llamadas y permite automatizar recordatorios en equipo.',
        'Porque solo funciona en teléfonos de última generación.',
        'No lo supera, el papel siempre es mejor.'
      ],
      correct: 1,
      explanation: 'Las hojas de cálculo se desactualizan y desordenan rápido; el CRM otorga trazabilidad y alertas automáticas.'
    },
    3: {
      question: '¿Qué ventaja tiene conectar herramientas mediante APIs o plataformas no-code (como Zapier o Make)?',
      options: [
        'Aumenta el consumo de luz de la oficina.',
        'Permite sincronizar datos entre ventas, marketing y facturación en tiempo real sin contratar programadores.',
        'Elimina la necesidad de tener internet.',
        'Sirve para jugar en horario laboral.'
      ],
      correct: 1,
      explanation: 'Las integraciones eliminan el trabajo repetitivo de copiar y pegar información entre diferentes sistemas.'
    },
    4: {
      question: '¿Cuál es la mejor práctica para proteger los datos de clientes y la operación de tu empresa?',
      options: [
        'Compartir la misma contraseña entre todos los empleados en un post-it.',
        'Usar contraseñas seguras, autenticación de dos pasos (2FA) y permisos de acceso según el rol del usuario.',
        'Guardar todos los datos en una memoria USB.',
        'No pedir contraseñas para entrar al sistema.'
      ],
      correct: 1,
      explanation: 'La seguridad digital protege la continuidad de tu negocio y la confianza indispensable de tus clientes.'
    },
    5: {
      question: '¿Qué es una Torre de Control o Dashboard de datos?',
      options: [
        'Una pantalla con gráficos decorativos sin utilidad.',
        'Una vista única con los 5 a 10 indicadores vitales de la empresa para tomar decisiones basadas en números reales.',
        'Un protector de pantalla.',
        'Una hoja de cálculo impresa en la pared.'
      ],
      correct: 1,
      explanation: 'Lo que no se mide no se puede mejorar. Un dashboard te avisa antes de que un problema se convierta en crisis.'
    }
  },
  talent: {
    1: {
      question: '¿Cuál es el costo real de contratar a la persona equivocada?',
      options: [
        'Solo el salario del primer mes.',
        'Hasta 3 o 5 veces su salario anual en tiempo perdido, clientes insatisfechos, fricción de equipo y nueva contratación.',
        'Cero, porque se puede despedir fácilmente.',
        'El costo del anuncio de empleo únicamente.'
      ],
      correct: 1,
      explanation: 'Contratar despacio y con rigor técnico y cultural ahorra miles de dólares y meses de desgaste al equipo.'
    },
    2: {
      question: '¿Qué es un Scorecard de puesto de trabajo?',
      options: [
        'Un juego de cartas para recursos humanos.',
        'Un documento que define la misión del rol, los 3 resultados numéricos esperados y las competencias requeridas.',
        'Una lista vaga de tareas genéricas como "ser proactivo".',
        'El comprobante de pago de nómina.'
      ],
      correct: 1,
      explanation: 'Tener claridad de los resultados específicos esperados permite evaluar el desempeño de forma objetiva.'
    },
    3: {
      question: '¿Cuál es la función principal de una reunión 1 a 1 (1-on-1) mensual entre líder y colaborador?',
      options: [
        'Regañar al colaborador por llegar 5 minutos tarde.',
        'Escuchar sus desafíos, alinear expectativas, destrabar bloqueos y apoyar su desarrollo profesional.',
        'Revisar facturas de gastos.',
        'Hablar del clima durante una hora.'
      ],
      correct: 1,
      explanation: 'El 1-on-1 es el espacio de confianza para retener a los mejores talentos y anticipar problemas de clima laboral.'
    },
    4: {
      question: '¿Qué motiva a los profesionales de alto rendimiento más allá del salario?',
      options: [
        'Tener una cafetera nueva.',
        'Autonomía, maestría (aprender habilidades valiosas) y un propósito claro donde su trabajo tenga impacto real.',
        'Tener muchas reglas y horarios rígidos.',
        'Trabajar sin saber si la empresa va bien o mal.'
      ],
      correct: 1,
      explanation: 'El talento sobresaliente busca entornos de reto, confianza y crecimiento profesional continuo.'
    },
    5: {
      question: '¿Cómo se construye una cultura de rendición de cuentas (Accountability)?',
      options: [
        'Con castigos y miedo a equivocarse.',
        'Con metas transparentes, acuerdos claros y seguimiento periódico donde cada quien es dueño de su resultado.',
        'Haciendo que el dueño revise todo personalmente.',
        'Dejando que cada quien haga lo que quiera sin metas.'
      ],
      correct: 1,
      explanation: 'La responsabilidad florece cuando las metas son públicas y cada persona tiene la propiedad de su indicador.'
    }
  },
  customer: {
    1: {
      question: '¿Por qué la retención de clientes es más rentable que la adquisición constante?',
      options: [
        'Retener un cliente cuesta hasta 5 veces menos que conseguir uno nuevo y suele comprar con mayor frecuencia.',
        'Porque no hay que pagar impuestos por clientes antiguos.',
        'Porque los clientes antiguos nunca piden soporte.',
        'No es más rentable; siempre hay que cambiar de clientes.'
      ],
      correct: 0,
      explanation: 'Aumentar la retención de clientes en solo un 5% puede incrementar los beneficios entre un 25% y un 95%.'
    },
    2: {
      question: '¿Qué mide el Net Promoter Score (NPS)?',
      options: [
        'El número de seguidores en redes sociales.',
        'La probabilidad de que tus clientes recomienden tu producto o servicio a un amigo o colega.',
        'El costo de los servidores.',
        'La cantidad de llamadas de soporte contestadas.'
      ],
      correct: 1,
      explanation: 'El NPS es el termómetro más directo de la lealtad y la satisfacción real de tus usuarios.'
    },
    3: {
      question: 'Cuando un cliente insatisfecho se queja, ¿cómo debe verse esa situación?',
      options: [
        'Como un ataque personal que hay que ignorar.',
        'Como una oportunidad invaluable para corregir un fallo operativo y convertir a un crítico en un cliente fiel.',
        'Como un motivo para bloquear su número.',
        'Como una pérdida inevitable.'
      ],
      correct: 1,
      explanation: 'Un cliente que se queja te está dando la oportunidad de mejorar antes de irse en silencio a la competencia.'
    },
    4: {
      question: '¿Qué es el proceso de Onboarding de clientes?',
      options: [
        'Cobrar la primera factura.',
        'La experiencia guiada de los primeros días donde el cliente experimenta el primer momento de valor ("Aha! moment").',
        'Enviar un correo de términos y condiciones de 20 páginas.',
        'La fiesta de bienvenida anual.'
      ],
      correct: 1,
      explanation: 'Un onboarding impecable reduce el churn de los primeros 90 días y asegura que el cliente adopte tu solución.'
    },
    5: {
      question: '¿Cómo se incentiva un sistema predecible de referidos boca a boca?',
      options: [
        'Esperar sentados a que ocurra por milagro.',
        'Pedir activamente una recomendación en el momento cumbre de satisfacción (cuando el cliente acaba de recibir su resultado).',
        'Ofrecer descuentos a clientes que no están contentos.',
        'Enviar spam a los contactos de tus clientes.'
      ],
      correct: 1,
      explanation: 'El mejor momento para pedir una recomendación es cuando el cliente acaba de celebrar una victoria con tu producto.'
    }
  }
};
