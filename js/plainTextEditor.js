/**
 * PLAIN TEXT EDITOR & PARSER MODULE
 */

let currentPlainTextTab = "llamadas";

const exampleTemplateText = `UNIVERSO TOTAL: 30.770
META GLOBAL: 4.008
FUERZA DE VENTA ASIGNADA: 70
FECHA: 03/08/2026 - 28/12/2026
HORA DE CORTE: 05:00 p. m.
CANAL DE COMUNICACIÓN: Gestión de Llamadas Salientes

Usuarios contactados	7.504
Usuarios no contactados	7.826
Usuarios recuperados acumulados:	2.339
Usuarios recuperados precampaña:	39
Usuarios recuperados en campaña	2.300
Inmueble con etiqueta roja	758
No desea el servicio	1.644
Mensaje a tercero	228
lo pensara	220
Tiene otro operador contratado	502
Cartera gestionada	15.330
Ingresos Acumulados USD:	53.859
Ingresos Acumulados Bs:	49.892.780
Ingresos Pre-Campaña USD:	975
Ingresos Pre-Campaña Bs:	720.191
Usuarios recuperados septiembre:	523
[GESTIÓN REGIONAL]	
Capital	12.807
Los Llanos	2.259
Oriente	2.349
Guayana	902
Occidente	728
Andes	793
Central	974
[APORTE REGIONAL AL CUMPLIMIENTO DE LA META]	
Capital	1.517
Los Llanos	255
Oriente	449
Guayana	209
Occidente	117
Andes	95
Central	86

[APROVISIONADO OFFLINE]
Capital: 59
Los Llanos: 1
Oriente: 3
Guayana: 1
Occidente: 1
Andes: 0
Central: 0

[RESUMEN DE CASOS ENTRANTES SIN RESPUESTAS]
Total entrantes vs total sin respuesta: 512/167 (32,62%)
167 Casos tipificados en fucsia (SIN RESPUESTA)
90 casos No gestionados
33 casos No contactado
12 casos Inmueble con etiqueta roja
5 casos Aprovisionado OFFLINE
3 casos Reconexión
3 casos No desea suministrar información
3 casos Usuario pasará por la oficina de Cantv
2 casos Imposibilidad de pago
2 casos No desea el servicio
2 casos No exitosa
1 caso Pon intermitente
1 caso Desconoce el servicio
1 caso Mensaje a tercero
1 caso Mudanza
1 caso Ajuste de facturación
1 caso Inmueble con etiqueta amarilla
1 caso Inmueble desocupado
1 caso Lo Pensara
1 caso Nunca funcionó
1 caso No desea continuar con el servicio
1 caso Pendiente por activar Aba Ultra
1 caso Pendiente por fusión de roseta`;

const smsExampleTemplateText = `[CAMPAÑA SMS FASE 1]
Mensajes Enviados: 45.619
Campañas SMS Fase 1: 5
Usuarios Poblacion: 18.515
Casos Entrantes: 519
Clics Aperturas: 1.232
Usuarios Activos: 309

[ESTATUS CASOS ENTRANTES]
Aun no gestionados: 99
Usuarios Activos: 309
Usuarios no contactados: 26
No desean el servicio: 11
Usuarios Duplicados: 70
Pendientes por activar: 4

[FASE 2 VALIDACION DEL SERVICIO]
Mensajes Enviados Fase 2: 1.179
Campañas SMS Fase 2: 5
Usuarios Poblacion Fase 2: 894`;

const casosExampleTemplateText = `[RESUMEN DE CASOS ENTRANTES SIN RESPUESTAS]
Total entrantes vs total sin respuesta: 512/71 (13,87%)
71 Casos tipificados en fucsia (SIN RESPUESTA)
61 casos Sin gestionar
5 casos Pendiente por activar Aba Ultra
2 casos Se activo el Aba Ultra
1 casos No contactado
1 casos Usuario pasará por la oficina de Cantv
1 casos Usuario con deuda en otro servicio, pendiente por pago`;

const mantenteExampleTemplateText = `PARÁMETROS GENERALES
FECHA	03/08/2026 - 28/12/2026
HORA DE CORTE	06:01 p. m.
CANAL DE COMUNICACIÓN	Gestión de Llamadas Salientes
UNIVERSO TOTAL	6.826
META GLOBAL	1.365	20,00%
FUERZA DE VENTA ASIGNADA	41

EFECTIVIDAD
Avance de Atención	62,36%
Retención Exitosa	31,31%

GESTIÓN - TOTAL
Pendiente por gestionar	2.569	37,64%
Exitosa	1.333	19,53%
No Exitosa	2.924	42,84%
Suma total	6.826	100,00%

TIPO DE GESTIÓN
Pendiente por gestionar	2.732	40,05%
No Contactado	1.930	28,29%
Derivado recuperado (Mantente Conectado)	496	7,27%
No desea el servicio	297	4,35%
Retiro del servicio	276	4,05%
Usuario pasará por la oficina de Cantv	209	3,06%
Servicio Inactivo	183	2,68%
Mensaje a tercero	81	1,19%
O/S RXP	73	1,07%
Compromiso de pago	71	1,04%
Sin teléfono de contacto	50	0,73%
Pendiente aplicación del Plan especial de cobranza	48	0,70%
Imposibilidad de pago	46	0,67%
No  aceptó ningún plan de negociación	44	0,64%
Rellamar	34	0,50%
Tiene otro operador contratado	29	0,43%
Se aplicación del Plan especial de cobranza y se recuperó el servicio	29	0,43%
Desconoce el servicio	29	0,43%
Nunca funcionó	27	0,40%
No desea suministrar información	26	0,38%
Desconoce el servicio facturado (familiar/tercero)	18	0,26%
Nueva tipicafición	12	0,18%
Mudanza	11	0,16%
Inmueble desocupado/Fuera del país	9	0,13%
solvente	8	0,12%
Inmueble desocupado	8	0,12%
Titular fallecido	7	0,10%
lo pensara	6	0,09%
se niega a pagar	5	0,07%
Inmueble con etiqueta roja	5	0,07%
Inmueble con etiqueta amarilla	4	0,06%
Confirmación del retiro del servicio	4	0,06%
usuario pasara por oficina comercial	3	0,04%
Usuario con deuda en otro servicio, pendiente por pago	3	0,04%
Servicio Recuperadopor otro Canal	3	0,04%
Pendiente por fusión de la roseta	1	0,01%
Pendiente por construcción acometida interna	1	0,01%
Pendiente por Cable Drop	1	0,01%
Pasara por la oficina	1	0,01%
ONT dañado	1	0,01%
no desea suministrar informacion	1	0,01%

GESTIÓN REGIONAL - TOTAL ASIGNADO/GESTIONADO
ANDES	544	12,78%
CAPITAL	691	16,23%
CENTRAL	1.176	27,63%
GUAYANA	448	10,52%
LOS ANDES	42	0,99%
LOS LLANOS	566	13,30%
OCCIDENTE	200	4,70%
ORIENTE	590	13,86%
Suma total	4.257	100,00%`;

function openPlainTextModal() {
  const modal = document.getElementById("plainTextModal");
  const backdrop = document.getElementById("plainTextBackdrop");
  if (modal && backdrop) {
    modal.style.display = "flex";
    backdrop.style.display = "block";
    modal.classList.remove("hidden");
    modal.classList.add("active-modal");
    backdrop.classList.remove("hidden");
    setTimeout(() => { backdrop.classList.add("opacity-100"); }, 10);
    
    renderConsolidatedMonthsEditor();
    switchPlainTextTab(currentPlainTextTab || 'llamadas');
  }
}

