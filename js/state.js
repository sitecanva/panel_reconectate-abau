/**
 * STATE MANAGEMENT & SYSTEM DATE/TIME MODULE
 */

// DEFAULT STATE DATA OBJECT
const defaultState = {
  texts: {
    brandBadgeText: "Aba Ultra",
    subHeaderText: "REPORTE DE RENDIMIENTO",
    campaignSubTitleVal: "CAMPAÑA RECONÉCTATE CON ABA ULTRA",
    mainTitleHeader: "REPORTE EJECUTIVO GESTIÓN Y RECUPERACIÓN",
    startDateDisplay: "03/08/2026 - 29/12/2026",
    timeDisplay: "07:00 a. m.",
    channelDisplay: "Gestión de Llamadas Salientes",
    footerImpulsoPrefix: "IMPULSO:",
    footerTitleText: "INFOGRAFÍA EJECUTIVA - ABA ULTRA",
    footerElaboradoText: "Elaborado por: Mercadeo Hogares - Mercados Masivos (VPSS)",
    footerFuenteText: "Colaboración y fuente de datos: Servicios Masivos - Mercados Masivos (VPSS)",
    footerDateDisplay: "29/12/2026"
  },
  dataVersion: "2026-12-29-diciembre",
  metrics: {
    universo: 30770,
    metaPct: 13.0257,
    fuerzaVenta: 70,
    carteraGestionada: 15330,
    llamadasEfectivas: 7504,
    recuperadosEnCampana: 2300,
    recuperadosPreCampana: 39,
    recuperadosEnCampanaAgosto: 935,
    recuperadosPreCampanaAgosto: 39,
    recuperadosEnCampanaSeptiembre: 523,
    recuperadosPreCampanaSeptiembre: 0,
    recuperadosEnCampanaOctubre: 384,
    recuperadosPreCampanaOctubre: 0,
    recuperadosEnCampanaNoviembre: 474,
    recuperadosPreCampanaNoviembre: 0,
    recuperadosEnCampanaDiciembre: 237,
    recuperadosPreCampanaDiciembre: 0,
    ingresosEnCampanaUSD: 53859,
    ingresosPreCampanaUSD: 975,
    ingresosEnCampanaBs: 51168743,
    ingresosPreCampanaBs: 720191,
    tasaCambio: 950.05 // Bs por USD (51.168.743 / 53.859)
  },
  tipificaciones: [
    { name: "RECUPERADOS EN CAMPAÑA", count: 2300 },
    { name: "NO DESEA EL SERVICIO", count: 1644 },
    { name: "INMUEBLE CON ETIQUETA ROJA", count: 758 },
    { name: "TIENE OTRO OPERADOR CONTRATADO", count: 502 },
    { name: "MENSAJE A TERCERO", count: 228 },
    { name: "LO PENSARÁ", count: 220 }
  ],
  regions: [
    { name: "Capital", recuperados: 1517, gestionados: 12807, offline: 59 },
    { name: "Los Llanos", recuperados: 255, gestionados: 2259, offline: 1 },
    { name: "Oriente", recuperados: 449, gestionados: 2349, offline: 3 },
    { name: "Guayana", recuperados: 209, gestionados: 902, offline: 1 },
    { name: "Occidente", recuperados: 117, gestionados: 728, offline: 1 },
    { name: "Andes", recuperados: 95, gestionados: 793, offline: 0 },
    { name: "Central", recuperados: 86, gestionados: 974, offline: 0 }
  ],
  casosTotalCount: 512,
  casosSinRespuesta: [
    { title: "Casos tipificados en fucsia (SIN RESPUESTA)", count: 71, isHighlight: true },
    { title: "Sin gestionar", count: 61, isHighlight: false },
    { title: "Pendiente por activar Aba Ultra", count: 5, isHighlight: false },
    { title: "Se activo el Aba Ultra", count: 2, isHighlight: false },
    { title: "No contactado", count: 1, isHighlight: false },
    { title: "Usuario pasará por la oficina de Cantv", count: 1, isHighlight: false },
    { title: "Usuario con deuda en otro servicio, pendiente por pago", count: 1, isHighlight: false }
  ],
  currentPeriod: "acumulado",
  currentChannel: "llamadas",
  smsMetrics: {
    mensajesEnviados: 45619,
    campanasCount: 5,
    poblacion: 18515,
    casosEntrantes: 519,
    clics: 1232,
    usuariosActivos: 309,
    estatusCasos: [
      { name: "AÚN NO GESTIONADOS", count: 99, color: "#94a3b8" },
      { name: "NO DESEA EL SERVICIO", count: 11, color: "#FF00A8" },
      { name: "USUARIOS ACTIVOS", count: 309, color: "#66FFFF" },
      { name: "USUARIOS DUPLICADOS", count: 70, color: "#a855f7" },
      { name: "USUARIOS NO CONTACTADOS", count: 26, color: "#f97316" },
      { name: "PENDIENTES POR ACTIVAR", count: 4, color: "#FFED00" }
    ],
    fase2: {
      mensajesEnviados: 1179,
      poblacion: 894,
      fallas: 17,
      losRojo: 8,
      navegando: 8
    }
  },
  activeCampaign: "reconectate",
  mantenteConectado: {
    universo: 6826,
    metaPct: 20.00,
    fuerzaVenta: 41,
    talentoHumanoAsignado: 41,
    recuperados: 496,
    avanceAtencion: 62.36,
    retencionExitosa: 31.31,
    startDateDisplay: "03/08/2026 - 28/12/2026",
    timeDisplay: "06:01 p. m.",
    channelDisplay: "Gestión de Llamadas Salientes",
    gestionTotal: [
      { name: "Pendiente por gestionar", count: 2569, pct: 37.64, color: "#94a3b8" },
      { name: "Exitosa", count: 1333, pct: 19.53, color: "#66FFFF" },
      { name: "No Exitosa", count: 2924, pct: 42.84, color: "#FF00A8" }
    ],
    tipoGestion: [
      { name: "Pendiente por gestionar", count: 2732, pct: 40.05, color: "#94a3b8" },
      { name: "No Contactado", count: 1930, pct: 28.29, color: "#f97316" },
      { name: "Derivado recuperado (Mantente Conectado)", count: 496, pct: 7.27, color: "#66FFFF" },
      { name: "No desea el servicio", count: 297, pct: 4.35, color: "#FF00A8" },
      { name: "Retiro del servicio", count: 276, pct: 4.05, color: "#a855f7" },
      { name: "Usuario pasará por la oficina de Cantv", count: 209, pct: 3.06, color: "#FFED00" },
      { name: "Servicio Inactivo", count: 183, pct: 2.68, color: "#94a3b8" },
      { name: "Mensaje a tercero", count: 81, pct: 1.19, color: "#38bdf8" },
      { name: "O/S RXP", count: 73, pct: 1.07, color: "#c084fc" },
      { name: "Compromiso de pago", count: 71, pct: 1.04, color: "#00bfa5" },
      { name: "Sin teléfono de contacto", count: 50, pct: 0.73, color: "#94a3b8" },
      { name: "Pendiente aplicación del Plan especial de cobranza", count: 48, pct: 0.70, color: "#94a3b8" },
      { name: "Imposibilidad de pago", count: 46, pct: 0.67, color: "#94a3b8" },
      { name: "No  aceptó ningún plan de negociación", count: 44, pct: 0.64, color: "#94a3b8" },
      { name: "Rellamar", count: 34, pct: 0.50, color: "#94a3b8" },
      { name: "Tiene otro operador contratado", count: 29, pct: 0.43, color: "#FFED00" },
      { name: "Se aplicación del Plan especial de cobranza y se recuperó el servicio", count: 29, pct: 0.43, color: "#66FFFF" },
      { name: "Desconoce el servicio", count: 29, pct: 0.43, color: "#a855f7" },
      { name: "Nunca funcionó", count: 27, pct: 0.40, color: "#94a3b8" },
      { name: "No desea suministrar información", count: 26, pct: 0.38, color: "#94a3b8" },
      { name: "Desconoce el servicio facturado (familiar/tercero)", count: 18, pct: 0.26, color: "#94a3b8" },
      { name: "Nueva tipicafición", count: 12, pct: 0.18, color: "#94a3b8" },
      { name: "Mudanza", count: 11, pct: 0.16, color: "#94a3b8" },
      { name: "Inmueble desocupado/Fuera del país", count: 9, pct: 0.13, color: "#94a3b8" },
      { name: "solvente", count: 8, pct: 0.12, color: "#94a3b8" },
      { name: "Inmueble desocupado", count: 8, pct: 0.12, color: "#94a3b8" },
      { name: "Titular fallecido", count: 7, pct: 0.10, color: "#94a3b8" },
      { name: "lo pensara", count: 6, pct: 0.09, color: "#94a3b8" },
      { name: "se niega a pagar", count: 5, pct: 0.07, color: "#94a3b8" },
      { name: "Inmueble con etiqueta roja", count: 5, pct: 0.07, color: "#94a3b8" },
      { name: "Inmueble con etiqueta amarilla", count: 4, pct: 0.06, color: "#94a3b8" },
      { name: "Confirmación del retiro del servicio", count: 4, pct: 0.06, color: "#94a3b8" },
      { name: "usuario pasara por oficina comercial", count: 3, pct: 0.04, color: "#94a3b8" },
      { name: "Usuario con deuda en otro servicio, pendiente por pago", count: 3, pct: 0.04, color: "#94a3b8" },
      { name: "Servicio Recuperadopor otro Canal", count: 3, pct: 0.04, color: "#94a3b8" },
      { name: "Pendiente por fusión de la roseta", count: 1, pct: 0.01, color: "#94a3b8" },
      { name: "Pendiente por construcción acometida interna", count: 1, pct: 0.01, color: "#94a3b8" },
      { name: "Pendiente por Cable Drop", count: 1, pct: 0.01, color: "#94a3b8" },
      { name: "Pasara por la oficina", count: 1, pct: 0.01, color: "#94a3b8" },
      { name: "ONT dañado", count: 1, pct: 0.01, color: "#94a3b8" },
      { name: "no desea suministrar informacion", count: 1, pct: 0.01, color: "#94a3b8" }
    ],
    gestionRegional: [
      { name: "Andes", count: 544, pct: 12.78 },
      { name: "Capital", count: 691, pct: 16.23 },
      { name: "Central", count: 1176, pct: 27.63 },
      { name: "Guayana", count: 448, pct: 10.52 },
      { name: "Los Andes", count: 42, pct: 0.99 },
      { name: "Los Llanos", count: 566, pct: 13.30 },
      { name: "Occidente", count: 200, pct: 4.70 },
      { name: "Oriente", count: 590, pct: 13.86 }
    ]
  }
};

