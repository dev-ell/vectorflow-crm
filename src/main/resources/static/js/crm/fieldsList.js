// exposing namespaces in global scope
window.crm = window.crm || {};
window.crm.fieldsList = window.crm.fieldsList || {};

// IIFE
(function (wd, doc, $, fieldsList, undefined) {
  $(doc).ready(function () {
    $(".createAndEditFieldButton").on("click", function () {
      window.location =
        "/settings/module/" +
        selectedModuleId +
        "/layout/" +
        $(".custom-new-select").val();
    });
  });
  fieldsList.showCreateFieldButton = function () {
    if ($(".custom-new-select").val() == "allFields") {
      let fieldRecords = $(".hovertable").find("tr");
      $(".zc-table-outer .zc-multiactisearch .multiactionbtn").css({
        display: "none",
      });
      for (let field = 1; field < fieldRecords.length; field++) {
        $(fieldRecords[field]).removeClass("field-hide", false);
      }
    } else {
      $(".zc-table-outer .zc-multiactisearch .multiactionbtn").css({
        display: "block",
      });
      let layoutId = $(".custom-new-select").val();
      let moduleId = selectedModuleId;
      let url =
        "/api/v1/modules/" + moduleId + "/layouts/" + layoutId + "/fields";
      $.ajax({
        url: url,
        type: "GET",
      }).success(function (result) {
        let fieldRecords = $(".hovertable").find("tr");
        for (let field = 1; field < fieldRecords.length; field++) {
          $(fieldRecords[field]).removeClass("field-hide");
        }
        for (let field = 1; field < fieldRecords.length; field++) {
          let flag = false;
          let fieldId = $(fieldRecords[field]).find(".field-id-text-box").val();

          for (let x = 0; x < result.length; x++) {
            if (result[x].id == fieldId) {
              flag = true;
            }
          }
          if (!flag) {
            $(fieldRecords[field]).addClass("field-hide");
          }
        }
      });
    }
  };
})(window, document, $, window.crm.fieldsList);
