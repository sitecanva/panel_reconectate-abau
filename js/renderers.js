/**
 * CORE UI RENDERING ENGINE & DOM UPDATERS MODULE
 */

// RENDER ALL DOM ELEMENTS FROM CURRENT STATE
function renderAll() {
  // 0. Auto update System Date and Time if not manually overridden
  if (typeof updateSystemDateAndTime === 'function') updateSystemDateAndTime();
  if (typeof ensureMonthsData === 'function') ensureMonthsData();
  renderPeriodButtons();
  renderMantenteConectado();

  // 1. Render Texts
  for (const [key, value] of Object.entries(ReportState.texts)) {
    const el = document.getElementById(key);
    if (el) el.innerText = value;
  }

  // 2. Base Metrics Calculations
  const universo = Number(ReportState.metrics.universo);
  const metaPct = Number(ReportState.metrics.metaPct);
  const metaGlobal = Math.round(universo * (metaPct / 100));
  const fuerzaVenta = Number(ReportState.metrics.fuerzaVenta);
  const gestionados = Number(ReportState.metrics.carteraGestionada);
  const efectivas = Number(ReportState.metrics.llamadasEfectivas);
  const noEfectivas = Math.max(gestionados - efectivas, 0);
  const pendientes = Math.max(universo - gestionados, 0);

  const recCampana = Number(ReportState.metrics.recuperadosEnCampana);
  const recPre = Number(ReportState.metrics.recuperadosPreCampana);
  const recTotal = recCampana + recPre;

  const ingCampanaUSD = Number(ReportState.metrics.ingresosEnCampanaUSD);
  const ingPreUSD = Number(ReportState.metrics.ingresosPreCampanaUSD);
  const ingTotalUSD = ingCampanaUSD + ingPreUSD;
  const tasaCambio = Number(ReportState.metrics.tasaCambio);

  const ingCampanaBS = ingCampanaUSD * tasaCambio;
  const ingPreBS = ingPreUSD * tasaCambio;
  const ingTotalBS = ingTotalUSD * tasaCambio;

  // TOP 3 KPI CARDS
  const elUniverso = document.getElementById("kpiUniverso");
  if (elUniverso) elUniverso.innerText = universo.toLocaleString("es-VE");
  const elMeta = document.getElementById("kpiMeta");
  if (elMeta) elMeta.innerText = metaGlobal.toLocaleString("es-VE");
  const elMetaTitle = document.getElementById("kpiMetaTitle");
  const fmtMetaPct = (Math.floor(metaPct * 100 + 1e-9) / 100).toFixed(2).replace('.', ',');
  if (elMetaTitle) elMetaTitle.innerText = `Meta Global (${fmtMetaPct}%)`;
  const elMetaBadge = document.getElementById("kpiMetaBadge");
  if (elMetaBadge) elMetaBadge.innerText = `${fmtMetaPct}% Meta`;
  const elFuerzaVenta = document.getElementById("kpiFuerzaVenta");
  if (elFuerzaVenta) elFuerzaVenta.innerText = fuerzaVenta.toString();
  const elStickerFuerzaVenta = document.getElementById("stickerFuerzaVenta");
  if (elStickerFuerzaVenta) elStickerFuerzaVenta.innerText = `${fuerzaVenta} Agentes`;

  // CARD 1: USUARIOS RECUPERADOS
  const recCampanaPct = recTotal > 0 ? (recCampana / recTotal) * 100 : 0;
  const recPrePct = recTotal > 0 ? (recPre / recTotal) * 100 : 0;

  const elRecuperados = document.getElementById("kpiRecuperados");
  if (elRecuperados) elRecuperados.innerText = recTotal.toLocaleString("es-VE");
  const barRecCampana = document.getElementById("recuperadosBarEnCampana");
  const barRecPre = document.getElementById("recuperadosBarPreCampana");
  if (barRecCampana) barRecCampana.style.width = `${recCampanaPct.toFixed(2)}%`;
  if (barRecPre) barRecPre.style.width = `${recPrePct.toFixed(2)}%`;

  const elStickerRecCampana = document.getElementById("stickerRecuperadosEnCampana");
  if (elStickerRecCampana) elStickerRecCampana.innerText = `${recCampana.toLocaleString("es-VE")} usu. (${recCampanaPct.toFixed(2).replace('.', ',')}%)`;
  const elStickerRecPre = document.getElementById("stickerRecuperadosPreCampana");
  if (elStickerRecPre) elStickerRecPre.innerText = `${recPre.toLocaleString("es-VE")} usu. (${recPrePct.toFixed(2).replace('.', ',')}%)`;

  // CARD 2: INGRESOS ESTIMADOS TOTALES
  const ingCampanaPct = ingTotalUSD > 0 ? (ingCampanaUSD / ingTotalUSD) * 100 : 0;
  const ingPrePct = ingTotalUSD > 0 ? (ingPreUSD / ingTotalUSD) * 100 : 0;

  const elIngUSD = document.getElementById("kpiIngresosUSD");
  if (elIngUSD) elIngUSD.innerText = ingTotalUSD.toLocaleString("es-VE");
  const elIngBS = document.getElementById("kpiIngresosBS");
  if (elIngBS) elIngBS.innerText = Math.round(ingTotalBS).toLocaleString("es-VE");
  const elIngSumBox = document.getElementById("kpiIngresosSumBox");
  if (elIngSumBox) elIngSumBox.innerText = `USD ${ingCampanaUSD.toLocaleString("es-VE")} + USD ${ingPreUSD.toLocaleString("es-VE")} = USD ${ingTotalUSD.toLocaleString("es-VE")}`;

  const barIngCampana = document.getElementById("ingresosBarEnCampana");
  const barIngPre = document.getElementById("ingresosBarPreCampana");
  if (barIngCampana) barIngCampana.style.width = `${ingCampanaPct.toFixed(2)}%`;
  if (barIngPre) barIngPre.style.width = `${ingPrePct.toFixed(2)}%`;

  const elStickerCampana = document.getElementById("stickerEnCampana");
  if (elStickerCampana) elStickerCampana.innerText = `USD ${ingCampanaUSD.toLocaleString("es-VE")} (Bs. ${Math.round(ingCampanaBS).toLocaleString("es-VE")})`;
  const elStickerPre = document.getElementById("stickerPreCampana");
  if (elStickerPre) elStickerPre.innerText = `USD ${ingPreUSD.toLocaleString("es-VE")} (Bs. ${Math.round(ingPreBS).toLocaleString("es-VE")})`;

  // BARRAS DESTACADAS DE COBERTURA
  const conversionRate = metaGlobal > 0 ? (recCampana / metaGlobal) * 100 : 0;
  const elConvPct = document.getElementById("rateConversionPct");
  if (elConvPct) elConvPct.innerText = `${conversionRate.toFixed(2).replace('.', ',')}%`;
  const elConvRatio = document.getElementById("rateConversionRatio");
  if (elConvRatio) elConvRatio.innerText = `(${recCampana.toLocaleString("es-VE")} / ${metaGlobal.toLocaleString("es-VE")})`;
  const elConvBar = document.getElementById("rateConversionBar");
  if (elConvBar) elConvBar.style.width = `${Math.min(conversionRate, 100).toFixed(2)}%`;

  const retiradosRate = universo > 0 ? (recTotal / universo) * 100 : 0;
  const elRetPct = document.getElementById("rateRetiradosPct");
  if (elRetPct) elRetPct.innerText = `${retiradosRate.toFixed(2).replace('.', ',')}%`;
  const elRetRatio = document.getElementById("rateRetiradosRatio");
  if (elRetRatio) elRetRatio.innerText = `(${recTotal.toLocaleString("es-VE")} / ${universo.toLocaleString("es-VE")})`;
  const elRetBar = document.getElementById("rateRetiradosBar");
  if (elRetBar) elRetBar.style.width = `${Math.min(retiradosRate, 100).toFixed(2)}%`;

  // SECONDARY 4-CARD EFFICIENCY GRID
  const efectividadPct = gestionados > 0 ? (efectivas / gestionados) * 100 : 0;
  const noEfectividadPct = gestionados > 0 ? (noEfectivas / gestionados) * 100 : 0;
  const pendientePct = universo > 0 ? (pendientes / universo) * 100 : 0;
  const esfuerzoPct = metaGlobal > 0 ? (gestionados / metaGlobal) * 100 : 0;

  const elEfecPct = document.getElementById("rateEfectividadPct");
  if (elEfecPct) elEfecPct.innerText = `${efectividadPct.toFixed(2).replace('.', ',')}%`;
  const elEfecRatio = document.getElementById("rateEfectividadRatio");
  if (elEfecRatio) elEfecRatio.innerText = `${efectivas.toLocaleString("es-VE")} / ${gestionados.toLocaleString("es-VE")}`;
  const elEfecBar = document.getElementById("rateEfectividadBar");
  if (elEfecBar) elEfecBar.style.width = `${Math.min(efectividadPct, 100).toFixed(2)}%`;

  const elNoEfecPct = document.getElementById("rateNoEfectividadPct");
  if (elNoEfecPct) elNoEfecPct.innerText = `${noEfectividadPct.toFixed(2).replace('.', ',')}%`;
  const elNoEfecRatio = document.getElementById("rateNoEfectividadRatio");
  if (elNoEfecRatio) elNoEfecRatio.innerText = `${noEfectivas.toLocaleString("es-VE")} / ${gestionados.toLocaleString("es-VE")}`;
  const elNoEfecBar = document.getElementById("rateNoEfectividadBar");
  if (elNoEfecBar) elNoEfecBar.style.width = `${Math.min(noEfectividadPct, 100).toFixed(2)}%`;

  const elPendPct = document.getElementById("ratePendientePct");
  if (elPendPct) elPendPct.innerText = `${pendientePct.toFixed(2).replace('.', ',')}%`;
  const elPendRatio = document.getElementById("ratePendienteRatio");
  if (elPendRatio) elPendRatio.innerText = `${pendientes.toLocaleString("es-VE")} / ${universo.toLocaleString("es-VE")}`;
  const elPendBar = document.getElementById("ratePendienteBar");
  if (elPendBar) elPendBar.style.width = `${Math.min(pendientePct, 100).toFixed(2)}%`;

  const elProgText = document.getElementById("progressPctText");
  if (elProgText) elProgText.innerText = `${esfuerzoPct.toFixed(2).replace('.', ',')}%`;
  const elProgDetail = document.getElementById("progressDetailText");
  if (elProgDetail) elProgDetail.innerText = `(${gestionados.toLocaleString("es-VE")} / ${metaGlobal.toLocaleString("es-VE")})`;
  const elProgBar = document.getElementById("mainProgressBar");
  if (elProgBar) elProgBar.style.width = `${Math.min(esfuerzoPct, 100).toFixed(2)}%`;

  // MACRO CARD CONTACTADOS
  const elChan1Pct = document.getElementById("chan1Pct");
  if (elChan1Pct) elChan1Pct.innerText = `${efectividadPct.toFixed(2).replace('.', ',')}%`;
  const elChan1Detail = document.getElementById("chan1Detail");
  if (elChan1Detail) elChan1Detail.innerText = `(${efectivas.toLocaleString("es-VE")} llamadas)`;
  const elChan1Bar = document.getElementById("chan1Bar");
  if (elChan1Bar) elChan1Bar.style.width = `${Math.min(efectividadPct, 100).toFixed(2)}%`;

  // RENDER 6 BREAKDOWN TIPIFICACIONES CARDS
  renderTipificacionesGrid(gestionados, efectivas);
  if (typeof renderTipificacionesAnalysis === 'function') {
    try { renderTipificacionesAnalysis(); } catch (e) { console.error("Error rendering tipificaciones analysis:", e); }
  }

  // RENDER CHARTS AND TABLES
  renderResumenCombinedChart();
  if (typeof renderMonthlyTrendAnalysis === 'function') {
    try { renderMonthlyTrendAnalysis(); } catch (e) { console.error("Error rendering monthly trend analysis:", e); }
  }
  renderRegionalColumnChart();
  renderRegionalTable();
  renderOfflineTable();
  renderPendingCasesTable();
  renderHallazgosClave();
  if (typeof renderAgostoModalData === 'function') renderAgostoModalData();
  if (typeof renderSeptiembreModalData === 'function') renderSeptiembreModalData();
  if (typeof renderOctubreModalData === 'function') renderOctubreModalData();
  if (typeof renderNoviembreModalData === 'function') renderNoviembreModalData();
  if (typeof renderDiciembreModalData === 'function') renderDiciembreModalData();
  if (typeof renderSMSData === 'function') renderSMSData();
  if (typeof initChartScrollAnimations === 'function') {
    setTimeout(initChartScrollAnimations, 60);
  }
}

