// exposing namespaces in global scope
window.crm = window.crm || {};
window.crm.lead = window.crm.lead || {};
window.crm.lead.details = window.crm.lead.details || {};

// let regexForTagLabel = /^(?=.{1,15}$)(?!\s)[A-Za-z0-9\s]+$/;
// let tagOptions = [];
// let typingTimer;
// const delay = 1000; // 1 seconds

(function (wd, doc, $, lead, undefined) {
  let util = window.crm.util;

  $(doc).ready(function () {

    $('#secondaryButton').click(function () {
      handleAnswer(false);
    });

    $('#primaryButton').click(function () {
      handleAnswer(true);
    });

    $(".editleadclk").on("click", function () {
      openEditLead();
    });

    //Edit lead: cancel btn click
    $("#EditLeadModel .closepop").on("click", function () {
      $("#EditLeadModel").removeClass("open-it");
      lead.setUpNewForm();
    });

    //Edit lead: save btn click
    $("#EditLeadModel .zc-btn-primary").on("click", function () {
      updateLead();
      //   crm.lead.showView(viewType);
    });

    //Delete Lead Btn
    $("li.dotlist li.delete").on("click", function () {
      let url =
        "/api/data/v1/modules/" + moduleId + "/" + leadId;
      $.ajax({
        url: url,
        type: "DELETE",
        contentType: "application/json",
      })
        .success(function (result) {
          crm.showSuccessMsg("Deleted Successfully!");
          setTimeout(function () {
            window.location.href = "/module/" + moduleId;
          }, 4000);
        })
        .error(function () {
          crm.showErrorMsg("Some error occured while deleting lead!");
        });
    });

    //Get the page layout object
    $.ajax({
      url: "/module/" + moduleId + "/layout/" + layoutId,
      type: "GET",
      contentType: "application/json",
    })
      .success(function (result) {
        lead.pageLayoutData = result;
        // lead.setUpNewForm();
      })
      .error(function () {
      });

    //Get the lead data object
    let moduleDataObjectUrl =
      "/api/data/v1/modules/" + moduleId + "/" + leadId;
    $.ajax({
      url: moduleDataObjectUrl,
      type: "GET",
      contentType: "application/json",
    })
      .success(function (result) {
        lead.leadObj = result;
      })
      .error(function () {
      });

    $(doc).on("click", ".add-tag-btn", function () {
      $("body").addClass("hidden-scroll");
      $("#AddNewtagModel").addClass("open-it");
    });

    $(doc).on("click", "#AddNewtagModel .save-tag", function () {
      let tagsToBeAdded = [];
      let tagIdsToAdd = [];
      if ($(".selected_list div:not([hidden])").length > 5) {
        crm.showErrorMsg("Not more than 5 tags can be added");
        return;
      }
      for (let i = 0; i < $(".selected_list div:not([hidden])").length; i++) {
        lead.leadObj.tags.push(
          parseInt(
            $($($(".selected_list div:not([hidden])"))[i]).attr("data-tag-id")
          )
        );
        let obj = {
          label: $($($(".selected_list div:not([hidden])"))[i])
            .attr("data-value")
            .trim(),
          color: $(
            $($(".selected_list div:not([hidden]) span.zc-green-badge"))[i]
          ).css("background-color"),
          id: $($($(".selected_list div:not([hidden])"))[i]).attr(
            "data-tag-id"
          ),
        };
        tagIdsToAdd.push(
          $($($(".selected_list div:not([hidden])"))[i]).attr("data-tag-id")
        );
        tagsToBeAdded.push(obj);
      }

      if (tagIdsToAdd.length == 0) {
        lead.showErrorBoxOnTags("Select a tag to add");
        return;
      }

      let countOFAlreadyAddedTags = $(".newtaglist li").length - 1;
      let countOfSelectedTags = tagIdsToAdd.length;
      if (countOfSelectedTags + countOFAlreadyAddedTags > 5) {
        crm.showErrorMsg("Only 5 tags can be added at max");
        return;
      }

      let docIds = [];
      docIds.push(leadId);

      let url = "/api/data/v1/modules/" + moduleId + "/tags";
      let data = { tagIds: tagIdsToAdd, docIds: docIds, action: "add" };
      let methodType = "PUT";

      lead.enableSaveBtn();

      $.ajax({
        url: url,
        type: methodType,
        contentType: "application/json",
        data: JSON.stringify(data),
        xhrFields: { withCredentials: true },
      })
        .success(function (result) {
          lead.disableSaveBtn();
          lead.removeErrorBoxOnTags();
          let itemsToFilter = $(".options_list div[data-value]").filter(
            ":visible"
          );
          itemsToFilter.css({
            display: "block",
          });
          $(".add-tag-dropdown .drop-wrap").hide();
          for (let i = 0; i < tagsToBeAdded.length; i++) {
            let dummyTag = $(".newtaglist li:first");
            let newTag = $(dummyTag).clone().css({
              display: "block",
            });
            newTag.find(".zc-green-badge").css({
              "background-color": tagsToBeAdded[i].color,
              color: "black",
            });
            newTag.attr("li-tag-id", tagsToBeAdded[i].id);
            newTag.find("span.zc-green-badge").text(tagsToBeAdded[i].label);
            $(".newtaglist ").append(newTag);
            $("#AddNewtagModel .selected_list div:not([hidden])").remove();
          }
          $("#AddNewtagModel").removeClass("open-it");
        })
        .error(function () {
          lead.disableSaveBtn();
          crm.showErrorMsg("Some error occured while adding selected tags");
        });
    });

    $('.add-tag-dropdown input[type="text"]').on("keydown, keyup", function () {
      let texInputValue = $('.add-tag-dropdown input[type="text"]').val();
      if (texInputValue == "") {
        lead.removeErrorBoxOnTags();
      }
      $("#details-page-message p span").html(texInputValue);
    });

    //mark active on selected color for creating new tag
    $(doc).on("click", ".new-tag-color-select li", function () {
      let newTagLabel = $(".new-tag span").text().trim();
      $(".new-tag-color-select li a span.active").removeClass("active");
      $(this).find("a span").addClass("active");
      let selectedColorRgb = $(".new-tag-color-select li a span.active").css(
        "background-color"
      );
      let selectedColorHex = lead.rgbToHex(selectedColorRgb);
      $($(".color-dot")[0]).css({
        "background-color": selectedColorHex,
      });

      let tagsCountLimit = 25;
      let numberOfTags = parseInt($(".number-of-tags").val());
      if (numberOfTags >= tagsCountLimit) {
        crm.showErrorMsg("No more tags can be added as the limit is reached");
        return;
      }

      let existingTagLabels = [];
      for (
        let i = 0;
        i < $(".options_list div.option span .tag-labels").length;
        i++
      ) {
        existingTagLabels.push(
          $($(".options_list div.option span .tag-labels")[i])
            .text()
            .trim()
            .toLowerCase()
        );
      }

      if (!regexForTagLabel.test(newTagLabel)) {
        lead.showErrorBoxOnTags("Invalid tag label. No special characters allowed with maximum 15 characters");
      } else {
        if (existingTagLabels.includes(newTagLabel.toLowerCase())) {
          $(".tag-adder .upper-group").css({
            display: "block",
          });
          $(".add-tag-dropdown input")
            .parents(".zcnew-tag")
            .addClass("error-msg");
        } else {
          $(".new-tag span").parents(".zcnew-tag").removeAttr("style");
          let data = { label: newTagLabel, color: selectedColorHex, scope: "org" };

          $.ajax({
            url: "/api/v1/tags",
            type: "POST",
            contentType: "application/json",
            data: JSON.stringify(data),
          })
            .success(function (result) {
              lead.enableSaveBtn();
              lead.removeErrorBoxOnTags();
              let newTag = $($(".selected_list .option:first"))
                .clone()
                .removeAttr("hidden")
                .attr("data-tag-id", result.id);
              newTag.attr("data-value", result.label);
              newTag
                .find(".zc-green-badge")
                .css({ "background-color": result.color });
              newTag.find(".new-added-tag").text(result.label);
              $(".selected_list").append(newTag);
              $(".add-tag-dropdown input").val(null);
              $(".new-tag span").text("");
              let newTagOption = $($(".options_list .option:first"))
                .clone()
                .attr("data-tag-id", result.id);
              newTagOption.attr("data-value", result.label);
              newTagOption.find(".tag-labels").text(result.label);
              newTagOption
                .find(".zc-green-badge")
                .css({ "background-color": result.color });
              newTagOption.addClass("option-" + result.id);
              $(".options_list").append(newTagOption);
              $(".add-tag-dropdown .drop-wrap").hide();
              let selectedTagsToAdd = [];
              let addedTags = [];

              for (
                let i = 0;
                i < $(".newtaglist li").not(":hidden").length;
                i++
              ) {
                addedTags.push(
                  $($(".newtaglist li").not(":hidden")[i])
                    .find("span.zc-green-badge")
                    .text()
                    .trim()
                );
              }

              $(".selected_list div")
                .not(":hidden")
                .each(function () {
                  let attrValue = $(this).attr("data-value");
                  selectedTagsToAdd.push(attrValue);
                });
              let allOptions = $(".options_list div[data-value]").filter(
                function (index) {
                  let dataValue = $(this).attr("data-value");
                  return (
                    addedTags.indexOf(dataValue) === -1 &&
                    selectedTagsToAdd.indexOf(dataValue) === -1
                  );
                }
              );

              allOptions.css({
                display: "inline-flex",
              });
            })
            .error(function () {
              $(".tag-adder .upper-group").css({
                display: "block",
              });
              $(".add-tag-dropdown input")
                .parents(".zcnew-tag")
                .addClass("error-msg");
            });
        }
      }
    });

    $(doc).on("click", "#AddNewtagModel .cancel-add-tag-btn", function () {
      $("body").removeClass("hidden-scroll");
      $("#AddNewtagModel").removeClass("open-it");
      lead.removeErrorBoxOnTags();
    });

    $(doc).on("keyup", ".add-tag-dropdown input", function () {
      let searchVal = $(this).val().trim();

      let itemsToFilter = $(".options_list div[data-value]").filter(":visible");

      if (searchVal != "") {
        itemsToFilter.css({
          display: "none",
        });
        itemsToFilter
          .filter(' [data-value*="' + searchVal.toLowerCase() + '"]')
          .css({ display: "inline-flex" });
        $(".add-tag-dropdown .drop-wrap").css("display", "flex");
      } else {
        $(".add-tag-dropdown .drop-wrap").hide();

        let selectedTagsToAdd = [];
        let addedTags = [];

        for (let i = 0; i < $(".newtaglist li").not(":hidden").length; i++) {
          addedTags.push(
            $($(".newtaglist li").not(":hidden")[i])
              .find("span.zc-green-badge")
              .text()
              .trim()
          );
        }

        $(".selected_list div")
          .not(":hidden")
          .each(function () {
            let attrValue = $(this).attr("data-value");
            selectedTagsToAdd.push(attrValue);
          });
        let allOptions = $(".options_list div[data-value]").filter(function (
          index
        ) {
          let dataValue = $(this).attr("data-value");
          return (
            addedTags.indexOf(dataValue) === -1 &&
            selectedTagsToAdd.indexOf(dataValue) === -1
          );
        });

        allOptions.css({
          display: "inline-flex",
        });
      }
    });

    //remove tag
    $(doc).on("click", ".selected_list .remove_item-1", function () {
      $(
        ".options_list .option-" +
        $(this).parents(".option").attr("data-tag-id")
      ).removeClass("d-none");
      $(this).parents(".option").remove();
      if ($("#AddNewtagModel .selected_list .option").length - 1 < 1) {
        lead.disableSaveBtn();
      }
    });

    $(doc).on("click", ".newtaglist .remove_item", function () {
      let tagToRemove = $(this).parents("li");
      let tagIdToRemove = parseInt(tagToRemove.attr("li-tag-id"));
      let index = lead.leadObj.tags.indexOf(tagIdToRemove);
      if (index > -1) {
        lead.leadObj.tags.splice(index, 1);
      }
      let docIds = [];
      docIds.push(leadId);
      let tagIds = [];
      tagIds.push(tagIdToRemove);
      let url = "/api/data/v1/modules/" + moduleId + "/tags";
      let data = { tagIds: tagIds, docIds: docIds, action: "remove" };
      let methodType = "PUT";

      $.ajax({
        url: url,
        type: methodType,
        contentType: "application/json",
        data: JSON.stringify(data),
        xhrFields: { withCredentials: true },
      })
        .success(function () {
          tagToRemove.css({
            display: "none",
          });
          let hiddenTags = $(".options_list div").not(function () {
            return $(this).css("display") !== "none";
          });
          for (let i = 0; i < hiddenTags.length; i++) {
            if (
              parseInt($(hiddenTags[i]).attr("data-tag-id")) === tagIdToRemove
            ) {
              $(hiddenTags[i]).css({ display: "inline-flex" });
              $(hiddenTags[i]).removeClass("d-none");
            }
          }
        })
        .error(function () {
          crm.showErrorMsg("Some error occurred");
        });
    });

    $(".establish-contact-click").on("click", function () {
      let transitionId = $(this).attr("data-transition-id");
      let currentState = $(this).attr("data-currentState-id");
      let transitionName = $(this).text();
      $("#saveTransition").attr("data-transition-id", transitionId);
      openTransitionForm(transitionId, transitionName, currentState);
    });

    $(".transition-close").on("click", function () {
      // location.reload();
    });

    $(".options_list").on("click", ".option", function () {
      let countOFAlreadyAddedTags = $(".newtaglist li").length - 1;
      let countOfSelectedTags =
        $("#AddNewtagModel .selected_list .option").length - 1;
      if (countOfSelectedTags + countOFAlreadyAddedTags >= 5) {
        crm.showErrorMsg("Only 5 tags can be added at max");
      } else {
        lead.enableSaveBtn();
        $(this).clone().appendTo(".selected_list");
        $(this).parents(".options_list").css("display", "none");
        $(this).addClass("d-none");
        lead.removeErrorBoxOnTags();
      }
    });

    $("#saveTransition").on("click", function () {
      let transitionId = $(this).attr("data-transition-id");
      processTransition(transitionId);
    });

    $(document).on("click", function (e) {
      if ($(e.target).attr("id") == 'AddNewtagModel') {
        $("#AddNewtagModel").removeClass("open-it");
      }
    });

    $(doc).on("keyup", ".lead-documents-searchbox", function () {
      let searchText = $(this).val();
      let searchRegex = new RegExp(searchText, "i");
      let tableRecords = $(".documents-li");
      for (let record = 0; record < tableRecords.length; record++) {
        let label = $(tableRecords[record]).find("h2");
        let labelText = $(label[0]).text();
        let match = searchRegex.test(labelText);
        $(tableRecords[record]).toggleClass("d-none", !match);
      }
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

    $('.fill-lead-details').on('click', function () {
      fillLeadDetails($(this));
    });

    $(".transition-tooltip").hover(
      function () {
        var tooltipText = $(this).data("tooltip");
        if (crm.isEmpty(tooltipText)) {
          return;
        }
        var tooltip = $('<div class="vector-tootip1">' + tooltipText + "</div>");
        $("body").append(tooltip);
        var offset = $(this).offset();
        tooltip.css("top", offset.top + $(this).outerHeight() + 10);
        tooltip.css(
          "left",
          offset.left + ($(this).outerWidth() - tooltip.outerWidth()) / 2
        );
        tooltip.fadeIn(200);
      },
      function () {
        $(".vector-tootip1").remove();
      }
    );
  });
  // end ready

  let regexForTagLabel = /^(?=.{1,15}$)(?!\s)[A-Za-z0-9\s]+$/;
  let tagOptions = [];
  let typingTimer;
  const delay = 1000; // 1 seconds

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


  function fillLeadDetails(elem) {
    let leadObj = crm.lead.details.leadObj;
    let sectionDataArray = leadObj.sectionData;

    for (let section of sectionDataArray) {
      let sectionId = section.sectionId;
      let lastSectionElement = $(`.zcinfo .zcinfolist-array[data-lead-section-id="${sectionId}`).first();
      let sectionElemParent = lastSectionElement.parent();

      let indexToInsertAt = lastSectionElement.index();

      let clonedSectionElem = lastSectionElement.clone();
      clonedSectionElem.addClass('lead-cloned-section');

      for (let [fieldVirtualIdentifier, fieldValue] of Object.entries(section)) {
        if (fieldVirtualIdentifier == 'sectionId') {
          continue;
        }

        let span = clonedSectionElem.find(`[data-virtual-identifier=${fieldVirtualIdentifier}]`);
        let fieldId = span.data('field-id');
        let fieldObj = getFieldById(fieldId);

        if (fieldObj?.fieldConf.isMultipleEntriesAllowed) {
          span.text(fieldValue.toString());

        } else {
          span.text(fieldValue);
        }
      }
      let id = 'leadSectionId_' + sectionId + '_' + sectionDataArray.indexOf(section);
      clonedSectionElem.attr('id', id);
      let len = $(`#${id}`).length;
      if (len == 0) {
        sectionElemParent.children().eq(indexToInsertAt).after(clonedSectionElem);
      }

      $(`.zcinfolist-array:not(.lead-cloned-section)[data-lead-section-id=${sectionId}]`).remove();
    }
  }

  function openEditLead() {
    $("#EditLeadModel").addClass("open-it");
    let leadObj = crm.lead.details.leadObj;
    let sectionDataArray = leadObj.sectionData;
    if (sectionDataArray) {
    for (let section of sectionDataArray) {
      let sectionId = section.sectionId;
      let firstSectionElement = $(`#EditLeadModel .array-section[data-section-id="${sectionId}`).first();
      let sectionElemParent = firstSectionElement.parents('.zc-popup-form').first();
      let indexToInsertAt = firstSectionElement.index();
      let clonedSectionElem = firstSectionElement.clone();

      clonedSectionElem.addClass('cloned-section');
      clonedSectionElem.attr('data-section-unique-id', section.sectionUniqueId);

      // emptying input type box
      clonedSectionElem.find('.cloneoutermail.arr:first .delete-btn').addClass('d-none');
      clonedSectionElem.find('.cloneoutermail.arr:first').siblings('.addmorerow').removeClass('d-none');
      clonedSectionElem.find('input.form-control').each(function () {
        $(this).val('');
        $(this).parent().removeClass('not-mid');
      });

      clonedSectionElem.find('.array-field').each(function (index) {
        $(this).find('.cloneoutermail.arr').each(function (index) {
          if (index != 0) {
            $(this).remove();
          }
        });
      });


      // emptying checkbox type box
      clonedSectionElem.find('input[type=checkbox]').each(function () {
        let oldId = $(this).attr('id');
        $(this).attr('id', `${oldId}_${indexToInsertAt}`);
        let newId = $(this).attr('id');
        $(this).siblings('label').attr('for', newId);
      });

      // emptying file type box
      clonedSectionElem.find('input[type=file]').each(function () {
        let oldId = $(this).attr('id');
        $(this).attr('id', `${oldId}_${indexToInsertAt}`);
        let newId = $(this).attr('id');
        $(this).siblings('label').attr('for', newId);

        let oldIdURL = $(this).siblings('input[type=text]').attr('id');
        $(this).siblings('input[type=text]').attr('id', `${oldIdURL}_${indexToInsertAt}`);
        $(this).siblings('input[type="text"][value!=""]').remove();

        $(this).parent().siblings('.file-upload-list').empty();
      });


      for (let [fieldVirtualIdentifier, fieldValue] of Object.entries(section)) {
        if (fieldVirtualIdentifier == 'sectionId') {
          continue;
        }
        let fieldDiv = clonedSectionElem.find(`[data-virtual-identifier=${fieldVirtualIdentifier}]`);
        let isArrayField = fieldDiv.hasClass('array-field')

        const fieldId = fieldDiv.data('id');
        const fieldObj = getFieldById(fieldId);

        if (isArrayField) {
          let maxEntries = fieldObj.fieldConf.maxEntriesAllowed;

          if (fieldObj.fieldConf.type === 'file_upload') {
            let fileListUL = fieldDiv.find('.file-upload-list');

            let elem = $("#lead-file-upload-field-url-" + fieldId)
            let elemParent = fieldDiv.find('.dateinput');

            if (Array.isArray(fieldValue)) {
              fieldValue.forEach((url) => {
                let inputElement = $('<input>').attr({
                  type: 'text',
                  class: 'url-file d-none ',
                  value: url
                });
                let liElement = $('<li>').attr('data-file-url', url)
                  .append($('<div>').addClass('filelistouter')
                    .append($('<span>').addClass('filename').text(url.split('/').pop()))
                    .append($('<span>').addClass('remove-list')
                      .append($('<img>').attr('src', '/images/close-file.svg').attr('alt', ''))
                    )
                  );
                fileListUL.append(liElement);
                elemParent.append(inputElement);
              });
            } else {
              let fileUrl = fieldValue;
              let fileName = fieldValue.split('/').pop();
              let inputElement = $('<input>').attr({
                type: 'text',
                class: 'url-file d-none ',
                value: fileUrl
              });

              let liElement = $('<li>').attr('data-file-url', fileUrl)
                .append($('<div>').addClass('filelistouter')
                  .append($('<span>').addClass('filename').text(fileName))
                  .append($('<span>').addClass('remove-list')
                    .append($('<img>').attr('src', '/images/close-file.svg').attr('alt', ''))
                  )
                );
              fileListUL.append(liElement);
              elemParent.append(inputElement);
            }
          } else {
            let addmoresectionpt = fieldDiv.find('.addmoresectionpt');

            if (Array.isArray(fieldValue)) {
              let cloneoutermail = addmoresectionpt.find('.cloneoutermail.arr');
              for (let field of fieldValue) {
                let clonedBox = cloneoutermail.first().clone();
                cloneoutermail.remove();
                clonedBox.find('.form-group.upper-group').addClass('not-mid');
                // console.log('yes', util.toDate(field));
                clonedBox.find('input.form-control').val(field);
                clonedBox.find('.delete-btn').removeClass('d-none');
                let addMore = addmoresectionpt.find('.addmorerow');
                addMore.before(clonedBox);

                if (addmoresectionpt.find('.cloneoutermail.arr').length < maxEntries) {
                  addMore.removeClass('d-none');
                } else {
                  addMore.addClass('d-none');
                }
              }
            } else {
              let cloneoutermail = addmoresectionpt.find('.cloneoutermail.arr');
              addmoresectionpt.find('.form-group.upper-group').addClass('not-mid');
              let inputBox = cloneoutermail.find('input.form-control');
              inputBox.parents('.form - group.upper - group').addClass('not-mid');
              // console.log('no', util.toDate(fieldValue));
              inputBox.val(fieldValue);
            }
          }
        } else {
          if (fieldObj?.fieldConf.type === 'file_upload') {
            let inputElement = $('<input>', {
              type: 'text',
              class: 'url-file d-none',
              value: fieldValue
            });
            clonedSectionElem.find(`[data-virtual-identifier=${fieldVirtualIdentifier}]`).find('.upload_label').parent().append(inputElement);

            let fileName = fieldValue.split('/').pop();
            let liElement = $('<li>', {
              'data-file-url': fieldValue
            }).append(
              $('<div>', { class: 'filelistouter' }).append(
                $('<span>', { class: 'filename', text: fileName }),
                $('<span>', { class: 'remove-list' }).append(
                  $('<img>', { src: '/images/close-file.svg', alt: '' })
                )
              )
            );
            clonedSectionElem.find(`[data-virtual-identifier=${fieldVirtualIdentifier}]`).find('.file-upload-list').append(liElement);
          } else if (fieldObj?.fieldConf.type === 'checkbox') {
            if (fieldValue) {
              clonedSectionElem.find(`[data-virtual-identifier=${fieldVirtualIdentifier}]`).find(`input[type=checkbox]`).prop('checked', true);
            }

            if (!fieldValue) {
              clonedSectionElem.find(`[data-virtual-identifier=${fieldVirtualIdentifier}]`).find(`input#mandate-${fieldObj.id}`).prop('checked', false);
            }

          } else if (fieldObj?.fieldConf.type === 'multi_select') {
            clonedSectionElem.find(`[data-virtual-identifier=${fieldVirtualIdentifier}]`).find('select.custom-new-select').val(fieldValue);

          } else if (fieldObj?.fieldConf.type === 'pick_list') {
            clonedSectionElem.find(`[data-virtual-identifier=${fieldVirtualIdentifier}]`).find('select.custom-new-select').val(fieldValue);

          } else {
            clonedSectionElem.find(`[data-virtual-identifier=${fieldVirtualIdentifier}]`).find('input.form-control').val(fieldValue);
            clonedSectionElem.find(`[data-virtual-identifier=${fieldVirtualIdentifier}]`).find('.form-group.upper-group ').addClass('not-mid');
          }
        }
      }
      let elemId = 'sectionId_' + sectionId + '_' + sectionDataArray.indexOf(section);
      clonedSectionElem.attr('id', elemId);
      let elementLength = $(`#${elemId}`).length;
      if (elementLength == 0) {
        sectionElemParent.children().eq(indexToInsertAt).after(clonedSectionElem);
      }
      $(`.array-section:not(.cloned-section)[data-section-id=${sectionId}]`).remove();
      let selectionElem = $(`.array-section.cloned-section[data-section-id=${sectionId}]`)

      let sectionObj = getSectionById(sectionId);
      let maxEntries = sectionObj.sectionConf.maxEntriesAllowed;
      if (selectionElem.length == 1) {
        selectionElem.find('.asas').addClass('d-none');
        selectionElem.find('.addmorebtns').removeClass('d-none');
      } else {
        selectionElem.find('.asas').removeClass('d-none');
        selectionElem.find('.addmorebtns').addClass('d-none');
        if (selectionElem.length < maxEntries) {
          selectionElem.last().find('.addmorebtns').removeClass('d-none');
        }
      }
    }
    }
    $('.custom-new-select').SumoSelect({
      search: true,
      searchText: "Type here.",
    });
    addDateEventListener();
    $("body").addClass("hidden-scroll");
    $("#EditLeadModel").addClass("open-it");
  }

  $(doc).on('click', ".addmorecloneclk", function () {
    addRow(this);
  });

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

  function addSection(elem) {

    let parentArray = $(elem).parents(".array-section"); // Clone the section
    let indexToInsertAt = parentArray.index();
    // let indexToInsertAt = $(elem).index();
    let parent = $(elem).parents(".zc-popup-form"); // Clone the section
    let a = $(elem).parents(".zc-lead-info").find(".zc-btn-delete").removeClass('d-none');
    let clonedSection = $(elem).parents(".zc-lead-info").clone();
    clonedSection.removeAttr('data-section-unique-id');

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

    if (isMultipleEntriesAllowed && sectionCount + 1 == maxEntriesAllowed) {
      clonedSection.find(".addmorebtns").addClass("d-none");
    }

    if (isMultipleEntriesAllowed && sectionCount < maxEntriesAllowed) {
      parent.children().eq(indexToInsertAt).after(clonedSection);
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
    let sections = $('#EditLeadModel .zc-popup-form').find(`.zc-lead-info[data-section-id=${sectionId}]`);

    if (sections.length > 1) {
      $(elem).closest(".zc-lead-info").remove();
      let remainingSections = $('#EditLeadModel .zc-popup-form').find(`.zc-lead-info[data-section-id=${sectionId}]`);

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

    let clonedRows = arrayParent.find(".addmoresectionpt .cloneoutermail.arr").length;

    $(".vector-tootip1").remove();

    let addMoreButtonElem = $(elem).parents('.addmoresectionpt').find('.addmorecloneclk');
    addMoreButtonElem.removeClass('d-none')
    addMoreButtonElem.parent().removeClass('d-none')
    let deleteButton = arrayParent.find('.delete-btn');

    if (clonedRows > 1) {
      elem.closest("div.cloneoutermail").remove();
      deleteButton.removeClass('d-none')
    }
    if (clonedRows == 2) {
      // let deleteButton = elem.closest(".cloneoutermail .delete-btn");
      deleteButton.addClass('d-none');
      // $('.cloneoutermail .delete-btn').hide();
    }
  }

  function addRow(elem) {
    let arrayParent = $(elem).parents('.field-input[data-section-id]');

    let fieldId = arrayParent.attr('data-id');
    let fieldObj = getFieldById(fieldId);

    let currentRowCount = arrayParent.find(".addmoresectionpt .cloneoutermail.arr").length;

    var exactParent = $(elem).parent();
    let siblings = exactParent.siblings('.cloneoutermail.arr');
    var maxCloneCount = fieldObj.fieldConf.maxEntriesAllowed;

    if (currentRowCount < maxCloneCount) {
      let rowCloned = siblings.first().clone().insertBefore(exactParent);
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
        $(fieldDiv).find('input').val(fieldValue);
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

  $(doc).on('click', 'span.remove-list img', function () {
    let div = $(this);
    let fieldId = $(this).parents('.uploadimgwrap').attr('data-id');
    let fileUrlToRemove = div.parents('li[data-file-url]').data('file-url');
    let inputElement = $(":input").filter(function () {
      return $(this).val() === fileUrlToRemove;
    });
    inputElement.last().remove();
    let listItem = div.closest('li');
    div.parents('.uploadimgwrap').find("#lead-file-upload-field-url-" + fieldId).attr("value", "");
    listItem.remove();
  });

  $(doc).on('change', 'input.file-upload-input-new-lead', function (evt) {
    uploadFile(this);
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

  lead.validateFileExtension = function (field, extension) {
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

  function uploadFile(fileElement) {
    let filePath = $(fileElement).val();
    let fileName = filePath.split('\\').pop();
    let fileSize = fileElement.files[0].size;
    fileSize = lead.formatFileSize(fileSize);
    let fileExtension = fileName.split(".").pop().toLowerCase();
    let fieldId = $(fileElement).parents('.uploadimgwrap').attr('data-id');

    let fieldElemId = $(fileElement).attr('id');
    fieldElemId = fieldElemId.replace('id', 'url');

    let field = getFieldById(fieldId);
    let liElem;

    //validating file format
    if (!lead.validateFileExtension(field, fileExtension)) {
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


  const WORKFLOW_TOKEN = "workflowToken";
  const BEARER = "Bearer" + " ";
  let transitionUrl = "/wb/api/v1/transition";

  function processTransition(transitionId) {
    let WORKFLOW_TOKEN =
      sessionStorage.getItem("workflowToken") ??
      getWorkflowToken(function () {
        processTransition(transitionId);
      });

    if (!WORKFLOW_TOKEN) {
      return;
    }

    let documentId = $("#documentDetails").attr("data-document-id");
    let moduleId = $("#documentDetails").attr("data-module-id");
    let documentType = $("#documentDetails").attr("data-document-type");
    let organizationId = $("#documentDetails").attr("data-org-id");

    let currentStateId = $("#documentDetails").attr("data-currentState-id");

    let documentObj = {};
    documentObj["id"] = documentId;
    documentObj["stateId"] = currentStateId;
    documentObj["moduleId"] = moduleId;
    documentObj["organizationId"] = organizationId;

    let formData = collectTransitionFormData();
    if (crm.isNull(formData)) {
      crm.showErrorMsg("Invalid transition details");
      return;
    }
    documentObj["data"] = formData;

    let documentDto = prepareDocumentDto(documentType, documentObj);

    $.ajax({
      url: transitionUrl + "/" + transitionId,
      method: "POST",
      contentType: "application/json",
      headers: {
        Authorization: "Bearer " + WORKFLOW_TOKEN,
      },
      data: JSON.stringify(documentDto),
      success: function (data, statusText, xhr) {
        if (data.status == 'UNAUTHORIZED') {
          crm.showErrorMsg("You are not authorized to perform this action. Please contact Admin for more details");
        } else {
          location.reload();
        }
      },
      error: function (xhr, statusText, err) {
        if (xhr.status === 401) {
          getWorkflowToken(function () {
            processTransition(transitionId);
          });
        }

        if (xhr.status === 500) {
          crm.showErrorMsg(xhr.responseJSON.message);
        }
      },
      complete: function (xhr, statusText) {
      },
    });
  }

  function collectTransitionFormData() {
    let formFieldsDiv = $("#requiredFieldsDiv").children().toArray();
    let data = {};

    for (const formField of formFieldsDiv) {
      let elemId = $(formField).data("virtual-id");

      if ($(formField).hasClass("error-msg")) {
        return null;
      }

      if (!elemId) {
        continue;
      }

      let elemValue = null;
      if (elemId.endsWith("_boolean")) {
        elemValue = $("#" + elemId).is(":checked");
      }

      if (elemId.endsWith("_date")) {
        elemValue = new Date($("#" + elemId).val());
        if (!isValidDate(elemValue)) {
          return newFunction(formField);
        }
      }

      if (elemId.endsWith("_number")) {
        elemValue = $("#" + elemId).val();
        if (crm.isEmpty(elemValue)) {
          elemValue = NaN;
          return newFunction(formField);
        } else {
          elemValue = +elemValue;
          if (isNaN(elemValue)) {
            return newFunction(formField);
          }
        }
      }
      if (elemId.endsWith("_string")) {
        elemValue = $("#" + elemId).val();
        if (crm.isEmpty(elemValue)) {
          return newFunction(formField);
        }
      }
      // if (!isDataTypeValid(elemValue)) {
      //   return newFunction(formField);
      // }
      data[elemId] = elemValue;
    }
    return data;
  }

  function newFunction(formField) {
    crm.showErrorMsg("Invalid transition details");
    $(formField).addClass("error-msg");
    return null;
  }

  function isDataTypeValid(data) {
    return !(data == null || data == undefined || isNaN(data) || isValidDate(data));
  }

  function isValidDate(date) {
    return date instanceof Date && !isNaN(date);
  }

  function prepareDocumentDto(documentType, documentObj) {
    return new LeadDto(documentObj);
  }

  function LeadDto(leadObj) {
    // leadObj["type"] = "generic";
    return leadObj;
  }

  function getWorkflowToken(callbackFunc) {
    $.ajax({
      url: "/wb/authenticate",
      type: "GET",
      contentType: "application/json",
      excludeFromAjaxSend: true,
      success: function (data, statusText, xhr) {
        let token = data["token"];
        sessionStorage.setItem("workflowToken", token);
      },
      error: function (xhr, status, err) {
      },
      complete: function (xhr, statusText) {
        if (statusText === "success") {
          callbackFunc();
        } else {
        }
      },
    });
  }

  let transitionArgs = null;

  function openTransitionForm(transitionId, currentState) {
    fetchTransitionDetails(transitionId);
  }

  function fetchTransitionDetails(transitionId) {
    let WORKFLOW_TOKEN =
      sessionStorage.getItem("workflowToken") ??
      getWorkflowToken(function () {
        fetchTransitionDetails(transitionId);
      });

    if (!WORKFLOW_TOKEN) {
      return;
    }
    $.ajax({
      url: "/wb/api/v1/transition/" + transitionId,
      method: "GET",
      contentType: "application/json",
      headers: {
        Authorization: BEARER + WORKFLOW_TOKEN,
      },
      success: function (data, x, c) {
        currentQuestionIndex = 0;
        transitionWorkflowNodeDTO = data
        askQuestion();
      },
      error: function (xhr, statusText, err) {
        if (xhr.status === 401) {
          getWorkflowToken(function () {
            fetchTransitionDetails(transitionId);
          });
        }
      },
      complete: function (xhr, status) {},
    });
  }

  let transitionWorkflowNodeDTO = null;
  function generateDynamicTransitionForm(data) {
    transitionArgs = data.node_data.transitionArgs;

    let transitionName = transitionArgs.label;
    if (!transitionName) {
      transitionName = data.node_name;
    }

    let requiredFieldsList = transitionArgs.duringTransition.requiredFields;

    $("#requiredFieldsDiv").html("");
    for (const field of requiredFieldsList) {
      let fieldConf = field.fieldConf;
      let fieldDiv = cloneFieldDiv(fieldConf, field.id);

      let spanElem = fieldDiv.find("span")[0];
      if (spanElem) {
        spanElem.textContent = field.text;
      }

      let fieldType = fieldConf.type;

      if (fieldType === "pick_list" || fieldType === "multi_select") {
        let inputElem = fieldDiv.find("select")[0];
        inputElem.id = field.id;
      }

      // if (fieldType === "multi_line") {
      //   let inputElem = fieldDiv.find("input")[0];
      //   inputElem.id = field.id;
      // }
      if (
        fieldType === "single_line" ||
        fieldType === "email" ||
        fieldType === "mobile" ||
        fieldType === "url" ||
        fieldType === "number" ||
        fieldType === "integer" ||
        fieldType === "decimal" ||
        fieldType === "percent" ||
        fieldType === "currency" ||
        fieldType === "date" ||
        fieldType === "date_time" ||
        fieldType === "lookup" ||
        fieldType === "user" ||
        fieldType === "multi_select_lookup" ||
        fieldType === "file_upload" ||
        fieldType === "image_upload" ||
        fieldType === "multi_line"
      ) {
        let inputElem = fieldDiv.find("input")[0];
        inputElem.id = field.id;
      }
      if (fieldType === "checkbox") {
        let inputElem = fieldDiv.find("input")[0];
        let labelElem = fieldDiv.find("label")[0];
        inputElem.id = field.id;
        labelElem.htmlFor = field.id;
      }

      // it may be used some other use cases do not remove
      fieldDiv.on("focusout", function () {
        validateField($(this));
      });

      fieldDiv.on("keyup", function () {
        $(this).removeClass("error-msg");
      });
      $("#requiredFieldsDiv").append(fieldDiv);
    }

    let loggedInUser = $("#userName").attr("data-user-name");
    $("#loggedInUserName").text("Hi " + loggedInUser + ",");
    $("#transitionInfoNote").text(
      transitionArgs.duringTransition.transitionInfoNote
    );

    openTransitionDetailPanel(transitionWorkflowNodeDTO.id, transitionName);
  }

  let currentQuestionIndex = 0;
  function askQuestion() {
    let questions = transitionWorkflowNodeDTO.node_data.transitionArgs.beforeTransition.questions ?? [];

    if (questions.length == 1) {
      let ques = questions[0].questionText;
      if (crm.isEmpty(ques)) {
        questions = null;
      }
    }

    let popup = $('#confirmationPopUp');
    if (questions && currentQuestionIndex < questions.length) {
      let questionText = $('#questionText');
      let secondaryButton = $('#secondaryButton');
      let primaryButton = $('#primaryButton');

      // Set the question text
      questionText.text(questions[currentQuestionIndex].questionText);
      secondaryButton.text(questions[currentQuestionIndex].secondaryButtonName);
      primaryButton.text(questions[currentQuestionIndex].primaryButtonName);

      popup.addClass('open-it');
    }

    if (questions && currentQuestionIndex == questions.length) {
      popup.removeClass('open-it');
      generateDynamicTransitionForm(transitionWorkflowNodeDTO);
    }

    if (!questions) {
      generateDynamicTransitionForm(transitionWorkflowNodeDTO);
    }
  }

  function handleAnswer(answer) {
    let popup = $('#confirmationPopUp');
    popup.removeClass('open-it');

    if (answer) {
      currentQuestionIndex++;
      askQuestion();
    } else {
      popup.removeClass('open-it');
    }
  }

  function validateField(elem) {
    let fieldVirtualId = getVirtualIdByElement(elem);
    checkValidations(fieldVirtualId);
  }

  function checkValidations(fieldVirtualId) {
    let fieldDetails = getFieldObjByVirtualId(fieldVirtualId);
    let fieldValidationDetails = fieldDetails.validations;

    if (!fieldValidationDetails.length) {
      return;
    }

    let fieldMetaType = fieldVirtualId.substr(fieldVirtualId.indexOf("_") + 1);
    let fieldType = fieldDetails.fieldConf.type;
    let fieldValue = $("#" + fieldVirtualId).val();

    field = {
      value: fieldValue,
      type: fieldType,
      metaType: fieldMetaType,
    };
    let isValidValue = checkValue(field, fieldValidationDetails);

    if (!isValidValue) {
      $('[data-virtual-id="' + fieldVirtualId + '"]').addClass("error-msg");
    }
  }

  function checkValue(field, validationRules) {
    let currentStatus = null;

    for (const rule of validationRules) {
      let operator = rule.operator;
      let fieldValueInRule = rule.fieldValue;
      let condition = rule.condition;

      if (condition === "Or" && currentStatus) {
        continue;
      }

      if (currentStatus == null && currentStatus == undefined) {
        currentStatus = true;
      }

      if (condition === "Or" && !currentStatus) {
        currentStatus = isValidValue(operator, fieldValueInRule);
      }

      if (condition === "And" && currentStatus) {
        currentStatus = isValidValue(operator, fieldValueInRule);
      }
    }
    return currentStatus;

    function isValidValue(operator, fieldValueInRule) {
      if (field.metaType === "string") {
        switch (operator) {
          case "EQ":
            return field.value === fieldValueInRule;
          case "CNS":
            return field.value.includes(fieldValueInRule);
          case "NCNS":
            return !field.value.includes(fieldValueInRule);
          case "NEQ":
            return fieldValueInRule !== field.value;
          case "SW":
            return field.value.startsWith(fieldValueInRule);
          case "EW":
            return field.value.endsWith(fieldValueInRule);
          default:
          // Invalid operator
        }
      }

      // numeric validation
      if (field.metaType === "number") {
        switch (operator) {
          case "LT":
            return field.value < +fieldValueInRule;
          case "LTE":
            return field.value <= +fieldValueInRule;
          case "GT":
            return field.value > +fieldValueInRule;
          case "GTE":
            return field.value >= +fieldValueInRule;
          default:
          // Invalid operator
        }
      }

      // Date validation
      if (field.metaType === "date" && field.type === "date") {
        switch (operator) {
          case "LT":
            return moment(field.value, "YYYY/MM/DD", true).isBefore(
              moment(fieldValueInRule, "YYYY/MM/DD", true)
            );
          case "LTE":
            return (
              moment(field.value, "YYYY/MM/DD", true).isBefore(
                moment(fieldValueInRule, "YYYY/MM/DD", true)
              ) ||
              moment(field.value, "YYYY/MM/DD", true).isSame(
                moment(fieldValueInRule, "YYYY/MM/DD", true)
              )
            );
          case "GT":
            return moment(field.value, "YYYY/MM/DD", true).isAfter(
              moment(fieldValueInRule, "YYYY/MM/DD", true)
            );
          case "GTE":
            return (
              moment(field.value, "YYYY/MM/DD", true).isAfter(
                moment(fieldValueInRule, "YYYY/MM/DD", true)
              ) ||
              moment(field.value, "YYYY/MM/DD", true).isSame(
                moment(fieldValueInRule, "YYYY/MM/DD", true)
              )
            );
          default:
          // Invalid operator
        }
      }

      // Date and time validation
      if (field.metaType === "date" && field.type === "date_time") {
        switch (operator) {
          case "LT":
            return moment(field.value, "YYYY/MM/DD HH:mm:ss", true).isBefore(
              moment(fieldValueInRule, "YYYY/MM/DD HH:mm:ss", true)
            );
          case "LTE":
            return (
              moment(field.value, "YYYY/MM/DD HH:mm:ss", true).isBefore(
                moment(fieldValueInRule, "YYYY/MM/DD HH:mm:ss", true)
              ) ||
              moment(field.value, "YYYY/MM/DD HH:mm:ss", true).isSame(
                moment(fieldValueInRule, "YYYY/MM/DD HH:mm:ss", true)
              )
            );
          case "GT":
            return moment(field.value, "YYYY/MM/DD HH:mm:ss", true).isAfter(
              moment(fieldValueInRule, "YYYY/MM/DD HH:mm:ss", true)
            );
          case "GTE":
            return (
              moment(field.value, "YYYY/MM/DD HH:mm:ss", true).isAfter(
                moment(fieldValueInRule, "YYYY/MM/DD HH:mm:ss", true)
              ) ||
              moment(field.value, "YYYY/MM/DD HH:mm:ss", true).isSame(
                moment(fieldValueInRule, "YYYY/MM/DD HH:mm:ss", true)
              )
            );
          default:
          // Invalid operator
        }
      }
    }
  }

  function getVirtualIdByElement(elem) {
    return $(elem).data("virtual-id");
  }

  function getFieldObjByVirtualId(fieldVirtualId) {

    let duringTransition = transitionArgs.duringTransition;

    let fieldIdtoFieldObjMapping = duringTransition.requiredFields.reduce(
      (fieldIdtoFieldObjMapping, field) => {
        fieldIdtoFieldObjMapping[field.id] = field;
        return fieldIdtoFieldObjMapping;
      },
      {}
    );

    return fieldIdtoFieldObjMapping[fieldVirtualId];
  }

  function cloneFieldDiv(fieldConf, fieldId) {
    let fieldType = fieldConf.type;

    if (fieldType == "checkbox") {
      return $("#cloneCheckbox")
        .clone()
        .removeAttr("id")
        .attr("data-virtual-id", fieldId)
        .removeClass("d-none");
    }
    if (fieldType == "pick_list") {
      let div = $("#cloneSingleSelect")
        .clone()
        .removeAttr("id")
        .attr("data-virtual-id", fieldId)
        .removeClass("d-none");
      div = lead.addOptionsToSelect(div, fieldConf.listOfOptions);

      if (fieldId != null) {
        let value = fieldId;
        div.find("select").SumoSelect({
          search: true,
          searchText: "Type here.",
          nativeOnMobile: false,
        });
        div.find("select")[0].sumo.selectItem("" + value);
      }
      return div;
    }

    if (fieldType == "multi_select") {
      let div = $("#cloneMultiSelect ")
        .clone()
        .removeAttr("id")
        .attr("data-id", fieldId)
        .removeClass("d-none");
      div = lead.addOptionsToSelect(div, fieldConf.listOfOptions);

      div.find("select").SumoSelect({
        search: true,
        searchText: "Type here.",
      });
      return div;
    }

    // if (fieldType == "multi_line") {
    //   return $("#cloneMultiline")
    //     .clone()
    //     .removeAttr("id")
    //     .attr("data-virtual-id", fieldId)
    //     .removeClass("d-none");
    // }

    return $("#cloneSingleline")
      .clone()
      .removeAttr("id")
      .attr("data-virtual-id", fieldId)
      .removeClass("d-none");
  }

  function addOptionsToSelect2(selectDivElem, listOfOptions) {
    let select = selectDivElem.find("select");
    let optionClone = select.find("option")[0];
    select.html("");
    for (let i = 0; i < listOfOptions.length; i++) {
      $(select).append(
        $(optionClone)
          .clone()
          .attr("value", listOfOptions[i])
          .text(listOfOptions[i])
      );
    }
    return selectDivElem;
  }

  function openTransitionDetailPanel(transitionId, transitionName) {
    $("body").addClass("hidden-scroll");
    $("#EstContactModal").addClass("open-it");
    $("#selectedTransitionName").text(transitionName);
    // $("#selectedTransitionName").text("dummyVAl");
  }

  //  utility functions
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

  lead.setUpNewForm = function () {
    $("#EditLeadModel .zc-popup-form").html("");

    // populate section
    for (let sectionPosition = 0; sectionPosition < lead.pageLayoutData.layout.sections.length; sectionPosition++) {
      let section = lead.pageLayoutData.layout.sections[sectionPosition];

      let sectionElem = $("#lead-form")
        .clone()
        .removeAttr("hidden")
        .removeAttr("id");
      sectionElem.find("h4").html(section.label);

      for (let fieldPosition = 0; fieldPosition < section.fields.length; fieldPosition++) {
        let field = section.fields[fieldPosition];
        let userRoleId = $("#AddLeadModel h2").attr("data-role-id");
        let permission = lead.getPermissionForRoleId(
          userRoleId,
          field.permissions
        );
        if (permission != "h") {
          let div = lead.getFormDivForFieldType(field.fieldConf, field);
          let label = field.label;

          if (field.isMandatory) {
            label = label + " (Mandatory) ";
          }
          if (field.fieldConf.type == "checkbox") {
            div.find("label").html(field.label);
          } else {
            div.find(".form-title").html(label);
          }

          if (fieldPosition % 2 == 0) {
            $(sectionElem.find(".row-1")).append(div);
          } else {
            $(sectionElem.find(".row-2")).append(div);
          }
        }
      }
      $("#EditLeadModel .zc-popup-form").append(sectionElem);
    }
  };

  function getFieldById(fieldId) {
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

  lead.getFormDivForFieldType = function (fieldConf, field) {
    let fieldType = fieldConf.type;
    let fieldId = field.id;
    let dataKey = field.virtualIdentifier;
    let data = lead.leadObj.data;

    if (fieldType == "checkbox") {
      let div = $("#checkbox-div")
        .clone()
        .removeAttr("id")
        .attr("data-id", fieldId)
        .removeClass("d-none");

      if (data[dataKey] != null) {
        let value = data[dataKey];
        div.find("input").prop("checked", value);
      }
      div.find('input').attr('id', "mandate-" + fieldId);
      div.find('label').attr('for', "mandate-" + fieldId);
      return div;
    }
    if (fieldType == "pick_list") {
      let div = $("#single-select-div")
        .clone()
        .removeAttr("id")
        .attr("data-id", fieldId)
        .removeClass("d-none");
      div = lead.addOptionsToSelect(div, fieldConf.listOfOptions);

      if (data[dataKey] != null) {
        let value = data[dataKey];
        div
          .find("select")
          .SumoSelect({ search: true, searchText: "Type here." });
        div.find("select")[0].sumo.selectItem("" + value);
      }
      return div;
    }

    if (fieldType == "multi_select") {
      let div = $("#multi-select-div")
        .clone()
        .removeAttr("id")
        .attr("data-id", fieldId)
        .removeClass("d-none");
      div = lead.addOptionsToSelect(div, fieldConf.listOfOptions);

      let value = data[dataKey];
      div.find("select").SumoSelect({ search: true, searchText: "Type here." });
      if (data[dataKey] != null) {
        for (let i = 0; i < value.length; i++) {
          div.find("select")[0].sumo.selectItem("" + value[i]);
        }
      }
      return div;
    }
    // if (fieldType == "multi_line") {
    //   let div = $("#textarea-div")
    //     .clone()
    //     .removeAttr("id")
    //     .attr("data-id", fieldId)
    //     .removeClass("d-none");

    //   if (data[dataKey] != null) {
    //     div.find("textarea").val(data[dataKey]);
    //   }
    //   return div;
    // }
    if (fieldType == "file_upload") {
      if (fieldConf.maxSize.size != null) {
        $('#AddLeadModel div.infomsg').text("You can only upload a file upto " + fieldConf.maxSize.size + fieldConf.maxSize.unit);
      }
      let div = $("#file-upload-div")
        .clone()
        .removeAttr("id")
        .attr("data-id", fieldId)
        .removeClass('d-none');
      if (data[dataKey] != null) {
        let value = data[dataKey];
        let filesListItem = $('<li></li>');
        filesListItem.html('<div class="filelistouter">' + '<span class="filename">' + value + '</span>' + '<span class="remove-list"><img src="/images/close-file.svg" alt=""> </span>' + '</div>');
        $(fileElement).parents('.upload_file').find('.file-upload-list').empty();
        $(fileElement).parents('.upload_file').find('.file-upload-list').append(filesListItem);
      }
      div.find('input#lead-file-upload').addClass('file-upload-input-new-lead');
      div.find('input#lead-file-upload').attr('id', "lead-file-upload-" + fieldId);
      div.find('input.url-file').attr('id', "lead-file-upload-" + fieldId);
      return div;
    }
    let inputDiv = $("#input-div")
      .clone()
      .removeAttr("id")
      .attr("data-id", fieldId)
      .removeClass("d-none");
    if (data[dataKey] && data[dataKey] != "") {
      let value = data[dataKey];
      if (field.fieldConf.type == "date") {
        let dateObj = new Date(value);
        let year = dateObj.getFullYear();
        let month = ("0" + (dateObj.getMonth() + 1)).slice(-2);
        let day = ("0" + dateObj.getDate()).slice(-2);
        value = `${year}/${month}/${day}`;
      }
      inputDiv.addClass("not-mid");
      inputDiv.find("input").val(value);
    }
    return inputDiv;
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

  lead.getFieldDataFromDiv = function (fieldType, fieldDiv) {
    if (fieldType === "checkbox") {
      return fieldDiv.find("input").is(":checked");
    }

    if (fieldType === "date" || fieldType === "date_time") {
      let dateVal = fieldDiv.find("input").val();
      return new Date(dateVal);
    }

    if (
      fieldType === "mobile" ||
      fieldType === "integer" ||
      fieldType === "currency" ||
      fieldType === "decimal" ||
      fieldType === "percent"
    ) {
      let number = fieldDiv.find("input").val();
      return +number;
    }

    if (fieldType === "pick_list" || fieldType === "multi_select") {
      let divValue = fieldDiv.find(".custom-new-select").val();
      if (divValue != 'null') {
        return divValue;
      }    }

    if (fieldType === "multi_line") {
      return fieldDiv.find("input").val().trim();
    }
    if (fieldType === "file_upload") {
      let fieldId = fieldDiv.attr('data-id');
      return fieldDiv.find('input#lead-file-upload-field-url-' + fieldId).attr("value");
    }

    return fieldDiv.find("input").val().trim();
  };

  function getDataFromDivAndAddToDataMap(fieldDiv, fieldId, data, fieldValue = '') {
    let field = getFieldById(fieldId);
    if (field) {

      let fieldType = field.fieldConf.type;
      fieldValue = transformFieldValue(fieldType, fieldValue);

      let fieldVirtualIdentifier = field.virtualIdentifier;
      if (!fieldValue) {
        fieldValue = lead.getFieldDataFromDiv(fieldType, fieldDiv);
      }

      if (Array.isArray(data[fieldVirtualIdentifier])) {
        data[fieldVirtualIdentifier].push(fieldValue);
      }

      else if (field.fieldConf.isMultipleEntriesAllowed) {
        let existingValue = data[fieldVirtualIdentifier];
        data[fieldVirtualIdentifier] = [];
        if (existingValue) {
          data[fieldVirtualIdentifier].push(existingValue)
        }
        data[fieldVirtualIdentifier].push(fieldValue)
      }
      else if (fieldValue !== undefined && fieldValue !== null && fieldValue != '') {
        data[fieldVirtualIdentifier] = fieldValue;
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

  function updateLead() {
    // let data = lead.leadObj.data;
    let data = {};
    let isValid = isDocumentDataValid();
    if (!isValid) {
      return;
    };

    let inputFields = $('input.form-control, input.url-file,  .custom-new-select, input[type=checkbox]')
      .not('.array-section input.form-control .field-url') // Exclude inputs within '.array-section'
      .filter(function () {
        if (($(this).hasClass('custom-new-select'))) {
          return $(this).val() !== null && $(this).val().length !== 0; // Filter out empty values
        } else {
          return $(this).val().trim() !== ''; // Filter out empty values
        }
      }).filter(function () {
        return !$(this).parents('.d-flex.mailbox').hasClass('module-field')
      });

    let totalSections = $('.array-section[data-section-id]');

    let sectionData = [];

    totalSections.each(function (i) {
      let tempObj = {};
      let fieldDiv = $(this).find('.field-input');

      let uniqId = $(this).data('section-unique-id');
      if (!uniqId) {
        uniqId = 'section_' + Date.now();
      }
      tempObj.sectionUniqueId = uniqId; 

      fieldDiv.each(function () {
        let virtualIdentifier = $(this).data('virtual-identifier');
        let fieldId = $(this).data('id');
        let sectionId = $(this).data('section-id');

        let fieldObj = getFieldById(fieldId);
        let fieldType = fieldObj.fieldConf.type

        let fieldValue = $(this).find(':input.form-control, :input.url-file, .custom-new-select, input[type=checkbox]').filter(function () {
          if (($(this).hasClass('custom-new-select'))) {
            return $(this).val() !== null && $(this).val().length !== 0; // Filter out empty values
          } else {
            return $(this).val().trim() !== ''; // Filter out empty values
          }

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
      if (section.sectionConf?.isMultipleEntriesAllowed) {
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
        let fieldObj = getFieldById(fieldId);

        if (fieldObj) {
          if (fieldObj.fieldConf.type === 'checkbox') {
            fieldValue = $(this).is(':checked');
          }
          getDataFromDivAndAddToDataMap(parentElem, fieldId, data, fieldValue);
        }
      }
    });

    let moduleAssociations = [];
    $('#EditLeadModel .mobilenosearch').each(function () {
      let sectionModuleId = $(this).find('input').attr('data-module-id');
      let docId = $(this).find('input').attr('data-doc-id').trim();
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
    let url = "/api/data/v1/modules/" + moduleId + "/" + leadId;
    let methodType = "PUT";
    // return;
    $.ajax({
      url: url,
      type: methodType,
      contentType: "application/json",
      data: JSON.stringify(requestObj),
      xhrFields: { withCredentials: true },
    })
      .success(function (result, status, xhr) {
        $("#EditLeadModel").removeClass("open-it");
        crm.showSuccessMsg("Data Updated Successfully!");
        setTimeout(function () {
          location.reload();
        }, 4000);
      })
      .error(function (xhr, status, err) {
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

  function isLeadDataValid() {
    let isValid = true;
    $("#EditLeadModel .zc-popup-form .field.not-module").find('input:text, textarea').filter(function () { return $(this).val() != '' })
      .each(function () {
        let parent = $(this).parents("[data-id]");

        parent.data('id');

        let fieldId = parent.data('id');

        let field = getFieldById(fieldId);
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
            let value = $(this).find("input").val();
            if ((field.isMandatory && value === "") || value.length > field.fieldConf.maxLength) {
              isValid = false;
            } else {
              disableErrorBoxOnInputDiv($(this));
            }
            enableErrorBoxOnInputDiv($(this));
            break;
          }

          case "url": {
            let value = $(this).val();
            let systemRegex = new RegExp(field.fieldConf.systemRegex);
            if (
              (field.isMandatory && value === "") ||
              value.length > field.fieldConf.maxLength ||
              !systemRegex.test(value)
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
            let systemRegex = new RegExp(field.fieldConf.systemRegex);

            if ((field.isMandatory && value === "") || !systemRegex.test(value)) {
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
            if ((field.isMandatory && value === "") || value.length > field.fieldConf.maxDigits || isNaN(Number(value))) {
              isValid = false;
              enableErrorBoxOnInputDiv($(this));
            } else {
              disableErrorBoxOnInputDiv($(this));
            }
            break;
          }

          case "email": {
            let value = $(this).val();
            let systemRegex = new RegExp(field.fieldConf.systemRegex);
            if ((field.isMandatory && value === "") || !systemRegex.test(value)) {
              isValid = false;
              enableErrorBoxOnInputDiv($(this));
            } else {
              disableErrorBoxOnInputDiv($(this));
            }
            break;
          }

          case "pick_list":
          case "multi_select": {
            let val = $(this).find("select").val();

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
            let result = moment(dateVal, "YYYY/MM/DD", true).isValid();

            if ((field.isMandatory && result)) {
              disableErrorBoxOnInputDiv($(this));
            } else if (dateVal == "") {
              disableErrorBoxOnInputDiv($(this));
            } else if (dateVal != "" && (result == false)) {
              isValid = false;
              enableErrorBoxOnInputDiv($(this));
            }
            break;
          }
          case "date_time": {
            let dateVal = $(this).val();
            dateVal = dateVal.trim();
            let result = moment(dateVal, "YYYY/MM/DD HH:mm:ss", true).isValid();

            if ((field.isMandatory && result)) {
              disableErrorBoxOnInputDiv($(this));
            } else if (dateVal == "") {
              disableErrorBoxOnInputDiv($(this));
            } else if (dateVal != "" && (result == false)) {
              isValid = false;
              enableErrorBoxOnInputDiv($(this));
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
      });
    return isValid;
  };
  function isDocumentDataValid() {
    let isValid = true;
    let $inputFields = $('#EditLeadModel input.form-control, #EditLeadModel  input.url-file, #EditLeadModel .custom-new-select, #EditLeadModel  input[type=checkbox]')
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
      let parent = $(this).parents("[data-id]");
      let fieldId = parent.data('id');

      let field = getFieldById(fieldId);
      let fieldType = field?.fieldConf?.type;

      switch (fieldType) {
        case "single_line": {
          let value = $(this).val();
          if (
            (field.isMandatory && value === "") ||
            value.length > field.fieldConf.maxLength
          ) {
            isValid = false;
            enableErrorBoxOnInputDiv($(this));
          } else {
            disableErrorBoxOnInputDiv($(this));
          }
          break;
        }

        case "multi_line": {
          let value = $(this).val();
          if (
            (field.isMandatory && value === "") ||
            value.length > field.fieldConf.maxLength
          ) {
            isValid = false;
            enableErrorBoxOnInputDiv($(this));
          } else {
            disableErrorBoxOnInputDiv($(this));
          }
          break;
        }

        case "url": {
          let value = $(this).val();
          let systemRegex = new RegExp(field.fieldConf.systemRegex);
          if (
            (field.isMandatory && value === "") ||
            value.length > field.fieldConf.maxLength ||
            !systemRegex.test(value)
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
          let systemRegex = new RegExp(field.fieldConf.systemRegex);

          if ((field.isMandatory && value === "") || !systemRegex.test(value)) {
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
          let systemRegex = new RegExp(field.fieldConf.systemRegex);
          if ((field.isMandatory && value === "") || !systemRegex.test(value)) {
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

          if (field.isMandatory && (val == null || val== 'null')) {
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
          let result = moment(dateVal, "YYYY/MM/DD", true).isValid();
          const defaultESDateFormatRegex = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}.\d{3}\+\d{2}:\d{2}$/;
          result = defaultESDateFormatRegex.test(dateVal) || result;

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
          let result = moment(dateVal, "YYYY/MM/DD HH:mm:ss", true).isValid();
          const defaultESDateFormatRegex = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}.\d{3}\+\d{2}:\d{2}$/;
          result = defaultESDateFormatRegex.test(dateVal) || result;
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
    });
    return isValid;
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

  //Disable save btn
  lead.disableSaveBtn = function () {
    $('#AddNewtagModel .save-tag').addClass('disabled');
  }

  //enable save btn
  lead.enableSaveBtn = function () {
    $('#AddNewtagModel .save-tag').removeClass('disabled');
  }

  lead.showErrorBoxOnTags = function (message) {
    $(".tag-adder .upper-group").css({
      display: "block",
    });
    $('#AddNewtagModel .upper-group .error-text').text(message);
    $(".add-tag-dropdown input")
      .parents(".zcnew-tag")
      .addClass("error-msg");
  }

  lead.removeErrorBoxOnTags = function () {
    $(".tag-adder .upper-group").css({
      display: "none",
    });
    $(".add-tag-dropdown input")
      .parents(".zcnew-tag")
      .removeClass("error-msg");
  }

  lead.goToNewModuleCreation = function (sectionModuleId) {
    window.location.href = "/module/" + sectionModuleId;
  };

  $("#convert-btn").on('click', function(){
    let url = "/module/" + moduleId + "/convert";
    let methodType = "GET";
    $.ajax({
      url: url,
      type: methodType
    })
    .success(function(data){
      $("#ConvertLead").addClass('open-it');
      $("#ConvertLead").html(data);
      if ($(".custom-new-select-3").length > 0) {
        $(".custom-new-select-3").SumoSelect({
          search: true,
          searchText: "Type here.",
        });
      }
    })
    .error(function(){
      crm.showErrorMsg("Some error occured. Please refresh and try again");
    })
  });

  //On changing a field that can be a field dependency
  $(doc).on('change', '.dependency-type-field', function () {
    let fieldId = $(this).attr("data-field-id");
    let fieldDependency = crm.dependencies.checkIfFieldHasADependency(fieldId);

    //Means that the field does not have any dependencies
    if(crm.isNull(fieldDependency)){
      return;
    }

    let childField = getFieldById(fieldDependency.childFieldId);

    //Means that the child field is not present in the layout
    if(crm.isNull(childField)){
      return;
    }

    let parentField = getFieldById(fieldDependency.parentFieldId);

    if(parentField.fieldConf.type == "checkbox"){
      crm.dependencies.updateCHildFieldDivForCheckboxParentField(fieldDependency, parentField, childField, $(this), $("#EditLeadModel"));
    }

    if(parentField.fieldConf.type == "pick_list"){
      crm.dependencies.updateCHildFieldDivForPickListParentField(fieldDependency, parentField, childField, $(this), $("#EditLeadModel"));
    }

    if(parentField.fieldConf.type == "multi_select"){
      crm.dependencies.updateCHildFieldDivForMultiSelectParentField(fieldDependency, parentField, childField, $(this), $("#EditLeadModel"));
    }

  });

})(window, document, $, window.crm.lead.details);
