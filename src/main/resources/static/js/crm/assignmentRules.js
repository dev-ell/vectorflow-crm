// exposing namespaces in global scope
window.crm = window.crm || {};
window.crm.assignmentRule = window.crm.assignmentRule || {};

// IIFE
(function (wd, doc, $, assignmentRule, undefined) {

  let newAssignmentRuleLabel;
  let newAssignmentRuleDescription;
  let editedAssignmentRuleLabel = undefined;
  let editedAssignmentRuleDescription = undefined;
  let editedAssignmentRule;

  $(doc).ready(function () {
    crm.initialiseSumoSelectDropdown();
  });

  $(doc).on('click', '.zc-close, .closepop', () => {
    $(this).parents('.overlay-custom-class').removeClass('open-it');
  });

  $(doc).on('change', ".apply-rule-record-criteria", function(){
    if ($(this).parents('.rulecustomebox').find(".apply-rule-record-criteria:checked").attr('data-apply-rule-record-type') == "allRecord") {
      $(this).parents('.rulecustomebox').find(".recordmatch").addClass("d-none");
    } else {
      $(this).parents('.rulecustomebox').find(".recordmatch").removeClass("d-none");
    }
  });

  // Remove condition in criteria list
  $(doc).on('click', '.zc-remove-btn', function () {
    let removedField = $(this).closest('li.sharingfields');
    let outerElement = $(this).parents(".saringruledatapt")
    removedField.remove();

    showHideRemoveButton(outerElement);
    showHideAddButton(outerElement);
    // Update data-share-count of remaining fields
    $(outerElement).find('.clonesharingjs li.sharingfields').each(function (index) {
      let currentCount = index + 1;
      $(this).attr('data-share-count', currentCount);
    });

    $('.vector-tootip1').remove();
  });

  $(doc).on('change', 'input[name="drb"]', function () {
    // Hide all the data divs
    $(this).parents('.rulecustomebox').find('.commansticksdata').addClass('d-none');

    // Get the value of the selected radio button
    let selectedValue = $(this).parents('.rulecustomebox').find('input[name="drb"]:checked').val();

    // Show the corresponding data div based on the selected value
    $(this).parents('.rulecustomebox').find('.' + selectedValue.toLowerCase() + 'data').removeClass('d-none');
  });

  //On selecting field in criteria
  $(doc).on('change', ".criteria-field-select", function () {
    if ($(event.currentTarget).parents('.SumoSelect').find('.custom-new-select').hasClass('criteria-field-select')) {
      let selectedFieldVirtualIdentifier = $(this).val();
      $(this).parents('li').find('div.orandgroup').html('');
      populateCriteriaOperatorsByField(selectedFieldVirtualIdentifier, $(this), undefined);
    }
  });

  //On selecting operator in criteria
  $(doc).on('change', '.criteria-operator-select', function () {
    if ($(event.currentTarget).parents('.SumoSelect').find('.custom-new-select').hasClass('criteria-operator-select')) {
      let selectedOperator = $(this).val();
      let selectedFieldVirtualIdentifier = $(this).parents('li').find('.criteria-field-select').val();
      $(this).parents('li').find('div.orandgroup').html('');
      let fieldObj = getFieldByVirtualIdentifier(selectedFieldVirtualIdentifier);
      showValueBoxByOperator(fieldObj, selectedOperator, $(this), undefined);
    }
  });

  $(doc).on('click', '.assignment-rule-create-btn', function () {

    let ruleLabel = newAssignmentRuleLabel;
    let ruleDescription = newAssignmentRuleDescription;
    let moduleId = selectedModuleId;
    let status = true;
    let position = $(".dargabletablewrap tbody .search-field-name").length + 1;
    let recordMatchingCriterias = [];
    let assigneeCriterias = [];
    let assignmentRuleMembers = [];
    let primaryAssignmentTechnique = {};
    let secondaryAssignmentTechnique = null;
    let isAllAssigneesSelected = $(this).parents('.overlay-custom-class').find('.userscounts .all-selected-count').is(":visible");

    $($(this).parents('.overlay-custom-class').find('.clonesharingjs')[0]).find('li.sharingfields:visible').each(function (index) {
      let fieldVirtualIdentifier = $(this).find('.criteria-field-select').val();
      if (crm.nonNull(fieldVirtualIdentifier) && fieldVirtualIdentifier != "-1") {
        let operator = $(this).find('.criteria-operator-select').val();
        let fieldValue = "";
        if (operator != "IE" || operator != "NIE" || operator != "CW" || operator != "CM" || operator != "LW" || operator != "LM") {
          fieldValue = $(this).find('.criteria-value-box').val();
        }
        let operation = "AND";
        if ($(this).find('.add-list').filter(":visible").length > 0) {
          operation = $(this).find('.add-list').filter(":visible").text();
        }
        if (operator != -1 && fieldValue != "" && fieldValue != -1) {
          recordMatchingCriterias.push({
            fieldVirtualIdentifier: fieldVirtualIdentifier,
            operator: operator,
            fieldValue: fieldValue,
            condition: operation
          });
        }
      }
    });

    if ($(".apply-rule-record-criteria:checked").attr('data-apply-rule-record-type') != "allRecord" && recordMatchingCriterias.length == 0) {
      crm.showErrorMsg("Select atleast one criteria for records.");
      $("#NewRuleCustomization").removeClass('open-it');
      return;
    }

    if ($(this).parents('.overlay-custom-class').find('#assignrecord1').is(":checked")) {
      $($(this).parents('.overlay-custom-class').find('.clonesharingjs')[1]).find('li.sharingfields:visible').each(function (index) {
        let fieldVirtualIdentifier = $(this).find('.criteria-field-select').val();
        if (crm.nonNull(fieldVirtualIdentifier) && fieldVirtualIdentifier != "-1" && fieldVirtualIdentifier != "null") {
          let operator = $(this).find('.criteria-operator-select').val();
          let fieldValue = "";
          if (operator != "IE" || operator != "NIE" || operator != "CW" || operator != "CM" || operator != "LW" || operator != "LM") {
            fieldValue = $(this).find('.criteria-value-box').val();
          }
          let operation = "AND";
          if ($(this).find('.add-list').filter(":visible").length > 0) {
            operation = $(this).find('.add-list').filter(":visible").text();
          }
          if (operator != -1 && fieldValue != "" && fieldValue != -1) {
            assigneeCriterias.push({
              fieldVirtualIdentifier: fieldVirtualIdentifier,
              operator: operator,
              fieldValue: fieldValue,
              condition: operation
            });
          }
        }
      });

      if (assigneeCriterias.length == 0) {
        crm.showErrorMsg("Select atleast one criteria for assignees.");
        $("#NewRuleCustomization").removeClass('open-it');
        return;
      }
    } else if (!isAllAssigneesSelected) {
      let outerElement = $(this).parents('.overlay-custom-class').find('.groupsours-data.groupfirst-data');
      $(outerElement).find('.users-box table tr input:checked').each(function () {
        let memberObj = {
          'memberId': $(this).attr('data-user-id'),
          'memberType': "user"
        };
        assignmentRuleMembers.push(memberObj);
      });
      $(outerElement).find('.roles-box table tr input:checked').each(function () {
        let memberObj = {
          'memberId': $(this).attr('data-role-id'),
          'memberType': "role"
        };
        assignmentRuleMembers.push(memberObj);
      });
      $(outerElement).find('.groups-box table tr input:checked').each(function () {
        let memberObj = {
          'memberId': $(this).attr('data-group-id'),
          'memberType': "group"
        };
        assignmentRuleMembers.push(memberObj);
      });
      if(assignmentRuleMembers.length == 0){
        crm.showErrorMsg("Select atleast one member.");
        return;
      }
    }

    primaryAssignmentTechnique = $(this).parents('.overlay-custom-class').find('.primary-rule-assignment-technique input:checked').attr('value');
    if (primaryAssignmentTechnique == "roundrobin") {
      primaryAssignmentTechnique = { name: "round_robin" };
    } else if (primaryAssignmentTechnique == "loadbalancing") {
      primaryAssignmentTechnique = { name: "load_balancing" };
    } else {
      let assignmentFieldIdentifier = $(this).parents('.overlay-custom-class').find(".fixed-sticky-assignmentFieldIdentifier").val();
      primaryAssignmentTechnique = { name: "fixed_sticky", assignmentFieldIdentifier: assignmentFieldIdentifier };
      secondaryAssignmentTechnique = { name: $(this).parents('.overlay-custom-class').find(".div-secondaryAssignmentTechnique input:checked").attr('secondaryAssignmentTechnique-val') };
      if(secondaryAssignmentTechnique.name == undefined){
        crm.showErrorMsg("Select a secondary assignment technique.");
        return;
      }
    }

    let obj = {
      label: ruleLabel,
      description: ruleDescription,
      moduleId: moduleId,
      status: status,
      position: position,
      recordMatchingCriterias: recordMatchingCriterias,
      assigneeCriterias: assigneeCriterias,
      assignmentRuleMembers: assignmentRuleMembers,
      primaryAssignmentTechnique: primaryAssignmentTechnique,
      secondaryAssignmentTechnique: secondaryAssignmentTechnique,
      allAssigneesSelected: isAllAssigneesSelected
    };

    let url = mappings.ASSIGNMENT_RULE.replace("{moduleId}", moduleId);
    let methodType = "POST";

    crm.ajaxRequestJSON(url, methodType, JSON.stringify(obj), onSuccess, onError);

    function onSuccess(result, status, xhr) {
      $("#NewRuleCustomization").removeClass('open-it');
      crm.showSuccessMsg("Created assignment rule successfully.");
      setTimeout(function () {
        location.reload();
      }, 1000);
    };

    function onError() {
      $("#NewRuleCustomization").removeClass('open-it');
      crm.showErrorMsg("Some error occured.");
    };

  });

  // Handle click event on userscounts div
  $(doc).on("click", ".userscounts", function () {
    if (!$(this).find('div.not-all-selected').hasClass('d-none')) {
      let parentEle = $(this).parents('.overlay-custom-class');
      $(this).addClass('d-none');
      $(parentEle).find('.select-group-source-option')[0].sumo.unSelectAll();
      $(parentEle).find('.select-group-source-option')[0].sumo.selectItem('all-users-select-option');
      $(parentEle).find(".moremamber-btn").removeClass("d-none");
      $(parentEle).find('.groupsours-data.groupfirst-data').addClass('d-none');
      $(parentEle).find('.groupsours-data.allselected-data').removeClass('d-none');
      $(parentEle).find('.groupsours-data.allselected-data .users-box input:not(".subordinates-check-box")').each(function () {
        let userId = $(this).attr('data-user-id');
        if ($(parentEle).find('.groupsours-data.groupfirst-data .users-box input[data-user-id="' + userId + '"]').is(":checked")) {
          $(this).parents('tr').removeClass('d-none');
        } else {
          $(this).parents('tr').addClass('d-none');
        }
      });
      let isSubordinatesChecked = $(parentEle).find('.groupsours-data.groupfirst-data .users-box input.subordinates-include-check-1').is(":checked");
      $(parentEle).find('.groupsours-data.allselected-data .users-box input.subordinates-check-box').prop("checked", isSubordinatesChecked);
      $(this).parents('.overlay-custom-class').find('.groupsours-data.allselected-data .roles-box input').each(function () {
        let roleId = $(this).attr('data-role-id');
        if ($(parentEle).find('.groupsours-data.groupfirst-data .roles-box input[data-role-id="' + roleId + '"]').is(":checked")) {
          $(this).parents('tr').removeClass('d-none');
        } else {
          $(this).parents('tr').addClass('d-none');
        }
      });
      $(this).parents('.overlay-custom-class').find('.groupsours-data.allselected-data .groups-box input').each(function () {
        let grpId = $(this).attr('data-group-id');
        if ($(parentEle).find('.groupsours-data.groupfirst-data .groups-box input[data-group-id="' + grpId + '"]').is(":checked")) {
          $(this).parents('tr').removeClass('d-none');
        } else {
          $(this).parents('tr').addClass('d-none');
        }
      });
    }
  });

  // Handle click event on moremamber-btn
  $(doc).on("click", ".moremamber-btn", function () {
    $(this).addClass('d-none');
    let parentEle = $(this).parents('.overlay-custom-class');
    $(parentEle).find(".userscounts").removeClass("d-none");
    $(parentEle).find('.select-group-source-option')[0].sumo.unSelectAll();
    $(parentEle).find('.select-group-source-option')[0].sumo.selectItem('Users');
    $(parentEle).find('.groupsours-data.groupfirst-data').removeClass('d-none');
    $(parentEle).find('.groupsours-data.allselected-data').addClass('d-none');
  });

  $(doc).on('change', ".select-group-source-option", function () {
    let selectedOption = $(this).val();
    if ($(event.currentTarget).parents('.row').children(":eq(1)").find('.userscounts').is(":visible")) {
      updateGroupMemberSelectUI(selectedOption, $(this));
    } else {
      updateSelectedGroupMembersUI(selectedOption, $(this));
    }
  });

  //change counter
  $(doc).on('change', '.member-checkbox-add-remove', function () {
    let type = $(this).parents('.tablelistpt').attr('data-member-type');
    let count = $(this).parents('.tablelistpt').find('table input:checked').length;
    $(this).parents('.groupsourcespt').find('.userscounts .not-all-selected .' + type + '-count-selected').text(count + " " + type);
  });


  // Handle radio button change event for assignees
  $(doc).on('change', "input[name='assignrecord']", function () {
    let selectedValue = $(this).val();
    handleRadioButtonChangeForAssignees(selectedValue, $(this).hasClass('edit-mode-assignee-conditions'));
  });

  $(doc).on('click', '.edit-rule-tootip-clk', function () {
    let ruleId = $(this).parents('tr').attr('data-assignment-rule-id');
    let url = mappings.ASSIGNMENT_RULE.replace("{moduleId}", selectedModuleId) + "/" + ruleId;

    crm.ajaxRequest(url, 'GET', {}, onSuccess, onError);

    function onSuccess(result, status, xhr) {
      if (crm.nonNull(result) && result !== "") {
        $("#EditRuleCustomization").attr("data-rule-edit-id", ruleId);
        $("#EditRuleCustomization").attr("data-rule-edit-status", result.status);
        $("#EditRuleCustomization").attr("data-rule-edit-position", result.position);
        $("#EditRule").find('.rule-name').val(result.label);
        $("#EditRule").find('.comment-group').val(result.description);
        $("#EditRule").addClass('open-it');
        editedAssignmentRule = result;
      } else {
        crm.showErrorMsg("Assignment rule does not exist.");
      }
    };
    function onError() {
      crm.showErrorMsg("Some error occured. Please refresh and try again.")
    };
  });

  $(doc).on('change', '.dargabletablewrap .switchclk', function(){

    let ruleId = $(this).parents('tr').attr('data-assignment-rule-id');
    let status = $(this).is(":checked");
    let obj = {
      id: ruleId,
      status: status
    };
    let url = mappings.ASSIGNMENT_RULE.replace("{moduleId}", selectedModuleId)  + "/" + ruleId + "/update-status";
    let methodType = "PUT";

    crm.ajaxRequestJSON(url, methodType, JSON.stringify(obj), onSuccess, onError);

    function onSuccess(result, status, xhr) {
      crm.showSuccessMsg("Status updated successfully.");
    };

    function onError() {
      $(this).prop('checked', !newStatus);
      crm.showErrorMsg("Some error occured while updating status.");
    };

  });


  $("#new-assignment-rule-click").on('click', function () {
    $("#CreateNewRule").addClass('open-it');
  });

  $("#CreateNewRule button").on('click', () => {
    let label = $("#CreateNewRule input.rule-name").val();
    if (crm.util.isEmpty(label)) {
      $("#CreateNewRule .error-text").find('.error-msg-tag').text("Assignment Rule name cannot be empty");
      $("#CreateNewRule .error-text").removeClass('d-none');
      $("#CreateNewRule .col-md-6 .form-group").addClass('error-msg');
      return;
    }
    let description = $("#CreateNewRule .form-control.comment-group").val();

    let labelAlreadyExists = checkIfLabelAlreadyExists(label);
    if (labelAlreadyExists) {
      $("#CreateNewRule .error-text").removeClass('d-none');
      $("#CreateNewRule .col-md-6 .form-group").addClass('error-msg');
      $("#CreateNewRule .error-text").find('.error-msg-tag').text("Assignment Rule name already exists.");
      return;
    }

    $("#CreateNewRule .error-text").addClass('d-none');
    $("#CreateNewRule .col-md-6 .form-group").removeClass('error-msg');
    newAssignmentRuleLabel = label;
    newAssignmentRuleDescription = description;
    $("#CreateNewRule").removeClass('open-it');
    $("#NewRuleCustomization").addClass('open-it');
    $("#NewRuleCustomization .groupsours-data.groupfirst-data .users-box").css({
      "display": "block"
    });
  });

  //Add a condition
  $('.clickrollingadd').click(function (e) {
    let clonedField = $(this).parents('.sharingruleouter').find('.clonesharingjs li.sharingfields:last').clone(true);
    // Increment the data-share-count attribute of the cloned field
    let clonedCount = parseInt(clonedField.attr('data-share-count')) + 1;
    clonedField.attr('data-share-count', clonedCount);
    $(this).parents('.sharingruleouter').find('.clonesharingjs').append(clonedField);

    showHideRemoveButton($(this).parents(".saringruledatapt"));
    showHideAddButton($(this).parents(".saringruledatapt"));
  });

  // Show or hide criteria remove button method
  function showHideRemoveButton(element) {
    crm.initialiseSumoSelectDropdown();
    const sharingFields = $(element).find('.clonesharingjs li.sharingfields');
    if (sharingFields.length === 1) {
      sharingFields.find('.form-group-remove').addClass('d-none');
    } else {
      sharingFields.find('.form-group-remove').removeClass('d-none');
    }
  }

  // Show or hide add criteria button method
  function showHideAddButton(element) {
    crm.initialiseSumoSelectDropdown();
    const sharingFields = $(element).find('.clonesharingjs li.sharingfields');
    if (sharingFields.length >= 5) {
      $(element).find('.seppluseadd').addClass('d-none');
    } else {
      $(element).find('.seppluseadd').removeClass('d-none');
    }
  }

  function handleRadioButtonChangeForAssignees(selectedValue, isEditMode) {
    // Hide all tab contents
    $(".tab-content .tabcontentpt").addClass('d-none');

    // Show the selected tab content based on the radio button value
    if (isEditMode) {
      $("#tab" + selectedValue + "ContentEdit").removeClass('d-none');
    } else {
      $("#tab" + selectedValue + "Content").removeClass('d-none');
    }
  }


  function populateCriteriaOperatorsByField(selectedFieldVirtualIdentifier, element, operatorToSelect) {
    let fieldObj = getFieldByVirtualIdentifier(selectedFieldVirtualIdentifier);
    let criteriaOperatorsDropdown = $(element).parents('li').find('.criteria-operator-select');

    $(criteriaOperatorsDropdown).html('');
    crm.initialiseSumoSelectDropdown();
    $(criteriaOperatorsDropdown)[0].sumo.reload();
    $(criteriaOperatorsDropdown).append(`<option value="-1" class='d-none'>None</option>`);
    $(criteriaOperatorsDropdown)[0].sumo.selectItem("-1");

    if (fieldObj == undefined) {
      operatorsMap.standardOperators.forEach(operatorEnum => {
        $(criteriaOperatorsDropdown)[0].sumo.add(operatorEnum, getOperatorLabelByOperatorEnum(operatorEnum));
      });
      $(criteriaOperatorsDropdown)[0].sumo.selectItem(operatorToSelect);
      return;
    }

    if (fieldObj.fieldConf == null) {
      $(criteriaOperatorsDropdown)[0].sumo.add('EQ', "EQUALS");
      $(criteriaOperatorsDropdown)[0].sumo.add('NEQ', "NOT EQUALS");
    } else {
      //Add standard operators to every field type
      operatorsMap.standardOperators.forEach(operatorEnum => {
        $(criteriaOperatorsDropdown)[0].sumo.add(operatorEnum, getOperatorLabelByOperatorEnum(operatorEnum));
      });

      if (fieldObj.fieldConf.type != 'mobile') {
        switch (fieldObj.metaType) {
          case 'number': operatorsMap.numericOperators.forEach(operatorEnum => {
            $(criteriaOperatorsDropdown)[0].sumo.add(operatorEnum, getOperatorLabelByOperatorEnum(operatorEnum));
          });
            break;
          case 'string': operatorsMap.stringOperators.forEach(operatorEnum => {
            $(criteriaOperatorsDropdown)[0].sumo.add(operatorEnum, getOperatorLabelByOperatorEnum(operatorEnum));
          });
            break;
          case 'date': operatorsMap.dateOperators.forEach(operatorEnum => {
            $(criteriaOperatorsDropdown)[0].sumo.add(operatorEnum, getOperatorLabelByOperatorEnum(operatorEnum));
          });
            break;
          case 'boolean':
          default:
        }
      }
    }
    if (operatorToSelect == undefined) {
      $(criteriaOperatorsDropdown)[0].sumo.unSelectAll();
    } else {
      $(criteriaOperatorsDropdown)[0].sumo.selectItem(operatorToSelect);
    }
  };

  function getOperatorLabelByOperatorEnum(val) {
    switch (val) {
      case "EQ": return "EQUAL";
      case "NEQ": return "NOT EQUAL";
      case "IE": return "IS EMPTY";
      case "NIE": return "IS NOT EMPTY";
      case "CNS": return "CONTAINS";
      case "SW": return "STARTS WITH";
      case "EW": return "ENDS WITH";
      case "LT": return "LESS THAN";
      case "LTE": return "LESS THAN EQUALS";
      case "GT": return "GREATER THAN";
      case "GTE": return "GREATER THAN EQUALS";
      case "IA": return "IS AFTER";
      case "IB": return "IS BEFORE";
      case "CW": return "CURRENT WEEK";
      case "CM": return "CURRENT MONTH";
      case "LM": return "LAST MOTNH";
      case "LW": return "LAST WEEK";
      case "IOA": return "IS ON OR AFTER";
      case "IOB": return "IS ON OR BEFORE";
    }
  };

  function showValueBoxByOperator(fieldObj, selectedOperator, element, value) {

    if (selectedOperator == 'EQ' || selectedOperator == 'NEQ') {
      if (fieldObj == undefined) {
        let cloneElement = $("#criteria-value-box-text").clone().removeAttr("id").addClass('criteria-value-text').addClass('criteria-value-box').removeClass("d-none");
        if (value != undefined) {
          $(cloneElement).val(value);
        }
        $(element).parents('li').find('div.orandgroup').html(cloneElement);
        return;
      }
      if (fieldObj.label == 'Updated By' || fieldObj.label == 'Assigned To' || fieldObj.label == 'Tags' || fieldObj.fieldConf.type == 'checkbox' || fieldObj.fieldConf.type == 'pick_list') {
        let cloneElement = $("#criteria-value-box-select").clone().removeAttr("id").addClass('criteria-value-select').addClass('criteria-value-box').removeClass("d-none").addClass('custom-new-select');
        $(element).parents('li').find('div.orandgroup').html(cloneElement);
        customNewSumoSelect();
        populateSelectDropdownForValue(fieldObj, $(element).parents('li').find('div.orandgroup'), value);
        return;
      }
      if (fieldObj.fieldConf.type == 'date') {
        let cloneElement = $("#criteria-value-box-date").clone().removeAttr("id").addClass('criteria-value-date').addClass('criteria-value-box').removeClass("d-none");
        if (value != undefined) {
          $(cloneElement).val(value);
        }
        $(element).parents('li').find('div.orandgroup').html(cloneElement);
        return;
      }
      if (fieldObj.fieldConf.type == 'date_time') {
        let cloneElement = $("#criteria-value-box-datetime").clone().removeAttr("id").addClass('criteria-value-datetime').addClass('criteria-value-box').removeClass("d-none");
        if (value != undefined) {
          $(cloneElement).val(value);
        }
        $(element).parents('li').find('div.orandgroup').html(cloneElement);
        return;
      }
      let cloneElement = $("#criteria-value-box-text").clone().removeAttr("id").addClass('criteria-value-text').addClass('criteria-value-box').removeClass("d-none");
      if (value != undefined) {
        $(cloneElement).val(value);
      }
      $(element).parents('li').find('div.orandgroup').html(cloneElement);
      return;
    }

    if (selectedOperator == 'NIE' || selectedOperator == 'IE' || selectedOperator == 'CW' || selectedOperator == 'CM' || selectedOperator == 'LM' || selectedOperator == 'LW') {
      $(element).parents('li').find('div.orandgroup').html('');
      return;
    }

    if (selectedOperator == 'CNS' || selectedOperator == 'SW' || selectedOperator == 'EW') {
      if (fieldObj.metaType == 'string') {
        let cloneElement = $("#criteria-value-box-text").clone().removeAttr("id").addClass('criteria-value-text').addClass('criteria-value-box').removeClass("d-none");
        if (value != undefined) {
          $(cloneElement).val(value);
        }
        $(element).parents('li').find('div.orandgroup').html(cloneElement);
        return;
      }
    }

    if (selectedOperator == 'GT' || selectedOperator == 'LT' || selectedOperator == 'GTE' || selectedOperator == 'LTE') {
      if (fieldObj.fieldConf.type == 'integer' || fieldObj.fieldConf.type == 'percent' || fieldObj.fieldConf.type == 'decimal' || fieldObj.fieldConf.type == 'currency') {
        let cloneElement = $("#criteria-value-box-text").clone().removeAttr("id").addClass('criteria-value-text').addClass('criteria-value-box').removeClass("d-none");
        if (value != undefined) {
          $(cloneElement).val(value);
        }
        $(element).parents('li').find('div.orandgroup').html(cloneElement);
        return;
      }
    }

    if (selectedOperator == 'IOA' || selectedOperator == 'IOB' || selectedOperator == 'IB' || selectedOperator == 'IA') {
      if (fieldObj.fieldConf.type == 'date') {
        let cloneElement = $("#criteria-value-box-date").clone().removeAttr("id").addClass('criteria-value-date').addClass('criteria-value-box').removeClass("d-none");
        if (value != undefined) {
          $(cloneElement).val(value);
        }
        $(element).parents('li').find('div.orandgroup').html(cloneElement);
        return;
      }
      if (fieldObj.fieldConf.type == 'date_time') {
        let cloneElement = $("#criteria-value-box-datetime").clone().removeAttr("id").addClass('criteria-value-datetime').addClass('criteria-value-box').removeClass("d-none");
        if (value != undefined) {
          $(cloneElement).val(value);
        }
        $(element).parents('li').find('div.orandgroup').html(cloneElement);
        return;
      }
    }
  };

  function populateSelectDropdownForValue(fieldObj, element, value) {
    let selectDropdown = $(element).find('.criteria-value-select');
    $(selectDropdown).html('');
    $(selectDropdown)[0].sumo.reload();
    $(selectDropdown).append(`<option value="-1" class='d-none'>None</option>`);
    $(selectDropdown)[0].sumo.selectItem("-1");

    if (fieldObj.label == 'Updated By' || fieldObj.label == 'Assigned To') {
      for (const key in usersMap) {
        if (usersMap.hasOwnProperty(key)) {
          $(selectDropdown)[0].sumo.add(`${key}`, `${usersMap[key]}`);
        }
      }
      if (value == undefined) {
        $(selectDropdown)[0].sumo.unSelectAll();
      } else {
        $(selectDropdown)[0].sumo.selectItem(value);
      }
      return;
    }

    if (fieldObj.label == 'Tags') {
      tagsList.forEach(tag => {
        $(selectDropdown)[0].sumo.add(`${tag.id}`, `${tag.label}`);
      });
      if (value == undefined) {
        $(selectDropdown)[0].sumo.unSelectAll();
      } else {
        $(selectDropdown)[0].sumo.selectItem(value);
      }

      return;
    }

    if (fieldObj.fieldConf.type == 'pick_list') {
      fieldObj.fieldConf.listOfOptions.forEach(option => {
        $(selectDropdown)[0].sumo.add(`${option}`, `${option}`);
      });
      if (value == undefined) {
        $(selectDropdown)[0].sumo.unSelectAll();
      } else {
        $(selectDropdown)[0].sumo.selectItem(value);
      }

      return;
    }

    if (fieldObj.fieldConf.type == 'checkbox') {
      $(selectDropdown)[0].sumo.add('true', "TRUE");
      $(selectDropdown)[0].sumo.add('false', "FALSE");
      if (value == undefined) {
        $(selectDropdown)[0].sumo.unSelectAll();
      } else {
        $(selectDropdown)[0].sumo.selectItem(value);
      }

    }
  }

  function getFieldByVirtualIdentifier(virtualIdentifier) {
    for (let index = 0; index < moduleFieldsList.length; index++) {
      let field = moduleFieldsList[index];
      if (field.queryIdentifier === virtualIdentifier) {
        return field;
      }
    }
  }

  function updateGroupMemberSelectUI(selectedOption, element) {
    $(element).parents('.overlay-custom-class').find(".groupsours-data .tablelistpt").hide();

    if (selectedOption === "all-users-select-option") {
      $(element).parents('.overlay-custom-class').find('.userscounts div.all-selected-count').removeClass('d-none');
      $(element).parents('.overlay-custom-class').find('.userscounts div.not-all-selected').addClass('d-none');
    } else {
      $(element).parents('.overlay-custom-class').find('.userscounts div.all-selected-count').addClass('d-none');
      $(element).parents('.overlay-custom-class').find('.userscounts div.not-all-selected').removeClass('d-none');
    }
    $(element).parents('.overlay-custom-class').find(".groupsours-data .tablelistpt." + selectedOption.toLowerCase() + "-box").show();
  }

  function updateSelectedGroupMembersUI(selectedOption, element) {
    if ($(event.currentTarget).hasClass('opt')) {
      $(element).parents('.overlay-custom-class').find(".allselected-data .tablelistpt").addClass('d-none');

      if (selectedOption === "all-users-select-option") {
        $(element).parents('.overlay-custom-class').find(".allselected-data .tablelistpt").addClass('d-none');
      } else {
        $(element).parents('.overlay-custom-class').find(".allselected-data .tablelistpt." + selectedOption.toLowerCase() + "-box").removeClass('d-none');
      }
    }
  }

  $("#EditRule").on('click', 'button', () => {
    $("#EditRule").removeClass('open-it');
    let ruleLabel = $("#EditRule").find('.rule-name').val();
    let ruleDescription = $("#EditRule").find('.comment-group').val();
    editedAssignmentRuleDescription = ruleDescription;
    editedAssignmentRuleLabel = ruleLabel;
    $("#EditRuleCustomization").addClass('open-it');

    populateAssignmentRuleRecordCriteriasInEditPanel();
    populateAssignmentRuleMembersInEditPanel();

    let primaryAssignmentTechnique;
    let secondaryAssignmentTechnique;
    if(editedAssignmentRule.primaryAssignmentTechnique.name == "round_robin"){
      primaryAssignmentTechnique = "roundrobin";
    } else if(editedAssignmentRule.primaryAssignmentTechnique.name == "fixed_sticky"){
      primaryAssignmentTechnique = "fixedsticky";
      secondaryAssignmentTechnique = editedAssignmentRule.secondaryAssignmentTechnique.name;
    } else {
      primaryAssignmentTechnique = "loadbalancing";
    }
    $("#EditRuleCustomization").find('.rulecustomebox').find('input[value="' + primaryAssignmentTechnique + '"]').prop('checked', true);

    if(primaryAssignmentTechnique == "fixedsticky" && crm.nonNull(editedAssignmentRule.secondaryAssignmentTechnique)){
      $("#EditRuleCustomization").find('.fixed-sticky-assignmentFieldIdentifier')[0].sumo.unSelectAll();
      $("#EditRuleCustomization").find('.fixed-sticky-assignmentFieldIdentifier')[0].sumo.selectItem(editedAssignmentRule.primaryAssignmentTechnique.assignmentFieldIdentifier);
      $("#EditRuleCustomization").find('input[secondaryAssignmentTechnique-val="' + secondaryAssignmentTechnique + '"]').prop('checked', true);
    } else {
      $("#EditRuleCustomization").find('.commansticksdata').addClass('d-none');
    }

  });

  function populateAssignmentRuleRecordCriteriasInEditPanel() {
    crm.initialiseSumoSelectDropdown();
    if (editedAssignmentRule.recordMatchingCriterias.length == 0) {
      $("#EditRuleCustomization").find(".apply-rule-record-criteria[data-apply-rule-record-type='criteria']").prop('checked', false);
      $("#EditRuleCustomization").find(".apply-rule-record-criteria[data-apply-rule-record-type='allRecord']").prop('checked', true);
    } else {
      $("#EditRuleCustomization").find(".apply-rule-record-criteria[data-apply-rule-record-type='allRecord']").prop('checked', false);
      $("#EditRuleCustomization").find(".apply-rule-record-criteria[data-apply-rule-record-type='criteria']").prop('checked', true);
      $("#EditRuleCustomization").find(".recordmatch").removeClass("d-none");
      for (let idx = 1; idx < editedAssignmentRule.recordMatchingCriterias.length; idx++) {
        let cloneLi = $($("#EditRuleCustomization").find('.clonesharingjs')[0]).find(".sharingfields:first-child").clone();
        $(cloneLi).attr('data-share-count', idx + 1);
        $(cloneLi).find('.add-list').text(editedAssignmentRule.recordMatchingCriterias[idx].condition);
        $($("#EditRuleCustomization ul.clonesharingjs")[0]).append(cloneLi);
        let currentCriteriaElement = $($("#EditRuleCustomization").find('.clonesharingjs')[0]).find(".sharingfields")[idx];
        crm.initialiseSumoSelectDropdown();
        $(currentCriteriaElement).find('.criteria-field-select')[0].sumo.selectItem(editedAssignmentRule.recordMatchingCriterias[idx].fieldVirtualIdentifier);
        populateCriteriaOperatorsByField(editedAssignmentRule.recordMatchingCriterias[idx].fieldVirtualIdentifier, $(currentCriteriaElement).find('.criteria-field-select'), editedAssignmentRule.recordMatchingCriterias[idx].operator);
        showValueBoxByOperator(getFieldByVirtualIdentifier(editedAssignmentRule.recordMatchingCriterias[idx].fieldVirtualIdentifier), editedAssignmentRule.recordMatchingCriterias[idx].operator, $(currentCriteriaElement).find('.criteria-operator-select'), editedAssignmentRule.recordMatchingCriterias[idx].fieldValue);
      }
      crm.initialiseSumoSelectDropdown();
      $($($("#EditRuleCustomization").find('.clonesharingjs')[0]).find(".sharingfields")[0]).find('.criteria-field-select')[0].sumo.selectItem(editedAssignmentRule.recordMatchingCriterias[0].fieldVirtualIdentifier);
      populateCriteriaOperatorsByField(editedAssignmentRule.recordMatchingCriterias[0].fieldVirtualIdentifier, $($($("#EditRuleCustomization").find('.clonesharingjs')[0]).find(".sharingfields")[0]).find('.criteria-field-select'), editedAssignmentRule.recordMatchingCriterias[0].operator);
      showValueBoxByOperator(getFieldByVirtualIdentifier(editedAssignmentRule.recordMatchingCriterias[0].fieldVirtualIdentifier), editedAssignmentRule.recordMatchingCriterias[0].operator, $($($("#EditRuleCustomization").find('.clonesharingjs')[0]).find(".sharingfields")[0]).find('.criteria-operator-select'), editedAssignmentRule.recordMatchingCriterias[0].fieldValue);
      if (editedAssignmentRule.recordMatchingCriterias.length >= 5) {
        $($("#EditRuleCustomization .seppluseadd")[0]).addClass('d-none');
      } else {
        $($("#EditRuleCustomization .seppluseadd")[0]).removeClass('d-none');
      }
      if (editedAssignmentRule.recordMatchingCriterias.length <= 1) {
        $($("#EditRuleCustomization .form-group-remove")[0]).addClass('d-none');
      } else {
        $($("#EditRuleCustomization .form-group-remove")[0]).removeClass('d-none');
      }
    }

  };

  function populateAssignmentRuleMembersInEditPanel() {
    crm.initialiseSumoSelectDropdown();
    if (editedAssignmentRule.assigneeCriterias.length > 0) {
      $("#EditRuleCustomization").find("#editassignrecord").prop('checked', false);
      $("#EditRuleCustomization").find("#editassignrecord1").prop('checked', true);
      // Show the selected tab content based on the radio button value
      $("#tab2ContentEdit").removeClass('d-none');
      $("#tab1ContentEdit").addClass('d-none');
      for (let idx = 1; idx < editedAssignmentRule.assigneeCriterias.length; idx++) {
        let cloneLi = $($("#EditRuleCustomization").find('.clonesharingjs')[1]).find(".sharingfields:first-child").clone();
        $(cloneLi).attr('data-share-count', idx + 1);
        $(cloneLi).find('.add-list').text(editedAssignmentRule.assigneeCriterias[idx].condition);
        $($("#EditRuleCustomization ul.clonesharingjs")[1]).append(cloneLi);
        let currentCriteriaElement = $($("#EditRuleCustomization").find('.clonesharingjs')[1]).find(".sharingfields")[idx];
        crm.initialiseSumoSelectDropdown();
        $(currentCriteriaElement).find('.criteria-field-select')[0].sumo.selectItem(editedAssignmentRule.assigneeCriterias[idx].fieldVirtualIdentifier);
        populateCriteriaOperatorsByField(editedAssignmentRule.assigneeCriterias[idx].fieldVirtualIdentifier, $(currentCriteriaElement).find('.criteria-field-select'), editedAssignmentRule.assigneeCriterias[idx].operator);
        showValueBoxByOperator(getFieldByVirtualIdentifier(editedAssignmentRule.assigneeCriterias[idx].fieldVirtualIdentifier), editedAssignmentRule.assigneeCriterias[idx].operator, $(currentCriteriaElement).find('.criteria-operator-select'), editedAssignmentRule.assigneeCriterias[idx].fieldValue);
      }
      crm.initialiseSumoSelectDropdown();
      $($($("#EditRuleCustomization").find('.clonesharingjs')[1]).find(".sharingfields")[0]).find('.criteria-field-select')[0].sumo.selectItem(editedAssignmentRule.assigneeCriterias[0].fieldVirtualIdentifier);
      populateCriteriaOperatorsByField(editedAssignmentRule.assigneeCriterias[0].fieldVirtualIdentifier, $($($("#EditRuleCustomization").find('.clonesharingjs')[1]).find(".sharingfields")[0]).find('.criteria-field-select'), editedAssignmentRule.assigneeCriterias[0].operator);
      showValueBoxByOperator(getFieldByVirtualIdentifier(editedAssignmentRule.assigneeCriterias[0].fieldVirtualIdentifier), editedAssignmentRule.assigneeCriterias[0].operator, $($($("#EditRuleCustomization").find('.clonesharingjs')[1]).find(".sharingfields")[0]).find('.criteria-operator-select'), editedAssignmentRule.assigneeCriterias[0].fieldValue);
      if (editedAssignmentRule.assigneeCriterias.length >= 5) {
        $($("#EditRuleCustomization .seppluseadd")[1]).addClass('d-none');
      } else {
        $($("#EditRuleCustomization .seppluseadd")[1]).removeClass('d-none');
      }
      if (editedAssignmentRule.assigneeCriterias.length <= 1) {
        $($("#EditRuleCustomization .form-group-remove")[1]).addClass('d-none');
      } else {
        $($("#EditRuleCustomization .form-group-remove")[1]).removeClass('d-none');
      }
    } else {
      if (editedAssignmentRule.allAssigneesSelected) {
        $("#EditRuleCustomization .select-group-source-option")[0].sumo.selectItem("all-users-select-option");
        $("#EditRuleCustomization .all-selected-count").removeClass('d-none');
        $("#EditRuleCustomization .not-all-selected").addClass('d-none');
        $("#EditRuleCustomization .all-users-select-option-box").css({
          "display": "block"
        });
        $("#EditRuleCustomization .groupsours-data.groupfirst-data .users-box").css({
          "display": "none"
        });
        $("#EditRuleCustomization .groupsours-data.groupfirst-data .roles-box").css({
          "display": "none"
        });
        $("#EditRuleCustomization .groupsours-data.groupfirst-data .groups-box").css({
          "display": "none"
        });
      } else {
        $("#EditRuleCustomization").find("#editassignrecord").prop('checked', true);
        $("#EditRuleCustomization").find("#editassignrecord1").prop('checked', false);
        // Show the selected tab content based on the radio button value
        $("#tab1ContentEdit").removeClass('d-none');
        $("#tab2ContentEdit").addClass('d-none');

        $("#EditRuleCustomization .select-group-source-option")[0].sumo.selectItem("Users");
        $("#EditRuleCustomization .not-all-selected").removeClass('d-none');
        $("#EditRuleCustomization .all-selected-count").addClass('d-none');
        $("#EditRuleCustomization .groupsours-data.groupfirst-data .users-box").css({
          "display": "none"
        });
        $("#EditRuleCustomization .groupsours-data.groupfirst-data .roles-box").css({
          "display": "none"
        });
        $("#EditRuleCustomization .groupsours-data.groupfirst-data .groups-box").css({
          "display": "none"
        });
        $("#EditRuleCustomization .groupsours-data.groupfirst-data .users-box").css({
          "display": "block"
        });
        $("#EditRuleCustomization .all-users-select-option-box").css({
          "display": "none"
        });
        let userCountInGroup = 0;
        let roleCountInGroup = 0;
        let groupCountInGroup = 0;
        $("#EditRuleCustomization input.not-all-input-box").prop("checked", false);
        for (let index = 0; index < editedAssignmentRule.assignmentRuleMembers.length; index++) {
          if (editedAssignmentRule.assignmentRuleMembers[index].memberType == "user") {
            userCountInGroup++;
            $("#EditRuleCustomization input#edit-user-id-" + editedAssignmentRule.assignmentRuleMembers[index].memberId).prop("checked", true);
          } else if (editedAssignmentRule.assignmentRuleMembers[index].memberType == "role") {
            roleCountInGroup++;
            $("#EditRuleCustomization input#edit-role-id-" + editedAssignmentRule.assignmentRuleMembers[index].memberId).prop("checked", true);
          } else {
            groupCountInGroup++;
            $("#EditRuleCustomization input#edit-group-id-" + editedAssignmentRule.assignmentRuleMembers[index].memberId).prop("checked", true);
          }
        }
        $("#EditRuleCustomization span.user-count-selected").text(userCountInGroup + " Users");
        $("#EditRuleCustomization span.role-count-selected").text(roleCountInGroup + " Roles");
        $("#EditRuleCustomization span.group-count-selected").text(groupCountInGroup + " Groups");
      }
    }
  };

  $("#EditRuleCustomization").on('click', '.assignment-rule-edit-btn', function(){
    let ruleId = $("#EditRuleCustomization").attr("data-rule-edit-id");
    let ruleLabel = editedAssignmentRuleLabel;
    let ruleDescription = editedAssignmentRuleDescription;
    let moduleId = selectedModuleId;
    let recordMatchingCriterias = [];
    let assigneeCriterias = [];
    let assignmentRuleMembers = [];
    let primaryAssignmentTechnique = {};
    let secondaryAssignmentTechnique = null;
    let isAllAssigneesSelected = $(this).parents('.overlay-custom-class').find('.userscounts .all-selected-count').is(":visible");

    $($(this).parents('.overlay-custom-class').find('.clonesharingjs')[0]).find('li.sharingfields:visible').each(function (index) {
      let fieldVirtualIdentifier = $(this).find('.criteria-field-select').val();
      if (crm.nonNull(fieldVirtualIdentifier) && fieldVirtualIdentifier != "-1") {
        let operator = $(this).find('.criteria-operator-select').val();
        let fieldValue = "";
        if (operator != "IE" || operator != "NIE" || operator != "CW" || operator != "CM" || operator != "LW" || operator != "LM") {
          fieldValue = $(this).find('.criteria-value-box').val();
        }
        let operation = "AND";
        if ($(this).find('.add-list').filter(":visible").length > 0) {
          operation = $(this).find('.add-list').filter(":visible").text();
        }
        if (operator != -1 && fieldValue != "" && fieldValue != -1) {
          recordMatchingCriterias.push({
            fieldVirtualIdentifier: fieldVirtualIdentifier,
            operator: operator,
            fieldValue: fieldValue,
            condition: operation
          });
        }
      }
    });

    if ($(this).parents('.overlay-custom-class').find('#editassignrecord1').is(":checked")) {
      $($(this).parents('.overlay-custom-class').find('.clonesharingjs')[1]).find('li.sharingfields:visible').each(function (index) {
        let fieldVirtualIdentifier = $(this).find('.criteria-field-select').val();
        if (crm.nonNull(fieldVirtualIdentifier) && fieldVirtualIdentifier != "-1" && fieldVirtualIdentifier != "null") {
          let operator = $(this).find('.criteria-operator-select').val();
          let fieldValue = "";
          if (operator != "IE" || operator != "NIE" || operator != "CW" || operator != "CM" || operator != "LW" || operator != "LM") {
            fieldValue = $(this).find('.criteria-value-box').val();
          }
          let operation = "AND";
          if ($(this).find('.add-list').filter(":visible").length > 0) {
            operation = $(this).find('.add-list').filter(":visible").text();
          }
          if (operator != -1 && fieldValue != "" && fieldValue != -1) {
            assigneeCriterias.push({
              fieldVirtualIdentifier: fieldVirtualIdentifier,
              operator: operator,
              fieldValue: fieldValue,
              condition: operation
            });
          }
        }
      });

      if (assigneeCriterias.length == 0) {
        crm.showErrorMsg("Select atleast one criteria for assignees.");
        $("#EditRuleCustomization").removeClass('open-it');
        return;
      }
    } else if (!isAllAssigneesSelected) {
      let outerElement = $(this).parents('.overlay-custom-class').find('.groupsours-data.groupfirst-data');
      $(outerElement).find('.users-box table tr input:checked').each(function () {
        let memberObj = {
          'memberId': $(this).attr('data-user-id'),
          'memberType': "user"
        };
        assignmentRuleMembers.push(memberObj);
      });
      $(outerElement).find('.roles-box table tr input:checked').each(function () {
        let memberObj = {
          'memberId': $(this).attr('data-role-id'),
          'memberType': "role"
        };
        assignmentRuleMembers.push(memberObj);
      });
      $(outerElement).find('.groups-box table tr input:checked').each(function () {
        let memberObj = {
          'memberId': $(this).attr('data-group-id'),
          'memberType': "group"
        };
        assignmentRuleMembers.push(memberObj);
      });
      if(assignmentRuleMembers.length == 0){
        crm.showErrorMsg("Select atleast one member.");
        return;
      }
    }

    primaryAssignmentTechnique = $(this).parents('.overlay-custom-class').find('.primary-rule-assignment-technique input:checked').attr('value');
    if (primaryAssignmentTechnique == "roundrobin") {
      primaryAssignmentTechnique = { name: "round_robin" };
    } else if (primaryAssignmentTechnique == "loadbalancing") {
      primaryAssignmentTechnique = { name: "load_balancing" };
    } else {
      let assignmentFieldIdentifier = $(this).parents('.overlay-custom-class').find(".fixed-sticky-assignmentFieldIdentifier").val();
      primaryAssignmentTechnique = { name: "fixed_sticky", assignmentFieldIdentifier: assignmentFieldIdentifier };
      secondaryAssignmentTechnique = { name: $(this).parents('.overlay-custom-class').find(".div-secondaryAssignmentTechnique input:checked").attr('secondaryAssignmentTechnique-val') };
      if(secondaryAssignmentTechnique.name == undefined){
        crm.showErrorMsg("Select a secondary assignment technique.");
        return;
      }
    }

    let obj = {
      id: ruleId,
      label: ruleLabel,
      description: ruleDescription,
      moduleId: moduleId,
      status: $("#EditRuleCustomization").attr("data-rule-edit-status"),
      position: $("#EditRuleCustomization").attr("data-rule-edit-position"),
      recordMatchingCriterias: recordMatchingCriterias,
      assigneeCriterias: assigneeCriterias,
      assignmentRuleMembers: assignmentRuleMembers,
      primaryAssignmentTechnique: primaryAssignmentTechnique,
      secondaryAssignmentTechnique: secondaryAssignmentTechnique,
      allAssigneesSelected: isAllAssigneesSelected
    };

    let url = mappings.ASSIGNMENT_RULE.replace("{moduleId}", moduleId)  + "/" + ruleId;
    let methodType = "PUT";

    crm.ajaxRequestJSON(url, methodType, JSON.stringify(obj), onSuccess, onError);

    function onSuccess(result, status, xhr) {
      $("#EditRuleCustomization").removeClass('open-it');
      crm.showSuccessMsg("Updated assignment rule successfully.");
      setTimeout(function () {
        location.reload();
      }, 1000);
    };

    function onError() {
      $("#EditRuleCustomization").removeClass('open-it');
      crm.showErrorMsg("Some error occured.");
    };

  });

  function checkIfLabelAlreadyExists(label) {
    let labelsList = $(".dargabletablewrap tbody .search-field-name");
    for (let i = 0; i < labelsList.length; i++) {
      if ($(labelsList)[i].text == label) {
        return true;
      }
    }
    return false;
  }

  $('.drag-rules-list').sortable({
    items: 'tr.drag-fields-list',
    axis: 'y',
    containment: 'parent',
    update: function (event, ui) {
      updateRulesOrder();
    }
  });

  function updateRulesOrder(){
    let methodType="PUT";
    let url = mappings.ASSIGNMENT_RULE.replace("{moduleId}", selectedModuleId) + "/update-order";
    let obj = {};
    let rulePosition = 1;
    $(".drag-rules-list tr.drag-fields-list").each(function(){
      let ruleId = $(this).attr('data-assignment-rule-id');
      obj[ruleId] = rulePosition;
      rulePosition++;
    });

    crm.ajaxRequestJSON(url, methodType, JSON.stringify(obj), onSuccess, onError);

    function onSuccess(result, status, xhr) {
      $(".drag-rules-list tr.drag-fields-list").each(function(){
        let ruleId = $(this).attr('data-assignment-rule-id');
        $(this).find('div.srinner').text(obj[ruleId]);
      });
    };

    function onError() {
      crm.showErrorMsg("Some error occured while updating order of assignment rules.");
    };

  }


})(window, document, $, window.crm.assignmentRule);