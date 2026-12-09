// ================= 1. FOTOS DEL CARRUSEL (10 SERVICIOS INGELIMP) =================
const SLIDER_PHOTOS = [
  {
    image: "img/monitoreo.png",
    tag: "Control Sanitario",
    title: "Registro y Monitoreo Ambiental",
    subtitle: "Monitoreo y control técnico especializado para los sectores Hospitalario y Alimenticio."
  },
  {
    image: "img/hospitlario.png",
    tag: "Bioseguridad",
    title: "Limpieza y Desinfección Hospitalaria",
    subtitle: "Protocolos de alto nivel para áreas críticas, semicríticas y no críticas."
  },
  {
    image: "img/industrial.png",
    tag: "Plantas y Bodegas",
    title: "Limpieza y Desinfección Industrial",
    subtitle: "Saneamiento de alto rendimiento adaptado a líneas de producción y centros logísticos."
  },
  {
    image: "img/alimenticio.png",
    tag: "Inocuidad BPM",
    title: "Limpieza y Desinfección Alimenticia",
    subtitle: "Estándares estrictos de inocuidad para plantas procesadoras y cocinas industriales."
  },
  {
    image: "img/comercial.png",
    tag: "Espacios Comerciales",
    title: "Limpieza y Desinfección Comercial",
    subtitle: "Mantenimiento continuo para oficinas, edificios corporativos e instituciones."
  },
  {
    image: "img/CISTERNAS.png",
    tag: "Operaciones Técnicas",
    title: "Limpiezas Especiales",
    subtitle: "Trabajos en alturas, sitios confinados, decapados, recubrimientos y tratamientos de piso."
  },
  {
    image: "img/auditorias.png",
    tag: "Cumplimiento Legal",
    title: "Capacitación en Normativas ACESS y ARCSA",
    subtitle: "Entrenamiento técnico y acompañamiento preventivo para cumplimiento sanitario."
  },
  {
    image: "img/capacitacion.png",
    tag: "Talento Especializado",
    title: "Escuela de Formación de Técnicos",
    subtitle: "Formación profesional de técnicos en higiene ambiental y bioseguridad aplicada."
  },
  {
    image: "img/calidad.png",
    tag: "Innovación Digital",
    title: "Automatización Operativa",
    subtitle: "Softwares adaptados a la necesidad de tu empresa con trazabilidad en tiempo real."
  },
  {
    image: "img/asesoria.png",
    tag: "Consultoría Especializada",
    title: "Asesoría Técnica en Limpieza y Desinfección",
    subtitle: "Diagnóstico integral, estandarización de procesos y optimización operativa."
  }
];

let currentSlide = 0;
let slideTimer;

function initSlider() {
  const slider = document.getElementById("hero-slider");
  const dots = document.getElementById("slider-dots");
  if (!slider || !dots) return;

  slider.innerHTML = SLIDER_PHOTOS.map((s, i) => `
    <div class="hero-slide ${i === 0 ? "active" : ""}">
      <img src="${s.image}" alt="${s.title}" class="w-full h-full object-cover" />
      <div class="absolute inset-0 bg-gradient-to-t from-ingelimp-navy/90 via-ingelimp-navy/45 to-transparent flex items-end p-6 sm:p-10">
        <div class="max-w-2xl text-white space-y-2">
          <span class="inline-block bg-ingelimp-cobalt text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">${s.tag}</span>
          <h2 class="font-display text-2xl sm:text-4xl font-extrabold leading-tight">${s.title}</h2>
          <p class="text-slate-200 text-xs sm:text-base">${s.subtitle}</p>
        </div>
      </div>
    </div>
  `).join("");

  dots.innerHTML = SLIDER_PHOTOS.map((_, i) => `
    <button type="button" onclick="goToSlide(${i})" class="slider-dot h-2.5 rounded-full transition-all ${i === 0 ? "w-8 bg-ingelimp-cyan" : "w-2.5 bg-white/50"}"></button>
  `).join("");

  startAutoSlide();
}

function goToSlide(index) {
  const slides = document.querySelectorAll(".hero-slide");
  const dots = document.querySelectorAll(".slider-dot");
  if (!slides.length) return;

  currentSlide = (index + SLIDER_PHOTOS.length) % SLIDER_PHOTOS.length;

  slides.forEach((el, i) => el.classList.toggle("active", i === currentSlide));
  dots.forEach((d, i) => {
    d.className = `slider-dot h-2.5 rounded-full transition-all ${i === currentSlide ? "w-8 bg-ingelimp-cyan" : "w-2.5 bg-white/50"}`;
  });
}

