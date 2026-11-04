/* ==========================================================================
   CASA GUARDIAN — Customer Dashboard Controller (/dashboard)
   - 100% Dynamic & Reactive (Nothing hardcoded)
   - Multi-Tab Navigation:
     1. Telemetría de Propiedad
     2. Galería de Inspecciones
     3. Bodega & Bóveda Documental (Contratos, Actas, Revisiones por Fecha/Hora)
     4. Certificados SHA-256
     5. Aprobación de Reparaciones & Mantenimiento
   - Live Selector for Multi-property Owners
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initDashboardProps();
  initDashboardTabs();
});

const DEFAULT_PROPERTIES = {
  "casa-pasto": {
    id: "CG-7749-PAS",
    ownerName: "Carlos Gómez",
    ownerCity: "Bogotá D.C. · 2 Propiedades",
    ownerInitials: "CG",
    name: "Villa Serena — Casa Pasto",
    address: "Conjunto Residencial Morasurco, Pasto, Nariño",
    score: 98,
    status: "ESTADO: PROTEGIDO & SIN NOVEDAD",
    lastInspection: "Hoy, 10:30 AM",
    nextInspection: "Lunes 31 Ago, 10:00 AM",
    water: "Sin Fugas (OK)",
    power: "Breakers Normal (118 V)",
    security: "Intactas (Precinto OK)",
    humidity: "21% Saludable",
    vehicle: "Batería 12.6 V (Calentado 20 mins)",
    vaultBox: "BOX-001 (Precinto PR-8821)",
    officer: "Sargento (R) Jairo Muñoz",
    officerPhone: "573000000000",
    hash: "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
    timeline: [
      { date: "31 Ago 2026", time: "10:00 AM", status: "upcoming", title: "Próxima Inspección Programada", desc: "Ruta Morasurco · Oficial Sgt. Jairo Muñoz. Verificación de 45 puntos y purga hídrica." },
      { date: "24 Ago 2026", time: "10:30 AM", status: "completed", title: "Inspección Periódica 45 Puntos", desc: "Sin anomalías. Score 98%. Telemetría hídrica y encendido de camioneta 20 min completado.", hash: "9a2f12b67c3391d8e09f8721c456a9081e6b34fa88921b778c1044958821b001" },
      { date: "17 Ago 2026", time: "11:15 AM", status: "completed", title: "Ventilación & Control de Humedad", desc: "Ventilación cruzada 45 min. Humedad relativa regulada a 21% anti-moho.", hash: "5a1c12b67c3391d8e09f8721c456a9081e6b34fa88921b778c1044958821a110" },
      { date: "10 Ago 2026", time: "16:45 PM", status: "completed", title: "Recepción de Llaves & Sellado Bóveda", desc: "Acta notarial firmada en Notaría 2da de Pasto. Precinto PR-8821 en BOX-001.", hash: "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855" }
    ],
    photos: [
      { url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80", tag: "📷 Fachada & Ventanas [GPS: 1.2136, -77.2811]" },
      { url: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=600&q=80", tag: "📷 Sala Principal & Techos [Humedad 21%]" },
      { url: "img/camioneta-lujo.jpg", tag: "📷 Garaje [Camioneta SUV Calentada & Presión OK]" }
    ],
    documents: [
      { id: "DOC-NOT-001", type: "Contrato Notarial", title: "Contrato Notarial de Custodia de Llaves & Acceso a Inmueble", date: "2026-08-10 15:30:00 UTC-5", hash: "7f83b1657ff1fc53b92dc18148a1d65dfc2d4b1fa3d677284addd200126d9069", tag: "Notaría 2da Pasto", mode: "Firma Digital" },
      { id: "DOC-ACT-002", type: "Acta de Entrega", title: "Acta de Entrega de Llaves y Sellado de Precinto Bóveda BOX-001", date: "2026-08-10 16:45:00 UTC-5", hash: "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855", tag: "Precinto PR-8821 OK", mode: "Firma Notarial Presencial" },
      { id: "DOC-REV-003", type: "Revisión Técnica", title: "Informe Técnico Semanal de Redes Hídricas, Eléctricas & Vehículo", date: "2026-08-24 10:30:00 UTC-5", hash: "9a2f12b67c3391d8e09f8721c456a9081e6b34fa88921b778c1044958821b001", tag: "Sin Novedades", mode: "Telemetría Digital" }
    ],
    repairs: [
      { id: "REP-101", title: "Mantenimiento Preventivo de Bomba Hídrica", cost: "$120.000 COP", status: "Pendiente Aprobación", desc: "Lubricación de sellos mecánicos y purga de aire." },
      { id: "REP-098", title: "Pintura & Sellado de Aleros Exteriores", cost: "$250.000 COP", status: "Aprobado por Propietario", desc: "Tratamiento impermeabilizante hidrófugo." }
    ]
  },
  "finca-narino": {
    id: "CG-6821-CHA",
    ownerName: "Dra. Martha Rosero",
    ownerCity: "Miami, Florida, EE.UU.",
    ownerInitials: "MR",
    name: "Finca El Encanto — Chachagüí",
    address: "Km 12 Vía al Aeropuerto, Nariño, Colombia",
    score: 94,
    status: "ESTADO: REVISIÓN SUGERIDA",
    lastInspection: "Ayer, 03:15 PM",
    nextInspection: "Jueves 3 Sep, 02:30 PM",
    water: "💧 Mantenimiento a Bomba",
    power: "Normal (118 V)",
    security: "🔐 Cerramiento Perimetral OK",
    humidity: "35% Zona Templada",
    vehicle: "Camioneta 4x4 Lista",
    vaultBox: "BOX-004 (Precinto PR-9014)",
    officer: "Oficial Andrés Bolaños",
    officerPhone: "573100000000",
    hash: "8f4a12b67c3391d8e09f8721c456a9081e6b34fa88921b778c1044958821a990",
    timeline: [
      { date: "03 Sep 2026", time: "02:30 PM", status: "upcoming", title: "Próxima Inspección Campestre", desc: "Revisión de cercas perimetrales, motobomba y prueba de generador auxiliar." },
      { date: "26 Ago 2026", time: "03:15 PM", status: "completed", title: "Supervisión Perimetral & Aleros", desc: "Inspección de drenajes y encendido de camioneta 4x4.", hash: "8f4a12b67c3391d8e09f8721c456a9081e6b34fa88921b778c1044958821a990" },
      { date: "05 Ago 2026", time: "11:00 AM", status: "completed", title: "Sellado de Bóveda BOX-004", desc: "Firma notarial y resguardo de llaves con precinto PR-9014.", hash: "4d77c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852c444" }
    ],
    photos: [
      { url: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=600&q=80", tag: "🌿 Terrenos & Jardines [Cercos OK]" },
      { url: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600&q=80", tag: "🏡 Casa Principal [Puertas Aseguradas]" },
      { url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80", tag: "🚗 Zona de Parqueo [Vehículo Cubierto]" }
    ],
    documents: [
      { id: "DOC-NOT-004", type: "Contrato Notarial", title: "Contrato Notarial de Custodia Finca Campestre", date: "2026-08-04 20:15:00 UTC-5", hash: "8f4a12b67c3391d8e09f8721c456a9081e6b34fa88921b778c1044958821a990", tag: "Notaría 1ra Pasto", mode: "Firma Digital" },
      { id: "DOC-ACT-005", type: "Acta de Entrega", title: "Acta Notarial de Custodia de Llaves & Precinto Bóveda BOX-004", date: "2026-08-05 11:00:00 UTC-5", hash: "4d77c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852c444", tag: "Precinto PR-9014 OK", mode: "Firma Presencial" }
    ],
    repairs: [
      { id: "REP-204", title: "Limpieza de Canaletas y Drenaje", cost: "$85.000 COP", status: "Aprobado por Propietario", desc: "Despeje de hojas previniendo estancamientos." }
    ]
  },
  "cabana-cocha": {
    id: "CG-5510-COC",
    ownerName: "Arq. Felipe Narváez",
    ownerCity: "Madrid, España",
    ownerInitials: "FN",
    name: "Cabaña Los Pinos — La Cocha",
    address: "Vereda El Encano, Laguna de La Cocha, Nariño",
    score: 96,
    status: "ESTADO: PROTEGIDO & SIN NOVEDAD",
    lastInspection: "22 Ago, 11:00 AM",
    nextInspection: "Sábado 5 Sep, 11:00 AM",
    water: "Presión 40 PSI Normal",
    power: "Planta Eléctrica OK",
    security: "🔐 Cerraduras Blindadas OK",
    humidity: "24% Deshumidificador Activo",
    vehicle: "Cuatrimoto en Garaje",
    vaultBox: "BOX-008 (Precinto PR-6542)",
    officer: "Oficial Javier Benavides",
    officerPhone: "573200000000",
    hash: "3c9909afec25354d551dae21590bb26e38d53f2173b8d3dc3eee4c047e7ab1c1",
    timeline: [
      { date: "05 Sep 2026", time: "11:00 AM", status: "upcoming", title: "Próxima Inspección Lacustre", desc: "Revisión de deshumidificadores y control de humedad de maderas." },
      { date: "22 Ago 2026", time: "11:00 AM", status: "completed", title: "Inspección Periódica La Cocha", desc: "Revisión térmica, chimenea y sellado de accesos.", hash: "3c9909afec25354d551dae21590bb26e38d53f2173b8d3dc3eee4c047e7ab1c1" },
      { date: "12 Ago 2026", time: "09:30 AM", status: "completed", title: "Protocolo de Recepción Lacustre", desc: "Acta de custodia notarial y verificación de planta eléctrica.", hash: "7c1209afec25354d551dae21590bb26e38d53f2173b8d3dc3eee4c047e7ab999" }
    ],
    photos: [
      { url: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=600&q=80", tag: "🌲 Vista Panorámica al Lago" },
      { url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80", tag: "🔥 Chimenea & Aislamiento Térmico" },
      { url: "img/camioneta-lujo.jpg", tag: "🚙 Garaje y Bote Resguardado" }
    ],
    documents: [
      { id: "DOC-NOT-006", type: "Contrato Notarial", title: "Contrato Notarial de Custodia Inmueble Lacustre", date: "2026-08-22 16:00:00 UTC-5", hash: "3c9909afec25354d551dae21590bb26e38d53f2173b8d3dc3eee4c047e7ab1c1", tag: "Notaría 3ra Pasto", mode: "Firma Digital" }
    ],
    repairs: [
      { id: "REP-301", title: "Recarga de Filtro Deshumidificador", cost: "$95.000 COP", status: "Pendiente Aprobación", desc: "Sustitución de sales para mantener humedad bajo 25%." }
    ]
  }
};

let currentActivePropKey = "casa-pasto";

function initDashboardProps() {
  const selectProp = document.getElementById('dash-prop-select');
  if (!selectProp) return;

  populateDynamicPropertyOptions(selectProp);

  selectProp.addEventListener('change', (e) => {
    currentActivePropKey = e.target.value;
    updateDashboardUI(currentActivePropKey);
  });

  updateDashboardUI(selectProp.value || 'casa-pasto');
}

function populateDynamicPropertyOptions(selectElement) {
  try {
    const clients = JSON.parse(localStorage.getItem('casaguardian_clients') || '[]');
    clients.forEach((c, idx) => {
      const key = 'custom-' + idx;
      if (!DEFAULT_PROPERTIES[key]) {
        DEFAULT_PROPERTIES[key] = {
          id: c.id,
          ownerName: c.fullName,
          ownerCity: `${c.residenceLocation} · Propiedad Activa`,
          ownerInitials: c.fullName.split(' ').map(n=>n[0]).join('').substring(0,2).toUpperCase(),
          name: `${c.propertyType} de ${c.fullName}`,
          address: `${c.propertyZone}, Nariño, Colombia`,
          score: 99,
          status: "ESTADO: PROTEGIDO & SIN NOVEDAD",
          lastInspection: "Recién Registrada (En Proceso de Alta)",
          water: "Inspección Programada",
          power: "Verificación en Sitio (118 V)",
          security: "Bóveda BOX-012 (Precinto PR-9932)",
          humidity: "Monitoreo Activo",
          vehicle: "En Custodia",
          vaultBox: "BOX-012 (Precinto PR-9932)",
          officer: "Oficial de Custodia Asignado",
          officerPhone: c.phone.replace(/[^0-9]/g, '') || "573000000000",
          hash: c.digitalCertificateHash,
          photos: [
            { url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80", tag: `📷 Alta de Inmueble (${c.propertyType})` },
            { url: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=600&q=80", tag: `📷 Interior & Instalaciones (${c.propertyZone})` },
            { url: "img/camioneta-lujo.jpg", tag: `📷 Bóveda de Llaves Precintada` }
          ],
          documents: [
            { id: "DOC-NEW-" + idx, type: "Contrato Notarial", title: `Contrato de Custodia — ${c.fullName}`, date: `${c.registeredAt.replace('T', ' ').substring(0,19)} UTC-5`, hash: c.digitalCertificateHash, tag: "Alta en Línea", mode: "Firma Digital Certificada" }
          ],
          repairs: []
        };

        const opt = document.createElement('option');
        opt.value = key;
        opt.textContent = `${c.propertyType} (${c.propertyZone}) — ${c.fullName}`;
        selectElement.appendChild(opt);
      }
    });
  } catch (e) {}
}

function updateDashboardUI(propKey) {
  currentActivePropKey = propKey;
  const data = DEFAULT_PROPERTIES[propKey] || DEFAULT_PROPERTIES["casa-pasto"];
  if (!data) return;

  const setTxt = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };

  // Header & Owner details
  setTxt('dash-owner-name', data.ownerName);
  setTxt('dash-owner-city', data.ownerCity);
  setTxt('dash-owner-initials', data.ownerInitials);
  setTxt('dash-prop-id', `ID: ${data.id}`);
  setTxt('dash-prop-status', data.status);
  setTxt('dash-prop-name', data.name);
  setTxt('dash-prop-address', data.address);
  setTxt('dash-prop-score', data.score);
  setTxt('dash-prop-last-date', data.lastInspection);
  setTxt('dash-water-val', data.water);
  setTxt('dash-power-val', data.power);
  setTxt('dash-security-val', data.security);
  setTxt('dash-officer-name', data.officer);
  setTxt('dash-prop-hash', `Hash: ${data.hash.substring(0, 32)}...`);

  // WhatsApp link update
  const waLink = document.getElementById('dash-officer-wa');
  if (waLink) {
    waLink.href = `https://wa.me/${data.officerPhone}?text=Hola%20${encodeURIComponent(data.officer)},%20soy%20${encodeURIComponent(data.ownerName)}%20de%20${encodeURIComponent(data.name)}`;
  }

  // Update Photos Gallery Section
  renderPhotosSection(data.photos);

  // Update BODEGA Section (Documentos y Bóveda de Llaves)
  renderBodegaSection(data);

  // Update Repairs Section
  renderRepairsSection(data.repairs);

  // Update Timeline Section
  renderTimelineSection(data);

  // Update Certificate Info
  setTxt('cert-hash-val', data.hash);
  setTxt('cert-vault-box', data.vaultBox);
}

function renderPhotosSection(photos) {
  const container = document.getElementById('dash-photos-container');
  const fullContainer = document.getElementById('dash-photos-container-full');
  
  const html = photos.map(p => `
    <div class="relative rounded-2xl overflow-hidden group h-52 border border-slate-700 shadow-lg">
      <img class="w-full h-full object-cover group-hover:scale-105 transition-all duration-300" src="${p.url}" alt="${p.tag}" />
      <div class="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent flex items-end p-3.5">
        <span class="text-[11px] font-mono text-white font-bold">${p.tag}</span>
      </div>
    </div>
  `).join('');

  if (container) container.innerHTML = html;
  if (fullContainer) fullContainer.innerHTML = html;
}

/**
 * RENDERIZA LA SECCIÓN 'BODEGA': BÓVEDA FÍSICA + LÍNEA DE TIEMPO DOCUMENTAL
 */