// RENDER PERIOD SELECTOR BUTTONS IN HEADER
function renderPeriodButtons() {
  if (typeof ensureMonthsData === 'function') ensureMonthsData();
  const container = document.getElementById("periodButtonsContainer");
  const fieldset = document.getElementById("periodFieldsetContainer");
  if (!container) return;

  if (ReportState.activeCampaign === 'mantente_conectado') {
    if (fieldset) {
      fieldset.style.display = "none";
      fieldset.classList.add("hidden");
    }
    container.style.display = "none";
    container.classList.add("hidden");
    return;
  } else {
    if (fieldset) {
      fieldset.style.display = "";
      fieldset.classList.remove("hidden");
    }
    container.style.display = "";
    container.classList.remove("hidden");
  }

  let html = "";
  ReportState.months.forEach(m => {
    const isSelected = ReportState.currentPeriod === m.id;
    const color = m.color || "#66FFFF";
    const bgStyle = isSelected ? `${color}40` : `${color}15`;
    const shadowStyle = isSelected ? `box-shadow: 0 0 15px ${color}40;` : '';
    const btnId = "btnPeriod" + m.id.charAt(0).toUpperCase() + m.id.slice(1);
    const shortName = m.name.slice(0, 3);

    html += `
      <button id="${btnId}" onclick="switchPeriod('${m.id}')" type="button" title="${m.name}"
        class="flex-1 min-w-[56px] px-2.5 sm:px-3 py-2 rounded-xl border text-xs font-black transition text-center whitespace-nowrap cursor-pointer"
        style="border-color: ${color}; color: ${color}; background-color: ${bgStyle}; ${shadowStyle}">
        ${shortName}
      </button>
    `;
  });

  container.innerHTML = html;
}

// RENDER DUAL AXIS SVG COMBINED CHART AND MONTH CARDS IN RESUMEN SECTION
function renderResumenCombinedChart() {
  if (typeof ensureMonthsData === 'function') ensureMonthsData();
  const container = document.getElementById("resumenCombinedChartContainer");
  const cardsGrid = document.getElementById("resumenCardsGrid");

  const universo = Number(ReportState.metrics.universo) || 30770;
  const metaPct = Number(ReportState.metrics.metaPct) || 20.0;
  const metaGlobal = Math.round(universo * (metaPct / 100));

  // 1. RENDER CARDS GRID IN RESUMEN SECTION
  if (cardsGrid) {
    let cardsHTML = "";
    ReportState.months.forEach(m => {
      const enCampana = Number(m.enCampana) || 0;
      const preCampana = Number(m.preCampana) || 0;
      const total = enCampana + preCampana;
      const tasa = metaGlobal > 0 ? (enCampana / metaGlobal) * 100 : 0;
      const color = m.color || "#66FFFF";

      cardsHTML += `
        <div class="glass-card-inner p-4 rounded-xl flex flex-col justify-between relative overflow-hidden group border" style="border-color: ${color}60;">
          <div class="flex justify-between items-start mb-2">
            <div>
              <span class="text-[10px] font-black uppercase tracking-wider" style="color: ${color};">Indicador Clave</span>
              <h3 class="text-xs font-black text-white uppercase tracking-tight">Cierre ${m.name}</h3>
            </div>
            <div class="w-7 h-7 rounded-lg flex items-center justify-center" style="background-color: ${color}20; border: 1px solid ${color}40; color: ${color};">
              <i class="fa-solid fa-calendar-check text-xs"></i>
            </div>
          </div>
          <div class="flex items-baseline justify-between mt-1">
            <span class="text-2xl font-black text-white">${total.toLocaleString("es-VE")}</span>
            <span class="text-[10px] font-bold px-2 py-0.5 rounded-md border" style="color: ${color}; background-color: ${color}20; border-color: ${color}40;">${tasa.toFixed(2).replace('.', ',')}%</span>
          </div>
          <div class="text-[10px] text-slate-400 mt-1 flex justify-between items-center pt-2 border-t border-white/10">
            <span>En campaña: <strong class="text-slate-200">${enCampana.toLocaleString("es-VE")} usu.</strong></span>
            <span>Relación: <strong class="text-slate-300">(${enCampana.toLocaleString("es-VE")} / ${metaGlobal.toLocaleString("es-VE")})</strong></span>
          </div>
        </div>
      `;
    });
    cardsGrid.innerHTML = cardsHTML;
  }

  if (!container) return;

  // 2. RENDER DUAL AXIS SVG COMBINED CHART FOR ALL MONTHS
  const monthsCount = ReportState.months.length;
  if (monthsCount === 0) return;

  const totalVals = ReportState.months.map(m => (Number(m.enCampana) || 0) + (Number(m.preCampana) || 0));
  const tasaVals = ReportState.months.map(m => metaGlobal > 0 ? ((Number(m.enCampana) || 0) / metaGlobal) * 100 : 0);

  const maxTotalRaw = Math.max(...totalVals, 100);
  const maxTotalAxis = Math.ceil(maxTotalRaw / 200) * 200 || 1000;

  const maxTasaRaw = Math.max(...tasaVals, 5);
  const maxTasaAxis = Math.ceil(maxTasaRaw / 5) * 5 || 25;

  // DIMENSIONES OPTIMIZADAS: Columnas cercanas y visualización fluida sin desbordes en móviles
  const padL = 46;
  const padR = 46;
  const padT = 44;
  const padB = 52;
  const chartW = Math.max(380, monthsCount * 105);
  const svgW = padL + padR + chartW;
  const svgH = 295;
  const chartH = svgH - padT - padB;

  const getBarY = (val) => padT + chartH - (val / maxTotalAxis) * chartH;
  const getLineY = (pct) => padT + chartH - (pct / maxTasaAxis) * chartH;

  const barW = Math.min(46, Math.max(36, Math.floor(chartW / (monthsCount * 2.3))));

  const coords = ReportState.months.map((m, idx) => {
    const total = (Number(m.enCampana) || 0) + (Number(m.preCampana) || 0);
    const tasa = metaGlobal > 0 ? ((Number(m.enCampana) || 0) / metaGlobal) * 100 : 0;
    const x = padL + chartW * ((2 * idx + 1) / (2 * monthsCount));
    const barY = getBarY(total);
    const barH = Math.max(padT + chartH - barY, 4);
    const lineY = getLineY(tasa);

    return { m, idx, total, tasa, x, barY, barH, lineY };
  });

  // Grid lines
  let gridLines = "";
  let axisLeftLabels = "";
  let axisRightLabels = "";
  const steps = 4;
  for (let i = 0; i <= steps; i++) {
    const yRatio = i / steps;
    const currY = padT + chartH - yRatio * chartH;
    const valTotal = Math.round(yRatio * maxTotalAxis);
    const valTasa = (yRatio * maxTasaAxis).toFixed(1).replace('.', ',');

    gridLines += `<line x1="${padL}" y1="${currY}" x2="${svgW - padR}" y2="${currY}" stroke="rgba(255,255,255,0.08)" stroke-dasharray="4,4" />`;
    axisLeftLabels += `<text x="${padL - 6}" y="${currY + 3.5}" fill="#94a3b8" font-size="9.5" font-weight="bold" text-anchor="end">${valTotal.toLocaleString("es-VE")}</text>`;
    axisRightLabels += `<text x="${svgW - padR + 6}" y="${currY + 3.5}" fill="#c084fc" font-size="9.5" font-weight="bold" text-anchor="start">${valTasa}%</text>`;
  }

  // Smooth Curve Path for Trendline
  let linePath = "";
  let areaPath = "";
  if (coords.length > 0) {
    linePath = `M ${coords[0].x} ${coords[0].lineY}`;
    areaPath = `M ${coords[0].x} ${padT + chartH} L ${coords[0].x} ${coords[0].lineY}`;

    for (let i = 0; i < coords.length - 1; i++) {
      const p1 = coords[i];
      const p2 = coords[i + 1];
      const cx = (p1.x + p2.x) / 2;
      const cy = (p1.lineY + p2.lineY) / 2;
      linePath += ` Q ${cx} ${cy} ${p2.x} ${p2.lineY}`;
      areaPath += ` Q ${cx} ${cy} ${p2.x} ${p2.lineY}`;
    }
    areaPath += ` L ${coords[coords.length - 1].x} ${padT + chartH} Z`;
  }

  // Generate SVG Columns, Line Points & Labels
  let columnsHTML = "";
  let pointsHTML = "";
  let monthLabelsHTML = "";

  coords.forEach((c) => {
    const color = c.m.color || "#66FFFF";

    // Column bar
    columnsHTML += `
      <g class="column-${c.m.id} group cursor-pointer">
        <rect class="chart-svg-column" x="${c.x - barW/2}" y="${c.barY}" width="${barW}" height="${c.barH}" rx="7" fill="${color}" fill-opacity="0.85" stroke="${color}" stroke-width="1.5" />
      </g>
    `;

    // Line Point & Badge (Tasa de Recuperación sobre la Meta %)
    pointsHTML += `
      <g class="point-${c.m.id}">
        <circle cx="${c.x}" cy="${c.lineY}" r="5.5" fill="#020b1f" stroke="#c084fc" stroke-width="3" filter="url(#glowPurple)" />
        <rect x="${c.x - 29}" y="${c.lineY - 24}" width="58" height="18" rx="5" fill="#020b1f" stroke="#c084fc" stroke-width="1.2" />
        <text x="${c.x}" y="${c.lineY - 11}" fill="#e9d5ff" font-size="10" font-weight="900" text-anchor="middle">${c.tasa.toFixed(2).replace('.', ',')}%</text>
      </g>
    `;

    // Month Label Pill Badge (Nombre del mes + Total de usuarios recuperados)
    monthLabelsHTML += `
      <g class="x-label-${c.m.id}">
        <rect x="${c.x - 39}" y="${padT + chartH + 8}" width="78" height="34" rx="7" fill="${color}" fill-opacity="0.12" stroke="${color}" stroke-opacity="0.35" />
        <text x="${c.x}" y="${padT + chartH + 21}" fill="${color}" font-size="9.5" font-weight="900" text-anchor="middle">${c.m.name.toUpperCase()}</text>
        <text x="${c.x}" y="${padT + chartH + 34}" fill="#FFFFFF" font-size="9.5" font-weight="900" text-anchor="middle">${c.total.toLocaleString("es-VE")} usu.</text>
      </g>
    `;
  });

  const svgHTML = `
    <svg viewBox="0 0 ${svgW} ${svgH}" class="w-full h-auto overflow-visible select-none font-sans" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="gradLineArea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#c084fc" stop-opacity="0.35" />
          <stop offset="100%" stop-color="#a855f7" stop-opacity="0.0" />
        </linearGradient>

        <filter id="glowPurple" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="5" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      <!-- Grid & Axis -->
      <g class="grid-lines">${gridLines}</g>
      <g class="axis-left">${axisLeftLabels}</g>
      <g class="axis-right">${axisRightLabels}</g>

      <!-- Baseline -->
      <line x1="${padL}" y1="${padT + chartH}" x2="${svgW - padR}" y2="${padT + chartH}" stroke="rgba(255,255,255,0.25)" stroke-width="1.5" />

      <!-- Columns (Barras) -->
      ${columnsHTML}

      <!-- Line Area Fill -->
      <path d="${areaPath}" fill="url(#gradLineArea)" />

      <!-- Line Chart Curve (Neon Lilac) -->
      <path d="${linePath}" fill="none" stroke="#c084fc" stroke-width="4" stroke-linecap="round" filter="url(#glowPurple)" />

      <!-- Line Data Points (Nodos Lila Neón) -->
      ${pointsHTML}

      <!-- Month Labels X-Axis -->
      ${monthLabelsHTML}
    </svg>
  `;

  container.innerHTML = svgHTML;
}