// CURRENT WORKING STATE (LOAD FROM LOCALSTORAGE IF AVAILABLE)
let ReportState = JSON.parse(localStorage.getItem("aba_ultra_report_state")) || JSON.parse(JSON.stringify(defaultState));
if (!ReportState.metrics || !ReportState.metrics.carteraGestionada || ReportState.metrics.carteraGestionada < 13000 || ReportState.dataVersion !== "2026-12-29-diciembre") {
  ReportState = JSON.parse(JSON.stringify(defaultState));
  localStorage.setItem("aba_ultra_report_state", JSON.stringify(ReportState));
}
if (ReportState.metrics.recuperadosEnCampanaAgosto === undefined) ReportState.metrics.recuperadosEnCampanaAgosto = 936;
if (ReportState.metrics.recuperadosPreCampanaAgosto === undefined) ReportState.metrics.recuperadosPreCampanaAgosto = 39;
if (ReportState.tipificaciones && ReportState.tipificaciones[1] && ReportState.tipificaciones[1].count === 1299) {
  ReportState.tipificaciones[1].count = 1518;
}
if (ReportState.tipificaciones && ReportState.tipificaciones[3] && ReportState.tipificaciones[3].count === 442) {
  ReportState.tipificaciones[3].count = 487;
}
if (ReportState.texts && ReportState.texts.footerTitleText) {
  ReportState.texts.footerTitleText = ReportState.texts.footerTitleText.replace(/^(IMPULSO|IPULSO):\s*/i, "");
}
if (ReportState.texts && !ReportState.texts.footerImpulsoPrefix) {
  ReportState.texts.footerImpulsoPrefix = "IMPULSO:";
}
if (!ReportState.smsMetrics) ReportState.smsMetrics = JSON.parse(JSON.stringify(defaultState.smsMetrics));
if (!ReportState.mantenteConectado) ReportState.mantenteConectado = JSON.parse(JSON.stringify(defaultState.mantenteConectado));
if (ReportState.mantenteConectado.avanceAtencion === undefined) ReportState.mantenteConectado.avanceAtencion = 62.36;
if (ReportState.mantenteConectado.retencionExitosa === undefined) ReportState.mantenteConectado.retencionExitosa = 31.31;
if (ReportState.mantenteConectado.talentoHumanoAsignado === undefined) ReportState.mantenteConectado.talentoHumanoAsignado = ReportState.mantenteConectado.fuerzaVenta || 41;
if (!ReportState.activeCampaign) ReportState.activeCampaign = "reconectate";
if (ReportState.metrics && (ReportState.metrics.universo === 20040 || !ReportState.metrics.universo || ReportState.metrics.metaPct > 100 || (ReportState.metrics.universo === 29040 && (ReportState.metrics.metaPct === 20 || ReportState.metrics.metaPct === 32.3933 || ReportState.metrics.metaPct === 13.8017)))) {
  ReportState.metrics.universo = 30770;
  ReportState.metrics.metaPct = 13.0257;
}
if (ReportState.mantenteConectado && (ReportState.mantenteConectado.universo === 20040 || ReportState.mantenteConectado.universo === 29040 || ReportState.mantenteConectado.universo === 30770 || !ReportState.mantenteConectado.universo || ReportState.mantenteConectado.metaPct > 100)) {
  ReportState.mantenteConectado.universo = 6826;
  ReportState.mantenteConectado.metaPct = 20.00;
}