function closePlainTextModal() {
  const modal = document.getElementById("plainTextModal");
  const backdrop = document.getElementById("plainTextBackdrop");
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

function switchPlainTextTab(tabKey) {
  currentPlainTextTab = tabKey;
  const btnLlamadas = document.getElementById("btnTabLlamadasText");
  const btnSMS = document.getElementById("btnTabSMSText");
  const btnCasos = document.getElementById("btnTabCasosText");
  const btnMantente = document.getElementById("btnTabMantenteText");
  const btnResumenConsolidado = document.getElementById("btnTabResumenConsolidadoText");
  const descEl = document.getElementById("plainTextDesc");
  const titleEl = document.getElementById("plainTextSectionTitle");
  const btnLabel = document.getElementById("btnProcessPlainTextLabel");
  const monthsFieldsContainer = document.getElementById("monthsFieldsContainer");
  const shortcutBanner = document.getElementById("bannerResumenesMensualesShortcut");

  [btnLlamadas, btnSMS, btnCasos, btnMantente, btnResumenConsolidado].forEach(b => {
    if (b) {
      b.className = "px-4 py-2.5 text-xs font-bold text-slate-400 hover:text-white border-b-2 border-transparent transition flex items-center gap-1.5 whitespace-nowrap cursor-pointer";
    }
  });

  if (monthsFieldsContainer) monthsFieldsContainer.classList.add("hidden");
  if (shortcutBanner) {
    if (tabKey === 'meses') {
      shortcutBanner.classList.add("hidden");
    } else {
      shortcutBanner.classList.remove("hidden");
    }
  }

  if (tabKey === 'llamadas') {
    if (btnLlamadas) btnLlamadas.className = "px-4 py-2.5 text-xs font-black text-[#66FFFF] border-b-2 border-[#66FFFF] bg-[#66FFFF]/10 transition flex items-center gap-1.5 whitespace-nowrap cursor-pointer";
    if (descEl) descEl.innerText = "Pega los datos del reporte de Llamadas. El algoritmo reconoce automáticamente las cifras globales y recalcula todo.";
    if (titleEl) titleEl.innerText = "CONTENEDOR DE DATOS EN TEXTO PLANO:";
    if (btnLabel) btnLabel.innerText = "Procesar Métricas (Llamadas)";
    loadCurrentStateToPlainText();
  } else if (tabKey === 'sms') {
    if (btnSMS) btnSMS.className = "px-4 py-2.5 text-xs font-black text-[#FF00A8] border-b-2 border-[#FF00A8] bg-[#FF00A8]/10 transition flex items-center gap-1.5 whitespace-nowrap cursor-pointer";
    if (descEl) descEl.innerText = "Pega los datos del reporte de SMS Saliente. El algoritmo actualiza automáticamente la población, efectividad y tasas de conversión.";
    if (titleEl) titleEl.innerText = "PLANTILLA DE DATOS (SMS SALIENTE):";
    if (btnLabel) btnLabel.innerText = "Procesar Métricas (SMS)";
    loadCurrentStateToPlainText();
  } else if (tabKey === 'casos') {
    if (btnCasos) btnCasos.className = "px-4 py-2.5 text-xs font-black text-[#FFED00] border-b-2 border-[#FFED00] bg-[#FFED00]/10 transition flex items-center gap-1.5 whitespace-nowrap cursor-pointer";
    if (descEl) descEl.innerText = "Pega los datos del resumen de Casos Entrantes Sin Respuestas. El algoritmo recalculará las cantidades totales y el desglose de casos.";
    if (titleEl) titleEl.innerText = "PLANTILLA DE DATOS (CASOS SIN RESPUESTA):";
    if (btnLabel) btnLabel.innerText = "Procesar Métricas (Casos)";
    loadCurrentStateToPlainText();
  } else if (tabKey === 'mantente') {
    if (btnMantente) btnMantente.className = "px-4 py-2.5 text-xs font-black text-[#FFED00] border-b-2 border-[#FFED00] bg-[#FFED00]/10 transition flex items-center gap-1.5 whitespace-nowrap cursor-pointer";
    if (descEl) descEl.innerText = "Pega los datos de la Campaña Mantente Conectado. El algoritmo sincronizará Efectividad, Gestión Total, Tipo de Gestión y Gestión Regional automáticamente.";
    if (titleEl) titleEl.innerText = "PLANTILLA DE DATOS (MANTENTE CONECTADO):";
    if (btnLabel) btnLabel.innerText = "Procesar Métricas (Mantente Conectado)";
    loadCurrentStateToPlainText();
  } else if (tabKey === 'meses') {
    if (btnResumenConsolidado) btnResumenConsolidado.className = "px-4 py-2.5 text-xs font-black text-[#FFED00] border-b-2 border-[#FFED00] bg-[#FFED00]/10 transition flex items-center gap-1.5 whitespace-nowrap cursor-pointer";
    if (descEl) descEl.innerHTML = 'Gestione y edite las métricas mensuales de recuperación. Modifique los campos de <strong>Cierre Agosto</strong> (En campaña y Pre-campaña), <strong>Cierre Septiembre</strong> (En campaña), <strong>Cierre Octubre</strong> (En campaña) y <strong>Cierre Noviembre</strong> (En campaña). Los desgloses y tasas se calcularán automáticamente.';
    if (titleEl) titleEl.innerText = "RESÚMENES MENSUALES DE RECUPERACIÓN:";
    if (btnLabel) btnLabel.innerText = "Procesar Métricas (Meses)";
    
    if (monthsFieldsContainer) {
      monthsFieldsContainer.classList.remove("hidden");
      monthsFieldsContainer.classList.add("flex");
    }

    renderConsolidatedMonthsEditor();
  }
}

function renderConsolidatedMonthsEditor() {
  ensureMonthsData();
  const listEl = document.getElementById("dynamicMonthsList");
  if (!listEl) return;

  const universo = Number(ReportState.metrics.universo) || 30770;
  const metaPct = Number(ReportState.metrics.metaPct) || 20.0;
  const metaGlobal = Math.round(universo * (metaPct / 100)); // 4008

  let html = "";
  ReportState.months.forEach((m, idx) => {
    const enCampana = Number(m.enCampana) || 0;
    const preCampana = Number(m.preCampana) || 0;
    const total = enCampana + preCampana;

    const pctEnCampana = total > 0 ? ((enCampana / total) * 100).toFixed(1).replace('.', ',') : "0,0";
    const pctPreCampana = total > 0 ? ((preCampana / total) * 100).toFixed(1).replace('.', ',') : "0,0";

    const pctMeta = metaGlobal > 0 ? ((enCampana / metaGlobal) * 100).toFixed(2).replace('.', ',') : "0,00";
    const ratioMeta = `(${enCampana.toLocaleString("es-VE")} / ${metaGlobal.toLocaleString("es-VE")})`;
    const color = m.color || "#66FFFF";
    const isCustom = idx >= 4;

    const isNoPreCampana = (m.id === 'septiembre' || m.id === 'octubre' || m.id === 'noviembre');
    const breakdownText = isNoPreCampana
      ? ` (En campaña: ${enCampana.toLocaleString("es-VE")} usu. - ${pctEnCampana}%)`
      : ` (En campaña: ${enCampana.toLocaleString("es-VE")} usu. - ${pctEnCampana}% | Pre - campaña: ${preCampana.toLocaleString("es-VE")} usu. - ${pctPreCampana}%)`;

    html += `
      <div class="flex flex-col gap-3.5 p-4 rounded-xl bg-[#010818] border shadow-inner" style="border-color: ${color}60;">
        <div class="flex items-center justify-between border-b border-white/10 pb-2 text-xs font-black uppercase">
          <span class="flex items-center gap-2" style="color: ${color};">
            <i class="fa-solid fa-calendar-check text-sm"></i> Resumen Cierre ${m.name}
          </span>
          <div class="flex items-center gap-2">
            <span class="text-[10px] text-slate-400 font-medium">Cálculo Automático</span>
            ${isCustom ? `
              <button onclick="deleteCustomMonth('${m.id}')" type="button" class="text-[#FF00A8] hover:text-white transition text-xs font-bold px-1.5 py-0.5 rounded bg-[#FF00A8]/10 border border-[#FF00A8]/30 cursor-pointer" title="Eliminar mes">
                <i class="fa-solid fa-trash-can"></i>
              </button>
            ` : ''}
          </div>
        </div>

        <div class="grid grid-cols-1 ${isNoPreCampana ? '' : 'sm:grid-cols-2'} gap-3 text-xs">
          <!-- EN CAMPAÑA -->
          <div class="flex flex-col gap-1">
            <label class="font-bold text-slate-300">En campaña (usu.):</label>
            <input type="number" id="inpMonthEnCampana_${m.id}" oninput="updateMonthCalculationsFromInputs('${m.id}')" value="${enCampana}" 
              class="bg-[#020b1f] border rounded-lg px-3 py-2 text-xs font-black text-white outline-none focus:border-[#66FFFF]" style="border-color: ${color}60;">
          </div>

          ${isNoPreCampana ? '' : `
          <!-- PRE-CAMPAÑA -->
          <div class="flex flex-col gap-1">
            <label class="font-bold text-slate-300">Pre - campaña (usu.):</label>
            <input type="number" id="inpMonthPreCampana_${m.id}" oninput="updateMonthCalculationsFromInputs('${m.id}')" value="${preCampana}" 
              class="bg-[#020b1f] border border-[#FF00A8]/40 rounded-lg px-3 py-2 text-xs font-black text-[#FF00A8] outline-none focus:border-[#FF00A8]">
          </div>
          `}
        </div>

        <!-- TOTAL RECUPERADOS SUMMARY -->
        <div class="p-3 rounded-lg bg-[#020b1f] border border-white/10 flex flex-col gap-1 text-xs">
          <div class="flex items-center justify-between">
            <span class="font-extrabold text-slate-300">Total Recuperados:</span>
            <span class="text-[11px] font-bold text-slate-400">Desglose % automático</span>
          </div>
          <span id="lblMonthTotal_${m.id}" class="text-xs font-black text-white">
            Actualizado a <strong class="text-[#66FFFF] text-sm">${total.toLocaleString("es-VE")}</strong> activos / navegando.
            <span class="text-[11px] text-slate-300 font-normal">${breakdownText}</span>
          </span>
        </div>

        <!-- TASA DE RECUPERACIÓN SOBRE LA META -->
        <div class="p-3 rounded-lg bg-[#020b1f] border border-white/10 flex flex-col gap-1">
          <span class="text-[11px] font-extrabold" style="color: ${color};">Tasa de Recuperación sobre la Meta:</span>
          <div class="flex flex-wrap items-center justify-between text-xs gap-2 pt-0.5">
            <span>Porcentaje: <strong id="lblMonthPct_${m.id}" class="font-black text-sm" style="color: ${color};">${pctMeta}%</strong> <span class="text-[10px] text-slate-400 font-normal">(Calculado automáticamente)</span></span>
            <span>Relación: <strong id="lblMonthRatio_${m.id}" class="text-white font-bold">${ratioMeta}</strong></span>
          </div>
        </div>
      </div>
    `;
  });

  listEl.innerHTML = html;
  generateConsolidatedPlainText();
}

function updateMonthCalculationsFromInputs(monthId) {
  ensureMonthsData();
  const inpEn = document.getElementById(`inpMonthEnCampana_${monthId}`);
  const inpPre = document.getElementById(`inpMonthPreCampana_${monthId}`);

  const enCampana = Number(inpEn?.value) || 0;
  const preCampana = (monthId === 'septiembre' || monthId === 'octubre' || monthId === 'noviembre' || monthId === 'diciembre') ? 0 : (Number(inpPre?.value) || 0);
  const total = enCampana + preCampana;

  const m = ReportState.months.find(item => item.id === monthId);
  if (m) {
    m.enCampana = enCampana;
    m.preCampana = preCampana;
  }

  // Sync backward compatibility keys if agosto, septiembre, octubre, noviembre
  if (monthId === 'agosto') {
    ReportState.metrics.recuperadosEnCampanaAgosto = enCampana;
    ReportState.metrics.recuperadosPreCampanaAgosto = preCampana;
  } else if (monthId === 'septiembre') {
    ReportState.metrics.recuperadosEnCampanaSeptiembre = enCampana;
    ReportState.metrics.recuperadosPreCampanaSeptiembre = 0;
  } else if (monthId === 'octubre') {
    ReportState.metrics.recuperadosEnCampanaOctubre = enCampana;
    ReportState.metrics.recuperadosPreCampanaOctubre = 0;
  } else if (monthId === 'noviembre') {
    ReportState.metrics.recuperadosEnCampanaNoviembre = enCampana;
    ReportState.metrics.recuperadosPreCampanaNoviembre = 0;
  } else if (monthId === 'diciembre') {
    ReportState.metrics.recuperadosEnCampanaDiciembre = enCampana;
    ReportState.metrics.recuperadosPreCampanaDiciembre = 0;
  }

  const universo = Number(ReportState.metrics.universo) || 30770;
  const metaPct = Number(ReportState.metrics.metaPct) || 20.0;
  const metaGlobal = Math.round(universo * (metaPct / 100)); // 4008

  const pctEnCampana = total > 0 ? ((enCampana / total) * 100).toFixed(1).replace('.', ',') : "0,0";
  const pctPreCampana = total > 0 ? ((preCampana / total) * 100).toFixed(1).replace('.', ',') : "0,0";
  const pctMeta = metaGlobal > 0 ? ((enCampana / metaGlobal) * 100).toFixed(2).replace('.', ',') : "0,00";
  const ratioMeta = `(${enCampana.toLocaleString("es-VE")} / ${metaGlobal.toLocaleString("es-VE")})`;

  const isNoPreCampana = (monthId === 'septiembre' || monthId === 'octubre' || monthId === 'noviembre' || monthId === 'diciembre');
  const breakdownText = isNoPreCampana
    ? ` (En campaña: ${enCampana.toLocaleString("es-VE")} usu. - ${pctEnCampana}%)`
    : ` (En campaña: ${enCampana.toLocaleString("es-VE")} usu. - ${pctEnCampana}% | Pre - campaña: ${preCampana.toLocaleString("es-VE")} usu. - ${pctPreCampana}%)`;

  const lblTotal = document.getElementById(`lblMonthTotal_${monthId}`);
  if (lblTotal) {
    lblTotal.innerHTML = `Actualizado a <strong class="text-[#66FFFF] text-sm">${total.toLocaleString("es-VE")}</strong> activos / navegando. <span class="text-[11px] text-slate-300 font-normal">${breakdownText}</span>`;
  }

  const lblPct = document.getElementById(`lblMonthPct_${monthId}`);
  if (lblPct) lblPct.innerText = `${pctMeta}%`;

  const lblRatio = document.getElementById(`lblMonthRatio_${monthId}`);
  if (lblRatio) lblRatio.innerText = ratioMeta;

  generateConsolidatedPlainText();
  if (typeof renderResumenCombinedChart === 'function') renderResumenCombinedChart();
  if (typeof renderPeriodButtons === 'function') renderPeriodButtons();
  saveState();
}

function promptAddNewMonth() {
  ensureMonthsData();
  const inputName = prompt("Ingrese el nombre del nuevo mes a agregar al reporte (ej. Noviembre, Diciembre, Enero):");
  if (!inputName || !inputName.trim()) return;

  const monthName = inputName.trim();
  const monthId = monthName.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\w]/g, "");

  if (ReportState.months.some(m => m.id === monthId)) {
    alert(`El mes "${monthName}" ya existe en el reporte.`);
    return;
  }

  const colors = ["#c084fc", "#38bdf8", "#f43f5e", "#a3e635", "#fb923c", "#e879f9"];
  const color = colors[ReportState.months.length % colors.length];

  ReportState.months.push({
    id: monthId,
    name: monthName,
    enCampana: 0,
    preCampana: 0,
    color: color
  });

  if (typeof renderAll === 'function') renderAll();
  renderConsolidatedMonthsEditor();
  saveState();

  alert(`✨ ¡Mes "${monthName}" agregado exitosamente! Ahora se incluye en el Resumen y en la selección de períodos.`);
}

