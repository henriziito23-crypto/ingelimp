const BOT_CONFIG = {
  templatePath: "ingelimp-bot/html/ingelimp-bot.html",
  corporateEmail: "cotizaciones@ingelimp.ec",
  whatsappNumber: "593999999999", // Cambia por tu WhatsApp real
  webhookUrl: "" // Opcional: Formspree / Cloudflare Worker
};

const botState = {
  step: "IDLE",
  lead: { servicio: "", area: "", ciudad: "", contacto: "" }
};

let chatBox, chatBody, chipsBox, userInput;

// Inyecta automáticamente ingelimp-bot.html dentro del index.html
document.addEventListener("DOMContentLoaded", async () => {
  try {
    const res = await fetch(BOT_CONFIG.templatePath);
    if (!res.ok) throw new Error("No se pudo cargar el HTML del bot");
    const html = await res.text();

    let mount = document.getElementById("ingelimp-bot-root");
    if (!mount) {
      mount = document.createElement("div");
      mount.id = "ingelimp-bot-root";
      document.body.appendChild(mount);
    }
    mount.innerHTML = html;

    chatBox = document.getElementById("ingelimpChatBox");
    chatBody = document.getElementById("ingelimpChatBody");
    chipsBox = document.getElementById("ingelimpChips");
    userInput = document.getElementById("ingelimpInput");
  } catch (err) {
    console.error("Error cargando Ing. Bot:", err);
  }
});

function toggleIngelimpBot(force) {
  if (!chatBox) return;
  const isOpen = chatBox.style.display === "flex";
  const next = typeof force === "boolean" ? force : !isOpen;
  chatBox.style.display = next ? "flex" : "none";
  if (next && chatBody.children.length === 0) initBotGreeting();
  if (next) userInput.focus();
}

function openIngelimpBot() {
  toggleIngelimpBot(true);
}

function resetIngelimpBot() {
  botState.step = "IDLE";
  botState.lead = { servicio: "", area: "", ciudad: "", contacto: "" };
  chatBody.innerHTML = "";
  initBotGreeting();
}

function addBubble(html, sender = "bot") {
  const div = document.createElement("div");
  div.className = `bubble ${sender}`;
  div.innerHTML = html;
  chatBody.appendChild(div);
  chatBody.scrollTop = chatBody.scrollHeight;
}

function botReplyWithTyping(html, chips = []) {
  const typing = document.createElement("div");
  typing.className = "typing";
  typing.innerHTML = "<span></span><span></span><span></span>";
  chatBody.appendChild(typing);
  chatBody.scrollTop = chatBody.scrollHeight;
  chipsBox.innerHTML = "";

  setTimeout(() => {
    typing.remove();
    addBubble(html, "bot");
    renderChips(chips);
  }, 420);
}

function renderChips(chips) {
  chipsBox.innerHTML = "";
  chips.forEach(c => {
    const btn = document.createElement("button");
    btn.className = `chip-btn ${c.class || ""}`;
    btn.textContent = c.label;
    btn.onclick = () => processInput(c.value || c.label, c.action);
    chipsBox.appendChild(btn);
  });
}

function initBotGreeting() {
  botReplyWithTyping(
    "¡Hola! Soy el <strong>Asesor Técnico Virtual de INGELIMP</strong>.<br>Aplicamos ingeniería de diluciones y protocolos estandarizados para empresas, clínicas, industrias y obras.<br><br>¿Cómo te puedo ayudar hoy?",
    [
      { label: "📋 Cotizar un servicio", action: "START_QUOTE" },
      { label: "🧪 Nuestros servicios", action: "INFO_SERVICES" },
      { label: "📍 Zonas de cobertura", action: "INFO_ZONES" },
      { label: "💬 Ir a WhatsApp directo", action: "OPEN_WA", class: "wa" }
    ]
  );
}

function handleUserSend() {
  const txt = userInput.value.trim();
  if (!txt) return;
  userInput.value = "";
  processInput(txt, null);
}

