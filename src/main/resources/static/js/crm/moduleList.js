// exposing namespaces in global scope
window.crm = window.crm || {};
window.crm.module = window.crm.module || {};

// IIFE
(function (wd, doc, $, module, undefined) {
  let validNewModuleName = false;
  let currentRoles = [];
  let currentModuleLabel;
  $(doc).ready(function () {
    $("#new-module-name").on("blur", function () {
      let name = $("#new-module-name").val();
      if (name == null || name == "") {
        $("div.title-div").addClass("error-msg");
        $("div.title-div span.error-text").css({ display: "block" });
        $("div.title-div span.error-msg-tag").html(
          "Please specify module name"
        );
        validNewModuleName = false;
      } else {
        let checkUrl = "/api/v1/modules/exists?label=" + name;
        $.ajax({
          url: checkUrl,
          type: "GET",
        }).complete(function (result) {
          if (result.responseText == "true") {
            $("div.title-div").addClass("error-msg");
            $("div.title-div span.error-text").css({ display: "block" });
            $("div.title-div span.error-msg-tag").html(
              "Module name already exists"
            );
            validNewModuleName = false;
          } else {
            validNewModuleName = true;
            $("div.title-div").removeClass("error-msg");
            $("div.title-div span.error-text").css({ display: "none" });
          }
        });
      }
    });

    $("#AddNewModelLayout .closepop").on("click", function () {
      $("#new-module-name").val("");
      $("#selected-roles-new-module")[0].sumo.unSelectAll();
      $(".roles-div").removeClass("error-msg");

      $("div.title-div").removeClass("error-msg");
      $("div.title-div span.error-text").css({ display: "none" });

      $(".roles-div .error-text").css({ display: "none" });
      $("#AddNewModelLayout").removeClass("open-it");
    });

    $(".open-reorder").on({
      click: function () {
        $("#reorderModule").addClass("open-it");
      },
    });

    $("#sortable-container .selected-field").sortable({
      revert: true,
      receive: function (event, ui) {
        // Check if the dropped item is inside the sortable list
        if (!$(ui.item).closest(".selected-field").is($(this))) {
          // Restore the item to its original position if dropped in the wrong place
          $(ui.sender).sortable("cancel");
        }
      },
      update: function (event, ui) {
        // Update the order of the list after sorting
        let sortedItems = $(this).find(".drag-fields-list");
        sortedItems.each(function (index) {
          // Update any relevant data attributes or perform other actions here
          let itemLabel = $(this).find("span").text();
        });
      },
    });

    $("#getOrderButton").on("click", function () {
      updateOrder();
    });
  });

  function updateOrder() {
    let sortedItems = $(".selected-field").find("li");
    let sortedItemsList = [];

    sortedItems.each(function (index) {
      let moduleId = $(this).find("span").data("module-id");
      let moduleLabel = $(this).find("span").data("module-label");
      sortedItemsList.push(moduleId);
    });

    $.ajax({
      url: "/api/v1/modules/reorder",
      type: "POST",
      contentType: "application/json",
      data: JSON.stringify(sortedItemsList),
      success: function (isUpdated, statusText, xhr) {
        crm.showSuccessMsg("Order Successfully updated");
      },
      error: function (xhr, statusText, error) {},
      complete: function (xhr, statusText) {
        window.location.href = "/settings/module";
      },
    });

    $("#reorderModule").removeClass("open-it");
  }

  module.renameModule = function (label, moduleId) {
    $(".rename-module-div").removeClass("error-msg");
    $(".error-rename-module").css({ display: "none" });
    $(".rename-text-box").val(label);
    $(".module-id-text-box").val(moduleId);
    currentModuleLabel = label;
  };

  module.updateModuleName = function () {
    let moduleId = $(".module-id-text-box").val();
    let url = "/api/v1/modules/" + moduleId;
    let newModuleLabel = $(".rename-text-box").val();
    let updatedData = { label: newModuleLabel };

    if (newModuleLabel == "" || newModuleLabel == null) {
      $(".rename-module-div").addClass("error-msg");
      $("span.error-rename-module").css({ display: "block" });
      $("span.error-rename-module span.error-msg-tag").html('Please specify module name');
    } else {
      if (newModuleLabel == currentModuleLabel) {
        $("body").removeClass("hidden-scroll");
        $("#RenameModelName").removeClass("open-it");
      } else {
        $.ajax({
          url: url,
          type: "PUT",
          dataType: "json",
          contentType: "application/json",
          data: JSON.stringify(updatedData),
        })
          .success(function () {
            $(".rename-module-div").removeClass("error-msg");
            $(".error-rename-module").css({ display: "none" });
            $("body").removeClass("hidden-scroll");
            $("#RenameModelName").removeClass("open-it");
            window.location.href = "/settings/module";
          })
          .error(function () {
            $(".rename-module-div").addClass("error-msg");
            $("span.error-rename-module").css({ display: "block" });
            $("span.error-rename-module span.error-msg-tag").html('Module name already exists');
          });
      }
    }
  };

  module.populateModulePermissions = function (id, label) {
    $("#module-label-set-permissions").html("Module Permission - " + label);
    $("#selected-roles-update-module")[0].sumo.unSelectAll();
    $(".module-id-text-box").val(id);
    let url = "/api/v1/modules/" + id + "/roles";
    $.ajax({
      url: url,
      type: "GET",
    }).success(function (result) {
      currentRoles = [];
      for (let i = 0; i < result.length; i++) {
        currentRoles.push("" + result[i]);
        $("#selected-roles-update-module")[0].sumo.selectItem("" + result[i]);
      }
    });
  };

  module.updateModulePermissions = function () {
    let selectedRoles = $("#selected-roles-update-module").val();
    let moduleId = $(".module-id-text-box").val();
    if (selectedRoles == null) {
      $(".roles-div").addClass("error-msg");
      $(".roles-div .error-text").css({ display: "block" });
    } else {
      let compare =
        selectedRoles.length === currentRoles.length &&
        selectedRoles.every(function (element) {
          return currentRoles.includes(element);
        });
      if (compare) {
        $("body").removeClass("hidden-scroll");
        $("#ModulePermissionLead").removeClass("open-it");
      } else {
        let updatePermissionsUrl = "/api/v1/modules/" + moduleId;
        let updateData = { sharedToRoles: selectedRoles };
        $.ajax({
          url: updatePermissionsUrl,
          type: "PUT",
          data: JSON.stringify(updateData),
          contentType: "application/json",
          dataType: "json",
        })
          .success(function () {
            $("body").removeClass("hidden-scroll");
            $("#ModulePermissionLead").removeClass("open-it");
            window.location.href = "/settings/module";
          })
          .error(function () {
            $(".roles-div").addClass("error-msg");
            $(".roles-div .error-text").css({ display: "block" });
          });
      }
    }
  };

  module.checkRoles = function () {
    let selectedRoles = $("#selected-roles-new-module").val();
    if (selectedRoles != null) {
      $(".roles-div").removeClass("error-msg");
      $(".roles-div .error-text").css({ display: "none" });
    } else {
      $(".roles-div").addClass("error-msg");
      $(".roles-div .error-text").css({ display: "block" });
    }
  };

  module.newModuleValidator = function () {
    let selectedRoles = $("#selected-roles-new-module").val();

    if (!validNewModuleName) {
      $(".title-div").addClass("error-msg");
      $(".title-div .error-text").css({ display: "block" });
    } else {
      $(".title-div").removeClass("error-msg");
      $(".title-div .error-text").css({ display: "none" });
    }
    if (selectedRoles == null) {
      $(".roles-div").addClass("error-msg");
      $(".roles-div .error-text").css({ display: "block" });
    } else {
      $(".roles-div").removeClass("error-msg");
      $(".roles-div .error-text").css({ display: "none" });
    }

    if (validNewModuleName && selectedRoles != null) {
      let allPermissions = $("#genModPermissions").text().split(",");
      let formData = {
        'label': $("#new-module-name").val(),
        'type': 'generic',
        'permissions': {},
        'scope': 'org'
      };

      for (let roleIndx = 0; roleIndx < selectedRoles.length; roleIndx++) {
        formData.permissions[selectedRoles[roleIndx]] = allPermissions;
      }

      // Create the module first
      $.ajax({
        url: "/api/v1/modules",
        type: "POST",
        contentType: "application/json",
        data: JSON.stringify(formData)
      }).success(function (result) {
        window.location.href = "/settings/module/" + result.id + "/layout-by-industry";
      }).error(function () {
        crm.showErrorMsg('Some error occured! Please refresh!');
      });
    }
  };
})(window, document, $, window.crm.module);
