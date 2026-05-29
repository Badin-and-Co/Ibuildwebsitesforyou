const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const year = document.getElementById("year");
const form = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");
const serviceSelect = document.getElementById("serviceSelect");
const requestButtons = document.querySelectorAll("[data-service]");
const langButtons = document.querySelectorAll("[data-lang]");
const previewButtons = document.querySelectorAll(".preview-btn");
const previewModal = document.getElementById("previewModal");
const previewFrame = document.getElementById("previewFrame");
const closePreviewButtons = document.querySelectorAll("[data-close-preview]");

const translations = {
  en: {
    navServices: "Services", navProcess: "Process", navPricing: "Pricing", navDemos: "Demos", navProjects: "Projects", navContact: "Contact",
    heroEyebrow: "Simple • Elegant • Informational Websites",
    heroTitle: "Professional websites for businesses, brands, and personal projects.",
    heroText: "I create clean informational websites without databases. You choose the pages you need, and I help bring your idea to life with a polished, easy-to-use design.",
    bookConsultation: "Book a Consultation", viewServices: "View Services",
    starter: "Website Starter", starterTitle: "Custom design proposal included",
    starterText: "We talk about your vision, your goals, and the style you want. Then I propose how your website could look before moving forward.",
    offerEyebrow: "What I offer", offerTitle: "Websites that look professional without being complicated.",
    offerText: "Perfect for small businesses, real estate professionals, service providers, events, personal brands, portfolios, and simple online information pages.",
    service1Title: "Informational Websites", service1Text: "Clean websites with sections like Home, About, Services, Gallery, FAQs, and Contact. No database required.",
    service2Title: "Pay Per Page", service2Text: "You only pay for the pages you need. Simple, flexible, and easy to understand.",
    service3Title: "Domain Assistance", service3Text: "I can investigate domain options for you. You decide if you want to purchase one, and I can help set it up.",
    service4Title: "Maintenance Options", service4Text: "No monthly fee unless changes are needed, or choose a monthly plan for unlimited website changes.",
    service5Title: "Personalized Invitations", service5Text: "Custom digital invitations for weddings, events, and special celebrations with a beautiful preview link guests can open online.", previewInvitation: "Preview Invitation Demo",
    processEyebrow: "How it works", processTitle: "From idea to website in a clear step-by-step process.",
    step1Title: "Consultation", step1Text: "We talk about what you want, your style, your business, and what pages you need.",
    step2Title: "Website Idea Proposal", step2Text: "I propose a website direction, layout, colors, and structure based on your goals.",
    step3Title: "Design & Build", step3Text: "Once approved, I create your website pages and make sure they look good on desktop and phone.",
    step4Title: "Launch Support", step4Text: "If you want a domain, I help with setup after you approve and purchase it.",
    pricingEyebrow: "Service options", pricingTitle: "Flexible website services made for your needs.",
    price1Title: "First Consultation", startingFee: "Starting Fee", price1Text: "Includes a conversation about your website goals and a proposed design direction.",
    mostPopular: "Most Popular", price2Title: "Website Pages", perPage: "Per Page", price2Text: "Pay based on the number of pages your website needs, such as Home, About, Services, or Contact.",
    price3Title: "Maintenance", flexible: "Flexible", price3Text: "No charge unless edits are needed, or select a monthly fee for unlimited changes.",
    requestInfo: "Request Info",
    demosEyebrow: "Demo previews", demosTitle: "Preview what your online experience could look like.", demosText: "Visitors can open a live preview, then close it with the X to keep exploring your services.",
    demoWebsiteTitle: "Website Demo", demoWebsiteText: "A preview area for a business or service website. Add your live website demo link here when ready.",
    demoInvitationTitle: "Personalized Digital Invitation Demo", demoInvitationText: "See how a personalized invitation can open beautifully online for guests.", viewInvitationDemo: "View Invitation Demo",
    projectsEyebrow: "Projects", projectsTitle: "Website project examples coming soon.", projectsText: "These cards are ready for your future project links so people can preview real websites when you add them.",
    comingSoon: "Coming Soon", viewPreview: "View Preview", comingSoonBtn: "Coming Soon",
    project1Title: "Business Website", project1Text: "A clean site for a small business with services, about, and contact sections.",
    project2Title: "Real Estate Website", project2Text: "A simple promotional website for listings, open houses, and agent information.",
    project3Title: "Restaurant Website", project3Text: "A stylish informational website for menus, hours, location, and contact.",
    project4Title: "Personal Brand Website", project4Text: "A polished online presence for portfolios, services, and personal projects.",
    domainEyebrow: "Domain support", domainTitle: "Need a website name?", domainText: "I can research domain options for your business. You decide whether to purchase the domain, and I can help connect it to your website.", askDomains: "Ask About Domains",
    contactEyebrow: "Let’s start", contactTitle: "Ready to create your website?", contactText: "Send your information and the type of website you need. I’ll get back to you to schedule your first consultation.",
    labelName: "Name", namePlaceholder: "Your name", labelEmail: "Email", labelService: "Service Interested In", labelMessage: "Tell me about your website idea",
    messagePlaceholder: "Example: I need a website for my business with Home, Services, Gallery, and Contact pages.",
    sendRequest: "Send Request", footer: "TB Websites. Custom informational websites.",
    optConsultation: "First Consultation", optPages: "Website Pages", optDomain: "Domain Assistance", optMaintenance: "Maintenance Plan", optInvitations: "Personalized Invitations",
    sending: "Sending your request...", success: name => `Thank you, ${name}! Your request has been sent successfully.`, error: "Something went wrong. Please try again or contact me directly.", offline: "Unable to send right now. Please check your connection and try again."
  },
  es: {
    navServices: "Servicios", navProcess: "Proceso", navPricing: "Precios", navDemos: "Demos", navProjects: "Proyectos", navContact: "Contacto",
    heroEyebrow: "Páginas informativas • Elegantes • Profesionales",
    heroTitle: "Páginas web profesionales para negocios, marcas y proyectos personales.",
    heroText: "Creo páginas web informativas sin base de datos. Tú eliges las páginas que necesitas y yo te ayudo a convertir tu idea en un diseño limpio, moderno y fácil de usar.",
    bookConsultation: "Agendar Consulta", viewServices: "Ver Servicios",
    starter: "Inicio de Página Web", starterTitle: "Propuesta de diseño incluida",
    starterText: "Hablamos sobre tu visión, tus metas y el estilo que deseas. Después te propongo cómo podría verse tu página antes de avanzar.",
    offerEyebrow: "Lo que ofrezco", offerTitle: "Páginas web profesionales sin complicaciones.",
    offerText: "Ideal para pequeños negocios, agentes de bienes raíces, proveedores de servicios, eventos, marcas personales, portafolios y páginas informativas simples.",
    service1Title: "Páginas Informativas", service1Text: "Páginas limpias con secciones como Inicio, Acerca de, Servicios, Galería, Preguntas Frecuentes y Contacto. Sin base de datos.",
    service2Title: "Pago Por Página", service2Text: "Solo pagas por las páginas que necesitas. Simple, flexible y fácil de entender.",
    service3Title: "Ayuda con Dominio", service3Text: "Puedo investigar opciones de dominio para ti. Tú decides si quieres comprar uno y yo puedo ayudarte a configurarlo.",
    service4Title: "Opciones de Mantenimiento", service4Text: "Sin cuota mensual a menos que se necesiten cambios, o puedes elegir un plan mensual con cambios ilimitados.",
    service5Title: "Invitaciones Personalizadas", service5Text: "Invitaciones digitales para bodas, eventos y celebraciones especiales con un link de vista previa que los invitados pueden abrir en línea.", previewInvitation: "Ver Demo de Invitación",
    processEyebrow: "Cómo funciona", processTitle: "De la idea a la página web con un proceso claro.",
    step1Title: "Consulta", step1Text: "Hablamos sobre lo que quieres, tu estilo, tu negocio y las páginas que necesitas.",
    step2Title: "Propuesta de Idea", step2Text: "Te propongo una dirección de diseño, estructura, colores y secciones según tus metas.",
    step3Title: "Diseño y Creación", step3Text: "Cuando apruebas la idea, creo tus páginas y me aseguro de que se vean bien en computadora y celular.",
    step4Title: "Apoyo para Lanzamiento", step4Text: "Si quieres un dominio, te ayudo con la configuración después de que lo apruebes y lo compres.",
    pricingEyebrow: "Opciones de servicio", pricingTitle: "Servicios flexibles según lo que necesitas.",
    price1Title: "Primera Consulta", startingFee: "Costo Inicial", price1Text: "Incluye una conversación sobre tus metas y una propuesta de dirección para el diseño.",
    mostPopular: "Más Popular", price2Title: "Páginas Web", perPage: "Por Página", price2Text: "Pagas según la cantidad de páginas que necesites, como Inicio, Acerca de, Servicios o Contacto.",
    price3Title: "Mantenimiento", flexible: "Flexible", price3Text: "Sin costo mensual a menos que necesites cambios, o elige una mensualidad para cambios ilimitados.",
    requestInfo: "Pedir Información",
    demosEyebrow: "Demos", demosTitle: "Muestra cómo podría verse tu experiencia online.", demosText: "Los visitantes pueden abrir una vista previa y cerrarla con la X para seguir viendo tus servicios.",
    demoWebsiteTitle: "Demo de Página Web", demoWebsiteText: "Área de vista previa para una página de negocio o servicio. Agrega aquí tu link cuando esté listo.",
    demoInvitationTitle: "Demo de Invitación Digital Personalizada", demoInvitationText: "Mira cómo una invitación personalizada puede abrirse de forma elegante para los invitados.", viewInvitationDemo: "Ver Demo de Invitación",
    projectsEyebrow: "Proyectos", projectsTitle: "Ejemplos de páginas web próximamente.", projectsText: "Estas tarjetas están listas para tus futuros links de proyectos para que las personas puedan ver páginas reales cuando los agregues.",
    comingSoon: "Próximamente", viewPreview: "Ver Vista Previa", comingSoonBtn: "Próximamente",
    project1Title: "Página de Negocio", project1Text: "Una página limpia para negocios pequeños con servicios, acerca de y contacto.",
    project2Title: "Página de Bienes Raíces", project2Text: "Una página promocional simple para propiedades, open houses e información del agente.",
    project3Title: "Página de Restaurante", project3Text: "Una página informativa elegante para menú, horarios, ubicación y contacto.",
    project4Title: "Página de Marca Personal", project4Text: "Una presencia online profesional para portafolios, servicios y proyectos personales.",
    domainEyebrow: "Soporte de dominio", domainTitle: "¿Necesitas nombre para tu web?", domainText: "Puedo investigar dominios disponibles para tu negocio. Tú decides si quieres comprarlo y yo puedo ayudarte a conectarlo a tu página.", askDomains: "Preguntar por Dominios",
    contactEyebrow: "Empecemos", contactTitle: "¿Lista para crear tu página web?", contactText: "Envíame tu información y el tipo de página que necesitas. Te contactaré para coordinar tu primera consulta.",
    labelName: "Nombre", namePlaceholder: "Tu nombre", labelEmail: "Correo", labelService: "Servicio de interés", labelMessage: "Cuéntame sobre tu idea de página web",
    messagePlaceholder: "Ejemplo: Necesito una página para mi negocio con Inicio, Servicios, Galería y Contacto.",
    sendRequest: "Enviar Solicitud", footer: "TB Websites. Páginas web informativas personalizadas.",
    optConsultation: "Primera Consulta", optPages: "Páginas Web", optDomain: "Ayuda con Dominio", optMaintenance: "Plan de Mantenimiento", optInvitations: "Invitaciones Personalizadas",
    sending: "Enviando tu solicitud...", success: name => `¡Gracias, ${name}! Tu solicitud fue enviada correctamente.`, error: "Algo salió mal. Intenta de nuevo o contáctame directamente.", offline: "No se pudo enviar ahora. Revisa tu conexión e intenta de nuevo."
  }
};

