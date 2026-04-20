window.crm = window.crm || {};
window.crm.extendedUser = window.crm.extendedUser || {};

(function (wd, doc, $, ext) {
    let util = window.crm.util;
    // window.addEventListener('message', receiveMessageFromIframe, false);
    // Define the function to handle the received message
    function receiveMessageFromIframe(event) {
        // console.log('Received message from iframe:', event.data);
        // openExtUserPanel(event.data)
    }

    function openExtUserPanel(event) {
        let userId = event.user_id;

        // TODO
        let userViewUrl = mappings.SETTING_MANAGE_USER + '/' + 1;
            // crm.ajaxRequestJSON(userViewUrl, 'GET', {}, insertFormInBody, error);

            function insertFormInBody(data) {
                $('body').append(data)
                addEventListeners();

                let DATA_MODULES_LEADS = mappings.DATA_MODULES + '/' + moduleId + '/' + userId
                crm.ajaxRequestJSON(DATA_MODULES_LEADS, 'GET', {}, populateForm, error);

            }
            function populateForm(data) {
                openEditLead(data);
            }
            function error(data) {
                console.log(data);
            }

            function addEventListeners() {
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

                $(doc).on("click", "#userExtendedForm .zc-close", function () {
                    $("#userExtendedForm").removeClass('open-it');
                });

                $(doc).on("click", "#userExtendedForm .closepop", function () {
                    $("#userExtendedForm").removeClass('open-it');
                });

                $("#userExtendedForm .zc-btn-primary").on("click", function () {
                    let $iframeContent = $("#iframe_user_main").contents();
                    let $input = $iframeContent.find('input[id="userid"]');

                    let id = $input.val();
                    updateLead(id)
                });
            }
    }

    function updateLead(leadId) {
        // let data = ext.leadObj.data;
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

        let layout = ext.pageLayoutData.layout;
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
                $('#userExtendedForm').removeClass("open-it");
                crm.showSuccessMsg("Data Updated Successfully!");
                setTimeout(function () {
                    location.reload();
                }, 2000);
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
                } else if (xhr.status === 401 || xhr.status === 403) {
                    crm.showErrorMsg("Access denied!");
                    console.error(xhr);
                    $("#userExtendedForm").removeClass('open-it');
                }
                else {
                    crm.showErrorMsg("Some error occured while updating user!");
                    $("#userExtendedForm").removeClass('open-it');
                }
            });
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


    function getDataFromDivAndAddToDataMap(fieldDiv, fieldId, data, fieldValue = '') {
        let field = getFieldById(fieldId);
        if (field) {

            let fieldType = field.fieldConf.type;
            fieldValue = transformFieldValue(fieldType, fieldValue);

            let fieldVirtualIdentifier = field.virtualIdentifier;
            if (!fieldValue) {
                fieldValue = getFieldDataFromDiv(fieldType, fieldDiv);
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


    function getFieldDataFromDiv(fieldType, fieldDiv) {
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
            }
        }

        if (fieldType === "multi_line") {
            return fieldDiv.find("input").val().trim();
        }
        if (fieldType === "file_upload") {
            let fieldId = fieldDiv.attr('data-id');
            return fieldDiv.find('input#lead-file-upload-field-url-' + fieldId).attr("value");
        }

        return fieldDiv.find("input").val().trim();
    };


    function getFieldByIdOrVirtualId(fieldId) {
        for (let sectionPosition = 0; sectionPosition < ext.pageLayoutData.layout.sections.length; sectionPosition++) {
            let section = ext.pageLayoutData.layout.sections[sectionPosition];
            for (let fieldPosition = 0; fieldPosition < section.fields.length; fieldPosition++) {
                let field = section.fields[fieldPosition];
                if (field.id == fieldId || field.virtualIdentifier == fieldId) {
                    return field;
                }
            }
        }
    }

    function isDocumentDataValid() {
        let isValid = true;
        let $inputFields = $('#EditLeadModel input.form-control, #EditLeadModel  input.url-file, #EditLeadModel .custom-new-select, #EditLeadModel  input[type=checkbox]')
            .not('.array-section input.form-control .field-url') // Exclude inputs within '.array-section'
            .filter(function () {
                let isFieldMandatory = $(this).parents('div.field.field-input').attr("field-is-mandatory");
                if (isFieldMandatory === 'false') {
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

                    if (field.isMandatory && (val == null || val == 'null')) {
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

                    if (dateVal != "" && !result) {
                        isValid = false;
                        enableErrorBoxOnInputDiv($(this));
                    } else if (field.isMandatory && (result == false || dateVal == "")) {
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
                    if (dateVal != "" && !result) {
                        isValid = false;
                        enableErrorBoxOnInputDiv($(this));
                    } else if (field.isMandatory && (result == false || dateVal == "")) {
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

    function openEditLead(data) {
        $("#userExtendedForm").addClass("open-it");
        let leadObj = data;
        let sectionDataArray = leadObj.sectionData;
        if (sectionDataArray) {
            for (let section of sectionDataArray) {
                let sectionId = section.sectionId;
                let firstSectionElement = $(`#userExtendedForm .array-section[data-section-id="${sectionId}`).first();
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
        $("body").addClass("hidden-scroll");
        $("#userExtendedForm").addClass("open-it");
    }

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

    function getFieldById(fieldId) {
        for (let sectionPosition = 0; sectionPosition < ext.pageLayoutData.layout.sections.length; sectionPosition++) {
            let section = ext.pageLayoutData.layout.sections[sectionPosition];
            for (let fieldPosition = 0; fieldPosition < section.fields.length; fieldPosition++) {
                let field = section.fields[fieldPosition];
                if (field.id == fieldId) {
                    return field;
                }
            }
        }
    };

    function getSectionById(sectionId) {
        for (const section of ext.pageLayoutData.layout.sections) {
            if (section.id == sectionId || section.virtualId == sectionId) {
                return section;
            }
        }
    };



})(window, document, $, window.crm.extendedUser);