function processInput(text, action) {
  addBubble(text, "user");

  if (action === "OPEN_WA") return openWhatsAppDirect();
  if (action === "SEND_EMAIL") return sendLeadToCorporateEmail();

  if (action === "START_QUOTE") {
    botState.step = "ASK_SERVICE";
    return botReplyWithTyping(
      "¡Excelente! Armemos tu requerimiento técnico en 4 pasos rápidos.<br><strong>1. ¿Qué tipo de servicio necesitas?</strong>",
      [
        { label: "Oficinas / Corporativo", value: "Limpieza Integral Corporativa y Oficinas" },
        { label: "Clínicas / Áreas Críticas", value: "Desinfección Clínica y Áreas Críticas" },
        { label: "Industrial / Plantas BPM", value: "Sanitización Industrial y Plantas BPM" },
        { label: "Post-Construcción", value: "Limpieza Post-Construcción y Entrega" },
        { label: "Pisos / Fachadas", value: "Tratamiento de Pisos, Vidrios y Fachadas" }
      ]
    );
  }

  if (action === "INFO_SERVICES") {
    return botReplyWithTyping(
      "En <strong>INGELIMP</strong> ejecutamos 5 líneas especializadas:<br>• <strong>Corporativo:</strong> Mantenimiento continuo con control QR.<br>• <strong>Clínico:</strong> Desinfección de alto nivel y código de colores.<br>• <strong>Industrial/BPM:</strong> Desengrasado y sanitización certificada.<br>• <strong>Post-Obra:</strong> Entrega fina con aspiración HEPA.<br>• <strong>Pisos y Vidrios:</strong> Decapado, sellado y altura.",
      [
        { label: "📋 Sí, cotizar ahora", action: "START_QUOTE" },
        { label: "💬 Consultar por WhatsApp", action: "OPEN_WA", class: "wa" }
      ]
    );
  }

  if (action === "INFO_ZONES") {
    return botReplyWithTyping(
      "Operamos con cuadrillas fijas y brigadas móviles en:<br><strong>Quito (Norte, Centro, Sur), Cumbayá, Tumbaco, Valle de los Chillos y Machachi</strong>.",
      [
        { label: "📋 Cotizar en mi zona", action: "START_QUOTE" },
        { label: "💬 Hablar por WhatsApp", action: "OPEN_WA", class: "wa" }
      ]
    );
  }

  if (botState.step === "ASK_SERVICE") {
    botState.lead.servicio = text;
    botState.step = "ASK_AREA";
    return botReplyWithTyping(
      `Perfecto: <strong>${text}</strong>.<br><strong>2. ¿Cuál es el área aproximada (en m²) y frecuencia?</strong>`,
      [
        { label: "200 m² • Diario", value: "200 m² • Contrato Diario" },
        { label: "500 m² • Interdiario", value: "500 m² • Frecuencia Interdiaria" },
        { label: "1,000+ m² • Proyecto", value: "1,000+ m² • Proyecto Especializado" }
      ]
    );
  }

  if (botState.step === "ASK_AREA") {
    botState.lead.area = text;
    botState.step = "ASK_CITY";
    const nums = text.match(/\d+/);
    const m2 = nums ? parseInt(nums[0], 10) : 400;
    const techs = Math.max(1, Math.ceil(m2 / 450));

    return botReplyWithTyping(
      `Estimamos una base operativa de <strong>${techs} técnico${techs > 1 ? "s" : ""} con supervisión y diluciones calibradas</strong>.<br><br><strong>3. ¿En qué sector o ciudad se ubica la instalación?</strong>`,
      [
        { label: "Quito Norte / Centro", value: "Quito Norte / Centro" },
        { label: "Cumbayá / Tumbaco", value: "Cumbayá / Tumbaco" },
        { label: "Valle de los Chillos / Machachi", value: "Valle de los Chillos / Machachi" }
      ]
    );
  }

  if (botState.step === "ASK_CITY") {
    botState.lead.ciudad = text;
    botState.step = "ASK_CONTACT";
    return botReplyWithTyping(
      "Último paso: indícame tu <strong>Nombre, Empresa y número de WhatsApp (o correo)</strong> para enviarte la cotización formal:"
    );
  }

  if (botState.step === "ASK_CONTACT") {
    botState.lead.contacto = text;
    botState.step = "DONE";
    const L = botState.lead;
    return botReplyWithTyping(
      `¡Listo! Ficha técnica preparada:
      <div class="lead-summary-card">
        <div><strong>Servicio:</strong> ${L.servicio}</div>
        <div><strong>Área/Frecuencia:</strong> ${L.area}</div>
        <div><strong>Ubicación:</strong> ${L.ciudad}</div>
        <div><strong>Contacto:</strong> ${L.contacto}</div>
      </div>
      Elige cómo enviarla ahora mismo:`,
      [
        { label: "💬 Enviar por WhatsApp", action: "OPEN_WA", class: "wa" },
        { label: "✉️ Enviar a cotizaciones@ingelimp.ec", action: "SEND_EMAIL" },
        { label: "↻ Nueva consulta", value: "Reiniciar" }
      ]
    );
  }

  const lower = text.toLowerCase();
  if (lower.includes("reiniciar")) {
    resetIngelimpBot();
  } else if (lower.includes("precio") || lower.includes("costo") || lower.includes("cotiz")) {
    processInput("Quiero cotizar un servicio", "START_QUOTE");
  } else if (lower.includes("whatsapp") || lower.includes("asesor")) {
    openWhatsAppDirect();
  } else if (lower.includes("quito") || lower.includes("zona") || lower.includes("cobertura")) {
    processInput("Zonas de cobertura", "INFO_ZONES");
  } else {
    botReplyWithTyping(
      "Para darte una respuesta precisa o armar tu propuesta técnica de <strong>INGELIMP</strong>, elige una opción:",
      [
        { label: "📋 Cotizar servicio", action: "START_QUOTE" },
        { label: "🧪 Ver servicios", action: "INFO_SERVICES" },
        { label: "💬 Ir a WhatsApp", action: "OPEN_WA", class: "wa" }
      ]
    );
  }
}