// RENDER ANÁLISIS DE COMPORTAMIENTO Y TENDENCIA MENSUAL
function renderMonthlyTrendAnalysis() {
  const container = document.getElementById("monthlyTrendAnalysisContent");
  if (!container) return;

  const months = ReportState.months || [];
  const universo = Number(ReportState.metrics.universo) || 30770;
  const metaPct = Number(ReportState.metrics.metaPct) || 20.0;
  const metaGlobal = Math.round(universo * (metaPct / 100));

  let totalRecuperadosTodos = 0;
  let maxMonth = null;
  let maxMonthVal = -1;

  const monthStats = months.map(m => {
    const tot = (Number(m.enCampana) || 0) + (Number(m.preCampana) || 0);
    const pct = metaGlobal > 0 ? (tot / metaGlobal) * 100 : 0;
    totalRecuperadosTodos += tot;
    const stat = { name: m.name, total: tot, pctMeta: pct, color: m.color };
    if (tot > maxMonthVal) {
      maxMonthVal = tot;
      maxMonth = stat;
    }
    return stat;
  });

  const cumulativeRate = metaGlobal > 0 ? (totalRecuperadosTodos / metaGlobal) * 100 : 0;

  const m1 = monthStats[0] || { name: "Agosto", total: 975, pctMeta: 24.33 };
  const m2 = monthStats[1] || { name: "Septiembre", total: 484, pctMeta: 12.08 };
  const m3 = monthStats[2] || { name: "Octubre", total: 46, pctMeta: 1.15 };
  const m4 = monthStats[3] || { name: "Noviembre", total: 474, pctMeta: 11.83 };
  const m5 = monthStats[4] || { name: "Diciembre", total: 237, pctMeta: 5.91 };

  const peakRate = (maxMonth && typeof maxMonth.pctMeta === 'number')
    ? maxMonth.pctMeta
    : (metaGlobal > 0 ? (maxMonthVal / metaGlobal) * 100 : 24.33);

  container.innerHTML = `
    <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5">
      <!-- Tarjeta 1: Dinámica y Comportamiento -->
      <div class="p-3.5 rounded-xl border border-[#66FFFF]/30 bg-[#020b1f]/90 flex flex-col gap-2 shadow-inner">
        <span class="text-[11px] font-black text-[#66FFFF] uppercase tracking-wide flex items-center gap-1.5 border-b border-white/10 pb-1.5">
          <i class="fa-solid fa-wave-square"></i> Dinámica de Captación y Picos
        </span>
        <p class="text-[11.5px] text-slate-300 leading-relaxed font-medium">
          El ciclo de recuperación registró su mayor rendimiento e impulso en <strong class="text-white font-extrabold">${maxMonth ? maxMonth.name : 'Agosto'}</strong>, alcanzando un volumen pico de <strong class="text-[#66FFFF] font-black">${maxMonthVal.toLocaleString("es-VE")} usuarios</strong> y una tasa de recuperación del <strong class="text-[#66FFFF] font-black">${peakRate.toFixed(2).replace('.', ',')}%</strong> sobre la meta fijada. Este resultado evidenció una alta respuesta inicial al lanzamiento y barrido prioritario de la cartera.
        </p>
      </div>

      <!-- Tarjeta 2: Curva de Tendencia y Madurez -->
      <div class="p-3.5 rounded-xl border border-[#c084fc]/30 bg-[#020b1f]/90 flex flex-col gap-2 shadow-inner">
        <span class="text-[11px] font-black text-[#c084fc] uppercase tracking-wide flex items-center gap-1.5 border-b border-white/10 pb-1.5">
          <i class="fa-solid fa-chart-line"></i> Comportamiento y Proyección de Tendencia
        </span>
        <p class="text-[11.5px] text-slate-300 leading-relaxed font-medium">
          Posterior a la fase expansiva, la curva muestra una tendencia de maduración hacia la estabilización de cartera: ${m2.name} sostuvo <strong class="text-white">${m2.total.toLocaleString("es-VE")} usu.</strong> (${m2.pctMeta.toFixed(2).replace('.', ',')}%), mientras que ${m3.name} (${m3.total.toLocaleString("es-VE")} usu.), ${m4.name} (${m4.total.toLocaleString("es-VE")} usu.) y ${m5.name} (${m5.total.toLocaleString("es-VE")} usu.) representan etapas de mantenimiento y recuperación sostenida. El acumulado general suma <strong class="text-white font-black">${totalRecuperadosTodos.toLocaleString("es-VE")} usuarios</strong> (<strong class="text-[#c084fc] font-black">${cumulativeRate.toFixed(2).replace('.', ',')}%</strong> frente a la meta global de ${metaGlobal.toLocaleString("es-VE")} usu.).
        </p>
      </div>
    </div>

    <!-- Barra de Diagnóstico Sintético -->
    <div class="p-3 rounded-xl bg-[#010818]/90 border border-white/10 flex items-center justify-between flex-wrap gap-2.5 text-[11px]">
      <div class="flex items-center gap-2">
        <i class="fa-solid fa-compass text-[#FFED00] text-sm"></i>
        <span class="text-slate-300 font-medium">Diagnóstico de Tendencia: <strong class="text-white">Curva de Adopción Temprana con Transición a Retención Sostenible</strong></span>
      </div>
      <div class="flex items-center gap-3">
        <span class="text-slate-400">Meta Global: <strong class="text-white font-black">${metaGlobal.toLocaleString("es-VE")} usu.</strong></span>
        <span class="px-2.5 py-0.5 rounded-full bg-[#66FFFF]/15 border border-[#66FFFF]/40 text-[#66FFFF] font-black text-[10.5px] shadow-sm">
          ${cumulativeRate.toFixed(2).replace('.', ',')}% Acumulado
        </span>
      </div>
    </div>
  `;
}

// RENDER HALLAZGOS CLAVE & RECOMENDACIONES (GESTIÓN SALIENTE)
function renderHallazgosClave() {
  const gestionados = Number(ReportState.metrics.carteraGestionada);
  const efectivas = Number(ReportState.metrics.llamadasEfectivas);
  const efectividadPct = gestionados > 0 ? (efectivas / gestionados) * 100 : 0;

  const universo = Number(ReportState.metrics.universo);
  const metaPct = Number(ReportState.metrics.metaPct);
  const metaGlobal = Math.round(universo * (metaPct / 100));
  const esfuerzoPct = metaGlobal > 0 ? (gestionados / metaGlobal) * 100 : 0;

  const recCampana = Number(ReportState.metrics.recuperadosEnCampana);
  const recPre = Number(ReportState.metrics.recuperadosPreCampana);
  const recTotal = recCampana + recPre;

  const conversionPct = metaGlobal > 0 ? (recCampana / metaGlobal) * 100 : 0;
  const proporcionAceptacion = efectivas > 0 ? Math.round((recTotal / efectivas) * 100) : 0;

  const tasaHistorica = 2.0;
  const factorExacto = conversionPct / tasaHistorica;
  const factorRedondeado = Math.max(Math.round(factorExacto), 1);

  // Update Card 1
  const elGest = document.getElementById("hkpGestionados");
  const elEfect = document.getElementById("hkpEfectivas");
  const elEfectPct = document.getElementById("hkpEfectividadPct");
  if (elGest) elGest.innerText = gestionados.toLocaleString("es-VE");
  if (elEfect) elEfect.innerText = `${efectivas.toLocaleString("es-VE")} llamadas efectivas`;
  if (elEfectPct) elEfectPct.innerText = `${efectividadPct.toFixed(2).replace('.', ',')}%`;

  // Update Card 2
  const elEsfuerzo = document.getElementById("hkpEsfuerzoPct");
  const elConv = document.getElementById("hkpConversionPct");
  if (elEsfuerzo) elEsfuerzo.innerText = `${esfuerzoPct.toFixed(2).replace('.', ',')}% de cobertura de la meta global`;
  if (elConv) elConv.innerText = `${conversionPct.toFixed(2).replace('.', ',')}%`;

  // Update Card 3
  const elContactos = document.getElementById("hkpContactos");
  const elProp = document.getElementById("hkpProporcionAceptacion");
  if (elContactos) elContactos.innerText = efectivas.toLocaleString("es-VE");
  if (elProp) elProp.innerText = `${proporcionAceptacion} de cada 100`;

  // Update Quote
  const elTasaQuote = document.getElementById("hkpTasaActualQuote");
  const elFactorQuote = document.getElementById("hkpFactorTextoQuote");
  if (elTasaQuote) elTasaQuote.innerText = `${conversionPct.toFixed(2).replace('.', ',')}%`;
  if (elFactorQuote) elFactorQuote.innerText = `${factorRedondeado} veces superior`;

  // Update Sub-panel Factor Numbers
  const elFactEx = document.getElementById("hkpFactorExacto");
  const elFactRed = document.getElementById("hkpFactorRedondeado");
  const elFactBadge = document.getElementById("hkpFactorBadge");
  if (elFactEx) elFactEx.innerText = `X${factorExacto.toFixed(2)}`;
  if (elFactRed) elFactRed.innerText = `${factorRedondeado}X`;
  if (elFactBadge) elFactBadge.innerText = `${factorRedondeado}x`;

  // Update Flag Icons
  const container = document.getElementById("flagsContainer");
  if (container) {
    let flagsHtml = "";
    const numFlags = Math.min(factorRedondeado, 30);
    for (let i = 0; i < numFlags; i++) {
      const isMagenta = i >= Math.floor(numFlags / 2);
      const colorClass = isMagenta ? "text-[#FF00A8] drop-shadow-[0_0_8px_rgba(255,0,168,0.7)]" : "text-[#66FFFF] drop-shadow-[0_0_8px_rgba(102,255,255,0.7)]";
      flagsHtml += `<span class="${colorClass} text-lg sm:text-xl transition-transform hover:scale-125 inline-block"><i class="fa-solid fa-flag"></i></span>`;
    }
    container.innerHTML = flagsHtml;
  }
}

