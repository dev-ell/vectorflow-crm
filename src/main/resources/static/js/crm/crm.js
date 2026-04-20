// exposing namespaces in global scope
window.crm = window.crm || {};

// IIFE
(function (wd, doc, $, crm, undefined) {
  $(doc).ajaxSend(function (e, xhr, settings) {
    if (settings.excludeFromAjaxSend) {
      return;
    }
    let token = $('input[name="_csrf"]').attr("value");
    if (token == null || token == undefined || token == "") {
      token = $("meta[name='_csrf']").attr("content");
    }
    let header = "X-XSRF-TOKEN";
    sessionStorage.setItem(header, token);
    xhr.setRequestHeader(header, token);
  });

  $(doc).ajaxComplete(function (event, xhr, settings) {
    if (settings.excludeFromAjaxSend) {
      return;
    }
    let csrfToken = $.cookie("XSRF-TOKEN");
    if (!csrfToken) {
      csrfToken = xhr.getResponseHeader("X-XSRF-TOKEN");
    }
    if (!csrfToken) {
      csrfToken = sessionStorage.getItem("X-XSRF-TOKEN");
    }
    $("input[name='_csrf']").val(csrfToken);
    $("meta[name='_csrf']").attr("content", csrfToken);
  });

  $(doc).ready(function () {
    $(".horizental-scroll").mCustomScrollbar({
      scrollInertia: 100,
      live: true,
    });

    /* mouse wheel scroll */
    if ($(".wheelscroll").length > 0) {
      const scrollContainer = document.querySelector(".wheelscroll");
      scrollContainer.addEventListener("wheel", (evt) => {
        // evt.preventDefault();
        scrollContainer.scrollLeft += evt.deltaY;
      });
    }

    if ($(".optWrapper ul").length > 0) {
      $(".optWrapper ul").mCustomScrollbar({
        scrollButtons: {
          enable: true,
        },
        //theme: "dark",
        //horizontalScroll: true,
        advanced: { updateOnContentResize: true, updateOnBrowserResize: true },
        live: true,
      });
    }

    $(doc)
      .find(".upper-group .form-control")
      .each(function (index, ele) {
        var $ele = $(ele);
        if ($ele.val() != "" || $ele.is(":selected") === true) {
          $ele.parents(".upper-group").addClass("not-mid");
        }
      });

    $(doc)
      .on("focus", ".form-control", function (e) {
        $(this).parents(".upper-group").addClass("not-mid");
      })
      .on("blur", ".form-control", function () {
        if ($(this).val().length > 0) {
          $(this).parents(".upper-group").addClass("not-mid");
        } else {
          $(this).parents(".upper-group").removeClass("not-mid");
        }
      });

    $(doc).on("change", ".form-control", function (e) {
      if ($(this).is("select")) {
        if ($(this).val() === $("option:first", $(this)).val()) {
          $(this).parents(".upper-group").removeClass("not-mid");
        } else {
          $(this).parents(".upper-group").addClass("not-mid");
        }
      }
    });

    $(doc).on("keyup", ".searchbox", function () {
      let searchText = $(this).find("input").val();
      let searchRegex = new RegExp(searchText, "i");
      let tableRecords = $(".hovertable").find("tr");
      let matchesFound = 0;
      for (let record = 1; record < tableRecords.length; record++) {
        let label = $(tableRecords[record]).find(".search-field-name");
        let labelText = $(label[0]).text();
        let match = searchRegex.test(labelText);
        if (match) {
          matchesFound = matchesFound + 1;
        }
        $(tableRecords[record]).toggleClass("row-hide", !match);
      }
      if (matchesFound == "0") {
        $(".hovertable").find(".noMatchFound").removeClass("row-hide");
      } else {
        $(".hovertable").find(".noMatchFound").addClass("row-hide");
      }
    });

    $(doc).on("click", ".dropdownsubmenu > a", function (e) {
      if ($(this).parents(".dropdownsubmenu").hasClass("active")) {
        $(this).parents(".dropdownsubmenu").removeClass("active");
      } else {
        $(".dropdownsubmenu").removeClass("active");
        $(this).parents(".dropdownsubmenu").addClass("active");
      }
    });

    $(doc).on("click", function (e) {
      if (!$(e.target).parents().is(".dropdownsubmenu, .btnsubmenu")) {
        $(".dropdownsubmenu").removeClass("active");
      }
    });

    $(".zc-close:not(.custom-close),.zc-overlay,.closepop").on(
      "click",
      function () {
        $("body").removeClass("hidden-scroll custmizebody");
        $(".zc-right-fixed-model, .zc-popup-center").removeClass("open-it");
      }
    );

    $(".zc-close.custom-close").on("click", function () {
      $("body").removeClass("hidden-scroll custmizebody");
      $("#FailedModel").removeClass("open-it");
    });

    crm.initialiseDateRangePicker();

    $('input.form-control').on('keypress', function () {
      $(this).siblings('span.error-text').hide();
      $(this).parents('div.error-msg').removeClass('error-msg');
    })

  });

  crm.showErrorMsg = function(message) {
    $('#FailedModel').addClass('open-it');

    if(message && message.trim() != '') {
      $('#FailedModel p').text(message);
    }

    setTimeout(function(){ 
      $('#FailedModel').removeClass('open-it');
    },3000);
  };

  crm.showSuccessMsg = function(message) {
    $('#SuccessModel').addClass('open-it');

    if(message && message.trim() != '') {
      $('#SuccessModel p').text(message);
    }
    
    setTimeout(function(){ 
      $('#SuccessModel').removeClass('open-it');
    },3000);
  };

  crm.showWarningMsg = function(message) {
    $('#WarningModel').addClass('open-it');

    if(message && message.trim() != '') {
      $('#WarningModel p').text(message);
    }
    
    setTimeout(function(){ 
      $('#WarningModel').removeClass('open-it');
    },3000);
  };

  crm.isEmpty = function (val) {
    return val === null || val === undefined || val.toString().trim() === "";
  };

  crm.isNotEmpty = function (val) {
    return !crm.isEmpty(val);
  };

  crm.isNull = function (val) {
    return val === null || val === undefined;
  };

  crm.nonNull = function (val) {
    return !crm.isNull(val);
  };

  //Initialising somoselect
  crm.initialiseSumoSelectDropdown = function () {
    if ($(".custom-new-select").length > 0) {
      $(".custom-new-select").SumoSelect({
        search: true,
        searchText: "Type here.",
      });
    }
  };


  function addWorkflowHeaders(xhr, settings) {
    const WORKFLOW_TOKEN =
      sessionStorage.getItem("workflowToken") ??
      getWorkflowToken(function () {
        addWorkflowHeaders(xhr, settings);
      });

    if (!WORKFLOW_TOKEN) {
      return;
    }
    xhr.setRequestHeader("Authorization", "Bearer " + WORKFLOW_TOKEN);
  }

  function getWorkflowToken(callbackFunc) {
    const workflowTokenUrl = "/wb/authenticate";
    $.ajax({
      url: workflowTokenUrl,
      type: "GET",
      contentType: "application/json",
      excludeFromAjaxSend: true,
      success: function (data, statusText, xhr) {
        let token = data["token"];
        sessionStorage.setItem("workflowToken", token);
      },
      complete: function (xhr, statusText) {
        if (statusText === "success") {
          callbackFunc();
        } else {
        }
      },
    });
  }

  crm.ajax = function (url, method, data, successCallback, errorCallback, completeCallBack, content = 'application/json', processData = true) {
    $.ajax({
      url: url,
      method: method,
      processData: processData,
      contentType: content,
      data: data,
      success: function (response, status, xhr) {
        if (successCallback && typeof successCallback === "function") {
          successCallback(response, status, xhr);
        }
      },
      error: function (xhr, status, error) {
        if (errorCallback && typeof errorCallback === "function") {
          errorCallback(xhr.status, error);
        }
      },
      complete: function (xhr, statusText) {
        if (completeCallBack && typeof completeCallBack === "function") {
          completeCallBack(xhr, statusText);
        }
      },
    });
  }


  crm.ajaxRequest = function (url, method, data, successCallback, errorCallback, completeCallBack) {
    $.ajax({
      url: url,
      method: method,
      data: data,
      success: function (response, status, xhr) {
        if (successCallback && typeof successCallback === "function") {
          successCallback(response, status, xhr);
        }
      },
      error: function (xhr, status, error) {
        if (errorCallback && typeof errorCallback === "function") {
          errorCallback(xhr.status, error);
        }
      },
      complete: function (xhr, statusText) {
        if (completeCallBack && typeof completeCallBack === "function") {
          completeCallBack(xhr, statusText);
        }
      },
    });
  }

  crm.ajaxRequestJSON = function (url, method, data, successCallback, errorCallback, completeCallBack, content = 'application/json') {
    $.ajax({
      url: url,
      method: method,
      contentType: content,
      data: data,
      success: function (response, status, xhr) {
        if (successCallback && typeof successCallback === "function") {
          successCallback(response, status, xhr);
        }
      },
      error: function (xhr, status, error) {
        if (errorCallback && typeof errorCallback === "function") {
          errorCallback(xhr.status, error);
        }
      },
      complete: function (xhr, statusText) {
        if (completeCallBack && typeof completeCallBack === "function") {
          completeCallBack(xhr, statusText);
        }
      },
    });
  }


  crm.ajaxRequestToWorkflow = function (url, method, requestBody, caller, successCallback, errorCallback) {
    $.ajax({
      url: url,
      method: method,
      excludeFromAjaxSend: true,
      beforeSend: function (xhr, settings) {
        addWorkflowHeaders(xhr, settings);
      },
      data: JSON.stringify(requestBody),
      success: function (response, statusText, xhr) {
        if (successCallback && typeof successCallback === "function") {
          successCallback(response);
        }
      },
      error: function (xhr, statusText, error) {
        if (xhr.status === 401) {
          getWorkflowToken(function () {
            caller();
          });
        }
        if (errorCallback && typeof errorCallback === "function") {
          errorCallback(xhr.status, error);
        }
      },
      complete: function (xhr, statusText) {
      },
    });
  };

  crm.initialiseDateRangePicker = function () {
    $(doc).on('focus', 'input[name="datetimes"]', function () {
      if (!$(this).data('daterangepicker')) {
        $(this).daterangepicker({
          "singleDatePicker": true,
          "showDropdowns": true,
          "timePicker": true,
          "timePicker24Hour": true,
          "timePickerSeconds": true,
          "showCustomRangeLabel": false,
          "autoApply": false,
          "minDate": "08/29/2016",
          "maxDate": "09/04/2099",
          autoUpdateInput: false,
          parentEl: '#datetimes',
          locale: {
            format: "YYYY/MM/DD HH:mm:ss",
            cancelLabel: 'Clear'
          }
        }, function (start, end, label) {
          $($(this)[0].element).val(start.format('YYYY/MM/DD HH:mm:ss'));
        });
      }
    });

    $(doc).on('focus', 'input[name="date"]', function() {
      if (!$(this).data('daterangepicker')) {
          $(this).daterangepicker({
              "singleDatePicker": true,
              "showDropdowns": true,
              "autoApply": false,
              autoUpdateInput: false,
            parentEl: '#datet',
              locale: {
                format:"YYYY/MM/DD",
                cancelLabel: 'Clear'
              }
          }, function(start, end, label){
            $($(this)[0].element).val(start.format('YYYY/MM/DD'));
        });
      }
    });
  };

  // $('input[name="date"]').on('apply.daterangepicker', function(ev, picker) {
  //   $(this).val(picker.startDate.format('YYYY/MM/DD'));
  // });

  // $('input[name="date"]').on('cancel.daterangepicker', function(ev, picker) {
  //   $(this).val("");
  // });

  // $('input[name="datetimes"]').on('apply.daterangepicker', function(ev, picker) {
  //   $(this).val(picker.startDate.format('YYYY/MM/DD HH:mm:ss'));
  // });

  // $(doc).on('click', '.applyBtn', function(ev, picker) {
  //   let hoursSelected = $(event.srcElement).parents('.daterangepicker').find('.drp-calendar.left.single .calendar-time').find('.hourselect').val();
  //   let minuteSelected = $(event.srcElement).parents('.daterangepicker').find('.drp-calendar.left.single .calendar-time').find('.minuteselect').val();
  //   let secondSelected = $(event.srcElement).parents('.daterangepicker').find('.drp-calendar.left.single .calendar-time').find('.secondselect').val();
  //   let selectedDate = $(ev.target).siblings('.drp-selected').text().split('-').map(date => date.trim())[0];
  //   $(this).val(convertDateFormat(selectedDate) + " " + hoursSelected + ":" + minuteSelected + ":" + secondSelected);
  // });

  // $('input[name="datetimes"]').on('cancel.daterangepicker', function(ev, picker) {
  //   $(this).val("");
  // });

  // $(doc).on('click', '.cancelBtn', function(ev, picker) {
  //   $(this).val("");
  // });


  $('input[name="datetimes"]').on('apply.daterangepicker', function (ev, picker) {
    $(this).parents('.form-group.upper-group').addClass('not-mid')
    $(this).val(picker.startDate.format('YYYY/MM/DD HH:mm:ss'));
  });

  $('input[name="datetimes"]').on('cancel.daterangepicker', function (ev, picker) {
    $(this).parents('.form-group.upper-group').removeClass('not-mid')
    $(this).val('');
  });

  $('input[name="date"]').on('apply.daterangepicker', function (ev, picker) {
    $(this).parents('.form-group.upper-group').addClass('not-mid')
    $(this).val(picker.startDate.format('YYYY/MM/DD'));
  });

  $('input[name="date"]').on('cancel.daterangepicker', function (ev, picker) {
    $(this).parents('.form-group.upper-group').removeClass('not-mid')
    $(this).val('');
  });

})(window, document, $, window.crm);