function deleteCustomMonth(monthId) {
  ensureMonthsData();
  const idx = ReportState.months.findIndex(m => m.id === monthId);
  if (idx < 0) return;
  const name = ReportState.months[idx].name;

  if (confirm(`¿Está seguro de eliminar el mes "${name}" del reporte?`)) {
    ReportState.months.splice(idx, 1);
    if (ReportState.currentPeriod === monthId) {
      ReportState.currentPeriod = 'agosto';
    }
    if (typeof renderAll === 'function') renderAll();
    renderConsolidatedMonthsEditor();
    saveState();
  }
}

function generateConsolidatedPlainText() {
  ensureMonthsData();
  const textarea = document.getElementById("plainTextContainer");
  if (!textarea || currentPlainTextTab !== 'meses') return;

  const universo = Number(ReportState.metrics.universo) || 30770;
  const metaPct = Number(ReportState.metrics.metaPct) || 20.0;
  const metaGlobal = Math.round(universo * (metaPct / 100));

  let txt = "";
  ReportState.months.forEach(m => {
    const enCampana = Number(m.enCampana) || 0;
    const preCampana = Number(m.preCampana) || 0;
    const total = enCampana + preCampana;
    const pctMeta = metaGlobal > 0 ? ((enCampana / metaGlobal) * 100).toFixed(2).replace('.', ',') : "0,00";
    const ratioMeta = `(${enCampana.toLocaleString("es-VE")} / ${metaGlobal.toLocaleString("es-VE")})`;

    txt += `[RESUMEN CIERRE ${m.name.toUpperCase()}]\n`;
    txt += `En campaña: ${enCampana}\n`;
    if (m.id !== 'septiembre' && m.id !== 'octubre' && m.id !== 'noviembre' && m.id !== 'diciembre') {
      txt += `Pre - campaña: ${preCampana}\n`;
    }
    txt += `Total Recuperados: Actualizado a ${total} activos / navegando.\n`;
    txt += `Tasa de Recuperación sobre la Meta: Porcentaje: ${pctMeta}% Relación: ${ratioMeta}\n\n`;
  });

  textarea.value = txt.trim();
}

function generateSMSPlainTextReport() {
  const sms = ReportState.smsMetrics || {};
  const est = sms.estatusCasos || [];
  const f2 = sms.fase2 || {};

  return `[CAMPAÑA SMS FASE 1]
Mensajes Enviados: ${(sms.mensajesEnviados || 45619).toLocaleString("es-VE")}
Campañas SMS Fase 1: ${sms.campanasCount || 5}
Usuarios Poblacion: ${(sms.poblacion || 18515).toLocaleString("es-VE")}
Casos Entrantes: ${(sms.casosEntrantes || 519).toLocaleString("es-VE")}
Clics Aperturas: ${(sms.clics || 1232).toLocaleString("es-VE")}
Usuarios Activos: ${(sms.usuariosActivos || 309).toLocaleString("es-VE")}

[ESTATUS CASOS ENTRANTES]
Aun no gestionados: ${est[0]?.count || 99}
Usuarios Activos: ${est[2]?.count || 309}
Usuarios no contactados: ${est[4]?.count || 26}
No desean el servicio: ${est[1]?.count || 11}
Usuarios Duplicados: ${est[3]?.count || 70}
Pendientes por activar: ${est[5]?.count || 4}

[FASE 2 VALIDACION DEL SERVICIO]
Mensajes Enviados Fase 2: ${(f2.mensajesEnviados || 1179).toLocaleString("es-VE")}
Campañas SMS Fase 2: ${sms.campanasCount || 5}
Usuarios Poblacion Fase 2: ${(f2.poblacion || 894).toLocaleString("es-VE")}`;
}

function generateCasosPlainTextReport() {
  const c = ReportState.casosSinRespuesta || [];
  const totalEntrantes = ReportState.casosTotalCount || 512;
  const sinRespuestaObj = c.find(item => item.isHighlight);
  const sinRespuesta = sinRespuestaObj ? Number(sinRespuestaObj.count) : 71;
  const pct = totalEntrantes > 0 ? (sinRespuesta / totalEntrantes) * 100 : 0;
  const pctFormatted = pct.toFixed(2).replace('.', ',');

  let text = `[RESUMEN DE CASOS ENTRANTES SIN RESPUESTAS]\n`;
  text += `Total entrantes vs total sin respuesta: ${totalEntrantes}/${sinRespuesta} (${pctFormatted}%)\n`;
  c.forEach(item => {
    if (item.isHighlight) {
      text += `${item.count} ${item.title}\n`;
    } else {
      text += `${item.count} casos ${item.title}\n`;
    }
  });
  return text.trim();
}