function moveSlide(step) {
  goToSlide(currentSlide + step);
  startAutoSlide();
}

function startAutoSlide() {
  clearInterval(slideTimer);
  slideTimer = setInterval(() => goToSlide(currentSlide + 1), 5000);
}

// ================= 2. NAVEGACIÓN POR PESTAÑAS Y PORTAFOLIO =================
function switchTab(tabId, closeMobile = false) {
  document.querySelectorAll(".tab-panel").forEach(p => p.classList.remove("active"));
  document.querySelectorAll(".main-tab").forEach(b => b.classList.remove("active"));

  const panel = document.getElementById(`tab-${tabId}`);
  const btn = document.querySelector(`.main-tab[data-tab="${tabId}"]`);
  if (panel) panel.classList.add("active");
  if (btn) btn.classList.add("active");

  if (closeMobile) {
    const mobileMenu = document.getElementById("mobile-menu");
    if (mobileMenu) mobileMenu.classList.add("hidden");
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function goToPortfolio(closeMobile = false) {
  document.querySelectorAll(".tab-panel").forEach(p => p.classList.remove("active"));
  document.querySelectorAll(".main-tab").forEach(b => b.classList.remove("active"));

  const panel = document.getElementById("tab-inicio");
  const btn = document.querySelector('.main-tab[data-tab="portafolio"]');
  if (panel) panel.classList.add("active");
  if (btn) btn.classList.add("active");

  if (closeMobile) {
    const mobileMenu = document.getElementById("mobile-menu");
    if (mobileMenu) mobileMenu.classList.add("hidden");
  }

  setTimeout(() => {
    const target = document.getElementById("portafolio-especializado");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, 60);
}

// ================= 3. ESCENARIOS CONTROL OPERATIVO =================
const HERO_SCENARIOS = {
  industrial: {
    badge: "Enfoque Industrial",
    desc: "Procesos modernos y eficientes, totalmente automatizados para garantizar una trazabilidad real en tu planta o bodega, formando aliados estratégicos de largo plazo.",
    auto: "Control digital por turno y línea",
    trace: "Cumplimiento BPM y auditorías"
  },
  hospitalario: {
    badge: "Enfoque Hospitalario",
    desc: "Procesos modernos y eficientes, totalmente automatizados para garantizar trazabilidad sanitaria y bioseguridad continua en cada área, siendo tu aliado estratégico.",
    auto: "Registro QR y monitoreo ambiental",
    trace: "Alineado a normativas ACESS"
  },
  comercial: {
    badge: "Enfoque Comercial",
    desc: "Procesos modernos y eficientes, totalmente automatizados para asegurar espacios impecables y trazabilidad en tiempo real, formando aliados estratégicos para tu marca.",
    auto: "Supervisión digital en vivo",
    trace: "Indicadores de calidad y SLA"
  },
  especiales: {
    badge: "Fin de Obra y Trabajos Especiales",
    desc: "Procesos modernos y eficientes para entregas llave en mano, alturas, sitios confinados y tratamiento de pisos, con trazabilidad documentada como aliado estratégico.",
    auto: "Bitácora fotográfica antes/después",
    trace: "Actas de entrega de respaldo del servicio"
  },
  registro: {
    badge: "Registro y monitoreo ambiental",
    desc: "Control y monitoreo de la limpieza mediante tecnología de luminometría y mediciones de ATP, para verificar la eficacia de los procesos de limpieza y desinfección.",
    auto: "Monitoreo ambiental y muestreo en tiempo real",
    trace: "Manual de Bioseguridad del MSP 2016"
  },
  capacitacion: {
    badge: "Capacitación en normativas ACESS y ARCSA",
    desc: "Formación especializada en normativas sanitarias, protocolos de limpieza y desinfección, bioseguridad y requisitos establecidos por la autoridad sanitaria (ACESS y ARCSA).",
    auto: "Capacitaciones y evaluaciones de cumplimiento",
    trace: "Certificados, registros de asistencia y evidencias"
  },
  formacion: {
    badge: "Formación profesional",
    desc: "Capacitación continua del personal en técnicas especializadas de limpieza, desinfección, bioseguridad, seguridad laboral y manejo adecuado de equipos y productos.",
    auto: "Programas de capacitación y evaluación",
    trace: "Certificados, registros y evidencias de formación"
  },
  alimentos: {
    badge: "Industria alimentaria",
    desc: "Protocolos especializados de limpieza y desinfección en instalaciones alimentarias, aplicando controles de higiene, prevención de contaminación cruzada y cumplimiento de normas de inocuidad.",
    auto: "Control y monitoreo mediante luminometría ATP",
    trace: "Registros de limpieza, desinfección y control de higiene"
  },
  automatizacion: {
    badge: "Automatización operativa",
    desc: "Digitalización y optimización de los procesos de limpieza mediante herramientas tecnológicas para gestionar personal, controlar actividades, registrar asistencias y supervisar operaciones en tiempo real.",
    auto: "Reportes digitales y seguimiento operativo",
    trace: "Registros de asistencia, fotografías y reportes de gestión"
  },
  asesoria: {
    badge: "Asesoría técnica",
    desc: "Acompañamiento especializado para diseñar, implementar y optimizar planes de limpieza y desinfección, establecer protocolos de trabajo y mejorar los estándares de higiene y seguridad.",
    auto: "Diagnóstico y planes de mejora",
    trace: "Informes técnicos, protocolos y recomendaciones"
  }
};

function setHeroScenario(key) {
  const d = HERO_SCENARIOS[key];
  if (!d) return;

  const badgeEl = document.getElementById("hs-badge");
  const descEl = document.getElementById("hs-desc");
  const autoEl = document.getElementById("hs-auto");
  const traceEl = document.getElementById("hs-trace");

  if (badgeEl) badgeEl.textContent = d.badge;
  if (descEl) descEl.textContent = d.desc;
  if (autoEl) autoEl.textContent = d.auto;
  if (traceEl) traceEl.textContent = d.trace;

  document.querySelectorAll(".hero-scen-btn").forEach(btn => {
    btn.className = btn.dataset.scenario === key
      ? "hero-scen-btn active bg-ingelimp-cobalt text-white text-xs font-bold py-2.5 px-3 rounded-xl text-left border border-ingelimp-cyan/40 transition-all"
      : "hero-scen-btn bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-bold py-2.5 px-3 rounded-xl text-left border border-white/10 transition-all";
  });
}

// ================= 4. PRESELECCIÓN DE SERVICIO =================
function preselectServiceAndGo(serviceValue) {
  const sel = document.getElementById("lead-service");
  if (sel && serviceValue) {
    const target = serviceValue.toLowerCase();
    for (let i = 0; i < sel.options.length; i++) {
      const optVal = sel.options[i].value.toLowerCase();
      const optTxt = sel.options[i].text.toLowerCase();
      if (optVal === target || optVal.includes(target) || target.includes(optVal) || optTxt.includes(target)) {
        sel.selectedIndex = i;
        break;
      }
    }
  }
  switchTab("contacto");
}

// ================= 5. FORMULARIO DE COTIZACIÓN (SUPABASE + RESEND + WHATSAPP) =================
const SUPABASE_EDGE_URL = "https://darkylhmhzvdvfgpmkaj.supabase.co/functions/v1/bright-responder";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRhcmt5bGhtaHp2ZHZmZ3Bta2FqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY0MzgyNDcsImV4cCI6MjExMjAxNDI0N30.21nw2xrCh0-pXTF-8ulhzzQAS2trwNqO9hJOpHCmvsE";
const INGELIMP_WHATSAPP = "593958606227";

function extraerMetros(texto) {
  if (!texto) return null;
  const match = texto.match(/(\d+(?:[.,]\d+)?)\s*m²/i);
  return match ? Number(match[1].replace(",", ".")) : null;
}

function extraerFrecuencia(texto) {
  if (!texto) return null;
  const match = texto.match(/Frecuencia:\s*([^|\n]+)/i);
  return match ? match[1].trim() : null;
}

async function handleLeadSubmit(e) {
  e.preventDefault();
  const err = document.getElementById("form-error-box");
  const btnSubmit = document.getElementById("btn-submit-lead");
  err.classList.add("hidden");

  const name = document.getElementById("lead-name").value.trim();
  const company = document.getElementById("lead-company").value.trim() || "Persona Natural / No especificada";
  const phone = document.getElementById("lead-phone").value.trim();
  const rawEmail = document.getElementById("lead-email").value.trim();
  const details = document.getElementById("lead-details").value.trim();

  if (!name || !phone || !details) {
    err.textContent = "Por favor ingresa tu nombre, teléfono y describe el servicio que necesitas.";
    err.classList.remove("hidden");
    return;
  }

  if (rawEmail && !rawEmail.includes("@")) {
    err.textContent = "El correo electrónico ingresado no es válido (o déjalo vacío si no dispones).";
    err.classList.remove("hidden");
    return;
  }

  const emailParaMostrar = rawEmail || "No proporcionado";
  const service = "Ver detalle del cliente";
  const zone = "Ver detalle del cliente";

  if (btnSubmit) {
    btnSubmit.disabled = true;
    btnSubmit.textContent = "Enviando solicitud...";
  }

  try {
    const response = await fetch(SUPABASE_EDGE_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${SUPABASE_ANON_KEY}`,
      },
      body: JSON.stringify({
        razon_social: company,
        ciudad: zone,
        nombre: name,
        email: rawEmail || null,
        telefono: phone,
        servicio_solicitado: service,
        metros_aprox: extraerMetros(details),
        frecuencia: extraerFrecuencia(details),
        mensaje: details,
      }),
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.error || "No se pudo registrar la solicitud.");
    }

   const ticket = data.codigo_cotizacion;

    if (typeof window.gtag === "function") {
      window.gtag("event", "conversion", {
        send_to: "AW-18616865823/Kgp4CKiJlcYdEJ-om61F"
      });
    }

    if (typeof window.fbq === "function") {
      window.fbq("track", "Lead", {
        content_name: "formulario_cotizacion",
        content_category: ticket || "cotizacion_ingelimp"
      });
    }

    const summary = `SOLICITUD INGELIMP (${ticket})\nContacto: ${name}\nEmpresa: ${company}\nTeléfono: ${phone}\nCorreo: ${emailParaMostrar}\nDetalle y Sector:\n${details}`;

    const mensajeWhatsApp = `Hola INGELIMP, acabo de registrar mi solicitud de cotización (${ticket}) en la web.\n\n*Nombre:* ${name}\n*Empresa:* ${company}\n*Teléfono:* ${phone}\n*Detalle:* ${details}\n\nQuedo atento a su respuesta.`;

    document.getElementById("lead-ticket-id").textContent = ticket;
    document.getElementById("lead-summary-text").textContent = summary;

    const btnMailto = document.getElementById("btn-mailto-lead");
    const btnWhatsapp = document.getElementById("btn-whatsapp-lead");

    if (btnMailto) {
      if (rawEmail) {
        btnMailto.classList.remove("hidden");
        btnMailto.href = `mailto:cotizaciones@ingelimp.com?subject=${encodeURIComponent(`[Lead ${ticket}] ${company}`)}&body=${encodeURIComponent(summary)}`;
      } else {
        btnMailto.classList.add("hidden");
      }
    }

    if (btnWhatsapp) {
      btnWhatsapp.textContent = "Confirmar por WhatsApp";
      btnWhatsapp.href = `https://wa.me/${INGELIMP_WHATSAPP}?text=${encodeURIComponent(mensajeWhatsApp)}`;
    }

    document.getElementById("lead-form").classList.add("hidden");
    document.getElementById("lead-confirmation").classList.remove("hidden");
  } catch (error) {
    err.textContent = "Hubo un problema al enviar. Intenta nuevamente o escríbenos a cotizaciones@ingelimp.com.";
    err.classList.remove("hidden");
    console.error("Error enviando cotización:", error);
  } finally {
    if (btnSubmit) {
      btnSubmit.disabled = false;
      btnSubmit.textContent = "Enviar Solicitud a cotizaciones@ingelimp.com";
    }
  }
}
function resetLeadForm() {
  document.getElementById("lead-form").reset();
  document.getElementById("lead-confirmation").classList.add("hidden");
  document.getElementById("lead-form").classList.remove("hidden");
}

// ================= 6. PORTAFOLIO ESPECIALIZADO (10 SERVICIOS EN INICIO) =================
const HOME_SERVICES_DETAIL = [
  {
    num: "01",
    tag: "Control Sanitario",
    title: "Registro y Monitoreo Ambiental (Hospitalario y Alimenticio)",
    formValue: "Registro y Monitoreo Ambiental",
    image: "img/monitoreo.png",
    desc: "Aplicamos control estadístico mediante técnicas de luminometría para validar el cumplimiento de estándares internacionales de RLU. Te ayudamos a disminuir el ATP en tus zonas de alto riesgo, transformando la limpieza en resultados medibles y confiables.",
    bullets: [
      "Control estadístico de RLU con luminometría de alta precisión.",
      "Reducción progresiva de carga orgánica (ATP) en puntos críticos.",
      "Reportes digitales trazables listos para auditorías sanitarias."
    ]
  },
  {
    num: "02",
    tag: "Bioseguridad",
    title: "Limpieza y Desinfección Hospitalaria",
    formValue: "Limpieza y desinfección Hospitalaria",
    image: "img/hospitlario.png",
    desc: "Cuidamos a tus pacientes y equipo médico con protocolos diferenciados para áreas críticas, semicríticas y no críticas, asegurando ambientes seguros y libres de contaminación cruzada.",
    bullets: [
      "Desinfección terminal y concurrente de alto nivel.",
      "Código estricto de colores y tiempos de contacto verificados.",
      "Operación alineada a normativas hospitalarias vigentes."
    ]
  },
  {
    num: "03",
    tag: "Plantas y Bodegas",
    title: "Limpieza y Desinfección Industrial",
    formValue: "Limpieza y desinfección Industrial",
    image: "img/industrial.png",
    desc: "Nos integramos al ritmo de tu planta de producción o centro logístico con procesos eficientes y seguros que mantienen tu infraestructura impecable sin frenar tu operación.",
    bullets: [
      "Desengrasado técnico y remoción de suciedad pesada.",
      "Personal entrenado con EPP completo y protocolos SST.",
      "Horarios y cuadrillas adaptados a tus turnos productivos."
    ]
  },
  {
    num: "04",
    tag: "Inocuidad BPM",
    title: "Limpieza y Desinfección Alimenticia",
    formValue: "Limpieza y desinfección Alimenticia",
    image: "img/alimenticio.png",
    desc: "Respaldamos la inocuidad de tus productos bajo Buenas Prácticas de Manufactura (BPM) y POES, cuidando cada línea de proceso, cocina industrial y cuarto frío.",
    bullets: [
      "Químicos grado alimenticio con registro sanitario y MSDS.",
      "Saneamiento profundo de superficies de contacto directo.",
      "Trazabilidad documental preparada para inspecciones ARCSA."
    ]
  },
  {
    num: "05",
    tag: "Espacios Comerciales",
    title: "Limpieza y Desinfección Comercial",
    formValue: "Limpieza y desinfección Comercial",
    image: "img/comercial.png",
    desc: "Mantenemos tus oficinas, edificios corporativos, instituciones educativas y locales comerciales con una imagen impecable que proyecta confianza a tus clientes y colaboradores.",
    bullets: [
      "Supervisión continua con control digital por turno.",
      "Cuidado especializado de mobiliario, vidrios y estaciones de trabajo.",
      "Cumplimiento garantizado de acuerdos de nivel de servicio (SLA)."
    ]
  },
  {
    num: "06",
    tag: "Operaciones Técnicas",
    title: "Limpiezas Especiales y Fin de Obra",
    formValue: "Limpiezas especiales (alturas, sitios confinados, lavados de piso)",
    image: "img/CISTERNAS.png",
    desc: "Resolvemos los retos más exigentes con maquinaria profesional y personal certificado, recuperando superficies y dejando tus proyectos listos para estrenar.",
    bullets: [
      "Trabajos en alturas y espacios confinados bajo normas SST.",
      "Decapados, recubrimientos, sellados y tratamientos de pisos.",
      "Limpieza fina post-construcción (fin de obra)."
    ]
  },
  {
    num: "07",
    tag: "Cumplimiento Legal",
    title: "Capacitación en Normativas ACESS y ARCSA",
    formValue: "Capacitación normativa ACESS y ARCSA",
    image: "img/auditorias.png",
    desc: "Preparamos a tu equipo con formación práctica y actualizada para superar auditorías sanitarias con total seguridad y respaldo técnico.",
    bullets: [
      "Acompañamiento práctico en requisitos ACESS y ARCSA.",
      "Manejo seguro de químicos, diluciones y gestión de desechos.",
      "Material técnico de soporte y certificados de participación."
    ]
  },
  {
    num: "08",
    tag: "Talento Especializado",
    title: "Escuela de Formación de Técnicos en Higiene Ambiental",
    formValue: "Capacitación para técnicos en limpieza",
    image: "img/capacitacion.png",
    desc: "Profesionalizamos el oficio de la limpieza formando operarios y supervisores con criterio técnico, bioseguridad aplicada y disciplina operativa.",
    bullets: [
      "Entrenamiento teórico y práctico directamente en campo.",
      "Dominio de maquinaria, dosificación y prevención de riesgos.",
      "Evaluación de competencias para elevar el estándar de tu personal."
    ]
  },
  {
    num: "09",
    tag: "Innovación Digital",
    title: "Automatización Operativa",
    formValue: "Automatización Operativa",
    image: "img/calidad.png",
    desc: "Diseñamos e implementamos softwares adaptados a la necesidad de tu empresa para que controles tu operación, trazabilidad y calidad en tiempo real desde cualquier dispositivo.",
    bullets: [
      "Control de ejecución por áreas mediante códigos QR.",
      "Dashboards de indicadores (KPIs), alertas y reportes automáticos.",
      "Herramientas digitales hechas a medida de tu flujo operativo."
    ]
  },
  {
    num: "10",
    tag: "Consultoría Estratégica",
    title: "Asesoría Técnica en Limpieza y Desinfección",
    formValue: "Asesoría Técnica en higiene ambiental",
    image: "img/asesoria.png",
    desc: "Te acompañamos como socio técnico para diagnosticar tu operación actual, estandarizar procedimientos y optimizar tus costos sin sacrificar calidad sanitaria.",
    bullets: [
      "Diseño de manuales operativos (POEs) y matrices de trabajo.",
      "Optimización de insumos, tiempos y dotación de personal.",
      "Acompañamiento continuo orientado a mejora medible."
    ]
  }
];

function renderHomeServicesDetail() {
  const container = document.getElementById("home-services-detail");
  if (!container) return;

  container.innerHTML = HOME_SERVICES_DETAIL.map((item, idx) => {
    const isReversed = idx % 2 !== 0;
    return `
      <article class="bg-white rounded-3xl overflow-hidden shadow-lg border border-slate-200/80 hover:border-ingelimp-cobalt/40 transition-all grid lg:grid-cols-12 items-stretch">
        <div class="lg:col-span-5 relative h-56 sm:h-64 lg:h-[300px] overflow-hidden ${isReversed ? "lg:order-2" : ""}">
          <img src="${item.image}" alt="${item.title}" class="w-full h-full object-cover object-center" />
          <div class="absolute top-4 left-4 flex items-center gap-2">
            <span class="bg-ingelimp-navy/90 backdrop-blur text-white font-mono text-xs font-extrabold px-3 py-1 rounded-full">${item.num}</span>
            <span class="bg-ingelimp-cobalt/95 backdrop-blur text-white text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">${item.tag}</span>
          </div>
        </div>

        <div class="lg:col-span-7 p-6 sm:p-7 flex flex-col justify-between gap-4 ${isReversed ? "lg:order-1" : ""}">
          <div class="space-y-2.5">
            <h3 class="font-display text-xl sm:text-2xl font-extrabold text-ingelimp-navy leading-snug">${item.title}</h3>
            <p class="text-slate-600 text-sm leading-relaxed">${item.desc}</p>
            <ul class="space-y-1.5 pt-1">
              ${item.bullets.map(b => `
                <li class="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 font-medium">
                  <span class="w-5 h-5 rounded-full bg-ingelimp-cobalt/10 text-ingelimp-cobalt font-extrabold text-[11px] flex items-center justify-center shrink-0 mt-0.5">✓</span>
                  <span>${b}</span>
                </li>
              `).join("")}
            </ul>
          </div>

          <div class="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <span class="text-xs font-semibold text-slate-400">Aliado estratégico INGELIMP</span>
            <button type="button" onclick="quoteSpecificService('${item.title.replace(/'/g, "\\'")}', '${item.formValue.replace(/'/g, "\\'")}')" class="bg-ingelimp-cobalt hover:bg-ingelimp-navy text-white text-xs sm:text-sm font-bold px-5 py-2.5 rounded-xl shadow-sm transition-all">
              Cotizar este servicio →
            </button>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

function quoteSpecificService(serviceTitle, formValue) {
  const detailsBox = document.getElementById("lead-details");
  if (detailsBox) {
    detailsBox.value = `Interés en el servicio: ${serviceTitle}\nÁrea aproximada (m²) / detalles: `;
  }
  preselectServiceAndGo(formValue || serviceTitle);
}

// ================= 7. INICIALIZACIÓN =================
document.addEventListener("DOMContentLoaded", () => {
  initSlider();
  renderHomeServicesDetail();

  const mobileBtn = document.getElementById("mobile-menu-btn");
  if (mobileBtn) {
    mobileBtn.addEventListener("click", () => {
      document.getElementById("mobile-menu").classList.toggle("hidden");
    });
  }
});