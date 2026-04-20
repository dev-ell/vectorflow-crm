window.crm = window.crm || {};
window.crm.group = window.crm.group || {};

(function (wd, doc, $, group, undefined) {


  // Remove condition
  $(doc).on('click', '.zc-remove-btn', function () {
    let removedField = $(this).closest('li.sharingfields');
    let outerElement = $(this).parents(".saringruledatapt")
    removedField.remove();

    showHideRemoveButton(outerElement);
    showHideAddButton($(this));
    // Update data-share-count of remaining fields
    $(outerElement).find('.clonesharingjs li.sharingfields').each(function (index) {
      let currentCount = index + 1;
      $(this).attr('data-share-count', currentCount);
    });

    $('.vector-tootip1').remove();
  });

  //Changing conditions checkbox
  $(doc).on('change', '.sharingcheckjs input[type=checkbox]', function () {
    if ($(this).is(':checked')) {
      $('.saringruledatapt').removeClass('d-none');
      // fetchModuleFieldsMap();
    } else {
      $('.saringruledatapt').addClass('d-none');
    }
  });

  //On selecting module in criteria
  $(doc).on('change', ".criteria-module-select", function () {
    if ($(event.currentTarget).hasClass('opt')) {
      let moduleIdSelected = $(this).val();
      let outerElement = $(this).parents('.overlay-custom-class').find('.saringruledatapt');
      $(outerElement).find('.form-group-remove a').filter(":visible").each(function (index) {
        if (index != 0) {
          $(this).trigger('click');
        }
      });
      $(outerElement).find('div.orandgroup').html('');
      $(outerElement).find('.criteria-operator-select').html('');
      populateCriteriaFieldsByModuleId(moduleIdSelected, $(outerElement), undefined);
    }
  });

  //On selecting field in criteria
  $(doc).on('change', ".criteria-field-select", function () {
    if ($(event.currentTarget).parents('.SumoSelect').find('.custom-new-select').hasClass('criteria-field-select')) {
      let selectedFieldVirtualIdentifier = $(this).val();
      let moduleIdSelected = $(this).parents('.overlay-custom-class').find('.criteria-module-select').val();
      $(this).parents('li').find('div.orandgroup').html('');
      populateCriteriaOperatorsByField(moduleIdSelected, selectedFieldVirtualIdentifier, $(this), undefined);
    }
  });

  //On selecting operator in criteria
  $(doc).on('change', '.criteria-operator-select', function () {
    if ($(event.currentTarget).parents('.SumoSelect').find('.custom-new-select').hasClass('criteria-operator-select')) {
      let selectedOperator = $(this).val();
      let moduleIdSelected = $(this).parents('.overlay-custom-class').find('.criteria-module-select').val();
      let selectedFieldVirtualIdentifier = $(this).parents('li').find('.criteria-field-select').val();
      $(this).parents('li').find('div.orandgroup').html('');
      let fieldObj = getFieldByVirtualIdentifier(moduleIdSelected, selectedFieldVirtualIdentifier);
      showValueBoxByOperator(moduleIdSelected, fieldObj, selectedOperator, $(this), undefined);
    }
  });
  //Saving new group
  $(doc).on('click', '.add-new-group-button', function () {
    let groupObject = {};
    let groupName = $(this).parents('.overlay-custom-class').find('.group-label').val();
    if (crm.isEmpty(groupName) || crm.isNull(groupName)) {
      crm.showErrorMsg("Please enter a group name to create a group!");
      return;
    }
    let groupDescription = $(this).parents('.overlay-custom-class').find('.comment-group').val();
    let groupPermission = $(this).parents('.overlay-custom-class').find('.group-permission').val();
    let moduleId = $(this).parents('.overlay-custom-class').find('.criteria-module-select').val();
    let criteriaList = [];
    if (moduleId == -1) {
      crm.showErrorMsg("Please select a module for the group!");
      return;
    }
    $(this).parents('.overlay-custom-class').find('.clonesharingjs li.sharingfields').each(function (index) {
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
          criteriaList.push({
            moduleId: moduleId,
            fieldVirtualIdentifier: fieldVirtualIdentifier,
            operator: operator,
            fieldValue: fieldValue,
            condition: operation
          });
        }
      }
    });
    groupObject['moduleId'] = moduleId;

    let isAllUsersSelected = $(this).parents('.overlay-custom-class').find('.userscounts .all-selected-count').is(":visible");
    let groupMembersList = [];
    let outerElement = $(this).parents('.overlay-custom-class').find('.groupsours-data.groupfirst-data');
    if (!isAllUsersSelected) {
      $(outerElement).find('.users-box table tr input:checked').each(function () {
        let memberObj = {
          'memberId': $(this).attr('data-user-id'),
          'memberType': "user"
        };
        groupMembersList.push(memberObj);
      });
      $(outerElement).find('.roles-box table tr input:checked').each(function () {
        let memberObj = {
          'memberId': $(this).attr('data-role-id'),
          'memberType': "role"
        };
        groupMembersList.push(memberObj);
      });
      $(outerElement).find('.groups-box table tr input:checked').each(function () {
        let memberObj = {
          'memberId': $(this).attr('data-group-id'),
          'memberType': "group"
        };
        groupMembersList.push(memberObj);
      });
      let isSubordinatesChecked = $(outerElement).find('.subordinates-include-check-1').is(":checked");
      groupObject['subordinates'] = isSubordinatesChecked;
    } else {
      groupObject['allUsersIncluded'] = true;
    }

    groupObject['groupMembers'] = groupMembersList;
    groupObject['label'] = groupName;
    groupObject['description'] = groupDescription;
    groupObject['permission'] = groupPermission;
    groupObject['criterias'] = criteriaList;

    crm.ajaxRequestJSON("/settings/manage-groups", "POST", JSON.stringify(groupObject), onSuccess, onError);

    function onSuccess(result, status, xhr) {
      crm.showSuccessMsg("Group created successfully.");
      setTimeout(function () {
        location.reload();
      }, 1000);
      $('.group-table-list').append(result);
    };

    function onError() {
      crm.showErrorMsg("Some error occured while creating group.");
    };

  });

  //Closing confirmation popup for deleting group
  $(doc).on('click', "#ConfirmationPopup .closepop", function () {
    $("#ConfirmationPopup").removeClass('open-it');
  })

  //Opening confirmation popup for deleting group
  $(doc).on('click', '.delete-group-tip', function () {
    let grpId = $(this).parents('tr').attr('data-group-id');
    let groupLabel = $(this).parents('tr').find('.group-label-span').text();
    $("#ConfirmationPopup").addClass('open-it');
    $("#ConfirmationPopup").find('#id-to-delete').attr('value', grpId);
    $("#group-name-delete-box").text(groupLabel);
  });

  //Delete group confirm button click
  $(doc).on('click', '#ConfirmationPopup button', function () {
    let grpId = $("#ConfirmationPopup").find('#id-to-delete').attr('value');
    let grpElement = $(".group-table-list").find("tr[data-group-id='" + grpId + "']");
    let url = "/settings/manage-groups/" + grpId;
    let methodType = "DELETE";
    $.ajax({
      url: url,
      type: methodType
    })
      .success(function () {
        $("#ConfirmationPopup").removeClass('open-it');
        $(grpElement).remove();
      })
      .error(function (error) {
        crm.showErrorMsg("Some error occurred. Refresh and try again!");
        $("#ConfirmationPopup").removeClass('open-it');
      })
  });

  //Open group in edit panel
  $(doc).on('click', '.edit-group-tooltip', function () {
    $("#EditGroupModel").addClass('open-it');
    let grpId = $(this).parents('tr').attr('data-group-id');
    $.ajax({
      url: "/api/v1/groups/" + grpId,
      type: "GET"
    })
      .success(function (result) {
        customNewSumoSelect();
        let group = result;
        $("#EditGroupModel form").attr("data-group-id", group.id);
        $("#EditGroupModel .group-label").attr("value", group.label);
        $("#EditGroupModel .comment-group").text(group.description);
        $("#EditGroupModel .select-group-source-option")[0].sumo.unSelectAll();
        if (group.allUsersIncluded) {
          $("#EditGroupModel .select-group-source-option")[0].sumo.selectItem("all-users-select-option");
          $("#EditGroupModel .all-selected-count").removeClass('d-none');
          $("#EditGroupModel .not-all-selected").addClass('d-none');
          $("#EditGroupModel .all-users-select-option-box").css({
            "display": "block"
          });
          $("#EditGroupModel .groupsours-data.groupfirst-data .users-box").css({
            "display": "none"
          });
          $("#EditGroupModel .groupsours-data.groupfirst-data .roles-box").css({
            "display": "none"
          });
          $("#EditGroupModel .groupsours-data.groupfirst-data .groups-box").css({
            "display": "none"
          });
        } else {
          $("#EditGroupModel .select-group-source-option")[0].sumo.selectItem("Users");
          $("#EditGroupModel .not-all-selected").removeClass('d-none');
          $("#EditGroupModel .all-selected-count").addClass('d-none');
          $("#EditGroupModel .groupsours-data.groupfirst-data .users-box").css({
            "display": "none"
          });
          $("#EditGroupModel .groupsours-data.groupfirst-data .roles-box").css({
            "display": "none"
          });
          $("#EditGroupModel .groupsours-data.groupfirst-data .groups-box").css({
            "display": "none"
          });
          $("#EditGroupModel .groupsours-data.groupfirst-data .users-box").css({
            "display": "block"
          });
          $("#EditGroupModel .all-users-select-option-box").css({
            "display": "none"
          });
          let userCountInGroup = 0;
          let roleCountInGroup = 0;
          let groupCountInGroup = 0;
          $("#EditGroupModel input.not-all-input-box").prop("checked", false);
          for (let index = 0; index < group.groupMembers.length; index++) {
            if (group.groupMembers[index].memberType == "user") {
              userCountInGroup++;
              $("#EditGroupModel input#edit-user-id-" + group.groupMembers[index].memberId).prop("checked", true);
            } else if (group.groupMembers[index].memberType == "role") {
              roleCountInGroup++;
              $("#EditGroupModel input#edit-role-id-" + group.groupMembers[index].memberId).prop("checked", true);
            } else {
              groupCountInGroup++;
              $("#EditGroupModel input#edit-group-id-" + group.groupMembers[index].memberId).prop("checked", true);
            }
          }
          $("#EditGroupModel span.user-count-selected").text(userCountInGroup + " Users");
          $("#EditGroupModel span.role-count-selected").text(roleCountInGroup + " Roles");
          $("#EditGroupModel span.group-count-selected").text(groupCountInGroup + " Groups");
          $("#EditGroupModel #edit-subordinates-include-check-1").prop("checked", group.subordinates);
        }
        $("#EditGroupModel .criteria-module-select")[0].sumo.unSelectAll();
        $("#EditGroupModel .criteria-module-select")[0].sumo.selectItem("" + group.moduleId);
        if (group.criterias.length > 0) {
          $("#EditGroupModel #edit-addtagcheck").prop("checked", true);
          $("#EditGroupModel .saringruledatapt").removeClass('d-none');
          for (let idx = 1; idx < group.criterias.length; idx++) {
            let cloneLi = $("#EditGroupModel .sharingfields:first-child").clone();
            $(cloneLi).attr('data-share-count', idx + 1);
            $(cloneLi).find('.add-list').text(group.criterias[idx].condition);
            $("#EditGroupModel ul.clonesharingjs").append(cloneLi);
            let currentCriteriaElement = $("#EditGroupModel .sharingfields")[idx];
            populateCriteriaFieldsByModuleId(group.moduleId, currentCriteriaElement, group.criterias[idx].fieldVirtualIdentifier);
            populateCriteriaOperatorsByField(group.moduleId, group.criterias[idx].fieldVirtualIdentifier, $(currentCriteriaElement).find('.criteria-field-select'), group.criterias[idx].operator);
            showValueBoxByOperator(group.moduleId, getFieldByVirtualIdentifier(group.moduleId, group.criterias[idx].fieldVirtualIdentifier), group.criterias[idx].operator, $(currentCriteriaElement).find('.criteria-operator-select'), group.criterias[idx].fieldValue);
          }
          populateCriteriaFieldsByModuleId(group.moduleId, $("#EditGroupModel .sharingfields")[0], group.criterias[0].fieldVirtualIdentifier);
          populateCriteriaOperatorsByField(group.moduleId, group.criterias[0].fieldVirtualIdentifier, $($("#EditGroupModel .sharingfields")[0]).find('.criteria-field-select'), group.criterias[0].operator);
          showValueBoxByOperator(group.moduleId, getFieldByVirtualIdentifier(group.moduleId, group.criterias[0].fieldVirtualIdentifier), group.criterias[0].operator, $($("#EditGroupModel .sharingfields")[0]).find('.criteria-operator-select'), group.criterias[0].fieldValue);
          if (group.criterias.length >= 5) {
            $("#EditGroupModel .seppluseadd").addClass('d-none');
          } else {
            $("#EditGroupModel .seppluseadd").removeClass('d-none');
          }
          if (group.criterias.length <= 1) {
            $("#EditGroupModel .form-group-remove").addClass('d-none');
          } else {
            $("#EditGroupModel .form-group-remove").removeClass('d-none');
          }
        } else {
          $("#EditGroupModel #edit-addtagcheck").prop("checked", false);
          $("#EditGroupModel .saringruledatapt").addClass('d-none');

        }
        $("#EditGroupModel .group-permission")[0].sumo.unSelectAll();
        $("#EditGroupModel .group-permission")[0].sumo.reload();
        $("#EditGroupModel .group-permission")[0].sumo.selectItem(group.permission);
      })
      .error(function (error) {
        crm.showErrorMsg("Some error occurred. Please refresh and try again");
        $("#EditGroupModel").removeClass('open-it');
        $("#EditGroupModel .groupsours-data.groupfirst-data .users-box").css({
          "display": "none"
        });
        $("#EditGroupModel .all-users-select-option-box").css({
          "display": "none"
        });
        $("#EditGroupModel .not-all-selected").addClass('d-none');
        $("#EditGroupModel .all-selected-count").addClass('d-none');
      });

  });

  $(doc).on('click', '#EditGroupModel .zc-close, #EditGroupModel .closepop', function () {
    $(this).parents('.overlay-custom-class').removeClass('open-it');
  });

  $(doc).on('click', "#EditGroupModel .edit-group-button", function () {
    let groupId = $("#EditGroupModel form").attr("data-group-id");
    let groupObject = {};
    let groupName = $(this).parents('.overlay-custom-class').find('.group-label').val();
    if (crm.isEmpty(groupName) || crm.isNull(groupName)) {
      crm.showErrorMsg("Please enter a group name to create a group!");
      return;
    }
    let groupDescription = $(this).parents('.overlay-custom-class').find('.comment-group').val();
    let groupPermission = $(this).parents('.overlay-custom-class').find('.group-permission').val();
    let moduleId = $(this).parents('.overlay-custom-class').find('.criteria-module-select').val();
    let criteriaList = [];
    if (moduleId != -1) {
      if ($("#edit-addtagcheck").is(":checked")) {
        $(this).parents('.overlay-custom-class').find('.clonesharingjs li.sharingfields').each(function (index) {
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
              criteriaList.push({
                moduleId: moduleId,
                fieldVirtualIdentifier: fieldVirtualIdentifier,
                operator: operator,
                fieldValue: fieldValue,
                condition: operation
              });
            }
          }
        });
      }
      groupObject['moduleId'] = moduleId;
    } else {
      crm.showErrorMsg("Please select a module for the group!");
      return;
    }

    let isAllUsersSelected = $(this).parents('.overlay-custom-class').find('.userscounts .all-selected-count').is(":visible");
    let groupMembersList = [];
    let outerElement = $(this).parents('.overlay-custom-class').find('.groupsours-data.groupfirst-data');
    if (!isAllUsersSelected) {
      $(outerElement).find('.users-box table tr input:checked').each(function () {
        let memberObj = {
          'memberId': $(this).attr('data-user-id'),
          'memberType': "user"
        };
        groupMembersList.push(memberObj);
      });
      $(outerElement).find('.roles-box table tr input:checked').each(function () {
        let memberObj = {
          'memberId': $(this).attr('data-role-id'),
          'memberType': "role"
        };
        groupMembersList.push(memberObj);
      });
      $(outerElement).find('.groups-box table tr input:checked').each(function () {
        let memberObj = {
          'memberId': $(this).attr('data-group-id'),
          'memberType': "group"
        };
        groupMembersList.push(memberObj);
      });
      let isSubordinatesChecked = $(outerElement).find('.subordinates-include-check-1').is(":checked");
      groupObject['subordinates'] = isSubordinatesChecked;
    } else {
      groupObject['allUsersIncluded'] = true;
    }

    groupObject['id'] = groupId;
    groupObject['groupMembers'] = groupMembersList;
    groupObject['label'] = groupName;
    groupObject['description'] = groupDescription;
    groupObject['permission'] = groupPermission;
    groupObject['criterias'] = criteriaList;

    $.ajax({
      url: "/api/v1/groups",
      type: "PUT",
      contentType: 'application/json',
      data: JSON.stringify(groupObject),
    })
      .success(function (result) {
        crm.showSuccessMsg("Group updated successfully.");
        $("#EditGroupModel").removeClass('open-it');
        $(".group-table-list tr[data-group-id='" + groupId + "']").find('.search-field-name').text(groupObject.label);
        $(".group-table-list tr[data-group-id='" + groupId + "']").find('.description-group-span').text(groupObject.description);
      })
      .error(function (error) {
        crm.showErrorMsg("Some error occured while creating group.");
      });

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

  //Add a condition
  $('.clickrollingadd').click(function (e) {
    let clonedField = $(this).parents('.sharingruleouter').find('.clonesharingjs li.sharingfields:last').clone(true);
    // Increment the data-share-count attribute of the cloned field
    let clonedCount = parseInt(clonedField.attr('data-share-count')) + 1;
    clonedField.attr('data-share-count', clonedCount);
    $(this).parents('.sharingruleouter').find('.clonesharingjs').append(clonedField);

    showHideRemoveButton($(this).parents(".saringruledatapt"));
    showHideAddButton($(this));
  });

  $(".clonesharingjs li.sharingfields .add-list").click(function () {
    let text = $(this).text();
    if (text === "And") {
      $(this).text("Or");
    } else {
      $(this).text("And");
    }
  });

  //Add group popup open
  $(".addnewgroupclick").on('click', function () {
    $('body').addClass('hidden-scroll');
    $("#AddNewGroupModel").addClass('open-it');
    updateGroupMemberSelectUI($("#AddNewGroupModel .select-group-source-option").val(), $("#AddNewGroupModel .select-group-source-option"));
  });

  // Show or hide criteria remove button method
  function showHideRemoveButton(element) {
    customNewSumoSelect();
    const sharingFields = $(element).find('.clonesharingjs li.sharingfields');
    if (sharingFields.length === 1) {
      sharingFields.find('.form-group-remove').addClass('d-none');
    } else {
      sharingFields.find('.form-group-remove').removeClass('d-none');
    }
  }

  // Show or hide add criteria button method
  function showHideAddButton(element) {
    customNewSumoSelect();
    if ($(element).parents(".saringruledatapt").find('.clonesharingjs li.sharingfields').length >= 5) {
      $(element).parents(".saringruledatapt").find('.seppluseadd').addClass('d-none');
    } else {
      $(element).parents(".saringruledatapt").find('.seppluseadd').removeClass('d-none');
    }
  }

  function fetchModuleFieldsMap() {
    let url = mappings.MODULES + "/get-module-fields-map";
    let methodType = "GET";
    crm.ajaxRequest(url, methodType, {}, onSuccess, onError)

    function onSuccess(result, status, xhr) {
      moduleIdToFieldsMap = result;
    }

    function onError() {
      crm.showErrorMsg("Some error occured. Refresh and try again.");
    }
  };

  //Initialising somoselect
  function customNewSumoSelect() {
    if ($(".custom-new-select").length > 0) {
      $(".custom-new-select").SumoSelect({
        search: true,
        searchText: "Type here.",
      });
    }
  }


  function populateCriteriaFieldsByModuleId(moduleIdSelected, element, selectValue) {
    let criteriaFieldDropdown = $(element).find('.criteria-field-select');
    $(criteriaFieldDropdown).html('');
    customNewSumoSelect();
    $(criteriaFieldDropdown)[0].sumo.reload();
    $(criteriaFieldDropdown).append(`<option value="-1" class='d-none'>None</option>`);
    $(criteriaFieldDropdown)[0].sumo.selectItem("-1");
    moduleIdToFieldsMap[moduleIdSelected].forEach(field => {
      $(criteriaFieldDropdown)[0].sumo.add(field.queryIdentifier, field.label);
    });
    if (selectValue == undefined) {
      $(criteriaFieldDropdown)[0].sumo.unSelectAll();
    } else {
      $(criteriaFieldDropdown)[0].sumo.selectItem(selectValue);
    }
  };

  function populateCriteriaOperatorsByField(moduleIdSelected, selectedFieldVirtualIdentifier, element, operatorToSelect) {
    let fieldObj = getFieldByVirtualIdentifier(moduleIdSelected, selectedFieldVirtualIdentifier);
    let criteriaOperatorsDropdown = $(element).parents('li').find('.criteria-operator-select');
    $(criteriaOperatorsDropdown).html('');
    customNewSumoSelect();
    $(criteriaOperatorsDropdown)[0].sumo.reload();
    $(criteriaOperatorsDropdown).append(`<option value="-1" class='d-none'>None</option>`);
    $(criteriaOperatorsDropdown)[0].sumo.selectItem("-1");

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

  function getFieldByVirtualIdentifier(moduleIdSelected, virtualIdentifier) {
    for (let index = 0; index < moduleIdToFieldsMap[moduleIdSelected].length; index++) {
      let field = moduleIdToFieldsMap[moduleIdSelected][index];
      if (field.queryIdentifier === virtualIdentifier) {
        return field;
      }
    }
  }

  function showValueBoxByOperator(moduleIdSelected, fieldObj, selectedOperator, element, value) {

    if (selectedOperator == 'EQ' || selectedOperator == 'NEQ') {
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


})(window, document, $, window.crm.group);