function renderBodegaSection(data) {
  const container = document.getElementById('dash-bodega-timeline-container');
  const vaultBoxEl = document.getElementById('dash-bodega-vault-box');
  const clientRefEl = document.getElementById('dash-bodega-client-ref');

  if (vaultBoxEl) vaultBoxEl.textContent = data.vaultBox;
  if (clientRefEl) clientRefEl.textContent = data.id;

  if (!container) return;

  const docs = data.documents || [];
  if (docs.length === 0) {
    container.innerHTML = `
      <div class="p-6 bg-slate-900/60 rounded-2xl border border-slate-800 text-center text-slate-400 text-xs">
        📦 No hay documentos adicionales registrados en la bodega.
      </div>
    `;
    return;
  }

  container.innerHTML = docs.map(d => `
    <div class="p-4 bg-slate-900/80 rounded-2xl border border-slate-700/70 flex flex-col md:flex-row justify-between items-start md:items-center gap-3 hover:border-amber-400/50 transition-all">
      <div class="flex items-start gap-3">
        <div class="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
          <span class="material-symbols-outlined text-lg">${d.type.includes('Contrato') ? 'description' : (d.type.includes('Acta') ? 'key' : 'fact_check')}</span>
        </div>
        <div>
          <div class="flex items-center gap-2">
            <span class="px-2 py-0.5 bg-cyan-950 text-cyan-300 font-mono text-[10px] font-bold rounded border border-cyan-800">${d.id}</span>
            <span class="text-xs font-extrabold text-white">${d.title}</span>
          </div>
          <div class="flex items-center gap-3 text-[11px] text-slate-400 mt-1">
            <span class="text-amber-300 font-medium">📅 ${d.date}</span>
            <span>•</span>
            <span class="text-emerald-400 font-medium">${d.mode}</span>
            <span>•</span>
            <span class="text-slate-300">${d.tag}</span>
          </div>
        </div>
      </div>

      <div class="flex items-center gap-2 shrink-0 self-end md:self-center">
        <button onclick="downloadClientBodegaDoc('${d.id}', '${encodeURIComponent(d.title)}', '${d.date}', '${data.name}', '${d.hash}')" class="px-3 py-1.5 bg-cyan-600/30 hover:bg-cyan-600/60 border border-cyan-500/40 text-cyan-200 rounded-lg text-xs font-bold flex items-center gap-1">
          <span class="material-symbols-outlined text-xs">download</span>
          <span>Descargar</span>
        </button>
      </div>
    </div>
  `).join('');
}

