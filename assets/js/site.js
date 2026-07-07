document.addEventListener("DOMContentLoaded", () => {
    const LANGUAGE_STORAGE_KEY = "fretoka-language";
    const page = document.body.dataset.page || "home";

    const translations = {
        es: {
            meta: {
                home: {
                    title: "FreToKa Lab | Pequeño Laboratorio, Grandes Soluciones",
                    description: "FreToKa Lab crea soluciones web, digitalización, automatización y herramientas de back office para PyMEs y profesionales."
                },
                "service-web": {
                    title: "Diseño Web | FreToKa Lab",
                    description: "Diseño web profesional de FreToKa Lab para marcas, profesionales y PyMEs."
                },
                "service-digitalization": {
                    title: "Digitalización | FreToKa Lab",
                    description: "Digitalización de planillas, formularios y procesos manuales con FreToKa Lab."
                },
                "service-automation": {
                    title: "Automatización | FreToKa Lab",
                    description: "Automatización de tareas, turnos, agendas y recordatorios con FreToKa Lab."
                },
                "service-backoffice": {
                    title: "Back Office | FreToKa Lab",
                    description: "Herramientas de back office para organizar información y controlar operaciones con FreToKa Lab."
                },
                contact: {
                    title: "Contacto | FreToKa Lab",
                    description: "FreToKa Lab escucha tu problema, ordena la información y construye herramientas útiles para resolverlo."
                }
            },
            text: {
                "brand.ariaHome": "FreToKa Lab, inicio",
                "brand.ariaRoot": "FreToKa Lab, inicio",
                "nav.ariaPrimary": "Navegación principal",
                "language.ariaLabel": "Selector de idioma",
                "nav.home": "Inicio",
                "nav.services": "Servicios",
                "nav.lab": "El Lab",
                "common.learnMore": "Conocé más",
                "common.viewIncludes": "Ver qué incluye",
                "common.allServices": "Todos los servicios",
                "common.whatWeSolve": "Qué resolvemos",
                "common.forWho": "Para quién es",
                "common.whatIncludes": "Qué incluye",
                "common.useCases": "Ejemplos de uso",
                "common.howWeWork": "Cómo trabajamos",
                "common.talkProject": "Hablemos de tu proyecto",
                "footer.tagline": "Soluciones digitales simples para problemas reales.",

                "home.hero.eyebrow": "Tecnología aplicada a tu negocio",
                "home.hero.subtitle": "Pequeño laboratorio,<br>grandes soluciones.",
                "home.hero.description": "Unimos criterio humano, automatización e Inteligencia Artificial para simplificar procesos y crear herramientas útiles para PyMEs y profesionales.",
                "home.hero.primaryCta": "Explorar servicios",
                "home.hero.secondaryCta": "Entrar al Lab",
                "home.services.eyebrow": "Lo que hacemos",
                "home.services.title": "Servicios",
                "home.services.description": "Soluciones concretas para ordenar, modernizar y hacer más eficiente el trabajo diario de tu negocio.",
                "home.cards.web.alt": "Interfaces web adaptadas a distintos dispositivos",
                "home.cards.web.title": "Diseño Web",
                "home.cards.web.description": "Sitios modernos, claros y profesionales para mostrar tu marca, tus servicios y facilitar el contacto con tus clientes.",
                "home.cards.digitalization.alt": "Documentos transformándose en un panel digital",
                "home.cards.digitalization.title": "Digitalización",
                "home.cards.digitalization.description": "Convertimos planillas, formularios y procesos manuales en herramientas digitales más ordenadas, accesibles y fáciles de usar.",
                "home.cards.automation.alt": "Flujo automatizado conectado con agenda y comunicaciones",
                "home.cards.automation.title": "Automatización",
                "home.cards.automation.description": "Reducimos tareas repetitivas mediante flujos simples que ahorran tiempo, bajan errores y mejoran el trabajo diario. Incluye gestión automática de turnos, agendas profesionales y recordatorios.",
                "home.cards.backoffice.alt": "Centro digital para administrar operaciones e información",
                "home.cards.backoffice.title": "Back Office",
                "home.cards.backoffice.description": "Creamos herramientas internas para organizar información, controlar operaciones y tomar mejores decisiones.",
                "home.lab.eyebrow": "Nuestra fórmula",
                "home.lab.title": "Los Tres Pilares",
                "home.lab.description": "Criterio, estrategia y tecnología trabajando como un solo laboratorio.",
                "home.lab.fre.title": "Fede Montoro",
                "home.lab.fre.description": "Lógica y criterio humano. El desarrollador que comprende las trabas de fondo del negocio.",
                "home.lab.to.title": "Toto GPT",
                "home.lab.to.description": "Estrategia e impulso creativo. Nuestro consultor conceptual instantáneo de alto impacto.",
                "home.lab.ka.title": "Kanon Gemini",
                "home.lab.ka.description": "Estructura robusta y código pesado. El motor técnico que escribe el backend y procesa tus datos.",

                "serviceWeb.breadcrumbCurrent": "Diseño Web",
                "serviceWeb.hero.eyebrow": "Presencia digital clara y profesional",
                "serviceWeb.hero.title": "Diseño <span>Web</span>",
                "serviceWeb.hero.description": "Sitios modernos, claros y profesionales para mostrar tu marca, tus servicios y facilitar el contacto con tus clientes.",
                "serviceWeb.hero.alt": "Interfaces web adaptadas a computadoras, tablets y celulares",
                "serviceWeb.solve.title": "Una web que explica bien lo que hacés.",
                "serviceWeb.solve.description": "Ordenamos tu propuesta y la convertimos en una experiencia digital fácil de entender, rápida de recorrer y preparada para generar consultas.",
                "serviceWeb.forWho.title": "Marcas que necesitan verse a la altura.",
                "serviceWeb.forWho.description": "Profesionales, comercios, PyMEs, estudios, emprendimientos y equipos que buscan lanzar o renovar su presencia online.",
                "serviceWeb.includes.title": "Todo lo necesario para salir online.",
                "serviceWeb.includes.item1": "Arquitectura de contenidos",
                "serviceWeb.includes.item2": "Diseño visual responsive",
                "serviceWeb.includes.item3": "Desarrollo del sitio",
                "serviceWeb.includes.item4": "Formularios y vías de contacto",
                "serviceWeb.includes.item5": "Optimización de rendimiento",
                "serviceWeb.includes.item6": "Publicación y puesta en marcha",
                "serviceWeb.approach.eyebrow": "Enfoque",
                "serviceWeb.approach.title": "Diseño con intención.",
                "serviceWeb.approach.description": "No sumamos elementos porque sí. Cada bloque, texto y llamada a la acción tiene una función concreta dentro del recorrido del usuario.",
                "serviceWeb.examples.title": "Qué podemos crear",
                "serviceWeb.examples.card1.title": "Sitio institucional",
                "serviceWeb.examples.card1.description": "Una presentación completa de tu empresa, servicios, diferencial y formas de contacto.",
                "serviceWeb.examples.card2.title": "Landing comercial",
                "serviceWeb.examples.card2.description": "Una página enfocada en una campaña, un servicio puntual o la captación de consultas.",
                "serviceWeb.examples.card3.title": "Catálogo o portfolio",
                "serviceWeb.examples.card3.description": "Productos, trabajos o casos presentados con una estructura visual ordenada y flexible.",
                "serviceWeb.process.title": "Un proceso simple",
                "serviceWeb.process.step1.title": "Relevamiento",
                "serviceWeb.process.step1.description": "Entendemos tu negocio, tus objetivos y el material disponible.",
                "serviceWeb.process.step2.title": "Propuesta",
                "serviceWeb.process.step2.description": "Definimos estructura, alcance y dirección visual.",
                "serviceWeb.process.step3.title": "Construcción",
                "serviceWeb.process.step3.description": "Diseñamos, desarrollamos y revisamos cada pantalla.",
                "serviceWeb.process.step4.title": "Lanzamiento",
                "serviceWeb.process.step4.description": "Publicamos, probamos y dejamos todo listo para usar.",
                "serviceWeb.cta.eyebrow": "Tu próxima web puede empezar acá",
                "serviceWeb.cta.description": "Contanos qué necesitás y armamos una propuesta clara, sin vueltas ni soluciones sobredimensionadas.",

                "serviceDigitalization.breadcrumbCurrent": "Digitalización",
                "serviceDigitalization.hero.eyebrow": "Menos papeles, más orden",
                "serviceDigitalization.hero.title": "Digitalización",
                "serviceDigitalization.hero.description": "Convertimos planillas, formularios y procesos manuales en herramientas digitales más ordenadas, accesibles y fáciles de usar.",
                "serviceDigitalization.hero.alt": "Documentación en papel transformándose en información digital",
                "serviceDigitalization.solve.title": "Información dispersa y procesos difíciles de seguir.",
                "serviceDigitalization.solve.description": "Reemplazamos registros duplicados, archivos sueltos y circuitos manuales por herramientas centralizadas que simplifican la carga y la consulta.",
                "serviceDigitalization.forWho.title": "Equipos que crecieron más rápido que sus herramientas.",
                "serviceDigitalization.forWho.description": "Comercios, oficinas, estudios y PyMEs que todavía dependen de papel, mensajes, archivos aislados o planillas difíciles de mantener.",
                "serviceDigitalization.includes.title": "Del proceso actual a una herramienta usable.",
                "serviceDigitalization.includes.item1": "Relevamiento del circuito actual",
                "serviceDigitalization.includes.item2": "Diseño de formularios digitales",
                "serviceDigitalization.includes.item3": "Centralización de registros",
                "serviceDigitalization.includes.item4": "Búsqueda y filtros de información",
                "serviceDigitalization.includes.item5": "Accesos según tipo de usuario",
                "serviceDigitalization.includes.item6": "Migración inicial de datos",
                "serviceDigitalization.result.eyebrow": "Resultado",
                "serviceDigitalization.result.title": "La información donde tiene que estar.",
                "serviceDigitalization.result.description": "Menos tiempo buscando datos, menos versiones distintas del mismo archivo y una base más confiable para trabajar en equipo.",
                "serviceDigitalization.examples.title": "Procesos que se pueden ordenar",
                "serviceDigitalization.examples.card1.title": "Formularios internos",
                "serviceDigitalization.examples.card1.description": "Altas, pedidos, inspecciones y reportes cargados desde cualquier dispositivo.",
                "serviceDigitalization.examples.card2.title": "Registros operativos",
                "serviceDigitalization.examples.card2.description": "Control de movimientos, inventario, tareas o documentación con historial consultable.",
                "serviceDigitalization.examples.card3.title": "Gestión documental",
                "serviceDigitalization.examples.card3.description": "Archivos y datos vinculados en una estructura común, clara y accesible.",
                "serviceDigitalization.process.title": "Digitalizar sin complicar",
                "serviceDigitalization.process.step1.title": "Mapeo",
                "serviceDigitalization.process.step1.description": "Revisamos cómo circula hoy la información.",
                "serviceDigitalization.process.step2.title": "Simplificación",
                "serviceDigitalization.process.step2.description": "Quitamos pasos duplicados y definimos el flujo ideal.",
                "serviceDigitalization.process.step3.title": "Implementación",
                "serviceDigitalization.process.step3.description": "Construimos la herramienta y migramos lo necesario.",
                "serviceDigitalization.process.step4.title": "Adopción",
                "serviceDigitalization.process.step4.description": "Probamos con el equipo y ajustamos el uso real.",
                "serviceDigitalization.cta.eyebrow": "Ordenemos tu información",
                "serviceDigitalization.cta.description": "Mostranos el proceso que hoy te quita tiempo y buscamos una forma más simple de resolverlo.",

                "serviceAutomation.breadcrumbCurrent": "Automatización",
                "serviceAutomation.hero.eyebrow": "Tareas que avanzan solas",
                "serviceAutomation.hero.title": "Automatización",
                "serviceAutomation.hero.description": "Reducimos tareas repetitivas mediante flujos simples que ahorran tiempo, bajan errores y mejoran el trabajo diario. Incluye gestión automática de turnos, agendas profesionales y recordatorios.",
                "serviceAutomation.hero.primaryCta": "Conocer TurnIA",
                "serviceAutomation.hero.alt": "Sistema automatizado conectado con agenda, mensajes y estadísticas",
                "serviceAutomation.solve.title": "Trabajo repetitivo que consume horas.",
                "serviceAutomation.solve.description": "Conectamos pasos, avisos y acciones frecuentes para que sucedan en el momento correcto, sin depender de que alguien los recuerde o los repita a mano.",
                "serviceAutomation.forWho.title": "Negocios con tareas previsibles y mucho seguimiento.",
                "serviceAutomation.forWho.description": "Profesionales, comercios, servicios y equipos administrativos que coordinan agendas, responden consultas o actualizan información de manera recurrente.",
                "serviceAutomation.includes.title": "Flujos hechos a la medida del proceso.",
                "serviceAutomation.includes.item1": "Detección de tareas repetitivas",
                "serviceAutomation.includes.item2": "Diseño de reglas y disparadores",
                "serviceAutomation.includes.item3": "Notificaciones y recordatorios",
                "serviceAutomation.includes.item4": "Conexión entre herramientas",
                "serviceAutomation.includes.item5": "Registro de acciones y estados",
                "serviceAutomation.includes.item6": "Pruebas y ajustes del flujo",
                "serviceAutomation.result.eyebrow": "Resultado",
                "serviceAutomation.result.title": "Menos seguimiento manual.",
                "serviceAutomation.result.description": "El equipo recupera tiempo, disminuyen los olvidos y cada caso avanza con reglas claras y trazabilidad.",
                "serviceAutomation.turnia.eyebrow": "Solución destacada de FreToKa Lab",
                "serviceAutomation.turnia.subtitle": "Gestión inteligente de turnos y agendas profesionales.",
                "serviceAutomation.turnia.description": "TurnIA es una solución de FreToKa Lab pensada para profesionales, comercios y servicios que necesitan organizar turnos, horarios, clientes y recordatorios desde un sistema simple y claro.",
                "serviceAutomation.turnia.item1": "Reserva online",
                "serviceAutomation.turnia.item2": "Gestión de disponibilidad",
                "serviceAutomation.turnia.item3": "Recordatorios automáticos",
                "serviceAutomation.turnia.item4": "Confirmaciones y cancelaciones",
                "serviceAutomation.turnia.item5": "Historial de clientes",
                "serviceAutomation.turnia.item6": "Roles y permisos",
                "serviceAutomation.turnia.item7": "Estadísticas básicas",
                "serviceAutomation.examples.title": "Qué se puede automatizar",
                "serviceAutomation.examples.card1.title": "Turnos y agendas",
                "serviceAutomation.examples.card1.description": "Reservas, disponibilidad, confirmaciones y recordatorios sin coordinación manual permanente.",
                "serviceAutomation.examples.card2.title": "Comunicaciones",
                "serviceAutomation.examples.card2.description": "Avisos automáticos ante consultas, vencimientos, cambios de estado o tareas pendientes.",
                "serviceAutomation.examples.card3.title": "Procesos internos",
                "serviceAutomation.examples.card3.description": "Asignaciones, actualizaciones y seguimientos conectados dentro de un flujo controlado.",
                "serviceAutomation.process.title": "Automatizar con criterio",
                "serviceAutomation.process.step1.title": "Detección",
                "serviceAutomation.process.step1.description": "Identificamos dónde se pierde tiempo y se repiten errores.",
                "serviceAutomation.process.step2.title": "Diseño",
                "serviceAutomation.process.step2.description": "Definimos reglas, excepciones y responsables.",
                "serviceAutomation.process.step3.title": "Prueba",
                "serviceAutomation.process.step3.description": "Implementamos un flujo controlado y medimos su funcionamiento.",
                "serviceAutomation.process.step4.title": "Ajuste",
                "serviceAutomation.process.step4.description": "Refinamos la automatización según el trabajo real.",
                "serviceAutomation.cta.eyebrow": "Recuperá tiempo operativo",
                "serviceAutomation.cta.description": "Contanos qué tarea se repite todos los días y analizamos si se puede convertir en un flujo más inteligente.",

                "serviceBackoffice.breadcrumbCurrent": "Back Office",
                "serviceBackoffice.hero.eyebrow": "Control para la operación diaria",
                "serviceBackoffice.hero.title": "Back<br><span>Office</span>",
                "serviceBackoffice.hero.description": "Creamos herramientas internas para organizar información, controlar operaciones y tomar mejores decisiones.",
                "serviceBackoffice.hero.alt": "Centro de control digital para datos y operaciones internas",
                "serviceBackoffice.solve.title": "Operaciones que nadie puede ver completas.",
                "serviceBackoffice.solve.description": "Centralizamos datos, estados y tareas para que el equipo sepa qué está pasando, qué falta y dónde necesita intervenir.",
                "serviceBackoffice.forWho.title": "Equipos que necesitan más control sin sumar burocracia.",
                "serviceBackoffice.forWho.description": "PyMEs, comercios y áreas administrativas que coordinan clientes, pedidos, casos, movimientos o indicadores desde varias herramientas.",
                "serviceBackoffice.includes.title": "Una herramienta interna adaptada al negocio.",
                "serviceBackoffice.includes.item1": "Panel central de operaciones",
                "serviceBackoffice.includes.item2": "Altas, bajas y edición de registros",
                "serviceBackoffice.includes.item3": "Filtros, búsquedas y estados",
                "serviceBackoffice.includes.item4": "Roles y permisos de acceso",
                "serviceBackoffice.includes.item5": "Indicadores y reportes básicos",
                "serviceBackoffice.includes.item6": "Historial y trazabilidad",
                "serviceBackoffice.result.eyebrow": "Resultado",
                "serviceBackoffice.result.title": "Decisiones con mejor información.",
                "serviceBackoffice.result.description": "La operación deja de depender de archivos personales o memoria informal y pasa a tener una fuente común, ordenada y consultable.",
                "serviceBackoffice.examples.title": "Herramientas internas",
                "serviceBackoffice.examples.card1.title": "Seguimiento operativo",
                "serviceBackoffice.examples.card1.description": "Casos, pedidos o tareas con responsables, fechas, estados e historial de cambios.",
                "serviceBackoffice.examples.card2.title": "Gestión de clientes",
                "serviceBackoffice.examples.card2.description": "Información, contactos, actividad y documentación reunidos en un mismo lugar.",
                "serviceBackoffice.examples.card3.title": "Paneles de control",
                "serviceBackoffice.examples.card3.description": "Indicadores claros para observar volumen, tiempos, pendientes y evolución de la operación.",
                "serviceBackoffice.process.title": "Construido alrededor del equipo",
                "serviceBackoffice.process.step1.title": "Diagnóstico",
                "serviceBackoffice.process.step1.description": "Entendemos datos, usuarios y decisiones importantes.",
                "serviceBackoffice.process.step2.title": "Modelo",
                "serviceBackoffice.process.step2.description": "Definimos la estructura y las reglas de operación.",
                "serviceBackoffice.process.step3.title": "Desarrollo",
                "serviceBackoffice.process.step3.description": "Creamos el panel por etapas y con casos reales.",
                "serviceBackoffice.process.step4.title": "Evolución",
                "serviceBackoffice.process.step4.description": "Medimos el uso y sumamos mejoras con criterio.",
                "serviceBackoffice.cta.eyebrow": "Más control, menos fricción",
                "serviceBackoffice.cta.description": "Contanos cómo organiza hoy su operación tu equipo y diseñamos una herramienta a la medida del trabajo real.",

                "contact.hero.eyebrow": "Ordenemos tu información",
                "contact.hero.title": "Hablemos de tu proyecto",
                "contact.hero.description": "Contanos qué proceso hoy te quita tiempo y buscamos una forma más simple de resolverlo.",
                "contact.note.title": "No venimos a venderte tecnología.",
                "contact.note.description": "Venimos a entender qué te está frenando, ordenar el problema y pensar una herramienta útil para tu realidad.",
                "contact.success.line1": '<i class="fa-solid fa-check" aria-hidden="true"></i> Consulta enviada.',
                "contact.success.line2": "Gracias por escribirnos.",
                "contact.success.line3": "Nos contactaremos a la brevedad.",
                "contact.formIntro.eyebrow": "Contanos qué te está frenando",
                "contact.formIntro.title": "Busquemos una solución útil",
                "contact.form.nameLabel": "Nombre y apellido *",
                "contact.form.phoneLabel": "Teléfono *",
                "contact.form.emailLabel": "Correo electrónico *",
                "contact.form.topicLabel": "Tipo de consulta *",
                "contact.form.topicPlaceholder": "Elegí una opción",
                "contact.form.topicAutomation": "Automatización de procesos",
                "contact.form.topicBackoffice": "Herramientas de Back Office",
                "contact.form.topicDigitalization": "Digitalización de información",
                "contact.form.topicWeb": "Sitio web o presencia digital",
                "contact.form.topicGuidance": "No estoy seguro, necesito asesoramiento",
                "contact.form.companyLabel": "Empresa o negocio",
                "contact.form.messageLabel": "Mensaje *",
                "contact.form.messagePlaceholder": "Contanos qué necesitás o qué problema querés resolver.",
                "contact.form.submit": "Enviar consulta",
                "contact.side.eyebrow": "Cómo pensamos",
                "contact.side.title": "No vendemos cajas.",
                "contact.side.description": "FreToKa entiende problemas, simplifica procesos y construye herramientas útiles para que tu equipo trabaje mejor.",
                "contact.side.card1.title": "Ordenamos primero",
                "contact.side.card1.description": "Antes de construir, entendemos cómo circula la información y dónde aparece la fricción.",
                "contact.side.card2.title": "Automatizamos con criterio",
                "contact.side.card2.description": "No todo necesita una plataforma gigante. A veces alcanza con un sistema claro y bien pensado.",
                "contact.side.card3.title": "Construimos herramientas útiles",
                "contact.side.card3.description": "Lo importante no es la tecnología en sí, sino que te ayude a trabajar mejor todos los días."
            }
        },
        en: {
            meta: {
                home: {
                    title: "FreToKa Lab | Small Lab, Big Solutions",
                    description: "FreToKa Lab builds web, digitalization, automation, and back-office solutions for SMBs and professionals."
                },
                "service-web": {
                    title: "Web Design | FreToKa Lab",
                    description: "Professional web design by FreToKa Lab for brands, professionals, and growing businesses."
                },
                "service-digitalization": {
                    title: "Digitalization | FreToKa Lab",
                    description: "We turn spreadsheets, forms, and manual workflows into clearer digital tools."
                },
                "service-automation": {
                    title: "Automation | FreToKa Lab",
                    description: "Process automation, scheduling, reminders, and smarter workflows with FreToKa Lab."
                },
                "service-backoffice": {
                    title: "Back Office | FreToKa Lab",
                    description: "Internal tools to organize information, manage operations, and support better decisions."
                },
                contact: {
                    title: "Contact | FreToKa Lab",
                    description: "Tell us what is slowing you down and we will help shape a simpler, more useful solution."
                }
            },
            text: {
                "brand.ariaHome": "FreToKa Lab, home",
                "brand.ariaRoot": "FreToKa Lab, home",
                "nav.ariaPrimary": "Primary navigation",
                "language.ariaLabel": "Language selector",
                "nav.home": "Home",
                "nav.services": "Services",
                "nav.lab": "The Lab",
                "common.learnMore": "Learn more",
                "common.viewIncludes": "See what's included",
                "common.allServices": "All services",
                "common.whatWeSolve": "What we solve",
                "common.forWho": "Who it's for",
                "common.whatIncludes": "What's included",
                "common.useCases": "Use cases",
                "common.howWeWork": "How we work",
                "common.talkProject": "Let's talk about your project",
                "footer.tagline": "Simple digital solutions for real-world problems.",

                "home.hero.eyebrow": "Technology applied to your business",
                "home.hero.subtitle": "Small lab,<br>big solutions.",
                "home.hero.description": "We combine human judgment, automation, and AI to simplify processes and build useful tools for SMBs and professionals.",
                "home.hero.primaryCta": "Explore services",
                "home.hero.secondaryCta": "Enter the Lab",
                "home.services.eyebrow": "What we do",
                "home.services.title": "Services",
                "home.services.description": "Practical solutions to organize, modernize, and improve the day-to-day work of your business.",
                "home.cards.web.alt": "Web interfaces adapted to different devices",
                "home.cards.web.title": "Web Design",
                "home.cards.web.description": "Modern, clear, professional websites that showcase your brand, explain your services, and make it easy for clients to reach you.",
                "home.cards.digitalization.alt": "Documents turning into a digital workspace",
                "home.cards.digitalization.title": "Digitalization",
                "home.cards.digitalization.description": "We turn spreadsheets, forms, and manual processes into digital tools that are more organized, accessible, and easier to use.",
                "home.cards.automation.alt": "Automated workflow connected to scheduling and communication",
                "home.cards.automation.title": "Automation",
                "home.cards.automation.description": "We reduce repetitive work with simple workflows that save time, lower errors, and improve day-to-day operations. This includes automated scheduling, professional calendars, and reminders.",
                "home.cards.backoffice.alt": "Digital control center for operations and information",
                "home.cards.backoffice.title": "Back Office",
                "home.cards.backoffice.description": "We build internal tools to organize information, manage operations, and support better decisions.",
                "home.lab.eyebrow": "Our formula",
                "home.lab.title": "The Three Pillars",
                "home.lab.description": "Judgment, strategy, and technology working together as one lab.",
                "home.lab.fre.title": "Fede Montoro",
                "home.lab.fre.description": "Logic and human judgment. The developer who understands the underlying friction inside the business.",
                "home.lab.to.title": "Toto GPT",
                "home.lab.to.description": "Strategy and creative drive. Our instant conceptual consultant for high-impact thinking.",
                "home.lab.ka.title": "Kanon Gemini",
                "home.lab.ka.description": "Solid structure and heavyweight code. The technical engine behind the backend and your data processing.",

                "serviceWeb.breadcrumbCurrent": "Web Design",
                "serviceWeb.hero.eyebrow": "Clear, professional digital presence",
                "serviceWeb.hero.title": "Web <span>Design</span>",
                "serviceWeb.hero.description": "Modern, clear, professional websites that showcase your brand, explain your services, and make it easy for clients to contact you.",
                "serviceWeb.hero.alt": "Web interfaces adapted to desktops, tablets, and phones",
                "serviceWeb.solve.title": "A website that clearly explains what you do.",
                "serviceWeb.solve.description": "We organize your offer and turn it into a digital experience that is easy to understand, quick to explore, and ready to generate inquiries.",
                "serviceWeb.forWho.title": "For brands that need to look the part.",
                "serviceWeb.forWho.description": "Professionals, retailers, SMBs, studios, ventures, and teams looking to launch or refresh their online presence.",
                "serviceWeb.includes.title": "Everything you need to launch online.",
                "serviceWeb.includes.item1": "Content architecture",
                "serviceWeb.includes.item2": "Responsive visual design",
                "serviceWeb.includes.item3": "Website development",
                "serviceWeb.includes.item4": "Forms and contact flows",
                "serviceWeb.includes.item5": "Performance optimization",
                "serviceWeb.includes.item6": "Launch and go-live setup",
                "serviceWeb.approach.eyebrow": "Approach",
                "serviceWeb.approach.title": "Design with intention.",
                "serviceWeb.approach.description": "We do not add elements just because. Every section, line of copy, and call to action has a clear role in the user journey.",
                "serviceWeb.examples.title": "What we can build",
                "serviceWeb.examples.card1.title": "Corporate website",
                "serviceWeb.examples.card1.description": "A complete presentation of your company, services, differentiators, and contact options.",
                "serviceWeb.examples.card2.title": "Commercial landing page",
                "serviceWeb.examples.card2.description": "A page focused on a campaign, a specific service, or lead generation.",
                "serviceWeb.examples.card3.title": "Catalog or portfolio",
                "serviceWeb.examples.card3.description": "Products, work, or case studies presented through a clean and flexible visual structure.",
                "serviceWeb.process.title": "A simple process",
                "serviceWeb.process.step1.title": "Discovery",
                "serviceWeb.process.step1.description": "We understand your business, your goals, and the material already available.",
                "serviceWeb.process.step2.title": "Proposal",
                "serviceWeb.process.step2.description": "We define structure, scope, and visual direction.",
                "serviceWeb.process.step3.title": "Build",
                "serviceWeb.process.step3.description": "We design, develop, and review each screen.",
                "serviceWeb.process.step4.title": "Launch",
                "serviceWeb.process.step4.description": "We publish, test, and leave everything ready to use.",
                "serviceWeb.cta.eyebrow": "Your next website can start here",
                "serviceWeb.cta.description": "Tell us what you need and we will shape a clear proposal without unnecessary complexity.",

                "serviceDigitalization.breadcrumbCurrent": "Digitalization",
                "serviceDigitalization.hero.eyebrow": "Less paperwork, more clarity",
                "serviceDigitalization.hero.title": "Digitalization",
                "serviceDigitalization.hero.description": "We turn spreadsheets, forms, and manual processes into digital tools that are more organized, accessible, and easier to use.",
                "serviceDigitalization.hero.alt": "Paper documentation turning into digital information",
                "serviceDigitalization.solve.title": "Scattered information and hard-to-follow processes.",
                "serviceDigitalization.solve.description": "We replace duplicate records, loose files, and manual handoffs with centralized tools that make information easier to capture and retrieve.",
                "serviceDigitalization.forWho.title": "For teams that outgrew their tools.",
                "serviceDigitalization.forWho.description": "Retailers, offices, firms, and SMBs that still rely on paper, chat messages, isolated files, or spreadsheets that are hard to maintain.",
                "serviceDigitalization.includes.title": "From current process to usable tool.",
                "serviceDigitalization.includes.item1": "Current workflow assessment",
                "serviceDigitalization.includes.item2": "Digital form design",
                "serviceDigitalization.includes.item3": "Centralized records",
                "serviceDigitalization.includes.item4": "Search and filtering",
                "serviceDigitalization.includes.item5": "Role-based access",
                "serviceDigitalization.includes.item6": "Initial data migration",
                "serviceDigitalization.result.eyebrow": "Outcome",
                "serviceDigitalization.result.title": "Information where it belongs.",
                "serviceDigitalization.result.description": "Less time spent searching for data, fewer conflicting file versions, and a more reliable foundation for teamwork.",
                "serviceDigitalization.examples.title": "Processes we can organize",
                "serviceDigitalization.examples.card1.title": "Internal forms",
                "serviceDigitalization.examples.card1.description": "Registrations, requests, inspections, and reports submitted from any device.",
                "serviceDigitalization.examples.card2.title": "Operational records",
                "serviceDigitalization.examples.card2.description": "Track movements, inventory, tasks, or documentation with searchable history.",
                "serviceDigitalization.examples.card3.title": "Document management",
                "serviceDigitalization.examples.card3.description": "Files and data connected within one shared, clear, and accessible structure.",
                "serviceDigitalization.process.title": "Digitalize without overcomplicating",
                "serviceDigitalization.process.step1.title": "Mapping",
                "serviceDigitalization.process.step1.description": "We review how information moves today.",
                "serviceDigitalization.process.step2.title": "Simplification",
                "serviceDigitalization.process.step2.description": "We remove duplicate steps and define the ideal flow.",
                "serviceDigitalization.process.step3.title": "Implementation",
                "serviceDigitalization.process.step3.description": "We build the tool and migrate what is needed.",
                "serviceDigitalization.process.step4.title": "Adoption",
                "serviceDigitalization.process.step4.description": "We test with the team and adjust for real-world use.",
                "serviceDigitalization.cta.eyebrow": "Let's bring order to your information",
                "serviceDigitalization.cta.description": "Show us the process that is costing you time today and we will look for a simpler way to solve it.",

                "serviceAutomation.breadcrumbCurrent": "Automation",
                "serviceAutomation.hero.eyebrow": "Tasks that move on their own",
                "serviceAutomation.hero.title": "Automation",
                "serviceAutomation.hero.description": "We reduce repetitive work with simple workflows that save time, lower errors, and improve day-to-day operations. This includes automated scheduling, professional calendars, and reminders.",
                "serviceAutomation.hero.primaryCta": "Discover TurnIA",
                "serviceAutomation.hero.alt": "Automated system connected to scheduling, messages, and insights",
                "serviceAutomation.solve.title": "Repetitive work that eats up hours.",
                "serviceAutomation.solve.description": "We connect recurring steps, alerts, and actions so they happen at the right time without relying on someone to remember or repeat them manually.",
                "serviceAutomation.forWho.title": "For businesses with predictable tasks and heavy follow-up.",
                "serviceAutomation.forWho.description": "Professionals, retailers, service businesses, and admin teams that coordinate schedules, answer inquiries, or update information on a recurring basis.",
                "serviceAutomation.includes.title": "Workflows tailored to the real process.",
                "serviceAutomation.includes.item1": "Identification of repetitive tasks",
                "serviceAutomation.includes.item2": "Rules and triggers design",
                "serviceAutomation.includes.item3": "Notifications and reminders",
                "serviceAutomation.includes.item4": "Connections between tools",
                "serviceAutomation.includes.item5": "Action and status tracking",
                "serviceAutomation.includes.item6": "Testing and workflow refinements",
                "serviceAutomation.result.eyebrow": "Outcome",
                "serviceAutomation.result.title": "Less manual follow-up.",
                "serviceAutomation.result.description": "Your team gets time back, missed steps go down, and each case moves forward with clear rules and traceability.",
                "serviceAutomation.turnia.eyebrow": "Featured FreToKa Lab solution",
                "serviceAutomation.turnia.subtitle": "Smart scheduling and professional agenda management.",
                "serviceAutomation.turnia.description": "TurnIA is a FreToKa Lab solution built for professionals, retailers, and service businesses that need a simple, clear way to organize appointments, schedules, clients, and reminders.",
                "serviceAutomation.turnia.item1": "Online booking",
                "serviceAutomation.turnia.item2": "Availability management",
                "serviceAutomation.turnia.item3": "Automatic reminders",
                "serviceAutomation.turnia.item4": "Confirmations and cancellations",
                "serviceAutomation.turnia.item5": "Client history",
                "serviceAutomation.turnia.item6": "Roles and permissions",
                "serviceAutomation.turnia.item7": "Basic analytics",
                "serviceAutomation.examples.title": "What we can automate",
                "serviceAutomation.examples.card1.title": "Scheduling and agendas",
                "serviceAutomation.examples.card1.description": "Bookings, availability, confirmations, and reminders without constant manual coordination.",
                "serviceAutomation.examples.card2.title": "Communications",
                "serviceAutomation.examples.card2.description": "Automatic updates for inquiries, deadlines, status changes, or pending tasks.",
                "serviceAutomation.examples.card3.title": "Internal processes",
                "serviceAutomation.examples.card3.description": "Assignments, updates, and follow-ups connected inside a controlled workflow.",
                "serviceAutomation.process.title": "Automation with judgment",
                "serviceAutomation.process.step1.title": "Detection",
                "serviceAutomation.process.step1.description": "We identify where time is lost and errors repeat.",
                "serviceAutomation.process.step2.title": "Design",
                "serviceAutomation.process.step2.description": "We define rules, exceptions, and ownership.",
                "serviceAutomation.process.step3.title": "Testing",
                "serviceAutomation.process.step3.description": "We implement a controlled flow and measure how it performs.",
                "serviceAutomation.process.step4.title": "Refinement",
                "serviceAutomation.process.step4.description": "We refine the automation around real work conditions.",
                "serviceAutomation.cta.eyebrow": "Recover operational time",
                "serviceAutomation.cta.description": "Tell us which task repeats every day and we will evaluate whether it can become a smarter workflow.",

                "serviceBackoffice.breadcrumbCurrent": "Back Office",
                "serviceBackoffice.hero.eyebrow": "Control for day-to-day operations",
                "serviceBackoffice.hero.title": "Back<br><span>Office</span>",
                "serviceBackoffice.hero.description": "We build internal tools to organize information, manage operations, and support better decisions.",
                "serviceBackoffice.hero.alt": "Digital control center for internal data and operations",
                "serviceBackoffice.solve.title": "Operations no one can fully see.",
                "serviceBackoffice.solve.description": "We centralize data, statuses, and tasks so the team knows what is happening, what is pending, and where action is needed.",
                "serviceBackoffice.forWho.title": "For teams that need more control without more bureaucracy.",
                "serviceBackoffice.forWho.description": "SMBs, retailers, and administrative teams coordinating clients, orders, cases, movements, or indicators across multiple tools.",
                "serviceBackoffice.includes.title": "An internal tool adapted to the business.",
                "serviceBackoffice.includes.item1": "Central operations dashboard",
                "serviceBackoffice.includes.item2": "Create, update, and remove records",
                "serviceBackoffice.includes.item3": "Filters, search, and statuses",
                "serviceBackoffice.includes.item4": "Roles and access permissions",
                "serviceBackoffice.includes.item5": "Basic indicators and reporting",
                "serviceBackoffice.includes.item6": "History and traceability",
                "serviceBackoffice.result.eyebrow": "Outcome",
                "serviceBackoffice.result.title": "Better-informed decisions.",
                "serviceBackoffice.result.description": "Operations stop depending on personal files or informal memory and move to a shared, organized, searchable source of truth.",
                "serviceBackoffice.examples.title": "Internal tools",
                "serviceBackoffice.examples.card1.title": "Operational tracking",
                "serviceBackoffice.examples.card1.description": "Cases, orders, or tasks with owners, dates, statuses, and change history.",
                "serviceBackoffice.examples.card2.title": "Client management",
                "serviceBackoffice.examples.card2.description": "Information, contacts, activity, and documentation gathered in one place.",
                "serviceBackoffice.examples.card3.title": "Control dashboards",
                "serviceBackoffice.examples.card3.description": "Clear indicators to monitor volume, timing, pending work, and operational trends.",
                "serviceBackoffice.process.title": "Built around the team",
                "serviceBackoffice.process.step1.title": "Diagnosis",
                "serviceBackoffice.process.step1.description": "We understand the data, the users, and the decisions that matter.",
                "serviceBackoffice.process.step2.title": "Model",
                "serviceBackoffice.process.step2.description": "We define the structure and operating rules.",
                "serviceBackoffice.process.step3.title": "Development",
                "serviceBackoffice.process.step3.description": "We build the dashboard in stages using real cases.",
                "serviceBackoffice.process.step4.title": "Evolution",
                "serviceBackoffice.process.step4.description": "We measure usage and add improvements with intention.",
                "serviceBackoffice.cta.eyebrow": "More control, less friction",
                "serviceBackoffice.cta.description": "Tell us how your team organizes operations today and we will design a tool around the reality of the work.",

                "contact.hero.eyebrow": "Let's bring order to your information",
                "contact.hero.title": "Let's talk about your project",
                "contact.hero.description": "Tell us which process is taking too much time today and we will explore a simpler way to solve it.",
                "contact.note.title": "We are not here to sell you technology.",
                "contact.note.description": "We are here to understand what is slowing you down, define the problem clearly, and shape a tool that fits your reality.",
                "contact.success.line1": '<i class="fa-solid fa-check" aria-hidden="true"></i> Inquiry sent.',
                "contact.success.line2": "Thank you for reaching out.",
                "contact.success.line3": "We will be in touch shortly.",
                "contact.formIntro.eyebrow": "Tell us what is getting in the way",
                "contact.formIntro.title": "Let's find a useful solution",
                "contact.form.nameLabel": "Full name *",
                "contact.form.phoneLabel": "Phone *",
                "contact.form.emailLabel": "Email *",
                "contact.form.topicLabel": "Type of inquiry *",
                "contact.form.topicPlaceholder": "Choose an option",
                "contact.form.topicAutomation": "Process automation",
                "contact.form.topicBackoffice": "Back-office tools",
                "contact.form.topicDigitalization": "Information digitalization",
                "contact.form.topicWeb": "Website or digital presence",
                "contact.form.topicGuidance": "I'm not sure. I'd like some guidance.",
                "contact.form.companyLabel": "Company or business",
                "contact.form.messageLabel": "Message *",
                "contact.form.messagePlaceholder": "Tell us what you need or which problem you want to solve.",
                "contact.form.submit": "Send inquiry",
                "contact.side.eyebrow": "How we think",
                "contact.side.title": "We do not sell boxes.",
                "contact.side.description": "FreToKa understands problems, simplifies processes, and builds useful tools so your team can work better.",
                "contact.side.card1.title": "We organize first",
                "contact.side.card1.description": "Before building anything, we understand how information moves and where friction shows up.",
                "contact.side.card2.title": "We automate with judgment",
                "contact.side.card2.description": "Not everything needs a giant platform. Sometimes a clear, well-designed system is enough.",
                "contact.side.card3.title": "We build useful tools",
                "contact.side.card3.description": "What matters is not the technology itself, but whether it helps you work better every day."
            }
        }
    };

    const getDictionary = (lang) => translations[lang] || translations.es;

    const setDocumentMetadata = (lang) => {
        const dictionary = getDictionary(lang);
        const metadata = dictionary.meta[page];

        document.documentElement.lang = lang;

        if (metadata) {
            document.title = metadata.title;

            const metaDescription = document.querySelector('meta[name="description"]');

            if (metaDescription) {
                metaDescription.setAttribute("content", metadata.description);
            }
        }
    };

    const applyLocalizedValue = (element, value, useHtml = false) => {
        if (typeof value !== "string") {
            return;
        }

        if (useHtml) {
            element.innerHTML = value;
            return;
        }

        const icon = element.querySelector("i");

        if (icon) {
            element.innerHTML = `${value} ${icon.outerHTML}`;
            return;
        }

        element.textContent = value;
    };

    const applyLanguage = (lang) => {
        const dictionary = getDictionary(lang);
        const text = dictionary.text;

        document.querySelectorAll("[data-i18n]").forEach((element) => {
            const key = element.dataset.i18n;
            applyLocalizedValue(element, text[key]);
        });

        document.querySelectorAll("[data-i18n-html]").forEach((element) => {
            const key = element.dataset.i18nHtml;
            applyLocalizedValue(element, text[key], true);
        });

        document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
            const key = element.dataset.i18nPlaceholder;
            const value = text[key];

            if (typeof value === "string") {
                element.setAttribute("placeholder", value);
            }
        });

        document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
            const key = element.dataset.i18nAlt;
            const value = text[key];

            if (typeof value === "string") {
                element.setAttribute("alt", value);
            }
        });

        document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
            const key = element.dataset.i18nAriaLabel;
            const value = text[key];

            if (typeof value === "string") {
                element.setAttribute("aria-label", value);
            }
        });

        document.querySelectorAll("[data-lang-option]").forEach((button) => {
            button.classList.toggle("is-active", button.dataset.langOption === lang);
        });

        setDocumentMetadata(lang);
        localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
    };

    const savedLanguage = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    const initialLanguage = savedLanguage === "en" ? "en" : "es";

    document.querySelectorAll("[data-lang-option]").forEach((button) => {
        button.addEventListener("click", () => {
            const nextLanguage = button.dataset.langOption;

            if (!nextLanguage || nextLanguage === document.documentElement.lang) {
                return;
            }

            applyLanguage(nextLanguage);
        });
    });

    applyLanguage(initialLanguage);

    const heroSlides = Array.from(document.querySelectorAll(".hero-slide"));
    let activeHeroSlide = 0;

    if (heroSlides.length > 1) {
        const syncHeroSlides = (activeIndex) => {
            heroSlides.forEach((slide, index) => {
                const isActive = index === activeIndex;
                slide.classList.toggle("active", isActive);
                slide.style.opacity = isActive ? "1" : "0";
                slide.style.zIndex = isActive ? "1" : "0";
                slide.style.animation = isActive ? "hero-slide-drift 20s ease-in-out forwards" : "none";
            });
        };

        syncHeroSlides(activeHeroSlide);

        window.setInterval(() => {
            activeHeroSlide = (activeHeroSlide + 1) % heroSlides.length;
            syncHeroSlides(activeHeroSlide);
        }, 9000);
    }

    const contactSuccess = document.getElementById("contact-success");
    const contactTopic = document.getElementById("contact-topic");
    const contactNext = document.getElementById("contact-next");

    if (contactNext) {
        const nextUrl = new URL(window.location.href);
        nextUrl.searchParams.set("enviado", "1");
        nextUrl.hash = "contact-form";
        contactNext.value = nextUrl.toString();
    }

    if (contactTopic) {
        const currentParams = new URLSearchParams(window.location.search);
        const preselectedTopic = currentParams.get("consulta");

        if (preselectedTopic) {
            const matchingOption = Array.from(contactTopic.options).find((option) => option.value === preselectedTopic);

            if (matchingOption) {
                contactTopic.value = preselectedTopic;
            }
        }
    }

    if (contactSuccess) {
        const currentParams = new URLSearchParams(window.location.search);

        if (currentParams.get("enviado") === "1") {
            contactSuccess.hidden = false;
            contactSuccess.classList.add("is-visible");
        }
    }

    const navLinks = Array.from(document.querySelectorAll('nav a[href^="#"]'));
    const sections = navLinks
        .map((link) => document.querySelector(link.getAttribute("href")))
        .filter(Boolean);

    if (sections.length) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) {
                    return;
                }

                navLinks.forEach((link) => {
                    link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
                });
            });
        }, { rootMargin: "-35% 0px -55%" });

        sections.forEach((section) => observer.observe(section));
    }
});