function generateMantentePlainTextReport() {
  if (!ReportState.mantenteConectado) ReportState.mantenteConectado = JSON.parse(JSON.stringify(defaultState.mantenteConectado));
  const mc = ReportState.mantenteConectado;

  let text = `PARÁMETROS GENERALES\n`;
  text += `FECHA\t${mc.startDateDisplay || "03/08/2026 - 28/12/2026"}\n`;
  text += `HORA DE CORTE\t${mc.timeDisplay || "06:01 p. m."}\n`;
  text += `CANAL DE COMUNICACIÓN\t${mc.channelDisplay || "Gestión de Llamadas Salientes"}\n`;
  text += `UNIVERSO TOTAL\t${(mc.universo || 6826).toLocaleString("es-VE")}\n`;
  text += `META GLOBAL\t${Math.round((mc.universo || 6826) * (mc.metaPct / 100)).toLocaleString("es-VE")}\t${(Math.floor(Number(mc.metaPct) * 100 + 1e-9) / 100).toFixed(2).replace('.', ',')}%\n`;
  text += `TALENTO HUMANO ASIGNADO\t${mc.talentoHumanoAsignado || mc.fuerzaVenta || 41}\n\n`;

  text += `EFECTIVIDAD\n`;
  const avance = Number(mc.avanceAtencion !== undefined ? mc.avanceAtencion : 62.36);
  const retencion = Number(mc.retencionExitosa !== undefined ? mc.retencionExitosa : 31.31);
  text += `Avance de Atención\t${avance.toFixed(2).replace('.', ',')}%\n`;
  text += `Retención Exitosa\t${retencion.toFixed(2).replace('.', ',')}%\n\n`;

  text += `GESTIÓN - TOTAL\n`;
  let totGestion = (mc.gestionTotal || []).reduce((sum, item) => sum + Number(item.count), 0);
  (mc.gestionTotal || []).forEach(item => {
    const pct = totGestion > 0 ? (item.count / totGestion) * 100 : 0;
    text += `${item.name}\t${item.count}\t${pct.toFixed(2).replace('.', ',')}%\n`;
  });
  text += `Suma total\t${totGestion}\t100,00%\n\n`;

  text += `TIPO DE GESTIÓN\n`;
  let totTipo = (mc.tipoGestion || []).reduce((sum, item) => sum + Number(item.count), 0);
  (mc.tipoGestion || []).forEach(item => {
    const pct = totTipo > 0 ? (item.count / totTipo) * 100 : 0;
    text += `${item.name}\t${item.count}\t${pct.toFixed(2).replace('.', ',')}%\n`;
  });
  text += `Suma total\t${totTipo}\t100,00%\n\n`;

  text += `GESTIÓN REGIONAL - TOTAL ASIGNADO/GESTIONADO\n`;
  let totReg = (mc.gestionRegional || []).reduce((sum, item) => sum + Number(item.count), 0);
  (mc.gestionRegional || []).forEach(item => {
    const pct = totReg > 0 ? (item.count / totReg) * 100 : 0;
    text += `${item.name.toUpperCase()}\t${item.count}\t${pct.toFixed(2).replace('.', ',')}%\n`;
  });
  text += `Suma total\t${totReg}\t100,00%`;

  return text;
}

function loadExampleTemplateToPlainText() {
  const textarea = document.getElementById("plainTextContainer");
  if (!textarea) return;

  if (currentPlainTextTab === 'agosto') {
    textarea.value = `Total Recuperados: Actualizado a 944 activos / navegando.[Calcular la suma automáticamente el total: En campaña + Pre - Campaña ]
Desglose:
En campaña: 905 usu. [Calcular el porcentaje automáticamente].
Pre - Campaña: 39 usu. [Calcular el porcentaje automáticamente].
Tasa de Recuperación sobre la Meta:
Porcentaje: 22,58% [Calcular el porcentaje automáticamente].
Relación: (905 / 4.008).`;
  } else if (currentPlainTextTab === 'sms') {
    textarea.value = smsExampleTemplateText;
  } else if (currentPlainTextTab === 'casos') {
    textarea.value = casosExampleTemplateText;
  } else if (currentPlainTextTab === 'mantente') {
    textarea.value = mantenteExampleTemplateText;
  } else {
    textarea.value = generatePlainTextReport();
  }
}

function loadCurrentStateToPlainText() {
  const textarea = document.getElementById("plainTextContainer");
  if (!textarea) return;

  if (currentPlainTextTab === 'sms') {
    textarea.value = generateSMSPlainTextReport();
  } else if (currentPlainTextTab === 'casos') {
    textarea.value = generateCasosPlainTextReport();
  } else if (currentPlainTextTab === 'mantente') {
    textarea.value = generateMantentePlainTextReport();
  } else {
    textarea.value = generatePlainTextReport();
  }
}

function generatePlainTextReport() {
  const m = ReportState.metrics;
  const t = ReportState.tipificaciones;
  const r = ReportState.regions;
  ensureMonthsData();

  const ag = ReportState.months.find(item => item.id === 'agosto') || { enCampana: 935, preCampana: 39 };
  const sp = ReportState.months.find(item => item.id === 'septiembre') || { enCampana: 523, preCampana: 0 };
  const oc = ReportState.months.find(item => item.id === 'octubre') || { enCampana: 384, preCampana: 0 };
  const nv = ReportState.months.find(item => item.id === 'noviembre') || { enCampana: 474, preCampana: 0 };
  const dc = ReportState.months.find(item => item.id === 'diciembre') || { enCampana: 237, preCampana: 0 };

  const agTot = (Number(ag.enCampana) || 0) + (Number(ag.preCampana) || 0);
  const spTot = (Number(sp.enCampana) || 0) + (Number(sp.preCampana) || 0);
  const ocTot = (Number(oc.enCampana) || 0) + (Number(oc.preCampana) || 0);
  const nvTot = (Number(nv.enCampana) || 0) + (Number(nv.preCampana) || 0);

  const recCampana = Number(m.recuperadosEnCampana) || 2300;
  const recPre = Number(m.recuperadosPreCampana) || 39;
  const recTotal = recCampana + recPre;

  const ingCampanaUSD = Number(m.ingresosEnCampanaUSD) || 53859;
  const ingPreUSD = Number(m.ingresosPreCampanaUSD) || 975;
  const ingTotalUSD = ingCampanaUSD + ingPreUSD;
  const tasa = Number(m.tasaCambio) || 926.36;

  const ingCampanaBs = Number(m.ingresosEnCampanaBs) || Math.round(ingCampanaUSD * tasa);
  const ingPreBs = Number(m.ingresosPreCampanaBs) || Math.round(ingPreUSD * tasa);
  const ingTotalBs = ingCampanaBs + ingPreBs;

  const efec = Number(m.llamadasEfectivas) || 7504;
  const gest = Number(m.carteraGestionada) || 15330;
  const noEfec = Math.max(gest - efec, 0);

  let text = `PARÁMETROS GENERALES\t\t
FECHA\t${ReportState.texts.startDateDisplay || "03/08/2026 - 28/12/2026"}\t(fecha fin se actualiza automáticamente)
HORA DE CORTE\t${ReportState.texts.timeDisplay || "05:00 p. m."}\t(hora se actualiza automáticamente)
CANAL DE COMUNICACIÓN\t${ReportState.texts.channelDisplay || "Gestión de Llamadas Salientes"}\t
UNIVERSO TOTAL\t${Number(m.universo).toLocaleString("es-VE")}\t
META GLOBAL\t${Math.round(Number(m.universo) * (Number(m.metaPct)/100)).toLocaleString("es-VE")}\t${(Math.floor(Number(m.metaPct) * 100 + 1e-9) / 100).toFixed(2).replace('.', ',')}%
FUERZA DE VENTA ASIGNADA\t${m.fuerzaVenta}\t
\t\t
HISTÓRICO MENSUAL DE RECUPERACIÓN\t\t
Cierre Agosto En Campaña\t${Number(ag.enCampana).toLocaleString("es-VE")}\t
Cierre Agosto Pre-Campaña\t${Number(ag.preCampana).toLocaleString("es-VE")}\t
Cierre Agosto Total\t${agTot.toLocaleString("es-VE")}\t
Cierre Septiembre En Campaña\t${Number(sp.enCampana).toLocaleString("es-VE")}\t
Cierre Octubre En Campaña\t${Number(oc.enCampana).toLocaleString("es-VE")}\t
Cierre Noviembre En Campaña\t${Number(nv.enCampana).toLocaleString("es-VE")}\t
Cierre Diciembre En Campaña\t${Number(dc.enCampana).toLocaleString("es-VE")}\t
\t\t
VISTA ACUMULADA - GESTIÓN SALIENTE\t\t
Cartera gestionada\t${gest.toLocaleString("es-VE")}\t
Usuarios contactados\t${efec.toLocaleString("es-VE")}\t
Usuarios no contactados\t${noEfec.toLocaleString("es-VE")}\t
Usuarios recuperados acumulados\t${recTotal.toLocaleString("es-VE")}\t
Usuarios recuperados en campaña\t${recCampana.toLocaleString("es-VE")}\t
Usuarios recuperados precampaña\t${recPre.toLocaleString("es-VE")}\t
\t\t
TIPIFICACIONES DE CONTACTO\t\t
Recuperados en campaña\t${(t[0]?.count || recCampana).toLocaleString("es-VE")}\t
No desea el servicio\t${(t[1]?.count || 1644).toLocaleString("es-VE")}\t
Inmueble con etiqueta roja\t${(t[2]?.count || 758).toLocaleString("es-VE")}\t
Tiene otro operador contratado\t${(t[3]?.count || 502).toLocaleString("es-VE")}\t
Mensaje a tercero\t${(t[4]?.count || 228).toLocaleString("es-VE")}\t
Lo pensará\t${(t[5]?.count || 220).toLocaleString("es-VE")}\t
\t\t
INGRESOS ESTIMADOS\t\t
Ingresos Campaña USD\t$${ingCampanaUSD.toLocaleString("es-VE")}\tUSD
Ingresos Campaña Bs\tBs. ${ingCampanaBs.toLocaleString("es-VE")}\tBs.
Ingresos Pre-Campaña USD\t$${ingPreUSD.toLocaleString("es-VE")}\tUSD
Ingresos Pre-Campaña Bs\tBs. ${ingPreBs.toLocaleString("es-VE")}\tBs.
Ingresos Totales USD\t$${ingTotalUSD.toLocaleString("es-VE")}\tUSD
Ingresos Totales Bs\tBs. ${ingTotalBs.toLocaleString("es-VE")}\tBs.
\t\t
GESTIÓN REGIONAL - TOTAL ASIGNADO/GESTIONADO\t\t
Región\tGestionado\t
`;

  let totGestReg = 0;
  r.forEach(reg => {
    totGestReg += Number(reg.gestionados) || 0;
    text += `${reg.name}\t${Number(reg.gestionados).toLocaleString("es-VE")}\t\n`;
  });
  text += `Total Cartera Gestionada\t${totGestReg.toLocaleString("es-VE")}\t\n\t\t\n`;

  text += `APORTE REGIONAL AL CUMPLIMIENTO DE LA META\t\t\nRegión\tAporte a la Meta\t\n`;
  let totMetaReg = 0;
  r.forEach(reg => {
    totMetaReg += Number(reg.recuperados) || 0;
    text += `${reg.name}\t${Number(reg.recuperados).toLocaleString("es-VE")}\t\n`;
  });
  text += `Total Aporte Meta\t${totMetaReg.toLocaleString("es-VE")}\t\n\t\t\n`;

  text += `APROVISIONADOS OFF-LINE\t\t\nRegión\tAprovisionados\t\n`;
  let totOffReg = 0;
  r.forEach(reg => {
    totOffReg += Number(reg.offline) || 0;
    text += `${reg.name}\t${Number(reg.offline).toLocaleString("es-VE")}\t\n`;
  });
  text += `Total Aprovisionados Offline\t${totOffReg.toLocaleString("es-VE")}\t`;

  return text;
}

