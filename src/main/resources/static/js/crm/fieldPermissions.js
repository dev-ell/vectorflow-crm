// exposing namespaces in global scope
window.crm = window.crm || {};
window.crm.fieldPermissions = window.crm.fieldPermissions || {};

// IIFE
(function (wd, doc, $, fieldPermissions, undefined) {
  $(doc).ready(function () {
    $.ajax({
      url:
        "/api/v1/modules/" +
        selectedModuleId +
        "/field-permissions/" +
        $(".custom-new-select").val(),
      type: "GET",
      success: function (result) {
        let fieldRecords = $(".hovertable").find("tr");

        for (let field = 1; field < fieldRecords.length; field++) {
          let fieldId = $(fieldRecords[field]).find(".field-id-text-box").val();
          let permission = result[fieldId];
          switch (permission) {
            case "rw":
              $($(fieldRecords[field]).find(".hide-permission")).prop(
                "checked",
                false
              );
              $($(fieldRecords[field]).find(".read-permission")).prop(
                "checked",
                false
              );
              $($(fieldRecords[field]).find(".rw-permission")).prop(
                "checked",
                true
              );
              break;
            case "r":
              $($(fieldRecords[field]).find(".rw-permission")).prop(
                "checked",
                false
              );
              $($(fieldRecords[field]).find(".hide-permission")).prop(
                "checked",
                false
              );
              $($(fieldRecords[field]).find(".read-permission")).prop(
                "checked",
                true
              );
              break;
            case "h":
              $($(fieldRecords[field]).find(".read-permission")).prop(
                "checked",
                false
              );
              $($(fieldRecords[field]).find(".rw-permission")).prop(
                "checked",
                false
              );
              $($(fieldRecords[field]).find(".hide-permission")).prop(
                "checked",
                true
              );
              break;
          }
        }
      },
    });
  });

  fieldPermissions.getFieldPermissionsByRole = function () {
    let roleId = $(".custom-new-select").val();
    let moduleId = selectedModuleId;
    let url = "/api/v1/modules/" + moduleId + "/field-permissions/" + roleId;
    $.ajax({
      url: url,
      type: "GET",
    }).success(function (result) {
      let fieldRecords = $(".hovertable").find("tr");

      for (let field = 1; field < fieldRecords.length; field++) {
        let fieldId = $(fieldRecords[field]).find(".field-id-text-box").val();
        let permission = result[fieldId];
        switch (permission) {
          case "rw":
            $($(fieldRecords[field]).find(".hide-permission")).prop(
              "checked",
              false
            );
            $($(fieldRecords[field]).find(".read-permission")).prop(
              "checked",
              false
            );
            $($(fieldRecords[field]).find(".rw-permission")).prop(
              "checked",
              true
            );
            break;
          case "r":
            $($(fieldRecords[field]).find(".rw-permission")).prop(
              "checked",
              false
            );
            $($(fieldRecords[field]).find(".hide-permission")).prop(
              "checked",
              false
            );
            $($(fieldRecords[field]).find(".read-permission")).prop(
              "checked",
              true
            );
            break;
          case "h":
            $($(fieldRecords[field]).find(".read-permission")).prop(
              "checked",
              false
            );
            $($(fieldRecords[field]).find(".rw-permission")).prop(
              "checked",
              false
            );
            $($(fieldRecords[field]).find(".hide-permission")).prop(
              "checked",
              true
            );
            break;
        }
      }
    });
  };

  fieldPermissions.updateFieldPermission = function (fieldId) {
    let roleId = $(".custom-new-select").val();
    let moduleId = selectedModuleId;
    let newFieldPermission;
    switch (true) {
      case $($(".hide-permission.field-" + fieldId)).is(":checked"):
        newFieldPermission = "h";
        break;
      case $($(".rw-permission.field-" + fieldId)).is(":checked"):
        newFieldPermission = "rw";
        break;
      case $($(".read-permission.field-" + fieldId)).is(":checked"):
        newFieldPermission = "r";
        break;
    }

    switch (newFieldPermission) {
      case "h":
        $(".hide-radio #processing-div-field-" + fieldId).css({
          display: "block",
        });
        break;
      case "rw":
        $(".rw-radio #processing-div-field-" + fieldId).css({
          display: "block",
        });
        break;
      case "r":
        $(".read-radio #processing-div-field-" + fieldId).css({
          display: "block",
        });
        break;
    }

    let url =
      "/api/v1/modules/" +
      moduleId +
      "/field-permissions/" +
      fieldId +
      "?roleId=" +
      roleId +
      "&updatedPermission=" +
      newFieldPermission;
    $.ajax({
      url: url,
      type: "PUT",
      contentType: "application/json",
    })
      .success(() => {
        switch (newFieldPermission) {
          case "h":
            $(".hide-radio #processing-div-field-" + fieldId).css({
              display: "none",
            });
            break;
          case "rw":
            $(".rw-radio #processing-div-field-" + fieldId).css({
              display: "none",
            });
            break;
          case "r":
            $(".read-radio #processing-div-field-" + fieldId).css({
              display: "none",
            });
            break;
        }
        fieldPermissions.showProcessStatus(
          "success",
          "failed",
          "processing",
          fieldId,
          newFieldPermission
        );
      })
      .error(() => {
        switch (newFieldPermission) {
          case "h":
            $(".hide-radio #processing-div-field-" + fieldId).css({
              display: "none",
            });
            break;
          case "rw":
            $(".rw-radio #processing-div-field-" + fieldId).css({
              display: "none",
            });
            break;
          case "r":
            $(".read-radio #processing-div-field-" + fieldId).css({
              display: "none",
            });
            break;
        }
        fieldPermissions.showProcessStatus(
          "failed",
          "success",
          "processing",
          fieldId,
          newFieldPermission
        );
      });
  };

  fieldPermissions.showProcessStatus = function (
    result,
    processToHide1,
    processToHide2,
    fieldId,
    newFieldPermission
  ) {
    $("#" + processToHide1 + "-div-field-" + fieldId).css({ display: "none" });
    $("#" + processToHide2 + "-div-field-" + fieldId).css({ display: "none" });
    switch (newFieldPermission) {
      case "h":
        $(".hide-radio #" + result + "-div-field-" + fieldId).css({
          display: "block",
        });
        setTimeout(function () {
          $(".hide-radio #" + result + "-div-field-" + fieldId).css({
            display: "none",
          });
        }, 3000);
        break;
      case "rw":
        $(".rw-radio #" + result + "-div-field-" + fieldId).css({
          display: "block",
        });
        setTimeout(function () {
          $(".rw-radio #" + result + "-div-field-" + fieldId).css({
            display: "none",
          });
        }, 3000);
        break;
      case "r":
        $(".read-radio #" + result + "-div-field-" + fieldId).css({
          display: "block",
        });
        setTimeout(function () {
          $(".read-radio #" + result + "-div-field-" + fieldId).css({
            display: "none",
          });
        }, 3000);
        break;
    }
  };
})(window, document, $, window.crm.fieldPermissions);