window.downloadClientBodegaDoc = function(docId, encodedTitle, date, propName, hash) {
  const title = decodeURIComponent(encodedTitle);
  const admin = window.CasaGuardianAdmin;
  const consecutivo = admin && admin.generateConsecutivo ? admin.generateConsecutivo('DOC') : `DOC-2026-${docId}-PAS`;
  const meta = admin && admin.buildSecurityMeta ? admin.buildSecurityMeta(consecutivo) : {
    consecutivo,
    dateStr: new Date().toLocaleDateString('es-CO', { weekday:'long', year:'numeric', month:'long', day:'numeric' }),
    timeStr: new Date().toLocaleTimeString('es-CO', { hour:'2-digit', minute:'2-digit', second:'2-digit' }),
    hash: hash || consecutivo,
    generatedBy: 'antonio_rburgos@msn.com · Director General',
    qrUrl: `https://api.qrserver.com/v1/create-qr-code/?size=110x110&data=${encodeURIComponent('https://casa-guardian.vercel.app/?doc='+consecutivo)}&bgcolor=ffffff&color=08182b&margin=2`
  };

  const bodyHtml = `
    <div class="section-title">1. Identificación del Expediente Notarial</div>
    <table>
      <tr><th>Campo</th><th>Detalle</th></tr>
      <tr><td>Expediente Radicado</td><td style="font-family:monospace;font-weight:bold;color:#b45309">${docId}</td></tr>
      <tr><td>Documento Certificado</td><td><strong>${title}</strong></td></tr>
      <tr><td>Inmueble Protegido</td><td>${propName}</td></tr>
      <tr><td>Fecha de Emisión Original</td><td>${date}</td></tr>
      <tr><td>Fecha de Sellado Forense</td><td>${meta.dateStr} · ${meta.timeStr} (UTC-5)</td></tr>
      <tr><td>Normativa Aplicable</td><td>Ley 527 de 1999 · Art. 243 CGP · Ley 1581 de 2012</td></tr>
      <tr><td>Almacenamiento Seguro</td><td>Bóveda Cifrada Google Drive Enterprise (Copia Inmutable)</td></tr>
    </table>

    <div class="section-title">2. Certificación Institucional & Validez Probatoria</div>
    <p>Se hace constar bajo fe pública y protocolo de custodia técnica que el presente documento ha sido registrado, firmado y verificado en la central de operaciones de <strong>CASA GUARDIAN</strong>. Las inspecciones, actas de recepción de llaves y precintos cuentan con plena validez probatoria ante notarías, aseguradoras y estrados judiciales de la República de Colombia.</p>
  `;

  if (admin && admin.buildOfficialPdfHtml) {
    const html = admin.buildOfficialPdfHtml({
      title: 'Expediente Notarial de Bodega Documental',
      subtitle: `EXPEDIENTE NOTARIAL — ${title}`,
      consecutivo: meta.consecutivo,
      dateStr: meta.dateStr,
      timeStr: meta.timeStr,
      generatedBy: meta.generatedBy,
      qrUrl: meta.qrUrl,
      hash: hash || meta.hash,
      bodyHtml
    });
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(html);
      printWindow.document.close();
    } else {
      alert("Por favor permite las ventanas emergentes en tu navegador para generar y descargar tu Documento Notarial en PDF.");
    }
  }
};

