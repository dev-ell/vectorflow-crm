window.crm = window.crm || {};
window.crm.convert = window.crm.convert || {};

(function (wd, doc, $, convert, undefined) {

  let GET_PAGE_LAYOUT_DATA_URL = "/module/moduleId/layout/layoutId";
  let pageLayoutData;

  if ($(".custom-new-select-3").length > 0) {
    $(".custom-new-select-3").SumoSelect({
      search: true,
      searchText: "Type here.",
    });
  }

  $(doc).ready(function () {

  });

  $(doc).on('click', '#ConvertLead .zc-popup-close, #ConvertLead .closepop', function () {
    $('#ConvertLead').removeClass('open-it');
  });

  $(doc).on('change', '.converttoselect', function () {
    let targetModuleIdSelected = $('.converttoselect').val();
    let docId = leadId;
    let url = "/module/" + moduleId + "/get-layout-of-target-module/" + targetModuleIdSelected + "?docId=" + docId;
    $.ajax({
      url: url,
      type: "GET"
    })
      .success(function (data) {
        $("#target-module-form-wrapper").html(data);
        if ($(".custom-new-select-3").length > 0) {
          $(".custom-new-select-3").SumoSelect({
            search: true,
            searchText: "Type here.",
          });
        }
        $.ajax({
          url: GET_PAGE_LAYOUT_DATA_URL.replace("moduleId", targetModuleIdSelected).replace("layoutId", layoutId),
          type: "GET",
          contentType: "application/json",
        }).success(function (result) {
          pageLayoutData = result;
        }).error(function (error) {
          crm.showErrorMsg("Some error occured. Refresh and try again.")
        });
      })
  });

  $(doc).on('click', '.convertbtnmsg', function () {
    let targetModuleIdSelected = $('.converttoselect').val();
    if (targetModuleIdSelected == '') {
      crm.showErrorMsg("Select a module to convert!");
      return;
    }
    convertDocument(targetModuleIdSelected);
  });

  function convertDocument(moduleId) {

    let isvalidData = true;
    $("#target-module-form-wrapper .zc-popup-form .field-input").each(function () {
      let inputDiv = $(this);
      if (!validateDocumentData(inputDiv)) {
        isvalidData = false;
      }
    });

    if (!isvalidData) {
      return;
    }

    let data = {};

    let inputFields = $('#target-module-form-wrapper input.form-control, input.url-file, .custom-new-select, input[type=checkbox]')
      .not('.array-section input.form-control .field-url') // Exclude inputs within '.array-section'
      .filter(function () {
        if (($(this).hasClass('custom-new-select'))) {
          return $(this).val() !== null && $(this).val().length !== 0; // Filter out empty values
        } else {
          return $(this).val().trim() !== ''; // Filter out empty values
        }
      }).filter(function () {
        return !$(this).parents('.d-flex.mailbox').hasClass('module-field')
      });

    let totalSections = $('.array-section[data-section-id]');

    let sectionData = [];
    totalSections.each(function () {
      let tempObj = {};
      let fieldDiv = $(this).find('.field-input');
      tempObj.sectionUniqueId = 'section_' + Date.now();

      fieldDiv.each(function (index) {
        let virtualIdentifier = $(this).data('virtual-identifier');
        let fieldId = $(this).data('id');
        let sectionId = $(this).data('section-id');

        let fieldObj = getFieldFromPageLayoutDataByFieldId(fieldId);
        let fieldType = fieldObj.fieldConf.type

        let fieldValue = $(this).find(':input.form-control, :input.url-file, .custom-new-select, input[type=checkbox]').filter(function () {
          return $(this).val() !== '';
        });

        tempObj.sectionId = sectionId;
        if (fieldValue.length == 1) {
          tempObj[virtualIdentifier] = fieldValue.val();
        }

        if (fieldType == 'checkbox') {
          fieldValue = $(this).find(' input[type=checkbox]').is(':checked');
          tempObj[virtualIdentifier] = fieldValue;
        }

        if (fieldValue.length > 1) {
          let arr = [];
          fieldValue.each(function () {
            let val = $(this).val();
            arr.push(val)
          });
          tempObj[virtualIdentifier] = arr;
        }
      })

      sectionData.push(tempObj);
    });

    let layout = pageLayoutData.layout;
    let layoutSections = layout.sections;

    let sectionFieldsObj = layoutSections.reduce((obj, section) => {
      if (section.sectionConf.isMultipleEntriesAllowed) {
        section.fields.forEach((field) => {
          obj[field.id] = true;
        })
      } else {
        section.fields.forEach((field) => {
          obj[field.id] = false;
        })
      }
      return obj;
    }, {});

    inputFields.each(function () {
      let parentElem = $(this).parents('[data-id]');
      let fieldId = parentElem.data('id');
      if (!sectionFieldsObj[fieldId]) {

        let fieldValue = $(this).val()
        let fieldObj = getFieldFromPageLayoutDataByFieldId(fieldId);

        if (fieldObj) {
          if (fieldObj.fieldConf.type === 'checkbox') {
            fieldValue = $(this).is(':checked');
          }
          getDataFromDivAndAddToDataMap(parentElem, fieldId, data, fieldValue);
        }
      }
    });

    let moduleAssociations = [];

    $('#target-module-form-wrapper .mobilenosearch').each(function () {
      let sectionModuleId = $(this).find('input').attr('data-module-id');
      let docId = $(this).find('input').attr('data-doc-id');
      if (docId != "") {
        moduleAssociations.push({ moduleId: sectionModuleId, docId: docId });
      }
    });

    if (sectionData.length == 0 && Object.keys(data).length == 0 && moduleAssociations.length == 0) {
      crm.showErrorMsg('Add atleast one field to save!');
      return;
    }

    let requestObj = {
      type: "generic",
      moduleId: moduleId,
      data: data,
      sectionData: sectionData,
      moduleAssociations: moduleAssociations
    };
    let url = "/api/data/v1/modules/" + moduleId;
    let methodType = "POST";

    $.ajax({
      url: url,
      type: methodType,
      contentType: "application/json",
      data: JSON.stringify(requestObj),
      xhrFields: { withCredentials: true }
    }).success(function (result) {
      crm.showSuccessMsg("Document converted successfully.");
      setTimeout(function () {
        window.location.href = "/module/" + moduleId + "/" + result[0].id;
      }, 4000);
    }).error(function (xhr, status, err) {
      if (xhr.status === 409) {
        let documents = xhr.responseJSON

        for (let [fieldId, fieldValue] of Object.entries(data)) {
          let fieldObj = getFieldByIdOrVirtualId(fieldId);

          for (let document of documents) {
            if (fieldValue === document.data[fieldId]) {
              let link = `/module/${document.moduleId}/${document.id}/pipelineHistoryTab/`
              let moduleName = $('.module-label').data('module-label');

              if (fieldObj.isUnique) {
                $(`[data-virtual-identifier=${fieldId}]`).addClass('error-msg').find('span.error-text').removeAttr('style').removeClass('d-none').html(`A &nbsp<a target="_blank" href='${link}'>${moduleName}</a>&nbsp with this ${fieldObj.label} exists already.`)
              }
            }
          }
        }
      } else {
        crm.showErrorMsg("Some error occured while converting!");
      }
    });

    function getDataFromDivAndAddToDataMap(fieldDiv, fieldId, data, fieldValue = '') {
      let field = getFieldFromPageLayoutDataByFieldId(fieldId);
      if (field) {
        let fieldType = field.fieldConf.type;

        let fieldDataKey = field.virtualIdentifier;
        if (!fieldValue) {
          fieldValue = getFieldDataFromDiv(fieldType, fieldDiv);
        }

        if (data[fieldDataKey] && Array.isArray(data[fieldDataKey])) {
          data[fieldDataKey].push(fieldValue);

        } else if (data[fieldDataKey]) {
          let existingValue = data[fieldDataKey];
          data[fieldDataKey] = [];
          data[fieldDataKey].push(existingValue);
          data[fieldDataKey].push(fieldValue);

        } else if (fieldValue && fieldValue != '') {
          data[fieldDataKey] = fieldValue;
        }
      }
    };

  };

  function getFieldDataFromDiv(fieldType, fieldDiv) {
    if (fieldType === "checkbox") {
      return $(fieldDiv).find("input").is(":checked");
    }

    if (fieldType === "date" || fieldType === "date_time") {
      let dateVal = $(fieldDiv).find("input").val();
      if (dateVal != "") {
        return new Date(dateVal);
      }
      return dateVal;
    }

    if (
      fieldType === "mobile" ||
      fieldType === "integer" ||
      fieldType === "currency" ||
      fieldType === "decimal" ||
      fieldType === "percent"
    ) {
      let number = $(fieldDiv).find("input").val();
      return +number;
    }

    if (fieldType === "pick_list" || fieldType === "multi_select") {
      return $(fieldDiv).find(".custom-new-select").val();
    }

    if (fieldType === "multi_line") {
      return $(fieldDiv).find("input").val();
    }

    if (fieldType === "file_upload") {
      let fieldId = $(fieldDiv).attr('data-id');
      return $(fieldDiv).find('input#lead-file-upload-field-url-' + fieldId).val();
    }

    return $(fieldDiv).find("input").val();
  };

  function getFieldFromPageLayoutDataByFieldId(fieldId) {
    for (let sectionPosition = 0; sectionPosition < pageLayoutData.layout.sections.length; sectionPosition++) {
      let section = pageLayoutData.layout.sections[sectionPosition];
      for (let fieldPosition = 0; fieldPosition < section.fields.length; fieldPosition++) {
        let field = section.fields[fieldPosition];
        if (field.id == fieldId) {
          return field;
        }
      }
    }
  }

  function enableErrorBoxOnInputDiv(inputDiv) {
    $(inputDiv).addClass('error-msg');
    $(inputDiv).find(".error-text").removeClass("d-none");
  };

  function disableErrorBoxOnInputDiv(inputDiv) {
    $(inputDiv).removeClass('error-msg');
    $(inputDiv).find(".error-text").addClass("d-none");
  };

  function validateDocumentData(fieldInputDiv) {
    let isValid = true;
    let fieldId = $(fieldInputDiv).attr("data-id");
    let field = getFieldFromPageLayoutDataByFieldId(fieldId);

    if (field) {
      let fieldType = field.fieldConf.type;

      switch (fieldType) {
        case "single_line":
        case "multi_line": {
          let value = $(fieldInputDiv).find("input").val();
          if (
            (field.isMandatory && value === "") ||
            value.length > field.fieldConf.maxLength
          ) {
            isValid = false;
            enableErrorBoxOnInputDiv(fieldInputDiv);
          } else {
            disableErrorBoxOnInputDiv(fieldInputDiv);
          }
          break;
        }


        case "url": {
          let value = $(fieldInputDiv).find("input").val();
          let reg = new RegExp(field.fieldConf.systemRegex);

          if (
            (field.isMandatory && value === "") ||
            value.length > field.fieldConf.maxLength ||
            !reg.test(value)
          ) {
            isValid = false;
            enableErrorBoxOnInputDiv(fieldInputDiv);
          } else {
            disableErrorBoxOnInputDiv(fieldInputDiv);
          }
          break;
        }

        case "mobile":
        case "email": {
          let value = $(fieldInputDiv).find("input").val();
          let systemRegex = field.fieldConf.systemRegex;
          let reg = new RegExp(systemRegex);

          if ((field.isMandatory && value === "") || !reg.test(value)) {
            isValid = false;
            enableErrorBoxOnInputDiv(fieldInputDiv);
          } else {
            disableErrorBoxOnInputDiv(fieldInputDiv);
          }
          break;
        }

        case "decimal":
        case "currency":
        case "percent":
        case "integer": {
          let value = $(fieldInputDiv).find("input").val();
          if (
            (field.isMandatory && value === "") ||
            value.length > field.fieldConf.maxDigits ||
            isNaN(Number(value))
          ) {
            isValid = false;
            enableErrorBoxOnInputDiv(fieldInputDiv);
          } else {
            disableErrorBoxOnInputDiv(fieldInputDiv);
          }
          break;
        }

        case "pick_list":
        case "multi_select": {
          let val = $(fieldInputDiv).find('select').val();

          if (field.isMandatory && val == null) {
            isValid = false;
            enableErrorBoxOnInputDiv(fieldInputDiv);
          } else {
            disableErrorBoxOnInputDiv(fieldInputDiv);
          }
          break;
        }

        case "date": {
          let dateVal = $(fieldInputDiv).find("input").val();
          dateVal = dateVal.trim();
          let result = moment(dateVal, 'YYYY/MM/DD', true).isValid();

          if ((field.isMandatory && result)) {
            disableErrorBoxOnInputDiv(fieldInputDiv);
          } else if (dateVal == "") {
            disableErrorBoxOnInputDiv(fieldInputDiv);
          } else if (dateVal != "" && (!result)) {
            isValid = false;
            enableErrorBoxOnInputDiv(fieldInputDiv);
          }
          break;
        }
        case "date_time": {
          let dateVal = $(fieldInputDiv).find("input").val();
          dateVal = dateVal.trim();
          let result = moment(dateVal, 'YYYY/MM/DD HH:mm:ss', true).isValid();

          if ((field.isMandatory && result)) {
            disableErrorBoxOnInputDiv(fieldInputDiv);
          } else if (dateVal == "") {
            disableErrorBoxOnInputDiv(fieldInputDiv);
          } else if (dateVal != "" && (!result)) {
            isValid = false;
            enableErrorBoxOnInputDiv(fieldInputDiv);
          }
          break;
        }
        case "checkbox": {
          // No action For now
          break;
        }
        case "file_upload": {
          let value = $(fieldInputDiv).find('input#lead-file-upload-field-url-' + fieldId).val();
          if (field.isMandatory && value === "") {
            isValid = false;
            enableErrorBoxOnInputDiv(fieldInputDiv);
          } else {
            disableErrorBoxOnInputDiv(fieldInputDiv);
          }
          break;
        }
      }
    }
    return isValid;
  };


  $("#target-module-select-dropdown").on('change', function () {
    let targetModuleIdSelected = $(this).val();
    let documentIdsToConvert = []; // Create an array to store the document ids

    // Iterate through each <tr> element in the table
    $('.massconverttable tr.tdrow-conversion').each(function () {
      let id = $(this).attr('data-document-id'); // Get the value of the attribute

      // Check if the attribute exists
      if (id !== undefined) {
        documentIdsToConvert.push(id); // Add it to the list
      }
    });

    let data = {
      sourceModuleId: sourceModuleId,
      targetModuleId: targetModuleIdSelected,
      documentIdsToConvert: documentIdsToConvert
    };
    let url = "/module/" + sourceModuleId + "/mass-convert/change-target-module";
    $.ajax({
      url: url,
      type: "POST",
      contentType: "application/json",
      data: JSON.stringify(data),
    })
      .success(function (data) {
        $("#mass-conversion-tabele-wrapper-div").html(data);
        setTimeout(function () {
          if ($(".custom-new-select-3").length > 0) {
            $(".custom-new-select-3").SumoSelect({
              search: true,
              searchText: "Type here.",
            });
          }
        }, 1000);
      })
      .error(function (a, b, c) {
        crm.showErrorMsg("Some error occured");
      })
  });

  //on clicking convert button on mass conversion
  $(doc).on('click','#convert-multiple-docs', function () {

    let targetModuleIdSelected = $("#target-module-select-dropdown").val();
    $.ajax({
      url: GET_PAGE_LAYOUT_DATA_URL.replace("moduleId", targetModuleIdSelected).replace("layoutId", layoutId),
      type: "GET",
      contentType: "application/json",
    }).success(function (result) {
      pageLayoutData = result;
      let listOfDocumentsToCreate = [];
      let allRecordsValid = true;
      $('tbody tr.tdrow-conversion').each(function (trIndex, record) {
        let data = {};
        let isValidRecord = true;
        $(this).find('.field-div-check').each(function (tdIndex, fieldDiv) {
          if (!validateDocumentData(fieldDiv)) {
            isValidRecord = false;
            allRecordsValid = false;
          }
        });
        if (isValidRecord) {
          $(this).find('.field-div-check').each(function (tdIndex, fieldDiv) {
            let fieldId = $(fieldDiv).attr('data-id');
            let fieldObj = getFieldFromPageLayoutDataByFieldId(fieldId);
            if (fieldObj.fieldConf.type == "checkbox" || fieldObj.fieldConf.type == "multi_select" || fieldObj.fieldConf.type == "pick_list") {
              data[fieldObj.virtualIdentifier] = getFieldDataFromDiv(fieldObj.fieldConf.type, fieldDiv);
            } else {
              if (fieldObj.fieldConf.isMultipleEntriesAllowed) {
                if (data[fieldObj.virtualIdentifier] == undefined || data[fieldObj.virtualIdentifier] == null) {
                  data[fieldObj.virtualIdentifier] = [];
                }
                data[fieldObj.virtualIdentifier].push(getFieldDataFromDiv(fieldObj.fieldConf.type, fieldDiv));
              } else {
                data[fieldObj.virtualIdentifier] = getFieldDataFromDiv(fieldObj.fieldConf.type, fieldDiv);
              }
            }
          });
          let docObj = {
            moduleId: targetModuleIdSelected, type: "generic", data: data, sectionData: [],
            moduleAssociations: []
          };
          listOfDocumentsToCreate.push(docObj);
        }
      });

      if (!allRecordsValid) {
        return;
      }

      let url = "/api/data/v1/modules/" + targetModuleIdSelected + "/mass-convert";
      let methodType = "POST";
      $.ajax({
        url: url,
        type: methodType,
        data: JSON.stringify(listOfDocumentsToCreate),
        contentType: "application/json",
      })
        .success(function () {
          crm.showSuccessMsg(listOfDocumentsToCreate.length + " documents converted successfully");
          setTimeout(function () {
            location.href = "/module/" + targetModuleIdSelected;
          }, 1000);
        });
    }).error(function (error) {
      crm.showErrorMsg("Some error occured. Refresh and try again.")
    });
  });

})(window, document, $, window.crm.convert);