import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const PageShell: React.FC<{ title: string; updated: string; children: React.ReactNode }> = ({
  title,
  updated,
  children
}) => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-dark-bg text-white pb-16">
      <div className="max-w-3xl mx-auto px-4 py-8">
        <button
          onClick={() => navigate(-1)}
          className="mb-6 flex items-center gap-1.5 text-xs font-bold text-gray-400 hover:text-electric-blue transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Volver
        </button>
        <h1 className="text-2xl sm:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-electric-blue to-violet">
          {title}
        </h1>
        <p className="text-xs text-gray-500 mt-1 mb-8">Última actualización: {updated}</p>
        <div className="space-y-6 text-sm text-gray-300 leading-relaxed">{children}</div>
      </div>
    </div>
  );
};

const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <section>
    <h2 className="text-base font-bold text-white mb-2">{title}</h2>
    <div className="space-y-2">{children}</div>
  </section>
);

export const PrivacyPage: React.FC = () => (
  <PageShell title="Política de Privacidad" updated="Diciembre de 2026">
    <Section title="1. Qué datos recopilamos">
      <p>
        Recopilamos los datos que tú nos proporcionas al crear tu cuenta y usar la plataforma:
        nombre, correo electrónico, nombre de tu empresa, sector/industria, número de empleados,
        descripción del negocio y metas. También almacenamos tu progreso de aprendizaje
        (lecciones completadas, puntajes de evaluaciones, talleres y simuladores realizados).
      </p>
    </Section>
    <Section title="2. Cómo usamos tus datos">
      <p>
        Tus datos se usan exclusivamente para operar el servicio: personalizar tu ruta de
        aprendizaje, generar contenido con IA adaptado a tu negocio, medir tu progreso y
        mejorar la plataforma. No vendemos tus datos a terceros.
      </p>
      <p>
        El contenido generado por IA se basa en el contexto de tu empresa que tú mismo
        proporcionas; puedes editarlo o eliminarlo en cualquier momento desde tu perfil.
      </p>
    </Section>
    <Section title="3. Dónde se almacenan">
      <p>
        Los datos se almacenan en Supabase (base de datos y autenticación) y, de forma local en
        tu navegador, preferencias y caché de contenido. Utilizamos servicios de infraestructura
        que aplican cifrado en tránsito y en reposo.
      </p>
    </Section>
    <Section title="4. Tus derechos">
      <p>
        Puedes acceder, corregir o eliminar tus datos en cualquier momento desde la sección de
        Perfil, o solicitando la eliminación completa de tu cuenta escribiendo a nuestro canal
        de soporte. Al eliminar tu cuenta, tus datos personales se eliminan de nuestros sistemas
        en un plazo máximo de 30 días.
      </p>
    </Section>
    <Section title="5. Cookies y almacenamiento local">
      <p>
        Usamos almacenamiento local del navegador (localStorage) para recordar tu sesión,
        preferencias de idioma y progreso sin conexión. No usamos cookies de rastreo publicitario.
      </p>
    </Section>
    <Section title="6. Responsable del tratamiento">
      <p>
        El responsable del tratamiento de tus datos es Escala Digital, operado por
        Juan José Álvarez. Puedes ejercer tus derechos de consulta, rectificación,
        supresión y oposición conforme a la Ley 1581 de 2012 (Habeas Data, Colombia)
        escribiendo a <strong>jujoalri@hotmail.com</strong>.
      </p>
    </Section>
    <Section title="7. Contacto">
      <p>
        Para preguntas sobre privacidad o ejercicio de tus derechos, escríbenos a
        <strong> jujoalri@hotmail.com</strong>. Respondemos en un plazo máximo de 15 días hábiles.
      </p>
    </Section>
  </PageShell>
);

export const TermsPage: React.FC = () => (
  <PageShell title="Términos de Servicio" updated="Diciembre de 2026">
    <Section title="1. El servicio">
      <p>
        Escala Digital es una plataforma educativa que ofrece cursos, talleres prácticos,
        simuladores interactivos y contenido generado con inteligencia artificial para dueños
        de pequeñas y medianas empresas.
      </p>
    </Section>
    <Section title="2. Tu cuenta">
      <p>
        Eres responsable de mantener la confidencialidad de tus credenciales y de la actividad
        realizada desde tu cuenta. Debes proporcionar información veraz sobre tu empresa.
      </p>
    </Section>
    <Section title="3. Contenido y propiedad intelectual">
      <p>
        El contenido curricular, las plantillas descargables y la marca Escala Digital son
        propiedad de la plataforma. El contenido generado por IA se te licencia para uso
        personal y profesional dentro de tu empresa, pero no puede ser revendido ni
        redistribuido como producto.
      </p>
      <p>
        La inteligencia artificial puede equivocarse: el contenido generado es una guía y no
        sustituye asesoría profesional legal, contable o financiera.
      </p>
    </Section>
    <Section title="4. Planes y pagos">
      <p>
        Los planes de suscripción y sus precios se publican en la página de precios. Los cambios
        de plan se aplican según el ciclo de facturación vigente. Consulta la Política de
        Reembolsos para las condiciones de cancelación.
      </p>
    </Section>
    <Section title="5. Uso aceptable">
      <p>
        No está permitido usar la plataforma para fines ilegales, intentar acceder a datos de
        otros usuarios, o hacer ingeniería inversa del servicio.
      </p>
    </Section>
    <Section title="6. Disponibilidad y cambios">
      <p>
        Trabajamos para mantener el servicio disponible, pero no garantizamos operación
        ininterrumpida. Podemos actualizar estos términos; los cambios significativos se
        notificarán dentro de la plataforma con anticipación razonable.
      </p>
    </Section>
    <Section title="7. Limitación de responsabilidad">
      <p>
        El servicio se ofrece "tal cual". En la máxima medida permitida por la ley, no somos
        responsables por decisiones de negocio tomadas con base en el contenido de la plataforma.
      </p>
    </Section>
  </PageShell>
);

export const RefundPage: React.FC = () => (
  <PageShell title="Política de Reembolsos" updated="Diciembre de 2026">
    <Section title="1. Garantía de satisfacción">
      <p>
        Creemos en el valor del servicio. Si dentro de los primeros 7 días después de tu compra
        el contenido no cumple tus expectativas, puedes solicitar un reembolso completo.
      </p>
    </Section>
    <Section title="2. Cómo solicitar un reembolso">
      <p>
        Escríbenos a <strong>jujoalri@hotmail.com</strong> con tu correo de registro y el motivo.
        Procesamos las solicitudes en un plazo de 5 días hábiles. El reembolso se devuelve por el
        mismo medio de pago utilizado.
      </p>
    </Section>
    <Section title="3. Casos no reembolsables">
      <p>
        No se reembolsan planes mensuales después de transcurridos los primeros 7 días del ciclo,
        ni cuentas que hayan incurrido en uso fraudulento o violación de los Términos de Servicio.
      </p>
    </Section>
    <Section title="4. Cancelación">
      <p>
        Puedes cancelar tu suscripción en cualquier momento desde tu perfil. Mantienes acceso
        hasta el final del período pagado; no hay cargos recurrentes después de la cancelación.
      </p>
    </Section>
  </PageShell>
);

export default PrivacyPage;