function triggerTxtFileUpload() {
  const input = document.getElementById("txtFileInput");
  if (input) input.click();
}

function handleTxtFileSelect(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(e) {
    const content = e.target.result;
    const textarea = document.getElementById("plainTextContainer");
    if (textarea) textarea.value = content;
  };
  reader.readAsText(file);
}

function processPlainTextReport() {
  if (currentPlainTextTab === 'meses') {
    ensureMonthsData();
    const textarea = document.getElementById("plainTextContainer");
    if (textarea && textarea.value.trim()) {
      const rawText = textarea.value;
      const blocks = rawText.split(/\[RESUMEN CIERRE\s*(.*?)\]/i);

      for (let i = 1; i < blocks.length; i += 2) {
        const monthNameRaw = blocks[i].trim();
        const blockContent = blocks[i + 1] || "";
        const mEn = blockContent.match(/En\s*campa[ñn]a:\s*(\d+)/i);
        const mPre = blockContent.match(/Pre\s*-\s*campa[ñn]a:\s*(\d+)/i) || blockContent.match(/Pre\s*campa[ñn]a:\s*(\d+)/i);

        if (monthNameRaw) {
          const monthId = monthNameRaw.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\w]/g, "");
          let existingMonth = ReportState.months.find(m => m.id === monthId);

          if (!existingMonth) {
            const colors = ["#c084fc", "#38bdf8", "#f43f5e", "#a3e635", "#fb923c", "#e879f9"];
            const color = colors[ReportState.months.length % colors.length];
            existingMonth = { id: monthId, name: monthNameRaw, enCampana: 0, preCampana: 0, color: color };
            ReportState.months.push(existingMonth);
          }

          if (mEn) existingMonth.enCampana = Number(mEn[1]);
          if (monthId === 'septiembre' || monthId === 'octubre' || monthId === 'noviembre' || monthId === 'diciembre') {
            existingMonth.preCampana = 0;
          } else if (mPre) {
            existingMonth.preCampana = Number(mPre[1]);
          }

          if (monthId === 'agosto') {
            ReportState.metrics.recuperadosEnCampanaAgosto = existingMonth.enCampana;
            ReportState.metrics.recuperadosPreCampanaAgosto = existingMonth.preCampana;
          } else if (monthId === 'septiembre') {
            ReportState.metrics.recuperadosEnCampanaSeptiembre = existingMonth.enCampana;
            ReportState.metrics.recuperadosPreCampanaSeptiembre = 0;
          } else if (monthId === 'octubre') {
            ReportState.metrics.recuperadosEnCampanaOctubre = existingMonth.enCampana;
            ReportState.metrics.recuperadosPreCampanaOctubre = 0;
          } else if (monthId === 'noviembre') {
            ReportState.metrics.recuperadosEnCampanaNoviembre = existingMonth.enCampana;
            ReportState.metrics.recuperadosPreCampanaNoviembre = 0;
          } else if (monthId === 'diciembre') {
            ReportState.metrics.recuperadosEnCampanaDiciembre = existingMonth.enCampana;
            ReportState.metrics.recuperadosPreCampanaDiciembre = 0;
          }
        }
      }
    }

    if (typeof renderAll === 'function') renderAll();
    saveState();
    closePlainTextModal();
    alert("⚡ ¡Métricas consolidadas de todos los meses procesadas y sincronizadas automáticamente en el Reporte!");
    return;
  }

  const textarea = document.getElementById("plainTextContainer");
  if (!textarea || !textarea.value.trim()) {
    alert("Por favor ingrese o pegue el texto de métricas antes de procesar.");
    return;
  }

  const rawText = textarea.value;

  // Mantente Conectado Text Processing
  if (currentPlainTextTab === 'mantente' || rawText.includes("Derivado recuperado (Mantente Conectado)") || rawText.includes("MANTENTE CONECTADO")) {
    const lines = rawText.split(/\r?\n/);
    let currentSection = "PARAMETROS";
    let parsedGestionTotal = [];
    let parsedTipoGestion = [];
    let parsedGestionRegional = [];

    const parseNum = (str) => {
      if (!str) return 0;
      const cleaned = str.replace(/[^\d]/g, '');
      return cleaned ? Number(cleaned) : 0;
    };

    const parsePct = (str) => {
      if (!str) return 0;
      const cleaned = str.replace(/[^\d,\.]/g, '').replace(',', '.');
      return cleaned ? parseFloat(cleaned) : 0;
    };

    lines.forEach(line => {
      const trimmed = line.trim();
      if (!trimmed) return;

      const norm = trimmed.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase();

      if (norm.includes("PARAMETROS GENERALES")) {
        currentSection = "PARAMETROS";
        return;
      } else if (norm.includes("EFECTIVIDAD")) {
        currentSection = "EFECTIVIDAD";
        return;
      } else if (norm.includes("GESTION - TOTAL") || norm.includes("GESTION TOTAL")) {
        currentSection = "GESTION_TOTAL";
        return;
      } else if (norm.includes("TIPO DE GESTION")) {
        currentSection = "TIPO_GESTION";
        return;
      } else if (norm.includes("GESTION REGIONAL")) {
        currentSection = "GESTION_REGIONAL";
        return;
      }

      if (norm.startsWith("SUMA TOTAL") || norm.startsWith("TOTAL")) return;
      if (norm.startsWith("REGION\t") || norm.startsWith("GESTION\tCOUNTA") || norm.startsWith("GESTION \t") || norm.startsWith("TIPO DE GESTION\tCANTIDAD")) return;

      const parts = trimmed.split("\t");

      // Parse Mantente Conectado general parameters cleanly
      if (currentSection === "PARAMETROS") {
        if (norm.startsWith("FECHA")) {
          if (parts.length >= 2) ReportState.mantenteConectado.startDateDisplay = parts[1].trim();
          return;
        } else if (norm.startsWith("HORA DE CORTE") || norm.startsWith("HORA CORTE")) {
          if (parts.length >= 2) ReportState.mantenteConectado.timeDisplay = parts[1].trim();
          return;
        } else if (norm.startsWith("CANAL")) {
          if (parts.length >= 2) ReportState.mantenteConectado.channelDisplay = parts[1].trim();
          return;
        } else if (norm.includes("UNIVERSO TOTAL")) {
          const rawVal = parts.length >= 2 ? parts[1].trim().split(/\s+/)[0] : trimmed.split(":").pop().trim().split(/\s+/)[0];
          const num = parseNum(rawVal);
          if (num > 0) ReportState.mantenteConectado.universo = num;
          return;
        } else if (norm.includes("META GLOBAL")) {
          const rawVal = parts.length >= 2 ? parts[1].trim().split(/\s+/)[0] : trimmed.split(":").pop().trim().split(/\s+/)[0];
          const parsedMeta = parseNum(rawVal);
          const univ = ReportState.mantenteConectado.universo || 6826;
          if (parsedMeta > 0) {
            ReportState.mantenteConectado.metaPct = parsedMeta <= 100
              ? Number(parsedMeta.toFixed(4))
              : Number(((parsedMeta / univ) * 100).toFixed(4));
          }
          return;
        }
      }

      // Direct check for Efectividad metrics anywhere in Mantente Conectado
      if (norm.includes("TALENTO HUMANO") || norm.includes("FUERZA DE VENTA")) {
        let rawVal = "";
        if (parts.length >= 2) {
          rawVal = parts[1];
        } else if (trimmed.includes(":")) {
          rawVal = trimmed.split(":")[1];
        } else {
          const match = trimmed.match(/\d+/);
          rawVal = match ? match[0] : "";
        }
        if (rawVal) {
          const num = parseNum(rawVal);
          if (!ReportState.mantenteConectado) ReportState.mantenteConectado = JSON.parse(JSON.stringify(defaultState.mantenteConectado));
          ReportState.mantenteConectado.fuerzaVenta = num;
          ReportState.mantenteConectado.talentoHumanoAsignado = num;
        }
        return;
      }
      if (norm.includes("AVANCE DE ATENCION") || norm.includes("AVANCE ATENCION")) {
        let rawVal = "";
        if (parts.length >= 2) {
          rawVal = parts[1];
        } else if (trimmed.includes(":")) {
          rawVal = trimmed.split(":")[1];
        } else {
          const match = trimmed.match(/[\d]+(?:[,\.][\d]+)?\s*%/);
          rawVal = match ? match[0] : trimmed.substring(trimmed.lastIndexOf(" ") + 1);
        }
        if (!ReportState.mantenteConectado) ReportState.mantenteConectado = JSON.parse(JSON.stringify(defaultState.mantenteConectado));
        ReportState.mantenteConectado.avanceAtencion = parsePct(rawVal);
        return;
      }
      if (norm.includes("RETENCION EXITOSA") || norm.includes("RETENCION") || norm.includes("RETENCIÓN")) {
        let rawVal = "";
        if (parts.length >= 2) {
          rawVal = parts[1];
        } else if (trimmed.includes(":")) {
          rawVal = trimmed.split(":")[1];
        } else {
          const match = trimmed.match(/[\d]+(?:[,\.][\d]+)?\s*%/);
          rawVal = match ? match[0] : trimmed.substring(trimmed.lastIndexOf(" ") + 1);
        }
        if (!ReportState.mantenteConectado) ReportState.mantenteConectado = JSON.parse(JSON.stringify(defaultState.mantenteConectado));
        ReportState.mantenteConectado.retencionExitosa = parsePct(rawVal);
        return;
      }

      let key = "";
      let val = 0;

      if (parts.length >= 2) {
        key = parts[0].trim();
        val = parseNum(parts[1]);
      } else {
        const match = trimmed.match(/^(.*?)\s+(\d+)(?:\s+[\d\.,%]+)?$/);
        if (match) {
          key = match[1].trim();
          val = Number(match[2]);
        }
      }

      if (!key) return;

      if (!ReportState.mantenteConectado) ReportState.mantenteConectado = JSON.parse(JSON.stringify(defaultState.mantenteConectado));

      if (currentSection === "GESTION_TOTAL") {
        let color = "#94a3b8";
        if (key.toLowerCase().includes("exitosa") && !key.toLowerCase().includes("no exitosa")) color = "#66FFFF";
        else if (key.toLowerCase().includes("no exitosa")) color = "#FF00A8";
        parsedGestionTotal.push({ name: key, count: val, color });
      } else if (currentSection === "TIPO_GESTION") {
        let color = "#94a3b8";
        if (key.toLowerCase().includes("derivado recuperado")) {
          color = "#66FFFF";
          ReportState.mantenteConectado.recuperados = val;
        } else if (key.toLowerCase().includes("desconoce")) color = "#a855f7";
        else if (key.toLowerCase().includes("no contactado")) color = "#f97316";
        else if (key.toLowerCase().includes("operador")) color = "#FFED00";
        parsedTipoGestion.push({ name: key, count: val, color });
      } else if (currentSection === "GESTION_REGIONAL") {
        parsedGestionRegional.push({ name: key, count: val });
      }
    });

    if (parsedGestionTotal.length > 0) ReportState.mantenteConectado.gestionTotal = parsedGestionTotal;
    if (parsedTipoGestion.length > 0) ReportState.mantenteConectado.tipoGestion = parsedTipoGestion;
    if (parsedGestionRegional.length > 0) ReportState.mantenteConectado.gestionRegional = parsedGestionRegional;

    if (typeof renderAll === 'function') renderAll();
    saveState();
    closePlainTextModal();
    alert("⚡ ¡Métricas de la Campaña Mantente Conectado procesadas y sincronizadas con éxito!");
    return;
  }

  // SMS Saliente Text Processing
  if (currentPlainTextTab === 'sms' || rawText.includes("[CAMPAÑA SMS FASE 1]") || rawText.includes("[CAMPA\u00d1A SMS FASE 1]") || rawText.includes("[ESTATUS CASOS ENTRANTES]")) {
    const lines = rawText.split(/\r?\n/);
    let currentSmsSection = "FASE1";

    const parseNum = (str) => {
      if (!str) return 0;
      const cleaned = str.replace(/[^\d]/g, '');
      return cleaned ? Number(cleaned) : 0;
    };

    lines.forEach(line => {
      const trimmed = line.trim();
      if (!trimmed) return;
      if (trimmed.startsWith("[") && trimmed.endsWith("]")) {
        currentSmsSection = trimmed.substring(1, trimmed.length - 1).toUpperCase();
        return;
      }
      const colonIdx = trimmed.indexOf(":");
      if (colonIdx === -1) return;
      const key = trimmed.substring(0, colonIdx).trim().toUpperCase();
      const valStr = trimmed.substring(colonIdx + 1).trim();
      const numVal = parseNum(valStr);

      if (!ReportState.smsMetrics) ReportState.smsMetrics = JSON.parse(JSON.stringify(defaultState.smsMetrics));

      if (currentSmsSection.includes("FASE 1") || currentSmsSection === "FASE1" || currentSmsSection.includes("CAMPAÑA SMS")) {
        if (key.includes("MENSAJES ENVIADOS")) ReportState.smsMetrics.mensajesEnviados = numVal;
        else if (key.includes("CAMPAÑAS SMS") || key.includes("CAMPA\u00d1AS SMS")) ReportState.smsMetrics.campanasCount = numVal;
        else if (key.includes("USUARIOS POBLACION") || key.includes("USUARIOS POBLACI\u00d3N")) ReportState.smsMetrics.poblacion = numVal;
        else if (key.includes("CASOS ENTRANTES")) ReportState.smsMetrics.casosEntrantes = numVal;
        else if (key.includes("CLICS APERTURAS")) ReportState.smsMetrics.clics = numVal;
        else if (key.includes("USUARIOS ACTIVOS")) ReportState.smsMetrics.usuariosActivos = numVal;
      } else if (currentSmsSection === "ESTATUS CASOS ENTRANTES") {
        if (key.includes("AUN NO GESTIONADOS") || key.includes("A\u00daN NO GESTIONADOS")) ReportState.smsMetrics.estatusCasos[0].count = numVal;
        else if (key.includes("NO DESEAN EL SERVICIO")) ReportState.smsMetrics.estatusCasos[1].count = numVal;
        else if (key.includes("USUARIOS ACTIVOS")) ReportState.smsMetrics.estatusCasos[2].count = numVal;
        else if (key.includes("USUARIOS DUPLICADOS")) ReportState.smsMetrics.estatusCasos[3].count = numVal;
        else if (key.includes("USUARIOS NO CONTACTADOS")) ReportState.smsMetrics.estatusCasos[4].count = numVal;
        else if (key.includes("PENDIENTES POR ACTIVAR")) ReportState.smsMetrics.estatusCasos[5].count = numVal;
      } else if (currentSmsSection.includes("FASE 2")) {
        if (!ReportState.smsMetrics.fase2) ReportState.smsMetrics.fase2 = {};
        if (key.includes("MENSAJES ENVIADOS")) ReportState.smsMetrics.fase2.mensajesEnviados = numVal;
        else if (key.includes("CAMPAÑAS SMS") || key.includes("CAMPA\u00d1AS SMS")) ReportState.smsMetrics.campanasCount = numVal;
        else if (key.includes("USUARIOS POBLACION") || key.includes("USUARIOS POBLACI\u00d3N")) ReportState.smsMetrics.fase2.poblacion = numVal;
      }
    });

    if (typeof renderAll === 'function') renderAll();
    saveState();
    closePlainTextModal();
    alert("⚡ ¡Métricas del reporte SMS Saliente procesadas y sincronizadas con éxito!");
    return;
  }

  // Casos Sin Respuesta Text Processing
  if (currentPlainTextTab === 'casos') {
    const lines = rawText.split(/\r?\n/);
    let parsedCasosList = [];
    let parsedTotalEntrantes = 0;

    const parseNum = (str) => {
      if (!str) return 0;
      const cleaned = str.replace(/[^\d]/g, '');
      return cleaned ? Number(cleaned) : 0;
    };

    lines.forEach(line => {
      const trimmed = line.trim();
      if (!trimmed || (trimmed.startsWith("[") && trimmed.endsWith("]"))) return;

      if (trimmed.toUpperCase().startsWith("TOTAL")) {
        const slashMatch = trimmed.match(/(\d+)\s*[\/\s]\s*(\d+)/);
        if (slashMatch) {
          parsedTotalEntrantes = Number(slashMatch[1]);
        } else {
          const val = parseNum(trimmed);
          if (val > 0) parsedTotalEntrantes = val;
        }
        return;
      }

      const caseMatch = trimmed.match(/^(\d+)\s+(?:casos?\s+)?(.+)$/i);
      if (caseMatch) {
        const count = Number(caseMatch[1]);
        let rawTitle = caseMatch[2].trim();
        const lower = rawTitle.toLowerCase();
        const isHighlight = lower.includes("fucsia") || lower.includes("sin respuesta") || lower.includes("subtotal") || lower.includes("reales sin gestionar");
        let title = rawTitle;
        if (isHighlight && !lower.startsWith("casos ")) {
          title = "Casos " + rawTitle;
        }
        parsedCasosList.push({ title, count, isHighlight });
      }
    });

    if (parsedCasosList.length > 0) {
      ReportState.casosSinRespuesta = parsedCasosList;
    }
    if (parsedTotalEntrantes > 0) {
      ReportState.casosTotalCount = parsedTotalEntrantes;
    }

    if (typeof renderAll === 'function') renderAll();
    saveState();
    closePlainTextModal();
    alert("⚡ ¡Métricas del resumen de casos sin respuestas procesadas y sincronizadas con éxito!");
    return;
  }

  const lines = rawText.split(/\r?\n/);
  let currentSection = "GLOBAL";
  let parsedCasos = [];
  let parsedTotalAcumulado = 0;

  const parseNum = (str) => {
    if (!str) return 0;
    const cleaned = str.replace(/[^\d]/g, '');
    return cleaned ? Number(cleaned) : 0;
  };

  lines.forEach(line => {
    const trimmed = line.trim();
    if (!trimmed) return;

    let cleanHeader = trimmed;
    if (cleanHeader.startsWith("[") && cleanHeader.endsWith("]")) {
      cleanHeader = cleanHeader.substring(1, cleanHeader.length - 1);
    }
    const normHeader = cleanHeader.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase();

    // Section Header Recognition
    if (normHeader.includes("PARAMETROS GENERALES")) {
      currentSection = "PARAMETROS GENERALES";
      return;
    } else if (normHeader.includes("HISTORICO MENSUAL")) {
      currentSection = "HISTORICO MENSUAL";
      return;
    } else if (normHeader.includes("VISTA ACUMULADA")) {
      currentSection = "VISTA ACUMULADA";
      return;
    } else if (normHeader.includes("TIPIFICACIONES")) {
      currentSection = "TIPIFICACIONES";
      return;
    } else if (normHeader.includes("INGRESOS ESTIMADOS") || normHeader === "INGRESOS") {
      currentSection = "INGRESOS ESTIMADOS";
      return;
    } else if (normHeader.includes("GESTION REGIONAL")) {
      currentSection = "GESTION REGIONAL";
      return;
    } else if (normHeader.includes("APORTE REGIONAL")) {
      currentSection = "APORTE REGIONAL";
      return;
    } else if (normHeader.includes("APROVISIONADOS")) {
      currentSection = "APROVISIONADOS OFFLINE";
      return;
    } else if (normHeader.includes("RESUMEN DE CASOS ENTRANTES")) {
      currentSection = "RESUMEN DE CASOS ENTRANTES SIN RESPUESTAS";
      return;
    }

    // Section: RESUMEN DE CASOS ENTRANTES SIN RESPUESTAS
    if (currentSection === "RESUMEN DE CASOS ENTRANTES SIN RESPUESTAS") {
      if (trimmed.toUpperCase().startsWith("TOTAL")) {
        const slashMatch = trimmed.match(/(\d+)\s*[\/\s]\s*(\d+)/);
        if (slashMatch) {
          ReportState.casosTotalCount = Number(slashMatch[1]);
        } else {
          const val = parseNum(trimmed);
          if (val > 0) ReportState.casosTotalCount = val;
        }
        return;
      }

      const caseMatch = trimmed.match(/^(\d+)\s+(?:casos?\s+)?(.+)$/i);
      if (caseMatch) {
        const count = Number(caseMatch[1]);
        let rawTitle = caseMatch[2].trim();
        const lower = rawTitle.toLowerCase();
        const isHighlight = lower.includes("fucsia") || lower.includes("sin respuesta") || lower.includes("subtotal") || lower.includes("reales sin gestionar");
        let title = rawTitle;
        if (isHighlight && !lower.startsWith("casos ")) {
          title = "Casos " + rawTitle;
        }
        parsedCasos.push({ title, count, isHighlight });
        return;
      }
    }

    // Flexible Key-Value Extraction
    let key = "";
    let valStr = "";

    const colonIdx = trimmed.indexOf(":");
    const tabIdx = trimmed.indexOf("\t");

    if (colonIdx !== -1) {
      key = trimmed.substring(0, colonIdx).trim();
      valStr = trimmed.substring(colonIdx + 1).trim();
    } else if (tabIdx !== -1) {
      key = trimmed.substring(0, tabIdx).trim();
      valStr = trimmed.substring(tabIdx + 1).trim();
    } else {
      const kvMatch = trimmed.match(/^(.*?)\s+([\d\.,\$\sBsUSD]+)$/);
      if (kvMatch) {
        key = kvMatch[1].trim();
        valStr = kvMatch[2].trim();
      }
    }

    if (!key) return;
    const normKey = key.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase();

    if (currentSection === "GLOBAL" || currentSection === "PARAMETROS GENERALES" || currentSection === "VISTA ACUMULADA") {
      if (normKey.includes("UNIVERSO TOTAL")) {
        const firstToken = valStr.split(/\t|\s+/)[0].trim();
        ReportState.metrics.universo = parseNum(firstToken);
      }
      else if (normKey.includes("META GLOBAL")) {
        const tokens = valStr.split(/\t+/).map(t => t.trim()).filter(Boolean);
        const firstToken = tokens[0] ? tokens[0].split(/\s+/)[0].trim() : "";
        if (firstToken.includes("%")) {
          const pctVal = parseFloat(firstToken.replace("%", "").replace(/\./g, "").replace(",", "."));
          if (!isNaN(pctVal) && pctVal > 0 && pctVal <= 100) {
            ReportState.metrics.metaPct = Number(pctVal.toFixed(4));
          }
        } else {
          const parsedMeta = parseNum(firstToken);
          const univ = ReportState.metrics.universo || 30770;
          if (parsedMeta > 0) {
            if (parsedMeta <= 100) {
              ReportState.metrics.metaPct = Number(parsedMeta.toFixed(4));
            } else {
              ReportState.metrics.metaPct = Number(((parsedMeta / univ) * 100).toFixed(4));
            }
          } else {
            ReportState.metrics.metaPct = 13.0257;
          }
        }
      }
      else if (normKey.includes("FUERZA DE VENTA")) {
        const firstToken = valStr.split(/\t|\s+/)[0].trim();
        ReportState.metrics.fuerzaVenta = parseNum(firstToken);
      }
      else if (normKey.includes("FECHA")) {
        const dateRangeMatch = valStr.match(/(\d{2}\/\d{2}\/\d{4})\s*-\s*(\d{2}\/\d{2}\/\d{4})/);
        if (dateRangeMatch) {
          ReportState.texts.startDateDisplay = `${dateRangeMatch[1]} - ${dateRangeMatch[2]}`;
          ReportState.texts.footerDateDisplay = dateRangeMatch[2];
        } else {
          ReportState.texts.startDateDisplay = valStr.split("\t")[0].trim();
          ReportState.texts.footerDateDisplay = valStr.includes("-") ? valStr.split("-")[1].trim().split("\t")[0].trim() : valStr.split("\t")[0].trim();
        }
        ReportState.isManualStartDate = true;
        ReportState.isManualFooterDate = true;
      }
      else if (normKey.includes("HORA DE CORTE") || normKey.includes("HORA CORTE")) {
        const timeMatch = valStr.match(/(\d{1,2}:\d{2}\s*(?:a\.m\.|p\.m\.|AM|PM))/i);
        if (timeMatch) {
          ReportState.texts.timeDisplay = timeMatch[1].toLowerCase();
        } else {
          ReportState.texts.timeDisplay = valStr.split("\t")[0].trim();
        }
        ReportState.isManualTime = true;
      }
      else if (normKey.includes("CANAL DE COMUNICACION")) {
        ReportState.texts.channelDisplay = valStr.split("\t")[0].trim();
      }
      else if (normKey.includes("USUARIOS CONTACTADOS")) ReportState.metrics.llamadasEfectivas = parseNum(valStr);
      else if (normKey.includes("CARTERA GESTIONADA")) ReportState.metrics.carteraGestionada = parseNum(valStr);
      else if (normKey.includes("USUARIOS RECUPERADOS ACUMULADOS") || normKey.includes("USUARIOS RECUPERADOS TOTAL")) {
        const val = parseNum(valStr);
        parsedTotalAcumulado = val;
      }
      else if (normKey.includes("USUARIOS RECUPERADOS EN CAMPANA")) {
        ReportState.metrics.recuperadosEnCampana = parseNum(valStr);
      }
      else if (normKey.includes("USUARIOS RECUPERADOS PRECAMPANA")) {
        ReportState.metrics.recuperadosPreCampana = parseNum(valStr);
      }
      else if (normKey.includes("INGRESOS ACUMULADOS USD") || normKey.includes("INGRESOS CAMPANA USD")) {
        ReportState.metrics.ingresosEnCampanaUSD = parseNum(valStr);
      }
      else if (normKey.includes("INGRESOS PRE-CAMPANA USD") || normKey.includes("INGRESOS PRECAMPANA USD")) {
        ReportState.metrics.ingresosPreCampanaUSD = parseNum(valStr);
      }
      else if (normKey.includes("INGRESOS CAMPANA BS")) {
        const valBs = parseNum(valStr);
        if (ReportState.metrics.ingresosEnCampanaUSD > 0) {
          ReportState.metrics.tasaCambio = Number((valBs / ReportState.metrics.ingresosEnCampanaUSD).toFixed(2));
        }
      }
      else if (normKey.includes("INMUEBLE CON ETIQUETA ROJA")) ReportState.tipificaciones[2].count = parseNum(valStr);
      else if (normKey.includes("NO DESEA EL SERVICIO")) ReportState.tipificaciones[1].count = parseNum(valStr);
      else if (normKey.includes("MENSAJE A TERCERO")) ReportState.tipificaciones[4].count = parseNum(valStr);
      else if (normKey.includes("LO PENSARA")) ReportState.tipificaciones[5].count = parseNum(valStr);
      else if (normKey.includes("TIENE OTRO OPERADOR CONTRATADO")) ReportState.tipificaciones[3].count = parseNum(valStr);

    } else if (currentSection === "HISTORICO MENSUAL") {
      ensureMonthsData();
      if (normKey.includes("CIERRE AGOSTO EN CAMPANA")) {
        const val = parseNum(valStr);
        ReportState.metrics.recuperadosEnCampanaAgosto = val;
        const agMonth = ReportState.months.find(m => m.id === 'agosto');
        if (agMonth) agMonth.enCampana = val;
      } else if (normKey.includes("CIERRE AGOSTO PRE-CAMPANA") || normKey.includes("CIERRE AGOSTO PRECAMPANA")) {
        const val = parseNum(valStr);
        ReportState.metrics.recuperadosPreCampanaAgosto = val;
        const agMonth = ReportState.months.find(m => m.id === 'agosto');
        if (agMonth) agMonth.preCampana = val;
      } else if (normKey.includes("CIERRE AGOSTO TOTAL")) {
        const valTot = parseNum(valStr);
        const enCamp = ReportState.metrics.recuperadosEnCampanaAgosto || 936;
        const preVal = Math.max(valTot - enCamp, 0);
        ReportState.metrics.recuperadosPreCampanaAgosto = preVal;
        const agMonth = ReportState.months.find(m => m.id === 'agosto');
        if (agMonth) agMonth.preCampana = preVal;
      } else if (normKey.includes("CIERRE SEPTIEMBRE EN CAMPANA")) {
        const val = parseNum(valStr);
        ReportState.metrics.recuperadosEnCampanaSeptiembre = val;
        const spMonth = ReportState.months.find(m => m.id === 'septiembre');
        if (spMonth) spMonth.enCampana = val;
      } else if (normKey.includes("CIERRE SEPTIEMBRE TOTAL")) {
        const valTot = parseNum(valStr);
        const enCamp = ReportState.metrics.recuperadosEnCampanaSeptiembre || 484;
        const preVal = Math.max(valTot - enCamp, 0);
        ReportState.metrics.recuperadosPreCampanaSeptiembre = preVal;
        const spMonth = ReportState.months.find(m => m.id === 'septiembre');
        if (spMonth) spMonth.preCampana = preVal;
      } else if (normKey.includes("CIERRE OCTUBRE EN CAMPANA")) {
        const val = parseNum(valStr);
        ReportState.metrics.recuperadosEnCampanaOctubre = val;
        const ocMonth = ReportState.months.find(m => m.id === 'octubre');
        if (ocMonth) ocMonth.enCampana = val;
      } else if (normKey.includes("CIERRE OCTUBRE TOTAL")) {
        const valTot = parseNum(valStr);
        const enCamp = ReportState.metrics.recuperadosEnCampanaOctubre || 7;
        const preVal = Math.max(valTot - enCamp, 0);
        ReportState.metrics.recuperadosPreCampanaOctubre = preVal;
        const ocMonth = ReportState.months.find(m => m.id === 'octubre');
        if (ocMonth) ocMonth.preCampana = preVal;
      } else if (normKey.includes("CIERRE NOVIEMBRE EN CAMPANA")) {
        const val = parseNum(valStr);
        ReportState.metrics.recuperadosEnCampanaNoviembre = val;
        const nvMonth = ReportState.months.find(m => m.id === 'noviembre');
        if (nvMonth) nvMonth.enCampana = val;
      } else if (normKey.includes("CIERRE NOVIEMBRE TOTAL")) {
        const valTot = parseNum(valStr);
        ReportState.metrics.recuperadosEnCampanaNoviembre = valTot;
        const nvMonth = ReportState.months.find(m => m.id === 'noviembre');
        if (nvMonth) {
          nvMonth.enCampana = valTot;
          nvMonth.preCampana = 0;
        }
      } else if (normKey.includes("CIERRE DICIEMBRE EN CAMPANA")) {
        const val = parseNum(valStr);
        ReportState.metrics.recuperadosEnCampanaDiciembre = val;
        const dcMonth = ReportState.months.find(m => m.id === 'diciembre');
        if (dcMonth) dcMonth.enCampana = val;
      } else if (normKey.includes("CIERRE DICIEMBRE TOTAL")) {
        const valTot = parseNum(valStr);
        ReportState.metrics.recuperadosEnCampanaDiciembre = valTot;
        const dcMonth = ReportState.months.find(m => m.id === 'diciembre');
        if (dcMonth) {
          dcMonth.enCampana = valTot;
          dcMonth.preCampana = 0;
        }
      }

    } else if (currentSection === "TIPIFICACIONES") {
      if (normKey.includes("RECUPERADOS EN CAMPANA")) ReportState.tipificaciones[0].count = parseNum(valStr);
      else if (normKey.includes("NO DESEA EL SERVICIO")) ReportState.tipificaciones[1].count = parseNum(valStr);
      else if (normKey.includes("INMUEBLE CON ETIQUETA ROJA")) ReportState.tipificaciones[2].count = parseNum(valStr);
      else if (normKey.includes("TIENE OTRO OPERADOR CONTRATADO")) ReportState.tipificaciones[3].count = parseNum(valStr);
      else if (normKey.includes("MENSAJE A TERCERO")) ReportState.tipificaciones[4].count = parseNum(valStr);
      else if (normKey.includes("LO PENSARA")) ReportState.tipificaciones[5].count = parseNum(valStr);

    } else if (currentSection === "INGRESOS ESTIMADOS") {
      if (normKey.includes("INGRESOS CAMPANA USD")) {
        ReportState.metrics.ingresosEnCampanaUSD = parseNum(valStr);
      } else if (normKey.includes("INGRESOS CAMPANA BS")) {
        const valBs = parseNum(valStr);
        if (ReportState.metrics.ingresosEnCampanaUSD > 0) {
          ReportState.metrics.tasaCambio = Number((valBs / ReportState.metrics.ingresosEnCampanaUSD).toFixed(2));
        }
      } else if (normKey.includes("INGRESOS PRE-CAMPANA USD") || normKey.includes("INGRESOS PRECAMPANA USD")) {
        ReportState.metrics.ingresosPreCampanaUSD = parseNum(valStr);
      } else if (normKey.includes("INGRESOS TOTALES BS")) {
        const valBs = parseNum(valStr);
        const totalUSD = (ReportState.metrics.ingresosEnCampanaUSD || 31349) + (ReportState.metrics.ingresosPreCampanaUSD || 975);
        if (totalUSD > 0 && !ReportState.metrics.tasaCambio) {
          ReportState.metrics.tasaCambio = Number((valBs / totalUSD).toFixed(2));
        }
      }

    } else if (currentSection === "GESTION REGIONAL") {
      if (!normKey.startsWith("REGION") && !normKey.startsWith("TOTAL")) {
        const reg = ReportState.regions.find(r => r.name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase() === normKey);
        if (reg) reg.gestionados = parseNum(valStr);
      }

    } else if (currentSection === "APORTE REGIONAL") {
      if (!normKey.startsWith("REGION") && !normKey.startsWith("TOTAL")) {
        const reg = ReportState.regions.find(r => r.name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase() === normKey);
        if (reg) reg.recuperados = parseNum(valStr);
      }

    } else if (currentSection === "APROVISIONADOS OFFLINE") {
      if (!normKey.startsWith("REGION") && !normKey.startsWith("TOTAL")) {
        const reg = ReportState.regions.find(r => r.name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase() === normKey);
        if (reg) reg.offline = parseNum(valStr);
      }
    }
  });

  if (parsedTotalAcumulado > 0) {
    const pre = Number(ReportState.metrics.recuperadosPreCampana) || 0;
    const currentEnCamp = Number(ReportState.metrics.recuperadosEnCampana) || 0;
    if (currentEnCamp === 0 || (currentEnCamp + pre !== parsedTotalAcumulado && currentEnCamp === parsedTotalAcumulado)) {
      ReportState.metrics.recuperadosEnCampana = Math.max(parsedTotalAcumulado - pre, 0);
    }
  }

  if (ReportState.tipificaciones && ReportState.tipificaciones[0]) {
    ReportState.tipificaciones[0].count = Number(ReportState.metrics.recuperadosEnCampana);
  }

  if (parsedCasos.length > 0) {
    ReportState.casosSinRespuesta = parsedCasos;
  }

  if (typeof renderAll === 'function') renderAll();
  if (typeof populateEditorInputs === 'function') populateEditorInputs();
  saveState();
  closePlainTextModal();
}
