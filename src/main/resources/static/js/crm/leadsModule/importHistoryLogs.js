// exposing namespaces in global scope
window.crm = window.crm || {};
window.crm.lead = window.crm.lead || {};
window.crm.lead.importHistoryLogs = window.crm.lead.importHistoryLogs || {};

(function (wd, doc, $, imports, undefined) {

  let importUrl = mappings.BULK_IMPORT_HISTORY + mappings.BULK_IMPORT_HISTORY_BY_JOB_ID;

  $(window).on('pageChangedEventImportHistoryLogs', function (ev, data) {
    if ($('.all-logs').hasClass('active')) {
      getAllRecordsByPage(data.currentPage);
    }

    if ($('.error-logs').hasClass('active')) {
      getErrorRecordsByPage(data.currentPage);
    }
  });

  $(document).on('ready', function () {
    $('.all-logs').on('click', function () {
      $('.error-logs').removeClass('active');
      $('.all-logs').addClass('active');
      getAllRecordsByPage(1);
    })

    $('.error-logs').on('click', function () {
      $('.all-logs').removeClass('active');
      $('.error-logs').addClass('active');
      getErrorRecordsByPage(1);
    })
  })

  function getAllRecordsByPage(pageNum) {
    let page = pageNum - 1;
    let jobId = $('#jobId').data('job-id');

    importUrl = importUrl.replace('{jobId}', jobId);
    let url = importUrl + "/all/" + page;
    crm.ajaxRequest(url, 'GET', {}, showRows, showErrorMsg)
  }

  function getErrorRecordsByPage(pageNum) {
    let page = pageNum - 1;
    let jobId = $('#jobId').data('job-id');

    importUrl = importUrl.replace('{jobId}', jobId);
    let url = importUrl + "/failed-records/" + page;
    crm.ajaxRequest(url, 'GET', {}, showRows, showErrorMsg)
  }

  function showErrorMsg() {
    crm.showErrorMsg('Unable to fetch import history');
  }
  function showRows(result, status, xhr) {
    $('#rowsTbody').html(result);
  }


})(window, document, $, window.crm.lead.importHistoryLogs);
