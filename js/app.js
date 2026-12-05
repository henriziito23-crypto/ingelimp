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
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=80",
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
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1400&q=80",
    tag: "Cumplimiento Legal",
    title: "Capacitación en Normativas ACESS y ARCSA",
    subtitle: "Entrenamiento técnico y acompañamiento preventivo para cumplimiento sanitario."
  },
  {
    image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1400&q=80",
    tag: "Talento Especializado",
    title: "Escuela de Formación de Técnicos",
    subtitle: "Formación profesional de técnicos en higiene ambiental y bioseguridad aplicada."
  },
  {
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=80",
    tag: "Innovación Digital",
    title: "Automatización Operativa",
    subtitle: "Softwares adaptados a la necesidad de tu empresa con trazabilidad en tiempo real.",
  },
  {
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1400&q=80",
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

// ================= 2. NAVEGACIÓN POR PESTAÑAS =================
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
    desc: "Control y monitoreo de la limpieza mediante tecnología de luminometría y mediciones de ATP, para verificar la eficacia de los procesos de limpieza y desinfección,.",
    auto: "Monitoreo ambiental y muestreo en tiempo real",
    trace: "Manual de Bioseguridad del MSP 2016 - Hospital of Infection"
  },
    
  capacitacion: {
    badge: "Capacitación en normativas ACCESS y ARCSA",
    desc: "Formación especializada en normativas sanitarias, protocolos de limpieza y desinfección, bioseguridad y requisitos establecidos por la autoridad sanitaria (ACESS), fortaleciendo el cumplimiento normativo y la calidad de los servicios.",
    auto: "Capacitaciones y evaluaciones de cumplimiento",
    trace: "Certificados, registros de asistencia y evidencias de capacitación"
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
    auto: "Diágnostico y planes de mejora",
    trace: "Informes técnicos, protocolos y recomendaciones"
  },
  }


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

