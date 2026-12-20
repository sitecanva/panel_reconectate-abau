/**
 * TEXT EDITOR & DRAWER CONTROL PANEL MODULE
 */

function updateLiveText(targetId, newValue) {
  if (targetId === "startDateDisplay") ReportState.isManualStartDate = true;
  if (targetId === "timeDisplay") ReportState.isManualTime = true;
  if (targetId === "footerDateDisplay") ReportState.isManualFooterDate = true;

  ReportState.texts[targetId] = newValue;
  const el = document.getElementById(targetId);
  if (el) el.innerText = newValue;
  saveState();
}

function updateMetric(metricKey, newValue) {
  ReportState.metrics[metricKey] = Number(newValue);
  if (typeof renderAll === 'function') renderAll();
  saveState();
}

function updateTipificacionCount(index, newValue) {
  if (ReportState.tipificaciones && ReportState.tipificaciones[index]) {
    ReportState.tipificaciones[index].count = Number(newValue);
    if (index === 0) {
      ReportState.metrics.recuperadosEnCampana = Number(newValue);
    }
    if (typeof renderAll === 'function') renderAll();
    saveState();
  }
}

function updateRegionalData(regionName, newValue) {
  const region = ReportState.regions ? ReportState.regions.find(r => r.name === regionName) : null;
  if (region) {
    region.recuperados = Number(newValue);
    if (typeof renderAll === 'function') renderAll();
    saveState();
  }
}

// DRAWER TOGGLE & TAB SWITCHING
function toggleEditorDrawer() {
  const drawer = document.getElementById("editorDrawer");
  const backdrop = document.getElementById("drawerBackdrop");
  if (drawer && backdrop) {
    drawer.classList.toggle("open");
    backdrop.classList.toggle("active");
  }
}

function switchEditorTab(tabId) {
  document.querySelectorAll(".drawer-tab-btn").forEach(btn => btn.classList.remove("active"));
  document.querySelectorAll(".drawer-tab-content").forEach(content => content.classList.remove("active"));

  const btn = document.getElementById(`btn-${tabId}`);
  const content = document.getElementById(tabId);
  if (btn) btn.classList.add("active");
  if (content) content.classList.add("active");
}

function manualSaveStateAlert() {
  saveState();
  alert("💾 ¡Todos los datos y configuraciones del reporte fueron guardados y conservados en tiempo real con éxito!");
}