let currentLang = localStorage.getItem("language") || "en";

year.textContent = new Date().getFullYear();

function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem("language", lang);
  document.documentElement.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    const value = translations[lang][key];
    if (typeof value === "string") element.textContent = value;
  });

  document.querySelectorAll("[data-placeholder-key]").forEach(element => {
    const key = element.dataset.placeholderKey;
    element.placeholder = translations[lang][key];
  });

  langButtons.forEach(button => {
    button.classList.toggle("active", button.dataset.lang === lang);
  });
}

langButtons.forEach(button => {
  button.addEventListener("click", () => setLanguage(button.dataset.lang));
});

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});

requestButtons.forEach(button => {
  button.addEventListener("click", () => {
    serviceSelect.value = button.dataset.service;
    document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
  });
});

previewButtons.forEach(button => {
  button.addEventListener("click", () => {
    const url = button.dataset.previewUrl;
    if (!url) return;
    previewFrame.src = url;
    previewModal.classList.add("active");
    previewModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  });
});

function closePreview() {
  previewModal.classList.remove("active");
  previewModal.setAttribute("aria-hidden", "true");
  previewFrame.src = "about:blank";
  document.body.style.overflow = "";
}

closePreviewButtons.forEach(button => {
  button.addEventListener("click", closePreview);
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && previewModal.classList.contains("active")) {
    closePreview();
  }
});

form.addEventListener("submit", async event => {
  event.preventDefault();

  const formData = new FormData(form);
  const name = formData.get("name");

  formMessage.textContent = translations[currentLang].sending;

  try {
    const response = await fetch(form.action, {
      method: form.method,
      body: formData,
      headers: { "Accept": "application/json" }
    });

    if (response.ok) {
      formMessage.textContent = translations[currentLang].success(name);
      form.reset();
    } else {
      formMessage.textContent = translations[currentLang].error;
    }
  } catch (error) {
    formMessage.textContent = translations[currentLang].offline;
  }
});

setLanguage(currentLang);