// ================= 4. SERVICIOS Y MÉTODOS / PROCESOS =================
const SERVICES_DATA = [
  {
    id: "corp-oficinas",
    category: "corporativo",
    categoryLabel: "Corporativo & Oficinas",
    title: "Mantenimiento Integral Corporativo",
    protocol: "POE-CORP-01",
    dilution: "Amonio Cuaternario 5ta Gen (1:128) + Neutro pH 7",
    deliverable: "Bitácora diaria de áreas + Control de insumos",
    description: "Limpieza programada de oficinas, salas de directorio y baterías sanitarias sin interrumpir tu operación.",
    steps: [
      "Clasificación de superficies delicadas (madera, vidrio, acero, estaciones IT).",
      "Desinfección de puntos de alto contacto con microfibra codificada.",
      "Aspirado HEPA y mopeado húmedo con detergente neutro de secado rápido.",
      "Sanitización de baños y cafetería con registro en checklist."
    ]
  },
  {
    id: "clinico-bio",
    category: "clinico",
    categoryLabel: "Clínico & Bioseguridad",
    title: "Desinfección Clínica & Áreas Críticas",
    protocol: "POE-BIO-04",
    dilution: "Peróxido de Hidrógeno Acelerado / Ácido Peracético",
    deliverable: "Certificado de desinfección + Trazabilidad sanitaria",
    description: "Saneamiento especializado para clínicas, consultorios y laboratorios bajo normativa sanitaria.",
    steps: [
      "Aislamiento preventivo y colocación de EPP completo.",
      "Limpieza mecánica unidireccional (de lo más limpio a lo más contaminado).",
      "Aplicación de desinfectante hospitalario respetando tiempos de contacto.",
      "Nebulización fría ULV y verificación final con lista de chequeo."
    ]
  },
  {
    id: "industrial-bpm",
    category: "industrial",
    categoryLabel: "Industrial & BPM",
    title: "Saneamiento Industrial & Plantas BPM",
    protocol: "POE-IND-07",
    dilution: "Desengrasante Alcalino Grado Alimenticio + Sanitizante",
    deliverable: "Informe técnico POES + Fichas MSDS",
    description: "Limpieza técnica para plantas procesadoras, bodegas logísticas y cocinas industriales.",
    steps: [
      "Bloqueo seguro de equipos y remoción en seco de residuos.",
      "Espumado controlado con desengrasante alcalino calibrado.",
      "Hidrolavado a presión regulada y sanitización de superficies.",
      "Secado técnico y firma de conformidad con jefe de planta."
    ]
  },
  {
    id: "post-construccion",
    category: "postconstruccion",
    categoryLabel: "Post-Construcción",
    title: "Limpieza Fina Post-Construcción",
    protocol: "POE-OBRA-02",
    dilution: "Desincrustante ácido tamponado (1:20) + Neutralizador",
    deliverable: "Acta de entrega llave en mano por ambiente",
    description: "Eliminación técnica de polvo fino, restos de cemento, pintura y silicona sin rayar acabados.",
    steps: [
      "Aspirado industrial de polvo fino en techos, luminarias y rieles.",
      "Remoción controlada de cemento y pintura en vidrios y marcos.",
      "Lavado rotativo de pisos y neutralización inmediata del pH.",
      "Pulido final de griferías, espejos y fachadas."
    ]
  },
  {
    id: "pisos-fachadas",
    category: "pisos",
    categoryLabel: "Pisos & Fachadas",
    title: "Tratamiento de Pisos, Cristalizado & Vidrios",
    protocol: "POE-SUP-05",
    dilution: "Sellador polimérico alto tráfico / Agua desmineralizada",
    deliverable: "Recuperación de brillo y protección antideslizante",
    description: "Decapado, sellado, abrillantado de pisos duros y lavado técnico de fachadas acristaladas.",
    steps: [
      "Diagnóstico de porosidad y selección de discos abrasivos.",
      "Decapado profundo para retirar ceras antiguas o suciedad incrustada.",
      "Aplicación de sellador polimérico o cristalizado con máquina rotativa.",
      "Lavado de ventanales sin marcas calcáreas con pértigas."
    ]
  }
];

function renderServices(filter = "todos") {
  const grid = document.getElementById("services-grid");
  if (!grid) return;

  const list = filter === "todos" ? SERVICES_DATA : SERVICES_DATA.filter(s => s.category === filter);

  grid.innerHTML = list.map(s => `
    <article class="bg-white rounded-3xl border border-slate-200 hover:border-ingelimp-cobalt/50 shadow-sm hover:shadow-xl transition-all p-6 flex flex-col justify-between">
      <div>
        <div class="flex items-center justify-between gap-2 mb-3">
          <span class="text-[11px] font-bold uppercase text-ingelimp-cobalt bg-ingelimp-cobalt/10 px-3 py-1 rounded-full">${s.categoryLabel}</span>
          <span class="text-[11px] font-mono text-slate-400">${s.protocol}</span>
        </div>
        <h3 class="font-display text-lg font-extrabold text-ingelimp-navy mb-2">${s.title}</h3>
        <p class="text-xs text-slate-600 leading-relaxed mb-4">${s.description}</p>
        <div class="bg-ingelimp-slate rounded-2xl p-3.5 text-xs space-y-1.5 mb-5">
          <div><span class="text-slate-500 block">Dilución:</span><strong class="text-ingelimp-navy">${s.dilution}</strong></div>
          <div><span class="text-slate-500 block">Entregable:</span><span class="text-slate-700">${s.deliverable}</span></div>
        </div>
      </div>
      <div class="flex gap-2">
        <button type="button" onclick="openProtocolModal('${s.id}')" class="flex-1 bg-ingelimp-slate hover:bg-slate-200 text-ingelimp-navy font-bold text-xs py-2.5 rounded-xl">Ver Proceso</button>
        <button type="button" onclick="preselectServiceAndGo('${s.categoryLabel}')" class="flex-1 bg-ingelimp-cobalt hover:bg-ingelimp-navy text-white font-bold text-xs py-2.5 rounded-xl">Cotizar</button>
      </div>
    </article>
  `).join("");
}