function openTextEditorModal() {
  const t = ReportState.texts;
  const setVal = (id, val) => {
    const el = document.getElementById(id);
    if (el && val !== undefined) el.value = val;
  };

  setVal("inpTextBrandBadge", t.brandBadgeText || "Aba Ultra");
  setVal("inpTextSubHeader", t.subHeaderText || "REPORTE DE RENDIMIENTO");
  setVal("inpTextCampaignSubTitle", t.campaignSubTitleVal || "CAMPAÑA: RECONÉCTATE CON ABA ULTRA");
  setVal("inpTextMainTitle", t.mainTitleHeader || "REPORTE EJECUTIVO GESTIÓN Y RECUPERACIÓN");
  setVal("inpTextStartDate", t.startDateDisplay || "03/08/2026 - 23/09/2026");
  setVal("inpTextTimeDisplay", t.timeDisplay || "06:30 p.m.");
  setVal("inpTextChannelDisplay", t.channelDisplay || "Gestión de Llamadas Salientes");

  const h1Title = document.getElementById("hkpContactabilidadTitle")?.innerText || "Contactabilidad Efectiva Saliente";
  const h1Desc = document.getElementById("hkpContactabilidadDesc")?.innerText || "De los 13.234 clientes gestionados, se logran 5.530 llamadas efectivas (41,79%).";
  const h2Title = document.getElementById("hkpEsfuerzoTitle")?.innerText || "Avance Operativo sobre la Meta";
  const h2Desc = document.getElementById("hkpEsfuerzoDesc")?.innerText || "Se ha alcanzado un 330,19% de cobertura de la meta global. Este indicador mide el esfuerzo que realiza el equipo para alcanzar el 32,88% de la meta de recuperación establecida.";
  const h3Title = document.getElementById("hkpProporcionTitle")?.innerText || "Proporción: Aceptación y Apertura al Servicio";
  const h3Desc = document.getElementById("hkpProporcionDesc")?.innerText || "De los 5.530 contactos realizados, aproximadamente 25 de cada 100 mostraron interés en recuperar el servicio de Aba Ultra.";

  setVal("inpTextHallazgo1Title", h1Title);
  setVal("inpTextHallazgo1Desc", h1Desc);
  setVal("inpTextHallazgo2Title", h2Title);
  setVal("inpTextHallazgo2Desc", h2Desc);
  setVal("inpTextHallazgo3Title", h3Title);
  setVal("inpTextHallazgo3Desc", h3Desc);

  const currentQuote = document.getElementById("hkpTasaActualQuote")?.innerText || "32,88%";
  const currentFactorText = document.getElementById("hkpFactorTextoQuote")?.innerText || "16 veces superior";
  const fullQuoteText = `"Históricamente, la tasa de recuperación se situaba en un 2%. Con la campaña "Reconéctate con Aba Ultra", este indicador alcanzó un ${currentQuote}. Lo que representa un desempeño ${currentFactorText} al promedio histórico."`;
  setVal("inpTextHitoQuote", fullQuoteText);

  let cleanFooterTitle = t.footerTitleText || "INFOGRAFÍA EJECUTIVA - ABA ULTRA";
  cleanFooterTitle = cleanFooterTitle.replace(/^(IMPULSO|IPULSO):\s*/i, "");

  setVal("inpTextFooterImpulsoPrefix", t.footerImpulsoPrefix || "IMPULSO:");
  setVal("inpTextFooterTitle", cleanFooterTitle);
  setVal("inpTextFooterDate", t.footerDateDisplay || "23/09/2026");
  setVal("inpTextFooterElaborado", t.footerElaboradoText || "Gcia. Mercadeo Hogares - Mercados Masivos (VPSS)");
  setVal("inpTextFooterFuente", t.footerFuenteText || "Gcia. Servicios Masivos - Mercados Masivos (VPSS)");

  const modal = document.getElementById("textEditorModal");
  const backdrop = document.getElementById("textEditorBackdrop");
  if (modal && backdrop) {
    modal.style.display = "flex";
    backdrop.style.display = "block";
    modal.classList.remove("hidden");
    modal.classList.add("active-modal");
    backdrop.classList.remove("hidden");
    setTimeout(() => { backdrop.classList.add("opacity-100"); }, 10);
  }
}

function closeTextEditorModal() {
  const modal = document.getElementById("textEditorModal");
  const backdrop = document.getElementById("textEditorBackdrop");
  if (modal && backdrop) {
    backdrop.classList.remove("opacity-100");
    setTimeout(() => {
      modal.style.display = "none";
      backdrop.style.display = "none";
      modal.classList.add("hidden");
      modal.classList.remove("active-modal");
      backdrop.classList.add("hidden");
    }, 200);
  }
}

function recalculateHitoQuoteInModal() {
  const universo = Number(ReportState.metrics.universo) || 29040;
  const metaPct = Number(ReportState.metrics.metaPct) || 20.0;
  const metaGlobal = Math.round(universo * (metaPct / 100));
  const recCampana = Number(ReportState.metrics.recuperadosEnCampana) || 1279;
  const conversionPct = metaGlobal > 0 ? (recCampana / metaGlobal) * 100 : 0;
  const conversionFormatted = conversionPct.toFixed(2).replace('.', ',') + "%";

  const factorExact = (conversionPct / 2.0).toFixed(2);
  const factorRound = Math.round(conversionPct / 2.0);

  const updatedQuote = `"Históricamente, la tasa de recuperación se situaba en un 2%. Con la campaña "Reconéctate con Aba Ultra", este indicador alcanzó un ${conversionFormatted}. Lo que representa un desempeño ${factorRound} veces superior al promedio histórico."`;
  
  const quoteArea = document.getElementById("inpTextHitoQuote");
  if (quoteArea) quoteArea.value = updatedQuote;

  const resultEl = document.getElementById("textHitoFormulaResult");
  if (resultEl) resultEl.innerText = `${conversionFormatted} / 2% = x${factorExact} ≈ ${factorRound} veces`;
}

