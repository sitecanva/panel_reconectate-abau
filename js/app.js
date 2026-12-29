/**
 * MAIN APP INITIALIZER & ENTRY POINT
 * Coordinates initial rendering and window-level function bindings for standalone & browser execution.
 */

document.addEventListener("DOMContentLoaded", () => {
  // Ensure state & months initialization
  if (typeof ensureMonthsData === 'function') ensureMonthsData();

  // Initial render of all UI components
  if (typeof renderAll === 'function') renderAll();
  if (typeof switchCampaign === 'function') switchCampaign(ReportState.activeCampaign || 'reconectate');
  if (typeof triggerCountUpAnimations === 'function') triggerCountUpAnimations();
  if (typeof initChartScrollAnimations === 'function') initChartScrollAnimations();

  // Populate drawer & editor inputs with state values
  if (typeof populateEditorInputs === 'function') populateEditorInputs();

  // Auto-refresh date/time display every minute if not manually set
  setInterval(() => {
    if (typeof updateSystemDateAndTime === 'function') {
      updateSystemDateAndTime();
      const elStart = document.getElementById("startDateDisplay");
      if (elStart && !ReportState.isManualStartDate) elStart.innerText = ReportState.texts.startDateDisplay;

      const elFooter = document.getElementById("footerDateDisplay");
      if (elFooter && !ReportState.isManualFooterDate) elFooter.innerText = ReportState.texts.footerDateDisplay;

      const elTime = document.getElementById("timeDisplay");
      if (elTime && !ReportState.isManualTime) elTime.innerText = ReportState.texts.timeDisplay;
    }
  }, 60000);
});

// Explicit window bindings for inline HTML event handlers (onclick, oninput, etc.)
window.defaultState = defaultState;
window.ReportState = ReportState;
window.saveState = saveState;
window.getSystemDateAndFormattedTime = getSystemDateAndFormattedTime;
window.updateSystemDateAndTime = updateSystemDateAndTime;
window.ensureMonthsData = ensureMonthsData;
window.applyPickerEndDate = applyPickerEndDate;
window.applyPickerTime = applyPickerTime;
window.resetSystemDateAuto = resetSystemDateAuto;
window.resetSystemTimeAuto = resetSystemTimeAuto;
window.resetDefaults = resetDefaults;

window.renderAll = renderAll;
window.renderPeriodButtons = renderPeriodButtons;
window.renderResumenCombinedChart = renderResumenCombinedChart;
window.renderTipificacionesGrid = renderTipificacionesGrid;
window.renderRegionalColumnChart = renderRegionalColumnChart;
window.renderRegionalTable = renderRegionalTable;
window.renderOfflineTable = renderOfflineTable;
window.renderPendingCasesTable = renderPendingCasesTable;
window.renderHallazgosClave = renderHallazgosClave;
window.renderMantenteConectado = renderMantenteConectado;
window.populateEditorInputs = populateEditorInputs;

window.switchCampaign = switchCampaign;
window.switchPeriod = switchPeriod;
window.switchChannelView = switchChannelView;
window.toggleCasosSinRespuesta = toggleCasosSinRespuesta;
window.filterRegionalTable = filterRegionalTable;
window.exportTableToCSV = exportTableToCSV;
window.openAgostoModal = openAgostoModal;
window.closeAgostoModal = closeAgostoModal;
window.renderAgostoModalData = renderAgostoModalData;
window.openSeptiembreModal = openSeptiembreModal;
window.closeSeptiembreModal = closeSeptiembreModal;
window.renderSeptiembreModalData = renderSeptiembreModalData;
window.openOctubreModal = openOctubreModal;
window.closeOctubreModal = closeOctubreModal;
window.renderOctubreModalData = renderOctubreModalData;
window.openNoviembreModal = openNoviembreModal;
window.closeNoviembreModal = closeNoviembreModal;
window.renderNoviembreModalData = renderNoviembreModalData;
window.openDiciembreModal = openDiciembreModal;
window.closeDiciembreModal = closeDiciembreModal;
window.renderDiciembreModalData = renderDiciembreModalData;

window.renderSMSData = renderSMSData;
window.drawSmsDonutChart = drawSmsDonutChart;
window.copySmsMessageText = copySmsMessageText;
window.updateSmsMetric = updateSmsMetric;
window.updateSmsStatusCount = updateSmsStatusCount;

window.openPlainTextModal = openPlainTextModal;
window.closePlainTextModal = closePlainTextModal;
window.switchPlainTextTab = switchPlainTextTab;
window.renderConsolidatedMonthsEditor = renderConsolidatedMonthsEditor;
window.updateMonthCalculationsFromInputs = updateMonthCalculationsFromInputs;
window.promptAddNewMonth = promptAddNewMonth;
window.deleteCustomMonth = deleteCustomMonth;
window.generateConsolidatedPlainText = generateConsolidatedPlainText;
window.generateSMSPlainTextReport = generateSMSPlainTextReport;
window.generateCasosPlainTextReport = generateCasosPlainTextReport;
window.loadExampleTemplateToPlainText = loadExampleTemplateToPlainText;
window.loadCurrentStateToPlainText = loadCurrentStateToPlainText;
window.generatePlainTextReport = generatePlainTextReport;
window.triggerTxtFileUpload = triggerTxtFileUpload;
window.handleTxtFileSelect = handleTxtFileSelect;
window.processPlainTextReport = processPlainTextReport;

window.updateLiveText = updateLiveText;
window.updateMetric = updateMetric;
window.updateTipificacionCount = updateTipificacionCount;
window.updateRegionalData = updateRegionalData;
window.toggleEditorDrawer = toggleEditorDrawer;
window.switchEditorTab = switchEditorTab;
window.manualSaveStateAlert = manualSaveStateAlert;
window.openTextEditorModal = openTextEditorModal;
window.closeTextEditorModal = closeTextEditorModal;
window.recalculateHitoQuoteInModal = recalculateHitoQuoteInModal;
window.saveTextEditorModal = saveTextEditorModal;
window.loadExampleTemplateToDrawerText = loadExampleTemplateToDrawerText;
window.loadCurrentStateToDrawerText = loadCurrentStateToDrawerText;
window.handleDrawerTxtFileSelect = handleDrawerTxtFileSelect;
window.processDrawerPlainTextReport = processDrawerPlainTextReport;

window.downloadUpdatedHTML = downloadUpdatedHTML;
