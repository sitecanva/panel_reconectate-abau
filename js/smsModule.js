/**
 * SMS CAMPAIGN MODULE
 */

function renderSMSData() {
  if (!ReportState.smsMetrics) {
    ReportState.smsMetrics = JSON.parse(JSON.stringify(defaultState.smsMetrics));
  }

  const sms = ReportState.smsMetrics;
  const env = Number(sms.mensajesEnviados) || 45619;
  const camp = Number(sms.campanasCount) || 5;
  const pob = Number(sms.poblacion) || 18515;
  const cas = Number(sms.casosEntrantes) || 519;
  const clics = Number(sms.clics) || 1232;
  const act = Number(sms.usuariosActivos) || 309;

  const pobPct = env > 0 ? (pob / env) * 100 : 0;
  const efPct = env > 0 ? (cas / env) * 100 : 0;
  const ctrPct = env > 0 ? (clics / env) * 100 : 0;
  const convPct = cas > 0 ? (act / cas) * 100 : 0;

  const elEnv = document.getElementById("smsMensajesEnviadosVal");
  const elCamp = document.getElementById("smsCampanasVal");
  const elPob = document.getElementById("smsPoblacionVal");
  const elPobPct = document.getElementById("smsPoblacionPctVal");
  const elCas = document.getElementById("smsCasosEntrantesVal");
  const elEfBadge = document.getElementById("smsEfectividadBadge");
  const elClics = document.getElementById("smsClicsVal");
  const elCtr = document.getElementById("smsCtrVal");
  const elConv = document.getElementById("smsTasaConversionVal");

  if (elEnv) elEnv.innerText = env.toLocaleString("es-VE");
  if (elCamp) elCamp.innerText = `${camp} campañas`;
  if (elPob) elPob.innerText = pob.toLocaleString("es-VE");
  if (elPobPct) elPobPct.innerText = `${pobPct.toFixed(2).replace('.', ',')}%`;
  if (elCas) elCas.innerText = cas.toLocaleString("es-VE");
  if (elEfBadge) elEfBadge.innerText = `${efPct.toFixed(2).replace('.', ',')}%`;
  if (elClics) elClics.innerText = clics.toLocaleString("es-VE");
  if (elCtr) elCtr.innerText = `${ctrPct.toFixed(1).replace('.', ',')}%`;
  if (elConv) elConv.innerText = `${convPct.toFixed(2).replace('.', ',')}%`;

  const elTotalCasosSub = document.getElementById("smsTotalCasosSub");
  const elDonutCenter = document.getElementById("smsDonutCenterVal");
  if (elTotalCasosSub) elTotalCasosSub.innerText = cas.toLocaleString("es-VE");
  if (elDonutCenter) elDonutCenter.innerText = cas.toLocaleString("es-VE");

  if (sms.estatusCasos && Array.isArray(sms.estatusCasos)) {
    sms.estatusCasos.forEach((st, idx) => {
      const val = Number(st.count);
      const pct = cas > 0 ? (val / cas) * 100 : 0;

      const elVal = document.getElementById(`smsStVal${idx}`);
      const elBar = document.getElementById(`smsStBar${idx}`);

      if (elVal) {
        elVal.innerHTML = `${val.toLocaleString("es-VE")} <span class="text-[10px] text-slate-400 font-normal">(${pct.toFixed(2).replace('.', ',')}%)</span>`;
      }
      if (elBar) {
        elBar.style.width = `${pct.toFixed(2)}%`;
      }
    });
  }

  const elShMsgSent = document.getElementById("shMsgSent");
  const elShCampCnt = document.getElementById("shCampCnt");
  const elShEntrCnt = document.getElementById("shEntrCnt");
  const elShEfectPct = document.getElementById("shEfectPct");
  if (elShMsgSent) elShMsgSent.innerText = env.toLocaleString("es-VE");
  if (elShCampCnt) elShCampCnt.innerText = camp.toString();
  if (elShEntrCnt) elShEntrCnt.innerText = cas.toLocaleString("es-VE");
  if (elShEfectPct) elShEfectPct.innerText = `${efPct.toFixed(2).replace('.', ',')}%`;

  const noGestObj = sms.estatusCasos ? sms.estatusCasos[0] : null;
  const noGestVal = Number(noGestObj?.count || 99);
  const noGestPct = cas > 0 ? (noGestVal / cas) * 100 : 0;

  const elShOpTot = document.getElementById("shOpTot");
  const elShOpNoGest = document.getElementById("shOpNoGest");
  const elShOpConvPct = document.getElementById("shOpConvPct");
  const elShOpActCnt = document.getElementById("shOpActCnt");

  if (elShOpTot) elShOpTot.innerText = cas.toLocaleString("es-VE");
  if (elShOpNoGest) elShOpNoGest.innerText = `${noGestVal.toLocaleString("es-VE")} usuarios, ${noGestPct.toFixed(2).replace('.', ',')}%`;
  if (elShOpConvPct) elShOpConvPct.innerText = `${convPct.toFixed(2).replace('.', ',')}%`;
  if (elShOpActCnt) elShOpActCnt.innerText = `${act.toLocaleString("es-VE")} usuarios`;

  const f2 = sms.fase2 || { mensajesEnviados: 1179, poblacion: 894, fallas: 17, losRojo: 8, navegando: 8 };
  const f2Env = Number(f2.mensajesEnviados) || 1179;
  const f2Pob = Number(f2.poblacion) || 894;
  const f2EfPct = f2Env > 0 ? (f2Pob / f2Env) * 100 : 0;

  const elF2Env = document.getElementById("f2MensajesEnviadosVal");
  const elF2Pob = document.getElementById("f2PoblacionVal");
  const elF2Bar = document.getElementById("f2BarFill");
  const elF2Ef = document.getElementById("f2EfectividadVal");

  if (elF2Env) elF2Env.innerText = f2Env.toLocaleString("es-VE");
  if (elF2Pob) elF2Pob.innerText = f2Pob.toLocaleString("es-VE");
  if (elF2Bar) elF2Bar.style.width = `${f2EfPct.toFixed(2)}%`;
  if (elF2Ef) elF2Ef.innerText = `${f2EfPct.toFixed(2).replace('.', ',')}%`;

  const elF2Fallas = document.getElementById("f2FallasVal");
  const elF2LosRojo = document.getElementById("f2LosRojoVal");
  const elF2Navegando = document.getElementById("f2NavegandoVal");
  if (elF2Fallas) elF2Fallas.innerText = (f2.fallas || 17).toString();
  if (elF2LosRojo) elF2LosRojo.innerText = (f2.losRojo || 8).toString();
  if (elF2Navegando) elF2Navegando.innerText = (f2.navegando || 8).toString();

  drawSmsDonutChart(sms.estatusCasos || [], cas);
}