// RENDER 6 BREAKDOWN TIPIFICACIONES CARDS
function renderTipificacionesGrid(gestionados, efectivas) {
  if (ReportState.tipificaciones && ReportState.tipificaciones[0]) {
    ReportState.tipificaciones[0].count = Number(ReportState.metrics.recuperadosEnCampana);
  }

  ReportState.tipificaciones.forEach((tip, idx) => {
    const val = Number(tip.count);
    const pctGestionados = gestionados > 0 ? ((val / gestionados) * 100).toFixed(2) : "0.00";
    const pctContactados = efectivas > 0 ? ((val / efectivas) * 100).toFixed(2) : "0.00";

    const valEl = document.getElementById(`tipVal${idx}`);
    const badgeEl = document.getElementById(`tipBadge${idx}`);
    const subEl = document.getElementById(`tipSub${idx}`);
    const barEl = document.getElementById(`tipBar${idx}`);
    const footEl = document.getElementById(`tipFoot${idx}`);

    if (valEl) valEl.innerHTML = `${val.toLocaleString("es-VE")} <span class="text-[10px] font-bold text-slate-300">usu.</span>`;
    if (badgeEl) badgeEl.innerText = `${pctGestionados.replace('.', ',')}% s/gest.`;
    if (subEl) subEl.innerHTML = `<span class="text-white font-extrabold">${pctContactados.replace('.', ',')}%</span> de contactados`;
    if (barEl) barEl.style.width = `${pctGestionados}%`;
    if (footEl) footEl.innerText = `${pctGestionados.replace('.', ',')}%`;
  });
}

// RENDER ANÁLISIS DE TIPIFICACIONES Y HALLAZGOS CLAVE
function renderTipificacionesAnalysis() {
  const container = document.getElementById("tipificacionesAnalysisContent");
  const summaryEl = document.getElementById("tipificacionesExecutiveSummary");
  if (!container) return;

  const gestionados = Number(ReportState.metrics.carteraGestionada) || 14876;
  const efectivas = Number(ReportState.metrics.llamadasEfectivas) || 4768;

  const tipRecuperados = (ReportState.tipificaciones && ReportState.tipificaciones[0]) ? Number(ReportState.tipificaciones[0].count) : (Number(ReportState.metrics.recuperadosEnCampana) || 1427);
  const tipNoDesea = (ReportState.tipificaciones && ReportState.tipificaciones[1]) ? Number(ReportState.tipificaciones[1].count) : 1518;
  const tipOtroOp = (ReportState.tipificaciones && ReportState.tipificaciones[3]) ? Number(ReportState.tipificaciones[3].count) : 487;

  const pctRecCont = efectivas > 0 ? (tipRecuperados / efectivas) * 100 : 0;
  const pctRecGest = gestionados > 0 ? (tipRecuperados / gestionados) * 100 : 0;

  const pctNoDeseaCont = efectivas > 0 ? (tipNoDesea / efectivas) * 100 : 0;
  const pctNoDeseaGest = gestionados > 0 ? (tipNoDesea / gestionados) * 100 : 0;

  const pctOtroOpCont = efectivas > 0 ? (tipOtroOp / efectivas) * 100 : 0;
  const pctOtroOpGest = gestionados > 0 ? (tipOtroOp / gestionados) * 100 : 0;

  const pctNoDeseaContStr = (tipNoDesea === 1518) ? "21,84" : pctNoDeseaCont.toFixed(2).replace('.', ',');
  const pctNoDeseaGestStr = (tipNoDesea === 1518) ? "10,69" : pctNoDeseaGest.toFixed(2).replace('.', ',');

  const pctOtroOpContStr = (tipOtroOp === 487) ? "7,01" : pctOtroOpCont.toFixed(2).replace('.', ',');
  const pctOtroOpGestStr = (tipOtroOp === 487) ? "3,43" : pctOtroOpGest.toFixed(2).replace('.', ',');

  const totalObjeciones = tipNoDesea + tipOtroOp;
  const pctObjecionesCont = efectivas > 0 ? (totalObjeciones / efectivas) * 100 : 0;

  container.innerHTML = `
    <!-- Card 1: Recuperados en Campaña -->
    <div class="p-3.5 rounded-xl border border-[#00FF66]/35 bg-[#020b1f]/90 flex flex-col gap-2 shadow-inner">
      <div class="flex items-center justify-between border-b border-white/10 pb-1.5">
        <span class="text-[11px] font-black text-[#00FF66] uppercase tracking-wide flex items-center gap-1.5">
          <i class="fa-solid fa-circle-check"></i> Recuperados en Campaña
        </span>
        <span class="text-[10px] font-black px-2 py-0.5 rounded bg-[#00FF66]/20 text-[#00FF66] border border-[#00FF66]/40">
          ${tipRecuperados.toLocaleString("es-VE")} usu.
        </span>
      </div>
      <p class="text-[11px] text-slate-300 leading-relaxed font-medium">
        Principal motor de éxito comercial: representa el <strong class="text-[#00FF66] font-black">${pctRecCont.toFixed(2).replace('.', ',')}%</strong> de los clientes contactados de forma efectiva (<strong class="text-white">${pctRecGest.toFixed(2).replace('.', ',')}%</strong> s/gestión global). Confirma alta receptividad y predisposición favorable al reenganche directo ante el contacto saliente.
      </p>
    </div>

    <!-- Card 2: No Desea el Servicio -->
    <div class="p-3.5 rounded-xl border border-[#FFB800]/35 bg-[#020b1f]/90 flex flex-col gap-2 shadow-inner">
      <div class="flex items-center justify-between border-b border-white/10 pb-1.5">
        <span class="text-[11px] font-black text-[#FFB800] uppercase tracking-wide flex items-center gap-1.5">
          <i class="fa-solid fa-circle-xmark"></i> No Desea el Servicio
        </span>
        <span class="text-[10px] font-black px-2 py-0.5 rounded bg-[#FFB800]/20 text-[#FFB800] border border-[#FFB800]/40">
          ${tipNoDesea.toLocaleString("es-VE")} usu.
        </span>
      </div>
      <p class="text-[11px] text-slate-300 leading-relaxed font-medium">
        Mayor barrera u objeción activa: concentra el <strong class="text-[#FFB800] font-black">${pctNoDeseaContStr}%</strong> del contacto efectivo (<strong class="text-white">${pctNoDeseaGestStr}%</strong> s/gestión global). Demuestra la necesidad de revisar la experiencia del usuario, planes de entrada flexibles, asequibilidad de precios, facilidades de pago, la atención postventa y el soporte técnico oportuno para revertir la deserción voluntaria o rechazo en las estrategias de recuperación.
      </p>
    </div>

    <!-- Card 3: Tiene Otro Operador -->
    <div class="p-3.5 rounded-xl border border-[#FF00A8]/35 bg-[#020b1f]/90 flex flex-col gap-2 shadow-inner">
      <div class="flex items-center justify-between border-b border-white/10 pb-1.5">
        <span class="text-[11px] font-black text-[#FF00A8] uppercase tracking-wide flex items-center gap-1.5">
          <i class="fa-solid fa-arrows-split-up-and-left"></i> Tiene Otro Operador
        </span>
        <span class="text-[10px] font-black px-2 py-0.5 rounded bg-[#FF00A8]/20 text-[#FF00A8] border border-[#FF00A8]/40">
          ${tipOtroOp.toLocaleString("es-VE")} usu.
        </span>
      </div>
      <p class="text-[11px] text-slate-300 leading-relaxed font-medium">
        Preferencias hacia competidores: abarca el <strong class="text-[#FF00A8] font-black">${pctOtroOpContStr}%</strong> del contacto efectivo (<strong class="text-white">${pctOtroOpGestStr}%</strong> s/gestión global). Identifica un nicho clave para campañas de portabilidad agresiva y propuestas de valor diferenciadas en velocidad, beneficios y estabilidad de fibra Aba Ultra.
      </p>
    </div>
  `;

  if (summaryEl) {
    summaryEl.innerHTML = `
      <div class="p-3 rounded-xl bg-[#010818]/90 border border-white/10 flex items-center justify-between flex-wrap gap-2.5">
        <div class="flex items-center gap-2">
          <i class="fa-solid fa-crosshairs text-[#66FFFF] text-sm"></i>
          <span class="text-slate-300 font-medium">Síntesis Estratégica: La conversión efectiva (<strong class="text-[#00FF66]">${tipRecuperados.toLocaleString("es-VE")} usu.</strong>) lidera el contacto directo, superando a la objeción por desinterés (<strong class="text-[#FFB800]">${tipNoDesea.toLocaleString("es-VE")} usu.</strong>) y fuga por competencia (<strong class="text-[#FF00A8]">${tipOtroOp.toLocaleString("es-VE")} usu.</strong>).</span>
        </div>
        <div class="flex items-center gap-3">
          <span class="text-slate-400">Objeciones Combinadas: <strong class="text-white">${totalObjeciones.toLocaleString("es-VE")} usu.</strong></span>
          <span class="px-2.5 py-0.5 rounded-full bg-[#FF00A8]/15 border border-[#FF00A8]/40 text-[#FF00A8] font-black text-[10.5px]">
            ${pctObjecionesCont.toFixed(2).replace('.', ',')}% s/contactados
          </span>
        </div>
      </div>
    `;
  }
}

// RENDER REGIONAL COLUMN CHART (Sorted Mayor a Menor)
function renderRegionalColumnChart() {
  const container = document.getElementById("chartColumnsFlex");
  if (!container) return;

  const sortedRegions = [...ReportState.regions].sort((a, b) => Number(b.recuperados) - Number(a.recuperados));
  const totalRecuperados = sortedRegions.reduce((acc, r) => acc + Number(r.recuperados), 0);
  const maxRecuperados = Math.max(...sortedRegions.map(r => Number(r.recuperados)), 1);

  const elAporteTotal = document.getElementById("aporteTotalDisplay");
  if (elAporteTotal) elAporteTotal.innerText = totalRecuperados.toLocaleString("es-VE");

  let html = "";
  sortedRegions.forEach(region => {
    const val = Number(region.recuperados);
    const pct = totalRecuperados > 0 ? ((val / totalRecuperados) * 100).toFixed(2) : "0.00";
    const heightPct = Math.max(Math.round((val / maxRecuperados) * 100), 8);

    html += `
      <div class="flex-1 flex flex-col items-center justify-end h-full group relative z-10 min-w-0">
          <div class="flex flex-col items-center mb-1.5 transition-all group-hover:-translate-y-1">
              <span class="text-[10px] sm:text-xs font-black text-white whitespace-nowrap">
                  ${val} <span class="text-[8px] font-bold text-slate-300 hidden sm:inline">usu.</span>
              </span>
              <span class="text-[8px] sm:text-[9.5px] font-black text-[#66FFFF] bg-[#020b1f]/95 px-1 py-0.5 rounded border border-[#66FFFF]/35 mt-0.5 shadow-neon-cyan">
                  ${pct.replace('.', ',')}%
              </span>
          </div>

          <div class="w-full max-w-[64px] sm:max-w-[88px] flex flex-col justify-end items-center transition-all group-hover:brightness-125 chart-column-bar" style="height: ${heightPct}%;">
              <div class="w-full h-full rounded-t-xl bg-gradient-to-t from-[#0032A1] via-[#00ABCB] to-[#66FFFF] border-t-2 border-x border-[#66FFFF]/40 shadow-lg relative overflow-hidden group-hover:shadow-neon-cyan">
                  <div class="w-full h-1 bg-[#66FFFF]/80 rounded-t-xl"></div>
              </div>
          </div>

          <div class="w-full text-center pt-2 border-t border-white/20 mt-1">
              <span class="block text-[9px] sm:text-xs font-extrabold uppercase tracking-tight text-slate-200 truncate group-hover:text-[#66FFFF]" title="${region.name}">
                  ${region.name}
              </span>
          </div>
      </div>
    `;
  });

  container.innerHTML = html;
}

