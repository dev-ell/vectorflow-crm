// exposing namespaces in global scope
window.crm = window.crm || {};
window.templates = window.templates || {};

// IIFE
(function (wd, doc, $, templates) {
  let labelRegex = /^[a-zA-Z]+$/;
  let pageNum = 1;
  let enablePagination = false
  let validNewModuleName = true;
  let cloneModuleId = undefined;
  let templatesApiUrl = "/api/v1/templates"

  $(doc).ready(function () {
    if ($(".custom-new-select-3").length > 0) {
      $(".custom-new-select-3").SumoSelect({
        search: true,
        searchText: "Type here.",
      });
    }

    if (enablePagination) {
      templates.renderPaginationBar();
    }

    if (enablePagination) {
      renderDraftPaginationBar();
    }

    $(".select-new").SumoSelect({ search: true, searchText: "Type here." });

    $(".open-pipeline-canvas").on({
      click: function () {
        openPipeline(this);
      },
    });

    $("#newpipelineclkTemplate").on({
      click: function () {
        $("#NewPipelineBodyModel").addClass("open-it");
        $("#pipelineFormHeading").text("Create New Pipeline");
        $("#pipelineNameDiv").removeClass("not-mid");
        $("#moduleNameDiv").removeClass("disabled");
        $("#pipelineName").val("");
        $("#pipelineIdNew").val("");
        $("#comment").text("");
      },
    });

    $(".editOption").on({
      click: function () {
        editPipelineOption(this);
      },
    });

    $(".cloneOption").on({
      click: function () {
        clonePipelineOption(this);
      },
    });

    $(".setDefaultOption").on({
      click: function () {
        setDefaultPipelineOption(this);
      },
    });

    $("#moduleId").on({
      change: function () {
        validatePipelineInfo();
      },
    });

    $("#pipelineName").on({
      blur: function () {
        validatePipelineInfo();
      },
      keyup: hideError,
    });

    $("#saveRolesAsDraftButton").on({
      click: function () {
        saveRolesAsDraft();
      },
    });

    $("#saveModulesAsDraftButton").on({
      click: function () {
        saveModulesAsDraft();
      },
    });

    $(".deleteTemplateBtn").on({
      click: function (e) {
        deleteTemplate(this, e);
      },
    });

    $("#define-template-name").on({
      change: function (e) {
        isTemplateExist(this, e);
      },
    });

    $("#addNewRoleSaveBtn").on({
      click: function (ev) {
        addNewRole(this, ev);
      },
    });

    $(".deleteRolerow").on({
      click: function (ev) {
        removeRoleAssociationWithTemplate(this, ev);
      },
    });

    // $("#gotoReportPageBtn").on({
    //   click: function (ev) {
    //     window.location.href = "/templates/" + templateId + "/reports";
    //   },
    // });

    $('#gotoReportPageBtn').on('click', function(){
      let url ="/api/v1/templates/publish?id=" + templateId;
      let type = "POST";
      let obj = {};
      $.ajax({
        url: url,
        contentType: "application/json",
        method: type,
        data: JSON.stringify(obj),
      })
      .success(function(){
        location.href = "/templates";
      })
      .error(function(){
        crm.showErrorMsg("Some error occured while publishing.");
      });
    });

    $("#edit-role-label-input").on({
      keyup: function (ev) {
        $("#edit-role-label-input")
          .parents(".form-group.upper-group")
          .removeClass("error-msg");
        $("#edit-role-label-input")
          .parents(".form-group.upper-group")
          .find(".error-text")
          .addClass("d-none");
        $("#edit-role-label-input");
        // .parents(".form-group.upper-group")
        // .find(".error-text span.error-msg-tag")
        // .text("Please specify role name");
      },
    });

    $("#define-template-icon").on("change", function () {
      uploadIcon(this);
    });

    $(".roles-three-dots").on("click", function (ev) {
      editRole(this, ev);
    });

    $(".addnewroleclick").on("click", function (ev) {
      $("#edit-role-label-input").val("");
      $("#comment").val("");
    });

    $(".templates-modules-continue-button").on("click", function () {
      if ($("#template-modules-list tr[tr-module-id-attr]").length > 0) {
        location.href = "/templates/" + templateId + "/pipelines";
      } else {
        crm.showErrorMsg("Create atleast one module to continue");
      }
    });

    $("#template-list-view-wrapper").on("click", ".version-history-click", function () {
      $("#Loading").removeClass('d-none');
      $("#VersionHistoryModel").addClass("open-it");
      $("#version-history-content-block").html('');
      let templateId = $(this).parents('tr').attr('template-list-data-id');
      let pageNum = 1;
      let url = "/templates/" + templateId + "/revision-history?pageNum=" + pageNum;

      $.ajax({
        url: url,
        type: "GET"
      })
      .success(function(data){
        $("#Loading").addClass('d-none');
        $("#VersionHistoryModel .zc-popup-sidebar").html(data);
      })
      .error(function(error){
        $("#Loading").addClass('d-none');
        crm.showErrorMsg("Some error occured");
      });
    });

    $("#template-list-view-wrapper").on("click", "#VersionHistoryModel .zc-popup-close", function () {
      $("#VersionHistoryModel").removeClass("open-it");
    });

    $(doc).on('click', ".CustomLead-click", function () {
      $('body').addClass('hidden-scroll');
      $("#CustomizeTempModuleCard").addClass('open-it');
      let moduleId = parseInt($(this).parents('tr').attr('tr-module-id-attr'));
      let moduleLabel = $(this).parents('tr').find('td span.tdname').text().trim();
      $("#CustomizeTempModuleCard .zc-popup-title h2").text("Customize " + moduleLabel + " card");
      templates.setupCustomizeModuleCardPanel(moduleId);
      templates.showCardPreview();
      // $(".selectedjstags").sortable("refresh");
    });

    $(doc).on('change', '.availablejstags input[type="checkbox"]', function () {
      // $(".selectedjstags").sortable("refresh");
      $(this).parents('.zc-checkboxwrap').find(".makeBold").removeClass('d-none');
      $(this).parents('.zc-checkboxwrap').find(".makeBold").removeAttr('style');
      $(this).parents('.zc-checkboxwrap').find(".boldface").addClass('d-none');
      $(this).parents("li").find('.dotsgroup').removeClass('d-none');
  
      if($('.selectedjstags').find('.exclude-sort').length>0){
        if($(this).parents('li').find('.tagcheck').length>0){
          $(this).parents("li").prependTo(".selectedjstags");
        } else{
          $($(this).parents("li")).insertAfter('.selectedjstags li.exclude-sort:last');
        }
      } else {
        $(this).parents("li").prependTo(".selectedjstags");
      }
  
      let countOFSelectedFields = $('.selectedjstags input[type="checkbox"]').length;
      $('.filters-info.Customize-leadCard h2 b').text(countOFSelectedFields);
  
      if ($(".selected-field li").length >= 6) {
        $(".warning-msg").show();
        $(".availabel-field label").addClass("disable");
      }
      if (!this.checked) {
        $(this).parents("li").prependTo(".availablejstags");
        $(".availabel-field label").removeClass("disable");
        $(".warning-msg").hide();
      }
      templates.showCardPreview();
    });
  
    $(doc).on('change', '.selectedjstags input[type="checkbox"]', function () {
      $(this).parents('.zc-checkboxwrap').find(".makeBold").addClass('d-none');
      $(this).parents('.zc-checkboxwrap').find(".boldface").addClass('d-none');
      $(this).parents('.zc-checkboxwrap').find('.lead-label').removeClass("bold-text");
  
      $(this).parents("li").prependTo(".availablejstags");
      $(this).parents("li").find('.dotsgroup').addClass('d-none')
      let countOFSelectedFields = $('.selectedjstags input[type="checkbox"]').length;
      $('.filters-info.Customize-leadCard h2 b').text(countOFSelectedFields);
      if (!this.checked) {
        $(".availabel-field label").removeClass("disable");
        $(".warning-msg").hide();
      }
      templates.showCardPreview();
    });

    $('#CustomizeTempModuleCard').on('click',".makeBold", function() {
      $(this).hide();
      if ($('.zc-checkboxwrap').find('.bold-text').length > 0) {
        $('.zc-checkboxwrap').find('.bold-text').parents('li').removeClass("exclude-sort");
        $('.zc-checkboxwrap').find('.bold-text').parents('li').addClass("drag-fields-list");
      }
      $('.selectedjstags .zc-checkboxwrap .dotsgroup').removeClass('d-none')
      $('.selectedjstags .zc-checkboxwrap').find(".makeBold").removeAttr('style');
      $('.selectedjstags .zc-checkboxwrap').find(".boldface").hide();
      $('.selectedjstags .zc-checkboxwrap').find(".makeBold").removeClass('d-none');
      $(this).parents('.zc-checkboxwrap').find(".makeBold").addClass('d-none');
      $(this).parents('.zc-checkboxwrap').find(".boldface").removeClass('d-none');
      $(this).parents('.zc-checkboxwrap').find(".boldface").removeAttr('style');
      $(this).parents('li').find('.zc-checkboxwrap .dotsgroup').addClass('d-none');
      $(this).parents('li').removeClass("drag-fields-list");
      $(this).parents('li').addClass('exclude-sort');
      $('.zc-checkboxwrap').find('.lead-label').removeClass("bold-text");
      $(this).parents('.zc-checkboxwrap').find('.lead-label').addClass("bold-text");
      if ($('.selectedjstags li').find('.tagcheck').length > 0) {
        $($(this).parents("li")).insertAfter($('.selectedjstags li:first-child'));
      } else {
        $(this).parents("li").prependTo(".selectedjstags");
      }
      templates.showCardPreview();
    });

    $("#CustomizeTempModuleCard .unbold").click(function () {
      $('.selectedjstags .makeBold').removeClass('d-none');
      $(this).hide();
      $(this).parents('.zc-checkboxwrap').find(".boldface").hide();
      $(this).parents('.zc-checkboxwrap').find('.lead-label').removeClass("bold-text");
      $(this).parents('.zc-checkboxwrap').find(".makeBold").show();
    });

    $('.selectedjstags').sortable({
      items: 'li.drag-fields-list',
      cancel: ".exclude-sort",
      axis: 'y',
      containment: 'parent',
      update: function(event, ui) {
        templates.showCardPreview();
      }
    });


    $(doc).on('click', '#CustomizeTempModuleCard button', function(){
      let draftModuleId = parseInt($(this).attr('data-draft-module-id'));
      let selectedFields = [];
      for(let i = 0; i< $('.selectedjstags li').find("label").length; i++){
        selectedFields.push(parseInt($($('.selectedjstags li').find("label")[i]).attr('for').split('-')[1]));
      }
  
      if($('.bold-text').length <=0){
        crm.showErrorMsg("Select one field as bold");
      } else {
        let boldField = parseInt($('.bold-text').attr('for').split('-')[1]);
        let url = "/api/v1/draft/module-card?draftModuleId="+draftModuleId+"&boldField=" + boldField;
  
        $.ajax({
          url:url,
          type:"POST",
          contentType: "application/json",
          data:JSON.stringify(selectedFields)
        })
        .success(function(){
          crm.showSuccessMsg("Card Updated Successfully");
          $("#CustomizeTempModuleCard").removeClass('open-it');
        })
        .error(function(){
          crm.showErrorMsg("Some error occured");
        });
      }
  
    });

    $(doc).on('click', '#CustomizeTempModuleCard .zc-close , #CustomizeTempModuleCard .closepop', function(){
      $('#CustomizeTempModuleCard').removeClass('open-it');
    });

  });

  function checkCountForCard() {
    if ($(".selected-field li").length >= 6) {
      $(".warning-msg").show();
      $(".availabel-field label").addClass("disable");
    }else{
      $(".warning-msg").hide();
      $(".availabel-field label").removeClass("disable");
    }
  };

  $(doc).on("click", ".deleteclonerow", function (ev) {
    removeRoleAssociationWithTemplate(this, ev);
  });

  $(doc).on("click", ".editTemplate", function (ev) {
    editTemplate(this, ev);
  });

  $(doc).on("click", ".deleteclonerow-pipeline", function (ev) {
    removePipelineWithTemplate(this, ev);
  });

  const existingWorkflowCheckUrl = "/wb/api/v1/botify/workflow/exist";
  const workflowTokenUrl = "/wb/authenticate";
  const workflowControllerUrl = "/wb/api/v1/botify/workflow";
  const copyWorkflowUrl = "/wb/api/v1/botify/workflow/copy";
  const enableWorkflowUrl = "/wb/api/v1/botify/workflow/resume";
  const disableWorkflowUrl = "/wb/api/v1/botify/workflow/pause";
  const anchorWorkflowUrl = "/wb/api/v1/botify/workflow/pipeline/anchor";

  function editRole(element, ev) {
    $("body").addClass("hidden-scroll");
    $("#AddNewRoleModel").addClass("open-it");
    let roleId = $(element).data("role-id");
    let roleLabel = $(element).data("role-name");
    let roleDescription = $("#roleDesc_" + roleId)
      .text()
      .trim();

    $("#template-role-id").val(roleId);

    $("#AddNewRoleModel").find("#edit-role-label-input").val(roleLabel);
    $("#AddNewRoleModel").find(".form-comment textarea").val(roleDescription);
    $("#AddNewRoleModel").find("#template-role-id").val(roleId);
  }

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

  function editPipelineOption(element) {
    editPipeline(element);
  }
  function clonePipelineOption(element) {
    clonePipeline(element);
  }
  function setDefaultPipelineOption(element) {
    setAnchorWorkflow(element);
  }

  function openPipeline(element) {
    let pipelineId = element.id.substr(element.id.lastIndexOf("_") + 1);
    let moduleId = $("#" + element.id).attr("data-pipeline-module");
    let templateId = $("#" + element.id).attr("data-template");

    window.location.href =
      "/templates/" +
      +templateId +
      "/module/" +
      +moduleId +
      "/pipeline/" +
      pipelineId;
  }

  function editPipeline(element) {
    $("#NewPipelineBodyModel").addClass("open-it");
    $("#pipelineFormHeading").text("Edit Pipeline");
    $("#pipelineNameDiv").addClass("not-mid");
    $("#moduleNameDiv").addClass("disabled");
    let pipelineName = $(element).attr("data-pipeline-name");
    let pipelineId = $(element).attr("data-pipeline-id");
    let description = $("#description_" + pipelineId)
      .text()
      .trim();
    $("#pipelineIdNew").val(pipelineId);
    $("#pipelineName").val(pipelineName);
    $("#comment").text(description);
  }

  function clonePipeline(element) {
    let pipelineId = $(element).attr("data-pipeline-id");
    let moduleId = $(element).attr("data-pipeline-module");
    let templateId = $(element).attr("data-template");

    $.ajax({
      url: copyWorkflowUrl,
      method: "POST",
      contentType: "application/json",
      excludeFromAjaxSend: true,
      beforeSend: function (xhr, settings) {
        addWorkflowHeaders(xhr, settings);
      },
      data: JSON.stringify({
        bot_id: pipelineId,
        channel_detail_id: moduleId,
        organization_id: templateId, // template id will be treated as organization id in case of template
      }),
      success: function (data, statusText, xhr) {
        if (statusText === "success") {
          window.location.href = "/templates/" + templateId + "/pipelines";
        }
      },
      error: function (xhr, statusText, error) {
        if (xhr.status === 401) {
          getWorkflowToken(function () {
            clonePipeline(element);
          });
        }
      },
      complete: function (xhr, statusText) {},
    });
  }

  function setAnchorWorkflow(element) {
    let pipelineId = $(element).attr("data-pipeline-id");
    let moduleId = $(element).attr("data-pipeline-module");
    let templateId = $(element).attr("data-template");

    $.ajax({
      url: anchorWorkflowUrl,
      contentType: "application/json",
      method: "GET",
      excludeFromAjaxSend: true,
      beforeSend: function (xhr, settings) {
        addWorkflowHeaders(xhr, settings);
      },
      data: { pipelineId, moduleId },
      success: function (data, statusText, xhr) {
        if (xhr.status == 200 && data) {
          crm.showSuccessMsg("Primary pipeline has been successfully updated.");
          window.location.href = "/templates/" + templateId + "/pipelines";
        } else {
          crm.showErrorMsg("err_code: 404 Unable to set pipeline");
        }
      },
      error: function (xhr, statusText, error) {
        if (xhr.status === 401) {
          getWorkflowToken(function () {
            setAnchorWorkflow(element);
          });
        }
      },
      complete: function (xhr, statusText) {},
    });
  }

  function validatePipelineInfo() {
    let pipelineName = $("#pipelineName").val();
    let moduleId = $("#moduleId").val();

    if (isEmpty(pipelineName) || isEmpty(moduleId)) {
      showError("Pipeline name cannot be empty");
      return;
    }

    isPipelineExist(pipelineName, moduleId);
  }

  function isPipelineExist(pipelineName, moduleId) {
    $.ajax({
      url: existingWorkflowCheckUrl,
      type: "GET",
      excludeFromAjaxSend: true,
      beforeSend: function (xhr, settings) {
        addWorkflowHeaders(xhr, settings);
      },
      data: { pipelineName, moduleId },
      contentType: "application/json",
      success: function (isExist, statusText, xhr) {
        if (xhr.status == 200 && !isExist) {
          $("#submitButtonNewForm").on("click", function () {
            // submitForm("newPipelineForm");
          });

          $("#submitButtonEditForm").on("click", function () {
            // submitForm("editPipelineForm");
          });
          hideError();
        }

        if (isExist) {
          showError("Pipeline already exists with this name");
        }
      },
      error: function (xhr, statusText, error) {
        if (xhr.status === 401) {
          getWorkflowToken(function () {
            isPipelineExist(pipelineName, moduleId);
          });
        }
      },
      complete: function (xhr, statusText) {},
    });
  }

  function saveRolesAsDraft() {
    crm.ajaxRequest(
      "/api/v1/templates/" + templateId + "/roles/save", "GET", {},
      function (data) {
        crm.showSuccessMsg("Saved as draft successfully");
      }, function (status, error) {
        crm.showErrorMsg("Faild to save draft");
    });
  }

  function saveModulesAsDraft() {
    crm.ajaxRequest("/templates/" + templateId + "/modules/save-draft", "GET", {},
      function (result) {
        crm.showSuccessMsg("Saved as draft successfully");
      },
      function (status, error) {
        crm.showErrorMsg("Something went wrong");
      });
  }

  function isEmpty(val) {
    return val === null || val === undefined || val.toString().trim() === "";
  }

  function hideError() {
    removeErrorClass();
    hideErrorBox();
  }

  function showError(erroMsg) {
    setErrorMessage(erroMsg);
    addErrorClass();
    showErrorBox();
  }

  function addErrorClass() {
    $("#pipelineNameDiv").addClass("error-msg");
    $("#").addClass("error-msg");
  }

  function removeErrorClass() {
    $("#pipelineNameDiv").removeClass("error-msg");
  }

  function showErrorBox() {
    $(".error-box").css({ display: "flex" });
  }
  function hideErrorBox() {
    $(".error-box").css({ display: "none" });
  }

  function setErrorMessage(erroMsg) {
    $(".validation-error-msg").text(erroMsg);
  }

  function deleteTemplate(element, e) {
    // e.preventDefault();
    let deleteURL = $(element).prop("href");

    $.ajax({
      url: deleteURL,
      contentType: "application/json",
      method: "DELETE",
      success: function (data, statusText, xhr) {
        if (xhr.status == 200 && data) {
          crm.showSuccessMsg("Template Deleted successfully.");
          window.location.href = "/templates";
        } else {
          crm.showErrorMsg("err_code: 404 Unable to set pipeline");
        }
      },
      error: function (xhr, statusText, error) {
        crm.showErrorMsg("Something went wrong");
      },
      complete: function (xhr, statusText) {},
    });
  }

  function uploadIcon(element) {
    let iconFile = element.files[0]; // Get the selected file

    let fileName = $(element).val();

    let iconFileExtension = fileName.split(".").pop().toLowerCase();
    let validFileExtensions = ["svg", "png"];

    if (!validFileExtensions.includes(iconFileExtension)) {
      templates.showTemplateIconError("Please upload a svg or png");
      return;
    }

    let formData = new FormData();
    formData.append("file", iconFile);

    // Send the file to the Java controller using AJAX
    $.ajax({
      url: "/api/v1/templates/upload-icon", // Replace with the actual URL of the Java controller
      type: "POST",
      data: formData,
      contentType: false,
      processData: false,
      success: function (iconURL, xhr, status) {
        $("#define-template-icon-url").val(iconURL);
        templates.hideTemplateIconError();
      },
      error: function (xhr, status, error) {},
    });
  }

  function isTemplateExist(element, ev) {
    let templateIdElement = $(element).siblings(".form-control.d-none").first();
    let templateId = $(templateIdElement).data("template-id");
    let templateName = $(element).val().trim();
    $.ajax({
      url: "/api/v1/templates/is-exist/",
      contentType: "application/json",
      method: "GET",
      data: { templateId: templateId, templateName: templateName },
      success: function (data, statusText, xhr) {
        if (xhr.status == 200 && data) {
          $("#savedefine").addClass("disabled");
          templates.showTemplateNameError("Template name already exists");
        } else {
          $("#savedefine").removeClass("disabled");
        }
      },
      error: function (xhr, statusText, error) {},
      complete: function (xhr, statusText) {},
    });
  }

  function addNewRole(element, ev) {
    //save role in template
    let roleLabel = $("#edit-role-label-input").val().trim();
    let roleDescription = $(".form-comment textarea").val().trim();
    let roleId = $("#template-role-id").val();
    let isValid = true;
    if (
      roleLabel == "" ||
      roleLabel == null ||
      typeof roleLabel === "undefined"
    ) {
      $("#edit-role-label-input")
        .parents(".form-group.upper-group")
        .addClass("error-msg");
      $("#edit-role-label-input")
        .parents(".form-group.upper-group")
        .find(".error-text")
        .removeClass("d-none");
      $("#edit-role-label-input")
        .parents(".form-group.upper-group")
        .find(".error-text span.error-msg-tag")
        .text("Please specify role name");
      isValid = false;
    }

    if (!labelRegex.test(roleLabel)) {
      $("#edit-role-label-input")
        .parents(".form-group.upper-group")
        .addClass("error-msg");
      $("#edit-role-label-input")
        .parents(".form-group.upper-group")
        .find(".error-text")
        .removeClass("d-none");
      $("#edit-role-label-input")
        .parents(".form-group.upper-group")
        .find(".error-text span.error-msg-tag")
        .text("Please enter a valid role name");
      isValid = false;
    }

    //If roleId is empty it means it is a new role else it is an existing role.
    if (isValid) {
      if (roleId == "") {
        createNewRole(roleLabel, roleDescription);
      } else {
        templates.editTemplateRole(roleLabel, roleDescription, roleId);
      }
    }
  }

  function createNewRole(roleLabel, roleDescription) {
    $.ajax({
      url: "/templates/" + templateId + "/role/new",
      contentType: "application/json",
      method: "POST",
      data: JSON.stringify({ name: roleLabel, description: roleDescription }),
      success: function (role, statusText, xhr) {
        if (xhr.status == 200 && role) {
          let tbody = $("#droppableArea tbody");

          let clonedRoleRow = $("#roleRowToClone").clone();

          clonedRoleRow.find("a#roleName").text(roleLabel);
          clonedRoleRow.find("a#roleName").removeAttr("id");

          clonedRoleRow
            .find("figure.navybluedate")
            .text(role.name.toUpperCase()[0]);

          let roleUserAndTime = `${role.createdByUserName} - <span>${role.createdAt}</span>`;
          clonedRoleRow.find("h3.user-name").html(roleUserAndTime);

          clonedRoleRow.find("span#cloneToggleText").text(roleDescription);
          clonedRoleRow.find("span#cloneToggleText").removeAttr("id");

          clonedRoleRow.removeAttr("id");
          $(clonedRoleRow).removeClass("d-none");
          tbody.append(clonedRoleRow);
        } else {
          crm.showErrorMsg("role not created");
        }
      },
      error: function (xhr, statusText, error) {
        crm.showErrorMsg("Something went wrong");
      },
      complete: function (xhr, statusText) {},
    });
    $("#AddNewRoleModel").removeClass("open-it");
  }

  function editTemplate(element, ev) {
    let templateId = $(element).data("template-id");
    // location.href = "/templates/" + templateId + "/define";
  }

  templates.saveNewTemplateRole = function (roleLabel, roleDescription) {
    let url = "/templates/" + templateId + "/role/new";
    let methodType = "POST";
    let roleObj = { label: roleLabel, description: roleDescription };

    $.ajax({
      url: url,
      type: methodType,
      contentType: "application/json",
      data: JSON.stringify(roleObj),
    })
      .success(function () {})
      .error(function () {
        crm.showErrorMsg("Some error occured");
      });
  };

  templates.editTemplateRole = function (roleLabel, roleDescription, roleId) {
    let url = "/templates/" + templateId + "/role/" + roleId;
    let methodType = "PUT";
    let roleObj = {
      name: roleLabel,
      description: roleDescription,
      roleId: roleId,
    };

    $.ajax({
      url: url,
      type: methodType,
      contentType: "application/json",
      data: JSON.stringify(roleObj),
    })
      .success(function () {
        crm.showSuccessMsg("Successfully updated role");
        location.href = "/templates/" + templateId + "/roles";
      })
      .error(function () {
        crm.showErrorMsg("Some error occured");
      });
    $("#AddNewRoleModel").removeClass("open-it");
  };

  templates.getFileExtension = function (file) {
    return file.slice(((file.lastIndexOf(".") - 1) >>> 0) + 2);
  };

  $(doc).on(
    "change",
    "#define-template-industries, #define-template-teamSize",
    function () {
      let selected = $(this).val();
      if (selected != null) {
        $(this)
          .parents(".col-md-12")
          .find(".form-group.upper-group")
          .removeClass("error-msg");
        $(this).parents(".col-md-12").find(".error-text").addClass("d-none");
        $(this)
          .parents(".col-md-12")
          .find(".error-text span.error-msg-tag")
          .text("Field cannot be empty");
      } else {
        $(this)
          .parents(".col-md-12")
          .find(".form-group.upper-group")
          .addClass("error-msg");
        $(this).parents(".col-md-12").find(".error-text").removeClass("d-none");
      }
    }
  );

  //Remove error msg on input box
  $(doc).on("keyup", "#define-template-name", function () {
    if ($("#define-template-name").val() != "") {
      $("#define-template-name")
        .parents(".form-group.upper-group")
        .removeClass("error-msg");
      $("#define-template-name")
        .parents(".form-group.upper-group")
        .find(".error-text")
        .addClass("d-none");
    } else {
      templates.showTemplateNameError("Template name cannot be empty");
    }
  });

  //Remove error msg on input box
  $(doc).on("change", "#define-template-icon", function () {
    if ($("#define-template-icon").val() != "") {
      $("#define-template-icon")
        .parents(".col-md-12")
        .find(".form-group.upper-group")
        .removeClass("error-msg");
      $("#define-template-icon")
        .parents(".dateinput")
        .find(".error-text")
        .addClass("d-none");
    }
    let fileName = $("#define-template-icon").val().split("\\").pop();
    $("#fileNameLabel").text(fileName);
  });

  //roles drag event
  if ($(".drag-item-table").length > 0) {
    $(".drag-item-table").draggable({
      helper: "clone",
      placeholder: "highlight",
      opacity: 0.8,
      zIndex: 9999999,
      revert: "invalid",
      appendTo: "body",
      connectWith: "#droppableArea tbody",
    });
  }

  $("#droppableArea tbody").droppable({
    tolerance: "pointer",
    over: function (event, ui) {
      $(this).prepend(`<tr class='blanktd'>
                <td colspan='4'>
                  <table>
                    <tr>
                      <td></td>
                    </tr> 
                  </table>
                </td>
              </tr>`);
    },
    out: function (event, ui) {
      $(".blanktd").remove().addClass("d-none");
    },
    drop: function (event, ui) {
      let clonedRoleManager;
      let droppedItem = ui.helper.attr("class");
      let clonedRoleDescription = $(ui.draggable[0])
        .find(".dragabletext p")
        .text()
        .trim();
      let clonedRoleLabel = $(ui.draggable[0])
        .find(".dragabletext span")
        .text()
        .trim();
      let roleId = $(ui.draggable[0]).attr("id");
      clonedRoleManager = $("#rolemanager")
        .clone()
        .removeAttr("id")
        .removeAttr("hidden");
      clonedRoleManager.find(".sallrow").data("role-id", roleId);
      clonedRoleManager.removeClass("d-none");
      $(clonedRoleManager).find(".tdname a").text(clonedRoleLabel);
      $(clonedRoleManager)
        .find(".tdtext span.text")
        .text(clonedRoleDescription);
      $(clonedRoleManager).find("#template-existing-role-id").val(roleId);
      $(".blanktd").remove().addClass("d-none");
      $(this).prepend(clonedRoleManager);
      templates.setRoleAssociationWithTemplate(roleId, templateId);

      $("#" + roleId).remove();
    },
  });

  //Clone a role
  $(doc).on("click", ".clonerow", function () {
    $("body").addClass("hidden-scroll");
    $("#AddNewRoleModel").addClass("open-it");
    let roleLabel = $(this).parents("tr").find("span.tdname a").text().trim();
    let roleDescription = $(this)
      .parents("tr")
      .find(".toggle-text")
      .text()
      .trim();
    $("#AddNewRoleModel").find("#edit-role-label-input").val(roleLabel);
    $("#AddNewRoleModel").find(".form-comment textarea").val(roleDescription);
    $("#AddNewRoleModel").find("#template-role-id").val("");
  });

  //Remove error msg on input box
  $(doc).on("keyup", "#AddModule .zc-module-list input", function () {
    $("#AddModule div.form-group").removeClass("error-msg");
    $("#AddModule div.form-group span.error-text").addClass("d-none");
  });

  //When popup is closed
  $(doc).on("click", "#AddModule .closepop, #AddModule .zc-close", function () {
    $("#AddModule").removeClass("open-it");
    $("#AddModule div.form-group input").val("");
  });

  //When popup is closed
  $(doc).on(
    "click",
    "#AddNewRoleModel .closepop, #AddNewRoleModel .zc-close",
    function () {
      $("#AddNewRoleModel").removeClass("open-it");
      $("#AddNewRoleModel div.form-group input").val("");
      $("#AddNewRoleModel").find("#template-role-id").val("");
    }
  );

  //executes when save and continue is clicked in new module
  $(doc).on("click", "#AddModule .zc-btn-row button", function () {
    templates.newModuleValidator();
    if (validNewModuleName) {
      templates.createNewModule(true);
    }
  });

  //executes when save and continue is clicked in new module
  $(doc).on("click", "#CloneModule .zc-btn-row button", function () {
    templates.newModuleValidator();
    if (validNewModuleName) {
      templates.createNewModule(false);
    }
  });

  //executes on clicking save button in define new template
  $(doc).on("click", "#savedefine", function () {
    //validate template data and form submit to save template as draft

    let templateLabel = $("#define-template-name").val().trim();
    let iconFile = $("#define-template-icon").val();
    let iconURL = $("#fileNameLabel").text().trim();
    let industries = $("#define-template-industries").val();
    let teamSize = $("#define-template-teamSize").val();
    let tags = $("#define-template-tags").val();

    let validDetails = true;

    if (
      templateLabel == "" ||
      typeof templateLabel === "undefined" ||
      templateLabel == null
    ) {
      templates.showTemplateNameError("Template name cannot be empty");
      validDetails = false;
    }

    // todo: fix this
    let iconFileExtension = templates.getFileExtension(iconFile);
    if (
      crm.isEmpty(iconURL) &&
      iconFileExtension != "svg" &&
      iconFileExtension != "png"
    ) {
      templates.showTemplateIconError("Please upload a svg or png");
      validDetails = false;
    }

    if (
      (iconFile == "" || typeof iconFile === "undefined" || iconFile == null) &&
      crm.isEmpty(iconURL)
    ) {
      templates.showTemplateIconError("Template icon cannot be empty");
      validDetails = false;
    } else {
      templates.hideTemplateIconError();
    }

    if (industries == null) {
      templates.showTemplateIndustryError("Template industry cannot be empty");
      validDetails = false;
    }

    if (teamSize == null) {
      templates.showTemplateTeamSizeError("Template team size cannot be empty");
      validDetails = false;
    }

    if (validDetails) {
      $("#templateForm").submit();
    }
  });

  //Rename module popup open
  $(doc).on("click", "#template-module-list-rename", function () {
    $("body").addClass("hidden-scroll");
    $("#RenameTemplateModuleName").addClass("open-it");
    let initialModuleLabel = $(this)
      .parents("tr")
      .find(".tdname a")
      .text()
      .trim();
    let moduleId = $(this).parents("tr").attr("tr-module-id-attr");
    $("#RenameTemplateModuleName input.rename-text-box").val(
      initialModuleLabel
    );
    $("#RenameTemplateModuleName input.module-id-text-box").val(moduleId);
    $("#RenameTemplateModuleName .error-rename-module").addClass("d-none");
    $("#RenameTemplateModuleName .rename-module-div").removeClass("error-msg");
  });

  //Rename module submit button clik
  $(doc).on("click", "#RenameTemplateModuleName .zc-btn-primary", function () {
    let changedModuleLabel = $(
      "#RenameTemplateModuleName input.rename-text-box"
    )
      .val()
      .trim();
    let moduleId = parseInt(
      $("#RenameTemplateModuleName input.module-id-text-box").val()
    );
    if (changedModuleLabel == "" || typeof changedModuleLabel === "undefined") {
      $("#RenameTemplateModuleName .error-rename-module").addClass("d-none");
      $("#RenameTemplateModuleName .rename-module-div").removeClass(
        "error-msg"
      );
      $("#RenameTemplateModuleName .error-msg-tag").text(
        "Please specify module name"
      );
    } else {
      let url = mappings.DRAFT_MODULES_BY_ID.replace("{moduleId}", moduleId);
      let updatedData = { label: changedModuleLabel };
      $.ajax({
        url: url,
        type: "PUT",
        data: JSON.stringify(updatedData),
        contentType: "application/json",
        dataType: "json",
      })
        .success(function () {
          $("#RenameTemplateModuleName .error-rename-module").addClass(
            "d-none"
          );
          $("#RenameTemplateModuleName .rename-module-div").removeClass(
            "error-msg"
          );
          $("body").removeClass("hidden-scroll");
          $("#RenameTemplateModuleName").removeClass("open-it");
          $('#template-modules-list tr[tr-module-id-attr="' + moduleId + '"]')
            .find(".tdname")
            .text(changedModuleLabel);
        })
        .error(function () {
          $("#RenameTemplateModuleName .error-rename-module").addClass(
            "d-none"
          );
          $("#RenameTemplateModuleName .rename-module-div").removeClass(
            "error-msg"
          );
          $("#RenameTemplateModuleName .error-msg-tag").text(
            "Module name already exists"
          );
        });
    }
  });

  $(doc).on("click", "li [data-industry-label]", function () {
    let selectedIndustryLabel = $(this).attr("data-industry-label");
    let selectedIndustryId = $(this).attr("data-industry-id");

    $(this)
      .parents(".dropdownsubmenu")
      .find(".zc-btn span")
      .text(selectedIndustryLabel);
    $(this)
      .parents(".dropdownsubmenu")
      .find(".zc-btn span")
      .attr("data-filter-industry-id", selectedIndustryId);
    $(this).parents(".dropdownsubmenu").removeClass("active");
    templates.showTemplatesList();
  });

  $(doc).on("click", ".sort-template-list", function () {
    let sortParameter = $(this).attr("id");
    $(".sort-template-list")
      .parents(".sort-templates")
      .find("li.active")
      .removeClass("active");
    $(this).parents("li").addClass("active");
    $(this).parents(".dropdownsubmenu").removeClass("active");
    templates.showTemplatesList();
  });

  $(doc).on("keyup", ".searchInput", function () {
    // Get the value of the search input
    const searchTerm = this.value.toLowerCase();

    // Get all the dynamic <li> elements
    const liElements = document.querySelectorAll(".bardragable");

    liElements.forEach(function (li) {
      const roleText = li.textContent.toLowerCase();

      if (roleText.includes(searchTerm)) {
        li.style.display = "block"; // Show the <li> element
      } else {
        li.style.display = "none"; // Hide the <li> element
      }
    });
  });

  //On continue button click on roles page
  $(doc).on("click", ".templates-roles-continue-button", function () {
    location.href = "/templates/" + templateId + "/modules";
  });

  //On continue button click on roles page
  // $(doc).on("click", ".templates-modules-continue-button", function () {
  //   location.href = "/templates/" + templateId + "/pipelines";
  // });

  //Modules drag event
  $("#droppableAreaModule tbody").droppable({
    tolerance: "pointer",
    over: function (event, ui) {
      $(this).prepend(`<tr class='blanktd'>
      <td colspan='4'>
        <table>
        <tr>
          <td></td>
        </tr> 
        </table>
      </td>
      </tr>`);
    },
    out: function (event, ui) {
      $(".blanktd").remove().addClass("d-none");
      if (
        $("#droppableAreaModule tbody tr").filter(":visible").find(".tdname")
          .length > 0
      ) {
        $("#droppableAreaModule tbody tr")
          .find(".text-center")
          .addClass("d-none");
      } else {
        $("#droppableAreaModule tbody tr")
          .find(".text-center")
          .removeClass("d-none");
      }
    },
    drop: function (event, ui) {
      //Removing no modules found line
      $("#droppableAreaModule tbody tr")
        .find(".text-center")
        .addClass("d-none");

      let clonedModule;
      let droppedItem = ui.helper.attr("class");
      let clonedModuleLabel = $(
        $(ui.draggable[0]).find(".dragabletext span")[0]
      )
        .text()
        .trim();
      cloneModuleId = $(ui.draggable[0]).attr("exisiting-module-attr-id");
      if (droppedItem.includes("drag-item-modules")) {
        clonedModule = $("#ModuleRow")
          .clone()
          .removeAttr("id")
          .removeAttr("hidden");
        clonedModule.removeClass("d-none");
      }
      $(".blanktd").remove().addClass("d-none");
      $("#CloneModule").addClass("open-it");
      // $(this).prepend(clonedModule);
      // templates.setModuleAssociationWithTemplate(clonedModuleId, templateId);
    },
  });

  //When delete is clicked on a role
  $(doc).on("click", ".deleteclonerow", function () {
    // $(this).closest("tr").remove();
  });

  $(doc).on("click", ".delete-template-module-btn", function () {
    let element = $(this);
    if (
      $("#droppableAreaModule tbody tr").filter(":visible").find(".tdname")
        .length > 0
    ) {
      $("#droppableAreaModule tbody tr")
        .find(".text-center")
        .addClass("d-none");
    } else {
      $("#droppableAreaModule tbody tr")
        .find(".text-center")
        .removeClass("d-none");
    }
    let moduleId = $(this).parents("tr").attr("tr-module-id-attr");
    let url = mappings.DRAFT_MODULES_BY_ID.replace("{moduleId}", moduleId);
    $.ajax({
      url: url,
      type: "DELETE",
    })
      .success(function () {
        $(element).closest("tr").remove();
      })
      .error(function () {
        crm.showErrorMsg("Unable to delete module");
      });
  });

  //Checking if module name already exists in the template
  $(doc).on(
    "blur",
    "#AddModule div.form-group input, #CloneModule div.form-group input, #EditTemplateModule div.form-group input",
    function () {
      let name = $(
        ".template-new-module-model.open-it div.form-group input"
      ).val();
      if (name == null || name == "") {
        $(".template-new-module-model.open-it div.form-group").addClass(
          "error-msg"
        );
        $(
          ".template-new-module-model.open-it div.form-group span.error-text"
        ).removeClass("d-none");
        $(
          ".template-new-module-model.open-it div.form-group span.error-text span"
        ).text("Please specify module name");
        validNewModuleName = false;
      } else {
        let checkUrl =
          "/api/v1/templates/" + templateId + "/module/exists?label=" + name;
        $.ajax({
          url: checkUrl,
          type: "GET",
        }).complete(function (result) {
          if (result.responseText == "true") {
            $(".template-new-module-model.open-it div.form-group").addClass(
              "error-msg"
            );
            $(
              ".template-new-module-model.open-it div.form-group span.error-text"
            ).removeClass("d-none");
            $(
              ".template-new-module-model.open-it div.form-group span.error-text span"
            ).text("Module name already exists");
            validNewModuleName = false;
          } else {
            validNewModuleName = true;
            $(".template-new-module-model.open-it div.form-group").removeClass(
              "error-msg"
            );
            $(
              ".template-new-module-model.open-it div.form-group span.error-text"
            ).addClass("d-none");
          }
        });
      }
    }
  );

  $('#template-list-view-wrapper').on('click', '.template-clone-button', function(){
    let templateToClone = $(this).parents('tr').attr('template-list-data-id');
    let obj = {};
    $.ajax({
      url : templatesApiUrl + "/clone-template?templateId=" + templateToClone,
      type : "POST",
      contentType: "application/json",
      data: JSON.stringify(obj),
    })
    .success(function(data){
      window.location.href = "/templates";
    })
    .error(function(){
      crm.showErrorMsg("Some error occured while cloning template.");
    });
  });


  templates.showTemplateNameError = function (message) {
    $("#define-template-name")
      .parents(".form-group.upper-group")
      .addClass("error-msg");
    $("#define-template-name")
      .parents(".form-group.upper-group")
      .find(".error-text")
      .removeClass("d-none");
    $("#define-template-name")
      .parents(".form-group.upper-group")
      .find(".error-text span.error-msg-tag")
      .text(message);
  };

  templates.showTemplateIconError = function (message) {
    $("#define-template-icon")
      .parents(".col-md-12")
      .find(".form-group.upper-group")
      .addClass("error-msg");
    $(".upload_file")
      .parents(".zc-lead-doc")
      .find(".error-text")
      .removeClass("d-none");
    $(".upload_file")
      .parents(".zc-lead-doc")
      .find(".error-text span.error-msg-tag")
      .text(message);
  };

  templates.hideTemplateIconError = function () {
    $("#define-template-icon")
      .parents(".col-md-12")
      .find(".form-group.upper-group")
      .removeClass("error-msg");
    $(".upload_file")
      .parents(".zc-lead-doc")
      .find(".error-text")
      .addClass("d-none");
  };

  templates.showTemplateIndustryError = function (message) {
    $("#define-template-industries")
      .parents(".col-md-12")
      .find(".form-group.upper-group")
      .addClass("error-msg");
    $("#define-template-industries")
      .parents(".col-md-12")
      .find(".error-text")
      .removeClass("d-none");
    $("#define-template-industries")
      .parents(".col-md-12")
      .find(".error-text span.error-msg-tag")
      .text(message);
  };

  templates.showTemplateTeamSizeError = function (message) {
    $("#define-template-teamSize")
      .parents(".col-md-12")
      .find(".form-group.upper-group")
      .addClass("error-msg");
    $("#define-template-teamSize")
      .parents(".col-md-12")
      .find(".error-text")
      .removeClass("d-none");
    $("#define-template-teamSize")
      .parents(".col-md-12")
      .find(".error-text span.error-msg-tag")
      .text(message);
  };

  //Remove error msg on input box
  $(doc).on("keyup", "#define-template-name", function () {
    if ($("#define-template-name").val() != "") {
      $("#define-template-name")
        .parents(".form-group.upper-group")
        .removeClass("error-msg");
      $("#define-template-name")
        .parents(".form-group.upper-group")
        .find(".error-text")
        .addClass("d-none");
    } else {
      templates.showTemplateNameError("Template name cannot be empty");
    }
  });

  templates.setRoleAssociationWithTemplate = function (roleId, templateId) {
    let url = "/templates/" + templateId + "/roles/" + roleId;
    let methodType = "POST";
    let obj = {};

    $.ajax({
      url: url,
      type: methodType,
      contentType: "application/json",
      data: JSON.stringify(obj),
      success: function (isRoleAssosiated, xhr, statusText) {
          crm.showSuccessMsg("Successfully assosiated role with template");
      },
      error: function (xhr, statusText, error) {
        crm.showErrorMsg("Some error occured");
      },
    });
  };

  function removeRoleAssociationWithTemplate(element, ev) {
    let roleId = $(element).data("role-id");
    let url = "/api/v1/templates/" + templateId + "/role/" + roleId;
    let methodType = "DELETE";

    $.ajax({
      url: url,
      type: methodType,
      contentType: "application/json",
      success: function (isRoleAssosiated, xhr, statusText) {
        if (isRoleAssosiated) {
          crm.showSuccessMsg("Deleted role with template successfully");
          $(element).closest("tr").remove();
        } else {
          crm.showErrorMsg("Role is assosiated with module, Unable to delete");
        }
      },
      error: function (xhr, statusText, error) {
        crm.showErrorMsg("Some error occured");
      },
    });
  }

  function removePipelineWithTemplate(element, ev) {
    let pipelineId = $(element).data("pipeline-id");
    let url = workflowControllerUrl;
    let methodType = "DELETE";

    $.ajax({
      url: url + "?id=" + pipelineId,
      method: methodType,
      contentType: "application/json",
      excludeFromAjaxSend: true,
      beforeSend: function (xhr, settings) {
        addWorkflowHeaders(xhr, settings);
      },
      success: function (data, statusText, xhr) {
        crm.showSuccessMsg("Deleted pipeline successfully");
        $(element).closest("tr").remove();
      },
      error: function (xhr, statusText, error) {
        if (xhr.status === 401) {
          getWorkflowToken(function () {
            removePipelineWithTemplate(element, ev);
          });
        } else {
          crm.showErrorMsg("Some error occured");
        }
      },
      complete: function (xhr, statusText) {},
    });
  }

  templates.renderPaginationBar = function () {
    let render = "";
    let renderTwoSide = "";
    let countTruncate = 0;
    let dot = '<li><a href="javascript:void(0);" class="spaces">....</a></li>';
    let delta = 1;
    let range = 5;

    let active = "";
    let numberTruncateLeft = parseInt(pageNum) - delta;
    let numberTruncateRight = parseInt(pageNum) + delta;

    let pg = doc.getElementById("template-page-numbers");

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

  templates.renderPage = function (index, active = "") {
    return ` <li><a href="javascript:void(0);" data-page-number="${index}" class="${active}">${index}</a></li>`;
  };

  $(doc).on("click", ".template-listing-pagination ul li a", function () {
    if ($(this).hasClass("prev-btn")) {
      pageNum =
        parseInt(
          $("#template-list-view-wrapper .pagination .active").attr(
            "data-page-number"
          )
        ) - 1;
      if (pageNum == 0) {
        $("#template-list-view-wrapper .pagination .prev-btn").addClass(
          "disable"
        );
        pageNum = 1;
      }
    } else if ($(this).hasClass("next-btn")) {
      pageNum =
        parseInt(
          $("#template-list-view-wrapper .pagination .active").attr(
            "data-page-number"
          )
        ) + 1;
    } else {
      pageNum = parseInt($(this).attr("data-page-number"));
    }

    templates.showTemplatesList();
  });

  // draft template pagination logic
  $(doc).on("click", ".template-listing-pagination-draft ul li a", function () {
    if ($(this).hasClass("prev-btn-draft")) {
      pageNum =
        parseInt(
          $("#template-list-view-wrapper-draft .pagination .active").attr(
            "data-page-number"
          )
        ) - 1;
      if (pageNum == 0) {
        $("#template-list-view-wrapper-draft .pagination .prev-btn").addClass(
          "disable"
        );
        pageNum = 1;
      }
    } else if ($(this).hasClass("next-btn-draft")) {
      pageNum =
        parseInt(
          $("#template-list-view-wrapper-draft .pagination .active").attr(
            "data-page-number"
          )
        ) + 1;
    } else {
      pageNum = parseInt($(this).attr("data-page-number"));
    }

    showDraftTemplatesList();
  });

  // draft
  function showDraftTemplatesList() {
    let numRecords = 10;

    let url = "/templates/drafts/list";
    let data = {
      pageNumber: parseInt(pageNum),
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
        $("#template-list-view-wrapper-draft").html(data);
        renderDraftPaginationBar();
      })
      .error(function (jqXHR, textStatus, errorThrown) {
        crm.showErrorMsg("Some error occured. Please refresh and try again!");
      });
  }

  function renderDraftPaginationBar() {
    let render = "";
    let renderTwoSide = "";
    let countTruncate = 0;
    let dot = '<li><a href="javascript:void(0);" class="spaces">....</a></li>';
    let delta = 1;
    let range = 5;

    let active = "";
    let numberTruncateLeft = parseInt(pageNum) - delta;
    let numberTruncateRight = parseInt(pageNum) + delta;

    let pg = doc.getElementById("template-page-numbers-draft");

    for (let pos = 1; pos <= totalDraftPages; pos++) {
      active = pos === parseInt(pageNum) ? "active" : "";
      // truncate
      if (totalDraftPages >= 2 * range - 1) {
        if (
          numberTruncateLeft > 3 &&
          numberTruncateRight < totalDraftPages - 3 + 1
        ) {
          // truncate 2 side
          if (pos >= numberTruncateLeft && pos <= numberTruncateRight) {
            renderTwoSide += renderDraftPage(pos, active);
          }
        } else {
          // truncate left side or right side
          if (
            (pageNum < range && pos <= range) ||
            (pageNum > totalDraftPages - range &&
              pos >= totalDraftPages - range + 1) ||
            pos === totalDraftPages ||
            pos === 1
          ) {
            render += renderDraftPage(pos, active);
          } else {
            countTruncate++;
            if (countTruncate === 1) render += dot;
          }
        }
      } else {
        // not truncate
        render += renderDraftPage(pos, active);
      }
    }
    if (renderTwoSide) {
      renderTwoSide =
        renderDraftPage(1) +
        dot +
        renderTwoSide +
        dot +
        renderDraftPage(totalDraftPages);
      pg.innerHTML = renderTwoSide;
    } else {
      pg.innerHTML = render;
    }

    if (totalDraftPages == 1) {
      $(".pagination .prev-btn-draft").addClass("disable");
      $(".pagination .next-btn-draft").addClass("disable");
    }
  }

  function renderDraftPage(index, active = "") {
    return ` <li><a href="javascript:void(0);" data-page-number="${index}" class="${active}">${index}</a></li>`;
  }

  templates.showTemplatesList = function () {
    let industryFilter = parseInt(templates.getIndustryFilter());
    let sortParameter = templates.getSortParameter();
    let numRecords = 10;

    let url = "/templates/list";
    let filters = [
      { field: "industry", operator: "EQ", value: industryFilter },
    ];
    let sort = { field: sortParameter, direction: "ASC" };
    let data = {
      filters: filters,
      sort: sort,
      pageNumber: parseInt(pageNum),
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
        $("#template-list-view-wrapper").html(data);
        templates.renderPaginationBar();
      })
      .error(function (jqXHR, textStatus, errorThrown) {
        crm.showErrorMsg("Some error occured. Please refresh and try again!");
      });
  };

  templates.getIndustryFilter = function () {
    let industryFilter = $("#template-industry-filter").attr(
      "data-filter-industry-id"
    );
    return industryFilter;
  };

  templates.getSortParameter = function () {
    let sortParameter = $(".sort-template-list")
      .parents(".sort-templates")
      .find("li.active .sort-template-list")
      .attr("id");
    return sortParameter;
  };

  templates.newModuleValidator = function () {
    let moduleLabel = $(
      ".template-new-module-model.open-it div.form-group input"
    )
      .val()
      .trim();
    let validNewModuleNameError = "Enter valid module name";

    if (!validNewModuleName) {
      $(".template-new-module-model.open-it div.form-group").addClass(
        "error-msg"
      );
      $(
        ".template-new-module-model.open-it div.form-group span.error-text"
      ).removeClass("d-none");
      if (moduleLabel == "") {
        validNewModuleNameError = "Please specify module name";
      }
      $(
        ".template-new-module-model.open-it div.form-group span.error-text span"
      ).text(validNewModuleNameError);
    } else {
      $(".template-new-module-model.open-it div.form-group").removeClass(
        "error-msg"
      );
      $(
        ".template-new-module-model.open-it div.form-group span.error-text"
      ).addClass("d-none");
    }
  };

  //Create new module ajax call
  templates.createNewModule = function (createModuleFromScratch) {
    let moduleLabel = $(
      ".template-new-module-model.open-it div.form-group input"
    )
      .val()
      .trim();

    if (
      moduleLabel === "" ||
      typeof moduleLabel === "undefined" ||
      moduleLabel == null
    ) {
      $(".template-new-module-model.open-it div.form-group").addClass(
        "error-msg"
      );
      $(
        ".template-new-module-model.open-it div.form-group span.error-text"
      ).removeClass("d-none");
      $(
        ".template-new-module-model.open-it div.form-group span.error-text span"
      ).text("Please specify module name");
      return;
    }
    let roleTrs = $(
      ".template-new-module-model.open-it table tbody tr[data-template-module-role-id]"
    ).filter(":visible");
    let permissions = {};
    for (let i = 0; i < roleTrs.length; i++) {
      let roleTr = $(roleTrs)[i];
      let roleId = $(roleTr).attr("data-template-module-role-id");
      let checkedPermissionsForRole = [];
      let permissionInputElements = $(roleTr).find("input");
      for (let j = 0; j < permissionInputElements.length; j++) {
        let permissionId = $(permissionInputElements[j]).attr(
          "data-template-module-permission-id"
        );
        let permissionElementChecked = $(permissionInputElements[j]).is(
          ":checked"
        );
        if (permissionElementChecked) {
          checkedPermissionsForRole.push(permissionId);
        }
      }
      permissions[roleId] = checkedPermissionsForRole;
    }

    let formData = {
      label: moduleLabel,
      type: "generic",
      permissions: permissions,
      scope: "template",
      referenceId: templateId,
    };

    let url = mappings.DRAFT_MODULES;
    if (!createModuleFromScratch) {
      url =
        "/api/v1/draft/modules/" + cloneModuleId + "/clone/" + templateId;
      formData = { label: moduleLabel, permissions: permissions, scope: "template", referenceId: templateId};
    }
    $.ajax({
      url: url,
      type: "POST",
      contentType: "application/json",
      data: JSON.stringify(formData),
    })
      .success(function (result) {
        if (createModuleFromScratch) {
          window.location.href =
            "/templates/" +
            templateId +
            "/module/" +
            result.id +
            "/create-layout";
        } else {
          window.location.href =
            "/templates/" +
            templateId +
            "/module/" +
            result.module.id +
            "/layout/" +
            result.layout.id;
        }
      })
      .error(function () {
        crm.showErrorMsg("Some error occured! Please refresh and try again.");
      });
  };

  templates.showCardPreview = function(){

    //To display tags in preview
    if($('.selectedjstags .tagcheck').length>0){
      $('#CustomizeTempModuleCard .cardtag').removeClass('d-none');
    } else {
      $('#CustomizeTempModuleCard .cardtag').addClass('d-none');
    }

    let firstField = $($('#CustomizeTempModuleCard .selectedjstags li:not(:has(.tagcheck)) .lead-label span')[0]).text().trim();
    $('#CustomizeTempModuleCard .f-1').text(firstField);
    let secondField = $($('#CustomizeTempModuleCard .selectedjstags li:not(:has(.tagcheck)) .lead-label span')[1]).text().trim();
    $('#CustomizeTempModuleCard .f-2').text(secondField);
    let thirdField = $($('#CustomizeTempModuleCard .selectedjstags li:not(:has(.tagcheck)) .lead-label span')[2]).text().trim();
    $('#CustomizeTempModuleCard .f-3').text(thirdField);
    let fourthField = $($('#CustomizeTempModuleCard .selectedjstags li:not(:has(.tagcheck)) .lead-label span')[3]).text().trim();
    $('#CustomizeTempModuleCard .f-4').text(fourthField);
    let fifthField = $($('#CustomizeTempModuleCard .selectedjstags li:not(:has(.tagcheck)) .lead-label span')[4]).text().trim();
    $('#CustomizeTempModuleCard .f-5').text(fifthField);
    let sixthField = $($('#CustomizeTempModuleCard .selectedjstags li:not(:has(.tagcheck)) .lead-label span')[5]).text().trim();
    $('#CustomizeTempModuleCard .f-6').text(sixthField);

  };

  templates.setupCustomizeModuleCardPanel = function(moduleId){
    $.ajax({
      url: "/templates/" + templateId + "/customize-module-card/" + moduleId,
      type:"GET"
    })
    .success(function(result){
      $("#CustomizeTempModuleCard .zc-popup-sidebar").html(result);
      $(".selectedjstags").sortable();
      templates.showCardPreview();
      $('.selectedjstags').sortable("destroy");

      // Initialize the sortable again with the same settings
      $('.selectedjstags').sortable({
        items: 'li.drag-fields-list',
        cancel: ".exclude-sort",
        axis: 'y',
        containment: 'parent',
        update: function(event, ui) {
          templates.showCardPreview();
        }
      });

      checkCountForCard();
    })
    .error(function(error){
      crm.showErrorMsg("Some error occured");
    });
  };

  // $(doc).on('click', '#template-module-edit-popup', function(){
  //   let moduleId = $(this).parents('tr').attr('tr-module-id-attr');
  //   let moduleLabel = $(this).parents('tr span.tdname').text().trim();
  //   $("#EditTemplateModule").addClass('open-it');
  //   $('#EditTemplateModule input.rename-text-box').val(moduleLabel);
  // });
})(window, document, $, window.templates);