// SAVE STATE TO LOCALSTORAGE
function saveState() {
  localStorage.setItem("aba_ultra_report_state", JSON.stringify(ReportState));
}

// SYSTEM DATE & TIME AUTOMATIC FORMATTER
function getSystemDateAndFormattedTime() {
  const now = new Date();
  const day = String(now.getDate()).padStart(2, '0');
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const year = now.getFullYear();
  const systemDate = `${day}/${month}/${year}`;

  let hours = now.getHours();
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const ampm = hours >= 12 ? 'p.m.' : 'a.m.';
  hours = hours % 12;
  hours = hours ? hours : 12;
  const formattedHours = String(hours).padStart(2, '0');
  const systemTime = `${formattedHours}:${minutes} ${ampm}`;

  return { systemDate, systemTime };
}

function updateSystemDateAndTime() {
  const { systemDate, systemTime } = getSystemDateAndFormattedTime();

  if (!ReportState.isManualStartDate) {
    let startRange = "03/08/2026";
    if (ReportState.texts.startDateDisplay && ReportState.texts.startDateDisplay.includes("-")) {
      startRange = ReportState.texts.startDateDisplay.split("-")[0].trim();
    }
    ReportState.texts.startDateDisplay = `${startRange} - ${systemDate}`;
  }

  if (!ReportState.isManualFooterDate) {
    ReportState.texts.footerDateDisplay = systemDate;
  }

  if (!ReportState.isManualTime) {
    ReportState.texts.timeDisplay = systemTime;
  }
}

