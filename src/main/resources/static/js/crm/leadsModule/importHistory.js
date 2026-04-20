// exposing namespaces in global scope
window.crm = window.crm || {};
window.crm.lead = window.crm.lead || {};
window.crm.lead.importHistory = window.crm.lead.importHistory || {};

(function (wd, doc, $, imports, undefined) {
  $(window).on('pageChangedEventImportHistory', function (ev, data) {
    getJobsByPage(data.currentPage);
  });

  function getJobsByPage(pageNum) {
    let page = pageNum - 1
    let importUrl = mappings.BULK_IMPORT_HISTORY + "/" + page;
    crm.ajaxRequest(importUrl, 'GET', {}, addResponseRows, showErrorMsg)

    function addResponseRows(result, status, xhr) {
      $('#importHistoryTbody').html(result);
    }

    function showErrorMsg() {
      crm.showErrorMsg('Unable to fetch import history jobs');
    }
  }
})(window, document, $, window.crm.lead.importHistory);
