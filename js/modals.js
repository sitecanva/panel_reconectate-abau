/**
 * PERIOD, CHANNEL, AND MONTHLY MODALS MODULE
 */

// PERIOD SWITCHER & MODAL TRIGGER
function switchPeriod(periodKey) {
  ReportState.currentPeriod = periodKey;
  const btnAug = document.getElementById("btnPeriodAgosto");
  const btnSep = document.getElementById("btnPeriodSeptiembre");
  const btnOct = document.getElementById("btnPeriodOctubre");
  const btnNov = document.getElementById("btnPeriodNoviembre");
  const btnDic = document.getElementById("btnPeriodDiciembre");

  if (btnAug) btnAug.className = "flex-1 min-w-[56px] px-2.5 sm:px-3 py-2 rounded-xl border border-[#FF00A8] text-xs font-black text-[#FF00A8] hover:bg-[#FF00A8]/20 transition text-center whitespace-nowrap cursor-pointer " + (periodKey === 'agosto' ? 'bg-[#FF00A8]/30 shadow-[0_0_15px_rgba(255,0,168,0.25)]' : 'bg-[#FF00A8]/10');
  if (btnSep) btnSep.className = "flex-1 min-w-[56px] px-2.5 sm:px-3 py-2 rounded-xl border border-[#66FFFF] text-xs font-black text-[#66FFFF] hover:bg-[#66FFFF]/20 transition text-center whitespace-nowrap cursor-pointer " + (periodKey === 'septiembre' ? 'bg-[#66FFFF]/30 shadow-[0_0_15px_rgba(102,255,255,0.25)]' : 'bg-[#66FFFF]/10');
  if (btnOct) btnOct.className = "flex-1 min-w-[56px] px-2.5 sm:px-3 py-2 rounded-xl border border-[#FFED00] text-xs font-black text-[#FFED00] hover:bg-[#FFED00]/20 transition text-center whitespace-nowrap cursor-pointer " + (periodKey === 'octubre' ? 'bg-[#FFED00]/30 shadow-[0_0_15px_rgba(255,237,0,0.25)]' : 'bg-[#FFED00]/10');
  if (btnNov) btnNov.className = "flex-1 min-w-[56px] px-2.5 sm:px-3 py-2 rounded-xl border border-[#00bfa5] text-xs font-black text-[#00bfa5] hover:bg-[#00bfa5]/20 transition text-center whitespace-nowrap cursor-pointer " + (periodKey === 'noviembre' ? 'bg-[#00bfa5]/30 shadow-[0_0_15px_rgba(0,191,165,0.25)]' : 'bg-[#00bfa5]/10');
  if (btnDic) btnDic.className = "flex-1 min-w-[56px] px-2.5 sm:px-3 py-2 rounded-xl border border-[#38bdf8] text-xs font-black text-[#38bdf8] hover:bg-[#38bdf8]/20 transition text-center whitespace-nowrap cursor-pointer " + (periodKey === 'diciembre' ? 'bg-[#38bdf8]/30 shadow-[0_0_15px_rgba(56,189,248,0.25)]' : 'bg-[#38bdf8]/10');

  const badge = document.getElementById("viewModeBadge");
  if (badge) badge.innerText = `Vista: ${periodKey.toUpperCase()}`;

  if (periodKey === 'agosto') {
    openAgostoModal();
  } else if (periodKey === 'septiembre') {
    openSeptiembreModal();
  } else if (periodKey === 'octubre') {
    openOctubreModal();
  } else if (periodKey === 'noviembre') {
    openNoviembreModal();
  } else if (periodKey === 'diciembre') {
    openDiciembreModal();
  }
}