function openWhatsAppDirect() {
  const L = botState.lead;
  const msg = L.servicio
    ? `Hola INGELIMP, deseo cotizar:\n• Servicio: ${L.servicio}\n• Área/Frecuencia: ${L.area}\n• Zona: ${L.ciudad}\n• Contacto: ${L.contacto}`
    : `Hola INGELIMP (Ingeniería de Limpieza), vengo desde su página web y deseo información para cotizar un servicio.`;
  addBubble("Abriendo canal directo de <strong>WhatsApp Business</strong>...", "bot");
  window.open(`https://wa.me/${BOT_CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`, "_blank");
}

async function sendLeadToCorporateEmail() {
  const L = botState.lead;
  if (BOT_CONFIG.webhookUrl) {
    await fetch(BOT_CONFIG.webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ _subject: `[Bot INGELIMP] ${L.servicio}`, ...L })
    });
    return addBubble(`✅ Enviado automáticamente a <strong>${BOT_CONFIG.corporateEmail}</strong>.`, "bot");
  }
  const subject = encodeURIComponent(`[Lead Bot INGELIMP] ${L.servicio}`);
  const body = encodeURIComponent(
    `Lead capturado por Asesor Virtual INGELIMP:\n\nServicio: ${L.servicio}\nÁrea/Frecuencia: ${L.area}\nUbicación: ${L.ciudad}\nContacto: ${L.contacto}\n`
  );
  addBubble(`Preparando envío hacia <strong>${BOT_CONFIG.corporateEmail}</strong>...`, "bot");
  window.location.href = `mailto:${BOT_CONFIG.corporateEmail}?subject=${subject}&body=${body}`;
}