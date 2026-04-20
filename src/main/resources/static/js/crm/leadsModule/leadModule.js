// exposing namespaces in global scope
window.crm = window.crm || {};
window.crm.lead = window.crm.lead || {};

let validFilters = true;
let sortOrderToggle = true;
let pageNum = 1;
let regexForTagLabel = /^(?=.{1,15}$)(?!\s)[A-Za-z0-9\s]+$/;
let tr;
let typingTimer;
const delay = 1000; // 1 seconds

// IIFE
(function (wd, doc, $, lead, undefined) {
  let util = window.crm.util;

  $(doc).ready(function () {
    $(doc).on("click", "#leads-view-select li", function () {
      if ($(this).attr("id") == "funnel-view") {
        pageNum = 1;
        $('.view-change-dropdown').removeClass('active')
        lead.showView("funnel", 0);
      }
      else if ($(this).attr("id") == "default-view") {
        $('.view-change-dropdown').removeClass('active')
        lead.showView("default", 1);
      }
      else if ($(this).attr("id") == "quarterly-view") {
        $('.view-change-dropdown').removeClass('active')
        pageNum = 1;
        lead.showView("quarterly", 0);
      }
    });

    // Get the page layout object
    if (layoutId != 0) {
      if (layoutId)
        $.ajax({
          url: "/module/" + moduleId + "/layout/" + layoutId,
          type: "GET",
          contentType: "application/json",
        })
          .success(function (result) {
            lead.pageLayoutData = result;
          })
          .error(function () {
          })
          .complete(function () {
          });
    }

    //Add lead: cancel btn click
    $("#AddLeadModel .closepop").on("click", function () {
      $("#AddLeadModel").removeClass("open-it");
      lead.setUpNewForm();
    });

    //Add lead: save btn click
    $("#AddLeadModel .zc-btn-primary").on("click", function () {
      lead.saveNewLead();
    });

    $(doc).on("change", ".timeline-type .custom-new-select", function () {
      lead.showView($(".timeline-type .custom-new-select").val(), 0);
    });

    $(doc).on("change", ".select-all-leads", function () {
      $(
        "#leads-list-table td.tablecheck input[type='checkbox']:not('.select-all-leads')"
      )
        .prop("checked", $(this).is(":checked"))
        .trigger("change");
    });

    $(doc).on(
      "change",
      "#leads-list-table td.tablecheck input[type='checkbox']:not('.select-all-leads')",
      function () {
        lead.showHideColumnsHandler($(this), "leads");
      }
    );

    $(doc).on("change", ".select-all-fields", function () {
      $(
        "ul.colums-to-show-filter li.toggle-checkboxes input[type='checkbox']:not('.select-all-fields')"
      )
        .prop("checked", $(this).is(":checked"))
        .trigger("change");
    });

    $(doc).on(
      "change",
      "ul.colums-to-show-filter li input[type='checkbox']:not('.select-all-fields')",
      function () {
        lead.showHideColumnsHandler($(this), "fields");
      }
    );

    $(doc).on('click', ".displaypopclk", function () {
      $('body').addClass('hidden-scroll');
      $("#DisplayColumnsModel").addClass('open-it')
    });

    $(doc).on("click", "#apply-colum-filter", function () {
      for (let index = 1; index < $(".colums-to-show-filter li.toggle-checkboxes input").length; index++) {
        let fieldName = $($(".colums-to-show-filter li.toggle-checkboxes input")[index]).val().trim();
        let isFieldChecked = $($(".colums-to-show-filter li.toggle-checkboxes input")[index]).is(":checked");
        lead.toggleColumn(fieldName, isFieldChecked);
      }

      $("body").removeClass("hidden-scroll");
      $("#DisplayColumnsModel").removeClass("open-it");
    });

    $(doc).on("click", "#cancel-colum-filter", function () {
      let fieldsIndexCheckList = [];
      let fieldsIndexUncheckList = [];
      $("#leads-list-table tr th").each(function (index) {
        if (
          $(this).attr("data-field-label") &&
          !$(this).hasClass("status-hide")
        ) {
          fieldsIndexCheckList.push(index);
        } else {
          fieldsIndexUncheckList.push(index);
        }
      });

      fieldsIndexCheckList.forEach((fieldIndex) => {
        $(
          "ul.colums-to-show-filter li.toggle-checkboxes:nth-child(" +
          (fieldIndex + 1) +
          ") input"
        ).prop("checked", true);
      });

      fieldsIndexUncheckList.forEach((fieldIndex) => {
        $(
          "ul.colums-to-show-filter li.toggle-checkboxes:nth-child(" +
          (fieldIndex + 1) +
          ") input"
        ).prop("checked", false);
      });
    });

    $(doc).on("change", ".operationType", function () {
      if ($(this).val() === "EXISTS" || $(this).val() === "NOT_EXISTS") {
        $(this).parents(".checkbox-Period").find(".sumoselect-period").css({
          display: "none",
        });
      } else {
        $(this).parents(".checkbox-Period").find(".sumoselect-period").css({
          display: "block",
        });
      }
    });

    $(doc).on(
      "blur",
      ".sumoselect-period .form-group .zc-form-date",
      function () {
        if ($(this).val() == "") {
          $(this).addClass("input-field-error");
          validFilters = false;
        } else {
          $(this).removeClass("input-field-error");
          validFilters = true;
        }
      }
    );

    $(doc).on("change", "#FilterModel input[type='checkbox']", function () {
      if (!$(this).is(":checked")) {
        validFilters = true;
        $(this)
          .parents("li")
          .find(".checkbox-Period .sumoselect-period input")
          .removeClass("input-field-error");
      }
    });

    $(doc).on("click", "#FilterModel button", function () {
      if (
        $("#FilterModel .zc-popup-form").find(".input-field-error").length != 0 || !isValidFilters()
      ) {
        validFilters = false;
        crm.showErrorMsg("Select atleast one filter.");
      }

      if (validFilters) {
        if (viewType == "default") {
          getDocumentsByPage(pageNum, showPagination);
          $('#FilterModel').removeClass('open-it');

        } else {
          getDocumentsByPage2(1);
          $('#FilterModel').removeClass('open-it');
        }
      }
    });

    function isValidFilters() {
      let elem = $('.filter-checkbox').filter(function () { return $(this).find('.checkbox-trigger').is(':checked') && $(this).find('.filterValue').val() })
      return (elem.length > 0);
    }

    $(doc).on("change", ".sort-wrap select", function () {
      if (viewType == "default") {
        crm.lead.showView(viewType, pageNum);
      } else {
        crm.lead.showView(viewType, 0);
      }
    });

    //Delete Btn click: any view
    $("#view-type-wrapper").on("click", "div.btnsubmenu li.delete", function () {
      // Set LeadId in case of funnel/timeline view
      let leadId = $(this).parents('div.vectorcard').attr('data-id');
      // Set LeadId in case of default view
      if (!leadId) {
        leadId = $(this).parents('tr').find('span.lead-id').attr('data-id');
      }
      $("#ConfirmationPopup").find('#id-to-delete').attr('value', leadId);
      $("#ConfirmationPopup").find('h2').text("Delete Record");
      $("#ConfirmationPopup").find("span.confirm-message").text("Are you sure you want to delete the record with id: " + leadId);
      $("#ConfirmationPopup").addClass("open-it");
    });

    $("#ConfirmationPopup").on("click", '.zc-btn-primary', function () {
      let leadId = $("#ConfirmationPopup").find('#id-to-delete').attr('value');
      let docElement = $('.vectorcard-main .vectorcard[data-id="' + leadId + '"]');
      if (docElement.length == 0) {
        docElement = $("#leads-list-table").find("tr[data-id='" + leadId + "']");
      }
      let url = "/api/data/v1/modules/" + moduleId + "/" + leadId;
      $.ajax({
        url: url,
        type: "DELETE",
        contentType: 'application/json',
      }).success(function (result) {
        $("#ConfirmationPopup").removeClass("open-it");
        docElement.remove();
        crm.showSuccessMsg('Deleted Successfully!');
      }).error(function () {
        crm.showErrorMsg('Some error occured while deleting document!');
      });
    });

    $(doc).on("click", ".view-type-wrapper .pagination ul li a", function () {

      if ($(this).hasClass("prev-btn")) {
        pageNum = parseInt($("div.default-view-table .pagination .active").attr("data-page-number")) - 1;
        if (pageNum == 0) {
          $('div.default-view-table .pagination .prev-btn').addClass("disable");
          pageNum = 1;
        }
      } else if ($(this).hasClass("next-btn")) {
        pageNum = parseInt($("div.default-view-table .pagination .active").attr("data-page-number")) + 1;
      } else {
        pageNum = $(this).attr("data-page-number");
      }

      lead.showView("default", pageNum);
      // lead.renderPaginationBar();

    });

    $(doc).on("click", ".sales-all", function () {
      sortOrderToggle = !sortOrderToggle;
      lead.showView(viewType, (viewType == "default") ? 1 : 0);
      if (viewType == "default") {
        // lead.renderPaginationBar();
      }
    });

    $(doc).on('click', '.tag-tool > a', function (e) {
      if ($(this).parents('.tag-tool').hasClass("active")) {
        $(this).parents('.tag-tool').removeClass("active");
      } else {
        $(".tag-tool").removeClass('active');
        $(this).parents('.tag-tool').addClass("active");
      }

    });

    $(doc).on("click", function (e) {
      if (!$(e.target).parents().is(".tag-tool")) {
        $(".tag-tool").removeClass("active");
      }
    });

    //open the popup for manage tags
    $(".btnsubmenu.btnsetting").on('click', ".ManageTag-click", function () {
      $('body').addClass('hidden-scroll');
      $("#ManageTagModel").addClass('open-it')
    });

    //mark active on selected color for creating new tag
    $(doc).on('click', '.new-tag-color-select li', function () {

      $(".new-tag-color-select li a span.active").removeClass("active");
      $(this).find("a span").addClass("active");
      let selectedColorRgb = $(".new-tag-color-select li a span.active").css("background-color");
      let selectedColorHex = lead.rgbToHex(selectedColorRgb);
      $($(".color-dot")[0]).css({
        "background-color": selectedColorHex
      });

    });

    //creating new tag and checking for validation errors
    $(doc).on('click', '#ManageTagModel .adder-wrap .multiactionbtn .addleadclk', function () {
      let newTagLabel = $("#new-tag-label").val().trim();
      if (typeof newTagLabel === "undefined" || newTagLabel == "" || newTagLabel == null) {
        $(".zc-add-new .upper-group").css({
          "display": "block"
        });
        $(".zc-add-new .upper-group span.error-text").text("Please provide a tag label");
        $("#new-tag-label").parents(".zcnew-tag").addClass("error-msg");
        return;
      }
      let selectedColorRgb = $(".new-tag-color-select li a span.active").css("background-color");
      let selectedColorHex = lead.rgbToHex(selectedColorRgb);
      let countOfTags = $('.tag-limit p span').text();
      let tagsCountLimit = 25;
      if (parseInt(countOfTags) >= tagsCountLimit) {
        crm.showErrorMsg("No more tags can be added as the limit is reached");
        return;
      }

      let existingTagLabels = [];
      for (let i = 1; i < $('tbody figure.circleTag').length; i++) {
        existingTagLabels.push($($('tbody figure.circleTag')[i]).text().trim().toLowerCase());
      }

      if (!regexForTagLabel.test(newTagLabel)) {
        $(".zc-add-new .upper-group").css({
          "display": "block"
        });
        $(".zc-add-new .upper-group span.error-text").text("Please provide a valid tag label");
        $("#new-tag-label").parents(".zcnew-tag").addClass("error-msg");
      } else {
        if (existingTagLabels.includes(newTagLabel.toLowerCase())) {
          $(".zc-add-new .upper-group").css({
            "display": "block"
          });
          $("#new-tag-label").parents(".zcnew-tag").addClass("error-msg");
        } else {
          $("#new-tag-label").parents(".zcnew-tag").removeAttr("style");
          let data = { label: newTagLabel, color: selectedColorHex, scope: "org" };

          $.ajax({
            url: "/api/v1/tags",
            type: "POST",
            contentType: 'application/json',
            data: JSON.stringify(data),
          })
            .success(function (result) {
              let newTr = $($("tbody tr:first")).clone().removeAttr("hidden").attr("data-tag-id", result.id);
              newTr.find("figure.circleTag").css({ "background-color": result.color });
              newTr.find("figure.circleTag").text(result.label);
              $("#ManageTagModel tbody").append(newTr);
              $('.tag-limit p span').text(parseInt($('.tag-limit p span').text()) + 1);
              $(".zc-empty-group").css({
                "display": "none"
              });
              $('.upper-group').css({
                "display": "none"
              });
              $("#new-tag-label").parents(".zcnew-tag").removeClass("error-msg");
              $("#new-tag-label").val("");
            })
            .error(function () {
              $(".zc-add-new .upper-group").css({
                "display": "block"
              });
              $("#new-tag-label").parents(".zcnew-tag").addClass("error-msg");
            });
        }
      }

    });

    $(doc).on('click', '#ManageTagModel .zc-popup-close', function () {
      $("#new-tag-label").text("");

      $(".zc-add-new .upper-group span.error-text").text("");
      $("#new-tag-label").parents(".zcnew-tag").removeClass("error-msg");
    });

    //Delete a tag
    $(doc).on('click', '#ManageTagModel .zc-remove-delate', function () {
      tr = $(this).parents("tr");
      let tagId = $(this).parents("tr").attr("data-tag-id");
      $('#deleteTagModel').addClass("open-it");
      $('#deleteTagModel .report-wrap').text("The tag '" + tr.find("figure.circleTag").text() + "' will be removed from all documents associated with it. Are you sure you want to delete?");
      $('#deleteTagModel input').val(tagId);
    });

    $(doc).on('click', '#deleteTagModel .cancel-delete', function () {
      $('#deleteTagModel').removeClass("open-it");
    });

    $(doc).on('click', "#deleteTagModel button", function () {
      let tagId = parseInt($('#deleteTagModel input').val().replace(/,/g, ""));
      $.ajax({
        url: "/api/v1/tags/" + tagId + "?moduleId=" + moduleId,
        type: "DELETE"
      })
        .success(function () {
          $('.tag-limit p span').text(parseInt($('.tag-limit p span').text()) - 1);
          tr.remove();
          $('#deleteTagModel').removeClass("open-it");
          if (parseInt($('.tag-limit p span').text()) == 0) {
            $(".zc-empty-group").css({
              "display": "flex"
            });
          }
          crm.showSuccessMsg('Tag Deleted Successfully!');
          if (viewType == "default") {
            crm.lead.showView(viewType, pageNum);
          } else {
            crm.lead.showView(viewType, 0);
          }
        })
        .error(function () {
          $('#deleteTagModel').removeClass("open-it");
          crm.showErrorMsg('Some error occured while deleting tag!');
        });
    });

    //This executes when edit button is clicked for a tag and the popup is opened
    $(doc).on('click', ".tag-edit-btn", function () {
      if ($($(this).parents("tr").find('.manage-tag-editer')).css('display') === 'none') {
        let tagColorRgb = $(this).parents("tr").find("figure.circleTag").css("background-color");
        let tagColorHex = lead.rgbToHex(tagColorRgb);
        $(this).parents("tr").find('.color-dot').css({
          "background-color": tagColorHex
        });
        $(this).parents("tr").find(".edit-tag-color-select li a span.active").removeClass("active");
        for (let i = 0; i < 9; i++) {
          if ($($(this).parents("tr").find(".edit-tag-color-select li a span")[i]).css("background-color") === tagColorRgb) {
            $($(this).parents("tr").find(".edit-tag-color-select li a span")[i]).addClass("active");
          }
        }
        $(this).parents("tr").find('.manage-tag-editer').show();
        $(this).parents("tr").find(".tag-detailer").hide();
        $(this).parents("tr").find('.manage-tag-editer input').val($(this).parents("tr").find('figure.circleTag').text().trim());
      }
    });

    //mark selected color as active
    $(doc).on('click', '.edit-tag-color-select li', function () {

      $(this).parents("tr").find(".edit-tag-color-select li a span.active").removeClass("active");
      $(this).find("a span").addClass("active");
      let selectedColorRgb = $(this).find("a span").css("background-color");
      let selectedColorHex = lead.rgbToHex(selectedColorRgb);
      $(this).parents("tr").find('.manage-tag-editer .color-dot').css({
        "background-color": selectedColorHex
      });
    });

    //check for validation when updating tag and update if validations are passed
    $(doc).on('click', '.multiactionbtn .update-tag-btn', function () {
      let previousTagLabel = $(this).parents("tr").find("figure.circleTag").text();
      let tagId = $(this).parents("tr").attr("data-tag-id");
      let newTagLabel = $(this).parents("tr").find('.manage-tag-editer input').val().trim();
      let newTagColorRgb = $(this).parents("tr").find("ul li a span.active").css("background-color");
      let newTagColorHex = lead.rgbToHex(newTagColorRgb);
      let tr = $(this).parents("tr");

      let existingTagLabels = [];
      for (let i = 1; i < $('tbody figure.circleTag').length; i++) {
        if ($($('tbody figure.circleTag')[i]).text().trim().toLowerCase() != previousTagLabel.trim().toLowerCase()) {
          existingTagLabels.push($($('tbody figure.circleTag')[i]).text().trim().toLowerCase());
        }
      }

      if (!regexForTagLabel.test(newTagLabel)) {
        tr.find(".upper-group").css({ "display": "block" });
        $(this).parents(".tag-adder").find(".zcnew-tag").addClass("error-msg");
      } else {
        if (existingTagLabels.includes(newTagLabel.toLowerCase())) {
          //TODO show error that albel already exists
          tr.find(".upper-group").css({ "display": "block" });
          $(this).parents(".tag-adder").find(".zcnew-tag").addClass("error-msg");
        } else {
          $("#new-tag-label").parents(".zcnew-tag").removeAttr("style");
          let data = { id: tagId, label: newTagLabel, color: newTagColorHex };

          $.ajax({
            url: "/api/v1/tags/" + tagId,
            type: "PUT",
            contentType: 'application/json',
            data: JSON.stringify(data),
          })
            .success(function (result) {
              tr.find('.manage-tag-editer').hide();
              tr.find(".tag-detailer").show()
              tr.find("figure.circleTag").css({ "background-color": result.color });
              tr.find("figure.circleTag").text(result.label);
              tr.find(".upper-group").css({ "display": "none" });
              tr.find(".zcnew-tag").removeClass("error-msg");
              if (viewType == "default") {
                crm.lead.showView(viewType, pageNum);
              } else {
                crm.lead.showView(viewType, 0);
              }
            })
            .error(function () {
              //TODO add error msg
              tr.find(".upper-group").css({ "display": "block" });
              tr.find(".zcnew-tag").addClass("error-msg");
            });
        }
      }
    });

    //This executes when cancel button is clicked while editing a tag
    $(doc).on('click', ".change-close", function () {
      $(this).parents("tr").find('.manage-tag-editer input').val("");
      $(this).parents("tr").find('.manage-tag-editer').hide();
      $(this).parents("tr").find(".tag-detailer").show();
    });

    //Executes when a checkbox on a lead is toggled
    $(doc).on('change', '.lead-select.zc-checkboxwrap .md-checkbox input', function () {
      let totalSelectedLeads = $('.lead-select.zc-checkboxwrap .md-checkbox input:checked').length;
      $('.clearcardstrip .countdiv').text(totalSelectedLeads);

      if ($(this).is(":checked")) {
        $('.clearcardstrip').removeClass('d-none');
        $('.vector-top-wrap').addClass('csclearrow');
      } else if (totalSelectedLeads === 0) {
        $('.clearcardstrip').addClass('d-none');
        $('.vector-top-wrap').removeClass('csclearrow');
      }
    });

    //Executes when clear button is clicked.
    $(doc).on('click', ".clearcardbtn", function () {
      $('.clearcardstrip .countdiv').text('0');
      $('.clearcard').addClass('d-none');
      $('.vector-top-wrap').removeClass('csclearrow');
      $('.lead-select.zc-checkboxwrap .md-checkbox input:checked').parents('.zc-checkboxwrap').removeClass('inputcheck');
      $('.lead-select.zc-checkboxwrap .md-checkbox input:checked').prop('checked', false);
    });

    $(doc).on("click", ".clearcard .addtagclick", function () {
      $("body").addClass("hidden-scroll");
      $("#AddNewtagsBulkModel").addClass("open-it");
      $("#AddNewtagsBulkModel  .selected_list > .option:visible").remove();
    });

    $('.selection-items input[type="text"]').on('keydown, keyup', function () {
      //get a reference to the text input value
      let texInputValue = $('#bulk-add-tag-tagger').val();

      //show the text input value in the UI
      $('#message p span').html(texInputValue);
    });

    $(doc).on('keyup', '#AddNewtagsBulkModel .add-tag-dropdown input', function () {
      let searchVal = $(this).val().trim();

      let itemsToFilter = $('.options_list div[data-value]').filter(":visible");

      if (searchVal != '') {
        itemsToFilter.css({ "display": "none" });
        itemsToFilter.filter(' [data-value*="' + searchVal.toLowerCase() + '"]').css({ "display": "inline-flex" })
        $('.add-tag-dropdown .drop-wrap').css('display', 'flex');
      } else {
        $('.add-tag-dropdown .drop-wrap').hide();

        let selectedTagsToAdd = [];

        $('#AddNewtagsBulkModel .selected_list div').not(':hidden').each(function () {
          let attrValue = $(this).attr('data-value');
          selectedTagsToAdd.push(attrValue);
        });
        let allOptions = $('.options_list div[data-value]').filter(function (index) {
          let dataValue = $(this).attr("data-value");
          return selectedTagsToAdd.indexOf(dataValue) === -1;
        });

        allOptions.css({
          "display": "inline-flex"
        });
      }
    });

    $(doc).on('click', '#AddNewtagsBulkModel .selected_list .remove_item-1', function () {
      $('#AddNewtagsBulkModel .options_list .option-' + $(this).parents('.option').attr('data-tag-id')).removeClass('d-none');
      $(this).parents('.option').remove();

      if ($("#AddNewtagsBulkModel .selected_list .option").length - 1 < 1) {
        lead.disableSaveBtn();
      }
    });

    $(doc).on('click', '#RemovetagModel .selected_list .remove_item-1', function () {
      $('#RemovetagModel .options_list .option-' + $(this).parents('.option').attr('data-tag-id')).removeClass('d-none');
      $(this).parents('.option').remove();
    });

    //mark active on selected color for creating new tag
    $(doc).on('click', '#AddNewtagsBulkModel .new-tag-color-select li', function () {

      let newTagLabel = $('#AddNewtagsBulkModel .new-tag span').text().trim();
      $("#AddNewtagsBulkModel .new-tag-color-select li a span.active").removeClass("active");
      $(this).find("a span").addClass("active");
      let selectedColorRgb = $("#AddNewtagsBulkModel .new-tag-color-select li a span.active").css("background-color");
      let selectedColorHex = lead.rgbToHex(selectedColorRgb);
      $($("#AddNewtagsBulkModel .color-dot")[0]).css({
        "background-color": selectedColorHex
      });

      let tagsCountLimit = 25;
      let numberOfTags = parseInt($("#AddNewtagsBulkModel .number-of-tags").val());
      if (numberOfTags >= tagsCountLimit) {
        crm.showErrorMsg("No more tags can be added as the limit is reached");
        return;
      }

      let existingTagLabels = [];
      for (let i = 0; i < $("#AddNewtagsBulkModel .options_list div.option span .tag-labels").length; i++) {
        existingTagLabels.push($($("#AddNewtagsBulkModel .options_list div.option span .tag-labels")[i]).text().trim().toLowerCase());
      }

      if (!regexForTagLabel.test(newTagLabel)) {
        $("#AddNewtagsBulkModel .tag-adder .upper-group").css({
          "display": "block"
        });
        $('#AddNewtagsBulkModel .add-tag-dropdown input').parents(".zcnew-tag").addClass("error-msg");
        $('#AddNewtagsBulkModel .upper-group span.error-text').text("Please provide a valid tag label");
      } else {
        if (existingTagLabels.includes(newTagLabel.toLowerCase())) {
          $("#AddNewtagsBulkModel .tag-adder .upper-group").css({
            "display": "block"
          });
          $('#AddNewtagsBulkModel .add-tag-dropdown input').parents(".zcnew-tag").addClass("error-msg");
        } else {
          $("#AddNewtagsBulkModel .new-tag span").parents(".zcnew-tag").removeAttr("style");
          let data = { label: newTagLabel, color: selectedColorHex, scope: "org" };

          $.ajax({
            url: "/api/v1/tags",
            type: "POST",
            contentType: 'application/json',
            data: JSON.stringify(data),
          })
            .success(function (result) {
              lead.enableSaveBtn();
              let newTag = $($("#AddNewtagsBulkModel .selected_list .option:first")).clone().removeAttr("hidden").attr("data-tag-id", result.id);
              newTag.attr("data-value", result.label);
              newTag.find(".zc-green-badge").css({ "background-color": result.color });
              newTag.find(".new-added-tag").text(result.label);
              $("#AddNewtagsBulkModel .selected_list").append(newTag);
              $('#AddNewtagsBulkModel .add-tag-dropdown input').val(null);
              $('#AddNewtagsBulkModel .new-tag span').text("");
              let newTagOption = $($("#AddNewtagsBulkModel .options_list .option:first")).clone().attr("data-tag-id", result.id);
              newTagOption.attr("data-value", result.label);
              newTagOption.find(".tag-labels").text(result.label);
              newTagOption.find(".zc-green-badge").css({ "background-color": result.color });
              newTagOption.addClass("option-" + result.id);
              $("#AddNewtagsBulkModel .options_list").append(newTagOption);
              $('#AddNewtagsBulkModel .add-tag-dropdown .drop-wrap').hide();
              let selectedTagsToAdd = [];

              $('#AddNewtagsBulkModel .selected_list div').not(':hidden').each(function () {
                let attrValue = $(this).attr('data-value');
                selectedTagsToAdd.push(attrValue);
              });
              let allOptions = $('#AddNewtagsBulkModel .options_list div[data-value]').filter(function (index) {
                let dataValue = $(this).attr("data-value");
                return selectedTagsToAdd.indexOf(dataValue) === -1;
              });

              allOptions.css({
                "display": "inline-flex"
              });
            })
            .error(function () {
              $("#AddNewtagsBulkModel .tag-adder .upper-group").css({
                "display": "block"
              });
              $('#AddNewtagsBulkModel .add-tag-dropdown input').parents(".zcnew-tag").addClass("error-msg");
            });
        }
      }

    });

    $(doc).on('click', '#AddNewtagsBulkModel .save-tag', function () {
      let selectedTagIdsToAdd = [];

      for (let i = 0; i < $('#AddNewtagsBulkModel .selected_list div:not([hidden])').length; i++) {
        selectedTagIdsToAdd.push(parseInt($($('#AddNewtagsBulkModel .selected_list div:not([hidden])')[i]).attr('data-tag-id')));
      }

      if (selectedTagIdsToAdd.length > 5) {
        crm.showErrorMsg("At max 5 tags can be added at once");
      } else {
        let selectedLeads = $('.lead-select.zc-checkboxwrap .md-checkbox input:checked').map(function () {
          return $(this).attr('id');
        }).get();

        let data = { tagIds: selectedTagIdsToAdd, docIds: selectedLeads, action: "add" };
        let url = "/api/data/v1/modules/" + moduleId + "/tags";

        lead.enableSaveBtn();
        $.ajax({
          url: url,
          method: "PUT",
          contentType: "application/json",
          data: JSON.stringify(data),
        })
          .success(function () {
            lead.disableSaveBtn();
            crm.showSuccessMsg("Successfully added tags");
            if (viewType == "default") {
              crm.lead.showView(viewType, pageNum);
            } else {
              crm.lead.showView(viewType, 0);
            }
            $("#AddNewtagsBulkModel").removeClass("open-it");
            $('.clearcardstrip .countdiv').text('0');
            $('.clearcard').addClass('d-none');
            $('.vector-top-wrap').removeClass('csclearrow');
            $('.lead-select.zc-checkboxwrap .md-checkbox input:checked').parents('.zc-checkboxwrap').removeClass('inputcheck');
            $('.lead-select.zc-checkboxwrap .md-checkbox input:checked').prop('checked', false);
          })
          .error(function () {
            crm.showErrorMsg("Some error occurred while adding tags");
          });
      }

    });

    $(doc).on('click', "#AddNewtagsBulkModel .cancel-add-tag-btn", function () {
      $("body").removeClass("hidden-scroll");
      $("#AddNewtagsBulkModel").removeClass("open-it");
    });

    $(doc).on('click', ".tag-remover", function () {
      $('body').addClass('hidden-scroll');
      $("#RemovetagModel").addClass('open-it')
    });

    $(doc).on('change', '.lead-select.zc-checkboxwrap .md-checkbox input', function () {
      if ($(this).is(":checked")) {
        $(this).parents('.zc-checkboxwrap').addClass('inputcheck');
      } else {
        $(this).parents('.zc-checkboxwrap').removeClass('inputcheck');
      }
    });


    $(doc).on('click', '#RemovetagModel .zc-remove-tag', function () {
      let selectedTagIdsToRemove = [];

      for (let i = 0; i < $('#RemovetagModel .selected_list div:not([hidden])').length; i++) {
        selectedTagIdsToRemove.push(parseInt($($('#RemovetagModel .selected_list div:not([hidden])')[i]).attr('data-tag-id')));
      }

      if (selectedTagIdsToRemove.length > 5) {
        crm.showErrorMsg("At max 5 tags can be added at once");
      } else {
        let selectedLeads = $('.lead-select.zc-checkboxwrap .md-checkbox input:checked').map(function () {
          return $(this).attr('id');
        }).get();

        let data = { tagIds: selectedTagIdsToRemove, docIds: selectedLeads, action: "remove" };
        let url = "/api/data/v1/modules/" + moduleId + "/tags";
        $.ajax({
          url: url,
          method: "PUT",
          contentType: "application/json",
          data: JSON.stringify(data),
        })
          .success(function () {
            crm.showSuccessMsg("Successfully removed tags");
            if (viewType == "default") {
              crm.lead.showView(viewType, pageNum);
            } else {
              crm.lead.showView(viewType, 0);
            }
            $("#RemovetagModel").removeClass("open-it");
            $('.clearcardstrip .countdiv').text('0');
            $('.clearcard').addClass('d-none');
            $('.vector-top-wrap').removeClass('csclearrow');
            $('.lead-select.zc-checkboxwrap .md-checkbox input:checked').parents('.zc-checkboxwrap').removeClass('inputcheck');
            $('.lead-select.zc-checkboxwrap .md-checkbox input:checked').prop('checked', false);
          })
          .error(function () {
            crm.showErrorMsg("Some error occurred while removing tags");
          });
      }

    });

    $(doc).on('click', ".assigntoclk", function () {
      $('body').addClass('hidden-scroll');
      $("#AssignToModel").addClass('open-it')
    });

    $(doc).on('click', '.delete-leads-multiple', function () {
      let selectedLeads = $('.lead-select.zc-checkboxwrap .md-checkbox input:checked').map(function () {
        return $(this).attr('id');
      }).get();
      $("#ConfirmationPopup").find('#id-to-delete').attr('value', selectedLeads.join(","));
      $("#ConfirmationPopup").find('h2').text("Delete Selected Records");
      $("#ConfirmationPopup").find("span.confirm-message").text("Are you sure you want to delete the selected records");
      $("#ConfirmationPopup").addClass("open-it");
    });

    $("#ConfirmationPopup").on("click", '.zc-btn-primary', function () {

      let selectedLeads = $("#ConfirmationPopup").find('#id-to-delete').attr('value').split(',');

      let url = "/api/data/v1/modules/" + moduleId + "/delete-leads";

      $.ajax({
        url: url,
        type: "DELETE",
        contentType: 'application/json',
        data: JSON.stringify(selectedLeads)
      }).success(function (result) {
        $("#ConfirmationPopup").removeClass("open-it");
        crm.showSuccessMsg('Deleted Successfully!');
        let recordsToRemove = $('.lead-select.zc-checkboxwrap .md-checkbox input:checked').parents('.vectorcard');
        if(recordsToRemove.length==0){
          recordsToRemove = $('.lead-select.zc-checkboxwrap .md-checkbox input:checked').parents('tr');
        }
        recordsToRemove.remove();
        if (viewType == "default") {
          crm.lead.showView(viewType, pageNum);
        } else {
          crm.lead.showView(viewType, 0);
        }
        $('.clearcardstrip .countdiv').text('0');
        $('.clearcard').addClass('d-none');
        $('.vector-top-wrap').removeClass('csclearrow');
        $('.lead-select.zc-checkboxwrap .md-checkbox input:checked').parents('.zc-checkboxwrap').removeClass('inputcheck');
        $('.lead-select.zc-checkboxwrap .md-checkbox input:checked').prop('checked', false);
      }).error(function () {
        crm.showErrorMsg('Some error occured while deleting');
      });
    });

    $(doc).on('click', '#AssignToModel button', function () {
      let selectedUserId = $('#AssignToModel .custom-new-select').val();
      let selectedUserName = $('#AssignToModel .custom-new-select').find(":selected").text();
      let selectedLeads = $('.lead-select.zc-checkboxwrap .md-checkbox input:checked').map(function () {
        return $(this).attr('id');
      }).get();

      let url = "/api/data/v1/modules/" + moduleId + "/assign-leads?assigneeId=" + selectedUserId;

      $.ajax({
        url: url,
        type: "PUT",
        contentType: 'application/json',
        data: JSON.stringify(selectedLeads)
      }).success(function (result) {
        crm.showSuccessMsg('Successfully assigned to ' + selectedUserName);
        $("#AssignToModel").removeClass("open-it");
        $('.clearcardstrip .countdiv').text('0');
        $('.clearcard').addClass('d-none');
        $('.vector-top-wrap').removeClass('csclearrow');
        $('.lead-select.zc-checkboxwrap .md-checkbox input:checked').parents('.zc-checkboxwrap').removeClass('inputcheck');
        $('.lead-select.zc-checkboxwrap .md-checkbox input:checked').prop('checked', false);
        if (viewType == "default") {
          crm.lead.showView(viewType, pageNum);
        } else {
          crm.lead.showView(viewType, 0);
        }
      }).error(function () {
        crm.showErrorMsg('Some error occured while assigning!');
      });
    });

    $(doc).on('click', ".CustomLead-click", function () {
      $('body').addClass('hidden-scroll');
      $("#CustomLeadCardModel").addClass('open-it');
      crm.lead.showCardPreview();
    });

    $(doc).on('change', '.availablejstags input[type="checkbox"]', function () {
      $(this).parents('.zc-checkboxwrap').find(".makeBold").removeClass('d-none');
      $(this).parents('.zc-checkboxwrap').find(".makeBold").removeAttr('style');
      $(this).parents('.zc-checkboxwrap').find(".boldface").addClass('d-none');
      $(this).parents("li").find('.dotsgroup').css({
        "display": "block"
      });

      if ($('.selectedjstags').find('.exclude-sort').length > 0) {
        if ($(this).parents('li').find('.tagcheck').length > 0) {
          $(this).parents("li").prependTo(".selectedjstags");
        } else {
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
      crm.lead.showCardPreview();
    });

    $(doc).on('change', '.selectedjstags input[type="checkbox"]', function () {
      $(this).parents('.zc-checkboxwrap').find(".makeBold").addClass('d-none');
      $(this).parents('.zc-checkboxwrap').find(".boldface").addClass('d-none');
      $(this).parents('.zc-checkboxwrap').find('.lead-label').removeClass("bold-text");

      $(this).parents("li").prependTo(".availablejstags");
      $(this).parents("li").find('.dotsgroup').css({
        "display": "none"
      });
      let countOFSelectedFields = $('.selectedjstags input[type="checkbox"]').length;
      $('.filters-info.Customize-leadCard h2 b').text(countOFSelectedFields);
      if (!this.checked) {
        $(".availabel-field label").removeClass("disable");
        $(".warning-msg").hide();
      }
      crm.lead.showCardPreview();
    });

    $(function () {
      if ($(".selected-field li").length >= 6) {
        $(".warning-msg").show();
        $(".availabel-field label").addClass("disable");
      } else {
        $(".warning-msg").hide();
        $(".availabel-field label").removeClass("disable");

      }
    });

    $(".makeBold").click(function () {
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
      lead.showCardPreview();
    });

    $(".unbold").click(function () {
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
      update: function (event, ui) {
        crm.lead.showCardPreview();
      }
    });

    $(doc).on('click', '#CustomLeadCardModel button', function () {
      let selectedFields = [];
      for (let i = 0; i < $('.selectedjstags li').find("label").length; i++) {
        selectedFields.push(parseInt($($('.selectedjstags li').find("label")[i]).attr('for').split('-')[1]));
      }

      if ($('.bold-text').length <= 0) {
        crm.showErrorMsg("Select one field as bold");
      } else {
        let boldField = parseInt($('.bold-text').attr('for').split('-')[1]);
        let url = "/api/v1/module-card?moduleId=" + moduleId + "&boldField=" + boldField;

        $.ajax({
          url: url,
          type: "POST",
          contentType: "application/json",
          data: JSON.stringify(selectedFields)
        })
          .success(function () {
            crm.showSuccessMsg("Card Updated Successfully");
            $("#CustomLeadCardModel").removeClass('open-it');
            lead.showView(viewType, pageNum);
          })
          .error(function () {
            crm.showErrorMsg("Some error occured");
          });
      }

    });

    $(doc).on('click', '.leadiner.hrefvalue', function () {
      let id = $(this).find('span').attr('data-id');
      window.location = '/module/' + moduleId + '/' + id + '#associationsTab';
    });

    $('#AddNewtagsBulkModel .options_list').on('click', '.option', function () {
      let countOfSelectedTags = $('#AddNewtagsBulkModel .selected_list .option').length - 1;
      if (countOfSelectedTags >= 5) {
        crm.showErrorMsg("Only 5 tags can be selected to add");
      } else {
        lead.enableSaveBtn();
        $(this).clone().appendTo('.selected_list');
        $(this).parents('.options_list').css('display', 'none');
        $(this).addClass('d-none');
      }
    });

    $('#RemovetagModel .options_list').on('click', '.option', function () {
      $(this).clone().appendTo('.selected_list');
      $(this).parents('.options_list').css('display', 'none');
      $(this).addClass('d-none');
    });

    $(".moblistcheck").on("keyup", function () {
      // Clear the previous timer on every key press
      clearTimeout(typingTimer);

      let sectionModuleId = $(this).attr('data-module-id');
      let searchPhrase = $(this).val().trim();
      let ulElement = $(this).parents('.mobilenosearch').find('ul');

      // Set a new timer that will trigger the function after the specified delay
      typingTimer = setTimeout(function () {
        // Call your function here
        getDocsBySearchPhrase(sectionModuleId, searchPhrase, ulElement);
      }, delay);
    });

    $(window).on('pageChangedEventDefaultView', function (ev, data) {
      console.log('pageChangedEventDefaultView')
      console.log(data.currentPage)
      getDocumentsByPage(data.currentPage, null)
    });

  });

  // end ready
  function getDocumentsByPage(pageNum, callback) {
    let filtersArray = crm.lead.getActiveFilters();
    let sortObj = crm.lead.getActiveSortObject();
    if (sortObj.field == null) {
      sortObj.field = "createdAt";
    }
    let numRecords = 10;

    let url = "/module/" + moduleId + "/view/" + "default/documents";
    let data = { filters: filtersArray, sort: sortObj, pageNumber: pageNum, numRecords: numRecords };

    crm.ajaxRequestJSON(url, 'POST', JSON.stringify(data), addResponseRows, showErrorMsg, callback)

    function addResponseRows(result, status, xhr) {
      $('#leads-list-table').html(result);

    }

    function showErrorMsg() {
      crm.showErrorMsg('Unable to fetch documents');
    }
  }
  function getDocumentsByPage2(pageNum = 1, callback) {
    let filtersArray = crm.lead.getActiveFilters();
    let sortObj = crm.lead.getActiveSortObject();
    if (sortObj.field == null) {
      sortObj.field = "createdAt";
    }
    let numRecords = 10;

    let url = "/module/" + moduleId + "/view/" + "funnel";
    let data = { filters: filtersArray, sort: sortObj, pageNumber: pageNum, numRecords: numRecords };

    crm.ajaxRequestJSON(url, 'POST', JSON.stringify(data), addResponseView, showErrorMsg, callback)

    function addResponseView(result, status, xhr) {
      $('#view-type-wrapper').html('');
      $('#view-type-wrapper').html(result);

    }

    function showErrorMsg() {
      crm.showErrorMsg('Unable to fetch documents');
    }
  }

  function showPagination() {
    $('.zc-table-outer .pagination').remove();
    let lastPage = Math.ceil((+$('#leads-list-table thead').attr('data-total-filter-documents')) / 10);
    MAX_PAGE = lastPage;

    let elem = $('#filerPagination #elemFilter').clone(true);


    let shortContent = '';
    for (let i = 1; i <= lastPage; i++) {
      let shortloop = $('#filerPagination #smallerloop')
      shortloop.find('a').text(i);
      shortContent = shortContent + shortloop.html();
    }

    let highLoopContent = $('#filerPagination #highloop')
    highLoopContent.find('#changePage').text(lastPage)
    highLoopContent.html()
    var contentToInsert = lastPage <= 7 ? shortContent : highLoopContent.html();
    var firstLi = elem.find("li:first");
    firstLi.after(contentToInsert);

    if (lastPage == 1) {
      elem.find('.next-btn').addClass("disable");;
    }

    // let elem = $('#elem').clone(true);
    elem.removeClass('d-none');
    $('.zc-table-box.default-view-table.displayrelative').append(elem);
    registerEvents();
  };

  function registerEvents() {
    $('.nums').on('click', function (ev) {
      crm.lead.crmCustomPagination.changePageNum(this);
    });

    $('.first').on('click', function (ev) {
      crm.lead.crmCustomPagination.changePageNum(this);
    });

    $('.last').on('click', function (ev) {
      crm.lead.crmCustomPagination.changePageNum(this);
    });
  }



  $(doc).on('click', '.moblistcheck', function () {
    openDocumentSearchDropDown($(this));
  });

  function openDocumentSearchDropDown(elem) {
    let mobilenosearch = elem.parents('.mobilenosearch');
    mobilenosearch.find('.moblist').removeClass('d-none');

    elem.on("keyup", function () {
      // Clear the previous timer on every key press
      clearTimeout(typingTimer);

      let sectionModuleId = $(this).attr('data-module-id');
      let searchPhrase = $(this).val().trim();
      let ulElement = $(this).parents('.mobilenosearch').find('ul');

      // Set a new timer that will trigger the function after the specified delay
      typingTimer = setTimeout(function () {
        // Call your function here
        getDocsBySearchPhrase(sectionModuleId, searchPhrase, ulElement);
      }, delay);
    });
  }

  $(doc).on('click', '.addmoresectionpt .delete-btn', function () {
    removeRow((this));
  });

  // Adding events on dynamically added elements
  $(doc).on("click", ".addmorebtns", function () {
    addSection(this);
  });

  $(doc).on("click", ".addressouterbox .zc-btn-delete", function () {
    removeDuplicateSection(this);
  });

  $(doc).on('click', ".addmorecloneclk", function () {
    addRow(this);
  });

  function addSection(elem) {
    let parentArray = $(elem).parents(".array-section"); // Clone the section
    let indexToInsertAt = parentArray.index();
    let parent = $(elem).parents(".zc-popup-form"); // Clone the section
    let clonedSection = $(elem).parents(".zc-lead-info").clone();

    clonedSection.find('input.form-control').each(function () {
      $(this).val('');
      $(this).parent().removeClass('not-mid');
    });
    clonedSection.find('.url-file:not([id])').remove();
    clonedSection.find('ul.file-upload-list').empty();

    clonedSection.find('input[type=checkbox]').each(function () {
      let oldId = $(this).attr('id');
      $(this).attr('id', `${oldId}_${indexToInsertAt}`);
      let newId = $(this).attr('id');
      $(this).siblings('label').attr('for', newId);
      $(this).parent().removeClass('not-mid');

      $(this).attr('checked', false);
    });

    clonedSection.find('input[type=file]').each(function () {
      let oldId = $(this).attr('id');
      $(this).attr('id', `${oldId}_${indexToInsertAt}`);
      let newId = $(this).attr('id');
      $(this).siblings('label').attr('for', newId);

      let oldIdURL = $(this).siblings('input[type=text]').attr('id');
      $(this).siblings('input[type=text]').attr('id', `${oldIdURL}_${indexToInsertAt}`);
    });

    let sectionId = clonedSection.data('section-id');
    let sectionObj = getSectionById(sectionId);

    let isMultipleEntriesAllowed = sectionObj.sectionConf.isMultipleEntriesAllowed
    let maxEntriesAllowed = sectionObj.sectionConf.maxEntriesAllowed

    let sectionCount = $(`.zc-lead-info[data-section-id=${sectionId}]`).length;


    $(elem).addClass('d-none')
    clonedSection.find(".zc-btn-delete").removeClass("d-none");
    parentArray.find(".zc-btn-delete").removeClass("d-none");

    if (isMultipleEntriesAllowed && sectionCount + 1 == maxEntriesAllowed) {
      clonedSection.find(".addmorebtns").addClass("d-none");
    }

    if (isMultipleEntriesAllowed && sectionCount < maxEntriesAllowed) {
      parent.children().eq(indexToInsertAt).after(clonedSection); // Append the cloned section to the parent
    }

    $('.custom-new-select').SumoSelect({
      search: true,
      searchText: "Type here.",
    });
    addDateEventListener();
  }

  function removeDuplicateSection(elem) {
    let parent = $(elem).parents('.zc-lead-info[data-section-id]');
    let sectionId = parent.data('section-id');
    let sections = $('#AddLeadModel .zc-popup-form').find(`.zc-lead-info[data-section-id=${sectionId}]`);

    if (sections.length > 1) {
      $(elem).closest(".zc-lead-info").remove();
      let remainingSections = $('#AddLeadModel .zc-popup-form').find(`.zc-lead-info[data-section-id=${sectionId}]`);

      let lastSection = remainingSections[remainingSections.length - 1];
      $(lastSection).find('.addmorebtns').removeClass('d-none');

      if (remainingSections.length == 1) {
        $(lastSection).find('.zc-btn-delete').addClass('d-none');
      }
      $(elem).addClass("d-none");
    }
  }


  function removeRow(elem) {
    let arrayParent = $(elem).parents('.field-input[data-section-id]');
    let sectionParent = $(elem).parents('.zc-lead-info[data-section-id]');

    let clonedRows = arrayParent.find(".addmoresectionpt .cloneoutermail.arr").length;

    $(".vector-tootip1").remove();

    let addMoreButtonElem = $(elem).parents('.addmoresectionpt').find('.addmorecloneclk');
    addMoreButtonElem.removeClass('d-none')

    if (clonedRows > 1) {
      elem.closest("div.cloneoutermail").remove();
    }
    if (clonedRows == 2) {
      let deleteButton = arrayParent.find('.delete-btn');
      // let deleteButton = elem.closest(".cloneoutermail .delete-btn");
      deleteButton.addClass('d-none');
      // $('.cloneoutermail .delete-btn').hide();
    }

    let maxClones = 2;
    let isAlertShown = false;
    if (clonedRows <= maxClones) {
      isAlertShown = false;
    }
  }

  function addRow(elem) {
    let arrayParent = $(elem).parents('.field-input[data-section-id]');
    let sectionParent = $(elem).parents('.zc-lead-info[data-section-id]');

    let fieldId = arrayParent.attr('data-id');
    let fieldObj = lead.getFieldById(fieldId);

    let currentRowCount = arrayParent.find(".addmoresectionpt .cloneoutermail.arr").length;

    var exactParent = $(elem).parent();
    let siblings = exactParent.siblings('.cloneoutermail.arr');
    var maxCloneCount = fieldObj.fieldConf.maxEntriesAllowed;

    if (currentRowCount < maxCloneCount) {
      let rowCloned = siblings.first().clone().insertBefore(exactParent);
      // crm.initialiseDateRangePicker();
      rowCloned.addClass('arr').removeClass('error-msg d-none')
      rowCloned.find('.error-text').addClass('d-none');
      rowCloned.find('input.form-control').val('');
      rowCloned.removeAttr('id');

      arrayParent.find(".delete-btn").removeClass('d-none');
      arrayParent.find(".delete-btn").show();
    }

    let isAlertShown = false;
    if (currentRowCount == maxCloneCount - 1) {
      $(elem).addClass('d-none')
      if (!isAlertShown) {
        isAlertShown = true;
      } else {
        $('.warningdatajs').removeClass('d-none');
        setTimeout(function () {
          $('.warningdatajs').addClass('d-none');
        }, 3000);
      }
    }
    addDateEventListener();
  }

  function addDateEventListener() {
    $('input[name="datetimes"]').on('apply.daterangepicker', function (ev, picker) {
      $(this).parents('.form-group.upper-group').addClass('not-mid')
      $(this).val(picker.startDate.format('YYYY/MM/DD HH:mm:ss'));
    });

    $('input[name="datetimes"]').on('cancel.daterangepicker', function (ev, picker) {
      $(this).parents('.form-group.upper-group').removeClass('not-mid')
      $(this).val('');
    });

    $('input[name="date"]').on('apply.daterangepicker', function (ev, picker) {
      $(this).parents('.form-group.upper-group').addClass('not-mid')
      $(this).val(picker.startDate.format('YYYY/MM/DD'));
    });

    $('input[name="date"]').on('cancel.daterangepicker', function (ev, picker) {
      $(this).parents('.form-group.upper-group').removeClass('not-mid')
      $(this).val('');
    });
  }

  $(document).on('focus', '.addressouterbox .upper-group .form-control', function () {
    $(this).parents(".upper-group").addClass('not-mid');
  });

  $(document).on('blur', '.addressouterbox .upper-group .form-control', function () {
    var tmpval1 = $(this).val();
    if (tmpval1 == '') {
      $(this).parents(".upper-group").toggleClass('not-mid');
    }
  });

  function getDocsBySearchPhrase(sectionModuleId, searchPhrase, ulElement) {
    let url = mappings.DOCUMENTS_FOR_MODULE_TYPE_SECTION.replace("{moduleId}", moduleId).replace("{sectionModuleId}", sectionModuleId);
    url = url + "?phrase=" + searchPhrase;
    // $('.moblist ul #Loading').removeClass('d-none');
    $.ajax({
      url: url,
      type: "GET"
    })
      .success(function (result) {
        ulElement.find('li:visible').remove();
        for (let index = 0; index < result.length; index++) {
          let clonedElement = $('.doc-id-li-to-clone').clone();
          clonedElement.removeClass('doc-id-li-to-clone');
          clonedElement.removeClass('d-none');
          clonedElement.find('a').text(result[index].id);
          ulElement.append(clonedElement);
        }
        // $('.moblist ul #Loading').addClass('d-none');
      })
      .error(function () {

      });

    $(doc).on('click', '.moblist ul li a', function () {
      let docId = $(this).text().trim();
      $(this).parents('.mobilenosearch').find('input').attr('data-doc-id', docId);
      $(this).parents('.moblist').addClass('d-none');
      let moduleSectionInput = $(this).parents('.mobilenosearch');
      let moduleIdToSearchIn = moduleSectionInput.find('.moblistcheck').attr('data-module-id');
      let url = mappings.DATA_MODULES_LEADS.replace("{moduleId}", moduleIdToSearchIn) + "/" + docId;
      $.ajax({
        url: url,
        type: "GET"
      })
        .success(function (result) {
          let moduleFields = moduleSectionInput.parents('.zc-form-fields').find('.module-field');
          for (let index = 0; index < moduleFields.length; index++) {
            let fieldDiv = moduleFields[index];
            let fieldType = $(fieldDiv).attr('data-field-type');
            let fieldVirtualIdentifier = $(fieldDiv).attr('data-virtual-identifier');
            let fieldValue = result.data[fieldVirtualIdentifier];
            lead.setValueForModuleField(fieldType, fieldValue, fieldVirtualIdentifier, fieldDiv);
          }
        })
        .error(function () {

        });
    });

  }

  $(doc).on('change', 'input.file-upload-input-new-lead', function (evt) {
    uploadFile(this);
  });

  lead.setValueForModuleField = function (fieldType, fieldValue, fieldVirtualIdentifier, fieldDiv) {
    switch (fieldType) {
      case "single_line":
      case "multi_line":
      case "url":
      case "integer":
      case "decimal":
      case "currency":
      case "email":
      case "percent":
      case "mobile":
      case "date":
      case "date_time": {
        $(fieldDiv).find('input').attr('value', fieldValue);
        break;
      }
      case "pick_list": {
        $(fieldDiv).find('select')[0].sumo.selectItem(fieldValue);
        break;
      }
      case "multi_select": {
        break;
      }
      case "checkbox": {
        $(fieldDiv).find("input").prop("checked", value);
      }
    }
  };

  function uploadFile(fileElement) {
    let filePath = $(fileElement).val();
    let fileName = filePath.split('\\').pop();
    let fileSize = fileElement.files[0].size;
    fileSize = lead.formatFileSize(fileSize);
    let fileExtension = fileName.split(".").pop().toLowerCase();
    let fieldId = $(fileElement).parents('.uploadimgwrap').attr('data-id');
    let fieldElemId = $(fileElement).attr('id');

    fieldElemId = fieldElemId.replace('id', 'url');

    let field = lead.getFieldById(fieldId);
    let liElem;

    //validating file format
    if (!validateFileExtension(field, fileExtension)) {
      $(fileElement).parents(".uploadimgwrap").addClass('error-msg');
      $(fileElement).parents(".uploadimgwrap").find('.infomsg').text("This file type is not allowed.");
      return;
    }

    let fileAllowedMinSizeUnit = field.fieldConf.minSize.unit;
    if (fileSize[fileAllowedMinSizeUnit] < field.fieldConf.minSize.size) {
      $(fileElement).parents(".uploadimgwrap").addClass('error-msg');
      $(fileElement).parents(".uploadimgwrap").find('.infomsg').text("Less than minimum file size. The minimum file size is " + field.fieldConf.minSize.size + field.fieldConf.minSize.unit);
      return;
    }

    let fileAllowedMaxSizeUnit = field.fieldConf.maxSize.unit;
    if (fileSize[fileAllowedMaxSizeUnit] > field.fieldConf.maxSize.size) {
      $(fileElement).parents(".uploadimgwrap").addClass('error-msg');
      $(fileElement).parents(".uploadimgwrap").find('.infomsg').text("Exceeds maximum file size limit. The maximum file size allowed is " + field.fieldConf.maxSize.size + field.fieldConf.maxSize.unit);
      return;
    }

    //removing errors if valid file is uploaded
    $(fileElement).parents(".uploadimgwrap").removeClass('error-msg');
    $(fileElement).parents(".uploadimgwrap").find('.infomsg').addClass('d-none');

    if (field.fieldConf.isMultipleEntriesAllowed) {
      // let totalCount = $(fileElement).siblings(`.url-file:not(#lead-file-upload-field-url-${fieldId})`).length;
      let totalCount = $(fileElement).siblings(`.url-file:not(${'#' + fieldElemId})`).length;
      if (totalCount >= field.fieldConf.maxEntriesAllowed) {
        $(fileElement).parents(".uploadimgwrap").addClass('error-msg');
        $(fileElement).parent().siblings('.infomsg').text('Maximum limit reached').removeClass('d-none');
        return;
      } else {
        let filesListItem = $('<li></li>');
        let displaySize = fileSize.KB > 1 ? fileSize.MB + ' MB' : fileSize.kb + ' KB';

        liElem = filesListItem.html('<div class="filelistouter">' + '<span class="filename">' + fileName + '</span>' + '<span class="filesizetxt">(' + displaySize + ')</span>' + '<span class="remove-list"><img src="/images/close-file.svg" alt=""> </span>' + '</div>');
        $(fileElement).parents('.uploadimgwrap').find('.file-upload-list').append(filesListItem);
      }
    } else {
      let filesListItem = $('<li></li>');
      let displaySize = fileSize.KB > 1 ? fileSize.MB + ' MB' : fileSize.kb + ' KB';

      liElem = filesListItem.html('<div class="filelistouter">' + '<span class="filename">' + fileName + '</span>' + '<span class="filesizetxt">(' + displaySize + ')</span>' + '<span class="remove-list"><img src="/images/close-file.svg" alt=""> </span>' + '</div>');
      $(fileElement).parents('.uploadimgwrap').find('.file-upload-list').empty();
      $(fileElement).parents('.uploadimgwrap').find('.file-upload-list').append(filesListItem);
    }

    let url = "/api/v1/file-upload/" + moduleId;
    let methodType = "POST";
    let formData = new FormData();
    formData.append("file", fileElement.files[0]);
    lead.disableLeadSaveBtn();
    $(fileElement).parents('.upload_file').find('.remove-list').addClass('d-none');

    $.ajax({
      url: url,
      type: methodType,
      data: formData,
      contentType: false,
      processData: false,
    })
      .success(function (result) {
        let elem = $('#' + fieldElemId);
        if (elem.length > 0) {
          let cloned = elem.clone().removeAttr('id').removeClass('field-url').val(result)
          if (!field.fieldConf.isMultipleEntriesAllowed) {
            elem.siblings('.url-file').remove();
          }
          elem.parent().append(cloned);
        }
        liElem.attr('data-file-url', result);

        $(fileElement).parents('.upload_file').find('.remove-list').removeClass('d-none');
        lead.enableLeadSaveBtn();
      })
      .error(function () {
        $(fileElement).parents('.uploadimgwrap').find('.file-upload-list').empty();
        crm.showErrorMsg("Some error occured while uploading file");
      });

  };

  function validateFileExtension(field, extension) {
    let allowedTypes = field.fieldConf.allowedExtension;
    let fileExtensions = {
      "pdf": ["pdf"],
      "doc": ["doc", "docx"],
      "excel": ["xls", "xlsx"],
      "image": ["jpg", "jpeg", "png"],
      "ppt": ["ppt", "pptx"],
      "audio": ["mp3"],
      "video": ["mp4"]
    };
    for (let index = 0; index < allowedTypes.length; index++) {
      if (fileExtensions[allowedTypes[index]].includes(extension)) {
        return true;
      }
    }
    return false;
  };

  $(doc).on('click', 'span.remove-list img', function () {
    let div = $(this);
    let fileUrlToRemove = div.parents('li[data-file-url]').data('file-url');
    // let fieldId = $(this).parents('.uploadimgwrap').attr('data-id');
    // let fileUrlToRemove = $(this).parents('.uploadimgwrap').find("#lead-file-upload-field-url-" + fieldId).val();
    let url = "/api/v1/file-upload/" + moduleId + "/remove/?fileName=" + fileUrlToRemove;
    let obj = {};
    $.ajax({
      url: url,
      type: "GET",
      data: obj
    })
      .success(function (result) {
        // div.parents('.uploadimgwrap').find("#lead-file-upload-field-url-" + fieldId).attr("value", "");
        let inputElement = $(":input").filter(function () {
          return $(this).val() === fileUrlToRemove;
        });
        inputElement.remove();
        div.parents('li[data-file-url]').remove();
      })
      .error(function () {
        crm.showErrorMsg("Some error occured while uploading file");
      });
  });

  lead.disableLeadSaveBtn = function () {
    $('#AddLeadModel .zc-btn.zc-btn-primary').addClass('disabled');
  };

  lead.enableLeadSaveBtn = function () {
    $('#AddLeadModel .zc-btn.zc-btn-primary').removeClass('disabled');
  };

  lead.formatFileSize = function (fileSizeInBytes) {
    let fileSizeInKB = fileSizeInBytes / 1024;
    let fileSizeInMB = fileSizeInKB / 1024;

    return {
      KB: fileSizeInKB.toFixed(2),
      MB: fileSizeInMB.toFixed(2)
    };
  }

  lead.rgbToHex = function (rgb) {
    if (rgb.search("rgb") == -1) {
      return rgb;
    } else {
      rgb = rgb.match(/^rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d+))?\)$/);
      function hex(x) {
        return ("0" + parseInt(x).toString(16)).slice(-2);
      }
      return "#" + hex(rgb[1]) + hex(rgb[2]) + hex(rgb[3]);
    }
  };

  lead.renderPaginationBar = function () {
    let render = "";
    let renderTwoSide = "";
    let countTruncate = 0;
    let dot = '<li><a href="javascript:void(0);" class="spaces">....</a></li>';
    let delta = 1;
    let range = 5;

    let active = "";
    let numberTruncateLeft = parseInt(pageNum) - delta;
    let numberTruncateRight = parseInt(pageNum) + delta;

    let pg = doc.getElementById("page-numbers");

    for (let pos = 1; pos <= totalPages; pos++) {
      active = pos === parseInt(pageNum) ? "active" : "";
      // truncate
      if (totalPages >= 2 * range - 1) {
        if (numberTruncateLeft > 3 && numberTruncateRight < totalPages - 3 + 1) {
          // truncate 2 side
          if (pos >= numberTruncateLeft && pos <= numberTruncateRight) {
            renderTwoSide += lead.renderPage(pos, active);
          }
        } else {
          // truncate left side or right side
          if (
            (pageNum < range && pos <= range) ||
            (pageNum > totalPages - range && pos >= totalPages - range + 1) ||
            pos === totalPages ||
            pos === 1
          ) {
            render += lead.renderPage(pos, active);
          } else {
            countTruncate++;
            if (countTruncate === 1) render += dot;
          }
        }
      } else {
        // not truncate
        render += lead.renderPage(pos, active);
      }
    }
    if (renderTwoSide) {
      renderTwoSide = lead.renderPage(1) + dot + renderTwoSide + dot + lead.renderPage(totalPages);
      pg.innerHTML = renderTwoSide;
    } else {
      pg.innerHTML = render;
    }

    if (totalPages == 1) {
      $('.pagination .prev-btn').addClass("disable");
      $('.pagination .next-btn').addClass("disable");
    }
  };

  lead.renderPage = function (index, active = "") {
    return ` <li><a href="javascript:void(0);" data-page-number="${index}" class="${active}">${index}</a></li>`;
  }

  lead.getActiveFilters = function () {
    let filtersArray = [];
    let checkedFields = $("#FilterModel .filters-info ul li input[type='checkbox']:checked");
    for (let i = 0; i < checkedFields.length; i++) {

      let label = $(checkedFields[i]).parents("li").find('label.field-name').attr('value');

      let operationType = $(checkedFields[i]).parents('li').find(".operationType").val();

      let conditionValue = $(checkedFields[i]).parents('li').find(".sumoselect-period .form-group select").val() == undefined ?
        $(checkedFields[i]).parents('li').find(".sumoselect-period .form-group input").val() :
        $(checkedFields[i]).parents('li').find(".sumoselect-period .form-group select").val();

      if (conditionValue == "") {
        validFilters = false;
        $(checkedFields[i])
          .find(".sumoselect-period .form-group input")
          .addClass("input-field-error");
      }
      if (validFilters) {
        $(checkedFields[i])
          .find(".sumoselect-period .form-group input")
          .removeClass("input-field-error");
        filtersArray.push({
          field: label,
          operator: lead.getOperatorType(operationType),
          value: conditionValue,
        });
      }
    }

    return filtersArray;
  };

  lead.getActiveSortObject = function () {
    let sortField = $(".sort-wrap .custom-new-select.SumoUnder").val();
    let sortOrder = "ASC";
    if (!sortOrderToggle) {
      sortOrder = "DESC";
    }


    let sortObj = { field: sortField, direction: sortOrder };

    return sortObj;
  };

  lead.showHideColumnsHandler = function (inputElement, type) {
    if ($(inputElement).is(":checked")) {
      if (
        !$(".select-all-" + type).is("checked") &&
        lead.areAllCheckboxesSelected(type)
      ) {
        $(".select-all-" + type).prop("checked", true);
      }
    } else {
      $(".select-all-" + type).prop("checked", false);
    }
  };

  lead.toggleColumn = function (colName, show) {
    let idx = null;
    $("#leads-list-table tr th").each(function (index) {
      if (
        $(this).attr("data-field-label") &&
        $(this).attr("data-field-label").trim() === colName
      ) {
        idx = index;
        return;
      }
    });
    let colTh = $("#leads-list-table tr th:nth-child(" + (idx + 1) + ")");
    let colTd = $("#leads-list-table tr td:nth-child(" + (idx + 1) + ")");
    if (show) {
      colTh.removeClass("status-hide");
      colTd.removeClass("status-hide");
    } else {
      colTh.addClass("status-hide");
      colTd.addClass("status-hide");
    }
  };

  lead.areAllCheckboxesSelected = function (type) {
    let allSelected = true;

    if (type === "leads") {
      let allSelected = true;
      $("#leads-list-table td.tablecheck input[type='checkbox']").each(
        function () {
          if (!$(this).hasClass("select-all-leads")) {
            allSelected = allSelected && $(this).is(":checked");
            if (!allSelected) {
              return false;
            }
          }
        }
      );
      return allSelected;
    }

    $("ul.colums-to-show-filter li input[type='checkbox']").each(function () {
      if (!$(this).hasClass("select-all-fields")) {
        allSelected = allSelected && $(this).is(":checked");
        if (!allSelected) {
          return false;
        }
      }
    });
    return allSelected;
  };

  lead.setUpNewForm = function () {

    $('#AddLeadModel .zc-popup-form .field').each(function () {
      let fieldId = $(this).attr('data-id');
      let field = lead.getFieldById(fieldId);
      if (field) {
        emptyFieldDivs($(this), field);
      }
    });
  };

  function emptyFieldDivs(fieldDiv, field) {
    let fieldType = field.fieldConf.type;
    if (fieldType === "checkbox") {
      if (fieldDiv.find("input").is(':checked')) {
        fieldDiv.find("input").prop('checked', false);
      }
      return;
    }

    if (fieldType === "pick_list" || fieldType === "multi_select") {
      fieldDiv.find('select')[0].sumo.unSelectAll();
      return;
    }

    if (fieldType === "file_upload") {
      fieldDiv.removeClass('error-msg');
      fieldDiv.find('infomsg').addClass('d-none');
      fieldDiv.find('.file-upload-list').empty();
      fieldDiv.find('input#lead-file-upload-field-url-' + field.id).val("");
      return;
    }

    fieldDiv.find("input").val("");
    fieldDiv.removeClass('error-msg');
    fieldDiv.find('span.error-text').addClass('d-none');

  };

  lead.getFieldById = function (fieldId) {
    for (let sectionPosition = 0; sectionPosition < lead.pageLayoutData.layout.sections.length; sectionPosition++) {
      let section = lead.pageLayoutData.layout.sections[sectionPosition];
      for (let fieldPosition = 0; fieldPosition < section.fields.length; fieldPosition++) {
        let field = section.fields[fieldPosition];
        if (field.id == fieldId) {
          return field;
        }
      }
    }
  };

  lead.getFormDivForFieldType = function (fieldConf, fieldId) {
    let fieldType = fieldConf.type;
    let div;
    if (fieldType == "checkbox") {
      div = $("#checkbox-div")
        .clone()
        .removeAttr("id")
        .attr("data-id", fieldId)
        .removeClass('d-none');
      div.find('input').attr('id', "mandate-" + fieldId);
      div.find('label').attr('for', "mandate-" + fieldId);
      return div;
    }
    if (fieldType == "pick_list") {
      let div = $("#single-select-div")
        .clone()
        .removeAttr("id")
        .attr("data-id", fieldId)
        .removeClass('d-none');
      div = lead.addOptionsToSelect(div, fieldConf.listOfOptions);
      return div;
    }

    if (fieldType == "multi_select") {
      let div = $("#multi-select-div")
        .clone()
        .removeAttr("id")
        .attr("data-id", fieldId)
        .removeClass('d-none');
      div = lead.addOptionsToSelect(div, fieldConf.listOfOptions);
      return div;
    }
    if (fieldType == "file_upload") {
      if (fieldConf.maxSize.size != null) {
        $('#AddLeadModel div.infomsg').text("You can only upload a file upto " + fieldConf.maxSize.size + fieldConf.maxSize.unit);
      }
      div = $("#file-upload-div")
        .clone()
        .removeAttr("id")
        .attr("data-id", fieldId)
        .removeClass('d-none');
      div.find('input#lead-file-upload').addClass('file-upload-input-new-lead');
      div.find('input#lead-file-upload').removeAttr("id");
      div.find('input.url-file').removeAttr("id");
      return div;
    }

    return $("#input-div")
      .clone()
      .removeAttr("id")
      .attr("data-id", fieldId)
      .removeClass('d-none');
  };

  lead.getPermissionForRoleId = function (roleId, permissions) {
    let permissionsMap = new Map(Object.entries(permissions));
    let fieldPermission;
    for (let [key, value] of permissionsMap) {
      for (const element of value) {
        if (roleId == element) {
          fieldPermission = key;
          break;
        }
      }
      if (fieldPermission) {
        break;
      }
    }

    return fieldPermission;
  };

  function getSectionById(sectionId) {

    for (const section of lead.pageLayoutData.layout.sections) {
      if (section.id == sectionId || section.virtualId == sectionId) {
        return section;
      }
    }
  };

  lead.addOptionsToSelect = function (selectDivElem, listOfOptions) {
    let select = selectDivElem.find("select");
    let optionClone = select.find("option")[0];
    select.html("");
    for (let i = 0; i < listOfOptions.length; i++) {
      $(select).append(
        $(optionClone)
          .clone()
          .attr("value", listOfOptions[i])
          .html(listOfOptions[i])
      );
    }
    return selectDivElem;
  };

  lead.saveNewLead = function () {
    let data = {};
    let isValid = isLeadDataValid();
    if (!isValid) {
      return;
    };

    let inputFields = $('#AddLeadModel input.form-control, #AddLeadModel input.url-file, #AddLeadModel .custom-new-select, #AddLeadModel input[type=checkbox]')
      .not('.array-section input.form-control .field-url') // Exclude inputs within '.array-section'
      .filter(function () {
        if (($(this).hasClass('custom-new-select'))) {
          return $(this).val() !== null && $(this).val().length !== 0 && $(this).val() !== 'null'; // Filter out empty values
        } else {
          return $(this).val().trim() !== ''; // Filter out empty values
        }
      }).filter(function () {
        return !$(this).parents('.d-flex.mailbox').hasClass('module-field')
      });

    let totalSections = $('.array-section[data-section-id]');

    let sectionData = [];
    totalSections.each(function () {
      let tempObj = {};
      let fieldDiv = $(this).find('.field-input');
      tempObj.sectionUniqueId = 'section_' + Date.now();

      fieldDiv.each(function (index) {
        let virtualIdentifier = $(this).data('virtual-identifier');
        let fieldId = $(this).data('id');
        let sectionId = $(this).data('section-id');

        let fieldObj = lead.getFieldById(fieldId);
        let fieldType = fieldObj.fieldConf.type

        let fieldValue = $(this).find(':input.form-control, :input.url-file, .custom-new-select, input[type=checkbox]').filter(function () {
          return $(this).val() !== '';
        });

        tempObj.sectionId = sectionId;
        if (fieldValue.length == 1) {
          tempObj[virtualIdentifier] = transformFieldValue(fieldType, fieldValue.val());
        }

        if (fieldType == 'checkbox') {
          fieldValue = $(this).find(' input[type=checkbox]').is(':checked');
          tempObj[virtualIdentifier] = fieldValue;
        }

        if (fieldValue.length > 1) {
          let arr = [];
          fieldValue.each(function () {
            let val = $(this).val();
            arr.push(val)
          });
          tempObj[virtualIdentifier] = arr;
        }
      })

      sectionData.push(tempObj);
    });

    let layout = lead.pageLayoutData.layout;
    let layoutSections = layout.sections;

    let sectionFieldsObj = layoutSections.reduce((obj, section) => {
      if (section?.sectionConf?.isMultipleEntriesAllowed) {
        section.fields.forEach((field) => {
          obj[field.id] = true;
        })
      } else {
        section.fields.forEach((field) => {
          obj[field.id] = false;
        })
      }
      return obj;
    }, {});


    inputFields.each(function () {
      let parentElem = $(this).parents('[data-id]');
      let fieldId = parentElem.data('id');
      if (!sectionFieldsObj[fieldId]) {

        let fieldValue = $(this).val()
        let fieldObj = lead.getFieldById(fieldId);

        if (fieldObj) {
          if (fieldObj.fieldConf.type === 'checkbox') {
            fieldValue = $(this).is(':checked');
          }
          getDataFromDivAndAddToDataMap(parentElem, fieldId, data, fieldValue);
        }
      }
    });

    let moduleAssociations = [];

    $('#AddLeadModel .mobilenosearch').each(function () {
      let sectionModuleId = $(this).find('input').attr('data-module-id');
      let docId = $(this).find('input').attr('data-doc-id');
      if (docId != "") {
        moduleAssociations.push({ moduleId: sectionModuleId, docId: docId });
      }
    });

    if (sectionData.length == 0 && Object.keys(data).length == 0 && moduleAssociations.length == 0) {
      crm.showErrorMsg('Add atleast one field to save!');
      return;
    }

    let requestObj = {
      type: "generic",
      moduleId: moduleId,
      data: data,
      sectionData: sectionData,
      moduleAssociations: moduleAssociations
    };
    let url = "/api/data/v1/modules/" + moduleId;
    let methodType = "POST";

    $.ajax({
      url: url,
      type: methodType,
      contentType: "application/json",
      data: JSON.stringify(requestObj),
      xhrFields: { withCredentials: true }
    }).success(function (result) {
      lead.setUpNewForm();
      $("#AddLeadModel").removeClass('open-it');
      crm.showSuccessMsg('Created Successfully!');
      if (viewType == "default") {
        crm.lead.showView(viewType, pageNum);
      } else {
        crm.lead.showView(viewType, 0);
      }
    }).error(function (xhr, status, err) {
      if (xhr.status === 409) {
        let documents = xhr.responseJSON

        for (let [fieldId, fieldValue] of Object.entries(data)) {
          let fieldObj = getFieldByIdOrVirtualId(fieldId);

          for (let document of documents) {
            if (fieldValue === document.data[fieldId]) {
              let link = `/module/${document.moduleId}/${document.id}/pipelineHistoryTab/`
              let moduleName = $('.module-label').data('module-label');

              if (fieldObj.isUnique) {
                $(`[data-virtual-identifier=${fieldId}]`).addClass('error-msg').find('span.error-text').removeAttr('style').removeClass('d-none').html(`A &nbsp<a target="_blank" href='${link}'>${moduleName}</a>&nbsp with this ${fieldObj.label} exists already.`)
              }
            }
          }
        }
      } else {
        crm.showErrorMsg("Some error occured while updating lead!");
      }
    });
  };

  function getFieldByIdOrVirtualId(fieldId) {
    for (let sectionPosition = 0; sectionPosition < lead.pageLayoutData.layout.sections.length; sectionPosition++) {
      let section = lead.pageLayoutData.layout.sections[sectionPosition];
      for (let fieldPosition = 0; fieldPosition < section.fields.length; fieldPosition++) {
        let field = section.fields[fieldPosition];
        if (field.id == fieldId || field.virtualIdentifier == fieldId) {
          return field;
        }
      }
    }
  }

  function getDataFromDivAndAddToDataMap(fieldDiv, fieldId, data, fieldValue = '') {
    let field = lead.getFieldById(fieldId);
    if (field) {
      let fieldType = field.fieldConf.type;
      fieldValue = transformFieldValue((fieldType), fieldValue);

      let fieldDataKey = field.virtualIdentifier;
      if (!fieldValue) {
        fieldValue = lead.getFieldDataFromDiv(fieldType, fieldDiv);
      }

      if (data[fieldDataKey] && Array.isArray(data[fieldDataKey])) {
        data[fieldDataKey].push(fieldValue);
      } else if (data[fieldDataKey]) {
        let existingValue = data[fieldDataKey];
        data[fieldDataKey] = [];
        data[fieldDataKey].push(existingValue)
        data[fieldDataKey].push(fieldValue)
      } else if (fieldValue && fieldValue != '') {
        if (field.fieldConf.isMultipleEntriesAllowed) {
          data[fieldDataKey] = [fieldValue];
        } else {
          data[fieldDataKey] = fieldValue;
        }
      }
    }
  };


  function transformFieldValue(fieldType, fieldValue) {
    if (fieldType === "date") {
      return util.toDate(fieldValue);
    }

    if (fieldType === "date_time") {
      return util.toDateTime(fieldValue);
    }

    if (fieldType === "mobile" || fieldType === "integer" || fieldType === "currency" || fieldType === "decimal" || fieldType === "percent") {
      return util.toNumber(fieldValue);
    }
    return fieldValue;
  }

  lead.getFieldDataFromDiv = function (fieldType, fieldDiv) {
    let fieldDivInputElem = fieldDiv.find("input");

    if (fieldType === "checkbox") {
      return fieldDivInputElem.is(":checked");
    }

    if (fieldType === "date") {
      return util.toDate(fieldDivInputElem.val());
    }

    if (fieldType === "date_time") {
      return util.toDateTime(fieldDivInputElem.val());
    }

    if (fieldType === "mobile" || fieldType === "integer" || fieldType === "currency" || fieldType === "decimal" || fieldType === "percent") {
      return util.toNumber(fieldDivInputElem.val());
    }

    if (fieldType === "pick_list" || fieldType === "multi_select") {

      let divValue = fieldDiv.find(".custom-new-select").val();
      if (divValue != 'null') {
        return divValue;
      }
    }

    if (fieldType === "multi_line") {
      return fieldDivInputElem.val();
    }

    if (fieldType === "file_upload") {
      let fieldId = fieldDiv.attr('data-id');
      return fieldDiv.find('input#lead-file-upload-field-url-' + fieldId).val();
    }

    return fieldDivInputElem.val();
  };

  function enableErrorBoxOnInputDiv(inputElem) {
    let isFieldArrayType = $(inputElem).parents('.d-flex.mailbox').attr('field-is-array');
    if(isFieldArrayType==="true"){
      $(inputElem).parents('.d-flex.mailbox').siblings(".error-text").removeClass('d-none');
      $(inputElem).parents('.d-flex.mailbox').parent().addClass('error-msg');
    } else {
      $(inputElem).siblings(".error-text").removeClass('d-none');
      $(inputElem).parent().addClass('error-msg');
    }
  };

  function disableErrorBoxOnInputDiv(inputElem) {
    let isFieldArrayType = $(inputElem).parents('.d-flex.mailbox').attr('field-is-array');
    if(isFieldArrayType==="true"){
      $(inputElem).parents('.d-flex.mailbox').siblings(".error-text").addClass('d-none');
      $(inputElem).parents('.d-flex.mailbox').parent().removeClass('error-msg');
    } else {
      $(inputElem).siblings(".error-text").addClass('d-none');
      $(inputElem).parent().removeClass('error-msg');
    }
  };

  function isLeadDataValid() {
    let isValid = true;

    let $inputFields = $('#AddLeadModel input.form-control, #AddLeadModel input.url-file, #AddLeadModel .custom-new-select, #AddLeadModel  input[type=checkbox]')
      .not('.array-section input.form-control .field-url') // Exclude inputs within '.array-section'
      .filter(function () {
        let isFieldMandatory = $(this).parents('div.field.field-input').attr("field-is-mandatory");
        if(isFieldMandatory === 'false'){
          if (($(this).hasClass('custom-new-select'))) {
            return $(this).val() !== null && $(this).val().length !== 0; // Filter out empty values
          } else {
            return $(this).val().trim() !== ''; // Filter out empty values
          }
        } else {
          return true;
        }
      }).filter(function () {
        return !$(this).parents('.d-flex.mailbox').hasClass('module-field')
      })

    $inputFields.each(function () {
      let fieldId = $(this).parents('[data-id]').data('id');
      let field = lead.getFieldById(fieldId);

      if (field) {
        let fieldType = field.fieldConf.type;

        switch (fieldType) {
          case "single_line": {
            let value = $(this).val();
            if ((field.isMandatory && value === "") || value.length > field.fieldConf.maxLength) {
              isValid = false;
              enableErrorBoxOnInputDiv($(this));
            } else {
              disableErrorBoxOnInputDiv($(this));
            }
            break;
          }

          case "multi_line": {
            let value = $(this).val();
            if ((field.isMandatory && value === "") || value.length > field.fieldConf.maxLength) {
              isValid = false;
              enableErrorBoxOnInputDiv($(this));
            } else {
              disableErrorBoxOnInputDiv($(this));
            }
            break;
          }

          case "url": {
            let value = $(this).val();
            let reg = new RegExp(field.fieldConf.systemRegex);

            if (
              (field.isMandatory && value === "") ||
              value.length > field.fieldConf.maxLength ||
              !reg.test(value)
            ) {
              isValid = false;
              enableErrorBoxOnInputDiv($(this));
            } else {
              disableErrorBoxOnInputDiv($(this));
            }
            break;
          }

          case "mobile": {
            let value = $(this).val();
            let systemRegex = field.fieldConf.systemRegex;
            let reg = new RegExp(systemRegex);

            if ((field.isMandatory && value === "") || !reg.test(value)) {
              isValid = false;
              enableErrorBoxOnInputDiv($(this));
            } else {
              disableErrorBoxOnInputDiv($(this));
            }
            break;
          }

          case "decimal":
          case "currency":
          case "percent":
          case "integer": {
            let value = $(this).val();
            if (
              (field.isMandatory && value === "") ||
              value.length > field.fieldConf.maxDigits ||
              isNaN(Number(value))
            ) {
              isValid = false;
              enableErrorBoxOnInputDiv($(this));
            } else {
              disableErrorBoxOnInputDiv($(this));
            }
            break;
          }

          case "email": {
            let value = $(this).val();
            let systemRegex = field.fieldConf.systemRegex;
            let reg = new RegExp(systemRegex);
            if ((field.isMandatory && value === "") || !reg.test(value)) {
              isValid = false;
              enableErrorBoxOnInputDiv($(this));
            } else {
              disableErrorBoxOnInputDiv($(this));
            }
            break;
          }

          case "pick_list":
          case "multi_select": {
            let val = $(this).val();

            if (field.isMandatory && (val == null || val =='null')) {
              isValid = false;
              enableErrorBoxOnInputDiv($(this));
            } else {
              disableErrorBoxOnInputDiv($(this));
            }
            break;
          }

          case "date": {
            let dateVal = $(this).val();
            dateVal = dateVal.trim();
            let result = moment(dateVal, 'YYYY/MM/DD', true).isValid();
            if(dateVal!="" && !result){
              isValid = false;
              enableErrorBoxOnInputDiv($(this));
            } else if(field.isMandatory && (result==false || dateVal == "")){
              isValid = false;
              enableErrorBoxOnInputDiv($(this));
            } else {
              disableErrorBoxOnInputDiv($(this));
            }
            break;
          }
          case "date_time": {
            let dateVal = $(this).val();
            dateVal = dateVal.trim();
            let result = moment(dateVal, 'YYYY/MM/DD HH:mm:ss', true).isValid();
            if(dateVal!="" && !result){
              isValid = false;
              enableErrorBoxOnInputDiv($(this));
            } else if(field.isMandatory && (result==false || dateVal == "")){
              isValid = false;
              enableErrorBoxOnInputDiv($(this));
            } else {
              disableErrorBoxOnInputDiv($(this));
            }
            break;
          }
          case "checkbox": {
            // No action For now
            break;
          }
          case "file_upload": {
            let value = $(this).find('input#lead-file-upload-field-url-' + fieldId).val();
            if (field.isMandatory && value === "") {
              isValid = false;
              enableErrorBoxOnInputDiv($(this));
            } else {
              disableErrorBoxOnInputDiv($(this));
            }
            break;
          }
        }
      }
    });
    return isValid;
  }

  lead.getOperatorType = function (operator) {
    if (operator === "EQUALS") {
      return "EQ";
    }
    if (operator === "DOES_NOT_EQUALS") {
      return "NEQ";
    }
    if (operator === "STARTS_WITH") {
      return "SW";
    }
    if (operator === "ENDS_WITH") {
      return "EW";
    }
    if (operator === "CONTAINS") {
      return "CNS";
    }
    if (operator === "NOT_CONTAINS") {
      return "NCNS";
    }
    if (operator === "LESS_THAN") {
      return "LT";
    }
    if (operator === "LESS_THAN_EQUALS") {
      return "LTE";
    }
    if (operator === "GREATER_THAN") {
      return "GT";
    }
    if (operator === "GREATER_THAN_EQUALS") {
      return "GTE";
    }
  };

  lead.showView = function (viewType, pageNum) {

    let filtersArray = crm.lead.getActiveFilters();
    let sortObj = crm.lead.getActiveSortObject();
    if (sortObj.field == null) {
      sortObj.field = "createdAt";
    }
    let numRecords = 10;

    let url = "/module/" + moduleId + "/view/" + viewType;
    if (viewType != "default") {
      pageNum = 1;
      numRecords = 50;
    }
    let data = { filters: filtersArray, sort: sortObj, pageNumber: pageNum, numRecords: numRecords };

    $.ajax({
      url: url,
      type: "POST",
      contentType: "application/json",
      data: JSON.stringify(data),
    }).success(function (data, status, xhr) {
      $("#view-type-wrapper").html(data);

      let scriptElement = document.createElement('script');
      scriptElement.textContent = $('#filerPagination').find('script').text();
      document.body.appendChild(scriptElement);

      let scriptElement2 = document.createElement('script');
      scriptElement2.type = 'text/javascript';
      scriptElement2.src = '/js/crm/leadsModule/CLMCustomPagination.js';
      document.body.appendChild(scriptElement2);


      $("body").removeClass("hidden-scroll");
      $("#FilterModel").removeClass("open-it");

      switch (viewType) {
        case "monthly":
        case "quarterly":
          $(".timeline-type").css({ display: "block" });
          $("#selected-lead-view").text("Timeline View");
          $("#selected-view-icon").removeClass();
          $("#selected-view-icon").addClass("zc-icon-57 arrow-top");
          break;
        case "funnel":
          $(".timeline-type").css({ display: "none" });
          $("#selected-lead-view").text("Status View");
          $("#selected-view-icon").removeClass();
          $("#selected-view-icon").addClass("zc-icon-zc-07 arrow-top");
          break;
        case "default":
          $(".timeline-type").css({ display: "none" });
          $("#selected-lead-view").text("Table View");
          $("#selected-view-icon").removeClass();
          $("#selected-view-icon").addClass("zc-icon-43 arrow-top");

          registerEvents()


          for (let index = 1; index < $(".colums-to-show-filter li.toggle-checkboxes input").length; index++) {
            let fieldName = $($(".colums-to-show-filter li.toggle-checkboxes input")[index]).val().trim();
            let isFieldChecked = $($(".colums-to-show-filter li.toggle-checkboxes input")[index]).is(":checked");
            lead.toggleColumn(fieldName, isFieldChecked);
          }
          // lead.renderPaginationBar();
          break;
      }
    });
  };

  lead.showCardPreview = function () {

    //To display tags in preview
    if ($('.selectedjstags .tagcheck').length > 0) {
      $('#CustomLeadCardModel .cardtag').removeClass('d-none');
    } else {
      $('#CustomLeadCardModel .cardtag').addClass('d-none');
    }

    let firstField = $($('#CustomLeadCardModel .selectedjstags li:not(:has(.tagcheck)) .lead-label span')[0]).text().trim();
    $('#CustomLeadCardModel .f-1').text(firstField);
    let secondField = $($('#CustomLeadCardModel .selectedjstags li:not(:has(.tagcheck)) .lead-label span')[1]).text().trim();
    $('#CustomLeadCardModel .f-2').text(secondField);
    let thirdField = $($('#CustomLeadCardModel .selectedjstags li:not(:has(.tagcheck)) .lead-label span')[2]).text().trim();
    $('#CustomLeadCardModel .f-3').text(thirdField);
    let fourthField = $($('#CustomLeadCardModel .selectedjstags li:not(:has(.tagcheck)) .lead-label span')[3]).text().trim();
    $('#CustomLeadCardModel .f-4').text(fourthField);
    let fifthField = $($('#CustomLeadCardModel .selectedjstags li:not(:has(.tagcheck)) .lead-label span')[4]).text().trim();
    $('#CustomLeadCardModel .f-5').text(fifthField);
    let sixthField = $($('#CustomLeadCardModel .selectedjstags li:not(:has(.tagcheck)) .lead-label span')[5]).text().trim();
    $('#CustomLeadCardModel .f-6').text(sixthField);

  };

  //Disable save btn
  lead.disableSaveBtn = function () {
    $('#AddNewtagsBulkModel .save-tag').addClass('disabled');
  }

  //enable save btn
  lead.enableSaveBtn = function () {
    $('#AddNewtagsBulkModel .save-tag').removeClass('disabled');
  }

  lead.goToNewModuleCreation = function (sectionModuleId) {
    window.location.href = "/module/" + sectionModuleId;
  };

  $("#massConvertDocumentsBtn").on('click', function () {
    $("#MassConvertModel").addClass('open-it');
  });

  $("#MassConvertModel button").on('click', function () {
    let selectedDocuments = $('.lead-select.zc-checkboxwrap .md-checkbox input:checked').map(function () {
      return $(this).attr('id');
    }).get();
    let sourceModuleId = $("#source-module-id-for-convert").val();
    let targetModuleId = $('#mass-convert-popup-form').find(".custom-new-select").val();

    let reqObj = { sourceModuleId: sourceModuleId, targetModuleId: targetModuleId, documentIdsToConvert: selectedDocuments };
    $.ajax({
      url: "/module/" + sourceModuleId + "/mass-convert",
      type: "POST",
      data: JSON.stringify(reqObj),
      contentType: "application/json",
    })
      .success(function (result) {
        $("#mass-convert-wrapper-div").html(result);
        setTimeout(function () {
          if ($(".custom-new-select-3").length > 0) {
            $(".custom-new-select-3").SumoSelect({
              search: true,
              searchText: "Type here.",
            });
          }
        }, 500);
      })
      .error(function () {
      });

  });

  //On changing a field that can be a field dependency
  $(doc).on('change', '.dependency-type-field', function () {
    let fieldId = $(this).attr("data-field-id");
    let fieldDependency = crm.dependencies.checkIfFieldHasADependency(fieldId);

    //Means that the field does not have any dependencies
    if(crm.isNull(fieldDependency)){
      return;
    }

    let childField = lead.getFieldById(fieldDependency.childFieldId);

    //Means that the child field is not present in the layout
    if(crm.isNull(childField)){
      return;
    }

    let parentField = lead.getFieldById(fieldDependency.parentFieldId);

    if(parentField.fieldConf.type == "checkbox"){
      crm.dependencies.updateCHildFieldDivForCheckboxParentField(fieldDependency, parentField, childField, $(this), $("#AddLeadModel"));
    }

    if(parentField.fieldConf.type == "pick_list"){
      crm.dependencies.updateCHildFieldDivForPickListParentField(fieldDependency, parentField, childField, $(this), $("#AddLeadModel"));
    }

    if(parentField.fieldConf.type == "multi_select"){
      crm.dependencies.updateCHildFieldDivForMultiSelectParentField(fieldDependency, parentField, childField, $(this), $("#AddLeadModel"));
    }

  });

})(window, document, $, window.crm.lead);