// exposing namespaces in global scope
window.crm = window.crm || {};
window.crm.templates = window.crm.templates || {};
window.crm.templates.linkModules = window.crm.templates.linkModules || {};

// IIFE
(function (wd, doc, $, linkModules, undefined) {

  let fetchFieldsForModule = false;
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
    $("#AddLinkingModel").addClass("open-it");
  });

  $("#template-link-modules-table").on('click', '#EditLinkingModel .zc-popup-close, #EditLinkingModel .closepop', function(){
    $('#EditLinkingModel').removeClass('open-it');
    fetchFieldsForModule = false;
  });

  $(doc).on('click', '#AddLinkingModel .zc-popup-close, #AddLinkingModel .closepop', function(){
    $('#AddLinkingModel').removeClass('open-it');
    linkModules.clearAddLinkPopup();
  });

  //When edit button is clicked for a module link
  $("#template-link-modules-table").on("click", ".editlinkclk", function () {
    $("body").addClass("hidden-scroll");
    $("#EditLinkingModel").addClass("open-it");
    let moduleLinkId = $(this).parents('tr').attr('tr-module-link-id-attr');
    $("#EditLinkingModel").find('input.edit-module-link-id-input').val(moduleLinkId);
    let targetModuleId = $(this).parents('tr').find('.module-link-target-module').attr('data-attr-target-module-id');
    let targetFieldId = $(this).parents('tr').find('.module-link-target-field').attr('data-attr-target-field-id');
    let sourceModuleId = $(this).parents('tr').find('.module-link-source-module').attr('data-attr-source-module-id');
    let sourceFieldId = $(this).parents('tr').find('.module-link-source-field').attr('data-attr-source-field-id');

    $('#EditLinkingModel .module-link-source-module-list')[0].sumo.unSelectAll();
    $('#EditLinkingModel .module-link-source-module-list')[0].sumo.selectItem( sourceModuleId);
    let sourceFieldDropdown = $('#EditLinkingModel').find('.module-link-source-field-list');
    let targetModuleDropdown = $('#EditLinkingModel').find('.module-link-target-module-list');
    let targetFieldDropdown = $('#EditLinkingModel').find('.module-link-target-field-list');
    linkModules.populateSourceFieldDropdown(sourceFieldDropdown, sourceModuleId, targetModuleDropdown, targetFieldDropdown, sourceFieldId, targetModuleId, targetFieldId);

  });

  //Edit link save button click
  $(doc).on('click', '#EditLinkingModel .continuesaveclk', function(){
    let moduleLinkId =     $("#EditLinkingModel").find('input.edit-module-link-id-input').val().trim();
    let targetModuleId = $('#EditLinkingModel .module-link-target-module-list').val();
    let targetModuleLabel = $('#EditLinkingModel .module-link-target-module-list').find(':selected').text();
    let targetFieldId = $('#EditLinkingModel .module-link-target-field-list').val();
    let targetFieldLabel = $('#EditLinkingModel .module-link-target-field-list').find(':selected').text();
    let sourceModuleId = $('#EditLinkingModel .module-link-source-module-list').val();
    let sourceModuleLabel = $('#EditLinkingModel .module-link-source-module-list').find(':selected').text();
    let sourceFieldId = $('#EditLinkingModel .module-link-source-field-list').val();
    let sourceFieldLabel = $('#EditLinkingModel .module-link-target-field-list').find(':selected').text();
    if(sourceFieldId == -1 || sourceModuleId == -1 || targetModuleId == -1 || targetFieldId == -1){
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
      $("#EditLinkingModel").removeClass("open-it");
      let editedLinkTr = $('[tr-module-link-id-attr="' + moduleLinkId + '"]');
      editedLinkTr.find('span.module-link-target-module').text(targetModuleLabel);
      editedLinkTr.find('span.module-link-source-module').text(sourceModuleLabel);
      editedLinkTr.find('span.module-link-target-field').text(targetFieldLabel);
      editedLinkTr.find('span.module-link-source-field').text(sourceFieldLabel);
    })
    .error(function(result){
      crm.showErrorMsg("Some error occured. Please refresh and try again");
    });
  });

  //Add new link save button click
  $(doc).on('click', '#AddLinkingModel .continuesaveclk', function(){
    let targetModuleId = $('#AddLinkingModel .module-link-target-module-list').val();
    let targetModuleLabel = $('#AddLinkingModel .module-link-target-module-list').find(':selected').text();
    let targetFieldId = $('#AddLinkingModel .module-link-target-field-list').val();
    let targetFieldLabel = $('#AddLinkingModel .module-link-target-field-list').find(':selected').text();
    let sourceModuleId = $('#AddLinkingModel .module-link-source-module-list').val();
    let sourceModuleLabel = $('#AddLinkingModel .module-link-source-module-list').find(':selected').text();
    let sourceFieldId = $('#AddLinkingModel .module-link-source-field-list').val();
    let sourceFieldLabel = $('#AddLinkingModel .module-link-target-field-list').find(':selected').text();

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
      crm.showErrorMsg("Some error occured. Please refresh and try again");
    });
  });

  linkModules.showModuleLinksList = function(){
    let numRecords = 10;

    let url = "/templates/" + templateId + "/module-links/" + pageNum;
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
        $("#template-module-links-wrapper").html(data);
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

    let pg = doc.getElementById("template-link-module-page-numbers");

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
            renderTwoSide += templates.renderPage(pos, active);
          }
        } else {
          // truncate left side or right side
          if (
            (pageNum < range && pos <= range) ||
            (pageNum > totalPages - range && pos >= totalPages - range + 1) ||
            pos === totalPages ||
            pos === 1
          ) {
            render += templates.renderPage(pos, active);
          } else {
            countTruncate++;
            if (countTruncate === 1) render += dot;
          }
        }
      } else {
        // not truncate
        render += templates.renderPage(pos, active);
      }
    }
    if (renderTwoSide) {
      renderTwoSide =
        templates.renderPage(1) +
        dot +
        renderTwoSide +
        dot +
        templates.renderPage(totalPages);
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

  $(doc).on("click", ".template-module-link-pagination ul li a", function () {
    if ($(this).hasClass("prev-btn")) {
      pageNum =
        parseInt(
          $("#template-module-links-wrapper .pagination .active").attr(
            "data-page-number"
          )
        ) - 1;
      if (pageNum == 0) {
        $("#template-module-links-wrapper .pagination .prev-btn").addClass(
          "disable"
        );
        pageNum = 1;
      }
    } else if ($(this).hasClass("next-btn")) {
      pageNum =
        parseInt(
          $("#template-module-links-wrapper .pagination .active").attr(
            "data-page-number"
          )
        ) + 1;
    } else {
      pageNum = parseInt($(this).attr("data-page-number"));
    }

    linkModules.showModuleLinksList();
  });

  //When source module is changed
  $(doc).on('change', '#AddLinkingModel .module-link-source-module-list', function(){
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

  linkModules.populateSourceFieldDropdown = function(sourceFieldDropdown, selectedSourceModuleId, targetModuleDropdown, targetFieldDropdown, sourceFieldId, targetModuleId, targetFieldId){
    if(selectedSourceModuleId != -1){
      let url = mappings.DRAFT_MODULES_FIELDS.replace("{moduleId}", selectedSourceModuleId);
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
    let url = mappings.DRAFT_MODULES +  "?scope=DRAFT&referenceId=" + templateId;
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
      linkModules.populateTargetFieldDropdownByTargetModuleIdAndSourceFieldType(targetModuleDropdown.val(), sourceFieldDropdown.val(), sourceFieldDropdown, targetModuleDropdown, targetFieldDropdown, targetFieldId);
    })
    .error(function(result){
      crm.showErrorMsg("Some error occured. Please refresh and try again.");
    });
  };

  //when source field is changed
  $(doc).on('change', '#AddLinkingModel .module-link-source-field-list', function(){
    let sourceFieldDropdown = $(this).parents('.editlinkingpage').find('.module-link-source-field-list');
    let targetModuleDropdown = $(this).parents('.editlinkingpage').find('.module-link-target-module-list');
    let targetFieldDropdown = $(this).parents('.editlinkingpage').find('.module-link-target-field-list');
    let selectedSourceFieldId = sourceFieldDropdown.val();
    let selectedTargetModuleId = targetModuleDropdown.val();

    if(targetModuleDropdown.val() != -1){
      linkModules.populateTargetFieldDropdownByTargetModuleIdAndSourceFieldType(selectedTargetModuleId, selectedSourceFieldId, sourceFieldDropdown, targetModuleDropdown, targetFieldDropdown);
    }
  });

  //When target module is changed
  $(doc).on('change', '#AddLinkingModel .module-link-target-module-list', function(){
    let selectedTargetModuleId = parseInt($(this).val());
    let sourceFieldDropdown = $(this).parents('.editlinkingpage').find('.module-link-source-field-list');
    let selectedSourceFieldId = sourceFieldDropdown.val();
    let targetModuleDropdown = $(this).parents('.editlinkingpage').find('.module-link-target-module-list');
    let targetFieldDropdown = $(this).parents('.editlinkingpage').find('.module-link-target-field-list');

    if(selectedSourceFieldId != -1 && selectedTargetModuleId != -1){
      linkModules.populateTargetFieldDropdownByTargetModuleIdAndSourceFieldType(selectedTargetModuleId, selectedSourceFieldId, sourceFieldDropdown, targetModuleDropdown, targetFieldDropdown);
    }
  });

  linkModules.populateTargetFieldDropdownByTargetModuleIdAndSourceFieldType = function(selectedTargetModuleId, selectedSourceFieldId, sourceFieldDropdown, targetModuleDropdown, targetFieldDropdown, targetFieldId){
    if(selectedTargetModuleId == -1 || selectedSourceFieldId == -1){
      return;
    }
    let url = mappings.DRAFT_MODULES_FIELDS_BY_FIELD_ID.replace("{moduleId}", selectedTargetModuleId).replace("{fieldId}", selectedSourceFieldId);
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
    for(let i = $('#AddLinkingModel').find('.module-link-source-field-list').find('option').length; i>=1; i--){
      $('#AddLinkingModel').find('.module-link-source-field-list')[0].sumo.remove(i-1);
    }
    $('#AddLinkingModel').find('.module-link-source-field-list')[0].sumo.add(-1, "None", 0);
    $('#AddLinkingModel').find('.module-link-source-field-list')[0].sumo.selectItem(0);

    for(let i = $('#AddLinkingModel').find('.module-link-target-module-list').find('option').length; i>=1; i--){
      $('#AddLinkingModel').find('.module-link-target-module-list')[0].sumo.remove(i-1);
    }
    $('#AddLinkingModel').find('.module-link-target-module-list')[0].sumo.add(-1, "None", 0);
    $('#AddLinkingModel').find('.module-link-target-module-list')[0].sumo.selectItem(0);

    for(let i = $('#AddLinkingModel').find('.module-link-target-field-list').find('option').length; i>=1; i--){
      $('#AddLinkingModel').find('.module-link-target-field-list')[0].sumo.remove(i-1);
    }
    $('#AddLinkingModel').find('.module-link-target-field-list')[0].sumo.add(-1, "None", 0);
    $('#AddLinkingModel').find('.module-link-target-field-list')[0].sumo.selectItem(0);

  };

})(window, document, $, window.crm.templates);
