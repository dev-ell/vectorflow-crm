// exposing namespaces in global scope
window.crm = window.crm || {};
window.crm.lead = window.crm.lead || {};
window.crm.lead.imports = window.crm.lead.imports || {};

(function (wd, doc, $, imports, undefined) {
  const VALID_FILE_TYPE_ARRAY = [".csv", ".xls", ".xlsx"]
  const MAX_FILE_SIZE_ALLOWED_IN_BYTES = 10485760; // 10MB
  let parsedDataObjects;

  $(doc).on("ready", function () {
    $(".bulkimportleadsclick").on("click", function () {
      openUploadPage();
    });
    $(".reuploadclick").on("click", function () {
      openUploadPage()
    });
    //File Upload
    $("#attach_file").on("input", function (ev) {
      uploadFile(ev, this);
      imports.FILE = $('#attach_file')[0].files[0];
      $(this).val(''); // reseting the input field value after
    });

    $('.zc-sumo').on('change', function () {
      let $this = $(this);
      let outerThis = this;

      let sumoElements = $('.zc-sumo').filter(function (e) {
        return $(this).val() == $this.val() && this != outerThis;
      })

      sumoElements.each(function () {
        $(this).val('');
        $(this)[0].sumo.reload();
        // $(this).parents('li').find("[data-field-virtualId]").attr('data-field-virtualId', $(this).val())
      });

      $this.parents('li').find("[data-field-virtualId]").attr('data-field-virtualId', $this.val())
    })



    $('.impprevclick').on('click', function () {
      if (validateMappings()) {
        $(window).trigger('showPagination', fileMappings);
        $('#ImportLeadPreviewModel').addClass('open-it');
      } else {
      };
    });

    $('#addtagcheck').change(function () {
      if ($(this).is(':checked')) {
        $('.tagorganizewrap').removeClass('d-none');
      } else {
        $('.tagorganizewrap').addClass('d-none');
      }
    });

    $('#ImportLeadBulkModel .zc-green-badge .tag-label').on('click', function () {
      let clonedTag = $(this).parents('.option');
      if ($(`#ImportLeadBulkModel .selected_list div.option`).length < 5) {
        $('#ImportLeadBulkModel .selected_list').append(clonedTag);
      } else {
        crm.showErrorMsg("Only maximum 5 tags are allowed");
      }
    })

    $('#ImportLeadBulkModel .zc-green-badge .remove_item').on('click', function () {
      let clonedTag = $(this).parents('.option');
      $('#ImportLeadBulkModel .options_list').append(clonedTag);
    });

    $("#tagger2").on("keyup", function () {
      let filterValue = $(this).val().toLowerCase(); // Get the typed value and convert to lowercase
      let count = 0;
      $("#ImportLeadBulkModel .options_list .option").each(function () {
        let dataValue = $(this).attr("data-value").toLowerCase(); // Get the 'data-value' attribute and convert to lowercase
        if (dataValue.includes(filterValue)) {
          $(this).show(); // Show the element if it matches
          count++;
        } else {
          $(this).hide(); // Hide the element if it doesn't match
        }
      });
      $('#ImportLeadBulkModel .options_list .drop-wrap').show();

      isValidTagLabel(filterValue);

    });

    $('#openTag').on('click', function () {
      $('#ImportLeadBulkModel .selection-items').addClass('active');
      $('#ImportLeadBulkModel #openTag').addClass('active');
    });

    $('#ImportLeadBulkModel .select-color-dot').on('click', function () {
      $(this).parents('ul').find('span.active').removeClass('active');
      $(this).addClass('active');
      let hexValue = rgbToHex($(this).css('background-color'));
      let filterValue = $('#tagger2').val()

      if (isValidTagLabel(filterValue)) {

        let url = "/api/v1/tags";
        let data = { label: filterValue, color: hexValue, scope: "org" };
        data = JSON.stringify(data)

        crm.ajaxRequestJSON(url, 'POST', data, onSuccess, onError)

        function onSuccess(result, status, xhr) {
          let elem = `
          <div class="option option-${result.id}" data-tag-id="${result.id}" data-value="${result.label}">
            <span class="zc-green-badge" style="background-color:${result.color}; color:black;">
              <span class="tag-label">${result.label}</span>
              <a href="javascript:void(0);" class="remove_item remove_item-1">
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M2.9165 7.08398L7.0832 2.91729" stroke="#1B3943" stroke-width="0.9" stroke-linecap="round" stroke-linejoin="round"></path>
                  <path d="M7.0832 7.08271L2.9165 2.91602" stroke="#1B3943" stroke-width="0.9" stroke-linecap="round" stroke-linejoin="round"></path>
                </svg>
              </a>
            </span>
          </div>`
          $('#tagger2').val('')
          $('#ImportLeadBulkModel .selected_list').append(elem);
        }

        function onError() {
          crm.showErrorMsg('Unable to create tag');
        }
      }
    });


  });
  //  reeady end
  let regexForTagLabel = /^(?=.{1,15}$)(?!\s)[A-Za-z0-9\s]+$/;

  function isValidTagLabel(label) {
    if (!regexForTagLabel.test(label)) {
      $('#ImportLeadBulkModel .zcnew-tag').addClass('error-msg')
      $('#ImportLeadBulkModel .options_list').hide();
      $('#ImportLeadBulkModel .error-div').removeClass('d-none')
      return false;
    } else {
      $('#ImportLeadBulkModel .zcnew-tag').removeClass('error-msg')
      $('#ImportLeadBulkModel .options_list').show();
      $('#ImportLeadBulkModel .error-div').addClass('d-none')
      return true;
    }
  }

  function rgbToHex(rgb) {
    if (rgb.search("rgb") == -1) {
      return rgb;
    } else {
      rgb = rgb.match(/^rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d+))?\)$/);
      function hex(x) {
        return ("0" + parseInt(x).toString(16)).slice(-2);
      }
      return "#" + hex(rgb[1]) + hex(rgb[2]) + hex(rgb[3]);
    }
  };

  function validateMappings() {
    let flag = true;

    let mappingObj = {};

    $('.mapping-row').each(function () {
      let $this = $(this)
      let selects = $this.find('select');
      let fieldId = selects.eq(0).val();
      let fileHeader = selects.eq(1).val();

      let isMandatory = $this.hasClass('mapping-row-mand');

      if (isMandatory && crm.isEmpty(fieldId) && crm.isNotEmpty(fileHeader)) {
        flag = false;
        $this.addClass('error-msg');
      } else {
        $this.removeClass('error-msg');
      }

      if (isMandatory && crm.isEmpty(fileHeader) && crm.isNotEmpty(fieldId)) {
        flag = false;
        $this.addClass('error-msg');
      }

      const values = Object.values(mappingObj);
      if (fileHeader && values.includes(fileHeader)) {
        $(`[data-field-virtualid=${fieldId}]`).parents('li').addClass('error-msg');
        flag = false;
      }

      mappingObj[fieldId] = fileHeader;
    });
    fileMappings = mappingObj;
    return flag;
  }

  let fileMappings;

  function uploadFile(ev, fileElem) {
    let file = fileElem.files[0];
    if (!file) {
      return;
    }
    $("span.uploaded-file").text(file.name);

    if (isValidFileExtension(file.name) && isValidFileSize(file.size)) {
      let ext = file.name.split(".").pop();
      if (ext === "csv") {
        storeHeadersAndRowsCSV(file);
      } else if (ext === "xls" || ext === "xlsx") {
        storeHeadersAndRowsXLS(file);
      } else {
        crm.showErrorMsg("Invalid file extenstion!");
      }
    }
  }

  function populateOptions(headerArray) {
    $('.custom-options').html('');
    $('.custom-options').each(function () {
      this.sumo.reload();
      this.sumo.add('', 'select here');
      headerArray.forEach((params) => {
        this.sumo.add(params, params);
      })
    });
  }

  function isValidFileExtension(fileName) {
    for (const type of VALID_FILE_TYPE_ARRAY) {
      if (fileName.endsWith(type)) {
        hideErrorBoxAndMsg();
        return true;
      }
    }
    showErrorBoxAndMsg("Please upload valid file.");
  };

  function hideErrorBoxAndMsg() {
    $(".upload-attach-file").removeClass('error-msg').parents(".import-group").removeClass("error-msg");
    $(".file-upload-error").removeClass("error-text").addClass("d-none");
  }
  function showErrorBoxAndMsg(errorMsg) {
    $(".upload-attach-file").addClass('error-msg').parents(".import-group").addClass("error-msg");
    $(".file-upload-error").addClass("error-text").removeClass("d-none").text(errorMsg);
  }

  function isValidFileSize(fileSize) {
    // 10 MB file size Max Upload
    if (fileSize > MAX_FILE_SIZE_ALLOWED_IN_BYTES) {
      showErrorBoxAndMsg("File size exceeded 10 MB");
      return false;
    } else {
      hideErrorBoxAndMsg();
      return true;
    }
  };

  function isFieldDataValid(isMandatory, fieldConf, fieldValue) {
    let isValid = false;
    if (!fieldValue) {
      return isValid;
    }
    fieldValue = String(fieldValue);
    fieldValue = fieldValue.trim();

    switch (fieldConf.type) {
      case "single_line":
      case "multi_line": {
        if (
          (isMandatory && fieldValue === "") ||
          fieldValue.length > fieldConf.maxLength
        ) {
          isValid = false;
        } else {
          isValid = true;
        }
        break;
      }

      case "url": {
        let reg = new RegExp(field.fieldConf.systemRegex);

        if (
          (isMandatory && fieldValue === "") ||
          fieldValue.length > fieldConf.maxLength ||
          !reg.test(fieldValue)
        ) {
          isValid = false;
        } else {
          isValid = true;
        }
        break;
      }

      case "mobile": {
        let systemRegex = fieldConf.systemRegex;
        let reg = new RegExp(systemRegex);

        if ((isMandatory && fieldValue === "") || !reg.test(fieldValue)) {
          isValid = false;
        } else {
          isValid = true;
        }
        break;
      }

      case "decimal":
      case "currency":
      case "percent":
      case "integer": {
        if (
          (isMandatory && fieldValue === "") ||
          fieldValue.length > fieldConf.maxDigits ||
          isNaN(Number(fieldValue))
        ) {
          isValid = false;
        } else {
          isValid = true;
        }
        break;
      }

      case "email": {
        let systemRegex = fieldConf.systemRegex;
        let reg = new RegExp(systemRegex);
        if ((isMandatory && fieldValue === "") || !reg.test(fieldValue)) {
          isValid = false;
        } else {
          isValid = true;
        }
        break;
      }

      case "pick_list": {
        let options = fieldConf.listOfOptions;
        let valMatched = false;
        for (let index = 0; index < options.length; index++) {
          if (fieldValue == options[i]) {
            valMatched = true;
            break;
          }
        }
        isValid = valMatched;
        break;
      }

      case "multi_select": {
        let options = fieldConf.listOfOptions;
        let selectedValues = JSON.parse(fieldValue);
        let valMatched = false;
        for (let i = 0; i < selectedValues.length; i++) {
          valMatched = false;
          for (let index = 0; index < options.length; index++) {
            if (selectedValues[i] == options[index]) {
              valMatched = true;
              break;
            }
          }
          if (!valMatched) {
            isValid = false;
            break;
          }
        }
        isValid = true;
        break;
      }

      case "date": {
        let result = moment(fieldValue, "YYYY/MM/DD", true).isValid();

        if ((isMandatory && !result) || !result) {
          isValid = false;
        } else {
          isValid = true;
        }
        break;
      }
      case "date_time": {
        let result = moment(fieldValue, "YYYY/MM/DD HH:mm:ss", true).isValid();

        if ((isMandatory && !result) || !result) {
          isValid = false;
        } else {
          isValid = true;
        }
        break;
      }
      case "checkbox": {
        if (fieldValue === "true" || fieldValue === "false") {
          isValid = true;
        } else {
          isValid = false;
        }
        break;
      }
    }
    return isValid;
  };

  imports.getHeaders = function () {
    return new Promise(function (resolve, reject) {
      let file = $('#attach_file')[0].files[0];
      let reader = new FileReader();

      reader.onload = function (e) {
        var contents = e.target.result; // Get the file contents
        var header = $.csv.toArrays(contents)[0];
        var parsedDataObjects = $.csv.toObjects(contents);

        resolve(header);
      };

      reader.readAsText(file);
    });
  }

  function storeHeadersAndRowsCSV(file) {
    if (file) {
      let reader = new FileReader();
      reader.onload = function (e) {
        var contents = e.target.result; // Get the file contents

        var header = $.csv.toArrays(contents)[0];
        var parsedDataObjects = $.csv.toObjects(contents);

        imports.TOTAL_ROWS_COUNT = parsedDataObjects.length;
        populateOptions(header);
        $(document).trigger('setVariables', { fileHeaders: header, fileRows: parsedDataObjects });
      };
      reader.readAsText(file);
    }
  };

  function storeHeadersAndRowsXLS(file) {
    if (file) {
      const reader = new FileReader();
      reader.addEventListener("load", (event) => {
      const fileContents = event.target.result;

      const workbook = XLS.read(fileContents, { type: "array" });
      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];
        parsedDataObjects = XLS.utils.sheet_to_json(worksheet);
      let header = XLS.utils.sheet_to_json(worksheet, { header: 1 })[0];

      imports.TOTAL_ROWS_COUNT = parsedDataObjects.length;
      populateOptions(header);
        $(document).trigger('setVariables', { fileHeaders: header, fileRows: parsedDataObjects });
      });
      reader.readAsArrayBuffer(file);
    }
  };

  function createDummyFile() {
    let sections = crm.lead.pageLayoutData.layout.sections;
    let fieldLabelToConf = sections.reduce(function (acc, section) {
      let fieldData = section.fields.map(function (field) {
        return field.label;
      });
      return acc.concat(fieldData);
    }, []);

    // var csvContent = $.csv.fromObjects(fieldLabelToConf, { separator: ',' });
    var csvContent = fieldLabelToConf.join(',');
    var encodedUri = 'data:text/csv;charset=utf-8,' + encodeURIComponent(csvContent);
    let link = $('.samplefile');
    link.attr('href', encodedUri);
    link.attr('download', 'dummy-file.csv');
  }

  function openUploadPage() {
    $("body").addClass("hidden-scroll");
    $("#ImportLeadBulkModel").addClass("open-it");
    $("#ImportLeadPreviewModel").removeClass("open-it");
    createDummyFile();
  }

})(window, document, $, window.crm.lead.imports);