// DYNAMIC MONTHS STATE MANAGEMENT & SYNC
function ensureMonthsData() {
  if (!ReportState.months || !Array.isArray(ReportState.months) || ReportState.months.length === 0) {
    ReportState.months = [
      { id: "agosto", name: "Agosto", enCampana: ReportState.metrics.recuperadosEnCampanaAgosto !== undefined ? Number(ReportState.metrics.recuperadosEnCampanaAgosto) : 935, preCampana: ReportState.metrics.recuperadosPreCampanaAgosto !== undefined ? Number(ReportState.metrics.recuperadosPreCampanaAgosto) : 39, color: "#66FFFF" },
      { id: "septiembre", name: "Septiembre", enCampana: ReportState.metrics.recuperadosEnCampanaSeptiembre !== undefined ? Number(ReportState.metrics.recuperadosEnCampanaSeptiembre) : 523, preCampana: ReportState.metrics.recuperadosPreCampanaSeptiembre !== undefined ? Number(ReportState.metrics.recuperadosPreCampanaSeptiembre) : 0, color: "#FF00A8" },
      { id: "octubre", name: "Octubre", enCampana: ReportState.metrics.recuperadosEnCampanaOctubre !== undefined ? Number(ReportState.metrics.recuperadosEnCampanaOctubre) : 384, preCampana: ReportState.metrics.recuperadosPreCampanaOctubre !== undefined ? Number(ReportState.metrics.recuperadosPreCampanaOctubre) : 0, color: "#FFED00" },
      { id: "noviembre", name: "Noviembre", enCampana: ReportState.metrics.recuperadosEnCampanaNoviembre !== undefined ? Number(ReportState.metrics.recuperadosEnCampanaNoviembre) : 474, preCampana: ReportState.metrics.recuperadosPreCampanaNoviembre !== undefined ? Number(ReportState.metrics.recuperadosPreCampanaNoviembre) : 0, color: "#00bfa5" },
      { id: "diciembre", name: "Diciembre", enCampana: ReportState.metrics.recuperadosEnCampanaDiciembre !== undefined ? Number(ReportState.metrics.recuperadosEnCampanaDiciembre) : 237, preCampana: ReportState.metrics.recuperadosPreCampanaDiciembre !== undefined ? Number(ReportState.metrics.recuperadosPreCampanaDiciembre) : 0, color: "#38bdf8" }
    ];
  } else {
    if (!ReportState.months.some(m => m.id === "noviembre")) {
      ReportState.months.push({
        id: "noviembre",
        name: "Noviembre",
        enCampana: ReportState.metrics.recuperadosEnCampanaNoviembre !== undefined ? Number(ReportState.metrics.recuperadosEnCampanaNoviembre) : 474,
        preCampana: 0,
        color: "#00bfa5"
      });
    }
    if (!ReportState.months.some(m => m.id === "diciembre")) {
      ReportState.months.push({
        id: "diciembre",
        name: "Diciembre",
        enCampana: ReportState.metrics.recuperadosEnCampanaDiciembre !== undefined ? Number(ReportState.metrics.recuperadosEnCampanaDiciembre) : 237,
        preCampana: 0,
        color: "#38bdf8"
      });
    }
  }
}

