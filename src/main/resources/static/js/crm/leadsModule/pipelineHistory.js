// exposing namespaces in global scope
window.crm = window.crm || {};
window.crm.lead = window.crm.lead || {};
window.crm.lead.details = window.crm.lead.details || {};

(function (wd, doc, $, lead, undefined) {
  $(doc).ready(function () {
    showPipelineHistoryTab();
  });

  $(window).on("hashchange", function () {
    showPipelineHistoryTab();
  });

  function showPipelineHistoryTab() {
    if (location.hash === '#pipelineHistoryTab') {
      $('.zctabcontent').addClass('d-none');
      $('.zctabs > ul > li').removeClass('active');
      $('.show-pipeline-history').addClass('active');
      $('#pipelineHistoryTab').removeClass('d-none');
    }
  }

  function renderPipelineHistory() {
    // TODO: to be implemented when introduce this functionality
  }
})(window, document, $, window.crm.lead.timeline);