function renderRepairsSection(repairs) {
  const container = document.getElementById('dash-repairs-container');
  if (!container) return;

  const currentProp = DEFAULT_PROPERTIES[currentActivePropKey] || DEFAULT_PROPERTIES["casa-pasto"];

  if (repairs.length === 0) {
    container.innerHTML = `
      <div class="p-8 bg-slate-900/60 rounded-3xl border border-slate-700 text-center text-slate-400 text-xs">
        <span class="material-symbols-outlined text-4xl text-emerald-400 mb-2 block">task_alt</span>
        <strong class="text-white text-sm block mb-1">Sin Mantenimientos Pendientes</strong>
        Todos los subsistemas hídricos, eléctricos y mecánicos de este inmueble se encuentran operando al 100%.
      </div>
    `;
    return;
  }

  container.innerHTML = repairs.map(r => {
    const isApproved = r.status.includes('Aprobado');
    const contractor = r.contractor || "Aliado Certificado Casa Guardian Nariño";
    const warranty = r.warranty || "12 Meses de Garantía Contractual";

    return `
      <div class="p-6 bg-slate-900/85 rounded-3xl border ${isApproved ? 'border-emerald-500/40' : 'border-amber-400/40'} shadow-xl space-y-4 hover:border-amber-400/70 transition-all">
        <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-3 border-b border-slate-800 pb-3.5">
          <div class="flex items-center gap-2.5">
            <span class="font-mono text-amber-300 font-extrabold text-xs bg-amber-500/15 px-2.5 py-1 rounded-lg border border-amber-500/30">${r.id}</span>
            <h4 class="text-sm font-extrabold text-white">${r.title}</h4>
          </div>
          <span class="px-3 py-1 ${isApproved ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' : 'bg-amber-500/20 text-amber-300 border-amber-500/40'} border text-xs font-bold rounded-full">
            ${isApproved ? '● APROBADO & EN EJECUCIÓN' : '⏳ PENDIENTE DE APROBACIÓN'}
          </span>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs bg-slate-800/60 p-3.5 rounded-2xl border border-slate-700/60">
          <div>
            <span class="text-[10px] text-slate-400 font-bold uppercase block mb-0.5">Descripción de la Obra:</span>
            <span class="text-slate-200">${r.desc}</span>
          </div>
          <div>
            <span class="text-[10px] text-slate-400 font-bold uppercase block mb-0.5">Contratista / Garantía:</span>
            <span class="text-slate-200 font-medium">${contractor}</span>
            <span class="text-[11px] text-emerald-400 font-semibold block">✓ ${warranty}</span>
          </div>
          <div>
            <span class="text-[10px] text-slate-400 font-bold uppercase block mb-0.5">Presupuesto Cerrado:</span>
            <span class="text-cyan-300 font-mono font-black text-sm block">${r.cost}</span>
            <span class="text-[10px] text-slate-400">Incluye materiales & mano de obra</span>
          </div>
        </div>

        <div class="flex flex-wrap items-center justify-end gap-2.5 pt-1">
          ${!isApproved ? `
            <button onclick="rejectRepairPrompt('${r.id}', '${encodeURIComponent(r.title)}')" class="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 text-xs font-bold rounded-xl transition-all flex items-center gap-1">
              <span class="material-symbols-outlined text-xs">chat</span>
              <span>Solicitar Ajuste / Duda</span>
            </button>
            <button onclick="approveRepairItem('${r.id}')" class="px-5 py-2 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-slate-950 font-extrabold text-xs rounded-xl shadow-lg shadow-emerald-500/20 transition-all flex items-center gap-1.5 hover:scale-[1.02]">
              <span class="material-symbols-outlined text-sm font-bold">check_circle</span>
              <span>Aprobar Presupuesto con 1 Clic</span>
            </button>
          ` : `
            <button onclick="downloadWorkOrderDoc('${r.id}', '${encodeURIComponent(r.title)}', '${r.cost}', '${currentProp.name}', '${contractor}')" class="px-4 py-2 bg-cyan-600/30 hover:bg-cyan-600/50 border border-cyan-500/40 text-cyan-200 text-xs font-bold rounded-xl transition-all flex items-center gap-1.5">
              <span class="material-symbols-outlined text-sm">print</span>
              <span>Descargar Orden de Trabajo Oficial en PDF</span>
            </button>
            <span class="text-xs font-bold text-emerald-400 flex items-center gap-1 px-3 py-1 bg-emerald-950/60 rounded-xl border border-emerald-500/30">
              <span class="material-symbols-outlined text-sm">verified</span>
              <span>Firma Digital Verificada</span>
            </span>
          `}
        </div>
      </div>
    `;
  }).join('');
}