function saveTextEditorModal() {
  const getVal = (id) => document.getElementById(id)?.value || "";

  const newStartDate = getVal("inpTextStartDate");
  const newTime = getVal("inpTextTimeDisplay");
  const newFooterDate = getVal("inpTextFooterDate");

  if (newStartDate && newStartDate !== ReportState.texts.startDateDisplay) {
    ReportState.texts.startDateDisplay = newStartDate;
    ReportState.isManualStartDate = true;
  }
  if (newTime && newTime !== ReportState.texts.timeDisplay) {
    ReportState.texts.timeDisplay = newTime;
    ReportState.isManualTime = true;
  }
  if (newFooterDate && newFooterDate !== ReportState.texts.footerDateDisplay) {
    ReportState.texts.footerDateDisplay = newFooterDate;
    ReportState.isManualFooterDate = true;
  }

  ReportState.texts.brandBadgeText = getVal("inpTextBrandBadge") || "Aba Ultra";
  ReportState.texts.subHeaderText = getVal("inpTextSubHeader");
  ReportState.texts.campaignSubTitleVal = getVal("inpTextCampaignSubTitle");
  ReportState.texts.mainTitleHeader = getVal("inpTextMainTitle");
  ReportState.texts.channelDisplay = getVal("inpTextChannelDisplay");

  ReportState.texts.footerImpulsoPrefix = getVal("inpTextFooterImpulsoPrefix") || "IMPULSO:";
  let rawTitle = getVal("inpTextFooterTitle") || "INFOGRAFÍA EJECUTIVA - ABA ULTRA";
  ReportState.texts.footerTitleText = rawTitle.replace(/^(IMPULSO|IPULSO):\s*/i, "");
  ReportState.texts.footerElaboradoText = getVal("inpTextFooterElaborado");
  ReportState.texts.footerFuenteText = getVal("inpTextFooterFuente");

  const h1Title = getVal("inpTextHallazgo1Title");
  const h1Desc = getVal("inpTextHallazgo1Desc");
  const h2Title = getVal("inpTextHallazgo2Title");
  const h2Desc = getVal("inpTextHallazgo2Desc");
  const h3Title = getVal("inpTextHallazgo3Title");
  const h3Desc = getVal("inpTextHallazgo3Desc");

  const elH1Title = document.getElementById("hkpContactabilidadTitle");
  const elH1Desc = document.getElementById("hkpContactabilidadDesc");
  const elH2Title = document.getElementById("hkpEsfuerzoTitle");
  const elH2Desc = document.getElementById("hkpEsfuerzoDesc");
  const elH3Title = document.getElementById("hkpProporcionTitle");
  const elH3Desc = document.getElementById("hkpProporcionDesc");

  if (elH1Title) elH1Title.innerText = h1Title;
  if (elH1Desc) elH1Desc.innerText = h1Desc;
  if (elH2Title) elH2Title.innerText = h2Title;
  if (elH2Desc) elH2Desc.innerText = h2Desc;
  if (elH3Title) elH3Title.innerText = h3Title;
  if (elH3Desc) elH3Desc.innerText = h3Desc;

  if (typeof renderAll === 'function') renderAll();
  saveState();
  closeTextEditorModal();

  alert("⚡ ¡Textos, encabezados y créditos del pie actualizados y conservados automáticamente!");
}

// DRAWER PLAIN TEXT TAB HANDLERS
function loadExampleTemplateToDrawerText() {
  const textarea = document.getElementById("drawerPlainTextContainer");
  if (textarea && typeof exampleTemplateText !== 'undefined') textarea.value = exampleTemplateText;
}

function loadCurrentStateToDrawerText() {
  const textarea = document.getElementById("drawerPlainTextContainer");
  if (textarea && typeof generatePlainTextReport === 'function') textarea.value = generatePlainTextReport();
}

function handleDrawerTxtFileSelect(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(e) {
    const content = e.target.result;
    const textarea = document.getElementById("drawerPlainTextContainer");
    if (textarea) textarea.value = content;
  };
  reader.readAsText(file);
}

function processDrawerPlainTextReport() {
  const textarea = document.getElementById("drawerPlainTextContainer");
  if (!textarea || !textarea.value.trim()) {
    alert("Por favor ingrese o pegue el texto de métricas antes de procesar.");
    return;
  }
  
  const mainTextarea = document.getElementById("plainTextContainer");
  if (mainTextarea) mainTextarea.value = textarea.value;
  if (typeof processPlainTextReport === 'function') processPlainTextReport();
}