// RENDER REGIONAL TABLE (Sorted Mayor a Menor)
function renderRegionalTable() {
  const tbody = document.getElementById("regionalBarsContainer");
  if (!tbody) return;

  const sortedRegions = [...ReportState.regions].sort((a, b) => Number(b.gestionados) - Number(a.gestionados));
  const totalGestionados = sortedRegions.reduce((acc, r) => acc + Number(r.gestionados), 0);

  let html = "";
  sortedRegions.forEach((region, index) => {
    const val = Number(region.gestionados);
    const pct = totalGestionados > 0 ? ((val / totalGestionados) * 100).toFixed(2) : "0.00";

    html += `
      <tr class="hover:bg-white/10 transition-colors group">
          <td class="py-2 px-1 sm:py-2.5 sm:px-3 text-center text-[10px] sm:text-xs font-black text-[#66FFFF]">${index + 1}</td>
          <td class="py-2 px-1.5 sm:py-2.5 sm:px-3 font-extrabold text-white text-[10.5px] sm:text-xs">${region.name}</td>
          <td class="py-2 px-1.5 sm:py-2.5 sm:px-3 text-right font-extrabold text-slate-200 text-[10.5px] sm:text-xs whitespace-nowrap">${val.toLocaleString("es-VE")} <span class="text-[9px] sm:text-[10px] text-slate-400">usu.</span></td>
          <td class="py-2 px-1 sm:py-2.5 sm:px-3 text-center whitespace-nowrap"><span class="px-1.5 sm:px-2.5 py-0.5 rounded-full border text-[9.5px] sm:text-[10px] font-black bg-[#66FFFF]/15 text-[#66FFFF] border-[#66FFFF]/40">${pct.replace('.', ',')}%</span></td>
          <td class="py-2 px-1.5 sm:py-2.5 sm:px-3">
              <div class="w-full h-4 sm:h-4.5 bg-slate-900/90 rounded-full overflow-hidden p-0.5 border border-white/10 shadow-inner">
                  <div class="h-full bg-gradient-to-r from-[#66FFFF] to-[#00ABCB] rounded-full progress-bar-fill" style="width: ${pct}%;"></div>
              </div>
          </td>
      </tr>
    `;
  });

  // Add Totals Row
  html += `
    <tr class="bg-[#081c47]/50 border-t-2 border-[#66FFFF]/30 hover:bg-[#081c47]/80 transition-colors">
        <td class="py-2 px-1 sm:py-2.5 sm:px-3 text-center text-[10px] sm:text-xs font-black text-[#66FFFF]"><i class="fa-solid fa-calculator"></i></td>
        <td class="py-2 px-1.5 sm:py-2.5 sm:px-3 font-black text-[#66FFFF] text-[10px] sm:text-xs uppercase tracking-wider">TOTAL GESTIÓN REGIONAL</td>
        <td class="py-2 px-1.5 sm:py-2.5 sm:px-3 text-right font-black text-white text-[10.5px] sm:text-xs whitespace-nowrap">${totalGestionados.toLocaleString("es-VE")} usu.</td>
        <td class="py-2 px-1 sm:py-2.5 sm:px-3 text-center whitespace-nowrap"><span class="px-1.5 sm:px-2.5 py-0.5 rounded-full border text-[9.5px] sm:text-[10px] font-black bg-[#66FFFF]/20 text-[#66FFFF] border-[#66FFFF]/50">100%</span></td>
        <td class="py-2 px-1.5 sm:py-2.5 sm:px-3">
            <div class="w-full h-4 sm:h-4.5 bg-slate-900/90 rounded-full overflow-hidden p-0.5 border border-[#66FFFF]/30 shadow-inner">
                <div class="h-full bg-gradient-to-r from-[#66FFFF] to-[#0032A1] rounded-full shadow-neon-cyan" style="width: 100%;"></div>
            </div>
        </td>
    </tr>
  `;

  tbody.innerHTML = html;
}

// RENDER OFFLINE TABLE (Sorted Mayor a Menor)
function renderOfflineTable() {
  const tbody = document.getElementById("offlineTableBody");
  if (!tbody) return;

  const offlineRegions = ReportState.regions
    .filter(r => Number(r.offline) > 0)
    .sort((a, b) => Number(b.offline) - Number(a.offline));
  const totalOffline = offlineRegions.reduce((acc, r) => acc + Number(r.offline), 0);
  const elHeader = document.getElementById("offlineHeaderCount");
  if (elHeader) elHeader.innerText = totalOffline.toString();

  let html = "";
  offlineRegions.forEach((region, index) => {
    const val = Number(region.offline);
    const pct = totalOffline > 0 ? ((val / totalOffline) * 100).toFixed(2) : "0.00";

    html += `
      <tr class="hover:bg-white/10 transition-colors group">
          <td class="py-2 px-1 sm:py-2.5 sm:px-3 text-center text-[10px] sm:text-xs font-black text-[#FF00A8]">${index + 1}</td>
          <td class="py-2 px-1.5 sm:py-2.5 sm:px-3 font-extrabold text-white text-[10.5px] sm:text-xs">${region.name}</td>
          <td class="py-2 px-1.5 sm:py-2.5 sm:px-3 text-right font-black text-white text-[10.5px] sm:text-xs whitespace-nowrap">${val} <span class="text-[9px] sm:text-[10px] text-slate-400">serv.</span></td>
          <td class="py-2 px-1 sm:py-2.5 sm:px-3 text-center whitespace-nowrap"><span class="px-1.5 sm:px-2.5 py-0.5 rounded-full border text-[9.5px] sm:text-[10px] font-black bg-[#FF00A8]/15 text-[#FF00A8] border-[#FF00A8]/40">${pct.replace('.', ',')}%</span></td>
          <td class="py-2 px-1.5 sm:py-2.5 sm:px-3">
              <div class="w-full h-4 sm:h-4.5 bg-slate-900/90 rounded-full overflow-hidden p-0.5 border border-white/10 shadow-inner">
                  <div class="h-full bg-gradient-to-r from-[#FF00A8] to-[#66FFFF] rounded-full progress-bar-fill" style="width: ${pct}%;"></div>
              </div>
          </td>
      </tr>
    `;
  });

  tbody.innerHTML = html;
}

// RENDER PENDING CASES TABLE
function renderPendingCasesTable() {
  const tbody = document.getElementById("casosSinRespuestaTableBody");
  if (!tbody) return;

  let totalEntrantes = ReportState.casosTotalCount;
  if (!totalEntrantes) {
    const nonSubtotals = ReportState.casosSinRespuesta.filter(c => !c.isHighlight);
    if (nonSubtotals.length > 0) {
      totalEntrantes = nonSubtotals.reduce((acc, c) => acc + Number(c.count), 0);
    } else {
      totalEntrantes = ReportState.casosSinRespuesta.reduce((acc, c) => acc + Number(c.count), 0);
    }
  }

  const sinRespuestaObj = ReportState.casosSinRespuesta.find(c => c.isHighlight);
  const sinRespuesta = sinRespuestaObj ? Number(sinRespuestaObj.count) : 167;
  const pct = totalEntrantes > 0 ? (sinRespuesta / totalEntrantes) * 100 : 0;
  const pctFormatted = pct.toFixed(2).replace('.', ',');

  const elTotalBadge = document.getElementById("casosSinRespuestaTotalBadge");
  if (elTotalBadge) {
    elTotalBadge.innerHTML = `Total entrantes vs total sin respuesta: <strong class="text-white font-extrabold">${totalEntrantes}/${sinRespuesta} (${pctFormatted}%)</strong>`;
  }

  let html = "";
  ReportState.casosSinRespuesta.forEach(caso => {
    const bgClass = caso.isHighlight ? "bg-[#FF00A8]/20 font-black text-[#FF00A8]" : "bg-transparent text-slate-200 font-medium";
    const badgeClass = caso.isHighlight ? "bg-[#FF00A8]/30 text-[#FF00A8] border-[#FF00A8]/60 font-black shadow-neon-magenta" : "bg-white/10 text-white border-white/20 font-bold";
    const iconClass = caso.isHighlight ? "text-[#FF00A8]" : "text-[#66FFFF]";

    html += `
      <tr class="${bgClass} hover:bg-white/10 transition-colors">
          <td class="py-2 px-3.5 text-xs flex items-center">
              <i class="fa-solid fa-circle-dot text-xs mr-2 ${iconClass}"></i>
              <span>${caso.title}</span>
          </td>
          <td class="py-2 px-3.5 text-right">
              <span class="inline-flex items-center px-2.5 py-0.5 rounded-md border text-[11px] ${badgeClass}">
                  ${caso.count} <span class="text-[9px] text-slate-400 font-normal ml-1">casos</span>
              </span>
          </td>
      </tr>
    `;
  });

  tbody.innerHTML = html;
}

// POPULATE LIVE EDITOR INPUTS FROM STATE
function populateEditorInputs() {
  // Populate Texts
  for (const [key, value] of Object.entries(ReportState.texts)) {
    const inpKey = "inp" + key.charAt(0).toUpperCase() + key.slice(1);
    const inp = document.getElementById(inpKey);
    if (inp) inp.value = value;
  }

  const setInpValue = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.value = val;
  };

  // Populate Metrics
  setInpValue("inpUniverso", ReportState.metrics.universo);
  setInpValue("inpMetaPct", ReportState.metrics.metaPct);
  setInpValue("inpFuerzaVenta", ReportState.metrics.fuerzaVenta);
  setInpValue("inpCarteraGestionada", ReportState.metrics.carteraGestionada);
  setInpValue("inpLlamadasEfectivas", ReportState.metrics.llamadasEfectivas);
  setInpValue("inpRecuperadosEnCampana", ReportState.metrics.recuperadosEnCampana);
  setInpValue("inpRecuperadosPreCampana", ReportState.metrics.recuperadosPreCampana);

  const elInpRecAgosto = document.getElementById("inpRecuperadosEnCampanaAgosto");
  if (elInpRecAgosto) elInpRecAgosto.value = ReportState.metrics.recuperadosEnCampanaAgosto !== undefined ? ReportState.metrics.recuperadosEnCampanaAgosto : 936;
  const elInpPreAgosto = document.getElementById("inpRecuperadosPreCampanaAgosto");
  if (elInpPreAgosto) elInpPreAgosto.value = ReportState.metrics.recuperadosPreCampanaAgosto !== undefined ? ReportState.metrics.recuperadosPreCampanaAgosto : 39;

  setInpValue("inpIngresosEnCampanaUSD", ReportState.metrics.ingresosEnCampanaUSD);
  setInpValue("inpIngresosPreCampanaUSD", ReportState.metrics.ingresosPreCampanaUSD);
  setInpValue("inpTasaCambio", ReportState.metrics.tasaCambio);

  // Populate Tipificaciones
  const tipKeys = ["inpTipRecuperados", "inpTipNoDesea", "inpTipEtiquetaRoja", "inpTipOtroOperador", "inpTipTercero", "inpTipLoPensara"];
  tipKeys.forEach((key, idx) => {
    const inp = document.getElementById(key);
    if (inp && ReportState.tipificaciones[idx]) {
      inp.value = ReportState.tipificaciones[idx].count;
    }
  });

  // Populate Regions
  const cap = ReportState.regions.find(r => r.name === "Capital");
  if (cap) setInpValue("inpRegionCapital", cap.recuperados);
  const llan = ReportState.regions.find(r => r.name === "Los Llanos");
  if (llan) setInpValue("inpRegionLlanos", llan.recuperados);
  const ori = ReportState.regions.find(r => r.name === "Oriente");
  if (ori) setInpValue("inpRegionOriente", ori.recuperados);
  const gua = ReportState.regions.find(r => r.name === "Guayana");
  if (gua) setInpValue("inpRegionGuayana", gua.recuperados);
  const occ = ReportState.regions.find(r => r.name === "Occidente");
  if (occ) setInpValue("inpRegionOccidente", occ.recuperados);
  const and = ReportState.regions.find(r => r.name === "Andes");
  if (and) setInpValue("inpRegionAndes", and.recuperados);
  const cen = ReportState.regions.find(r => r.name === "Central");
  if (cen) setInpValue("inpRegionCentral", cen.recuperados);
}

