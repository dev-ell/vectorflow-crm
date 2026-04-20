// exposing namespaces in global scope
window.crm = window.crm || {};
window.crm.lead = window.crm.lead || {};
window.crm.lead.pagination = window.crm.lead.pagination || {};



(function (wd, doc, $, pagination, undefined) {
  const MIN_RECORDS_TO_SHOW = 10;

  let FILE_HEADERS;
  let FILE_ROWS;
  let FIELD_MAPPINGS;;

  $(window).on('showPagination', function (e, v) {
    FIELD_MAPPINGS = v;
    $('#ImportLeadPreviewModel .pagination').remove();
    let lastPage = Math.ceil(crm.lead.imports.TOTAL_ROWS_COUNT / MIN_RECORDS_TO_SHOW);

    let elem = $('#elem2').clone();
    MAX_PAGE = lastPage;

    let shortContent = '';
    for (let i = 1; i <= lastPage; i++) {
      let shortloop = $('#smallerloop2')
      shortloop.find('a').text(i);
      shortContent = shortContent + shortloop.html(); 
    }

    let highLoopContent = $('#highloop2');
    highLoopContent.find('#changePage2').text(lastPage)
    highLoopContent.html()
    var contentToInsert = lastPage <= 7 ? shortContent : highLoopContent.html();
    var firstLi = elem.find("li:first");
    firstLi.after(contentToInsert);

    elem.removeClass('d-none');
    $('#ImportLeadPreviewModel .zc-form-fields').append(elem);
    registerEvents();
    renderTable();
  });

  $(document).on('ready', function () {
    $('.showmodul').on('click', function () {
      let arrayRows = FILE_ROWS;
      let mappings = FIELD_MAPPINGS;
      let values = Object.values(mappings);
      let invert = invertObject(mappings)
      let tempRowsArr = [];

      for (let row of arrayRows) {
        for (let [k, v] of Object.entries(row)) {
          if (values.includes(k)) {
            let vId = invert[k]
            let isnotValid = isNotValidField(vId, v);
            if (isnotValid) {
              tempRowsArr.push(row);
              break;
            }
          }
        }
      }
      FILE_ROWS = tempRowsArr;
      renderTable();
    });

    $('#importButton').on('click', function () {
      $('.zc-close').trigger('click');
      // let file = $('#attach_file')[0].files[0];
      let file = crm.lead.imports.FILE; 

      let formData = new FormData();
      formData.append("file", file)

      let mappings = FIELD_MAPPINGS;

      for (let [k, v] of Object.entries(mappings)) {
        formData.append(`fieldIdToNameMapping[${k}]`, v);
      }

      $("#ImportLeadBulkModel .selected_list [data-tag-id]").each(function (i, e) {
        formData.append('tags', $(e).attr('data-tag-id'));
      });

      let url = '/module/' + moduleId + '/bulk-import';

      crm.ajax(url, 'POST', formData, showSuccessPopup, showFailedPopup, null, false, false);

      function showSuccessPopup(response) {
        $('#Verifiedpayment').addClass('open-it');
      }

      function showFailedPopup(jqXHR, textStatus, errorThrown) {
        $('#Failedpayment').addClass('open-it');
        console.error('AJAX Error: ' + textStatus, errorThrown);
      }
    });
  });

  $(document).on('setVariables', function (ev, value) {
    FILE_HEADERS = value.fileHeaders;
    FILE_ROWS = value.fileRows;
  });

  function isErrorRowsExist(arrayRows, mappings, values) {
    let invert = invertObject(mappings)
    for (let row of arrayRows) {
      for (let [k, v] of Object.entries(row)) {
        if (values.includes(k)) {
          let vId = invert[k]
          if (isNotValidField(vId, v)) {
            return true;
          }
        }
      }
    }
  }

  function renderTable(page = 1) {
    let arrayHeaders = FILE_HEADERS;
    let arrayRows = FILE_ROWS;

    let mappings = FIELD_MAPPINGS;
    if (mappings) {
      let values = Object.values(mappings);

      addTableHeaders(arrayHeaders, mappings, values);
      let rows = getPaginatedRows(arrayRows, page, MIN_RECORDS_TO_SHOW)
      addTableRows(rows, mappings, values);

      if (isErrorRowsExist(arrayRows, mappings, values)) {
        $('#previewErrorBox').removeClass('d-none')
        $('#importButton').addClass('disabled')
      } else {
        $('#previewErrorBox').addClass('d-none')
        $('#importButton').removeClass('disabled')
      }
    }

  }

  $(window).on('pageChangedEventBulkImport', function (ev, data) {
    renderTable(data.currentPage);
  });

  function addTableRows(arrayRows, mappings, values) {
    let invert = invertObject(mappings)
    $('#previewTableBody').html('');
    for (let row of arrayRows) {
      const newRow = $("<tr>");
      for (let [k, v] of Object.entries(row)) {
        if (values.includes(k)) {
          let vId = invert[k]
          let isnotValid = isNotValidField(vId, v);
          if (isnotValid) {
            newRow.append(`<td class="error-mail"><span>${v}</span></td>`)
          } else {
            newRow.append(`<td><span>${v}</span></td>`)
          }
        }
        $('#previewTableBody').append(newRow);
      }
    }
  }

  function isNotValidField(virtualId, fieldValue) {
    let field = getFieldByIdOrVirtualId(virtualId);
    let isMultipleEntriesAllowed = field.fieldConf.isMultipleEntriesAllowed;

    if (isMultipleEntriesAllowed) {
      console.log(isMultipleEntriesAllowed);
      let fieldValueArr = JSON.parse(fieldValue);

      for (let val of fieldValueArr) {
        if (notValid(field, val)) {
          return true;
        }
      }
    } else {
      return notValid(field, fieldValue);
    }
  }

  function notValid(field, fieldValue) {
    switch (field.fieldConf.type) {
      case "single_line": {
        return ((field.isMandatory && fieldValue === "") || fieldValue.length > field.fieldConf.maxLength);
      }

      case "multi_line": {
        return ((field.isMandatory && fieldValue === "") || fieldValue.length > field.fieldConf.maxLength);
      }

      case "url": {
        let reg = new RegExp(field.fieldConf.systemRegex);
        return ((field.isMandatory && fieldValue === "") || fieldValue.length > field.fieldConf.maxLength || !reg.test(fieldValue));
      }

      case "mobile": {
        let systemRegex = field.fieldConf.systemRegex;
        let reg = new RegExp(systemRegex);
        return ((field.isMandatory && fieldValue === "") || !reg.test(fieldValue))
      }

      case "decimal":
      case "currency":
      case "percent":
      case "integer": {
        return ((field.isMandatory && fieldValue === "") || fieldValue.length > field.fieldConf.maxDigits || isNaN(Number(fieldValue)))
      }

      case "email": {
        let systemRegex = field.fieldConf.systemRegex;
        let reg = new RegExp(systemRegex);
        return ((field.isMandatory && fieldValue === "") || !reg.test(fieldValue))
      }

      case "pick_list":
      case "multi_select": {
        return (field.isMandatory && val == null)
      }

      case "date": {
        let result = moment(fieldValue, 'YYYY/MM/DD', true).isValid();
        if ((field.isMandatory && result)) {
          return false;
        } else if (field.isMandatory && fieldValue == "") {
          return true;
        } else if (fieldValue != "" && (result == false)) {
          return true
        }
        break;
      }
      case "date_time": {
        let result = moment(fieldValue, 'YYYY/MM/DD HH:mm:ss', true).isValid();

        if ((field.isMandatory && result)) {
          return false;
        } else if (field.isMandatory && fieldValue == "") {
          return true;
        } else if (fieldValue != "" && (result == false)) {
          return true;
        }
        break;
      }
      case "checkbox": {
        // No action For now
        break;
      }
      case "file_upload": {
        return (field.isMandatory && fieldValue === "")
      }
    }
    return false;
  }

  function invertObject(obj) {
    const invertedObj = {};
    for (const key in obj) {
      if (obj.hasOwnProperty(key)) {
        invertedObj[obj[key]] = key;
      }
    }
    return invertedObj;
  }

  function addTableHeaders(arrayHeaders, mappings, values) {
    const newRow = $("<tr>");

    for (let header of arrayHeaders) {
      if (values.includes(header)) {
        newRow.append(`<th>${header}</th>`)
      }
    }

    $('#previewTableHead').html('');
    $('#previewTableHead').html(newRow);
  }

  function getPaginatedRows(array, currentPage, itemsPerPage) {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const currentPageData = array.slice(startIndex, endIndex);

    return currentPageData

  }

  function registerEvents() {
    $('.nums2').on('click', function (ev) {
      crm.lead.crmCustomPaginationBulk.changePageNum(this);
    });

    $('.first2').on('click', function (ev) {
      crm.lead.crmCustomPaginationBulk.changePageNum(this);
    });

    $('.last2').on('click', function (ev) {
      crm.lead.crmCustomPaginationBulk.changePageNum(this);
    });

    $('.prev-btn2').on('click', function () {
      crm.lead.crmCustomPaginationBulk.changeProxyMinusOne();
    });

    $('.next-btn2').on('click', function () {
      crm.lead.crmCustomPaginationBulk.changeProxyAddOne();
    });
  }

  function getFieldByIdOrVirtualId(fieldId) {
    for (let sectionPosition = 0; sectionPosition < crm.lead.pageLayoutData.layout.sections.length; sectionPosition++) {
      let section = crm.lead.pageLayoutData.layout.sections[sectionPosition];
      for (let fieldPosition = 0; fieldPosition < section.fields.length; fieldPosition++) {
        let field = section.fields[fieldPosition];
        if (field.id == fieldId || field.virtualIdentifier == fieldId) {
          return field;
        }
      }
    }
  }

})(window, document, $, window.crm.lead.pagination);
