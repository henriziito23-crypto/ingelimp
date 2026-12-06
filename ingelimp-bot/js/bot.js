const BOT_CONFIG = {
  templatePath: "ingelimp-bot/html/ingelimp-bot.html",
  corporateEmail: "cotizaciones@ingelimp.com",
  whatsappNumber: "593963244022",
  supabaseEdgeUrl: "https://darkylhmhzvdvfgpmkaj.supabase.co/functions/v1/bright-responder",
  supabaseAnonKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRhcmt5bGhtaHp2ZHZmZ3Bta2FqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY0MzgyNDcsImV4cCI6MjExMjAxNDI0N30.21nw2xrCh0-pXTF-8ulhzzQAS2trwNqO9hJOpHCmvsE"
};

const botState = {
  step: "IDLE",
  lead: {
    servicio: "",
    area: "",
    ciudad: "",
    nombre: "",
    empresa: "",
    telefono: "",
    email: "",
    ticket: ""
  }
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
  botState.lead = {
    servicio: "",
    area: "",
    ciudad: "",
    nombre: "",
    empresa: "",
    telefono: "",
    email: "",
    ticket: ""
  };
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
    "¡Hola! Soy el <strong>Asesor Técnico Virtual de INGELIMP</strong>.<br>Unimos más de 8 años de experiencia con ingeniería aplicada a la limpieza, desinfección y trazabilidad.<br><br>¿Cómo te puedo ayudar hoy?",
    [
      { label: "📋 Cotizar un servicio", action: "START_QUOTE" },
      { label: "🧪 Nuestros 10 servicios", action: "INFO_SERVICES" },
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

function botExtraerMetros(texto) {
  if (!texto) return null;
  const match = texto.match(/(\d+(?:[.,]\d+)?)\s*m²?/i);
  return match ? Number(match[1].replace(",", ".")) : null;
}

function botExtraerFrecuencia(texto) {
  if (!texto) return null;
  const lower = texto.toLowerCase();
  if (lower.includes("diario")) return "Diario";
  if (lower.includes("interdiario")) return "Interdiario";
  if (lower.includes("semanal")) return "Semanal";
  if (lower.includes("puntual") || lower.includes("proyecto")) return "Puntual / Proyecto";
  return texto;
}

function processInput(text, action) {
  addBubble(text, "user");

  if (action === "OPEN_WA") return openWhatsAppDirect();
  if (action === "RETRY_SEND") return submitBotLeadToSupabase();

  if (action === "START_QUOTE") {
    botState.step = "ASK_SERVICE";
    return botReplyWithTyping(
      "¡Excelente! Armemos tu requerimiento técnico.<br><strong>1. ¿Cuál de nuestros 10 servicios necesitas?</strong>",
      [
        { label: "01. Monitoreo Ambiental (ATP)", value: "Registro y Monitoreo Ambiental" },
        { label: "02. Hospitalario", value: "Limpieza y desinfección Hospitalaria" },
        { label: "03. Industrial & BPM", value: "Limpieza y desinfección Industrial" },
        { label: "04. Alimenticia", value: "Limpieza y desinfección Alimenticia" },
        { label: "05. Comercial", value: "Limpieza y desinfección Comercial" },
        { label: "06. Fin de Obra / Especiales", value: "Limpiezas especiales (alturas, sitios confinados, lavados de piso)" },
        { label: "07. Normativas ACESS / ARCSA", value: "Capacitación normativa ACESS y ARCSA" },
        { label: "08. Formación de Técnicos", value: "Capacitación para técnicos en limpieza" },
        { label: "09. Automatización Operativa", value: "Automatización Operativa" },
        { label: "10. Asesoría Técnica", value: "Asesoría Técnica en higiene ambiental" }
      ]
    );
  }

  if (action === "INFO_SERVICES") {
    return botReplyWithTyping(
      "En <strong>INGELIMP</strong> contamos con <strong>10 líneas especializadas</strong>:<br>" +
      "01. <strong>Registro y Monitoreo Ambiental</strong> (Luminometría ATP)<br>" +
      "02. <strong>Limpieza y Desinfección Hospitalaria</strong><br>" +
      "03. <strong>Limpieza y Desinfección Industrial &amp; BPM</strong><br>" +
      "04. <strong>Limpieza y Desinfección Alimenticia</strong><br>" +
      "05. <strong>Limpieza y Desinfección Comercial</strong><br>" +
      "06. <strong>Limpiezas Especiales y Fin de Obra</strong> (alturas, cisternas, pisos)<br>" +
      "07. <strong>Capacitación en Normativas ACESS y ARCSA</strong><br>" +
      "08. <strong>Formación Profesional de Técnicos</strong><br>" +
      "09. <strong>Automatización Operativa</strong> (QR y reportes en vivo)<br>" +
      "10. <strong>Asesoría Técnica en Limpieza y Desinfección</strong>",
      [
        { label: "📋 Cotizar ahora", action: "START_QUOTE" },
        { label: "💬 Consultar por WhatsApp", action: "OPEN_WA", class: "wa" }
      ]
    );
  }

  if (action === "INFO_ZONES") {
    return botReplyWithTyping(
      "Operamos con cuadrillas fijas y brigadas técnicas en:<br><strong>Quito (Norte, Centro y Sur), Cumbayá, Tumbaco, Valle de los Chillos, Machachi, Latacunga, Ambato e Ibarra</strong>.",
      [
        { label: "📋 Cotizar en mi ciudad", action: "START_QUOTE" },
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
        { label: "1000 m² • Proyecto", value: "1000 m² • Proyecto Especializado" },
        { label: "Servicio puntual / Capacitación", value: "Servicio puntual o capacitación" }
      ]
    );
  }

  if (botState.step === "ASK_AREA") {
    botState.lead.area = text;
    botState.step = "ASK_CITY";
    return botReplyWithTyping(
      "Anotado.<br><strong>3. ¿En qué ciudad o sector se ubica tu instalación?</strong>",
      [
        { label: "Quito Norte / Centro", value: "Quito Norte / Centro" },
        { label: "Cumbayá / Tumbaco", value: "Cumbayá / Tumbaco" },
        { label: "Valle de los Chillos", value: "Valle de los Chillos" },
        { label: "Machachi / Sur Industrial", value: "Machachi / Sur Industrial" },
        { label: "Latacunga", value: "Latacunga" },
        { label: "Ambato", value: "Ambato" },
        { label: "Ibarra", value: "Ibarra" }
      ]
    );
  }

  if (botState.step === "ASK_CITY") {
    botState.lead.ciudad = text;
    botState.step = "ASK_NAME_COMPANY";
    return botReplyWithTyping(
      "<strong>4. ¿Cuál es tu nombre y el de tu empresa o institución?</strong><br><span style='font-size:0.78rem;color:#64748B;'>Ej: Juan Pérez - Clínica del Sur</span>"
    );
  }

 if (botState.step === "ASK_NAME_COMPANY") {
    const parts = text.split(/[-–,/]/).map(s => s.trim()).filter(Boolean);
    botState.lead.nombre = parts[0] || text.trim();
    botState.lead.empresa = parts[1] || "Persona Natural / No especificada";
    botState.step = "ASK_PHONE";
    return botReplyWithTyping(
      "<strong>5. ¿Cuál es tu número de teléfono / WhatsApp?</strong>",
      [{ label: "↩ Reiniciar", value: "reiniciar" }]
    );
  }

  if (botState.step === "ASK_PHONE") {
    botState.lead.telefono = text.trim();
    botState.step = "ASK_EMAIL";
    return botReplyWithTyping(
      "<strong>6. ¿Cuál es tu correo electrónico?</strong> <span style='font-size:0.78rem;color:#64748B;'>(Opcional — si no tienes o prefieres omitirlo, toca el botón)</span>",
      [{ label: "Sin correo / Omitir", value: "No proporcionado" }]
    );
  }

  if (botState.step === "ASK_EMAIL") {
    const limpio = text.trim();
    const sinCorreo =
      !limpio ||
      ["no", "no tengo", "sin correo", "no dispongo", "omitir", "no proporcionado"].includes(limpio.toLowerCase()) ||
      !limpio.includes("@");

    botState.lead.email = sinCorreo ? "No proporcionado" : limpio.toLowerCase();
    botState.step = "SENDING";
    return submitBotLeadToSupabase();
  }

  const lower = text.toLowerCase();
  if (lower.includes("reiniciar") || lower.includes("nueva consulta")) {
    resetIngelimpBot();
  } else if (lower.includes("precio") || lower.includes("costo") || lower.includes("cotiz")) {
    processInput("Quiero cotizar un servicio", "START_QUOTE");
  } else if (lower.includes("whatsapp") || lower.includes("asesor") || lower.includes("telefono")) {
    openWhatsAppDirect();
  } else if (
    lower.includes("quito") || lower.includes("zona") || lower.includes("cobertura") ||
    lower.includes("latacunga") || lower.includes("ambato") || lower.includes("ibarra") || lower.includes("machachi")
  ) {
    processInput("Zonas de cobertura", "INFO_ZONES");
  } else {
    botReplyWithTyping(
      "Para darte una respuesta precisa o armar tu propuesta técnica de <strong>INGELIMP</strong>, elige una opción:",
      [
        { label: "📋 Cotizar servicio", action: "START_QUOTE" },
        { label: "🧪 Ver los 10 servicios", action: "INFO_SERVICES" },
        { label: "📍 Zonas de cobertura", action: "INFO_ZONES" },
        { label: "💬 Ir a WhatsApp", action: "OPEN_WA", class: "wa" }
      ]
    );
  }
}

async function submitBotLeadToSupabase() {
  const L = botState.lead;
  chipsBox.innerHTML = "";

  const typing = document.createElement("div");
  typing.className = "typing";
  typing.innerHTML = "<span></span><span></span><span></span>";
  chatBody.appendChild(typing);
  chatBody.scrollTop = chatBody.scrollHeight;

  const emailParaServidor = L.email && L.email.includes("@") ? L.email : null;
  const emailParaMostrar = L.email || "No proporcionado";

  try {
    const response = await fetch(BOT_CONFIG.supabaseEdgeUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${BOT_CONFIG.supabaseAnonKey}`
      },
      body: JSON.stringify({
        razon_social: L.empresa || "Persona Natural / No especificada",
        ciudad: L.ciudad,
        nombre: L.nombre,
        email: emailParaServidor,
        telefono: L.telefono,
        servicio_solicitado: L.servicio,
        metros_aprox: botExtraerMetros(L.area),
        frecuencia: botExtraerFrecuencia(L.area),
        mensaje: `[Solicitud desde Asesor Virtual INGELIMP]\nÁrea/Frecuencia: ${L.area}`
      })
    });

    const data = await response.json();
    typing.remove();

    if (!response.ok) {
      throw new Error(data.error || "No se pudo registrar la solicitud.");
    }

L.ticket = data.codigo_cotizacion || "COT-2026";
    botState.step = "DONE";

    if (typeof window.gtag === "function") {
      window.gtag("event", "conversion", {
        send_to: "AW-18616865823/Kgp4CKiJlcYdEJ-om61F"
      });
    }

    addBubble(
      
      `✅ <strong>¡Solicitud enviada con éxito (${L.ticket})!</strong><br>
      Tu requerimiento ya fue registrado y enviado automáticamente a <strong>${BOT_CONFIG.corporateEmail}</strong>. Te responderemos en menos de 2 horas hábiles.
      <div class="lead-summary-card">
        <div><strong>Código:</strong> ${L.ticket}</div>
        <div><strong>Servicio:</strong> ${L.servicio}</div>
        <div><strong>Área/Frecuencia:</strong> ${L.area}</div>
        <div><strong>Ubicación:</strong> ${L.ciudad}</div>
        <div><strong>Contacto:</strong> ${L.nombre} (${L.empresa})</div>
        <div><strong>Tel/Correo:</strong> ${L.telefono} • ${emailParaMostrar}</div>
      </div>`,
      "bot"
    );

    renderChips([
      { label: "💬 También enviar por WhatsApp", action: "OPEN_WA", class: "wa" },
      { label: "↻ Nueva consulta", value: "Nueva consulta" }
    ]);
  } catch (error) {
    typing.remove();
    botState.step = "DONE";
    console.error("Error enviando desde bot:", error);

    addBubble(
      "Hubo un inconveniente temporal al enviar el correo automático. Puedes reintentar o enviarnos tu ficha directo por WhatsApp:",
      "bot"
    );
    renderChips([
      { label: "🔄 Reintentar envío", action: "RETRY_SEND" },
      { label: "💬 Enviar por WhatsApp (0963244022)", action: "OPEN_WA", class: "wa" }
    ]);
  }
}

function openWhatsAppDirect() {
  const L = botState.lead;
  const emailTexto = L.email || "No proporcionado";
  const msg = L.servicio
    ? `Hola INGELIMP${L.ticket ? ` (${L.ticket})` : ""}, deseo cotizar:\n• Servicio: ${L.servicio}\n• Área/Frecuencia: ${L.area}\n• Zona: ${L.ciudad}\n• Contacto: ${L.nombre}${L.empresa ? ` - ${L.empresa}` : ""}\n• Teléfono: ${L.telefono}\n• Correo: ${emailTexto}`
    : `Hola INGELIMP (Ingeniería de Limpieza), vengo desde su página web y deseo información para cotizar un servicio.`;
  addBubble("Abriendo canal directo de <strong>WhatsApp Comercial (+593 96 324 4022)</strong>...", "bot");
  window.open(`https://wa.me/${BOT_CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`, "_blank");
}
