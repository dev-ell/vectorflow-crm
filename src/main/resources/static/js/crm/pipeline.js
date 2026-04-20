window.crm = window.crm || {};
window.crm.pipeline = window.crm.pipeline || {};

// IIFE
(function (wd, doc, $, pipeline) {
  // Doing work on the document ready, execution will start from here
  $(doc).ready(function () {
    // Registring events
    $(".newpipelineclk").on("click", pipeline.showNewPipelinForm);

    // this will pass currentTarget of event
    $(".editpipelineclk").on("click", function () {
      showEditPipelineForm(this);
    });

    // this will pass the event
    // $(".editpipelineclk").on('click', showEditPipelinForm2);

    $("#moduleIdNewForm").on({
      change: function () {
        validatePipelineInfo("pipelineNameNewForm", "moduleIdNewForm");
      },
    });

    $("#pipelineNameNewForm").on({
      blur: function () {
        validatePipelineInfo("pipelineNameNewForm", "moduleIdNewForm");
      },
      keyup: hideError,
    });

    $("#pipelineNameEditForm").on({
      blur: function () {
        validatePipelineInfo("pipelineNameEditForm", "moduleIdEditForm");
      },
      keyup: hideError,
    });

    $("#pipelineDescEditForm").on({
      blur: function () {
        $("#submitButtonEditForm").on("click", function () {
          submitForm("editPipelineForm");
        });
      },
    });

    $(".copyPipeline").on({
      click: function () {
        copyPipeline(this);
      },
    });

    $(".pipeline-status").on({
      click: function () {
        togglePipelineStatus(this);
      },
    });

    $(".userinadminclick-dd").on({
      click: function () {
        setAnchorWorkflow(this);
      },
    });

    $(".open-pipeline-canvas").on({
      click: function () {
        openPipeline(this);
      },
    });

    $("#submitButtonNewForm").on("click", function () {
      submitForm("newPipelineForm");
    });

    $("#submitButtonEditForm").on("click", function () {
      submitForm("editPipelineForm");
    });
  });

  let pipelineActionType = "";
  const existingWorkflowCheckUrl = "/wb/api/v1/botify/workflow/exist";
  const workflowTokenUrl = "/wb/authenticate";
  const copyWorkflowUrl = "/wb/api/v1/botify/workflow/copy";
  const enableWorkflowUrl = "/wb/api/v1/botify/workflow/resume";
  const disableWorkflowUrl = "/wb/api/v1/botify/workflow/pause";
  const anchorWorkflowUrl = "/wb/api/v1/botify/workflow/pipeline/anchor";

  function openPipeline(selectedElement) {
    let pipelineId = selectedElement.id.substr(
      selectedElement.id.lastIndexOf("_") + 1
    );
    let moduleId = $("#" + selectedElement.id).attr("data-pipeline-module");

    window.location.href =
      "/settings/module/" + +moduleId + "/pipeline/" + pipelineId;
  }

  function setAnchorWorkflow(selectedElement) {
    let pipelineId = selectedElement.id.substr(
      selectedElement.id.lastIndexOf("_") + 1
    );
    let moduleId = $("#" + selectedElement.id).attr("data-module-id");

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
          window.location.href = "/settings/pipeline";
        } else {
          crm.showErrorMsg("err_code: 404 Unable to set pipeline");
        }
      },
      error: function (xhr, statusText, error) {
        if (xhr.status === 401) {
          getWorkflowToken(function () {
            setAnchorWorkflow(selectedElement);
          });
        }
      },
      complete: function (xhr, statusText) {
      },
    });
  }

  function togglePipelineStatus(pipelineStatusElement) {
    let pipelineStatusId = pipelineStatusElement.id;

    let pipelineId = pipelineStatusId.substr(
      pipelineStatusId.lastIndexOf("_") + 1
    );

    let prevPipelineStatus = $("#" + pipelineStatusId).prop(
      "data-pipeline-status"
    );
    let newPipelineStatus = "";

    if ($("#" + pipelineStatusId).is(":checked")) {
      newPipelineStatus = "yes";
    } else {
      newPipelineStatus = "no";
    }

    if (prevPipelineStatus != newPipelineStatus) {
      $("#" + pipelineStatusId).prop("data-pipeline-status", newPipelineStatus);
    }

    if (newPipelineStatus === "yes") {
      enablePipeline(pipelineId);
    }
    if (newPipelineStatus === "no") {
      disablePipeline(pipelineId);
    }
  }

  function enablePipeline(pipelineId) {
    $.ajax({
      url: enableWorkflowUrl,
      method: "GET",
      contentType: "application/json",
      excludeFromAjaxSend: true,
      data: { id: pipelineId },
      beforeSend: function (xhr, settings) {
        addWorkflowHeaders(xhr, settings);
      },
      success: function (data, statusText, xhr) {
        if (statusText === "success") {
          window.location.href = "/settings/pipeline";
        }
      },
      error: function (xhr, statusText, error) {
        if (xhr.status === 401) {
          getWorkflowToken(function () {
            enablePipeline(pipelineId);
          });
        }
      },
      complete: function (xhr, statusText) {
      },
    });
  }

  function disablePipeline(pipelineId) {
    $.ajax({
      url: disableWorkflowUrl,
      method: "GET",
      excludeFromAjaxSend: true,
      contentType: "application/json",
      beforeSend: function (xhr, settings) {
        addWorkflowHeaders(xhr, settings);
      },
      data: { id: pipelineId },
      success: function (data, statusText, xhr) {
        if (statusText === "success") {
          window.location.href = "/settings/pipeline";
        }
      },
      error: function (xhr, statusText, error) {
        if (xhr.status === 401) {
          getWorkflowToken(function () {
            disablePipeline(pipelineId);
          });
        }
      },
      complete: function (xhr, statusText) {
      },
    });
  }

  function copyPipeline(pipelineElement) {
    let pipelineId = pipelineElement.id.substr(
      pipelineElement.id.lastIndexOf("_") + 1
    );
    let moduleId = $("#" + pipelineElement.id).attr("data-module-id");
    let orgId = $("#" + pipelineElement.id).attr("data-org-id");

    $.ajax({
      url: copyWorkflowUrl,
      method: "POST",
      contentType: "application/json",
      excludeFromAjaxSend: true,
      beforeSend: function (xhr, settings) {
        addWorkflowHeaders(xhr, settings);
      },
      data: JSON.stringify({ bot_id: pipelineId, channel_detail_id: moduleId, organization_id: orgId }),
      success: function (data, statusText, xhr) {
        if (statusText === "success") {
          window.location.href = "/settings/pipeline";
        }
      },
      error: function (xhr, statusText, error) {
        if (xhr.status === 401) {
          getWorkflowToken(function () {
            copyPipeline(pipelineElement);
          });
        }
      },
      complete: function (xhr, statusText) {
      },
    });
  }

  function validatePipelineInfo(pipelineNameElementId, moduleElementId) {
    let pipelineName = pipeline.getPipelineName(pipelineNameElementId);
    let moduleId = pipeline.getModuleId(moduleElementId);

    if (isEmpty(pipelineName) || isEmpty(moduleId)) {
      showError("Pipeline name cannot be empty");
      return;
    }
    pipelineActionType = pipelineNameElementId;

    isPipelineExist(pipelineName, moduleId, pipelineActionType);
  }

  function isPipelineExist(pipelineName, moduleId, pipelineActionType) {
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
            submitForm("newPipelineForm");
          });

          $("#submitButtonEditForm").on("click", function () {
            submitForm("editPipelineForm");
          });
          hideError();
        }

        if (isExist) {
          showError("Pipeline already exists with this name");
          $("#submitButtonNewForm").off();
          $("#submitButtonEditForm").off();
        }
      },
      error: function (xhr, statusText, error) {
        if (xhr.status === 401) {
          getWorkflowToken(function () {
            isPipelineExist(pipelineName, moduleId, pipelineActionType);
          });
        }
        $("#submitButtonNewForm").off();
        $("#submitButtonEditForm").off();
      },
      complete: function (xhr, statusText) {
      },
    });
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

  function isEmpty(val) {
    return val === null || val === undefined || val.toString().trim() === "";
  }

  function showError(erroMsg) {
    setErrorMessage(erroMsg);
    addErrorClass();
    showErrorBox();
  }

  function hideError() {
    removeErrorClass();
    hideErrorBox();
  }

  function addErrorClass() {
    $(".pipeline-name").addClass("error-msg");
  }

  function removeErrorClass() {
    $(".pipeline-name").removeClass("error-msg");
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

  pipeline.getModuleId = function (moduleElementId) {
    return $("#" + moduleElementId).val();
  };

  function setModuleId(moduleElementId, value) {
    let selectedValue = $("#" + moduleElementId)[0].sumo.getSelStr();

    if (selectedValue !== value) {
      $("#" + moduleElementId)[0].sumo.unSelectItem(selectedValue);
      $("#" + moduleElementId)[0].sumo.selectItem(value.toString());
      $("#" + moduleElementId)[0].sumo.reload();
      $("#" + moduleElementId).val(value);
    }
  }

  function setDescription(moduleElementId, value) {
    $("#" + moduleElementId).text(value);
  }

  pipeline.getPipelineName = function (pipelineNameElementId) {
    return $("#" + pipelineNameElementId).val();
  };

  function setPipelineName(pipelineNameElementId, value) {
    return $("#" + pipelineNameElementId).val(value);
  }

  function setPipelineId(pipelineElementId, value) {
    return $("#" + pipelineElementId).val(value);
  }

  pipeline.showNewPipelinForm = function () {
    hideError();
    $("body").addClass("hidden-scroll");
    $("#NewPipelineModel").addClass("open-it");
  };

  pipeline.showEditPipelineFormOld = function () {
    hideError();
    $("body").addClass("hidden-scroll");
    $("#EditPipelineModel").addClass("open-it");
  };

  function makeEditFromVisible() {
    hideError();
    $("body").addClass("hidden-scroll");
    $("#EditPipelineModel").addClass("open-it");
  }

  function showEditPipelineForm(editElementSelector) {
    let pipelineId = $(editElementSelector).attr("id");
    pipelineId = pipelineId.substr(pipelineId.lastIndexOf("_") + 1);

    fillPipelineEditForm(pipelineId);
  }

  function fillPipelineEditForm(pipelineId) {
    let pipelineName = $("#pipelineName_" + pipelineId).attr(
      "data-pipeline-name"
    );
    let moduleId = $("#pipelineModuleId_" + pipelineId).attr(
      "data-pipeline-module"
    );
    let pipelineDesc = $("#pipelineDescription_" + pipelineId).attr(
      "data-pipeline-description"
    );

    // unregistering event handler for unwanted execution
    $("#moduleIdEditForm").off();

    setPipelineId("pipelineIdEditForm", pipelineId);
    setPipelineName("pipelineNameEditForm", pipelineName);
    setModuleId("moduleIdEditForm", moduleId);
    setDescription("pipelineDescEditForm", pipelineDesc);
    hideError();
    makeEditFromVisible();

    // register event handler again
    $("#moduleIdEditForm").on({
      change: function () {
        validatePipelineInfo("pipelineNameEditForm", "moduleIdEditForm");
      },
    });
  }

  function submitForm(formId) {
    let pipelineName;
    if (formId === "editPipelineForm") {
      pipelineName = $("#pipelineNameEditForm").val();
    }
    if (formId === "newPipelineForm") {
      pipelineName = $("#pipelineNameNewForm").val();
    }
    if (isEmpty(pipelineName)) {
      showError("Pipeline name cannot be empty");
      return;
    }
    $("#" + formId).submit();
  }
})(window, document, $, window.crm.pipeline);