// CAMPAIGN SWITCHER (RECONÉCTATE VS MANTENTE CONECTADO)
function switchCampaign(campaignKey) {
  ReportState.activeCampaign = campaignKey;

  const btn1 = document.getElementById("btnSlidingCampana1");
  const btn2 = document.getElementById("btnSlidingCampana2");

  const viewLlamadas = document.getElementById("viewLlamadasSection");
  const viewSMS = document.getElementById("viewSMSSection");
  const viewMantente = document.getElementById("viewMantenteConectadoSection");
  const subtitleEl = document.getElementById("campaignSubTitleVal");

  // Period controls
  const btnAug = document.getElementById("btnPeriodAgosto");
  const btnSep = document.getElementById("btnPeriodSeptiembre");
  const btnOct = document.getElementById("btnPeriodOctubre");
  const btnNov = document.getElementById("btnPeriodNoviembre");

  // Communication channel control
  const btnSMSChannel = document.getElementById("btnViewSMS");

  if (campaignKey === 'reconectate') {
    if (btn1) btn1.className = "px-3.5 py-1.5 text-xs font-black rounded-lg transition-all duration-300 bg-[#0a2540] border border-[#66FFFF]/70 text-[#66FFFF] shadow-neon-cyan flex items-center gap-2 cursor-pointer";
    if (btn2) btn2.className = "px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all duration-300 text-slate-400 hover:text-white border border-transparent flex items-center gap-2 cursor-pointer";

    if (subtitleEl) subtitleEl.innerText = ReportState.texts.campaignSubTitleVal || "CAMPAÑA RECONÉCTATE CON ABA ULTRA";

    // Restore period fieldset & buttons
    const fieldsetPeriod = document.getElementById("periodFieldsetContainer");
    if (fieldsetPeriod) fieldsetPeriod.classList.remove("hidden");

    if (btnAug) btnAug.classList.remove("hidden");
    if (btnSep) btnSep.classList.remove("hidden");
    if (btnOct) {
      btnOct.classList.remove("hidden", "cursor-not-allowed", "opacity-80", "opacity-90");
      btnOct.disabled = false;
    }
    if (btnNov) {
      btnNov.classList.remove("hidden", "cursor-not-allowed", "opacity-80", "opacity-90");
      btnNov.disabled = false;
    }
    if (typeof renderPeriodButtons === 'function') renderPeriodButtons();

    // Restore channel buttons for Reconéctate
    const btnLlamadasChannel = document.getElementById("btnViewLlamadas");
    const btnIvrChannel = document.getElementById("btnViewIvr");
    const channelDisplayEl = document.getElementById("channelDisplay");

    if (btnLlamadasChannel) {
      btnLlamadasChannel.style.display = "";
      btnLlamadasChannel.classList.remove("hidden");
    }
    if (btnSMSChannel) {
      btnSMSChannel.style.display = "";
      btnSMSChannel.classList.remove("hidden");
    }
    if (btnIvrChannel) {
      btnIvrChannel.style.display = "none";
      btnIvrChannel.classList.add("hidden");
    }

    if (channelDisplayEl) {
      channelDisplayEl.innerText = ReportState.currentChannel === 'sms' ? "SMS Saliente" : (ReportState.texts.channelDisplay || "Gestión de Llamadas Salientes");
    }

    if (viewMantente) viewMantente.classList.add("hidden");

    if (ReportState.currentChannel === 'sms') {
      if (viewLlamadas) viewLlamadas.classList.add("hidden");
      if (viewSMS) {
        viewSMS.classList.remove("hidden");
        viewSMS.classList.add("flex");
      }
    } else {
      if (viewLlamadas) viewLlamadas.classList.remove("hidden");
      if (viewSMS) viewSMS.classList.add("hidden");
    }
  } else {
    // Mantente Conectado
    if (btn2) btn2.className = "px-3.5 py-1.5 text-xs font-black rounded-lg transition-all duration-300 bg-[#0a2540] border border-[#FFED00]/70 text-[#FFED00] shadow-neon-yellow flex items-center gap-2 cursor-pointer";
    if (btn1) btn1.className = "px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all duration-300 text-slate-400 hover:text-white border border-transparent flex items-center gap-2 cursor-pointer";

    if (subtitleEl) subtitleEl.innerText = "PLAN ESPECIAL DE COBRANZAS - DERIVADO RECONECTADO";

    // Hide period fieldset & all period buttons for Mantente Conectado
    const fieldsetPeriod = document.getElementById("periodFieldsetContainer");
    if (fieldsetPeriod) {
      fieldsetPeriod.style.display = "none";
      fieldsetPeriod.classList.add("hidden");
    }

    const buttonsContainer = document.getElementById("periodButtonsContainer");
    if (buttonsContainer) {
      buttonsContainer.style.display = "none";
      buttonsContainer.classList.add("hidden");
    }

    ['btnPeriodAgosto', 'btnPeriodSeptiembre', 'btnPeriodOctubre', 'btnPeriodNoviembre', 'btnPeriodDiciembre', 'btnPeriod_agosto', 'btnPeriod_septiembre', 'btnPeriod_octubre', 'btnPeriod_noviembre', 'btnPeriod_diciembre'].forEach(id => {
      const el = document.getElementById(id);
      if (el) {
        el.style.display = "none";
        el.classList.add("hidden");
      }
    });

    // Hide "Llamadas" and "SMS Saliente" buttons, highlight "Llamada IVR" button
    const btnLlamadasChannel = document.getElementById("btnViewLlamadas");
    const btnIvrChannel = document.getElementById("btnViewIvr");
    const channelDisplayEl = document.getElementById("channelDisplay");

    if (btnLlamadasChannel) {
      btnLlamadasChannel.style.display = "none";
      btnLlamadasChannel.classList.add("hidden");
    }
    if (btnSMSChannel) {
      btnSMSChannel.style.display = "none";
      btnSMSChannel.classList.add("hidden");
    }
    if (btnIvrChannel) {
      btnIvrChannel.style.display = "inline-flex";
      btnIvrChannel.classList.remove("hidden");
      btnIvrChannel.className = "px-3.5 py-1.5 text-xs font-black rounded-lg transition-all bg-[#0a2540] border border-[#FFED00]/70 text-[#FFED00] shadow-neon-yellow flex items-center gap-1 cursor-default";
      btnIvrChannel.innerHTML = '<i class="fa-solid fa-headset mr-1"></i> Gestión de Llamadas Salientes';
    }

    if (channelDisplayEl) {
      channelDisplayEl.innerText = "Gestión de Llamadas Salientes";
    }

    if (viewLlamadas) viewLlamadas.classList.add("hidden");
    if (viewSMS) viewSMS.classList.add("hidden");
    if (viewMantente) {
      viewMantente.classList.remove("hidden");
      viewMantente.classList.add("flex");
    }

    if (typeof renderMantenteConectado === 'function') renderMantenteConectado();
  }
  saveState();
}