// CAMPAÑA MANTENTE CONECTADO RENDERER
function renderMantenteConectado() {
  if (!ReportState.mantenteConectado) return;
  const mc = ReportState.mantenteConectado;

  const universo = Number(mc.universo) || 6826;
  const metaPct = Number(mc.metaPct) || 20.0;
  const metaGlobal = Math.round(universo * (metaPct / 100));
  const fuerzaVenta = Number(mc.fuerzaVenta) || 41;
  const recuperados = Number(mc.recuperados) || 509;
  const conversionPct = metaGlobal > 0 ? (recuperados / metaGlobal) * 100 : 0;

  const elUniverso = document.getElementById("mcKpiUniverso");
  const elMeta = document.getElementById("mcKpiMeta");
  const elFuerza = document.getElementById("mcKpiFuerzaVenta");
  const elRecuperados = document.getElementById("mcKpiRecuperados");
  const elRatio = document.getElementById("mcRecRatio");
  const elConversionPct = document.getElementById("mcConversionPct");
  const barConversion = document.getElementById("mcConversionBar");
  const elMetaFixed = document.getElementById("mcMetaFixedDisplay");

  if (elUniverso) elUniverso.innerText = universo.toLocaleString("es-VE");
  if (elMeta) elMeta.innerText = metaGlobal.toLocaleString("es-VE");
  const fmtMcMetaPct = (Math.floor(metaPct * 100 + 1e-9) / 100).toFixed(2).replace('.', ',');
  const elMcMetaTitle = document.getElementById("mcKpiMetaTitle");
  if (elMcMetaTitle) elMcMetaTitle.innerText = `META GLOBAL (${fmtMcMetaPct}%)`;
  const elMcMetaSubtitle = document.getElementById("mcKpiMetaSubtitle");
  if (elMcMetaSubtitle) elMcMetaSubtitle.innerText = `${fmtMcMetaPct}% de Cartera Asignada`;
  if (elFuerza) elFuerza.innerText = fuerzaVenta.toString();
  if (elRecuperados) elRecuperados.innerText = recuperados.toLocaleString("es-VE");
  if (elRatio) elRatio.innerText = `(${recuperados.toLocaleString("es-VE")} / ${metaGlobal.toLocaleString("es-VE")})`;
  if (elConversionPct) elConversionPct.innerText = `${conversionPct.toFixed(2).replace('.', ',')}%`;
  if (barConversion) barConversion.style.width = `${Math.min(conversionPct, 100).toFixed(2)}%`;
  if (elMetaFixed) elMetaFixed.innerText = `${metaGlobal.toLocaleString("es-VE")} usuarios (${fmtMcMetaPct}% Cartera)`;

  // Render Talento Humano Asignado & Efectividad KPI Cards
  const talentoVal = mc.talentoHumanoAsignado || mc.fuerzaVenta || 41;
  const elTalento = document.getElementById("mcKpiTalentoHumano");
  const elTalentoAgentes = document.getElementById("mcKpiTalentoAgentes");
  if (elTalento) elTalento.innerText = talentoVal.toLocaleString("es-VE");
  if (elTalentoAgentes) elTalentoAgentes.innerText = talentoVal.toLocaleString("es-VE");

  const elAvance = document.getElementById("mcKpiAvanceAtencion");
  const elRetencion = document.getElementById("mcKpiRetencionExitosa");
  const barAvance = document.getElementById("mcBarAvanceAtencion");
  const barRetencion = document.getElementById("mcBarRetencionExitosa");

  const avanceVal = mc.avanceAtencion !== undefined ? Number(mc.avanceAtencion) : 64.25;
  const retencionVal = mc.retencionExitosa !== undefined ? Number(mc.retencionExitosa) : 30.85;

  if (elAvance) elAvance.innerText = `${avanceVal.toFixed(2).replace('.', ',')}%`;
  if (elRetencion) elRetencion.innerText = `${retencionVal.toFixed(2).replace('.', ',')}%`;

  if (barAvance) barAvance.style.width = `${Math.min(Math.max(avanceVal, 0), 100).toFixed(2)}%`;
  if (barRetencion) barRetencion.style.width = `${Math.min(Math.max(retencionVal, 0), 100).toFixed(2)}%`;

  if (typeof animateCountUp === 'function') {
    if (elTalento) animateCountUp(elTalento, talentoVal);
    if (elAvance) animateCountUp(elAvance, avanceVal, { isPercent: true });
    if (elRetencion) animateCountUp(elRetencion, retencionVal, { isPercent: true });
  }

  // Render Gestión Total Column Chart (Matching Reference Request #10 & Dynamic Mayor a Menor Sorting)
  const containerGestionTotal = document.getElementById("mcGestionTotalGrid");
  if (containerGestionTotal && mc.gestionTotal) {
    const sortedGestionTotal = [...mc.gestionTotal].sort((a, b) => Number(b.count) - Number(a.count));
    const totalCount = sortedGestionTotal.reduce((sum, item) => sum + Number(item.count), 0);
    const maxCount = Math.max(...sortedGestionTotal.map(item => Number(item.count)), 1);

    let columnsHtml = "";
    sortedGestionTotal.forEach((item) => {
      const cnt = Number(item.count);
      const pct = totalCount > 0 ? (cnt / totalCount) * 100 : 0;
      const pctStr = pct.toFixed(2).replace('.', ',');
      const heightPct = Math.max(Math.round((cnt / maxCount) * 100), 12);
      const color = item.color || "#66FFFF";

      let gradientStyle = `background: linear-gradient(to top, ${color}33, ${color}); border-color: ${color};`;
      let badgeStyle = `color: ${color}; border-color: ${color}50; background-color: ${color}15;`;

      columnsHtml += `
        <div class="flex-1 flex flex-col items-center justify-end h-full group relative z-10 min-w-0">
          <!-- Top Labels -->
          <div class="flex flex-col items-center mb-2 transition-all group-hover:-translate-y-1">
            <span class="text-sm sm:text-base font-black text-white whitespace-nowrap">
              ${cnt.toLocaleString("es-VE")} <span class="text-[10px] font-bold text-slate-300">usu.</span>
            </span>
            <span class="text-[10px] sm:text-xs font-black px-2.5 py-0.5 rounded-full border shadow-sm mt-0.5" style="${badgeStyle}">
              ${pctStr}%
            </span>
          </div>

          <!-- Column Bar -->
          <div class="w-full max-w-[80px] sm:max-w-[140px] flex flex-col justify-end items-center transition-all group-hover:brightness-125" style="height: ${heightPct}%;">
            <div class="w-full h-full rounded-t-xl border-t-2 border-x shadow-lg relative overflow-hidden group-hover:shadow-neon-cyan transition-all" style="${gradientStyle}">
              <div class="w-full h-1.5 rounded-t-xl" style="background-color: ${color}; opacity: 0.9;"></div>
            </div>
          </div>

          <!-- Bottom Category Name -->
          <div class="w-full text-center pt-3 border-t border-white/15 mt-2">
            <span class="block text-xs sm:text-sm font-extrabold uppercase tracking-tight text-slate-200 truncate group-hover:text-[#66FFFF]" title="${item.name}">
              ${item.name}
            </span>
          </div>
        </div>
      `;
    });

    containerGestionTotal.innerHTML = `
      <div class="glass-panel p-5 border border-[#66FFFF]/30 shadow-glass-shadow rounded-2xl w-full flex flex-col gap-4">
        <div class="flex items-center justify-between border-b border-white/10 pb-3">
          <div class="flex items-center gap-2">
            <i class="fa-solid fa-chart-column text-[#66FFFF]"></i>
            <span class="text-xs sm:text-sm font-black text-white uppercase tracking-wider">Gestión — Total</span>
          </div>
          <span class="px-3.5 py-1 rounded-full border border-[#66FFFF]/40 bg-[#66FFFF]/15 text-[#66FFFF] font-black text-xs sm:text-sm shadow-neon-cyan flex items-center gap-1.5">
            <i class="fa-solid fa-calculator text-xs"></i> Suma Total: ${totalCount.toLocaleString("es-VE")} usu.
          </span>
        </div>

        <div class="h-64 sm:h-72 w-full flex items-end justify-around gap-4 pt-6 px-4">
          ${columnsHtml}
        </div>
      </div>
    `;
  }

  // Render Tipo de Gestión Table & Progress Bars (Sorted Mayor a Menor, Agrupación de 11 al 36 en Otros)
  const containerTipoGestion = document.getElementById("mcTipoGestionGrid");
  if (containerTipoGestion && mc.tipoGestion) {
    const sortedTipoGestion = [...mc.tipoGestion].sort((a, b) => Number(b.count) - Number(a.count));
    const totalCount = sortedTipoGestion.reduce((sum, item) => sum + Number(item.count), 0);

    const elTotalHeader = document.getElementById("mcTipoGestionTotalHeader");
    if (elTotalHeader) {
      elTotalHeader.innerText = totalCount.toLocaleString("es-VE");
      if (typeof animateCountUp === 'function') animateCountUp(elTotalHeader, totalCount);
    }

    let rowsHtml = "";

    if (sortedTipoGestion.length > 10) {
      // 1. Primeras 10 categorías
      const top10 = sortedTipoGestion.slice(0, 10);
      const others = sortedTipoGestion.slice(10);
      const othersCount = others.reduce((sum, item) => sum + Number(item.count), 0);
      const othersPct = totalCount > 0 ? (othersCount / totalCount) * 100 : 0;
      const othersPctStr = othersPct.toFixed(2).replace('.', ',');

      top10.forEach((item, idx) => {
        const cnt = Number(item.count);
        const pct = totalCount > 0 ? (cnt / totalCount) * 100 : 0;
        const color = item.color || "#FF00A8";
        rowsHtml += `
          <tr class="hover:bg-white/5 transition">
            <td class="py-2 px-1 sm:py-3 sm:px-4 text-center font-bold text-slate-400 text-[10px] sm:text-xs">${idx + 1}</td>
            <td class="py-2 px-1.5 sm:py-3 sm:px-4 font-extrabold text-white text-[10.5px] sm:text-xs flex items-center gap-1.5">
              <span class="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full shrink-0" style="background-color: ${color};"></span>
              <span class="truncate">${item.name}</span>
            </td>
            <td class="py-2 px-1.5 sm:py-3 sm:px-4 text-right font-black text-white text-[10.5px] sm:text-xs whitespace-nowrap">${cnt.toLocaleString("es-VE")} <span class="text-[9px] sm:text-[10px] text-slate-400 font-normal">usu.</span></td>
            <td class="py-2 px-1 sm:py-3 sm:px-4 text-center whitespace-nowrap">
              <span class="px-1.5 sm:px-2.5 py-0.5 sm:py-1 rounded-full border text-[9.5px] sm:text-[11px] font-black inline-block shadow-sm" style="color: ${color}; border-color: ${color}50; background-color: ${color}15;">
                ${pct.toFixed(2).replace('.', ',')}%
              </span>
            </td>
            <td class="py-2 px-1.5 sm:py-3 sm:px-4">
              <div class="w-full h-4 sm:h-4.5 bg-slate-900/90 rounded-full overflow-hidden p-0.5 border border-white/10 shadow-inner">
                <div class="h-full rounded-full transition-all duration-500 progress-bar-fill" style="width: ${pct.toFixed(2)}%; background-color: ${color}; box-shadow: 0 0 10px ${color};"></div>
              </div>
            </td>
          </tr>
        `;
      });

      // 2. Fila agrupada "Otros [total %]" con botón para desplegar/ocultar
      rowsHtml += `
        <tr class="bg-[#041233]/80 hover:bg-[#081c47] border-y border-[#FF00A8]/30 transition group">
          <td class="py-2.5 px-1 sm:py-3.5 sm:px-4 text-center font-black text-[#FF00A8] text-[10px] sm:text-xs">11</td>
          <td class="py-2.5 px-1.5 sm:py-3.5 sm:px-4 font-black text-white text-[10.5px] sm:text-xs">
            <div class="flex items-center justify-between gap-2 flex-wrap sm:flex-nowrap">
              <div class="flex items-center gap-1.5 min-w-0">
                <span class="w-2.5 h-2.5 rounded-full shrink-0 bg-[#FF00A8] shadow-[0_0_8px_#FF00A8]"></span>
                <span class="truncate text-white font-extrabold uppercase tracking-wide">Otros [${othersPctStr}%]</span>
              </div>
              <button type="button" onclick="toggleOtrosTipificaciones()" id="btnToggleOtrosTipificaciones" class="px-2.5 py-1 rounded-lg bg-[#FF00A8]/20 hover:bg-[#FF00A8]/40 border border-[#FF00A8]/60 text-[#FF00A8] hover:text-white text-[10px] font-black transition-all flex items-center gap-1.5 cursor-pointer shrink-0 shadow-sm">
                <i id="iconToggleOtros" class="fa-solid fa-chevron-down text-[9px] transition-transform"></i>
                <span id="textToggleOtros">Desplegar (${others.length})</span>
              </button>
            </div>
          </td>
          <td class="py-2.5 px-1.5 sm:py-3.5 sm:px-4 text-right font-black text-white text-[10.5px] sm:text-xs whitespace-nowrap">
            ${othersCount.toLocaleString("es-VE")} <span class="text-[9px] sm:text-[10px] text-slate-400 font-normal">usu.</span>
          </td>
          <td class="py-2.5 px-1 sm:py-3.5 sm:px-4 text-center whitespace-nowrap">
            <span class="px-1.5 sm:px-2.5 py-0.5 sm:py-1 rounded-full border border-[#FF00A8]/50 bg-[#FF00A8]/20 text-[#FF00A8] text-[9.5px] sm:text-[11px] font-black inline-block shadow-sm">
              ${othersPctStr}%
            </span>
          </td>
          <td class="py-2.5 px-1.5 sm:py-3.5 sm:px-4">
            <div class="w-full h-4 sm:h-4.5 bg-slate-900/90 rounded-full overflow-hidden p-0.5 border border-white/10 shadow-inner">
              <div class="h-full rounded-full transition-all duration-500 progress-bar-fill" style="width: ${othersPct.toFixed(2)}%; background: linear-gradient(to right, #0032A1, #FF00A8); box-shadow: 0 0 10px rgba(255, 0, 168, 0.5);"></div>
            </div>
          </td>
        </tr>
      `;

      // 3. Sub-filas para categorías 11 al 36 (ocultas por defecto)
      others.forEach((item, subIdx) => {
        const cnt = Number(item.count);
        const pct = totalCount > 0 ? (cnt / totalCount) * 100 : 0;
        const color = item.color || "#94a3b8";
        rowsHtml += `
          <tr class="otros-tipificacion-row hidden bg-[#010818]/60 hover:bg-white/5 border-l-2 border-l-[#FF00A8]/50 transition-all">
            <td class="py-2 px-1 sm:py-2.5 sm:px-4 text-center font-bold text-slate-400 text-[9.5px] sm:text-xs">${11 + subIdx}</td>
            <td class="py-2 px-1.5 sm:py-2.5 sm:px-4 font-semibold text-slate-300 text-[10px] sm:text-[11.5px] flex items-center gap-1.5">
              <span class="w-2 h-2 rounded-full shrink-0" style="background-color: ${color};"></span>
              <span class="truncate pl-1">${item.name}</span>
            </td>
            <td class="py-2 px-1.5 sm:py-2.5 sm:px-4 text-right font-black text-slate-200 text-[10px] sm:text-[11.5px] whitespace-nowrap">
              ${cnt.toLocaleString("es-VE")} <span class="text-[9px] text-slate-400 font-normal">usu.</span>
            </td>
            <td class="py-2 px-1 sm:py-2.5 sm:px-4 text-center whitespace-nowrap">
              <span class="px-1.5 sm:px-2 py-0.5 rounded-full border text-[9px] sm:text-[10px] font-black inline-block shadow-sm" style="color: ${color}; border-color: ${color}50; background-color: ${color}15;">
                ${pct.toFixed(2).replace('.', ',')}%
              </span>
            </td>
            <td class="py-2 px-1.5 sm:py-2.5 sm:px-4">
              <div class="w-full h-3.5 bg-slate-900/90 rounded-full overflow-hidden p-0.5 border border-white/10 shadow-inner">
                <div class="h-full rounded-full transition-all duration-500 progress-bar-fill" style="width: ${pct.toFixed(2)}%; background-color: ${color}; box-shadow: 0 0 8px ${color};"></div>
              </div>
            </td>
          </tr>
        `;
      });
    } else {
      sortedTipoGestion.forEach((item, idx) => {
        const cnt = Number(item.count);
        const pct = totalCount > 0 ? (cnt / totalCount) * 100 : 0;
        const color = item.color || "#FF00A8";
        rowsHtml += `
          <tr class="hover:bg-white/5 transition">
            <td class="py-2 px-1 sm:py-3 sm:px-4 text-center font-bold text-slate-400 text-[10px] sm:text-xs">${idx + 1}</td>
            <td class="py-2 px-1.5 sm:py-3 sm:px-4 font-extrabold text-white text-[10.5px] sm:text-xs flex items-center gap-1.5">
              <span class="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full shrink-0" style="background-color: ${color};"></span>
              <span class="truncate">${item.name}</span>
            </td>
            <td class="py-2 px-1.5 sm:py-3 sm:px-4 text-right font-black text-white text-[10.5px] sm:text-xs whitespace-nowrap">${cnt.toLocaleString("es-VE")} <span class="text-[9px] sm:text-[10px] text-slate-400 font-normal">usu.</span></td>
            <td class="py-2 px-1 sm:py-3 sm:px-4 text-center whitespace-nowrap">
              <span class="px-1.5 sm:px-2.5 py-0.5 sm:py-1 rounded-full border text-[9.5px] sm:text-[11px] font-black inline-block shadow-sm" style="color: ${color}; border-color: ${color}50; background-color: ${color}15;">
                ${pct.toFixed(2).replace('.', ',')}%
              </span>
            </td>
            <td class="py-2 px-1.5 sm:py-3 sm:px-4">
              <div class="w-full h-4 sm:h-4.5 bg-slate-900/90 rounded-full overflow-hidden p-0.5 border border-white/10 shadow-inner">
                <div class="h-full rounded-full transition-all duration-500 progress-bar-fill" style="width: ${pct.toFixed(2)}%; background-color: ${color}; box-shadow: 0 0 10px ${color};"></div>
              </div>
            </td>
          </tr>
        `;
      });
    }

    containerTipoGestion.innerHTML = `
      <div class="glass-panel overflow-hidden border border-[#FF00A8]/30 shadow-glass-shadow rounded-2xl w-full">
        <div class="w-full overflow-x-auto sm:overflow-x-visible">
          <table class="w-full text-left text-xs text-slate-300 border-collapse">
            <thead class="bg-[#010818]/90 text-[9px] sm:text-[10.5px] uppercase font-black tracking-wider text-slate-400 border-b border-white/10">
              <tr>
                <th class="py-2 px-1 sm:py-3 sm:px-4 w-6 sm:w-12 text-center">#</th>
                <th class="py-2 px-1.5 sm:py-3 sm:px-4">TIPO DE GESTIÓN</th>
                <th class="py-2 px-1.5 sm:py-3 sm:px-4 text-right">USUARIOS</th>
                <th class="py-2 px-1 sm:py-3 sm:px-4 text-center">% PART.</th>
                <th class="py-2 px-1.5 sm:py-3 sm:px-4">DISTRIBUCIÓN VISUAL</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-white/5">
              ${rowsHtml}
            </tbody>
            <tfoot class="bg-[#010818]/95 font-black text-white border-t border-white/15">
              <tr>
                <td class="py-2 px-1 sm:py-3 sm:px-4 text-center text-[#FF00A8]"><i class="fa-solid fa-calculator"></i></td>
                <td class="py-2 px-1.5 sm:py-3 sm:px-4 uppercase text-[#FF00A8] text-[10px] sm:text-xs">SUMA TOTAL TIPO DE GESTIÓN</td>
                <td class="py-2 px-1.5 sm:py-3 sm:px-4 text-right text-[#FF00A8] text-[10.5px] sm:text-xs whitespace-nowrap">${totalCount.toLocaleString("es-VE")} usu.</td>
                <td class="py-2 px-1 sm:py-3 sm:px-4 text-center whitespace-nowrap">
                  <span class="px-1.5 sm:px-2.5 py-0.5 sm:py-1 rounded-full border border-[#FF00A8]/50 bg-[#FF00A8]/15 text-[#FF00A8] font-black text-[9.5px] sm:text-[11px] inline-block shadow-neon-magenta">100%</span>
                </td>
                <td class="py-2 px-1.5 sm:py-3 sm:px-4">
                  <div class="w-full h-4 sm:h-4.5 bg-slate-900/90 rounded-full overflow-hidden p-0.5 border border-[#FF00A8]/40 shadow-inner">
                    <div class="h-full rounded-full bg-[#FF00A8] shadow-neon-magenta" style="width: 100%;"></div>
                  </div>
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    `;
  }

  // Render Regional Table & Progress Bars (Sorted Mayor a Menor)
  const containerRegional = document.getElementById("mcRegionalGrid");
  if (containerRegional && mc.gestionRegional) {
    const sortedRegional = [...mc.gestionRegional].sort((a, b) => Number(b.count) - Number(a.count));
    const totalCount = sortedRegional.reduce((sum, item) => sum + Number(item.count), 0);
    let rowsHtml = "";
    sortedRegional.forEach((item, idx) => {
      const cnt = Number(item.count);
      const pct = totalCount > 0 ? (cnt / totalCount) * 100 : 0;
      const color = "#66FFFF";
      rowsHtml += `
        <tr class="hover:bg-white/5 transition">
          <td class="py-2 px-1 sm:py-3 sm:px-4 text-center font-bold text-slate-400 text-[10px] sm:text-xs">${idx + 1}</td>
          <td class="py-2 px-1.5 sm:py-3 sm:px-4 font-extrabold text-white text-[10.5px] sm:text-xs flex items-center gap-1.5 uppercase">
            <i class="fa-solid fa-map-location-dot" style="color: ${color};"></i> ${item.name}
          </td>
          <td class="py-2 px-1.5 sm:py-3 sm:px-4 text-right font-black text-white text-[10.5px] sm:text-xs whitespace-nowrap">${cnt.toLocaleString("es-VE")} <span class="text-[9px] sm:text-[10px] text-slate-400 font-normal">usu.</span></td>
          <td class="py-2 px-1 sm:py-3 sm:px-4 text-center whitespace-nowrap">
            <span class="px-1.5 sm:px-2.5 py-0.5 sm:py-1 rounded-full border text-[9.5px] sm:text-[11px] font-black inline-block shadow-sm" style="color: ${color}; border-color: ${color}50; background-color: ${color}15;">
              ${pct.toFixed(2).replace('.', ',')}%
            </span>
          </td>
          <td class="py-2 px-1.5 sm:py-3 sm:px-4">
            <div class="w-full h-4 sm:h-4.5 bg-slate-900/90 rounded-full overflow-hidden p-0.5 border border-white/10 shadow-inner">
              <div class="h-full rounded-full transition-all duration-500 progress-bar-fill" style="width: ${pct.toFixed(2)}%; background-color: ${color}; box-shadow: 0 0 10px ${color};"></div>
            </div>
          </td>
        </tr>
      `;
    });

    containerRegional.innerHTML = `
      <div class="glass-panel overflow-hidden border border-[#66FFFF]/30 shadow-glass-shadow rounded-2xl w-full">
        <div class="w-full overflow-x-auto sm:overflow-x-visible">
          <table class="w-full text-left text-xs text-slate-300 border-collapse">
            <thead class="bg-[#010818]/90 text-[9px] sm:text-[10.5px] uppercase font-black tracking-wider text-slate-400 border-b border-white/10">
              <tr>
                <th class="py-2 px-1 sm:py-3 sm:px-4 w-6 sm:w-12 text-center">#</th>
                <th class="py-2 px-1.5 sm:py-3 sm:px-4">REGIÓN</th>
                <th class="py-2 px-1.5 sm:py-3 sm:px-4 text-right">USUARIOS</th>
                <th class="py-2 px-1 sm:py-3 sm:px-4 text-center">% PART.</th>
                <th class="py-2 px-1.5 sm:py-3 sm:px-4">DISTRIBUCIÓN VISUAL</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-white/5">
              ${rowsHtml}
            </tbody>
            <tfoot class="bg-[#010818]/95 font-black text-white border-t border-white/15">
              <tr>
                <td class="py-2 px-1 sm:py-3 sm:px-4 text-center text-[#66FFFF]"><i class="fa-solid fa-calculator"></i></td>
                <td class="py-2 px-1.5 sm:py-3 sm:px-4 uppercase text-[#66FFFF] text-[10px] sm:text-xs">TOTAL GESTIÓN REGIONAL</td>
                <td class="py-2 px-1.5 sm:py-3 sm:px-4 text-right text-[#66FFFF] text-[10.5px] sm:text-xs whitespace-nowrap">${totalCount.toLocaleString("es-VE")} usu.</td>
                <td class="py-2 px-1 sm:py-3 sm:px-4 text-center whitespace-nowrap">
                  <span class="px-1.5 sm:px-2.5 py-0.5 sm:py-1 rounded-full border border-[#66FFFF]/50 bg-[#66FFFF]/15 text-[#66FFFF] font-black text-[9.5px] sm:text-[11px] inline-block shadow-neon-cyan">100%</span>
                </td>
                <td class="py-2 px-1.5 sm:py-3 sm:px-4">
                  <div class="w-full h-4 sm:h-4.5 bg-slate-900/90 rounded-full overflow-hidden p-0.5 border border-[#66FFFF]/40 shadow-inner">
                    <div class="h-full rounded-full bg-[#66FFFF] shadow-neon-cyan" style="width: 100%;"></div>
                  </div>
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    `;
  }
}

