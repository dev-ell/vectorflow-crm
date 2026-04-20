// exposing namespaces in global scope
window.crm = window.crm || {};
window.crm.dependencies = window.crm.dependencies || {};

// IIFE
(function (wd, doc, $, dependencies, undefined) {

  $(doc).ready(function () {
    crm.initialiseSumoSelectDropdown();
  });

  $(doc).on('click', '#create-new-dependency-button', function () {
    $("#NewDependencies").addClass('open-it');
  });

  $(doc).on('click', '.zc-close, .closepop', () => {
    $(this).parents('.overlay-custom-class').removeClass('open-it');
  });

  //On changing form in new dependency popup
  $(doc).on('change', '#NewDependencies .new-dependency-form-select', function () {
    let layoutIdSelected = $('#NewDependencies .new-dependency-form-select').val();
    let parentFieldDropdown = $('#NewDependencies .new-dependency-parent-field-select');
    $(parentFieldDropdown).html('');
    $(parentFieldDropdown)[0].sumo.reload();
    $(parentFieldDropdown).append(`<option value="-1" class='d-none'>None</option>`);
    $(parentFieldDropdown)[0].sumo.selectItem("-1");
    let childFieldDropdown = $('#NewDependencies .new-dependency-child-field-select');
    $(childFieldDropdown).html('');
    $(childFieldDropdown)[0].sumo.reload();
    $(childFieldDropdown).append(`<option value="-1" class='d-none'>None</option>`);
    $(childFieldDropdown)[0].sumo.selectItem("-1");
    crm.initialiseSumoSelectDropdown();
    layoutIdToFieldsMap[layoutIdSelected].forEach(field => {
      if (field.fieldConf.type == 'pick_list' || field.fieldConf.type == 'multi_select' || field.fieldConf.type == 'checkbox') {
        $(parentFieldDropdown)[0].sumo.add(field.id, field.label);
      }
    });
    layoutIdToFieldsMap[layoutIdSelected].forEach(field => {
      if (field.fieldConf.type == 'pick_list' || field.fieldConf.type == 'multi_select') {
        $(childFieldDropdown)[0].sumo.add(field.id, field.label);
      }
    });
  });

  //on clicking continue in new dependency panel
  $(doc).on('click', '#new-dependency-continue-button', function () {
    let layoutIdSelected = $('#NewDependencies .new-dependency-form-select').val();
    let parentFieldId = $('#NewDependencies .new-dependency-parent-field-select').val();
    let childFieldId = $('#NewDependencies .new-dependency-child-field-select').val();
    if (layoutIdSelected == -1) {
      crm.showErrorMsg("Select layout to continue.");
      return;
    }
    if (parentFieldId == -1) {
      crm.showErrorMsg("Select parent field to continue.");
      return;
    }
    if (childFieldId == -1) {
      crm.showErrorMsg("Select child field to continue.");
      return;
    }
    if (childFieldId == parentFieldId) {
      crm.showErrorMsg("Parent and Child field cannot be same.");
      return;
    }

    let url = "/api/v1/field-dependencies?childFieldId=" + childFieldId + "&parentFieldId=" + parentFieldId + "&layoutId=" + layoutIdSelected;

    crm.ajaxRequest(url, 'GET', {}, onSuccess, onError)

    function onSuccess(result, status, xhr) {
      if (crm.nonNull(result) && result !== "") {
        crm.showErrorMsg("Could not create field dependency as a reverse field dependency already exists.");
      } else {
        crm.ajaxRequest("/api/v1/field-dependencies?childFieldId=" + childFieldId + "&layoutId=" + layoutIdSelected, 'GET', {}, onAjaxSucces, onAjaxError)

        function onAjaxSucces(result, status, xhr) {
          if (crm.nonNull(result) && result !== "") {
            crm.showErrorMsg("Parent field for this child field already exists in the form");
          } else {
            location.href = "/settings/module/" + selectedModuleId + "/field-dependency/create?layoutId=" + layoutIdSelected + "&parentField=" + parentFieldId + "&childField=" + childFieldId;
          }
        }
        function onAjaxError(error) {
          crm.showErrorMsg("Some error occured. Please refresh and try again.")
        }
      }
    };
    function onError() {
      crm.showErrorMsg("Some error occured. Please refresh and try again.")
    };

  });

  //Add new Dependency button click
  $(doc).on('click', '.add-new-dependency-button', function () {
    let parentFieldValue = $(this).siblings('.parent-field-li').find('.parent-field-select').val();
    if (parentFieldValue == "null") {
      crm.showErrorMsg("Select parent field value to add a dependency.");
      return;
    }
    let childFieldValues = $(this).siblings('.child-field-li').find('.child-field-select').val();
    if (childFieldValues == null) {
      crm.showErrorMsg("Select atleast one child field value to add a dependency.");
      return;
    }
    let clonedTr = $(this).parents('.crm-main-wrapper').find('.row-to-clone-field-dependency-add').clone().removeClass('d-none').removeClass('row-to-clone-field-dependency-add');
    $(clonedTr).find('.layout-name span a').text(parentFieldValue);
    $(clonedTr).find('.morecitywrap ul').html('');
    for (let index = 0; index < childFieldValues.length; index++) {
      let cloneLi = $(this).parents('.crm-main-wrapper').find('.row-to-clone-field-dependency-add').find('.morecitywrap ul li').clone();
      if (index == childFieldValues.length - 1) {
        $(cloneLi).text(childFieldValues[index]);
      } else {
        $(cloneLi).text(childFieldValues[index] + ", ");
      }
      $(clonedTr).find('.morecitywrap ul').append(cloneLi);
    }
    $(this).parents('.crm-main-wrapper').find('.row-to-clone-field-dependency-add').parents('tbody').append(clonedTr);
    $(this).siblings('.child-field-li').find('.child-field-select')[0].sumo.unSelectAll();
    $(this).siblings('.parent-field-li').find('.parent-field-select')[0].sumo.unSelectAll();
    $(this).siblings('.parent-field-li').find('.parent-field-select')[0].sumo.selectItem('null');
  });

  $(doc).on('click', '.dependencytable a.zc-remove-delate[data-tooltip="Delete"]', function () {
    $(this).parents('tr').remove();
  });

  $(doc).on('click', '.successclkjs', function () {
    let isCreateOperation = $(this).attr('data-popup-id') == 'CreateNewFieldDependency';
    let fieldDependencyObj = getFieldDependencyObject($(this));
    let url = "/api/v1/field-dependencies";
    let methodType = "POST";
    if (!isCreateOperation) {
      fieldDependencyObj['id'] = $(this).parents('.crm-main-wrapper').find('input.dependency-id-for-dependency').val();
      methodType = "PUT";
    }

    crm.ajaxRequestJSON(url, methodType, JSON.stringify(fieldDependencyObj), onSuccess, onError);

    function onSuccess(result, status, xhr) {
      crm.showSuccessMsg("Field dependency " + (isCreateOperation ? "created" : "edited") + " successfully.");
      setTimeout(function () {
        let moduleId = $("#selected-module-id-create-field-dependency-page").attr("value");
        window.location.href = "/settings/module/" + moduleId + "/field-dependencies";
      }, 1000);
    };

    function onError() {
      crm.showErrorMsg("Some error occurred while " + (isCreateOperation ? "creating" : "updating") + " field dependency. Please refresh and try again.");
    };

  });

  $(doc).on('change', '.dependency-status-input', function () {
    let newStatus = $(this).is(":checked");
    let dependencyId = $(this).parents('tr').attr('data-dependency-id');
    let url = "/api/v1/field-dependencies";
    let methodType = "PUT";
    let fieldDependencyObj = { id: dependencyId, status: newStatus };

    crm.ajaxRequestJSON(url, methodType, JSON.stringify(fieldDependencyObj), onSuccess, onError);

    function onSuccess(result, status, xhr) {
      crm.showSuccessMsg("Status updated successfully.")
    };

    function onError() {
      $(this).prop('checked', !newStatus);
      crm.showErrorMsg("Some error occured while updating status for field dependency.");
    };
  });

  $(doc).on('click', '.editcitystatejs', function () {
    let parentValueForDependency = $(this).parents('tr').find('.layout-name span a').text();
    crm.initialiseSumoSelectDropdown();
    $(this).parents('tr').find('.overlaycolbox').removeClass('d-none');
    $(this).parents('tr').find('.overlaycolbox .edit-dependency-parent')[0].sumo.unSelectAll();
    $(this).parents('tr').find('.overlaycolbox .edit-dependency-parent')[0].sumo.selectItem(parentValueForDependency);
    let childFieldDropdown = $(this).parents('tr').find('.overlaycolbox .edit-dependency-child');
    $(childFieldDropdown)[0].sumo.unSelectAll();
    $(this).parents('tr').find('.morecitywrap ul li').each(function () {
      $(childFieldDropdown)[0].sumo.selectItem($(this).text().trim().replace(/,/g, ''));
    });
  });

  $(doc).on('click', '.hideoverlaytdjs', function () {
    $(this).parents('tr').find('.overlaycolbox').addClass('d-none');
    let newParentField = $(this).parents('td').find('.edit-dependency-parent').val();
    let nweChildFields = $(this).parents('td').find('.edit-dependency-child').val();
    $(this).parents('tr').find('.layout-name span a').text(newParentField);
    $(this).parents('tr').find('.morecitywrap ul').html('');
    for (let index = 0; index < nweChildFields.length; index++) {
      let cloneLi = $(this).parents('.crm-main-wrapper').find('.row-to-clone-field-dependency-add').find('.morecitywrap ul li').clone();
      $(cloneLi).text(nweChildFields[index] + ", ");
      if (index == nweChildFields.length - 1) {
        $(cloneLi).text(nweChildFields[index]);
      }
      $(this).parents('tr').find('.morecitywrap ul').append(cloneLi);
    }
  });

  $("#FilterFieldDependenciesModel").on('click', '.filter-dependencies-continue', function () {
    let filters = getFiltersForDependencies();
    $("table.dependencylisttable tbody tr").each(function () {
      $(this).removeClass('d-none');
    });
    let filteredTable = $("table.dependencylisttable").clone();

    for (let index = 0; index < filters.length; index++) {
      let attributeName = "data-" + filters[index].field + "-id";
      let operator = filters[index].operator;
      let dataValue = filters[index].value;

      filteredTable.find('tbody tr').each(function () {
        let tr = $(this);
        let td = tr.find("td[" + attributeName + "='" + dataValue + "']");
        if ((operator === "EQ" && td.length === 0) || (operator === "NEQ" && td.length > 0)) {
          tr.addClass('d-none');
        }
      });
    }

    // After all filters have been applied, remove 'd-none' class from rows that satisfy all conditions.
    filteredTable.find('tbody tr:not(.d-none)').removeClass('d-none');

    // Replace the original table with the filtered one
    $("table.dependencylisttable").replaceWith(filteredTable);

    $("#FilterFieldDependenciesModel").removeClass('open-it');
  });

  $("li.filter-dependencies").on('click', function () {
    $("#FilterFieldDependenciesModel").addClass('open-it');
  });

  function getFiltersForDependencies() {
    const filters = [];
    const fieldNames = ["layout", "parent-field", "child-field"];

    fieldNames.forEach(fieldName => {
      const checkbox = $(`#FilterFieldDependenciesModel .filters-info ul li input#checkbox-${fieldName}-option`);
      const operation = checkbox.parents('li').find('.operationType').val();
      const fieldVal = checkbox.parents('li').find('.sumoselect-period .custom-new-select').val();

      if (checkbox.is(":checked") && operation !== "-1" && fieldVal !== "-1") {
        filters.push({
          field: fieldName,
          operator: operation,
          value: fieldVal
        });
      }
    });

    return filters;
  }

  function getFieldDependencyObject(currentElement) {
    let layoutId = $(currentElement).parents('.crm-main-wrapper').find('input.layout-id-for-dependency').val();
    let parentFieldId = $(currentElement).parents('.crm-main-wrapper').find('input.parent-field-id-for-dependency').val();
    let childFieldId = $(currentElement).parents('.crm-main-wrapper').find('input.child-field-id-for-dependency').val();
    let fieldDependencyConf = [];
    let dependencyConfMap = new Map();
    let dependencyRows = $(currentElement).parents('.crm-main-wrapper').find('.dependencytable tbody tr:visible');
    for (let index = 0; index < dependencyRows.length; index++) {
      let parentFieldValue = $($(dependencyRows)[index]).find('.layout-name span a').text();
      let childFieldValues = [];
      $($(dependencyRows)[index]).find('.morecitywrap ul li').each(function () {
        childFieldValues.push($(this).text().replace(/[,\s]/g, ''));
      });
      if (dependencyConfMap.has(parentFieldValue)) {
        let previousChildValues = dependencyConfMap.get(parentFieldValue);
        for (const value of previousChildValues) {
          if (!childFieldValues.includes(value)) {
            childFieldValues.push(value);
          }
        }
      }
      dependencyConfMap.set(parentFieldValue, childFieldValues);
    }
    dependencyConfMap.forEach((value, key) => {
      fieldDependencyConf.push({ parentFieldValue: key, childFieldValues: value });
    });
    if (fieldDependencyConf.length == 0) {
      crm.showErrorMsg("Add atleast one field dependency to save.");
      return;
    }
    let fieldDependencyObj = {
      layoutId: parseInt(layoutId),
      parentFieldId: parseInt(parentFieldId),
      childFieldId: parseInt(childFieldId),
      fieldDependencyConf: fieldDependencyConf
    };
    return fieldDependencyObj;
  }


  dependencies.updateCHildFieldDivForPickListParentField = function (fieldDependency, parentField, childField, parentFieldElement, formELement) {
    let parentFieldValue = $(parentFieldElement).val();
    let childFieldDiv = $(formELement).find(".dependency-type-field[data-field-id='" + childField.id + "']");
    $(childFieldDiv).html('');
    crm.initialiseSumoSelectDropdown();
    $(childFieldDiv)[0].sumo.reload();
    $(childFieldDiv).append(`<option value="null" class='d-none'>Select ${childField.label}</option>`);
    if (fieldDependency.fieldDependencyConf) {
      fieldDependency.fieldDependencyConf.forEach(conf => {
        if (conf.parentFieldValue == parentFieldValue) {
          conf.childFieldValues.forEach(childValue => {
            $(childFieldDiv)[0].sumo.add(childValue, childValue);
          });
        }
      });
    }
  }


  dependencies.updateCHildFieldDivForCheckboxParentField = function (fieldDependency, parentField, childField, parentFieldElement, formELement) {
    let parentFieldValue = $(parentFieldElement).is(":checked");
    let parentFieldValueAsBoolean = crm.util.toBoolean(parentFieldValue);
    let childFieldDiv = $(formELement).find(".dependency-type-field[data-field-id='" + childField.id + "']");
    $(childFieldDiv).html('');
    crm.initialiseSumoSelectDropdown();
    $(childFieldDiv)[0].sumo.reload();
    $(childFieldDiv).append(`<option value="null" class='d-none'>Select ${childField.label}</option>`);
    if (fieldDependency.fieldDependencyConf) {
      fieldDependency.fieldDependencyConf.forEach(conf => {
        if (conf.parentFieldValue.toLowerCase() === "true" == parentFieldValueAsBoolean) {
          conf.childFieldValues.forEach(childValue => {
            $(childFieldDiv)[0].sumo.add(childValue, childValue);
          });
        }
      });
    }
  }

  dependencies.updateCHildFieldDivForMultiSelectParentField = function (fieldDependency, parentField, childField, parentFieldElement, formELement) {
    let parentFieldValue = $(parentFieldElement).val();
    let childFieldDiv = $(formELement).find(".dependency-type-field[data-field-id='" + childField.id + "']");
    $(childFieldDiv).html('');
    crm.initialiseSumoSelectDropdown();
    $(childFieldDiv)[0].sumo.reload();
    $(childFieldDiv).append(`<option value="null" class='d-none'>Select ${childField.label}</option>`);
    let optionsToAppendInDropdown = new Set();
    if (crm.nonNull(parentFieldValue) && parentFieldValue.length > 0) {
      parentFieldValue.forEach(val => {
        if (fieldDependency.fieldDependencyConf) {
          fieldDependency.fieldDependencyConf.forEach(conf => {
            if (conf.parentFieldValue == val) {
              conf.childFieldValues.forEach(childValue => {
                optionsToAppendInDropdown.add(childValue);
              });
            }
          });
        }
      });
    }
    optionsToAppendInDropdown.forEach(option => {
      $(childFieldDiv)[0].sumo.add(option, option);
    });
  }

  dependencies.checkIfFieldHasADependency = function (fieldId) {
    for (let index = 0; index < fieldDependencies.length; index++) {
      if (fieldDependencies[index].parentFieldId == fieldId) {
        return fieldDependencies[index];
      }
    }
    return null;
  }


})(window, document, $, window.crm.dependencies);