// DATE & TIME PICKER HANDLERS
function applyPickerEndDate(dateVal) {
  if (!dateVal) return;
  const parts = dateVal.split("-");
  if (parts.length !== 3) return;
  const [year, month, day] = parts;
  const formattedEndDate = `${day}/${month}/${year}`;

  let startRange = "03/08/2026";
  if (ReportState.texts.startDateDisplay && ReportState.texts.startDateDisplay.includes("-")) {
    startRange = ReportState.texts.startDateDisplay.split("-")[0].trim();
  }

  const newDateRange = `${startRange} - ${formattedEndDate}`;
  ReportState.texts.startDateDisplay = newDateRange;
  ReportState.texts.footerDateDisplay = formattedEndDate;
  ReportState.isManualStartDate = true;
  ReportState.isManualFooterDate = true;

  const inpModal = document.getElementById("inpTextStartDate");
  if (inpModal) inpModal.value = newDateRange;

  const inpDrawer = document.getElementById("inpStartDate");
  if (inpDrawer) inpDrawer.value = newDateRange;

  const elStart = document.getElementById("startDateDisplay");
  if (elStart) elStart.innerText = newDateRange;

  const elFooter = document.getElementById("footerDateDisplay");
  if (elFooter) elFooter.innerText = formattedEndDate;

  saveState();
}

function applyPickerTime(timeVal) {
  if (!timeVal) return;
  const parts = timeVal.split(":");
  if (parts.length !== 2) return;
  let hours = parseInt(parts[0], 10);
  const minutes = parts[1];
  const ampm = hours >= 12 ? 'p.m.' : 'a.m.';
  hours = hours % 12;
  hours = hours ? hours : 12;
  const formattedHours = String(hours).padStart(2, '0');
  const formattedTime = `${formattedHours}:${minutes} ${ampm}`;

  ReportState.texts.timeDisplay = formattedTime;
  ReportState.isManualTime = true;

  const inpModal = document.getElementById("inpTextTimeDisplay");
  if (inpModal) inpModal.value = formattedTime;

  const inpDrawer = document.getElementById("inpTimeDisplay");
  if (inpDrawer) inpDrawer.value = formattedTime;

  const elTime = document.getElementById("timeDisplay");
  if (elTime) elTime.innerText = formattedTime;

  saveState();
}

function resetSystemDateAuto() {
  ReportState.isManualStartDate = false;
  ReportState.isManualFooterDate = false;
  if (typeof renderAll === 'function') renderAll();
  if (typeof populateEditorInputs === 'function') populateEditorInputs();
  saveState();
}

function resetSystemTimeAuto() {
  ReportState.isManualTime = false;
  if (typeof renderAll === 'function') renderAll();
  if (typeof populateEditorInputs === 'function') populateEditorInputs();
  saveState();
}

function resetDefaults() {
  if (confirm("¿Está seguro de restablecer todos los textos y métricas a los valores originales?")) {
    localStorage.removeItem("aba_ultra_report_state");
    ReportState = JSON.parse(JSON.stringify(defaultState));
    if (typeof renderAll === 'function') renderAll();
    if (typeof populateEditorInputs === 'function') populateEditorInputs();
  }
}