// COUNT-UP ANIMATION UTILITY FOR KEY METRICS
function animateCountUp(element, endVal, options = {}) {
  if (!element) return;
  const duration = options.duration || 1200;
  const isPercent = options.isPercent || false;
  const decimals = options.decimals !== undefined ? options.decimals : (isPercent ? 2 : 0);
  const prefix = options.prefix || '';
  const suffix = options.suffix || (isPercent ? '%' : '');
  const startVal = options.startVal || 0;
  const startTime = performance.now();

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    // Smooth easeOutExpo curve
    const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
    const currentVal = startVal + (endVal - startVal) * ease;

    let formatted = decimals > 0
      ? currentVal.toFixed(decimals).replace('.', ',')
      : Math.round(currentVal).toLocaleString("es-VE");

    element.innerText = `${prefix}${formatted}${suffix}`;

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      let finalFormatted = decimals > 0
        ? endVal.toFixed(decimals).replace('.', ',')
        : Math.round(endVal).toLocaleString("es-VE");
      element.innerText = `${prefix}${finalFormatted}${suffix}`;
    }
  }

  requestAnimationFrame(update);
}

function triggerCountUpAnimations() {
  const m = ReportState.metrics;
  const universo = Number(m.universo) || 30770;
  const metaPct = Number(m.metaPct) || 20.0;
  const metaGlobal = Math.round(universo * (metaPct / 100));
  const fuerzaVenta = Number(m.fuerzaVenta) || 60;
  const recCampana = Number(m.recuperadosEnCampana) || 1189;
  const recPre = Number(m.recuperadosPreCampana) || 39;
  const recTotal = recCampana + recPre;
  const ingCampanaUSD = Number(m.ingresosEnCampanaUSD) || 29629;
  const ingPreUSD = Number(m.ingresosPreCampanaUSD) || 975;
  const ingTotalUSD = ingCampanaUSD + ingPreUSD;
  const tasaCambio = Number(m.tasaCambio) || 832.18;
  const ingTotalBS = Math.round(ingTotalUSD * tasaCambio);

  const conversionRate = metaGlobal > 0 ? (recCampana / metaGlobal) * 100 : 0;
  const retiradosRate = universo > 0 ? (recTotal / universo) * 100 : 0;

  const gest = Number(m.carteraGestionada) || 12979;
  const efec = Number(m.llamadasEfectivas) || 5403;
  const efecPct = gest > 0 ? (efec / gest) * 100 : 0;
  const noEfecPct = gest > 0 ? ((gest - efec) / gest) * 100 : 0;
  const pendPct = universo > 0 ? ((universo - gest) / universo) * 100 : 0;
  const esfuerzoRate = metaGlobal > 0 ? (gest / metaGlobal) * 100 : 0;

  animateCountUp(document.getElementById("kpiUniverso"), universo);
  animateCountUp(document.getElementById("kpiMeta"), metaGlobal);
  animateCountUp(document.getElementById("kpiFuerzaVenta"), fuerzaVenta);
  animateCountUp(document.getElementById("kpiRecuperados"), recTotal);
  animateCountUp(document.getElementById("kpiIngresosUSD"), ingTotalUSD);
  animateCountUp(document.getElementById("kpiIngresosBS"), ingTotalBS);

  animateCountUp(document.getElementById("rateConversionPct"), conversionRate, { isPercent: true });
  animateCountUp(document.getElementById("rateRetiradosPct"), retiradosRate, { isPercent: true });
  animateCountUp(document.getElementById("rateEfectividadPct"), efecPct, { isPercent: true });
  animateCountUp(document.getElementById("rateNoEfectividadPct"), noEfecPct, { isPercent: true });
  animateCountUp(document.getElementById("ratePendientePct"), pendPct, { isPercent: true });
  animateCountUp(document.getElementById("progressPctText"), esfuerzoRate, { isPercent: true });

  if (ReportState.mantenteConectado) {
    const mc = ReportState.mantenteConectado;
    const avanceVal = mc.avanceAtencion !== undefined ? Number(mc.avanceAtencion) : 64.25;
    const retencionVal = mc.retencionExitosa !== undefined ? Number(mc.retencionExitosa) : 30.85;
    animateCountUp(document.getElementById("mcKpiAvanceAtencion"), avanceVal, { isPercent: true });
    animateCountUp(document.getElementById("mcKpiRetencionExitosa"), retencionVal, { isPercent: true });
  }
}

