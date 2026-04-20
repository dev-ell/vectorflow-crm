// exposing namespaces in global scope
window.crm = window.crm || {};
window.crm.lead = window.crm.lead || {};
window.crm.lead.details = window.crm.lead.details || {};
window.crm.lead.details.association = window.crm.lead.details.association || {};

(function (wd, doc, $, association, undefined) {
  $(doc).ready(function () {
    showAssociationsTab()
  });

  $(window).on("hashchange", function () {
    showAssociationsTab();
  });

  function showAssociationsTab() {
    if (location.hash === '#associationsTab') {
      renderAssosiations();
      $('.zctabcontent').addClass('d-none');
      $('.zctabs > ul > li').removeClass('active');
      $('.show-assosiations').addClass('active');
      $('#associationsTab').removeClass('d-none');
    }
  }

  function renderAssosiations() {
    let documentsUrl = "/module/{moduleId}" + mappings.MODULE_DATA_ASSOCIATIONS;
    documentsUrl = documentsUrl.replace('{moduleId}', moduleId);
    documentsUrl = documentsUrl.replace('{documentId}', leadId);

    crm.ajaxRequest(documentsUrl, 'GET', {}, onSuccess, onError)

    function onSuccess(result, status, xhr) {
      $('.associations-modules > tbody').html(result);
    }

    function onError() {
      crm.showErrorMsg('Unable to fetch documents');
    }

  }
})(window, document, $, window.crm.lead.association);