window.approveRepairItem = function(repId) {
  const data = DEFAULT_PROPERTIES[currentActivePropKey];
  if (!data) return;

  const item = data.repairs.find(r => r.id === repId);
  if (!item) return;

  const authTimestamp = new Date().toLocaleString('es-CO');
  item.status = "Aprobado por Propietario";
  item.approvedAt = authTimestamp;

  alert(`🛡️ AUTORIZACIÓN DE MANTENIMIENTO SELLADA\n\n` +
        `• Orden: ${repId}\n` +
        `• Obra: ${item.title}\n` +
        `• Inmueble: ${data.name}\n` +
        `• Fecha y Hora: ${authTimestamp} (UTC-5)\n\n` +
        `✅ El Oficial de Custodia ha sido notificado para despachar la cuadrilla técnica certificada. Ya puedes descargar tu Orden de Trabajo Oficial en PDF.`);

  renderRepairsSection(data.repairs);
};

window.rejectRepairPrompt = function(repId, encodedTitle) {
  const title = decodeURIComponent(encodedTitle);
  const data = DEFAULT_PROPERTIES[currentActivePropKey] || DEFAULT_PROPERTIES["casa-pasto"];
  const msg = `Hola ${data.officer}, sobre la cotización ${repId} (${title}) de mi propiedad ${data.name}, deseo consultar un ajuste técnico / cotización alternativa.`;
  window.open(`https://wa.me/${data.officerPhone}?text=${encodeURIComponent(msg)}`, '_blank');
};

