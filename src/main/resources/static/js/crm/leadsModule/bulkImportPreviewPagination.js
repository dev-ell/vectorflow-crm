// exposing namespaces in global scope
window.crm = window.crm || {};
window.crm.lead = window.crm.lead || {};
window.crm.lead.crmCustomPaginationBulk = window.crm.lead.crmCustomPaginationBulk || {};

// These object and variable must be initialized in the ftl file in which pagination is required
// let pageObjBulkImport = {
//   currentPage: 1,
// };
// let MAX_PAGE = 15;

(function (wd, doc, $, imports, undefined) {

  const handler = {
    set: function (target, key, value) {
      if (key === 'currentPage' && target.currentPage !== value) {

        if (value <= MAX_PAGE - 5 && value < target.currentPage && $('.left-dots2 a').text().startsWith('.')) {
          switchPages(value);
        }

        if (value >= 5 && value > target.currentPage && $('.right-dots2 a').text().startsWith('.')) {
          switchPages(value);
        }
        target.currentPage = value;
      }
      //disabling prev button
      if (value == 1) {
        $('.prev-btn2').addClass('disabled');
        $('.left-dots2 a').text(2);
        $('#one2').text(3);
        $('#two2').text(4);
        $('#three2').text(5);
      } else {
        $('.prev-btn2').removeClass('disabled');
      }
      if (value == 3 && MAX_PAGE == 8) {
        // $('.prev-btn').addClass('disable');
        $('.left-dots2 a').text(2);
        $('#one2').text(3);
        $('#two2').text(4);
        $('#three2').text(5);
      } else {
        // $('.prev-btn').removeClass('disable');
      }

      //disabling next button
      if (value >= MAX_PAGE) {
        $('.next-btn2').addClass('disabled');
        $('.left-dots2 a').text(MAX_PAGE - 1);
        $('#three2').text(MAX_PAGE - 2);
        $('#two2').text(MAX_PAGE - 3);
        $('#one2').text(MAX_PAGE - 4);
      } else {
        $('.next-btn2').removeClass('disabled');
      }

      if (Math.abs(+$('#one2').text() - 2) <= 1) {
        $('.left-dots2 a').text(2);
      } else {
        $('.left-dots2 a').text('...');
      }

      if (Math.abs(+$('#three2').text() - (MAX_PAGE - 1)) <= 1) {
        $('.right-dots2 a').text(MAX_PAGE - 1);
      } else {
        $('.right-dots2 a').text('...');
      }

      markClassActive(value);
      $(window).trigger(target.eventLabel, pageObjBulkImport);
    }
  }

  const proxyObj = new Proxy(pageObjBulkImport, handler);

  $(document).on('ready', function (ev) {
    $('.nums2').on('click', function (ev) {
      imports.changePageNum(this);
    });

    $('.first2').on('click', function (ev) {
      imports.changePageNum(this);
    });

    $('.last2').on('click', function (ev) {
      imports.changePageNum(this);
    });

    $('.prev-btn2').on('click', function () {
      imports.changeProxyMinusOne();
    });

    $('.next-btn2').on('click', function () {
      imports.changeProxyAddOne();
    });
  });
  // ready end

  imports.changeProxyMinusOne = function () {
    proxyObj.currentPage = pageObjBulkImport.currentPage - 1
  }
  imports.changeProxyAddOne = function () {
    proxyObj.currentPage = pageObjBulkImport.currentPage + 1
  }

  function switchPages(val) {
    let page = val;
    let max = MAX_PAGE;
    if (page < max) {
      $('#one2').text(page - 1);
      $('#two2').text(page);
      $('#three2').text(page + 1);
    }
  }

  function markClassActive(page) {
    $('.pagination-ul2 a').removeClass('active');
    $('.pagination-ul2 li').filter(function () {
      return $(this).find('a').text().trim() == page;
    }).find('a').addClass('active');
  }

  imports.changePageNum = function (elem) {
    let page = +$(elem).find('a').text();
    if (isNaN(page))
      return;
    proxyObj.currentPage = page;
  }
})(window, document, $, window.crm.lead.crmCustomPaginationBulk);