// CHANNEL SWITCHER
function switchChannelView(channelKey) {
  ReportState.currentChannel = channelKey;
  const btnLlamadas = document.getElementById("btnViewLlamadas");
  const btnSMS = document.getElementById("btnViewSMS");

  const viewLlamadas = document.getElementById("viewLlamadasSection");
  const viewSMS = document.getElementById("viewSMSSection");
  const viewMantente = document.getElementById("viewMantenteConectadoSection");

  if (ReportState.activeCampaign === 'mantente_conectado') {
    switchCampaign('reconectate');
  }

  if (channelKey === 'llamadas') {
    if (btnLlamadas) btnLlamadas.className = "px-3.5 py-1.5 text-xs font-black rounded-lg transition-all bg-[#0a2540] border border-[#66FFFF]/70 text-[#66FFFF] shadow-neon-cyan";
    if (btnSMS) btnSMS.className = "px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all text-slate-400 hover:text-white border border-transparent";
    if (viewLlamadas) viewLlamadas.classList.remove("hidden");
    if (viewSMS) viewSMS.classList.add("hidden");
    if (viewMantente) viewMantente.classList.add("hidden");
  } else {
    if (btnSMS) btnSMS.className = "px-3.5 py-1.5 text-xs font-black rounded-lg transition-all bg-[#0a2540] border border-[#FF00A8]/70 text-[#FF00A8] shadow-neon-magenta";
    if (btnLlamadas) btnLlamadas.className = "px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all text-slate-400 hover:text-white border border-transparent";
    if (viewLlamadas) viewLlamadas.classList.add("hidden");
    if (viewSMS) {
      viewSMS.classList.remove("hidden");
      viewSMS.classList.add("flex");
    }
    if (viewMantente) viewMantente.classList.add("hidden");
  }
  if (typeof renderSMSData === 'function') renderSMSData();
}