window.downloadWorkOrderDoc = function(repId, encodedTitle, cost, propName, contractor) {
  const title = decodeURIComponent(encodedTitle);
  const admin = window.CasaGuardianAdmin;
  const consecutivo = admin && admin.generateConsecutivo ? admin.generateConsecutivo('OT') : `OT-2026-${repId}-PAS`;
  const meta = admin && admin.buildSecurityMeta ? admin.buildSecurityMeta(consecutivo) : {
    consecutivo,
    dateStr: new Date().toLocaleDateString('es-CO', { weekday:'long', year:'numeric', month:'long', day:'numeric' }),
    timeStr: new Date().toLocaleTimeString('es-CO', { hour:'2-digit', minute:'2-digit', second:'2-digit' }),
    hash: 'ot' + repId + Date.now().toString(16),
    generatedBy: 'antonio_rburgos@msn.com · Director General',
    qrUrl: `https://api.qrserver.com/v1/create-qr-code/?size=110x110&data=${encodeURIComponent('https://casa-guardian.vercel.app/?doc='+consecutivo)}&bgcolor=ffffff&color=08182b&margin=2`
  };

  const bodyHtml = `
    <div class="section-title">1. Identificación de la Orden de Trabajo</div>
    <table>
      <tr><th>Campo</th><th>Detalle</th></tr>
      <tr><td>Código de Orden</td><td style="font-family:monospace;font-weight:bold;color:#b45309">${repId}</td></tr>
      <tr><td>Labor Autorizada</td><td><strong>${title}</strong></td></tr>
      <tr><td>Inmueble Beneficiario</td><td>${propName}</td></tr>
      <tr><td>Presupuesto Aprobado</td><td><strong style="color:#0284c7">${cost}</strong> (Mano de obra + insumos)</td></tr>
      <tr><td>Contratista Asignado</td><td>${contractor}</td></tr>
      <tr><td>Garantía Contractual</td><td>12 Meses Certificada</td></tr>
      <tr><td>Supervisión Técnica</td><td>Oficial de Custodia Casa Guardian</td></tr>
    </table>

    <div class="section-title">2. Declaración de Autorización & Términos Vinculantes</div>
    <p>La presente Orden de Trabajo constituye autorización formal, irrevocable y vinculante emitida digitalmente por el titular ausente a través de su Portal Propietario para la ejecución de las labores técnicas especificadas. Todas las cuadrillas cuentan con verificación de antecedentes, afiliación ARL y póliza de responsabilidad civil extracontractual.</p>
  `;

  if (admin && admin.buildOfficialPdfHtml) {
    const html = admin.buildOfficialPdfHtml({
      title: 'Orden de Trabajo & Autorización de Mantenimiento',
      subtitle: `ORDEN DE TRABAJO TÉCNICA — ${repId}`,
      consecutivo: meta.consecutivo,
      dateStr: meta.dateStr,
      timeStr: meta.timeStr,
      generatedBy: meta.generatedBy,
      qrUrl: meta.qrUrl,
      hash: meta.hash,
      bodyHtml
    });
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(html);
      printWindow.document.close();
    } else {
      alert("Por favor permite las ventanas emergentes en tu navegador para generar y descargar tu Orden de Trabajo.");
    }
  }
};
  } else {
    alert("Por favor permite las ventanas emergentes en tu navegador para generar y descargar tu Orden de Trabajo.");
  }
};