function toggleAddProcessBox() {
  const box = document.getElementById("add-process-box");
  if (box) box.classList.toggle("hidden");
}

function addCustomProcess() {
  const title = document.getElementById("new-proc-title").value.trim();
  const dilution = document.getElementById("new-proc-dilution").value.trim() || "Dilución calibrada según ficha técnica";
  const category = document.getElementById("new-proc-cat").value;
  const stepsRaw = document.getElementById("new-proc-steps").value.trim();
  if (!title) return;

  const steps = stepsRaw ? stepsRaw.split(";").map(s => s.trim()).filter(Boolean) : ["Inspección inicial", "Aplicación de protocolo", "Verificación de calidad"];
  SERVICES_DATA.unshift({
    id: "custom-" + Date.now(),
    category,
    categoryLabel: category.toUpperCase(),
    title,
    protocol: "POE-CUSTOM",
    dilution,
    deliverable: "Checklist de verificación INGELIMP",
    description: "Procedimiento operativo personalizado cargado en el catálogo técnico.",
    steps
  });

  document.getElementById("new-proc-title").value = "";
  document.getElementById("new-proc-dilution").value = "";
  document.getElementById("new-proc-steps").value = "";
  toggleAddProcessBox();
  renderServices("todos");
}

function openProtocolModal(id) {
  const s = SERVICES_DATA.find(item => item.id === id);
  if (!s) return;
  document.getElementById("modal-badge").textContent = s.protocol;
  document.getElementById("modal-title").textContent = s.title;
  document.getElementById("modal-dilution").textContent = s.dilution;
  document.getElementById("modal-deliverable").textContent = s.deliverable;
  document.getElementById("modal-steps").innerHTML = s.steps.map((st, idx) => `
    <li class="flex items-start gap-3 bg-slate-50 p-3 rounded-xl border border-slate-100">
      <span class="w-6 h-6 rounded-lg bg-ingelimp-navy text-white font-bold text-xs flex items-center justify-center shrink-0">${idx + 1}</span>
      <span>${st}</span>
    </li>
  `).join("");
  document.getElementById("modal-quote-btn").onclick = () => {
    closeProtocolModal();
    preselectServiceAndGo(s.categoryLabel);
  };
  const modal = document.getElementById("protocol-modal");
  modal.classList.remove("hidden");
  modal.classList.add("flex");
}

function closeProtocolModal() {
  const modal = document.getElementById("protocol-modal");
  modal.classList.add("hidden");
  modal.classList.remove("flex");
}

// ================= 5. SIMULADOR TÉCNICO =================
let simState = { type: "Corporativo & Oficinas", area: 650, freq: "Diario", crit: "Alto Tráfico" };

function setSimOption(kind, value) {
  simState[kind] = value;
  const selector = kind === "freq" ? ".sim-freq-btn" : ".sim-crit-btn";
  document.querySelectorAll(selector).forEach(btn => {
    const active = btn.dataset.val === value;
    btn.classList.toggle("bg-ingelimp-cobalt", active);
    btn.classList.toggle("text-white", active);
    btn.classList.toggle("bg-ingelimp-slate", !active);
    btn.classList.toggle("text-slate-700", !active);
  });
  updateSimulator();
}