// TOGGLE CASOS SIN RESPUESTA ACCORDION
function toggleCasosSinRespuesta() {
  const container = document.getElementById("casosSinRespuestaCollapsible");
  const icon = document.getElementById("btnToggleCasosIcon");
  const text = document.getElementById("btnToggleCasosText");

  if (!container) return;
  if (container.classList.contains("hidden")) {
    container.classList.remove("hidden");
    if (icon) icon.style.transform = "rotate(180deg)";
    if (text) text.innerText = "Ocultar detalles";
  } else {
    container.classList.add("hidden");
    if (icon) icon.style.transform = "rotate(0deg)";
    if (text) text.innerText = "Ver detalles";
  }
}

// TOGGLE TIPO DE GESTIÓN (MANTENTE CONECTADO) ACCORDION
function toggleTipoGestionMantente() {
  const container = document.getElementById("tipoGestionCollapsible");
  const icon = document.getElementById("btnToggleTipoGestionIcon");
  const text = document.getElementById("btnToggleTipoGestionText");
  const badge = document.getElementById("badgeDeslizaTipoGestion");

  if (!container) return;
  if (container.classList.contains("hidden")) {
    container.classList.remove("hidden");
    if (icon) icon.style.transform = "rotate(180deg)";
    if (text) text.innerText = "Ocultar detalles";
    if (badge) badge.classList.remove("hidden");
  } else {
    container.classList.add("hidden");
    if (icon) icon.style.transform = "rotate(0deg)";
    if (text) text.innerText = "Ver detalles";
    if (badge) badge.classList.add("hidden");
  }
}

// TOGGLE SUB-FILAS CATEGORIAS 11 AL 36 (OTROS)
function toggleOtrosTipificaciones() {
  const rows = document.querySelectorAll(".otros-tipificacion-row");
  const icon = document.getElementById("iconToggleOtros");
  const text = document.getElementById("textToggleOtros");
  if (!rows || rows.length === 0) return;

  const isHidden = rows[0].classList.contains("hidden");
  rows.forEach(r => {
    if (isHidden) {
      r.classList.remove("hidden");
    } else {
      r.classList.add("hidden");
    }
  });

  if (icon) {
    icon.style.transform = isHidden ? "rotate(180deg)" : "rotate(0deg)";
  }
  if (text) {
    text.innerText = isHidden ? "Ocultar" : `Desplegar (${rows.length})`;
  }
}

// FILTER REGIONAL TABLE BY SEARCH QUERY
function filterRegionalTable(query) {
  const rows = document.querySelectorAll("#tblRegionalData tbody tr");
  const q = query.toLowerCase();

  rows.forEach(row => {
    const text = row.innerText.toLowerCase();
    row.style.display = text.includes(q) ? "" : "none";
  });
}