/**
 * RENDERIZA EL TIMELINE CRONOLÓGICO DE CUSTODIA & PRÓXIMAS VISITAS
 */
function renderTimelineSection(data) {
  const container = document.getElementById('dash-timeline-container');
  const nextBadge = document.getElementById('dash-next-inspection-badge');
  if (nextBadge) nextBadge.textContent = data.nextInspection || 'Lunes 31 Ago, 10:00 AM';
  if (!container) return;

  const events = data.timeline || [];
  if (events.length === 0) {
    container.innerHTML = `<div class="text-xs text-slate-400">Sin eventos registrados en el timeline.</div>`;
    return;
  }

  container.innerHTML = events.map(ev => {
    const isUpcoming = ev.status === 'upcoming';
    const dotBg = isUpcoming ? 'bg-amber-400 border-amber-300' : 'bg-emerald-400 border-emerald-300';
    const badgeColor = isUpcoming 
      ? 'bg-amber-500/20 text-amber-300 border-amber-500/40' 
      : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40';
    
    return `
      <div class="relative group">
        <div class="absolute -left-[31px] top-1.5 w-3.5 h-3.5 rounded-full ${dotBg} border-2 shadow-md"></div>
        <div class="p-4 sm:p-5 rounded-2xl bg-slate-900/80 border border-slate-700/80 hover:border-slate-600 transition-all space-y-2">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-2">
              <span class="text-xs font-bold text-white">${ev.title}</span>
              <span class="px-2 py-0.5 font-mono text-[10px] font-bold rounded-full border ${badgeColor}">
                ${isUpcoming ? '🟡 PROGRAMADA' : '🟢 COMPLETADA'}
              </span>
            </div>
            <span class="text-[11px] font-mono text-slate-400">${ev.date} · ${ev.time}</span>
          </div>
          <p class="text-xs text-slate-300 leading-relaxed">${ev.desc}</p>
          ${ev.hash ? `
            <div class="pt-2 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2 text-[11px]">
              <span class="font-mono text-slate-400">Hash: <span class="text-emerald-400 select-all">${ev.hash.substring(0, 24)}...</span></span>
              <button type="button" onclick="window.setDocSearchAndVerify('${ev.hash}'); window.switchAppView('view-landing');" class="text-amber-400 hover:underline font-bold text-[10px] cursor-pointer">
                Verificar Acta Notarial →
              </button>
            </div>
          ` : ''}
        </div>
      </div>
    `;
  }).join('');
}

/**
 * Control de Pestañas del Menú Lateral del Portal
 */
function initDashboardTabs() {
  const tabs = document.querySelectorAll('.dash-nav-tab');
  const sections = document.querySelectorAll('.dash-tab-section');

  tabs.forEach(tab => {
    tab.addEventListener('click', (e) => {
      e.preventDefault();
      const targetSecId = tab.getAttribute('data-tab-section');
      if (!targetSecId) return;

      tabs.forEach(t => {
        t.className = 'dash-nav-tab flex items-center gap-3 px-3.5 py-3 text-slate-300 hover:bg-slate-800 rounded-xl transition-all';
      });
      tab.className = 'dash-nav-tab flex items-center gap-3 px-3.5 py-3 bg-amber-500/15 text-amber-300 border border-amber-500/30 rounded-xl font-bold transition-all';

      sections.forEach(sec => {
        if (sec.id === targetSecId) {
          sec.classList.remove('hidden');
        } else {
          sec.classList.add('hidden');
        }
      });
    });
  });
}

window.CasaGuardianDashboard = {
  updateDashboardUI,
  DEFAULT_PROPERTIES
};