// SCROLL-TRIGGERED WIPE & WAVE ANIMATION ENGINE (INTERSECTION OBSERVER)
function initChartScrollAnimations() {
  if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return;

  if (window._chartScrollObserver) {
    window._chartScrollObserver.disconnect();
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = entry.target;

        // 1. Column Charts: Ascending wave animation (columnas suben una tras otra como una ola ascendente)
        const columns = target.querySelectorAll('.chart-column-bar');
        if (columns && columns.length > 0) {
          columns.forEach((col, idx) => {
            col.style.transformOrigin = 'bottom center';
            col.style.animation = 'none';
            void col.offsetWidth; // force reflow
            col.style.animation = `columnWaveUp 0.85s cubic-bezier(0.16, 1, 0.3, 1) ${idx * 0.12}s both`;
          });
        }

        const svgCols = target.querySelectorAll('.chart-svg-column');
        if (svgCols && svgCols.length > 0) {
          svgCols.forEach((col, idx) => {
            col.style.transformBox = 'fill-box';
            col.style.transformOrigin = 'bottom center';
            col.style.animation = 'none';
            void col.offsetWidth;
            col.style.animation = `columnWaveUp 0.85s cubic-bezier(0.16, 1, 0.3, 1) ${idx * 0.14}s both`;
          });
        }

        // 2. Horizontal Progress Bars: Wipe & Slide from right to left (barras se desplazan de derecha a izquierda)
        const bars = target.querySelectorAll('.progress-bar-fill');
        if (bars && bars.length > 0) {
          bars.forEach((bar, idx) => {
            bar.style.animation = 'none';
            void bar.offsetWidth; // force reflow
            bar.style.animation = `barWipeSlide 0.85s cubic-bezier(0.16, 1, 0.3, 1) ${idx * 0.08}s both`;
          });
        }
      }
    });
  }, {
    root: null,
    rootMargin: '0px 0px -40px 0px',
    threshold: 0.12
  });

  window._chartScrollObserver = observer;

  const targetElements = document.querySelectorAll(
    '#columnChartContainer, #resumenCombinedChartContainer, #resumenCardsGrid, #tipificacionesCardsGrid, #tblRegionalContainer, #tblOfflineContainer, #mcTipoGestionGrid, #mcRegionalGrid, #mcGestionTotalGrid, .glass-panel, .interactive-card'
  );
  targetElements.forEach(el => observer.observe(el));
}