function updateSimulator() {
  const typeEl = document.getElementById("sim-type");
  const areaEl = document.getElementById("sim-area");
  if (!typeEl || !areaEl) return;

  simState.type = typeEl.value;
  simState.area = parseInt(areaEl.value, 10);
  document.getElementById("sim-area-val").textContent = simState.area.toLocaleString("es-EC");
  document.getElementById("sim-code").textContent = `REF-ING-${simState.area}`;

  let rate = 220;
  if (simState.type === "Clínico & Bioseguridad" || simState.crit === "Área Crítica-Estéril") rate = 130;
  else if (simState.type === "Post-Construcción") rate = 110;
  else if (simState.type === "Industrial & BPM") rate = 180;
  else if (simState.crit === "Alto Tráfico") rate = 190;

  const totalHours = simState.area / rate;
  const techs = Math.max(1, Math.min(12, Math.ceil(totalHours / 3.5)));
  const hours = Math.max(1.5, Math.round((totalHours / techs) * 2) / 2);

  document.getElementById("sim-res-staff").textContent = `${techs} ${techs === 1 ? "Técnico" : "Técnicos"}`;
  document.getElementById("sim-res-time").textContent = `${hours} Horas`;

  let proto = "Amonio Cuaternario 5ta Gen (1:128) + Neutro pH 7";
  let equip = "Dosificador calibrado + Aspiración HEPA + Código 4 colores";
  if (simState.type === "Clínico & Bioseguridad" || simState.crit === "Área Crítica-Estéril") {
    proto = "Desinfección Alto Nivel (Peróxido Acelerado) + ULV";
    equip = "Nebulizador ULV + Paños codificados + Bitácora sanitaria";
  } else if (simState.type === "Industrial & BPM") {
    proto = "Desengrasante Alcalino BPM + Sanitizante POES";
    equip = "Espumadora calibrada + Hidrolavadora + Fichas MSDS";
  } else if (simState.type === "Post-Construcción") {
    proto = "Desincrustante Tamponado (1:20) + Neutralización pH";
    equip = "Aspiradora polvo fino + Rotativa de pisos + Rasquetas";
  }
  document.getElementById("sim-res-protocol").textContent = proto;
  document.getElementById("sim-res-equip").textContent = equip;
}

function transferSimulatorToForm() {
  const details = `[Simulación INGELIMP]\n• Área: ${simState.area} m² | Frecuencia: ${simState.freq} | Criticidad: ${simState.crit}\n• Estimación: ${document.getElementById("sim-res-staff").textContent} (${document.getElementById("sim-res-time").textContent})\n• Protocolo: ${document.getElementById("sim-res-protocol").textContent}`;
  document.getElementById("lead-details").value = details;
  preselectServiceAndGo(simState.type);
}

function preselectServiceAndGo(serviceLabel) {
  const sel = document.getElementById("lead-service");
  if (sel) {
    for (let i = 0; i < sel.options.length; i++) {
      if (sel.options[i].value.toLowerCase().includes(serviceLabel.toLowerCase())) {
        sel.selectedIndex = i;
        break;
      }
    }
  }
  switchTab("contacto");
}

// ================= 6. FORMULARIO DE COTIZACIÓN (CONECTADO A SUPABASE + RESEND) =================
const SUPABASE_EDGE_URL = "https://darkylhmhzvdvfgpmkaj.supabase.co/functions/v1/bright-responder";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRhcmt5bGhtaHp2ZHZmZ3Bta2FqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY0MzgyNDcsImV4cCI6MjExMjAxNDI0N30.21nw2xrCh0-pXTF-8ulhzzQAS2trwNqO9hJOpHCmvsE";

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
  const company = document.getElementById("lead-company").value.trim();
  const phone = document.getElementById("lead-phone").value.trim();
  const email = document.getElementById("lead-email").value.trim();
  const service = document.getElementById("lead-service").value;
  const zone = document.getElementById("lead-zone").value;
  const details = document.getElementById("lead-details").value.trim() || "Requiere inspección técnica.";

  if (!name || !company || !phone || !email.includes("@")) {
    err.textContent = "Completa nombre, empresa, teléfono y un correo válido.";
    err.classList.remove("hidden");
    return;
  }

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
        email: email,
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
    const summary = `SOLICITUD INGELIMP (${ticket})\nContacto: ${name}\nEmpresa: ${company}\nTeléfono: ${phone}\nCorreo: ${email}\nServicio: ${service}\nZona: ${zone}\nDetalle:\n${details}`;

    document.getElementById("lead-ticket-id").textContent = ticket;
    document.getElementById("lead-summary-text").textContent = summary;
    document.getElementById("btn-mailto-lead").href = `mailto:cotizaciones@ingelimp.com?subject=${encodeURIComponent(`[Lead ${ticket}] ${company}`)}&body=${encodeURIComponent(summary)}`;
    document.getElementById("btn-whatsapp-lead").href = `https://wa.me/593999999999?text=${encodeURIComponent(summary)}`;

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