// EXPORT TABLE TO CSV
function exportTableToCSV(tableId, filename) {
  const table = document.getElementById(tableId);
  if (!table) return;

  let csv = [];
  const rows = table.querySelectorAll("tr");

  for (let i = 0; i < rows.length; i++) {
    let row = [], cols = rows[i].querySelectorAll("td, th");
    for (let j = 0; j < cols.length - 1; j++) {
      row.push('"' + cols[j].innerText.trim().replace(/"/g, '""') + '"');
    }
    csv.push(row.join(","));
  }

  const csvFile = new Blob([csv.join("\n")], { type: "text/csv" });
  const downloadLink = document.createElement("a");
  downloadLink.download = filename;
  downloadLink.href = window.URL.createObjectURL(csvFile);
  downloadLink.style.display = "none";
  document.body.appendChild(downloadLink);
  downloadLink.click();
  document.body.removeChild(downloadLink);
}

// AGOSTO RESUMEN MODAL HANDLERS
function openAgostoModal() {
  renderAgostoModalData();
  const modal = document.getElementById("agostoModal");
  const backdrop = document.getElementById("agostoModalBackdrop");
  if (modal && backdrop) {
    modal.style.display = "flex";
    backdrop.style.display = "block";
    modal.classList.remove("hidden");
    modal.classList.add("active-modal");
    backdrop.classList.remove("hidden");
    setTimeout(() => { backdrop.classList.add("opacity-100"); }, 10);
  }
}

function closeAgostoModal() {
  const modal = document.getElementById("agostoModal");
  const backdrop = document.getElementById("agostoModalBackdrop");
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

function renderAgostoModalData() {
  const universo = Number(ReportState.metrics.universo) || 30770;
  const metaPct = Number(ReportState.metrics.metaPct) || 20.0;
  const metaGlobal = Math.round(universo * (metaPct / 100));

  const recCampana = Number(ReportState.metrics.recuperadosEnCampanaAgosto !== undefined ? ReportState.metrics.recuperadosEnCampanaAgosto : 907);
  const recPre = Number(ReportState.metrics.recuperadosPreCampanaAgosto !== undefined ? ReportState.metrics.recuperadosPreCampanaAgosto : 39);
  const totalAgosto = recCampana + recPre;

  const pctCampana = totalAgosto > 0 ? (recCampana / totalAgosto) * 100 : 0;
  const pctPre = totalAgosto > 0 ? (recPre / totalAgosto) * 100 : 0;
  const conversionPct = metaGlobal > 0 ? (recCampana / metaGlobal) * 100 : 0;

  const elTotal = document.getElementById("augRecTotal");
  const elRecCampana = document.getElementById("augRecEnCampana");
  const elRecCampanaPct = document.getElementById("augRecEnCampanaPct");
  const elRecPre = document.getElementById("augRecPreCampana");
  const elRecPrePct = document.getElementById("augRecPreCampanaPct");
  const barCampana = document.getElementById("augBarEnCampana");
  const barPre = document.getElementById("augBarPreCampana");

  const elConversionPct = document.getElementById("augConversionPct");
  const elRatio = document.getElementById("augRecRatio");
  const barConversion = document.getElementById("augConversionBar");
  const elMetaFixed = document.getElementById("augMetaFixedDisplay");

  if (elTotal) elTotal.innerText = totalAgosto.toLocaleString("es-VE");
  if (elRecCampana) elRecCampana.innerText = `${recCampana.toLocaleString("es-VE")} usu.`;
  if (elRecCampanaPct) elRecCampanaPct.innerText = `${pctCampana.toFixed(1).replace('.', ',')}%`;
  if (elRecPre) elRecPre.innerText = `${recPre.toLocaleString("es-VE")} usu.`;
  if (elRecPrePct) elRecPrePct.innerText = `${pctPre.toFixed(1).replace('.', ',')}%`;

  if (barCampana) barCampana.style.width = `${pctCampana.toFixed(2)}%`;
  if (barPre) barPre.style.width = `${pctPre.toFixed(2)}%`;

  if (elConversionPct) elConversionPct.innerText = `${conversionPct.toFixed(2).replace('.', ',')}%`;
  if (elRatio) elRatio.innerText = `(${recCampana.toLocaleString("es-VE")} / ${metaGlobal.toLocaleString("es-VE")})`;
  if (barConversion) barConversion.style.width = `${Math.min(conversionPct, 100).toFixed(2)}%`;
  if (elMetaFixed) elMetaFixed.innerText = `${metaGlobal.toLocaleString("es-VE")} usuarios (${(Math.floor(metaPct * 100 + 1e-9) / 100).toFixed(2).replace('.', ',')}% Cartera)`;
}
// SEPTIEMBRE RESUMEN MODAL HANDLERS
function openSeptiembreModal() {
  renderSeptiembreModalData();
  const modal = document.getElementById("septiembreModal");
  const backdrop = document.getElementById("septiembreModalBackdrop");
  if (modal && backdrop) {
    modal.style.display = "flex";
    backdrop.style.display = "block";
    modal.classList.remove("hidden");
    modal.classList.add("active-modal");
    backdrop.classList.remove("hidden");
    setTimeout(() => { backdrop.classList.add("opacity-100"); }, 10);
  }
}

function closeSeptiembreModal() {
  const modal = document.getElementById("septiembreModal");
  const backdrop = document.getElementById("septiembreModalBackdrop");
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

function renderSeptiembreModalData() {
  const universo = Number(ReportState.metrics.universo) || 30770;
  const metaPct = Number(ReportState.metrics.metaPct) || 20.0;
  const metaGlobal = Math.round(universo * (metaPct / 100));

  const recCampana = Number(ReportState.metrics.recuperadosEnCampanaSeptiembre !== undefined ? ReportState.metrics.recuperadosEnCampanaSeptiembre : ReportState.metrics.recuperadosEnCampana);
  const recPre = 0;
  const totalSeptiembre = recCampana;

  const pctCampana = 100;
  const conversionPct = metaGlobal > 0 ? (recCampana / metaGlobal) * 100 : 0;

  const elTotal = document.getElementById("sepRecTotal");
  const elRecCampana = document.getElementById("sepRecEnCampana");
  const elRecCampanaPct = document.getElementById("sepRecEnCampanaPct");
  const barCampana = document.getElementById("sepBarEnCampana");

  const elConversionPct = document.getElementById("sepConversionPct");
  const elRatio = document.getElementById("sepRecRatio");
  const barConversion = document.getElementById("sepConversionBar");
  const elMetaFixed = document.getElementById("sepMetaFixedDisplay");

  if (elTotal) elTotal.innerText = totalSeptiembre.toLocaleString("es-VE");
  if (elRecCampana) elRecCampana.innerText = `${recCampana.toLocaleString("es-VE")} usu.`;
  if (elRecCampanaPct) elRecCampanaPct.innerText = `100,0%`;

  if (barCampana) barCampana.style.width = `100%`;

  if (elConversionPct) elConversionPct.innerText = `${conversionPct.toFixed(2).replace('.', ',')}%`;
  if (elRatio) elRatio.innerText = `(${recCampana.toLocaleString("es-VE")} / ${metaGlobal.toLocaleString("es-VE")})`;
  if (barConversion) barConversion.style.width = `${Math.min(conversionPct, 100).toFixed(2)}%`;
  if (elMetaFixed) elMetaFixed.innerText = `${metaGlobal.toLocaleString("es-VE")} usuarios (${(Math.floor(metaPct * 100 + 1e-9) / 100).toFixed(2).replace('.', ',')}% Cartera)`;
}
// OCTUBRE RESUMEN MODAL HANDLERS
function openOctubreModal() {
  renderOctubreModalData();
  const modal = document.getElementById("octubreModal");
  const backdrop = document.getElementById("octubreModalBackdrop");
  if (modal && backdrop) {
    modal.style.display = "flex";
    backdrop.style.display = "block";
    modal.classList.remove("hidden");
    modal.classList.add("active-modal");
    backdrop.classList.remove("hidden");
    setTimeout(() => { backdrop.classList.add("opacity-100"); }, 10);
  }
}

function closeOctubreModal() {
  const modal = document.getElementById("octubreModal");
  const backdrop = document.getElementById("octubreModalBackdrop");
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

function renderOctubreModalData() {
  const universo = Number(ReportState.metrics.universo) || 30770;
  const metaPct = Number(ReportState.metrics.metaPct) || 20.0;
  const metaGlobal = Math.round(universo * (metaPct / 100));

  const recCampana = Number(ReportState.metrics.recuperadosEnCampanaOctubre !== undefined ? ReportState.metrics.recuperadosEnCampanaOctubre : 46);
  const recPre = 0;
  const totalOctubre = recCampana;

  const pctCampana = 100;
  const conversionPct = metaGlobal > 0 ? (recCampana / metaGlobal) * 100 : 0;

  const elTotal = document.getElementById("octRecTotal");
  const elRecCampana = document.getElementById("octRecEnCampana");
  const elRecCampanaPct = document.getElementById("octRecEnCampanaPct");
  const barCampana = document.getElementById("octBarEnCampana");

  const elConversionPct = document.getElementById("octConversionPct");
  const elRatio = document.getElementById("octRecRatio");
  const barConversion = document.getElementById("octConversionBar");
  const elMetaFixed = document.getElementById("octMetaFixedDisplay");

  if (elTotal) elTotal.innerText = totalOctubre.toLocaleString("es-VE");
  if (elRecCampana) elRecCampana.innerText = `${recCampana.toLocaleString("es-VE")} usu.`;
  if (elRecCampanaPct) elRecCampanaPct.innerText = `100,0%`;

  if (barCampana) barCampana.style.width = `100%`;

  if (elConversionPct) elConversionPct.innerText = `${conversionPct.toFixed(2).replace('.', ',')}%`;
  if (elRatio) elRatio.innerText = `(${recCampana.toLocaleString("es-VE")} / ${metaGlobal.toLocaleString("es-VE")})`;
  if (barConversion) barConversion.style.width = `${Math.min(conversionPct, 100).toFixed(2)}%`;
  if (elMetaFixed) elMetaFixed.innerText = `${metaGlobal.toLocaleString("es-VE")} usuarios (${(Math.floor(metaPct * 100 + 1e-9) / 100).toFixed(2).replace('.', ',')}% Cartera)`;
}
// NOVIEMBRE RESUMEN MODAL HANDLERS
function openNoviembreModal() {
  renderNoviembreModalData();
  const modal = document.getElementById("noviembreModal");
  const backdrop = document.getElementById("noviembreModalBackdrop");
  if (modal && backdrop) {
    modal.style.display = "flex";
    backdrop.style.display = "block";
    modal.classList.remove("hidden");
    modal.classList.add("active-modal");
    backdrop.classList.remove("hidden");
    setTimeout(() => { backdrop.classList.add("opacity-100"); }, 10);
  }
}

function closeNoviembreModal() {
  const modal = document.getElementById("noviembreModal");
  const backdrop = document.getElementById("noviembreModalBackdrop");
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

function renderNoviembreModalData() {
  const universo = Number(ReportState.metrics.universo) || 30770;
  const metaPct = Number(ReportState.metrics.metaPct) || 20.0;
  const metaGlobal = Math.round(universo * (metaPct / 100));

  const recCampana = Number(ReportState.metrics.recuperadosEnCampanaNoviembre !== undefined ? ReportState.metrics.recuperadosEnCampanaNoviembre : 0);
  const recPre = 0;
  const totalNoviembre = recCampana;

  const pctCampana = 100;
  const conversionPct = metaGlobal > 0 ? (recCampana / metaGlobal) * 100 : 0;

  const elTotal = document.getElementById("novRecTotal");
  const elRecCampana = document.getElementById("novRecEnCampana");
  const elRecCampanaPct = document.getElementById("novRecEnCampanaPct");
  const barCampana = document.getElementById("novBarEnCampana");

  const elConversionPct = document.getElementById("novConversionPct");
  const elRatio = document.getElementById("novRecRatio");
  const barConversion = document.getElementById("novConversionBar");
  const elMetaFixed = document.getElementById("novMetaFixedDisplay");

  if (elTotal) elTotal.innerText = totalNoviembre.toLocaleString("es-VE");
  if (elRecCampana) elRecCampana.innerText = `${recCampana.toLocaleString("es-VE")} usu.`;
  if (elRecCampanaPct) elRecCampanaPct.innerText = `100,0%`;

  if (barCampana) barCampana.style.width = `100%`;

  if (elConversionPct) elConversionPct.innerText = `${conversionPct.toFixed(2).replace('.', ',')}%`;
  if (elRatio) elRatio.innerText = `(${recCampana.toLocaleString("es-VE")} / ${metaGlobal.toLocaleString("es-VE")})`;
  if (barConversion) barConversion.style.width = `${Math.min(conversionPct, 100).toFixed(2)}%`;
  if (elMetaFixed) elMetaFixed.innerText = `${metaGlobal.toLocaleString("es-VE")} usuarios (${(Math.floor(metaPct * 100 + 1e-9) / 100).toFixed(2).replace('.', ',')}% Cartera)`;
}

// DICIEMBRE RESUMEN MODAL HANDLERS
function openDiciembreModal() {
  renderDiciembreModalData();
  const modal = document.getElementById("diciembreModal");
  const backdrop = document.getElementById("diciembreModalBackdrop");
  if (modal && backdrop) {
    modal.style.display = "flex";
    backdrop.style.display = "block";
    modal.classList.remove("hidden");
    modal.classList.add("active-modal");
    backdrop.classList.remove("hidden");
    setTimeout(() => { backdrop.classList.add("opacity-100"); }, 10);
  }
}

function closeDiciembreModal() {
  const modal = document.getElementById("diciembreModal");
  const backdrop = document.getElementById("diciembreModalBackdrop");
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

function renderDiciembreModalData() {
  const universo = Number(ReportState.metrics.universo) || 30770;
  const metaPct = Number(ReportState.metrics.metaPct) || 13.0257;
  const metaGlobal = Math.round(universo * (metaPct / 100));

  const recCampana = Number(ReportState.metrics.recuperadosEnCampanaDiciembre !== undefined ? ReportState.metrics.recuperadosEnCampanaDiciembre : 237);
  const totalDiciembre = recCampana;

  const conversionPct = metaGlobal > 0 ? (recCampana / metaGlobal) * 100 : 0;

  const elTotal = document.getElementById("dicRecTotal");
  const elRecCampana = document.getElementById("dicRecEnCampana");
  const elRecCampanaPct = document.getElementById("dicRecEnCampanaPct");
  const barCampana = document.getElementById("dicBarEnCampana");

  const elConversionPct = document.getElementById("dicConversionPct");
  const elRatio = document.getElementById("dicRecRatio");
  const barConversion = document.getElementById("dicConversionBar");
  const elMetaFixed = document.getElementById("dicMetaFixedDisplay");

  if (elTotal) elTotal.innerText = totalDiciembre.toLocaleString("es-VE");
  if (elRecCampana) elRecCampana.innerText = `${recCampana.toLocaleString("es-VE")} usu.`;
  if (elRecCampanaPct) elRecCampanaPct.innerText = `100,0%`;

  if (barCampana) barCampana.style.width = `100%`;

  if (elConversionPct) elConversionPct.innerText = `${conversionPct.toFixed(2).replace('.', ',')}%`;
  if (elRatio) elRatio.innerText = `(${recCampana.toLocaleString("es-VE")} / ${metaGlobal.toLocaleString("es-VE")})`;
  if (barConversion) barConversion.style.width = `${Math.min(conversionPct, 100).toFixed(2)}%`;
  if (elMetaFixed) elMetaFixed.innerText = `${metaGlobal.toLocaleString("es-VE")} usuarios (${(Math.floor(metaPct * 100 + 1e-9) / 100).toFixed(2).replace('.', ',')}% Cartera)`;
}
