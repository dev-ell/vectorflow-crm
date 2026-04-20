// exposing namespaces in global scope
window.crm = window.crm || {};
window.crm.lead = window.crm.lead || {};
window.crm.lead.details = window.crm.lead.details || {};

(function (wd, doc, $, lead, undefined) {
  let page = 0;
  let filter = 'all';
  const TIMELINE_ENTRY_SIZE = 35;

  $(doc).ready(function () {
    $('.show-timeline').on('click', function () {
      hideAllTabs();
    });

    $('.load-more-timeline').on('click', function () {
      renderActivities();
    });

    $('.timeline-filter-select').on('change', function () {
      filter = $(this).val();
      $('li.entry').addClass('d-none');
      $(`li[data-filter='${filter}']`).removeClass('d-none');

      if (filter == 'all') {
        $('li.entry').removeClass('d-none');
      }
    });
  });

  if (location.hash === '#timelineTab') {
    renderActivities();
    $('.zctabs li').removeClass('active');
    $('.zctabs > ul > li').removeClass('active');
    $('.show-timeline').addClass('active')
    $('#timelineTab').removeClass('d-none');
  }

  function hideAllTabs() {
    $('.zctabcontent').addClass('d-none');
  }

  $(window).on("hashchange", function () {
    if (location.hash === '#timelineTab') {
      renderActivities();
      $('.zctabs li').removeClass('active');
      $('.zctabs > ul > li').removeClass('active');
      $('.show-timeline').addClass('active')
      $('#timelineTab').removeClass('d-none');
    }
  });

  function renderActivities() {
    // let timelineUrl = mappings.DATA_MODULES_LEADS + mappings.MODULE_DATA_TIMELINE;
    let timelineUrl = "/module/{moduleId}" + mappings.MODULE_DATA_TIMELINE;
    timelineUrl = timelineUrl.replace('{moduleId}', moduleId);
    timelineUrl = timelineUrl.replace('{documentId}', leadId);
    let params = {
      pageNum: page++,
      pageSize: TIMELINE_ENTRY_SIZE
    }

    crm.ajaxRequest(timelineUrl, 'GET', params, onSuccess, onError)

    function onSuccess(result, status, xhr) {
      generateItemsNew(result);
    }

    function onError() {
      crm.showErrorMsg('Unable to fetch timeline');
    }
  }

  function generateItemsNew(result) {
    let $timelineList = $('#timelineList');
    let $result = $(result);
    let lastEntryTime = $('#timelineList .timehead:last').text().trim();

    let firstEntryTimeInResponse = $result.find('.timehead').text().trim();
    if (lastEntryTime == firstEntryTimeInResponse) {
      $result.first().addClass('d-none');
      if (filter != 'all') {
        $result.each(function () {
          if ($(this).hasClass('entry')) {
            $(this).addClass('d-none');
          }
          let f = $(this).data('filter');
          if (f == filter) {
            $(this).removeClass('d-none');
          }
        });
      }
    }
    $timelineList.append($result);

    if (!$result.first().length) {

      $('.load-more-timeline').addClass('d-none')

    }
  }

})(window, document, $, window.crm.lead.timeline);