// ================= 7. DETALLE DE LOS 10 SERVICIOS EN INICIO (FOTO + TIRA) =================
const HOME_SERVICES_DETAIL = [
  {
    num: "01",
    tag: "Control Sanitario",
    title: "Registro y Monitoreo Ambiental (Hospitalario y Alimenticio)",
    image: "https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=1000&q=80",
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
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1000&q=80",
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
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1000&q=80",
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
    image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1000&q=80",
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
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=80",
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
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1000&q=80",
    desc: "Resolvemos los retos más exigentes con maquinaria profesional y personal certificado, recuperando superficies y dejando tus proyectos listos para estrenar.",
    bullets: [
      "Trabajos en alturas y espacios confinados bajo normas SST.",
      "Decapados, recubrimientos, sellados y tratamientos de pisos.",
      "Limpieza fina post-construcción con entrega llave en mano."
    ]
  },
  {
    num: "07",
    tag: "Cumplimiento Legal",
    title: "Capacitación en Normativas ACESS y ARCSA",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1000&q=80",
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
    image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1000&q=80",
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
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80",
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
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1000&q=80",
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
        <!-- Foto con altura controlada para evitar huecos blancos -->
        <div class="lg:col-span-5 relative h-56 sm:h-64 lg:h-[300px] overflow-hidden ${isReversed ? "lg:order-2" : ""}">
          <img src="${item.image}" alt="${item.title}" class="w-full h-full object-cover object-center" />
          <div class="absolute top-4 left-4 flex items-center gap-2">
            <span class="bg-ingelimp-navy/90 backdrop-blur text-white font-mono text-xs font-extrabold px-3 py-1 rounded-full">${item.num}</span>
            <span class="bg-ingelimp-cobalt/95 backdrop-blur text-white text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">${item.tag}</span>
          </div>
        </div>

        <!-- Tira de detalle compacta -->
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
            <button type="button" onclick="quoteSpecificService('${item.title.replace(/'/g, "\\'")}')" class="bg-ingelimp-cobalt hover:bg-ingelimp-navy text-white text-xs sm:text-sm font-bold px-5 py-2.5 rounded-xl shadow-sm transition-all">
              Cotizar este servicio →
            </button>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

function quoteSpecificService(serviceTitle) {
  const detailsBox = document.getElementById("lead-details");
  if (detailsBox) {
    detailsBox.value = `Interés en el servicio: ${serviceTitle}\nÁrea aproximada (m²) / detalles: `;
  }
  preselectServiceAndGo(serviceTitle);
}

// ================= 8. INICIALIZACIÓN =================
document.addEventListener("DOMContentLoaded", () => {
  initSlider();
  renderHomeServicesDetail();
  renderServices("todos");
  updateSimulator();

  const mobileBtn = document.getElementById("mobile-menu-btn");
  if (mobileBtn) {
    mobileBtn.addEventListener("click", () => {
      document.getElementById("mobile-menu").classList.toggle("hidden");
    });
  }

  document.querySelectorAll(".filter-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".filter-tab").forEach(t => {
        t.className = "filter-tab bg-ingelimp-slate text-slate-700 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold";
      });
      tab.className = "filter-tab active bg-ingelimp-navy text-white px-4 py-2 rounded-xl text-xs sm:text-sm font-bold";
      renderServices(tab.dataset.filter);
    });
  });
});