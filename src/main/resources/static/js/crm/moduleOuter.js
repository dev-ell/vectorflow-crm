// exposing namespaces in global scope
window.crm = window.crm || {};
window.crm.moduleOuter = window.crm.moduleOuter || {};

// IIFE
(function (wd, doc, $, moduleOuter, undefined) {
  $(doc).ready(function () {
    $(doc).on("keyup", ".module-outer-searchbox", function () {
      let searchText = $(this).find("input").val();
      let searchRegex = new RegExp(searchText, "i");
      let tableRecords = $(".zc-click-module").find("li");
      let matchesFound = 0;
      for (let record = 0; record < tableRecords.length; record++) {
        let label = tableRecords[record].textContent;
        let match = searchRegex.test(label);
        if (match) {
          matchesFound = matchesFound + 1;
        }
        $(tableRecords[record]).toggleClass("row-hide", !match);
      }
      if (matchesFound == "0") {
        $(".zc-click-module").find(".noMatchFound").removeClass("row-hide");
      } else {
        $(".zc-click-module").find(".noMatchFound").addClass("row-hide");
      }
    });
  });
})(window, document, $, window.crm.moduleOuter);
