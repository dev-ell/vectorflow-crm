// exposing namespaces in global scope
window.crm = window.crm || {};
window.crm.lead = window.crm.lead || {};
window.crm.lead.details = window.crm.lead.details || {};
window.crm.lead.details.documents = window.crm.lead.details.documents || {};

(function (wd, doc, $, documents, undefined) {
  $(doc).ready(function () {
    showDocumentsTab()
  });

  $(window).on("hashchange", function () {
    showDocumentsTab();
  });

  function showDocumentsTab() {
    if (location.hash === '#documentsTab') {
      renderDocuments();
      $('.zctabcontent').addClass('d-none');
      $('.zctabs > ul > li').removeClass('active');
      $('.show-documents').addClass('active');
      $('#documentsTab').removeClass('d-none');
    }
  }

  function renderDocuments() {
    let documentsUrl = "/module/{moduleId}" + mappings.MODULE_DATA_DOCUMENTS_ATTACHED;
    documentsUrl = documentsUrl.replace('{moduleId}', moduleId);
    documentsUrl = documentsUrl.replace('{documentId}', leadId);

    crm.ajaxRequest(documentsUrl, 'GET', {}, onSuccess, onError)

    function onSuccess(result, status, xhr) {
      $('.lead-doc > ul').html(result);
    }

    function onError() {
      crm.showErrorMsg('Unable to fetch documents');
    }

  }
})(window, document, $, window.crm.lead.documents);
