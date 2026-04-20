// exposing namespaces in global scope
// window.crm = window.crm || {};
// window.crm.linkModules = window.crm.linkModules || {};

window.linkModules = window.linkModules || {};
// IIFE
(function (wd, doc, $, linkModules) {

  let pageNum = 1;

  $(doc).ready(function () {
    linkModules.renderPaginationBar();
    if ($(".custom-new-select-3").length > 0) {
      $(".custom-new-select-3").SumoSelect({
        search: true,
        searchText: "Type here.",
      });
    }
  });

  $(".newLinkClick").on("click", function () {
    $("body").addClass("hidden-scroll");
    $("#AddSettingLinkModel").addClass("open-it");
  });

  $(doc).on('click', '#EditSettingsLinkingModel .zc-popup-close, #EditSettingsLinkingModel .closepop', function(){
    $('#EditSettingsLinkingModel').removeClass('open-it');
    linkModules.clearEditLinkPopup();
    fetchFieldsForModule = false;
  });

  $(doc).on('click', '#AddSettingLinkModel .zc-popup-close, #AddSettingLinkModel .closepop', function(){
    $('#AddSettingLinkModel').removeClass('open-it');
    linkModules.clearAddLinkPopup();
  });

  //When edit button is clicked for a module link
  $(doc).on("click", ".editlinkclk", function () {
    $("body").addClass("hidden-scroll");
    $("#EditSettingsLinkingModel").addClass("open-it");
    let moduleLinkId = $(this).parents('tr').attr('tr-module-link-id-attr');
    $("#EditSettingsLinkingModel").find('input.edit-module-link-id-input').val(moduleLinkId);
    let targetModuleId = $(this).parents('tr').find('.module-link-target-module').attr('data-attr-target-module-id');
    let targetFieldId = $(this).parents('tr').find('.module-link-target-field').attr('data-attr-target-field-id');
    let sourceModuleId = $(this).parents('tr').find('.module-link-source-module').attr('data-attr-source-module-id');
    let sourceFieldId = $(this).parents('tr').find('.module-link-source-field').attr('data-attr-source-field-id');

    $('#EditSettingsLinkingModel .module-link-source-module-list')[0].sumo.unSelectAll();
    $('#EditSettingsLinkingModel .module-link-source-module-list')[0].sumo.selectItem( sourceModuleId);
    let sourceFieldDropdown = $('#EditSettingsLinkingModel').find('.module-link-source-field-list');
    let targetModuleDropdown = $('#EditSettingsLinkingModel').find('.module-link-target-module-list');
    let targetFieldDropdown = $('#EditSettingsLinkingModel').find('.module-link-target-field-list');
    linkModules.populateSourceFieldDropdown(sourceFieldDropdown, sourceModuleId, targetModuleDropdown, targetFieldDropdown, sourceFieldId, targetModuleId, targetFieldId);
  });

  //Edit link save button click
  $(doc).on('click', '#EditSettingsLinkingModel .continuesaveclk', function(){
    let moduleLinkId =     $("#EditSettingsLinkingModel").find('input.edit-module-link-id-input').val().trim();
    let targetModuleId = $('#EditSettingsLinkingModel .module-link-target-module-list').val();
    let targetModuleLabel = $('#EditSettingsLinkingModel .module-link-target-module-list').find(':selected').text();
    let targetFieldId = $('#EditSettingsLinkingModel .module-link-target-field-list').val();
    let targetFieldLabel = $('#EditSettingsLinkingModel .module-link-target-field-list').find(':selected').text();
    let sourceModuleId = $('#EditSettingsLinkingModel .module-link-source-module-list').val();
    let sourceModuleLabel = $('#EditSettingsLinkingModel .module-link-source-module-list').find(':selected').text();
    let sourceFieldId = $('#EditSettingsLinkingModel .module-link-source-field-list').val();
    let sourceFieldLabel = $('#EditSettingsLinkingModel .module-link-target-field-list').find(':selected').text();

    if(sourceFieldId == -1 || sourceFieldId == -1 || targetModuleId == -1 || targetFieldId == -1){
      crm.showErrorMsg("Field cannot be empty.");
      return;
    }
    let linkObj = {
      'targetModule': targetModuleId,
      'targetField': targetFieldId,
      'sourceModule': sourceModuleId,
      'sourceField': sourceFieldId,
      'isActive': true
    };
    let url = "/api/v1/module-links/" + moduleLinkId;
    let methodType = "PUT";

    $.ajax({
      url: url,
      type: methodType,
      data: JSON.stringify(linkObj),
      contentType: "application/json",
    })
    .success(function(result){
      $("#EditSettingsLinkingModel").removeClass("open-it");
      let editedLinkTr = $('[tr-module-link-id-attr="' + moduleLinkId + '"]');
      editedLinkTr.find('span.module-link-target-module').text(targetModuleLabel);
      editedLinkTr.find('span.module-link-source-module').text(sourceModuleLabel);
      editedLinkTr.find('span.module-link-target-field').text(targetFieldLabel);
      editedLinkTr.find('span.module-link-source-field').text(sourceFieldLabel);
    })
    .error(function(result){
      crm.showErrorMsg(result.responseJSON.message);
    });
  });

  //Add new link save button click
  $(doc).on('click', '#AddSettingLinkModel .continuesaveclk', function(){
    let targetModuleId = $('#AddSettingLinkModel .module-link-target-module-list').val();
    let targetFieldId = $('#AddSettingLinkModel .module-link-target-field-list').val();
    let sourceModuleId = $('#AddSettingLinkModel .module-link-source-module-list').val();
    let sourceFieldId = $('#AddSettingLinkModel .module-link-source-field-list').val();
    let targetModuleLabel = $('#AddSettingLinkModel .module-link-target-module-list').find(':selected').text();
    let targetFieldLabel = $('#AddSettingLinkModel .module-link-target-field-list').find(':selected').text();
    let sourceModuleLabel = $('#AddSettingLinkModel .module-link-source-module-list').find(':selected').text();
    let sourceFieldLabel = $('#AddSettingLinkModel .module-link-target-field-list').find(':selected').text();

    if(sourceModuleId == -1 || sourceFieldId == -1 || targetFieldId == -1 || targetModuleId == -1){
      crm.showErrorMsg("Select all values to create a module link.");
      return;
    }

    let linkObj = {
      'targetModule': targetModuleId,
      'targetField': targetFieldId,
      'sourceModule': sourceModuleId,
      'sourceField': sourceFieldId,
      'isActive': true
    };
    let url = "/api/v1/module-links/";
    let methodType = "POST";

    $.ajax({
      url: url,
      type: methodType,
      data: JSON.stringify(linkObj),
      contentType: "application/json",
    })
    .success(function(result){
      location.reload();
    })
    .error(function(result){
      $("#AddSettingLinkModel").removeClass('open-it');
      crm.showErrorMsg(result.responseJSON.message);
    });
  });

  //when source field is changed
  $(doc).on('change', '#EditSettingsLinkingModel .module-link-source-field-list', function(){
    let sourceFieldDropdown = $(this).parents('.editlinkingpage').find('.module-link-source-field-list');
    let targetModuleDropdown = $(this).parents('.editlinkingpage').find('.module-link-target-module-list');
    let targetFieldDropdown = $(this).parents('.editlinkingpage').find('.module-link-target-field-list');
    let selectedSourceFieldId = parseInt(sourceFieldDropdown.val());
    let selectedTargetModuleId = parseInt(targetModuleDropdown.val());

    linkModules.populateTargetFieldDropdownByTargetModuleIdAndSourceFieldType(selectedTargetModuleId, selectedSourceFieldId, sourceFieldDropdown, targetModuleDropdown, targetFieldDropdown);
  });

  //When target module is changed
  $(doc).on('change', '#EditSettingsLinkingModel .module-link-target-module-list', function(){
    let sourceFieldDropdown = $(this).parents('.editlinkingpage').find('.module-link-source-field-list');
    let targetModuleDropdown = $(this).parents('.editlinkingpage').find('.module-link-target-module-list');
    let targetFieldDropdown = $(this).parents('.editlinkingpage').find('.module-link-target-field-list');
    let selectedSourceFieldId = parseInt(sourceFieldDropdown.val());
    let selectedTargetModuleId = parseInt(targetModuleDropdown.val());

    linkModules.populateTargetFieldDropdownByTargetModuleIdAndSourceFieldType(selectedTargetModuleId, selectedSourceFieldId, sourceFieldDropdown, targetModuleDropdown, targetFieldDropdown);
  });

    //when source field is changed
    $(doc).on('change', '#AddSettingLinkModel .module-link-source-field-list', function(){
      let sourceFieldDropdown = $(this).parents('.editlinkingpage').find('.module-link-source-field-list');
      let targetModuleDropdown = $(this).parents('.editlinkingpage').find('.module-link-target-module-list');
      let targetFieldDropdown = $(this).parents('.editlinkingpage').find('.module-link-target-field-list');
      let selectedSourceFieldId = parseInt(sourceFieldDropdown.val());
      let selectedTargetModuleId = parseInt(targetModuleDropdown.val());
  
      linkModules.populateTargetFieldDropdownByTargetModuleIdAndSourceFieldType(selectedTargetModuleId, selectedSourceFieldId, sourceFieldDropdown, targetModuleDropdown, targetFieldDropdown);
    });
  
    //When target module is changed
    $(doc).on('change', '#AddSettingLinkModel .module-link-target-module-list', function(){
      let sourceFieldDropdown = $(this).parents('.editlinkingpage').find('.module-link-source-field-list');
      let targetModuleDropdown = $(this).parents('.editlinkingpage').find('.module-link-target-module-list');
      let targetFieldDropdown = $(this).parents('.editlinkingpage').find('.module-link-target-field-list');
      let selectedSourceFieldId = parseInt(sourceFieldDropdown.val());
      let selectedTargetModuleId = parseInt(targetModuleDropdown.val());
  
      linkModules.populateTargetFieldDropdownByTargetModuleIdAndSourceFieldType(selectedTargetModuleId, selectedSourceFieldId, sourceFieldDropdown, targetModuleDropdown, targetFieldDropdown);
    });

  $('#settings-module-links-wrapper').on('change', '.status input', function(){
    let linkId = $(this).parents('tr').attr('tr-module-link-id-attr');
    if($(this).is(":checked")){
      linkModules.changeModuleLinkStatus(linkId, true);
    } else {
      linkModules.changeModuleLinkStatus(linkId, false);
    }
  });

  $(doc).on("click", ".settings-module-link-pagination ul li a", function () {
    if ($(this).hasClass("prev-btn")) {
      pageNum =
        parseInt(
          $("#settings-module-links-wrapper .pagination .active").attr(
            "data-page-number"
          )
        ) - 1;
      if (pageNum == 0) {
        $("#settings-module-links-wrapper .pagination .prev-btn").addClass(
          "disable"
        );
        pageNum = 1;
      }
    } else if ($(this).hasClass("next-btn")) {
      pageNum =
        parseInt(
          $("#settings-module-links-wrapper .pagination .active").attr(
            "data-page-number"
          )
        ) + 1;
    } else {
      pageNum = parseInt($(this).attr("data-page-number"));
    }

    linkModules.showModuleLinksList();
  });

  //When source module is changed
  $(doc).on('change', '#AddSettingLinkModel .module-link-source-module-list', function(){
    let selectedSourceModuleId = parseInt($(this).val());
    if(selectedSourceModuleId == -1){
      linkModules.clearEditLinkPopup();
      return;
    }
    let sourceFieldDropdown = $(this).parents('.editlinkingpage').find('.module-link-source-field-list');
    let targetModuleDropdown = $(this).parents('.editlinkingpage').find('.module-link-target-module-list');
    let targetFieldDropdown = $(this).parents('.editlinkingpage').find('.module-link-target-field-list');

    linkModules.populateSourceFieldDropdown(sourceFieldDropdown, selectedSourceModuleId, targetModuleDropdown, targetFieldDropdown);
  });

  //When source module is changed
  $(doc).on('change', '#EditSettingsLinkingModel .module-link-source-module-list', function(){
    let selectedSourceModuleId = parseInt($(this).val());
    if(selectedSourceModuleId == -1){
      linkModules.clearAddLinkPopup();
      return;
    }
    let sourceFieldDropdown = $(this).parents('.editlinkingpage').find('.module-link-source-field-list');
    let targetModuleDropdown = $(this).parents('.editlinkingpage').find('.module-link-target-module-list');
    let targetFieldDropdown = $(this).parents('.editlinkingpage').find('.module-link-target-field-list');

    linkModules.populateSourceFieldDropdown(sourceFieldDropdown, selectedSourceModuleId, targetModuleDropdown, targetFieldDropdown);
  });

  linkModules.showModuleLinksList = function(){
    let numRecords = 10;

    let url = "/settings/link-modules/" + pageNum;
    let data = {
      numRecords: numRecords,
    };
    let methodType = "POST";

    $.ajax({
      url: url,
      type: methodType,
      contentType: "application/json",
      data: JSON.stringify(data),
    })
      .success(function (data, status, xhr) {
        $("#settings-module-links-wrapper").html(data);
        linkModules.renderPaginationBar();
      })
      .error(function (jqXHR, textStatus, errorThrown) {
        crm.showErrorMsg("Some error occured. Please refresh and try again!");
      });
  };

  linkModules.renderPaginationBar = function () {
    let render = "";
    let renderTwoSide = "";
    let countTruncate = 0;
    let dot = '<li><a href="javascript:void(0);" class="spaces">....</a></li>';
    let delta = 1;
    let range = 5;

    let active = "";
    let numberTruncateLeft = parseInt(pageNum) - delta;
    let numberTruncateRight = parseInt(pageNum) + delta;

    let pg = doc.getElementById("settings-link-module-page-numbers");

    for (let pos = 1; pos <= totalPages; pos++) {
      active = pos === parseInt(pageNum) ? "active" : "";
      // truncate
      if (totalPages >= 2 * range - 1) {
        if (
          numberTruncateLeft > 3 &&
          numberTruncateRight < totalPages - 3 + 1
        ) {
          // truncate 2 side
          if (pos >= numberTruncateLeft && pos <= numberTruncateRight) {
            renderTwoSide += linkModules.renderPage(pos, active);
          }
        } else {
          // truncate left side or right side
          if (
            (pageNum < range && pos <= range) ||
            (pageNum > totalPages - range && pos >= totalPages - range + 1) ||
            pos === totalPages ||
            pos === 1
          ) {
            render += linkModules.renderPage(pos, active);
          } else {
            countTruncate++;
            if (countTruncate === 1) render += dot;
          }
        }
      } else {
        // not truncate
        render += linkModules.renderPage(pos, active);
      }
    }
    if (renderTwoSide) {
      renderTwoSide =
        linkModules.renderPage(1) +
        dot +
        renderTwoSide +
        dot +
        linkModules.renderPage(totalPages);
      pg.innerHTML = renderTwoSide;
    } else {
      pg.innerHTML = render;
    }

    if (totalPages == 1) {
      $(".pagination .prev-btn").addClass("disable");
      $(".pagination .next-btn").addClass("disable");
    }
  };

  linkModules.renderPage = function (index, active = "") {
    return ` <li><a href="javascript:void(0);" data-page-number="${index}" class="${active}">${index}</a></li>`;
  };

  linkModules.populateSourceFieldDropdown = function(sourceFieldDropdown, selectedSourceModuleId, targetModuleDropdown, targetFieldDropdown, sourceFieldId, targetModuleId, targetFieldId){
    if(selectedSourceModuleId != -1){
      let url = "/api/v1/modules/" + selectedSourceModuleId + "/fields";
      let methodType = "GET";
      $.ajax({
        url: url,
        type: methodType
      })
      .success(function(result){
        for(let i = sourceFieldDropdown.find('option').length; i>=1; i--){
          sourceFieldDropdown[0].sumo.remove(i-1);
        }
        $.each(result, function(index, field) {
          sourceFieldDropdown[0].sumo.add(field.id, field.label);
        });
        sourceFieldDropdown[0].sumo.add(-1, "None", 0);
        sourceFieldDropdown[0].sumo.unSelectAll();
        sourceFieldDropdown[0].sumo.selectItem(sourceFieldId);
        if(typeof sourceFieldId === "undefined"){
          sourceFieldDropdown[0].sumo.selectItem(0);
        }
        linkModules.populateTargetModuleDropdownOnSourceModuleChange(selectedSourceModuleId, sourceFieldDropdown, targetModuleDropdown, targetFieldDropdown, sourceFieldId, targetModuleId, targetFieldId);
      })
      .error(function(result){
        crm.showErrorMsg("Some error occured. Please refresh and try again.");
      });
    }
  };

  linkModules.populateTargetModuleDropdownOnSourceModuleChange = function(selectedSourceModuleId, sourceFieldDropdown, targetModuleDropdown, targetFieldDropdown, sourceFieldId, targetModuleId, targetFieldId){
    let url = "/api/v1/modules?scope=ORGANIZATION&referenceId=" + orgId;
    $.ajax({
      url: url,
      type: "GET"
    })
    .success(function(result){
      for(let i = targetModuleDropdown.find('option').length; i>=1; i--){
        targetModuleDropdown[0].sumo.remove(i-1);
      }
      $.each(result, function(index, module) {
        if(module.id != selectedSourceModuleId){
          targetModuleDropdown[0].sumo.add(module.id, module.label);
        }
      });
      targetModuleDropdown[0].sumo.add(-1, "None", 0);
      targetModuleDropdown[0].sumo.unSelectAll();
      targetModuleDropdown[0].sumo.selectItem(targetModuleId);
      if(typeof targetModuleId === "undefined"){
        targetModuleDropdown[0].sumo.selectItem(0);
      }
      linkModules.populateTargetFieldDropdownByTargetModuleIdAndSourceFieldType(targetModuleDropdown.val(), sourceFieldDropdown.val(), sourceFieldDropdown, targetModuleDropdown, targetFieldDropdown, sourceFieldId, targetModuleId, targetFieldId);
    })
    .error(function(result){
      crm.showErrorMsg("Some error occured. Please refresh and try again.");
    });
  };

  linkModules.changeModuleLinkStatus = function(linkId, status){
    let url = "/api/v1/module-links/" + parseInt(linkId);
    let methodType = "PUT";
    let obj = {isActive: status};

    $.ajax({
      url: url,
      type: methodType,
      data: JSON.stringify(obj),
      contentType: "application/json",
    })
    .success(function(){

    })
    .error(function(result){
      crm.showErrorMsg(result.responseJSON.message)
    })
  };

  linkModules.populateTargetFieldDropdownByTargetModuleIdAndSourceFieldType = function(selectedTargetModuleId, selectedSourceFieldId, sourceFieldDropdown, targetModuleDropdown, targetFieldDropdown, sourceFieldId, targetModuleId, targetFieldId){
    if(selectedTargetModuleId == -1 || selectedSourceFieldId == -1){
      return;
    }
    let url = "/api/v1/modules/" + selectedTargetModuleId + "/field/" + selectedSourceFieldId;
    let methodType = "GET";
    $.ajax({
      url: url,
      type: methodType
    })
    .success(function(result){
      for(let i = targetFieldDropdown.find('option').length; i>=1; i--){
        targetFieldDropdown[0].sumo.remove(i-1);
      }
      $.each(result, function(index, field) {
        targetFieldDropdown[0].sumo.add(field.id, field.label);
      });
      targetFieldDropdown[0].sumo.add(-1, "None", 0);
      targetFieldDropdown[0].sumo.unSelectAll();
      targetFieldDropdown[0].sumo.selectItem(targetFieldId);
      if(typeof targetFieldId === "undefined"){
        targetFieldDropdown[0].sumo.selectItem(0);
      }
    })
    .error(function(result){
      crm.showErrorMsg("Some error occured. Please refresh and try again.");
    });
  };

  linkModules.clearAddLinkPopup = function(){
    for(let i = $('#AddSettingLinkModel').find('.module-link-source-field-list').find('option').length; i>=1; i--){
      $('#AddSettingLinkModel').find('.module-link-source-field-list')[0].sumo.remove(i-1);
    }
    $('#AddSettingLinkModel').find('.module-link-source-field-list')[0].sumo.add(-1, "None", 0);
    $('#AddSettingLinkModel').find('.module-link-source-field-list')[0].sumo.selectItem(0);

    for(let i = $('#AddSettingLinkModel').find('.module-link-target-module-list').find('option').length; i>=1; i--){
      $('#AddSettingLinkModel').find('.module-link-target-module-list')[0].sumo.remove(i-1);
    }
    $('#AddSettingLinkModel').find('.module-link-target-module-list')[0].sumo.add(-1, "None", 0);
    $('#AddSettingLinkModel').find('.module-link-target-module-list')[0].sumo.selectItem(0);

    for(let i = $('#AddSettingLinkModel').find('.module-link-target-field-list').find('option').length; i>=1; i--){
      $('#AddSettingLinkModel').find('.module-link-target-field-list')[0].sumo.remove(i-1);
    }
    $('#AddSettingLinkModel').find('.module-link-target-field-list')[0].sumo.add(-1, "None", 0);
    $('#AddSettingLinkModel').find('.module-link-target-field-list')[0].sumo.selectItem(0);

  };

  linkModules.clearEditLinkPopup = function(){
    for(let i = $('#EditSettingsLinkingModel').find('.module-link-source-field-list').find('option').length; i>=1; i--){
      $('#EditSettingsLinkingModel').find('.module-link-source-field-list')[0].sumo.remove(i-1);
    }
    $('#EditSettingsLinkingModel').find('.module-link-source-field-list')[0].sumo.add(-1, "None", 0);
    $('#EditSettingsLinkingModel').find('.module-link-source-field-list')[0].sumo.selectItem(0);

    for(let i = $('#EditSettingsLinkingModel').find('.module-link-target-module-list').find('option').length; i>=1; i--){
      $('#EditSettingsLinkingModel').find('.module-link-target-module-list')[0].sumo.remove(i-1);
    }
    $('#EditSettingsLinkingModel').find('.module-link-target-module-list')[0].sumo.add(-1, "None", 0);
    $('#EditSettingsLinkingModel').find('.module-link-target-module-list')[0].sumo.selectItem(0);

    for(let i = $('#EditSettingsLinkingModel').find('.module-link-target-field-list').find('option').length; i>=1; i--){
      $('#EditSettingsLinkingModel').find('.module-link-target-field-list')[0].sumo.remove(i-1);
    }
    $('#EditSettingsLinkingModel').find('.module-link-target-field-list')[0].sumo.add(-1, "None", 0);
    $('#EditSettingsLinkingModel').find('.module-link-target-field-list')[0].sumo.selectItem(0);
  }

})(window, document, $, window.linkModules);