function drawSmsDonutChart(estatusList, totalCasos) {
  const canvas = document.getElementById("smsCasesDonutChart");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const width = canvas.width;
  const height = canvas.height;
  const centerX = width / 2;
  const centerY = height / 2;
  const radius = Math.min(centerX, centerY) - 10;
  const innerRadius = radius - 14;

  ctx.clearRect(0, 0, width, height);

  if (totalCasos <= 0) return;

  let startAngle = -Math.PI / 2;
  estatusList.forEach(st => {
    const val = Number(st.count);
    if (val <= 0) return;
    const sliceAngle = (val / totalCasos) * 2 * Math.PI;
    const endAngle = startAngle + sliceAngle;

    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, startAngle, endAngle);
    ctx.arc(centerX, centerY, innerRadius, endAngle, startAngle, true);
    ctx.closePath();
    ctx.fillStyle = st.color || "#66FFFF";
    ctx.shadowColor = st.color || "#66FFFF";
    ctx.shadowBlur = 6;
    ctx.fill();

    startAngle = endAngle;
  });
}

function copySmsMessageText(elementId) {
  const el = document.getElementById(elementId);
  if (!el) return;
  const text = el.innerText;
  navigator.clipboard.writeText(text).then(() => {
    alert("📋 Mensaje copiado al portapapeles exitosamente.");
  }).catch(() => {
    alert("📋 Contenido del mensaje:\n" + text);
  });
}

function updateSmsMetric(key, val) {
  if (!ReportState.smsMetrics) ReportState.smsMetrics = JSON.parse(JSON.stringify(defaultState.smsMetrics));
  if (key.includes('.')) {
    const parts = key.split('.');
    ReportState.smsMetrics[parts[0]][parts[1]] = Number(val);
  } else {
    ReportState.smsMetrics[key] = Number(val);
  }
  if (typeof renderAll === 'function') renderAll();
  saveState();
}

function updateSmsStatusCount(index, val) {
  if (!ReportState.smsMetrics) ReportState.smsMetrics = JSON.parse(JSON.stringify(defaultState.smsMetrics));
  if (ReportState.smsMetrics.estatusCasos[index]) {
    ReportState.smsMetrics.estatusCasos[index].count = Number(val);
    const newTotal = ReportState.smsMetrics.estatusCasos.reduce((acc, st) => acc + Number(st.count), 0);
    ReportState.smsMetrics.casosEntrantes = newTotal;
    if (typeof renderAll === 'function') renderAll();
    saveState();
  }
}
