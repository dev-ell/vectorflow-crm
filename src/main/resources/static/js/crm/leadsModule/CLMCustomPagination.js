// exposing namespaces in global scope
window.crm = window.crm || {};
window.crm.lead = window.crm.lead || {};
window.crm.lead.crmCustomPagination = window.crm.lead.crmCustomPagination || {};

// These object and variable must be initialized in the ftl file in which pagination is required
// let pageObj = {
//   currentPage: 1,
// };
// let MAX_PAGE = 15;

(function (wd, doc, $, imports, undefined) {

  const handler = {
    set: function (target, key, value) {
      if (key === 'currentPage' && target.currentPage !== value) {

        if (value <= MAX_PAGE - 5 && value < target.currentPage && $('.left-dots a').text().startsWith('.')) {
          switchPages(value);
        }

        if (value >= 5 && value > target.currentPage && $('.right-dots a').text().startsWith('.')) {
          switchPages(value);
        }
        target.currentPage = value;
      }
      //disabling prev button
      if (value == 1) {
        $('.prev-btn').addClass('disable');
        $('.left-dots a').text(2);
        $('#one').text(3);
        $('#two').text(4);
        $('#three').text(5);
      } else {
        $('.prev-btn').removeClass('disable');
      }
      if (value == 3 && MAX_PAGE == 8) {
        // $('.prev-btn').addClass('disable');
        $('.left-dots a').text(2);
        $('#one').text(3);
        $('#two').text(4);
        $('#three').text(5);
      } else {
        // $('.prev-btn').removeClass('disable');
      }

      //disabling next button
      if (value >= MAX_PAGE) {
        $('.next-btn').addClass('disable');
        $('.left-dots a').text(MAX_PAGE - 1);
        $('#three').text(MAX_PAGE - 2);
        $('#two').text(MAX_PAGE - 3);
        $('#one').text(MAX_PAGE - 4);
      } else {
        $('.next-btn').removeClass('disable');
      }

      if (Math.abs(+$('#one').text() - 2) <= 1) {
        $('.left-dots a').text(2);
      } else {
        $('.left-dots a').text('...');
      }

      if (Math.abs(+$('#three').text() - (MAX_PAGE - 1)) <= 1) {
        $('.right-dots a').text(MAX_PAGE - 1);
      } else {
        $('.right-dots a').text('...');
      }

      markClassActive(value);
      $(window).trigger(target.eventLabel, pageObj);
    }
  }

  const proxyObj = new Proxy(pageObj, handler);

  $(document).on('ready', function (ev) {
    $('.nums').on('click', function (ev) {
      imports.changePageNum(this);
    });

    $('.first').on('click', function (ev) {
      imports.changePageNum(this);
    });

    $('.last').on('click', function (ev) {
      imports.changePageNum(this);
    });

    $('.prev-btn').on('click', function () {
      imports.changeProxyMinusOne();
    });

    $('.next-btn').on('click', function () {
      imports.changeProxyAddOne();
    });
  });
  // ready end

  imports.changeProxyMinusOne = function () {
    proxyObj.currentPage = pageObj.currentPage - 1
  }
  imports.changeProxyAddOne = function () {
    proxyObj.currentPage = pageObj.currentPage + 1
  }

  function switchPages(val) {
    let page = val;
    let max = MAX_PAGE;
    if (page < max) {
      $('#one').text(page - 1);
      $('#two').text(page);
      $('#three').text(page + 1);
    }
  }

  function markClassActive(page) {
    $('.pagination-ul a').removeClass('active');
    $('.pagination-ul li').filter(function () {
      return $(this).find('a').text().trim() == page;
    }).find('a').addClass('active');
  }

  imports.changePageNum = function (elem) {
    let page = +$(elem).find('a').text();
    if (isNaN(page))
      return;
    proxyObj.currentPage = page;
  }
})(window, document, $, window.crm.lead.crmCustomPagination);
