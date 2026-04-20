var pageLayoutData;
let previousStateOfPageLayoutData;

var layoutInfo;
var sectionInfo = [];
var fieldInfo = [];
var mappingsInfo = [];
var modulesInfo = [];

var sectionToFieldPositionsMap = {};

var sectionIdGlobal;
var sectionName;
var sectionVirtualId = 1;

var fieldIdGlobal;
var fieldVirtualId = 1;

var isValidNewLayoutName = true;
var isFieldPositionChanged = false;
var isSectionPositionChanged = false;
var fetchFieldsOrNot = false;
let modulesListForSection;
const MAX_ARRAY_ENTRIES_ALLOWED = 50;;

const MAX_DIGITS_CURRENCY = 15;
const MAX_DIGITS_DECIMAL = 15;
const MAX_DIGITS_INTEGER = 15;
const MAX_LENGTH_MULTI_LINE = 2000;
const MAX_LENGTH_SINGLE_LINE = 200;
const MAX_LENGTH_URL = 300;

const LABEL_REGEX = new RegExp('^[a-z A-Z0-9]+$');

const fieldIcons = {
	single_line: 'single-line',
	multi_line: 'multi-line',
	email: 'email',
	mobile: 'mobile',
	integer: 'integer',
	percent: 'percent',
	decimal: 'decimal',
	currency: 'currency',
	date: 'date',
	date_time: 'date-time',
	pick_list: 'pick-list',
	multi_select: 'multi-select',
	url: 'url',
	checkbox: 'checkbox',
	file_upload: 'upload'
}

$(document).ready(function () {
	if (getNumberOfSections() > 0) {
		hideNoSectionsElement();
	} else {
		showNoSectionsElement();
	}

	let pageLayoutURL =
		"/api/v1/modules/" + selectedModuleId + "/page-layouts/" + selectedLayoutId;

	if (isTemplateLayout == true) {
		pageLayoutURL = mappings.DRAFT_MODULE_PAGE_LAYOUTS_BY_ID
			.replace("{moduleId}", selectedModuleId)
			.replace("{layoutId}", selectedLayoutId);
	}

	//Get the page layout object
	$.ajax({
		url: pageLayoutURL,
		type: "GET",
		contentType: "application/json",
	}).success(function (result) {
		pageLayoutData = result;
		previousStateOfPageLayoutData = JSON.parse(JSON.stringify(result));
	}).error(function () {
		crm.showErrorMsg("Some error occured while getting form data")
	});

	let beforeDragFieldPosition;
	let afterDropFieldPosition;
	$(".drag-list").sortable({
		cancel: "",
		placeholder: "highlight",
		connectWith: ".drag-list ",
		zIndex: 99999,
		start: function (event, ui) {
			isFieldPositionChanged = true;
			beforeDragFieldPosition = $(ui.item[0]).index();
			$(ui.item[0]).parents('.zc-standard-dottedbox').find('h2.section-label').attr('data-field-pos-altered', 'true');
		},
		stop: function (event, ui) {
			isFieldPositionChanged = true;
			$(ui.item[0]).parents('.zc-standard-dottedbox').find('h2.section-label').attr('data-field-pos-altered', 'true');
			enableSaveBtn();

			afterDropFieldPosition = $(ui.item[0]).index();

			if (beforeDragFieldPosition != afterDropFieldPosition) {

				let parent = $(ui.item[0]).parents('.zc-standard-boxfiled')[0];

				let fieldId = +$(ui.item[0]).find('input').attr('data');
				let fieldObj = getFieldByIdOrVirIdInPageLayoutObject(fieldId);

				if (fieldObj && fieldObj?.fieldConf?.isMultipleEntriesAllowed) {
					// let evenListUL = $($(parent).find('.zc-standard-filed')[1]).find('.drag-list.field-panel.ui-sortable');
					// let emptyDummyDiv = $('#empty-field-box').clone();
					// $(emptyDummyDiv).removeClass('d-none');
					// $(emptyDummyDiv).removeAttr('id');
					// let indexInEvenList = evenListUL.find("input.field-label").closest('li').eq(afterDropFieldPosition);
					// emptyDummyDiv.insertBefore(indexInEvenList);
				}
			}
		}
	});

	$(".drag-section").sortable({
		placeholder: "highlight-section",
		connectWith: ".drag-section",
		stop: function (event, ui) {
			isSectionPositionChanged = true;
			enableSaveBtn();
		}
	});

	addDraggableToUnusedFieldElement($('.unused-field-item'));

	$('.section-drag').draggable({
		helper: "clone",
		zIndex: 9999999,
		opacity: 0.8,
		placeholder: "highlight",
		appendTo: "body",
		revert: "invalid",
		connectToSortable: ".drag-section",

		stop: function (event, ui) {

			if (ui.helper.parent().hasClass('drag-section')) {
				let elem = $(ui.helper).html('');
				$(elem).attr('style', '');
				elem.removeAttr('class');
				elem.addClass('zc-standard-dottedbox ui-sortable-handle')
				let clonedSectionElem = $('#clonable-section').clone().removeAttr('id').removeAttr('hidden');
				clonedSectionElem.find('.section-label').attr('data-id', 'S' + sectionVirtualId);
				clonedSectionElem.find('.section-label').attr('is-module-section', 'false');
				elem.append(clonedSectionElem.html());

				sectionVirtualId++;

				$(".drag-list").sortable({
					cancel: "",
					placeholder: "highlight",
					connectWith: ".drag-list ",
				});

				$('body').addClass('hidden-scroll');
				$('#newSectionModel input').val('');
				$("#newSectionModel").addClass('open-it');
			}
		}
	});

	$('.module-drag').draggable({
		helper: "clone",
		zIndex: 9999999,
		opacity: 0.8,
		placeholder: "highlight",
		appendTo: "body",
		revert: "invalid",
		connectToSortable: ".drag-section",

		stop: function (event, ui) {

			if (ui.helper.parent().hasClass('drag-section')) {

				let elem = $(ui.helper).html('');
				$(elem).attr('style', '');
				elem.removeAttr('class');
				elem.addClass('zc-standard-dottedbox ui-sortable-handle')
				let clonedSectionElem = $('#clonable-section').clone().removeAttr('id').removeAttr('hidden');
				clonedSectionElem.find('.section-label').attr('data-module-section-id', '-1');
				clonedSectionElem.find('.section-label').attr('data-id', 'S' + sectionVirtualId);
				clonedSectionElem.find('.section-label').attr('is-module-section', 'true');
				clonedSectionElem.find('ul').removeClass('drag-list')
				elem.append(clonedSectionElem.html());

				sectionVirtualId++;

				$(".drag-list").sortable({
					cancel: "",
					placeholder: "highlight",
					connectWith: ".drag-list ",
				});

				$('body').addClass('hidden-scroll');
				$('#addNewModuleInLayout input').val('');
				$("#addNewModuleInLayout").addClass('open-it');
				setupModulesListForAddingModuleInLayout();
			}
		}
	});

	$('.field-item').draggable({
		helper: "clone",
		placeholder: "highlight",
		opacity: 0.8,
		zIndex: 9999999,
		appendTo: "body",
		revert: "invalid",
		connectToSortable: ".drag-list",

		stop: function (event, ui) {
			if (ui.helper.parent().hasClass('field-panel')) {
				let fieldId = 'F' + fieldVirtualId;

				let fieldType = ui.helper.attr('data-type');
				let elem = $(ui.helper).html('');
				elem.removeClass('vector-item ui-draggable ui-draggable-handle');
				elem.removeAttr('style');

				fieldVirtualId += 1;

				$('#addNewFieldProperty').addClass('open-it');
				$('#add-new-field-prop-label').val('');
				elem.append(getFieldInputBox(fieldId, fieldType, 'New Field'));
				setupFieldPropertyEditPopUpForNewField(fieldType);
			}
		}
	});

	$('#addNewFieldProperty .closepop, #addNewFieldProperty .zc-close, .zc-overlay').on('click', function () {
		let fieldId = "F" + (fieldVirtualId - 1);
		$('.field-label[data=' + fieldId + ']').parents('li').remove();
		--fieldVirtualId;

		$("#addNewFieldProperty").removeClass('open-it');
	});

	$('#addNewFieldProperty button.zc-btn-primary').on('click', function () {

		let fieldId = "F" + (fieldVirtualId - 1);

		let fieldLabel = $('#add-new-field-prop-label').val();
		let fieldType = $('.field-label[data=' + fieldId + ']').attr('data-type');
		let sectionId = $('.field-label[data=' + fieldId + ']').parents('.zc-standard-dottedbox').find('.section-label').attr('data-id');

		let isValidLabel = false;

		if (isValidFieldLabel($(this), fieldId, fieldLabel)) {
			$('.error-field-label').css('display', 'none');
			$('#add-new-field-prop-label').parent().removeClass('error-msg');
			$('.field-label[data=' + fieldId + ']').val(fieldLabel);
			isValidLabel = true;
		}

		let mappingSourceModuleId = $(this).parents('#addNewFieldProperty').find('.add-field-source-module-list').val();
		let mappingSourceFieldId = $(this).parents('#addNewFieldProperty').find('.add-field-source-field-list').val();
		if (isValidLabel && isValidFieldPropertyDataForNewField(fieldType)) {

			let isValid = checkMaxEntries();
			if (isValid) {
				addNewField(sectionId, fieldId, fieldLabel, fieldType, mappingSourceModuleId, mappingSourceFieldId);
				isFieldPositionChanged = true;
				enableSaveBtn();
				$("#addNewFieldProperty").removeClass('open-it');
			}
		}
	});

	$('#newSectionModel .closepop').on('click', function () {
		if ($(event.srcElement).parents('.overlay-custom-class').attr("id") == "newSectionModel") {
			let sectionId = "S" + (sectionVirtualId - 1);
			$('#newSectionModel input').val("");
			$('.zc-standard-dottedbox .section-label[data-id=' + sectionId + ']').parents('.zc-standard-dottedbox').remove();
			--sectionVirtualId;
			// disableSaveBtn();
			$("#newSectionModel").removeClass('open-it');
		}
	});

	$("#newSectionModel .zc-close").on('click', function () {
		if ($(event.srcElement).parents('.overlay-custom-class').attr("id") == "newSectionModel") {
			let sectionId = "S" + (sectionVirtualId - 1);
			$('#newSectionModel input').val("");
			$('.zc-standard-dottedbox .section-label[data-id=' + sectionId + ']').parents('.zc-standard-dottedbox').remove();
			--sectionVirtualId;
			// disableSaveBtn();
			$("#newSectionModel").removeClass('open-it');
		}
	});

	//Closing popup for adding module
	$("#addNewModuleInLayout .zc-close, #addNewModuleInLayout .closepop").on('click', function () {
		let sectionId = "S" + (sectionVirtualId - 1);
		$('.zc-standard-dottedbox .section-label[data-id=' + sectionId + ']').parents('.zc-standard-dottedbox').remove();
		--sectionVirtualId;
		// disableSaveBtn();
		$("#addNewModuleInLayout").removeClass('open-it');
		$('#addNewModuleInLayout input').val("");
	});

	//Triggers on changing module
	$(document).on("change", "#addNewModuleInLayout .selectmoduleclk .custom-new-select", function () {
		let moduleIdToAdd = $('#addNewModuleInLayout .selectmoduleclk .custom-new-select').val();
		let url = "/api/v1/modules/" + moduleIdToAdd + "/fields";
		if (isTemplateLayout) {
			url = mappings.DRAFT_MODULES_FIELDS.replace("{moduleId}", moduleIdToAdd);
		}
		$(".selectmoduleclk").removeClass("error-msg");
		$(".selectmoduleclk .error-text").addClass('d-none');
		$.ajax({
			url: url,
			type: "GET"
		})
			.success(function (result) {
				$('ul#module-section-fields li:visible').remove();
				for (let index = 0; index < result.length; index++) {
					let clonedElement = $('#addNewModuleInLayout li.li-to-clone.d-none').clone();
					$(clonedElement).removeClass('li-to-clone').removeClass('d-none');
					$(clonedElement).find('input').attr("id", "module-field-id-" + result[index].id);
					$(clonedElement).find('label').attr("for", "module-field-id-" + result[index].id);
					$(clonedElement).find('label').text(result[index].label);
					$(clonedElement).find('input').prop('checked', false);
					$(clonedElement).attr('data-type', JSON.stringify(result[index].fieldConf));
					$(clonedElement).attr('data-field-permission', JSON.stringify(result[index].permissions));
					$("#module-section-fields").append(clonedElement);
				}
			})
			.error(function () {
				crm.showErrorMsg("Some error occured while fetching fields for module");
			});
	});

	$('#newSectionModel button.zc-btn-primary.add-section-btn').on('click', function () {

		let sectionId = "S" + (sectionVirtualId - 1);
		let sectionLabel = $('#newSectionModel input').val();
		sectionLabel = sectionLabel.trim();


		$('.zc-standard-dottedbox .section-label[data-id=' + sectionId + ']').html(sectionLabel);
		$('.zc-standard-dottedbox .section-label[data-id=' + sectionId + ']').parents('.zc-standard-dottedbox').removeAttr('style');

		let isMultipleEntriesAllowed = $('#newSectionModel input#ame-7').is(':checked')
		let maxEntriesAllowed = +$('#newSectionModel .entriesallowedpt input.form-control').val();

		if (isNaN(maxEntriesAllowed)) {
			$('#newSectionModel .invalid-max-entries').removeClass('d-none').text(`Enter valid number`);
			$('#newSectionModel .entriesallowedpt').removeClass('d-none').find('.form-group.upper-group').addClass('error-msg');
			return;
		}
		if (maxEntriesAllowed > MAX_ARRAY_ENTRIES_ALLOWED) {
			$('#newSectionModel .invalid-max-entries').removeClass('d-none').text(`Maximum limit exceeds`);
			$('#newSectionModel .entriesallowedpt').removeClass('d-none').find('.form-group.upper-group').addClass('error-msg');
			return;
		} else {
			$('#newSectionModel .invalid-max-entries').addClass('d-none').text(`Maximum limit exceeds`);
			$('#newSectionModel .entriesallowedpt').addClass('d-none').find('.form-group.upper-group').addClass('error-msg');
		}


		let conf = {
			isMultipleEntriesAllowed,
			maxEntriesAllowed
		}

		if (isValidSectionLabelForNewSection(sectionLabel)) {

			let position = getPositionOfSectionByLabel(sectionLabel);

			let newSectionObj = {
				virtualId: sectionId,
				opType: 'create',
				label: sectionLabel,
				position: position,
				sectionConf: conf,
				fields: [],
				layoutId: selectedLayoutId,
				type: 'general'
			};
			sectionInfo.push(newSectionObj);
			pageLayoutData.layout.sections.push(newSectionObj);

			isSectionPositionChanged = true;

			enableSaveBtn();
			$("#newSectionModel").removeClass('open-it');
			if (getNumberOfSections() > 0) {
				hideNoSectionsElement();
			}
		}
	});

	//When save button is clicked for adding module
	$('#addNewModuleInLayout button.zc-btn-primary').on('click', function () {

		let sectionId = "S" + (sectionVirtualId - 1);
		let label = $('#addNewModuleInLayout input').val().trim();
		let modulesListDropdown = $('#addNewModuleInLayout .selectmoduleclk .custom-new-select');
		let moduleIdToAdd = modulesListDropdown.val();
		let isValidSectionToAdd = true;
		if (modulesListDropdown.val() == 'none' || modulesListDropdown.val() == null) {
			$(".selectmoduleclk").addClass("error-msg");
			$(".selectmoduleclk").find('.error-text.d-none span.error-msg-tag').text('Please select a module');
			$(".selectmoduleclk .error-text").removeClass('d-none');
			isValidSectionToAdd = false;
		} else {
			$(".selectmoduleclk").removeClass("error-msg");
			$(".selectmoduleclk .error-text").addClass('d-none');
		}

		if (!isValidSectionLabel(label, $('#addNewModuleInLayout .module-section-label')) || !isValidSectionToAdd) {
			return;
		}

		$('.zc-standard-dottedbox .section-label[data-id=' + sectionId + ']').attr("data-module-section-id", moduleIdToAdd);
		$('.zc-standard-dottedbox .section-label[data-id=' + sectionId + ']').html(label);
		$('.zc-standard-dottedbox .section-label[data-id=' + sectionId + ']').attr("data-module-id", moduleIdToAdd);
		$('.zc-standard-dottedbox .section-label[data-module-section-id=' + moduleIdToAdd + ']').parents('.zc-standard-dottedbox').removeAttr('style');

		let position = getPositionOfSectionByLabel(label);

		let isMultipleEntriesAllowed = $('#addNewModuleInLayout input#add-new-section-prop-array-chkbx').is(':checked')
		let maxEntriesAllowed = +$('#addNewModuleInLayout .entriesallowedpt input.form-control').val();
		let conf = {
			isMultipleEntriesAllowed,
			maxEntriesAllowed
		}

		let newSectionObj = {
			virtualId: sectionId,
			opType: 'create',
			label: label,
			position: position,
			sectionConf: conf,
			fields: [],
			layoutId: selectedLayoutId,
			type: 'module',
			moduleId: moduleIdToAdd
		};

		let fieldsToDisplay = [];

		let pos = 1;
		$("#module-section-fields li:visible input[type=checkbox]").each(function () {
			if ($(this).is(":checked")) {
				let fieldId = parseInt($(this).attr('id').replace("module-field-id-", ""));
				let fieldLabel = $(this).parents('li').find('label').text().trim();
				let fieldType = JSON.parse($(this).parents('li').attr('data-type').trim());
				let fieldPermission = JSON.parse($(this).parents('li').attr('data-field-permission'));

				let obj = { "id": fieldId, "label": fieldLabel, "fieldConf": fieldType, "position": pos, "isDeleted": false, "permissions": fieldPermission, "opType": "create" };
				pos++;
				fieldsToDisplay.push(obj);
			}
		});

		if (fieldsToDisplay.length == 0) {
			crm.showErrorMsg("Select atleast one field");
			return;
		}

		let newSectionFields = [];
		for (let index = 0; index < fieldsToDisplay.length; index++) {
			if (fieldsToDisplay[index].opType == "create") {
				let liElement = $('<li class="zc-disabled"></li>');
				let fieldDiv = getFieldInputBox(fieldsToDisplay[index].id, fieldsToDisplay[index].fieldConf.type, fieldsToDisplay[index].label);
				let fieldELement = liElement.html(fieldDiv);
				newSectionFields.push(fieldsToDisplay[index]);
				if (index % 2 == 0) {
					$($('.zc-standard-dottedbox .section-label[data-id=' + sectionId + ']')
						.parents('.zc-standard-dottedbox').find('.zc-standard-boxfiled .field-panel')[0])
						.append(fieldELement);
				} else {
					$($('.zc-standard-dottedbox .section-label[data-id=' + sectionId + ']')
						.parents('.zc-standard-dottedbox').find('.zc-standard-boxfiled .field-panel')[1])
						.append(fieldELement);
				}
			}
		}

		//removing previous options from list
		for (let index = 1; index < modulesListDropdown.length + 1; index++) {
			modulesListDropdown[0].sumo.remove(index);
		}

		$('#module-section-fields li:not(:first)').remove();

		newSectionObj.fields = newSectionFields;
		sectionInfo.push(newSectionObj);
		pageLayoutData.layout.sections.push(newSectionObj);
		let moduleInfoObj = { "moduleId": moduleIdToAdd, "moduleFields": newSectionFields, "virtualSectionId": sectionId };
		modulesInfo.push(moduleInfoObj);

		isSectionPositionChanged = true;

		enableSaveBtn();
		$("#addNewModuleInLayout").removeClass('open-it');
		if (getNumberOfSections() > 0) {
			hideNoSectionsElement();
		}
	});

	//Section Delete Btn click
	$(".zc-standard-form").on("click", '.zc-btn-delete', function () {
		let parentDiv = $(this).parent().parent().parent();
		let mandFieldCount = $(parentDiv).find(".zc-mandatory:checked").length;

		if (mandFieldCount <= 0) {
			let sectionDiv = $(this).closest(".zc-standard-dottedbox")
			let sectionId = sectionDiv.find('h2').attr('data-id');

			deleteSectionById(sectionDiv, sectionId);
			sectionDiv.remove();
			isSectionPositionChanged = true;
			reCalculateTheSectionPositions();

			enableSaveBtn();
			if (getNumberOfSections() <= 0) {
				showNoSectionsElement();
			}
		}
	});

	$('#add-momre-options').on('click', function () {
		$('#EditProperties1 div.zc-pick div.zc-pick-scroll').append(getOptionRowForPickList());
		$('#EditProperties1 div.zc-pick div.zc-pick-scroll').mCustomScrollbar("destroy");
		$('#EditProperties1 div.zc-pick div.zc-pick-scroll').mCustomScrollbar();
	});

	$('#add-more-options').on('click', function () {
		$('#addNewFieldProperty div.zc-pick div.zc-pick-scroll').append(getOptionRowForPickList());
		$('#addNewFieldProperty div.zc-pick div.zc-pick-scroll').mCustomScrollbar("destroy");
		$('#addNewFieldProperty div.zc-pick div.zc-pick-scroll').mCustomScrollbar();
	});

	$('.zc-pick').on('click', '.form-group-remove', function () {
		if ($('.form-group-remove').length > 1) {
			$(this).parent().remove();
		}
	});

	//Layout Edit btn click
	$('.editlayoutclk').on('click', function () {

		$('body').addClass('hidden-scroll');
		$("#EditLayoutModel").addClass('open-it');

		$("#edit-layout-details-roles")[0].sumo.unSelectAll();
		let sharedToRoles = pageLayoutData.layout.sharedToRoles;
		for (let i = 0; i < sharedToRoles.length; i++) {
			$("#edit-layout-details-roles")[0].sumo.selectItem("" + sharedToRoles[i]);
		}
	});

	//Layout Edit Popup
	$("#edit-layout-label-value").on("blur", function (event) {
		let name = $("#edit-layout-label-value").val();
		let moduleId = selectedModuleId;

		if (!name) {
			isValidNewLayoutName = false;
			return;
		}

		name = name.trim();
		if (name == layoutLabel) {
			isValidNewLayoutName = true;
			return;
		}

		if (name == '' || !LABEL_REGEX.test(name)) {
			isValidNewLayoutName = false;
			return;
		}

		let checkUrl = "/api/v1/modules/" + moduleId + "/layouts/exists?label=" + name;
		$.ajax({
			url: checkUrl,
			type: "GET",
		}).complete(function (result) {
			if (result.responseText == "true") {
				$('#EditLayoutModel span.error-text').removeClass('d-none')
				$('#EditLayoutModel span.error-text').parents('div.form-group').addClass('error-msg')

				isValidNewLayoutName = false;
			} else {
				isValidNewLayoutName = true;
				$('#EditLayoutModel span.error-text').addClass('d-none')
				$('#EditLayoutModel span.error-text').parents('div.form-group').removeClass('error-msg')
			}
		});
	});

	//Layout Edit Update btn
	$('#EditLayoutModel .edit-layout-save-button').on('click', function () {
		editLayoutValidator(true);
	});

	//Layout edit cancel btn
	$('#EditLayoutModel .closepop').on('click', function () {
		$("#EditLayoutModel").removeClass('open-it');
	});

	// Form Preview 
	$(".preview-click").on('click', function () {
		$('body').addClass('hidden-scroll');
		$("#previewLeadModel").addClass('open-it');

		reCalculateTheFieldPositions();
		reCalculateTheSectionPositions();

		setPageLayoutPreivew($('#preview-role-select').val());
	});

	$('#preview-role-select').on('change', function () {

		setPageLayoutPreivew($(this).val());
	});

	$('#previewLeadModel button').on('click', function () {
		$("#previewLeadModel").removeClass('open-it');
	});

	// rename section modal 
	$('.zc-standard-form').on('click', '.rename-click', function () {
		sectionName = $(this).parent().find('h2').html();
		sectionIdGlobal = $(this).parent().find('h2').attr('data-id');

		let sectionObj = getSectionByIdOrVirIdInSectionInfo(sectionIdGlobal);
		sectionName = sectionObj.label
		let isMultipleEntriesAllowed = sectionObj?.sectionConf?.isMultipleEntriesAllowed;
		let maxEntriesAllowed = sectionObj?.sectionConf?.maxEntriesAllowed;

		if (isMultipleEntriesAllowed) {
			$('#ame-8').prop('checked', true);
			$('#RenameSectionModel .entriesallowedpt').removeClass('d-none');
			$('#RenameSectionModel .entriesallowedpt input.form-control').val(maxEntriesAllowed);
		}

		if (!isNaN(sectionIdGlobal)) {
			$('#ame-8').prop('disabled', true);
			$('[for=ame-8]').addClass('disable-label');
		} else {
			$('#ame-8').prop('disabled', false);
			$('[for=ame-8]').removeClass('disable-label');
		}

		//this condition check if the section is of type module
		if ($(this).parent().find('h2').attr('is-module-section') == "true") {
			$("#renameModuleInLayout").addClass('open-it');
			$('#renameModuleInLayout .zc-form-fields').find('.module-section-label').val(sectionName);
			let sectionModuleId = $(this).parent().find('h2').attr('data-module-id');
			setupFieldsForModuleTypeSection(sectionIdGlobal, sectionName, sectionModuleId);
		} else {
			$("#RenameSectionModel").addClass('open-it');
			$('#RenameSectionModel .zc-form-fields').find('.module-section-label').val(sectionName);
			$('#RenameSectionModel .section-heading').val(sectionName);
		}
		$('body').addClass('hidden-scroll');
	});

	$('#RenameSectionModel .closepop').on('click', function () {
		$("#RenameSectionModel").removeClass('open-it');
	});

	$('#RenameSectionModel').on('click', 'button', function () {

		let newSectionLabel = $('#RenameSectionModel').find('input').val();
		newSectionLabel = newSectionLabel.trim();

		if (newSectionLabel == sectionName.trim()) {
			$("#RenameSectionModel").removeClass('open-it');
		} else {
			if (validateSectionLabelUpdate(newSectionLabel)) {
				//validated successfully
				$('#section-rename-div').removeClass('error-msg');
				$('#section-rename-div').find('span.error-text').css('display', 'none');

				updateSectionLabel(newSectionLabel, []);
				$("#RenameSectionModel").removeClass('open-it');
				enableSaveBtn();
			} else {
				//validations failed
				$('#section-rename-div').addClass('error-msg');
				$('#section-rename-div').find('span').css('display', 'block');
			}
		}
	});

	$('#renameModuleInLayout').on('click', 'button', function () {

		let newSectionLabel = $('#renameModuleInLayout').find('input').val();
		newSectionLabel = newSectionLabel.trim();

		if (newSectionLabel == sectionName.trim() || isValidSectionLabel(newSectionLabel, $('#renameModuleInLayout .module-section-label'))) {
			let fieldsToDisplay = [];

			let pos = 1;
			$("#module-section-fields-edit li:visible input[type=checkbox]").each(function () {
				let fieldId = parseInt($(this).attr('id').replace("module-field-id-", ""));
				let fieldLabel = $(this).parents('li').find('label').text().trim();
				let fieldType = JSON.parse($(this).parents('li').attr('data-type').trim());
				let fieldPermission = JSON.parse($(this).parents('li').attr('data-field-permission'));
				if ($(this).is(":checked")) {
					let isFieldAlreadyInSection = false;
					for (let i = 0; i < pageLayoutData.layout.sections.length; i++) {
						if (pageLayoutData.layout.sections[i].id == sectionIdGlobal) {
							for (let j = 0; j < pageLayoutData.layout.sections[i].fields.length; j++) {
								if (pageLayoutData.layout.sections[i].fields[j].id == fieldId) {
									isFieldAlreadyInSection = true;
									break;
								}
							}
						}
					}
					if (!isFieldAlreadyInSection) {
						let obj = { "id": fieldId, "label": fieldLabel, "fieldConf": fieldType, "position": pos, "isDeleted": false, "permissions": fieldPermission, "opType": "create" };
						pos++;
						fieldsToDisplay.push(obj);
					}
				} else {
					for (let i = 0; i < pageLayoutData.layout.sections.length; i++) {
						if (pageLayoutData.layout.sections[i].id == sectionIdGlobal) {
							for (let j = 0; j < pageLayoutData.layout.sections[i].fields.length; j++) {
								if (pageLayoutData.layout.sections[i].fields[j].id == fieldId) {
									let obj = { "id": fieldId, "label": fieldLabel, "fieldConf": fieldType, "position": pos, "isDeleted": false, "permissions": fieldPermission, "opType": "delete" };
									pos--;
									fieldsToDisplay.push(obj);
									break;
								}
							}
						}
					}
				}
			});

			// if (fieldsToDisplay.length == 0) {
			// 	crm.showErrorMsg("Select atleast one field");
			// 	return;
			// }

			updateSectionLabel(newSectionLabel, fieldsToDisplay);
			$("#renameModuleInLayout").removeClass('open-it');
			enableSaveBtn();
		}
	});


	//Set Permissions For field
	$(".zc-standard-form").on("click", 'div.zc-standard-dottedbox div.zc-standard-boxfiled div.standard-filed-input div.btnsubmenu a.setpremissionclick', function (evt) {
		let fieldId = $(this).parents('.standard-filed-input').find('.field-label').attr('data');

		fieldIdGlobal = fieldId;
		$('body').addClass('hidden-scroll');
		$("#setPermissionModel").addClass('open-it');
		setFieldPermission(fieldIdGlobal);
	});

	$('#setPermissionModel .closepop').on('click', function () {
		$("#setPermissionModel").removeClass('open-it');
	});

	$('#update-permissions').on('click', function () {
		updateFieldPermissions();
		$("#setPermissionModel").removeClass('open-it');
		enableSaveBtn();
	});

	//field Delete: remove form section to unused
	$(".zc-standard-form").on("click", "div.zc-standard-dottedbox div.zc-standard-boxfiled div.standard-filed-input div.btnsubmenu .delete-field", function () {
		if (!$(this).hasClass('delete-disabled')) {
			let fieldDiv = $(this).parents('.standard-filed-input');
			let sectionH2Tag = $(this).parents('.zc-standard-dottedbox').find('.zc-standard-left h2');
			let sectionId = sectionH2Tag.attr('data-id');

			sectionH2Tag.attr('data-field-pos-altered', 'true');

			addFieldToUnusedSection(fieldDiv, sectionId, true);
			isFieldPositionChanged = true;
			enableSaveBtn();
		}
	});

	// Field Mandatory Checkbox: click
	$(".zc-standard-form").on("change", 'div.zc-standard-dottedbox div.zc-standard-boxfiled div.standard-filed-input div.mandatory-checkbox-div .zc-mandatory', function (evt) {

		let parentDiv = $(this).parents('.standard-filed-input');
		let srcPath = $(parentDiv).find('.standard-filed-img img').attr('src');
		let fieldId = $(parentDiv).find('.field-label').attr('data');

		let field = getFieldByIdOrVirIdInPageLayoutObject(fieldId);
		let fieldIconName = fieldIcons[field.fieldConf.type];

		//Marking field as mandatory
		if ($(this).is(':checked')) {
			$(parentDiv).addClass("standard-filed-non");
			$(parentDiv).find(".delete").addClass("delete-disabled");
			$(parentDiv).find(".non-removable").css("display", "block");

			pushIsMandatoryInFieldInfo(fieldId, true);
			field.isMandatory = true;

			//  filtering out main icon of field 
			$(parentDiv).find('.standard-filed-img img')
				.filter(function () {
					return $(this).siblings('.zc-standard-leftauto').length > 0;
				})
				.attr('src', '/images/fieldIcons/' + fieldIconName + '-red.svg');

		} else {
			//Marking field as not mandatory
			$(parentDiv).removeClass("standard-filed-non");
			$(parentDiv).find(".delete").removeClass("delete-disabled");
			$(parentDiv).find(".non-removable").css("display", "none");

			//  filtering out main icon of field 
			$(parentDiv).find('.standard-filed-img img')
				.filter(function () {
					return $(this).siblings('.zc-standard-leftauto').length > 0;
				})
				.attr('src', '/images/fieldIcons/' + fieldIconName + '.svg');
			pushIsMandatoryInFieldInfo(fieldId, false);
			field.isMandatory = false;
		}
		changeSectionDeleteBtnState($(this).parents('div.zc-standard-dottedbox'));
		enableSaveBtn();
	});

	// Field searchable Checkbox: click
	$(".zc-standard-form").on("change", ' div.search-checkbox-div .search-checkbox ', function (evt) {
		let parentDiv = $(this).parents('.standard-filed-input');
		let fieldId = $(this).parents('.standard-filed-input').find('.field-label').attr('data');
		let field = getFieldByIdOrVirIdInPageLayoutObject(fieldId);
		if ($(this).is(":checked")) {
			//changed from un-checked to checked
			//user trying to set field as unique
			$(parentDiv).find(".custom-searchable-img").css("display", "block");
			$(parentDiv).find(".custom-searchable-img img").attr("src", "/images/searchable.svg");

			pushIsSearchableInFieldInfo(fieldId, true);
			field.isSearchable = true;

			addFieldToSearchable(field.fieldConf.type, fieldId, field.label)
		} else {
			$(parentDiv).find(".custom-searchable-img").css("display", "none");
			$(parentDiv).find(".custom-searchable-img img").attr("src", "/images/searchable.svg");
			if (isFieldSearchable(fieldId)) {
				removeFieldToSearchable(fieldId);
			}
			pushIsSearchableInFieldInfo(fieldId, false);
			field.isSearchable = false;
		}

		enableSaveBtn();
	});

	//  for unique icon
	$(".zc-standard-form").on("change", ' div.unique-checkbox-div .unique-checkbox ', function (evt) {
		let parentDiv = $(this).parents('.standard-filed-input');
		let fieldId = $(this).parents('.standard-filed-input').find('.field-label').attr('data');
		let field = getFieldByIdOrVirIdInPageLayoutObject(fieldId);
		if ($(this).is(":checked")) {
			//changed from un-checked to checked
			//user trying to set field as unique
			$(parentDiv).find(".custom-unique-img").css("display", "block");
			$(parentDiv).find(".custom-unique-img img").attr("src", "/images/markuniq.svg");

			pushIsUniqueInFieldInfo(fieldId, true);
			field.isUnique = true;

		} else {
			$(parentDiv).find(".custom-unique-img").css("display", "none");
			$(parentDiv).find(".custom-unique-img img").attr("src", "/images/markuniq.svg");
			pushIsUniqueInFieldInfo(fieldId, false);
			field.isUnique = false;

		}
		enableSaveBtn();
	});

	// Edit Property Btn CLick
	$(".zc-standard-form").on("click", 'div.zc-standard-dottedbox div.zc-standard-boxfiled div.standard-filed-input div.btnsubmenu a.editpropertiesclick1', function (evt) {
		$('body').addClass('hidden-scroll');
		$("#EditProperties1").addClass('open-it')

		let fieldId = $(this).parents('.standard-filed-input').find('.field-label').attr('data');
		fieldIdGlobal = fieldId;
		editProperty(fieldId);
		let field = getFieldByIdOrVirIdInPageLayoutObject(fieldId);
		$("#edit-field-type-input").val(field.fieldConf.type);

		fetchFieldsOrNot = false;
		$('#EditProperties1 .add-field-source-module-list')[0].sumo.unSelectAll();
		let sourceFieldDropdown = $('#EditProperties1 .add-field-source-field-list');
		for (let i = sourceFieldDropdown.find('option').length; i >= 1; i--) {
			sourceFieldDropdown[0].sumo.remove(i - 1);
		}
		sourceFieldDropdown[0].sumo.add(-1, "None", 0);
		sourceFieldDropdown[0].sumo.selectItem(0);

		fetchFieldsOrNot = true;
		if (field['sourceModuleId'] != undefined && field['sourceModuleId'] != null && field['sourceModuleId'] != '') {
			$('#EditProperties1 .add-field-source-module-list')[0].sumo.unSelectAll();
			sourceFieldDropdown[0].sumo.unSelectAll();
			$('#EditProperties1 .add-field-source-module-list')[0].sumo.selectItem("" + field.sourceModuleId);
			let isMultipleEntriesChecked = $(this).parents('#EditProperties1').find('#field-prop-array-chkbx').is(":checked");
			populateSourceFieldsDropdownByModuleIdAndFieldType(field.sourceModuleId, sourceFieldDropdown, field.sourceFieldId, field.fieldConf.type, isMultipleEntriesChecked);
		}
	});



	$('#EditProperties1 .closepop').on('click', function () {
		$("#EditProperties1").removeClass('open-it');
	});

	// Edit Property Update Btn CLick
	$('#EditProperties1 .zc-btn-primary').on('click', function () {
		updateFieldProperty(fieldIdGlobal);
		enableSaveBtn();
	});

	//Edit Property Popup: Field Label Text box
	$('#field-prop-label').on('blur', function () {

		let fieldLabelInpBx = $('#field-prop-label');
		let fieldLabel = fieldLabelInpBx.val();
		let fieldId = fieldLabelInpBx.attr('data-id');
		isValidFieldLabel($('#field-prop-label'), fieldId, fieldLabel);
	});

	//Edit Property Popup: Field Input Text box(MaxDigits/length etc)
	$('.field-prop-input-box input.form-control').on('blur', function () {

		isValidFieldPropertyData($('#field-prop-label').attr('data-type'));
	});

	// Save data
	$('.save-btn').on('click', function () {

		reCalculateTheFieldPositions();
		reCalculateTheSectionPositions();

		// TODO create mappingsInfo object 
		let mappingsInfo = [];
		for (let index = 0; index < fieldInfo.length; index++) {
			let field = fieldInfo[index];
			let fieldIdOrVirtualId = field.id != null ? field.id : field.virtualId;
			let sectionIdOrVirtualId = field.sectionId != null ? field.sectionId : getSectionIdByFieldId(fieldIdOrVirtualId);

			let section = getSectionByIdOrVirIdInSectionInfo(sectionIdOrVirtualId);
			if (section?.sectionConf?.isMultipleEntriesAllowed) {
				field.isUnique = false;
			};


			let obj = {};
			obj['virtualFieldId'] = fieldIdOrVirtualId;
			obj['virtualSectionId'] = sectionIdOrVirtualId;
			obj['layoutId'] = selectedLayoutId;
			obj['isMandatory'] = field.isMandatory;
			obj['isSearchable'] = field.isSearchable;
			obj['type'] = 'general';

			if (field.opType != "delete") {
				obj['position'] = field.position != null ? field.position : getFieldPositionInPageLayoutData(fieldIdOrVirtualId);
			}

			let mappingIndex = indexOfMapping(obj);

			if (mappingIndex != -1) {
				mappingsInfo[mappingIndex] = obj;
			} else {
				mappingsInfo.push(obj);
			}
		}



		function indexOfMapping(obj) {
			for (let index = 0; index < mappingsInfo.length; index++) {

				let o = mappingsInfo[index];
				if (
					o.isMandatory == obj.isMandatory &&
					o.isSearchable == obj.isSearchable &&
					o.layoutId == obj.layoutId &&
					o.type == obj.type &&
					o.virtualFieldId == obj.virtualFieldId &&
					o.virtualSectionId == obj.virtualSectionId
				) {
					return index;
				}

			}
			return -1;

		}

		let requestObj = {
			"sectionInfo": sectionInfo,
			"fieldInfo": fieldInfo,
			"mappingsInfo": mappingsInfo,
			"modulesInfo": modulesInfo
		};

		if (layoutInfo) {
			requestObj.layoutInfo = layoutInfo;
		}

		if (sectionInfo.length) {
			for (const section of sectionInfo) {
				if (section.opType == 'create' && !section.fields.length) {
					crm.showErrorMsg("Empty section cannot be saved");
					return;
				}
			}
		}

		let updatePageLayoutURL = mappings.MODULE_PAGE_LAYOUTS_BY_ID
			.replace("{moduleId}", selectedModuleId)
			.replace("{layoutId}", selectedLayoutId);

		if (isTemplateLayout) {
			updatePageLayoutURL = mappings.DRAFT_MODULE_PAGE_LAYOUTS_BY_ID
				.replace("{moduleId}", selectedModuleId)
				.replace("{layoutId}", selectedLayoutId);
		}

		//Save the page layout object
		$.ajax({
			url: updatePageLayoutURL,
			type: "PUT",
			contentType: "application/json",
			data: JSON.stringify(requestObj),
		})
			.success(function (result) {
				crm.showSuccessMsg("Form Updated Successfully!");
				setTimeout(function () {
					let currentUrl = window.location.href;
					if (currentUrl.includes("/templates")) {
						window.location.href = "/templates/" + templateId + "/modules";
					} else {
						window.location.href =
							"/settings/module/" + selectedModuleId + "/layouts";
					}
				}, 4000);
			})
			.error(function () {
				crm.showErrorMsg("Some error occured! Please refresh!");
			});
	});

	$('.zc-standard-form').on({
		mouseenter: function () {
			changeSectionDeleteBtnState($(this));
		}
	}, ".zc-standard-dottedbox");

	$(document).on('change', '#addNewFieldProperty .add-field-source-module-list', function () {
		if (fetchFieldsOrNot) {
			let selectedSourceModuleId = $(this).val();
			let sourceFieldDropdown = $(this).parents('.zc-sourcemodule').find('.add-field-source-field-list');
			if (selectedSourceModuleId == -1) {
				for (let i = sourceFieldDropdown.find('option').length; i >= 1; i--) {
					sourceFieldDropdown[0].sumo.remove(i - 1);
				}
				sourceFieldDropdown[0].sumo.add(-1, "None", 0);
				sourceFieldDropdown[0].sumo.selectItem(0);
				return;
			}
			let fieldType = $('#new-field-type-input').val();
			let isMultipleEntriesChecked = $(this).parents('#addNewFieldProperty').find('#add-new-field-prop-array-chkbx').is(":checked");
			populateSourceFieldsDropdownByModuleIdAndFieldType(selectedSourceModuleId, sourceFieldDropdown, -1, fieldType, isMultipleEntriesChecked);
		}
	});

	$(document).on('change', '#EditProperties1 .add-field-source-module-list', function () {
		if (fetchFieldsOrNot) {
			let selectedSourceModuleId = $(this).val();
			let sourceFieldDropdown = $(this).parents('.zc-sourcemodule').find('.add-field-source-field-list');
			if (selectedSourceModuleId == -1) {
				for (let i = sourceFieldDropdown.find('option').length; i >= 1; i--) {
					sourceFieldDropdown[0].sumo.remove(i - 1);
				}
				sourceFieldDropdown[0].sumo.add(-1, "None", 0);
				sourceFieldDropdown[0].sumo.selectItem(0);
				return;
			}
			let fieldType = $('#edit-field-type-input').val();
			let isMultipleEntriesChecked = $(this).parents('#EditProperties1').find('#field-prop-array-chkbx').is(":checked");
			populateSourceFieldsDropdownByModuleIdAndFieldType(selectedSourceModuleId, sourceFieldDropdown, -1, fieldType, isMultipleEntriesChecked);
		}
	});

	$("#add-new-field-prop-array-chkbx").on('change', handleCheckboxChange);
	// normal section edit
	$("#RenameSectionModel .allowcheckclk input").on('change', handleCheckboxChange);
	// normal secction new
	$("#newSectionModel .allowcheckclk input.section-array-option").on('change', handleCheckboxChange);

	$("#EditLayoutModel .allowcheckclk input#field-prop-array-chkbx").on('change', handleCheckboxChange);

	// module section new
	$("#addNewModuleInLayout .allowcheckclk input").on('change', handleCheckboxChange);
	// module section edit
	$("#renameModuleInLayout .allowcheckclk input").on('change', handleCheckboxChange);

	// unregistering draggable events
	$('#searchable-field-list li').draggable("destroy");

});

// This function receives : div.zc-standard-dottedbox as paramater
// And it enables/disables the section delete btn
function changeSectionDeleteBtnState(zcStandardDottedboxDiv) {
	let mandFieldCount = zcStandardDottedboxDiv.find(".zc-mandatory:checked").length;
	if (mandFieldCount > 0) {
		zcStandardDottedboxDiv.find('a.zc-btn-delete').addClass('dissaledbtn').addClass('disabled');
		zcStandardDottedboxDiv.find('span.vector-tootip').removeClass('d-none');
	} else {
		zcStandardDottedboxDiv.find('a.zc-btn-delete').removeClass('dissaledbtn').removeClass('disabled');
		zcStandardDottedboxDiv.find('span.vector-tootip').addClass('d-none');
	}
}

function addNewField(sectionId, fieldId, fieldLabel, fieldType, mappingSourceModuleId, mappingSourceFieldId) {

	let permissions = {
		rw: pageLayoutData.layout.sharedToRoles,
		r: [],
		h: []
	};

	let isMandatory = $("#add-new-field-prop-mand-chkbx").is(":checked");
	let isUnique = $("#add-new-field-prop-unique-chkbx").is(":checked");
	let isSearchable = $("#add-new-field-prop-search-chkbx").is(":checked");
	let isMultipleEntriesAllowed = $("#add-new-field-prop-array-chkbx").is(":checked");

	if (isMultipleEntriesAllowed) {
		$(`#checkbox13-${fieldId}`).closest('li').addClass('d-none');
	}

	if (isSearchable) {
		addFieldToSearchable(fieldType, fieldId, fieldLabel);
	}

	let fieldConf = {};

	//Field Confs based on type
	switch (fieldType) {
		case "single_line":
		case "multi_line":
		case "url": {
			let maxLength = $("#addNewFieldProperty .field-prop-input-box").find("input").val();
			let maxEntriesAllowed = +$("#addNewFieldProperty .entriesallowedpt").find("input").val();;

			maxLength = parseInt(maxLength);
			fieldConf = {
				type: fieldType,
				maxLength: maxLength,
				isMultipleEntriesAllowed: isMultipleEntriesAllowed,
				maxEntriesAllowed: maxEntriesAllowed
			};
			break;
		}

		case "integer": {
			let maxDigits = $("#addNewFieldProperty .field-prop-input-box").find("input").val();
			maxDigits = parseInt(maxDigits);
			let maxEntriesAllowed = +$("#addNewFieldProperty .entriesallowedpt").find("input").val();


			fieldConf = {
				type: fieldType,
				maxDigits: maxDigits,
				isMultipleEntriesAllowed: isMultipleEntriesAllowed,
				maxEntriesAllowed: maxEntriesAllowed
			};
			break;
		}

		case "decimal":
		case "currency": {
			let maxDigits = parseInt($("#addNewFieldProperty .field-prop-input-box").find("input").val());
			let decimalPlaces = parseInt($("#addNewFieldProperty .field-prop-drop-down select").val());
			let maxEntriesAllowed = +$("#addNewFieldProperty .entriesallowedpt").find("input").val();

			fieldConf = {
				type: fieldType,
				maxDigits: maxDigits,
				noOfDecimalPlaces: decimalPlaces,
				isMultipleEntriesAllowed: isMultipleEntriesAllowed,
				maxEntriesAllowed: maxEntriesAllowed
			}

			break;
		}

		case "pick_list":
		case "multi_select": {
			let optionsDiv = $("#addNewFieldProperty .pick-list-options input");
			let listOfOptions = [];

			for (let i = 0; i < optionsDiv.length; i++) {
				listOfOptions.push($(optionsDiv[i]).val());
			}

			fieldConf = {
				type: fieldType,
				listOfOptions: listOfOptions,
			};

			break;
		}
		case "email":
		case "percent":
		case "mobile":
		case "date":
		case "date_time": {
			let maxEntriesAllowed = +$("#addNewFieldProperty .entriesallowedpt").find("input").val();

			fieldConf = {
				type: fieldType,
				isMultipleEntriesAllowed: isMultipleEntriesAllowed,
				maxEntriesAllowed: maxEntriesAllowed
			};
			break;
		}
		case "checkbox": {
			fieldConf = {
				type: fieldType
			};
			break;
		}
		case "file_upload": {
			let fileExtensionDropdown = $("#addNewFieldProperty .file-upload-extension-dropdown .custom-new-select");
			let maxEntriesAllowed = +$("#addNewFieldProperty .entriesallowedpt").find("input").val();

			let maxSize = $("#addNewFieldProperty .max-file-size-input").val().trim();
			let maxSizeUnit = $("#addNewFieldProperty .max-file-size-unit").val();
			let maxFileSize = { size: maxSize, unit: maxSizeUnit };
			if (maxSize == "") {
				maxFileSize = { size: 30, unit: "MB" };
			}

			let minSize = $("#addNewFieldProperty .min-file-size-input").val().trim();
			let minSizeUnit = $("#addNewFieldProperty .min-file-size-unit").val();
			let minFileSize = { size: minSize, unit: minSizeUnit };
			if (minSize == "") {
				minFileSize = { size: 0, unit: "KB" };
			}

			fieldConf = {
				type: fieldType,
				'allowedExtension': fileExtensionDropdown.val(),
				'minSize': minFileSize,
				'maxSize': maxFileSize,
				isMultipleEntriesAllowed: isMultipleEntriesAllowed,
				maxEntriesAllowed: maxEntriesAllowed
			};

			break;
		}
	}

	let sectionElement = $($('.section-label[data-id="' + sectionId + '"]')).parents('.zc-standard-dottedbox');

	if (isMultipleEntriesAllowed) {
		reArrangeArrayFields(sectionElement, fieldLabel);
		getFieldInputBox(fieldId, fieldType, 'Array field');
	}

	let newFieldPosition = findPositionOfFieldInSection(sectionElement, fieldLabel);

	let newFieldObj = {
		virtualId: fieldId,
		opType: "create",
		position: newFieldPosition,
		moduleId: selectedModuleId,
		label: fieldLabel,
		sectionId: sectionId,
		fieldConf: fieldConf,
		permissions: permissions,
		isMandatory: isMandatory,
		isSearchable: isSearchable,
		isUnique: isUnique,
		isDeleted: false
	};
	if (mappingSourceModuleId != -1 && mappingSourceFieldId != -1) {
		newFieldObj['sourceModuleId'] = parseInt(mappingSourceModuleId);
		newFieldObj['sourceFieldId'] = parseInt(mappingSourceFieldId);
	}

	$('#new-field-type-input').val('');

	fieldInfo.push(newFieldObj);
	let sections = pageLayoutData.layout.sections;
	let sectionFields;
	for (let i = 0; i < sections.length; i++) {
		if (sections[i].id == sectionId || sections[i].virtualId == sectionId) {
			sectionFields = sections[i].fields;
			break;
		}
	}
	sectionFields.push(newFieldObj);

	$('.field-label[data=' + fieldId + ']').parent().find('.zc-mandatory').prop('checked', isMandatory).trigger('change');
	$('.field-label[data=' + fieldId + ']').parent().find('.search-checkbox').prop('checked', isSearchable).trigger('change');
	$('.field-label[data=' + fieldId + ']').parent().find('.unique-checkbox').prop('checked', isUnique).trigger('change');

	reCalculateTheFieldPositions();
}

function reArrangeArrayFields(sectionElement, fieldLabel) {

	let oddPositionListElem = $($(sectionElement.find('.zc-standard-boxfiled .zc-standard-filed')))[0];
	let evenPositionListElem = $($(sectionElement.find('.zc-standard-boxfiled .zc-standard-filed')))[1];

	let oddListUL = $(oddPositionListElem).find('.drag-list');
	let evenListUL = $(evenPositionListElem).find('.drag-list');

	let arrayFieldInEvenLIList = $(evenListUL).find('li.field-item');
	let arrayFieldInOddLIList = $(oddListUL).find('li.field-item');

	for (let i = 0; i < arrayFieldInEvenLIList.length; i++) {
		let arrayFieldLabel = $(arrayFieldInEvenLIList[i]).find('.field-label').val();
		if (arrayFieldLabel == fieldLabel) {
			let emptyDummyDiv = $('#unused-field-clonable').clone().css('visibility', 'hidden');
			$(oddListUL).append((arrayFieldInEvenLIList[i]));
			$(evenListUL).append(emptyDummyDiv);
		}
	}

	for (let i = 0; i < arrayFieldInOddLIList.length; i++) {
		let arrayFieldLabel = $(arrayFieldInOddLIList[i]).find('.field-label').val();
		if (arrayFieldLabel == fieldLabel) {
			let emptyDummyDiv = $('unused-field-clonable').clone().css('visibility', 'hidden');
			const clonedElement = $(arrayFieldInOddLIList[i]).clone();
			let index = $(arrayFieldLabel).closest('li').index() + 1;
			let in2 = evenListUL.find("li").eq(index);
			emptyDummyDiv.insertBefore(in2);
			// $(evenListUL).append(clonedElement);
		}
	}

}

function findPositionOfFieldInSection(sectionElement, fieldLabel) {
	let oddPositionList = $($(sectionElement.find('.zc-standard-boxfiled .zc-standard-filed')))[0];
	let evenPositionList = $($(sectionElement.find('.zc-standard-boxfiled .zc-standard-filed')))[1];

	for (let i = 0; i < $(oddPositionList).find('li .field-label').length; i++) {
		if ($($(oddPositionList).find('li .field-label')[i]).val() == fieldLabel) {
			return ((i * 2) + 1);
		}
	}

	for (let i = 0; i < $(evenPositionList).find('li .field-label').length; i++) {
		if ($($(evenPositionList).find('li .field-label')[i]).val() == fieldLabel) {
			return ((i * 2) + 2);
		}
	}
}

//find current section position on display
function findSectionPosition(sectionLabel) {
	let sectionsList = $('.section-label').filter(":visible");
	let position = -1;
	$.each(sectionsList, function (index, value) {
		if ($(value).text() === sectionLabel) {
			position = index + 1;
		}
	});
	return position;
}

//Disable save btn
function disableSaveBtn() {
	$('.save-btn').addClass('disabled');
}

//enable save btn
function enableSaveBtn() {
	// $('.save-btn').removeClass('disabled');
}

// function disableFieldSaveButton(){
// 	$("#addNewFieldProperty button.zc-btn-primary").addClass('disabled');
// }

// function enableFieldSaveButton(){
// 	$("#addNewFieldProperty button.zc-btn-primary").removeClass('disabled');
// }

function setFieldPermission(fieldId) {

	let field = getFieldByIdOrVirIdInPageLayoutObject(fieldId);
	// For rw
	let rwPermissions = field.permissions.rw;
	if (rwPermissions != undefined && rwPermissions != null) {
		for (let i = 0; i < rwPermissions.length; i++) {
			let str = "rw-" + rwPermissions[i];
			$("#" + str).prop("checked", true);
		}
	}

	//for r
	let rPermissions = field.permissions.r;
	if (rPermissions != undefined && rPermissions != null) {
		for (let i = 0; i < rPermissions.length; i++) {
			let str = "r-" + rPermissions[i];
			$("#" + str).prop("checked", true);
		}
	}

	//for h
	let hPermissions = field.permissions.h;
	if (hPermissions != undefined && hPermissions != null) {
		for (let i = 0; i < hPermissions.length; i++) {
			let str = "h-" + hPermissions[i];
			$("#" + str).prop("checked", true);
		}
	}
}

function updateFieldPermissions() {
	let trList = $('#setPermissionModel .hovertable tbody tr');

	let permissions = { rw: [], r: [], h: [] };
	// ignoring 1st tr as it has headers
	for (let i = 1; i < trList.length; i++) {
		let tdList = $(trList[i]).find('.zc-radio-td');

		for (let j = 0; j < tdList.length; j++) {
			let inputBox = $(tdList[j]).find('input');

			if ($(inputBox).is(':checked')) {
				let id = $(inputBox).attr('id');
				let tempArr = id.split('-');
				let permissionType = tempArr[0];

				if (permissionType == 'rw') {
					permissions.rw.push(+tempArr[1]);
				} else if (permissionType == 'r') {
					permissions.r.push(+tempArr[1]);
				} else if (permissionType == 'h') {
					permissions.h.push(+tempArr[1]);
				}
			}
		}
	}
	let field = getFieldByIdOrVirIdInPageLayoutObject(fieldIdGlobal);
	field.permissions = permissions;

	pushPermissionsInFieldInfo(fieldIdGlobal, permissions);
}

function editLayoutValidator(isLayoutActive) {
	let selectedRoles = $("#edit-layout-details-roles").val();

	if (isValidNewLayoutName) {
		$('#EditLayoutModel span.error-text').addClass('d-none');
		$('#EditLayoutModel span.error-text').parents('div.form-group').removeClass('error-msg');
	} else {
		$('#EditLayoutModel span.error-text').removeClass('d-none');
		$('#EditLayoutModel span.error-text').parents('div.form-group').addClass('error-msg');
	}

	if (selectedRoles == null) {
		$("#edit-layout-permissions-validation").removeClass("show-or-hide");
	} else {
		$("#edit-layout-permissions-validation").addClass("show-or-hide");
	}

	if (isValidNewLayoutName && selectedRoles != null) {

		let description = $("#comment").val();
		let label = $("#edit-layout-label-value").val();
		let sharedToRoles = [];

		for (let i = 0; i < selectedRoles.length; i++) {
			sharedToRoles.push(parseInt(selectedRoles[i]));
		}

		// Updating the page layout object
		pageLayoutData.layout.label = label;
		pageLayoutData.layout.description = description;
		pageLayoutData.layout.sharedToRoles = sharedToRoles;

		$('#layout-label').html(label);

		if (typeof layoutInfo === "undefined") {
			layoutInfo = {};
		}

		layoutInfo.id = selectedLayoutId;
		layoutInfo.label = label;
		layoutInfo.description = description;
		layoutInfo.sharedToRoles = sharedToRoles;

		$('#EditLayoutModel').removeClass('open-it');

		enableSaveBtn();
	}
}

function editProperty(fieldId) {

	let field = getFieldByIdOrVirIdInPageLayoutObject(fieldId);
	let fieldInpBx = $('#field-prop-label');
	fieldInpBx.val(field.label);
	fieldInpBx.attr('data-id', fieldId);
	fieldInpBx.attr('data-type', field.fieldConf.type);

	let fieldType = field.fieldConf.type;

	let icon = getIconForFieldType(fieldType, false);

	$('.zc-popup-title').find('img').attr('src', icon);

	if ($('#checkbox12-' + fieldId).is(':checked')) {
		$('#field-prop-mand-chkbx').prop('checked', true);
	} else {
		$('#field-prop-mand-chkbx').prop('checked', false);
	}

	if ($('#checkbox14-' + fieldId).is(':checked')) {
		$('#field-prop-search-chkbx').prop('checked', true);
	} else {
		$('#field-prop-search-chkbx').prop('checked', false);
	}

	if ($('#checkbox13-' + fieldId).is(':checked')) {
		$('#field-prop-unique-chkbx').prop('checked', true);
	} else {
		$('#field-prop-unique-chkbx').prop('checked', false);
	}

	setupFieldPropertyEditPopUp(field);
}

function updateFieldProperty(fieldId) {
	//fieldId : Id or virtual Id for that field
	let field = getFieldByIdOrVirIdInPageLayoutObject(fieldId);
	let prevStateOfField = getPreviousStateOfFieldByIdOrVirIdInPageLayoutObject(fieldId);
	let fieldType = field.fieldConf.type;
	let moduleId = field.moduleId;
	let fieldIndex = getFieldObjPositionInFieldInfo(fieldId);
	let isMultipleEntriesAllowed = $("#field-prop-array-chkbx").is(":checked");

	if (isMultipleEntriesAllowed) {
		$(`#checkbox13-${fieldId}`).closest('li').addClass('d-none');
	} else {
		$(`#checkbox13-${fieldId}`).closest('li').removeClass('d-none');
	}


	let sourceFieldId = $('#EditProperties1').find('.add-field-source-field-list').val();
	let sourceModuleId = $('#EditProperties1').find('.add-field-source-module-list').val();
	if (sourceFieldId != -1) {
		field['sourceFieldId'] = parseInt(sourceFieldId);
	} else {
		field['sourceFieldId'] = undefined;
	}
	if (sourceModuleId != -1) {
		field['sourceModuleId'] = parseInt(sourceModuleId);
	} else {
		field['sourceModuleId'] = undefined;
	}

	let isValidData = false;

	let fieldObj = {};
	if (fieldIndex == -1) {

		fieldObj = field;
		fieldObj.opType = 'update';
		fieldObj['virtualId'] = field.virtualId;
		fieldInfo.push(fieldObj);
	} else {
		fieldObj = fieldInfo[fieldIndex];
	}

	//Field Label Checks and updates
	let fieldLabel = $('#field-prop-label').val();
	let searchId = '.field-label[data="' + fieldId + '"]';

	if (isValidFieldLabel($('#field-prop-label'), fieldId, fieldLabel) && isValidFieldPropertyData(fieldType)) {

		isValidData = true;
		//Field Label
		if (field.label != fieldLabel) {
			//Set Field Label If updated
			$(searchId).val(fieldLabel);
			field.label = fieldLabel;
			fieldObj.label = fieldLabel;
		}

		//Field Confs based on type
		switch (fieldType) {
			case 'single_line':
			case 'multi_line':
			case 'url': {
				let maxLength = $('#EditProperties1 .field-prop-input-box').find('input').val();

				maxLength = parseInt(maxLength);
				if (field.fieldConf.maxLength != maxLength) {

					//Change pageLayoutInfo obj
					field.fieldConf.maxLength = maxLength;

					fieldObj.fieldConf = {
						'type': fieldType,
						'maxLength': maxLength
					}
				};

				let maxEntriesAllowed = +$("#addNewFieldProperty .entriesallowedpt").find("input").val();;
				if (maxEntriesAllowed < 1 && prevStateOfField?.fieldConf.maxEntriesAllowed > 0) {
					maxEntriesAllowed = prevStateOfField.fieldConf.maxEntriesAllowed;
				}
				if (!fieldObj?.fieldConf) {
					fieldObj.fieldConf = {};
				}
				fieldObj.fieldConf.isMultipleEntriesAllowed = isMultipleEntriesAllowed;
				fieldObj.fieldConf.maxEntriesAllowed = maxEntriesAllowed

				if (crm.isNotEmpty(prevStateOfField) && prevStateOfField.fieldConf?.isMultipleEntriesAllowed) {
					let oldMaxEntries = prevStateOfField.fieldConf.maxEntriesAllowed;
					let newMaxEntries = +$('#EditProperties1 .entriesallowedpt input.form-control').val();

					if (isNaN(newMaxEntries)) {
						isValidData = false;
						$('.entriesallowedpt .invalid-max-entries').removeClass('d-none').text(`Enter valid number`);
						$('#EditProperties1 .entriesallowedpt').removeClass('d-none').find('.form-group.upper-group').addClass('error-msg');

					} else if (newMaxEntries > MAX_ARRAY_ENTRIES_ALLOWED) {
						isValidData = false;
						$('.entriesallowedpt .invalid-max-entries').removeClass('d-none').text(`Maximum limit exceeds`);
						$('#EditProperties1 .entriesallowedpt').removeClass('d-none').find('.form-group.upper-group').addClass('error-msg');

					} else {
						if (newMaxEntries > oldMaxEntries) {
							field.fieldConf.maxEntriesAllowed = newMaxEntries;
						}
						if (newMaxEntries < oldMaxEntries) {
							isValidData = false;
							$('.entriesallowedpt .invalid-max-entries').removeClass('d-none').text(`is smaller than ${oldMaxEntries}`);
							$('#EditProperties1 .entriesallowedpt').removeClass('d-none').find('.form-group.upper-group').addClass('error-msg');
						}
					}
				} else if (crm.isNotEmpty(field) && field?.fieldConf?.isMultipleEntriesAllowed) {
					let newValue = +$('#EditProperties1 .entriesallowedpt input.form-control').val();
					if (isNaN(newValue)) {
						isValidData = false;
						$('.entriesallowedpt .invalid-max-entries').removeClass('d-none').text(`Enter valid number`);
						$('#EditProperties1 .entriesallowedpt').removeClass('d-none').find('.form-group.upper-group').addClass('error-msg');
					} else if (newValue > MAX_ARRAY_ENTRIES_ALLOWED) {
						isValidData = false;
						$('.entriesallowedpt .invalid-max-entries').removeClass('d-none').text(`Maximum limit exceeds`);
						$('#EditProperties1 .entriesallowedpt').removeClass('d-none').find('.form-group.upper-group').addClass('error-msg');
					} else {
						field.fieldConf.maxEntriesAllowed = newValue;
					}
				}
				break;
			}

			case 'integer': {
				let maxDigits = $('#EditProperties1 .field-prop-input-box').find('input').val();

				maxDigits = parseInt(maxDigits);

				fieldObj.fieldConf = {
					'type': fieldType,
					'maxDigits': maxDigits
				}
				if (field.fieldConf.maxDigits != maxDigits) {

					//Change pageLayoutInfo obj
					field.fieldConf.maxDigits = maxDigits;

					fieldObj.fieldConf.maxDigits = maxDigits;
				}

				let maxEntriesAllowed = +$("#addNewFieldProperty .entriesallowedpt").find("input").val();;
				if (maxEntriesAllowed < 1 && prevStateOfField?.fieldConf.maxEntriesAllowed > 0) {
					maxEntriesAllowed = prevStateOfField.fieldConf.maxEntriesAllowed;
				}
				if (!fieldObj?.fieldConf) {
					fieldObj.fieldConf = {};
				}
				fieldObj.fieldConf.isMultipleEntriesAllowed = isMultipleEntriesAllowed;
				fieldObj.fieldConf.maxEntriesAllowed = maxEntriesAllowed

				if (crm.isNotEmpty(prevStateOfField) && prevStateOfField?.fieldConf?.isMultipleEntriesAllowed) {
					let oldMaxEntries = prevStateOfField.fieldConf.maxEntriesAllowed;
					let newMaxEntries = +$('#EditProperties1 .entriesallowedpt input.form-control').val();

					if (isNaN(newMaxEntries)) {
						isValidData = false;
						$('.entriesallowedpt .invalid-max-entries').removeClass('d-none').text(`Enter valid number`);
						$('#EditProperties1 .entriesallowedpt').removeClass('d-none').find('.form-group.upper-group').addClass('error-msg');

					} else if (newMaxEntries > MAX_ARRAY_ENTRIES_ALLOWED) {
						isValidData = false;
						$('.entriesallowedpt .invalid-max-entries').removeClass('d-none').text(`Maximum limit exceeds`);
						$('#EditProperties1 .entriesallowedpt').removeClass('d-none').find('.form-group.upper-group').addClass('error-msg');

					} else {
						if (newMaxEntries > oldMaxEntries) {
							field.fieldConf.maxEntriesAllowed = newMaxEntries;
						}
						if (newMaxEntries < oldMaxEntries) {
							isValidData = false;
							$('.entriesallowedpt .invalid-max-entries').removeClass('d-none').text(`is smaller than ${oldMaxEntries}`);
							$('#EditProperties1 .entriesallowedpt').removeClass('d-none').find('.form-group.upper-group').addClass('error-msg');
						}
					}
				} else if (crm.isNotEmpty(field) && field?.fieldConf?.isMultipleEntriesAllowed) {
					let newValue = +$('#EditProperties1 .entriesallowedpt input.form-control').val();
					if (isNaN(newValue)) {
						isValidData = false;
						$('.entriesallowedpt .invalid-max-entries').removeClass('d-none').text(`Enter valid number`);
						$('#EditProperties1 .entriesallowedpt').removeClass('d-none').find('.form-group.upper-group').addClass('error-msg');

					} else if (newValue > MAX_ARRAY_ENTRIES_ALLOWED) {
						isValidData = false;
						$('.entriesallowedpt .invalid-max-entries').removeClass('d-none').text(`Maximum limit exceeds`);
						$('#EditProperties1 .entriesallowedpt').removeClass('d-none').find('.form-group.upper-group').addClass('error-msg');

					} else {
						field.fieldConf.maxEntriesAllowed = newValue;
					}
				}
				break;
			}

			case 'decimal':
			case 'currency': {
				let maxDigits = parseInt($('#EditProperties1 .field-prop-input-box').find('input').val());
				let decimalPlaces = parseInt($('#EditProperties1 .field-prop-drop-down select').val());

				if (!fieldObj.fieldConf) {
					fieldObj.fieldConf = {
						'type': fieldType,
						'maxDigits': maxDigits,
						"noOfDecimalPlaces": decimalPlaces
					}
				}
				if (field.fieldConf.maxDigits != maxDigits) {

					//Change pageLayoutInfo obj
					field.fieldConf.maxDigits = maxDigits;
					fieldObj.fieldConf.maxDigits = maxDigits;
				}

				if (field.fieldConf.noOfDecimalPlaces != maxDigits) {

					//Change pageLayoutInfo obj
					field.fieldConf.noOfDecimalPlaces = decimalPlaces;
					fieldObj.fieldConf.noOfDecimalPlaces = decimalPlaces;
				}

				let maxEntriesAllowed = +$("#addNewFieldProperty .entriesallowedpt").find("input").val();;

				if (maxEntriesAllowed < 1 && prevStateOfField?.fieldConf.maxEntriesAllowed > 0) {
					maxEntriesAllowed = prevStateOfField.fieldConf.maxEntriesAllowed;
				}

				if (!fieldObj?.fieldConf) {
					fieldObj.fieldConf = {};
				}
				fieldObj.fieldConf.isMultipleEntriesAllowed = isMultipleEntriesAllowed;
				fieldObj.fieldConf.maxEntriesAllowed = maxEntriesAllowed


				if (crm.isNotEmpty(prevStateOfField) && prevStateOfField?.fieldConf?.isMultipleEntriesAllowed) {
					let oldMaxEntries = prevStateOfField.fieldConf.maxEntriesAllowed;
					let newMaxEntries = +$('#EditProperties1 .entriesallowedpt input.form-control').val();

					if (isNaN(newMaxEntries)) {
						isValidData = false;
						$('.entriesallowedpt .invalid-max-entries').removeClass('d-none').text(`Enter valid number`);
						$('#EditProperties1 .entriesallowedpt').removeClass('d-none').find('.form-group.upper-group').addClass('error-msg');
					} else if (newMaxEntries > MAX_ARRAY_ENTRIES_ALLOWED) {
						isValidData = false;
						$('.entriesallowedpt .invalid-max-entries').removeClass('d-none').text(`Maximum limit exceeds`);
						$('#EditProperties1 .entriesallowedpt').removeClass('d-none').find('.form-group.upper-group').addClass('error-msg');

					} else {
						if (newMaxEntries > oldMaxEntries) {
							field.fieldConf.maxEntriesAllowed = newMaxEntries;
						}
						if (newMaxEntries < oldMaxEntries) {
							isValidData = false;
							$('.entriesallowedpt .invalid-max-entries').removeClass('d-none').text(`is smaller than ${oldMaxEntries}`);
							$('#EditProperties1 .entriesallowedpt').removeClass('d-none').find('.form-group.upper-group').addClass('error-msg');
						}
					}
				} else if (crm.isNotEmpty(field) && field?.fieldConf?.isMultipleEntriesAllowed) {
					let newValue = +$('#EditProperties1 .entriesallowedpt input.form-control').val();
					if (isNaN(newValue)) {
						isValidData = false;
						$('.entriesallowedpt .invalid-max-entries').removeClass('d-none').text(`Enter valid number`);
						$('#EditProperties1 .entriesallowedpt').removeClass('d-none').find('.form-group.upper-group').addClass('error-msg');
					} else if (newValue > MAX_ARRAY_ENTRIES_ALLOWED) {
						isValidData = false;
						$('.entriesallowedpt .invalid-max-entries').removeClass('d-none').text(`Maximum limit exceeds`);
						$('#EditProperties1 .entriesallowedpt').removeClass('d-none').find('.form-group.upper-group').addClass('error-msg');

					} else {
						field.fieldConf.maxEntriesAllowed = newValue;
					}
				}
				break;
			}

			case 'pick_list':
			case 'multi_select': {

				let optionsDiv = $('#EditProperties1 .pick-list-options input');
				let listOfOptions = [];

				for (let i = 0; i < optionsDiv.length; i++) {
					listOfOptions.push($(optionsDiv[i]).val());
				}

				//Change pageLayoutInfo obj
				field.fieldConf.listOfOptions = listOfOptions;

				fieldObj.fieldConf = {
					'type': fieldType,
					'listOfOptions': listOfOptions
				}

				break;
			}
			case 'email':
			case 'percent':
			case 'mobile':
			case 'date':
			case 'date_time':
			case 'checkbox':
				// No Actions for now

				let maxEntriesAllowed = +$("#addNewFieldProperty .entriesallowedpt").find("input").val();;
				if (maxEntriesAllowed < 1 && prevStateOfField?.fieldConf.maxEntriesAllowed > 0) {
					maxEntriesAllowed = prevStateOfField.fieldConf.maxEntriesAllowed;
				}
				if (!fieldObj?.fieldConf) {
					fieldObj.fieldConf = {};
				}
				fieldObj.fieldConf.isMultipleEntriesAllowed = isMultipleEntriesAllowed;
				fieldObj.fieldConf.maxEntriesAllowed = maxEntriesAllowed

				if (crm.isNotEmpty(prevStateOfField) && prevStateOfField?.fieldConf?.isMultipleEntriesAllowed) {
					let oldMaxEntries = prevStateOfField.fieldConf.maxEntriesAllowed;
					let newMaxEntries = +$('#EditProperties1 .entriesallowedpt input.form-control').val();

					if (isNaN(newMaxEntries)) {
						isValidData = false;
						$('.entriesallowedpt .invalid-max-entries').removeClass('d-none').text(`Enter valid number`);
						$('#EditProperties1 .entriesallowedpt').removeClass('d-none').find('.form-group.upper-group').addClass('error-msg');
					} else if (newMaxEntries > MAX_ARRAY_ENTRIES_ALLOWED) {
						isValidData = false;
						$('.entriesallowedpt .invalid-max-entries').removeClass('d-none').text(`Maximum limit exceeds`);
						$('#EditProperties1 .entriesallowedpt').removeClass('d-none').find('.form-group.upper-group').addClass('error-msg');

					} else {
						if (newMaxEntries > oldMaxEntries) {
							field.fieldConf.maxEntriesAllowed = newMaxEntries;
						}
						if (newMaxEntries < oldMaxEntries) {
							isValidData = false;
							$('.entriesallowedpt .invalid-max-entries').removeClass('d-none').text(`is smaller than ${oldMaxEntries}`);
							$('#EditProperties1 .entriesallowedpt').removeClass('d-none').find('.form-group.upper-group').addClass('error-msg');
						}
					}
				} else if (crm.isNotEmpty(field) && field?.fieldConf?.isMultipleEntriesAllowed) {
					let newValue = +$('#EditProperties1 .entriesallowedpt input.form-control').val();
					if (isNaN(newValue)) {
						isValidData = false;
						$('.entriesallowedpt .invalid-max-entries').removeClass('d-none').text(`Enter valid number`);
						$('#EditProperties1 .entriesallowedpt').removeClass('d-none').find('.form-group.upper-group').addClass('error-msg');
					} else if (newValue > MAX_ARRAY_ENTRIES_ALLOWED) {
						isValidData = false;
						$('.entriesallowedpt .invalid-max-entries').removeClass('d-none').text(`Maximum limit exceeds`);
						$('#EditProperties1 .entriesallowedpt').removeClass('d-none').find('.form-group.upper-group').addClass('error-msg');

					} else {
						field.fieldConf.maxEntriesAllowed = newValue;
					}
				}
				break;
			case "file_upload": {
				let fileExtensionDropdown = $("#EditProperties1 .file-upload-extension-dropdown .custom-new-select");

				let maxSize = $("#EditProperties1 .max-file-size-input").val().trim();
				let maxSizeUnit = $("#EditProperties1 .max-file-size-unit").val();
				let maxFileSize = { size: maxSize, unit: maxSizeUnit };
				if (maxSize == "") {
					maxFileSize = {};
				}

				let minSize = $("#EditProperties1 .min-file-size-input").val().trim();
				let minSizeUnit = $("#EditProperties1 .min-file-size-unit").val();
				let minFileSize = { size: minSize, unit: minSizeUnit };
				if (minSize == "") {
					minFileSize = {};
				}

				fieldObj.fieldConf = {
					type: fieldType,
					'allowedExtension': fileExtensionDropdown.val(),
					'minSize': minFileSize,
					'maxSize': maxFileSize
				};

				let maxEntriesAllowed = +$("#addNewFieldProperty .entriesallowedpt").find("input").val();;
				if (maxEntriesAllowed < 1 && prevStateOfField?.fieldConf.maxEntriesAllowed > 0) {
					maxEntriesAllowed = prevStateOfField.fieldConf.maxEntriesAllowed;
				}
				if (!fieldObj?.fieldConf) {
					fieldObj.fieldConf = {};
				}
				fieldObj.fieldConf.isMultipleEntriesAllowed = isMultipleEntriesAllowed;
				fieldObj.fieldConf.maxEntriesAllowed = maxEntriesAllowed;
				isValidData = checkMaxEntriesForEditCase(prevStateOfField, isValidData, field);
				break;
			}
		}
	} else {
		//  execution will stop because properties are invalild
		return;
	}

	//Field is mandatory Checks and updates
	let isMandatory = $('#field-prop-mand-chkbx').is(':checked');

	if (isMandatory != field.isMandatory) {
		field.isMandatory = isMandatory;
		if (fieldIndex != -1) {
			fieldInfo[fieldIndex].isMandatory = isMandatory;
		} else {
			fieldObj.isMandatory = isMandatory;
		}
		$(searchId).parent().find('.zc-mandatory').prop('checked', isMandatory).trigger('change');
	}

	//Field is searchable Checks and updates
	let isSearchable = $('#field-prop-search-chkbx').is(':checked');

	if (field.isSearchable != isSearchable) {
		field.isSearchable = isSearchable;

		if (fieldIndex != -1) {
			fieldInfo[fieldIndex].isSearchable = isSearchable;
		} else {
			fieldObj.isSearchable = isSearchable;
		}
		$(searchId).parent().find('.search-checkbox').prop('checked', isSearchable);
	}

	if (!isSearchable) {
		$(searchId).parent().find('.custom-searchable-img').css('display', 'none');
	}

	if (isSearchable) {
		$(searchId).parent().find('.custom-searchable-img').css('display', 'block');
		addFieldToSearchable(fieldType, fieldId, fieldLabel)
	} else {
		removeFieldToSearchable(fieldId);
	}

	if (fieldType == 'single_line' || fieldType == 'email' || fieldType == 'mobile' || fieldType == 'url') {
		let isUnique = $('#field-prop-unique-chkbx').is(':checked');

		if (!isUnique) {
			$(searchId).parent().find('.custom-unique-img').css('display', 'none');
		}

		if (isUnique) {
			$(searchId).parent().find('.custom-unique-img').css('display', 'block');
		}

	}

	//Field is unique Checks and updates
	if (fieldType == 'single_line' || fieldType == 'email' || fieldType == 'mobile' || fieldType == 'url') {

		let isUnique = $('#field-prop-unique-chkbx').is(':checked');

		if (field.isUnique != isUnique) {
			field.isUnique = isUnique;

			if (fieldIndex != -1) {
				fieldInfo[fieldIndex].isUnique = isUnique;
			} else {
				fieldObj.isUnique = isUnique;
			}
			$(searchId).parent().find('.unique-checkbox').prop('checked', isUnique);
		}
	}

	fieldIndex = getFieldObjPositionInFieldInfo(fieldId);
	fieldInfo[fieldIndex] = fieldObj;

	if (isValidData) {
		$("#EditProperties1").removeClass('open-it');
		$('.entriesallowedpt .invalid-max-entries').addClass('d-none').text('');
		$('#EditProperties1 .entriesallowedpt').addClass('d-none').find('.form-group.upper-group').removeClass('error-msg');
	}
}

function checkMaxEntriesForEditCase(prevStateOfField, isValidData, field) {
	if (crm.isNotEmpty(prevStateOfField) && prevStateOfField?.fieldConf?.isMultipleEntriesAllowed) {
		let oldMaxEntries = prevStateOfField.fieldConf.maxEntriesAllowed;
		let newMaxEntries = +$('#EditProperties1 .entriesallowedpt input.form-control').val();

		if (isNaN(newMaxEntries)) {
			isValidData = false;
			$('.entriesallowedpt .invalid-max-entries').removeClass('d-none').text(`Enter valid number`);
			$('#EditProperties1 .entriesallowedpt').removeClass('d-none').find('.form-group.upper-group').addClass('error-msg');
		} else if (newMaxEntries > MAX_ARRAY_ENTRIES_ALLOWED) {
			isValidData = false;
			$('.entriesallowedpt .invalid-max-entries').removeClass('d-none').text(`Maximum limit exceeds`);
			$('#EditProperties1 .entriesallowedpt').removeClass('d-none').find('.form-group.upper-group').addClass('error-msg');

		} else {
			if (newMaxEntries > oldMaxEntries) {
				field.fieldConf.maxEntriesAllowed = newMaxEntries;
			}
			if (newMaxEntries < oldMaxEntries) {
				isValidData = false;
				$('.entriesallowedpt .invalid-max-entries').removeClass('d-none').text(`is smaller than ${oldMaxEntries}`);
				$('#EditProperties1 .entriesallowedpt').removeClass('d-none').find('.form-group.upper-group').addClass('error-msg');
			}
		}
	} else if (crm.isNotEmpty(field) && field?.fieldConf?.isMultipleEntriesAllowed) {
		let newValue = +$('#EditProperties1 .entriesallowedpt input.form-control').val();
		if (isNaN(newValue)) {
			isValidData = false;
			$('.entriesallowedpt .invalid-max-entries').removeClass('d-none').text(`Enter valid number`);
			$('#EditProperties1 .entriesallowedpt').removeClass('d-none').find('.form-group.upper-group').addClass('error-msg');
		} else if (newValue > MAX_ARRAY_ENTRIES_ALLOWED) {
			isValidData = false;
			$('.entriesallowedpt .invalid-max-entries').removeClass('d-none').text(`Maximum limit exceeds`);
			$('#EditProperties1 .entriesallowedpt').removeClass('d-none').find('.form-group.upper-group').addClass('error-msg');

		} else {
			field.fieldConf.maxEntriesAllowed = newValue;
		}
	}
	return isValidData;
}

function checkMaxEntries() {
	let isChecked = $('#add-new-field-prop-array-chkbx').is(':checked');
	let newMaxEntries = +$('#addNewFieldProperty .entriesallowedpt input.form-control').val();
	if (isChecked) {
		if (isNaN(newMaxEntries)) {
			$('.entriesallowedpt .invalid-max-entries').removeClass('d-none').text(`Enter valid number`);
			$('#addNewFieldProperty .entriesallowedpt').removeClass('d-none').find('.form-group.upper-group').addClass('error-msg');
			return false;

		} else if (newMaxEntries > MAX_ARRAY_ENTRIES_ALLOWED) {
			$('.entriesallowedpt .invalid-max-entries').removeClass('d-none').text(`Maximum limit exceeds`);
			$('#addNewFieldProperty .entriesallowedpt').removeClass('d-none').find('.form-group.upper-group').addClass('error-msg');
			return false;
		} else {
			$('#addNewFieldProperty .entriesallowedpt').removeClass('d-none').find('.form-group.upper-group').addClass('error-msg');
			return true;
		}
	}
	return true;
}

function isValidFieldLabel(element, fieldId, fieldLabel) {

	let outerBoxElement = element.parents('.edit-and-add-popup');

	if (fieldLabel.trim() === '') {
		outerBoxElement.find('span.error-field-label').css('display', 'block');
		outerBoxElement.find('span.error-field-label').removeClass('d-none');
		outerBoxElement.find('span.error-field-label span').html('Field Label cannot be empty!');
		outerBoxElement.find('span.error-field-label').parent().addClass('error-msg');
		return false;
	}

	if (!LABEL_REGEX.test(fieldLabel)) {
		outerBoxElement.find('span.error-field-label').css('display', 'block');
		outerBoxElement.find('span.error-field-label').removeClass('d-none');
		outerBoxElement.find('span.error-field-label span').html('Invalid Field Label!');
		outerBoxElement.find('span.error-field-label').parent().addClass('error-msg');
		return false;
	}

	if (isFieldExistInModule(fieldLabel, fieldId)) {
		outerBoxElement.find('span.error-field-label').css('display', 'block');
		outerBoxElement.find('span.error-field-label').removeClass('d-none');
		outerBoxElement.find('span.error-field-label span').html('Field Label already exists.!');
		outerBoxElement.find('span.error-field-label').parent().addClass('error-msg');
		return false;
	}

	outerBoxElement.find('span.error-field-label').css('display', 'none');
	outerBoxElement.find('span.error-field-label').parent().removeClass('error-msg');
	return true;
}

function isFieldExistInModule(label, fieldId) {
	let fieldObj = getFieldByLabel(label);

	if (+fieldId === +fieldObj?.id || fieldId === fieldObj?.virtualId) {
		return;
	}

	let arr = fieldInfo.map((e) => e?.label?.toLowerCase());
	return arr.includes(label.toLowerCase()) || fieldObj?.moduleId == selectedModuleId;
}

function isValidFieldPropertyData(fieldType) {

	let isunique = $("#field-prop-unique-chkbx").is(":checked");
	let isArray = $("#field-prop-array-chkbx").is(":checked");

	if (isunique && isArray) {
		$('.unique-array-error').removeClass('d-none');
		return false
	} else {
		$('.unique-array-error').addClass('d-none');
	}


	if (fieldType == 'single_line' || fieldType == 'multi_line' || fieldType == 'url') {

		let maxLength = $('.field-prop-input-box').find('input').val();

		if (isNaN(maxLength) || (fieldType == 'single_line' && parseInt(maxLength) > MAX_LENGTH_SINGLE_LINE)
			|| (fieldType == 'multi_line' && parseInt(maxLength) > MAX_LENGTH_MULTI_LINE)
			|| (fieldType == 'url' && parseInt(maxLength) > MAX_LENGTH_URL)) {
			// Invalid input data either string/exceeds length

			$('.field-prop-input-box').find('span.error-text').css('display', 'block');
			$('.field-prop-input-box').find('div.form-group').addClass('error-msg');

			return false;
		}
	}

	if (fieldType == 'integer' || fieldType == 'decimal' || fieldType == 'currency') {

		let maxDigits = $('.field-prop-input-box').find('input').val();

		if (isNaN(maxDigits) || parseInt(maxDigits) <= 0 || (fieldType == 'integer' && parseInt(maxDigits) > MAX_DIGITS_INTEGER)
			|| (fieldType == 'decimal' && parseInt(maxDigits) > MAX_DIGITS_DECIMAL)
			|| (fieldType == 'currency' && parseInt(maxDigits) > MAX_DIGITS_CURRENCY)) {
			// Invalid input data either string/exceeds max digits

			$('.field-prop-input-box').find('span.error-text').css('display', 'block');
			$('.field-prop-input-box').find('div.form-group').addClass('error-msg');
			return false;
		}
	}

	if (fieldType == 'pick_list' || fieldType == 'multi_select') {

		let optionsDiv = $('.pick-list-options input');

		let isValid = true;

		for (let i = 0; i < optionsDiv.length; i++) {
			let value = $(optionsDiv[i]).val();

			if (value.trim() == '') {
				isValid = false;
				$(optionsDiv[i]).parent('div').addClass('error-msg');
			}
		}
		if (!isValid) {
			return isValid;
		}
	}

	if (fieldType == 'file_upload') {
		let fileExtensionDropdown = $("#EditProperties1 .file-upload-extension-dropdown .custom-new-select");
		let isValid = false;
		if (fileExtensionDropdown.val() != null && fileExtensionDropdown.val() != '') {
			$('#EditProperties1 .extension-dropdown').parents('.form-group').removeClass('error-msg');
			$('#EditProperties1 .extension-dropdown').addClass('d-none');
			isValid = true;
		} else {
			$('#EditProperties1 .extension-dropdown').parents('.form-group').addClass('error-msg');
			$('#EditProperties1 .extension-dropdown').removeClass('d-none');
		}
		let maxSize = $("#EditProperties1 .max-file-size-input").val().trim();
		let maxSizeUnit = $("#EditProperties1 .max-file-size-unit").val();
		if ((maxSizeUnit == "MB" && maxSize > 30) || (maxSizeUnit == "KB" && maxSize > 30000)) {
			crm.showErrorMsg("Max file size can be upto 30MB only.");
			isValid = false;
		}

		let minSize = $("#EditProperties1 .min-file-size-input").val().trim();
		let minSizeUnit = $("#EditProperties1 .min-file-size-unit").val();
		if ((minSizeUnit == "MB" && minSize > 30) || (minSizeUnit == "KB" && minSize > 30000)) {
			crm.showErrorMsg("Minimum file size cannot be greater than 30MB.");
			isValid = false;
		}
		if (minSize < 0 || maxSize < 0) {
			crm.showErrorMsg("File size cannot be negative");
			isValid = false;
		}
		if ((minSize >= maxSize) && (maxSizeUnit == minSizeUnit)) {
			crm.showErrorMsg("Minimum file size cannot be greater than maximum file size.");
			isValid = false;
		}
		return isValid;
	}
	//valid input
	$('.field-prop-input-box').find('span.error-text').css('display', 'none');
	$('.field-prop-input-box').find('div.form-group').removeClass('error-msg');;

	return true;
}

function getOptionRowForPickList(value) {
	if (value == undefined) {
		value = '';
	}

	return '<div class="mobile-fields pick-list-options"><div class="form-group upper-group not-mid">' +
		'<input class="form-control" type="text" value="' + value + '"><span class="zc-dote"><img src="/images/drag-dot.svg" alt=""/> ' +
		'</span> </div> <div class="form-group form-group-remove vectortooltiphover"><a href="javascript:void(0);">' +
		'<i class="zc-icon-48"></i></a><span class="vector-tootip">Delete</span></div></div>';
}

function getFieldByIdOrVirIdInPageLayoutObject(fieldId) {
	for (let sectionPosition = 0; sectionPosition < pageLayoutData.layout.sections.length; sectionPosition++) {
		let section = pageLayoutData.layout.sections[sectionPosition];
		for (let fieldPosition = 0; fieldPosition < section.fields.length; fieldPosition++) {
			let field = section.fields[fieldPosition];
			if (field.id == fieldId || field.virtualId == fieldId) {
				return field;
			}
		}
	}

	for (let index = 0; index < pageLayoutData.unsedFields.length; index++) {
		const element = pageLayoutData.unsedFields[index];
		if (element.id == fieldId) {
			return element;
		}

	}
}

function getPreviousStateOfFieldByIdOrVirIdInPageLayoutObject(fieldId) {
	for (let sectionPosition = 0; sectionPosition < previousStateOfPageLayoutData.layout.sections.length; sectionPosition++) {
		let section = previousStateOfPageLayoutData.layout.sections[sectionPosition];
		for (let fieldPosition = 0; fieldPosition < section.fields.length; fieldPosition++) {
			let field = section.fields[fieldPosition];
			if (field.id == fieldId || field.virtualId == fieldId) {
				return field;
			}
		}
	}
}

function getSectionByIdOrVirIdInSectionInfo(sectionId) {

	for (const section of pageLayoutData.layout.sections) {
		if (section.id == sectionId || section.virtualId == sectionId) {
			return section;
		}
	}
}
function getPreviousStateOfSectionByIdOrVirIdInSectionInfo(sectionId) {

	for (const section of previousStateOfPageLayoutData.layout.sections) {
		if (section.id == sectionId || section.virtualId == sectionId) {
			return section;
		}
	}
}

function getFieldByLabel(fieldLabel) {
	for (let sectionIndex = 0; sectionIndex < pageLayoutData.layout.sections.length; sectionIndex++) {
		let section = pageLayoutData.layout.sections[sectionIndex];
		for (let fieldIndex = 0; fieldIndex < section.fields.length; fieldIndex++) {
			let field = section.fields[fieldIndex];
			if (field.label == fieldLabel) {
				return field;
			}
		}
	}
}

function getIconForFieldType(fieldType, isMandatory) {

	let iconName = '';
	if (fieldType == 'single_line') {
		iconName = 'single-line'
	} else if (fieldType == 'multi_line') {
		iconName = 'multi-line'
	} else if (fieldType == 'email') {
		iconName = 'email'
	} else if (fieldType == 'mobile') {
		iconName = 'mobile'
	} else if (fieldType == 'integer') {
		iconName = 'integer'
	} else if (fieldType == 'percent') {
		iconName = 'percent'
	} else if (fieldType == 'decimal') {
		iconName = 'decimal'
	} else if (fieldType == 'currency') {
		iconName = 'currency'
	} else if (fieldType == 'date') {
		iconName = 'date'
	} else if (fieldType == 'date_time') {
		iconName = 'date-time'
	} else if (fieldType == 'pick_list') {
		iconName = 'pick-list'
	} else if (fieldType == 'multi_select') {
		iconName = 'multi-select'
	} else if (fieldType == 'url') {
		iconName = 'url'
	} else if (fieldType == 'checkbox') {
		iconName = 'checkbox'
	} else if (fieldType == 'file_upload') {
		iconName = 'upload'
	}

	if (isMandatory) {
		iconName = '/images/fieldIcons/' + iconName + '-red.svg'
	} else {
		iconName = '/images/fieldIcons/' + iconName + '.svg'
	}
	return iconName;
}

function getFieldInputBox(fieldId, fieldType, fieldLabel) {

	let fieldObj = getFieldDetailsByFieldId(fieldId);

	let clonedField = $('#field-clonable').clone().removeAttr('id').removeAttr('style');
	$(clonedField).find('.main-field-icon.standard-filed-img img').attr('src', getIconForFieldType(fieldType, false));
	$(clonedField).find('.field-label').attr('data-type', fieldType);

	//  disabling unique and searcable properties
	$(clonedField).find('.unique-checkbox-div').parents('li').addClass('zc-disabled');
	$(clonedField).find('.search-checkbox-div').parents('li').addClass('zc-disabled');

	if (fieldObj) {
		$(clonedField).find('.unique-checkbox-div input').attr('disabled', true);
		$(clonedField).find('.search-checkbox-div input').attr('disabled', true);
	}

	if (fieldObj?.isSearchable) {
		$(clonedField).find('.custom-searchable-img').show();
		$(clonedField).find('.search-checkbox-div input').attr('checked', true);
	} else {
		$(clonedField).find('.search-checkbox-div input').attr('checked', false);
	}
	if (fieldObj?.isUnique) {
		$(clonedField).find('.custom-unique-img').show();
		$(clonedField).find('.unique-checkbox-div input').attr('checked', true);
	} else {
		$(clonedField).find('.unique-checkbox-div input').attr('checked', false);

	}

	if (fieldType != 'single_line' && fieldType != 'mobile' && fieldType != 'integer' && fieldType != 'email'
		&& fieldType != 'url') {
		$(clonedField).find('.md-checkbox.unique-checkbox-div').closest('li').addClass('d-none');
	}

	$(clonedField).find('div.btnsubmenu input').each(function () {
		let newId = $(this).attr('id') + '-' + fieldId;
		$(this).attr('id', newId);
	});

	$(clonedField).find('div.btnsubmenu label').each(function () {
		let newLabel = $(this).attr('for') + '-' + fieldId;
		$(this).attr('for', newLabel);
	});

	if (fieldId) {
		$(clonedField).find('.field-label').attr('data', fieldId);
	}

	if (fieldLabel) {
		$(clonedField).find('.field-label').val(fieldLabel);
	}

	return clonedField;

}

function setPageLayoutPreivew(selectedRoleId) {

	$('#previewLeadModel .zc-popup-form').html('');

	// populate section
	for (let i = 0; i < pageLayoutData.layout.sections.length; i++) {

		let section = pageLayoutData.layout.sections[i];

		let sectionElem = $('#preview-form').clone().removeAttr('hidden').removeAttr('id');
		sectionElem.find('h4').html(section.label);

		if (typeof section.fields === "undefined") {
			continue;
		}

		let fields = section.fields
		let positionArr = fields.map(field => field.position);

		let highestPosition = fields[fields.length - 1].position;
		let fieldPosition = 1;

		// populate fields
		for (; fieldPosition <= highestPosition; fieldPosition++) {

			let fieldIndex = positionArr.indexOf(fieldPosition);
			let field = fields[fieldIndex];

			if (field && field.isDeleted === false) {
				let permission = getPermissionForRoleId(selectedRoleId, field.permissions);

				if (permission != 'h') {

					let div = getPreviewFormDivForFieldType(field);

					let label = field.label;

					if (field.isMandatory) {
						label = label + " (Mandatory)"
					}
					if (field.fieldConf.type == 'checkbox') {
						div.find('label').html(field.label);
					} else {
						div.find('.form-title').html(label);
					}

					if (fieldPosition % 2 != 0) {
						$(sectionElem.find('.row-1')).append(div);
					} else {
						$(sectionElem.find('.row-2')).append(div);
					}
				}
			} else {
				if (fieldPosition % 2 != 0) {
					// let dummyDiv = $('#dummyArrayDiv').clone().removeAttr('id');
					// $(sectionElem.find('.row-1')).append(dummyDiv);
				} else {
					// let dummyDiv = $('#dummyArrayDiv').clone().removeAttr('id');
					// $(sectionElem.find('.row-2')).append(dummyDiv);
				}
			}
		}

		$('#previewLeadModel .zc-popup-form').append(sectionElem);
	}

	$('#previewLeadModel .zc-popup-form').find('select').SumoSelect({ search: true, searchText: 'Type here.' });
}

function getPreviewFormDivForFieldType(field) {

	let fieldType = field.fieldConf.type;

	if (fieldType == 'checkbox') {

		let $checkBoxElem = $('#checkbox-div').clone().removeAttr('id').removeClass('d-none');
		let uniqId = "mandate-19" + "-" + field.id;
		$checkBoxElem.find("input").attr('id', uniqId);
		$checkBoxElem.find("label").attr('for', uniqId);
		return $checkBoxElem;
	}
	if (fieldType == 'pick_list') {
		let div = $('#single-select-div').clone().removeAttr('id').removeClass('d-none');
		div = addOptionsToSelect(div, field.fieldConf.listOfOptions);
		return div;
	}

	if (fieldType == 'multi_select') {
		let div = $('#multi-select-div').clone().removeAttr('id').removeClass('d-none');
		div = addOptionsToSelect(div, field.fieldConf.listOfOptions);
		return div;
	}
	if (fieldType == 'multi_line') {
		return $('#textarea-div').clone().removeAttr('id').removeClass('d-none');
	}

	return $('#input-div').clone().removeAttr('id').removeClass('d-none');
}

function getPermissionForRoleId(roleId, permissions) {

	let permissionsMap = new Map(Object.entries(permissions))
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
}

function addOptionsToSelect(selectDivElem, listOfOptions) {
	let select = selectDivElem.find('select');
	let optionClone = select.find('option')[0];
	select.html('');
	for (let i = 0; i < listOfOptions.length; i++) {

		$(select).append($(optionClone).clone().attr('value', listOfOptions[i]).html(listOfOptions[i]));
	}
	return selectDivElem;
}

function pushIsDuplicateInFieldInfo(fieldId, isUnique) {

	let fieldIndex = getFieldObjPositionInFieldInfo(fieldId);

	if (fieldIndex != -1) {
		fieldInfo[fieldIndex].isUnique = isUnique;
	} else {
		let fieldObj = {};
		fieldObj['virtualId'] = fieldId;
		fieldObj['opType'] = 'update';
		fieldObj['isUnique'] = isUnique;
		fieldInfo.push(fieldObj);
	}
}

function pushIsSearchableInFieldInfo(fieldId, isSearchable) {

	let fieldIndex = getFieldObjPositionInFieldInfo(fieldId);

	if (fieldIndex != -1) {
		fieldInfo[fieldIndex].isSearchable = isSearchable;
	} else {
		let fieldObj = {};
		fieldObj['virtualId'] = fieldId;
		fieldObj['opType'] = 'update';
		fieldObj['isSearchable'] = isSearchable;
		fieldInfo.push(fieldObj);
	}
}

function pushIsUniqueInFieldInfo(fieldId, isUnique) {

	let fieldIndex = getFieldObjPositionInFieldInfo(fieldId);

	if (fieldIndex != -1) {
		fieldInfo[fieldIndex].isUnique = isUnique;
	} else {
		let fieldObj = {};
		fieldObj['virtualId'] = fieldId;
		fieldObj['opType'] = 'update';
		fieldObj['isUnique'] = isUnique;
		fieldInfo.push(fieldObj);
	}
}

function pushIsMandatoryInFieldInfo(fieldId, isMandatory) {

	let fieldIndex = getFieldObjPositionInFieldInfo(fieldId);
	let fieldObj = getFieldDetailsByFieldId(fieldId) ?? {};

	if (fieldIndex != -1) {
		fieldInfo[fieldIndex].isMandatory = isMandatory;
	} else {
		fieldObj.virtualId = fieldId;
		fieldObj.opType = 'update';
		fieldObj.isMandatory = isMandatory;

		fieldInfo.push(fieldObj);
	}
}

function pushPermissionsInFieldInfo(fieldId, permissions) {

	let fieldIndex = getFieldObjPositionInFieldInfo(fieldId);

	if (fieldIndex != -1) {
		fieldInfo[fieldIndex].permissions = permissions;
	} else {
		let fieldObj = {};
		fieldObj.virtualId = fieldId;
		fieldObj.opType = 'update';
		fieldObj.permissions = permissions;

		fieldInfo.push(fieldObj);
	}
}

function validateSectionLabelUpdate(newSectionLabel) {

	if (!newSectionLabel) {
		return false;
	}

	if (newSectionLabel == '' || !LABEL_REGEX.test(newSectionLabel)) {
		return false;
	}

	let labelExists = true;
	for (let i = 0; i < pageLayoutData.layout.sections.length; i++) {

		let label = pageLayoutData.layout.sections[i].label;
		let id = pageLayoutData.layout.sections[i].id;
		let virId = pageLayoutData.layout.sections[i].virtualId;
		if (label.toUpperCase() == newSectionLabel.toUpperCase() && ((id && id != sectionIdGlobal) ||
			(virId && virId != sectionIdGlobal))) {
			labelExists = false; // case where section label already exists
			break;
		}
	}

	return labelExists;
}

function isValidSectionLabelForNewSection(sectionLabel) {

	if (!sectionLabel) {
		$('#newSectionModel div.form-group').addClass('error-msg');
		$('#newSectionModel span.error-text').css('display', 'block');
		return false;
	}

	if (sectionLabel == '' || !LABEL_REGEX.test(sectionLabel)) {
		$('#newSectionModel div.form-group').addClass('error-msg');
		$('#newSectionModel span.error-text').css('display', 'block');
		return false;
	}

	if (sectionLabel && sectionLabel != '') {
		for (let i = 0; i < pageLayoutData.layout.sections.length; i++) {
			if (pageLayoutData.layout.sections[i].label.toUpperCase() == sectionLabel.toUpperCase()) {

				$('#newSectionModel div.form-group').addClass('error-msg');
				$('#newSectionModel span.error-text').css('display', 'block');
				return false;
			}
		}
	}
	$('#newSectionModel div.form-group').removeClass('error-msg');
	$('#newSectionModel span.error-text').css('display', 'none');
	return true;
}

function updateSectionLabel(newSectionLabel, fieldsToDisplay) {

	let maxEntriesAllowed = $('#RenameSectionModel .entriesallowedpt input.form-control').val();
	let isMultipleEntriesAllowed = $('#RenameSectionModel input#ame-8').is(':checked')
	let conf = {
		isMultipleEntriesAllowed,
		maxEntriesAllowed
	}

	for (let i = 0; i < pageLayoutData.layout.sections.length; i++) {
		if (pageLayoutData.layout.sections[i].id == sectionIdGlobal) {
			pageLayoutData.layout.sections[i].label = newSectionLabel;

			let section = getSectionByIdOrVirIdInSectionInfo(sectionIdGlobal);
			section['label'] = newSectionLabel;
			section['sectionConf'] = conf;

			if (section.moduleId != null || section.type != undefined) {
				updateModuleSectionFields(section, fieldsToDisplay);
			}

			let sectionsElem = $('.zc-standard-dottedbox');

			for (let j = 0; j < sectionsElem.length; j++) {
				let h2 = $(sectionsElem[j]).find('h2');
				if (h2.attr('data-id') == sectionIdGlobal) {
					h2.html(newSectionLabel);
					break;
				}
			}
			break;
		}
	}
}

function addFieldToUnusedSection(fieldDiv, sectionId, isFieldDelete) {
	let fieldInpBox = fieldDiv.find('.field-label');
	let fieldType = fieldInpBox.attr('data-type');
	let fieldId = fieldInpBox.attr('data');
	//update section pos 

	if (!isNaN(fieldId)) {
		let cloneElem = $('#unused-field-clonable').clone().removeAttr('hidden').removeAttr('id');
		cloneElem.find('.span-label').attr('data', fieldId).html(fieldInpBox.val()).attr('data-type', fieldType);
		cloneElem.find('i:first').removeAttr('class').addClass(getIconCSSClassForFieldType(fieldType));
		$('#unused-field-list').append(cloneElem);

		addDraggableToUnusedFieldElement(cloneElem);

		//Change the count
		let count = $('#unused-field-count').html();
		$('#unused-field-count').html(+count + 1);
	}

	markFieldAsDeletedInFieldInfofieldId(fieldId);

	if (isFieldDelete) {
		fieldDiv.remove();
		if (isFieldSearchable(fieldId)) {
			removeFieldToSearchable(fieldId);
		}
		deleteFieldFromPageLayoutData(fieldId, sectionId);
	}
}

function isFieldSearchable(fieldId) {
	let fieldObj = getFieldByIdOrVirIdInPageLayoutObject(fieldId);
	return fieldObj.isSearchable;
}

function addFieldToSearchable(fieldType, fieldId, fieldLabel) {
	let isElementPresent = $(`.span-label[data="${fieldId}"`)
	if (!isElementPresent.length) {

		let cloneElem = $('#searchable-field-clonable').clone().removeAttr('hidden').removeAttr('id');
		cloneElem.find('.span-label').attr('data', fieldId).html(fieldLabel).attr('data-type', fieldType);
		cloneElem.find('i:first').removeAttr('class').addClass(getIconCSSClassForFieldType(fieldType));
		$('#searchable-field-list').append(cloneElem);

		addDraggableToUnusedFieldElement(cloneElem);

		//Change the count
		let count = $('#searchable-field-count').html();
		$('#searchable-field-count').html(+count + 1);
		cloneElem.draggable("destroy");
	}
}

function removeFieldToSearchable(fieldId) {
	$(`#searchable-field-list .span-label[data="${fieldId}"`).closest('li').remove();
	let count = $('#searchable-field-count').html();
	$('#searchable-field-count').html(+count - 1);
}

function addDraggableToUnusedFieldElement(elem) {
	$(elem).draggable({
		helper: function () {
			var helper = $('<li class="drag-helper vector-item unused-field-item ui-draggable ui-draggable-handle"></li>');
			helper.css({ 'z-index': 9999999, 'position': 'fixed' });
			helper.append($(this).clone());
			return helper;
		},
		placeholder: "highlight",
		appendTo: "body",
		revert: "invalid",
		connectToSortable: ".drag-list",
		start: function (event, ui) {
			$(this).hide();
		},
		stop: function (event, ui) {
			ui.helper = ui.helper.children().first();
			if (ui.helper.parent().parent().hasClass('field-panel')) {
				$('.drag-helper').attr('style', '');

				let fieldId = ui.helper.find('.span-label').attr('data');
				let fieldType = ui.helper.find('.span-label').attr('data-type');
				let fieldLabel = ui.helper.find('.span-label').html();

				ui.helper.html('');
				ui.helper.append(getFieldInputBox(fieldId, fieldType, fieldLabel));
				processDataForFieldAddedBackFromUnUsedList(fieldId);

				let innerHtml = $('.drag-helper li.vector-item').html();
				$('.drag-helper').html(innerHtml);
				$('.drag-helper .field-label').val(fieldLabel);

				$('.drag-helper').removeClass('drag-helper');
				let count = parseInt($('#unused-field-count').html());
				if (count > 0) {
					$('#unused-field-count').html(count - 1);
				}

			} else {
				$(this).show();
			}
		}
	});
}

function getIconCSSClassForFieldType(fieldType) {

	if (fieldType == 'single_line' || fieldType == 'multi_line') {
		return "zc-icon-08";
	}
	if (fieldType == 'email') {
		return "zc-icon-12";
	}
	if (fieldType == 'mobile') {
		return "zc-icon-19";
	}
	if (fieldType == 'integer') {
		return "zc-icon-15";
	}
	if (fieldType == 'percent') {
		return "zc-icon-30";
	}
	if (fieldType == 'decimal') {
		return "zc-icon-58";
	}
	if (fieldType == 'currency') {
		return "zc-icon-60";
	}
	if (fieldType == 'date') {
		return "zc-icon-27";
	}
	if (fieldType == 'date_time') {
		return "zc-icon-59";
	}
	if (fieldType == 'pick_list') {
		return "zc-icon-34";
	}
	if (fieldType == 'multi_select') {
		return "zc-icon-10";
	}
	if (fieldType == 'url') {
		return "zc-icon-14";
	}
	if (fieldType == 'checkbox') {
		return "zc-icon-32";
	}
	if (fieldType == 'file_upload') {
		return "zc-icon-32";
	}
}

function deleteFieldFromPageLayoutData(fieldId, sectionId) {

	for (let i = 0; i < pageLayoutData.layout.sections.length; i++) {
		if (pageLayoutData.layout.sections[i].id == sectionId) {
			markFieldAsDeletedInPageLayoutData(fieldId, pageLayoutData.layout.sections[i]);
			break;
		}
	}
}

function markFieldAsDeletedInPageLayoutData(fieldId, section) {
	for (let fieldIndex = 0; fieldIndex < section.fields.length; fieldIndex++) {
		if (section.fields[fieldIndex].id == fieldId || section.fields[fieldIndex].virtualId == fieldId) {
			section.fields.splice(fieldIndex, 1);

			// section.fields[fieldIndex].isDeleted = true;
			break;
		}
	}
}

function markFieldAsDeletedInFieldInfofieldId(fieldId) {

	let fieldIndex = getFieldObjPositionInFieldInfo(fieldId);

	if (fieldIndex != -1) {
		if (isNaN(fieldId)) {
			// If this is true ->  field does not exist in the database
			fieldInfo.splice(fieldIndex, 1);
		} else {
			fieldInfo[fieldIndex].opType = "delete";
			fieldInfo[fieldIndex].isDeleted = true;
		}
	} else {
		let fieldObj = getFieldDetailsByFieldId(fieldId);
		fieldObj['virtualId'] = fieldId;
		fieldObj['opType'] = 'delete';
		fieldObj['isDeleted'] = true;
		fieldInfo.push(fieldObj);
	}
}


function getFieldDetailsByFieldId(fieldId) {
	return fieldIdToFieldObjMap[fieldId];
}

// This function get the position for the section obj that has been modified.
// In case of section does not exists in sectionInfo then this will return -1
function getSectionObjPosition(sectionId) {

	let pos = -1;
	for (let i = 0; i < sectionInfo.length; i++) {
		if (sectionInfo[i].id == sectionId || sectionInfo[i].virtualId == sectionId) {
			pos = i;
			break;
		}
	}

	return pos;
}

function getSectionObjFromSectionInfoList(sectionId) {

	let pos = -1;
	for (let i = 0; i < sectionInfo.length; i++) {
		if (sectionInfo[i].id == sectionId || sectionInfo[i].virtualId == sectionId) {
			pos = i;
			break;
		}
	}

	if (pos != -1) {
		return sectionInfo[pos];
	}

	let sectionObj = {};
	sectionObj.opType = 'update';
	sectionObj.virtualId = sectionId;
	sectionInfo.push(sectionObj);
	return sectionObj;
}

function getFieldObjFromFieldInfoList(fieldId) {

	let pos = -1;
	for (let i = 0; i < fieldInfo.length; i++) {
		if (fieldInfo[i].id == fieldId) {
			pos = i;
			break;
		}
	}
	if (pos != -1) {
		return fieldInfo[pos];
	} else {
		let fieldObj = {};
		fieldObj.virtualId = fieldId;
		fieldObj.opType = 'update';

		fieldInfo.push(fieldObj);
		return fieldObj;
	}
}

// This function get the position for the field obj that has been modified.
// In case of field does not exists in fieldInfo then this will return -1
function getFieldObjPositionInFieldInfo(fieldId) {

	let pos = -1;
	for (let i = 0; i < fieldInfo.length; i++) {
		if (fieldInfo[i].id == fieldId || fieldInfo[i].virtualId == fieldId) {
			pos = i;
			break;
		}
	}
	return pos;
}

function deleteSectionById(sectionDiv, sectionId) {

	let inputDivs = sectionDiv.find('.zc-standard-boxfiled .zc-standard-filed').find('ul.drag-list').find('.standard-filed-input');

	//Removing all fields of the section to be deleted
	for (let i = 0; i < inputDivs.length; i++) {
		addFieldToUnusedSection($(inputDivs[i]), sectionId, false);
	}

	// Removing the section from the pageLayoutObject
	for (let i = 0; i < pageLayoutData.layout.sections.length; i++) {

		if (pageLayoutData.layout.sections[i].id == sectionId) {
			pageLayoutData.layout.sections.splice(i, 1);
			break;
		}
	}

	let sectionIndex = getSectionObjPosition(sectionId);
	if (sectionIndex != -1) {
		sectionInfo[sectionIndex].isDeleted = true;
		sectionInfo[sectionIndex].opType = 'delete';
	} else {
		let sectionObj = {};
		sectionObj['virtualId'] = sectionId;
		sectionObj['opType'] = 'delete';
		sectionInfo.push(sectionObj);
	}
	// reCalculateTheSectionPositions();
}

function reCalculateTheSectionPositions() {

	let sectionPostions = {};
	let allSectionElems = $('.zc-standard-form .zc-standard-dottedbox .section-label');

	//Starting for index 1 beacuse index 0 is for the hidden clonable element
	for (let indx = 1; indx <= allSectionElems.length; indx++) {
		sectionPostions[$(allSectionElems[indx - 1]).text().trim()] = indx;
	}


	for (let indx = 0; indx < pageLayoutData.layout.sections.length; indx++) {
		let section = pageLayoutData.layout.sections[indx];
		let sectionIndex = getSectionObjPosition(section.id);
		if (sectionIndex == -1) {
			section['position'] = sectionPostions[section.label];
			section['opType'] = section.opType == "create" ? "create" : "update";
			section['virtualId'] = section.id != null ? section.id : section.virtualId;
			sectionInfo.push(section);
		} else {
			sectionInfo[sectionIndex].position = sectionPostions[section.label];
		}
	}
	pageLayoutData.layout.sections.sort(function (next, prev) { return next.position - prev.position });
	sectionInfo.sort(function (next, prev) { return next.position - prev.position });

	isSectionPositionChanged = false;
}

function reCalculateTheFieldPositions() {

	let allSectionElems = $('.zc-standard-form .zc-standard-dottedbox');

	//list of objects = {sectionId, fieldId, fieldPosition} for all fields present currently on page
	let fieldPositions = [];

	//Starting for index 1 beacuse index 0 is for the hidden clonable element
	for (let i = 1; i <= allSectionElems.length; i++) {

		if ($(allSectionElems[i - 1]).find('.section-label').attr('data-field-pos-altered') === 'true') {
			let sectionElement = $(allSectionElems[i - 1]);

			let sectionId = $(allSectionElems[i - 1]).find('.section-label').attr('data-id');
			let oddPositionList = sectionElement.find('.zc-standard-filed')[0];
			let evenPositionList = sectionElement.find('.zc-standard-filed')[1];

			//Left box
			for (let leftBoxIndex = 0; leftBoxIndex < $(oddPositionList).find('.field-label').length; leftBoxIndex++) {
				let position = (leftBoxIndex * 2) + 1;
				let fieldId = $($(oddPositionList).find('.field-label')[leftBoxIndex]).attr('data');

				fieldPositions.push({ position: position, sectionId: sectionId, fieldId: fieldId });
			}

			//Right box
			for (let rightBoxIndex = 0; rightBoxIndex < $(evenPositionList).find('.field-label').length; rightBoxIndex++) {
				let position = (rightBoxIndex * 2) + 2;
				let fieldId = $($(evenPositionList).find('.field-label')[rightBoxIndex]).attr('data');

				fieldPositions.push({ position: position, sectionId: sectionId, fieldId: fieldId });
			}

			$(allSectionElems[i - 1]).attr('data-field-pos-altered', 'false')
		}
	}

	let sectionIdFieldIdToFieldObjForPageLayoutData = getSectionIdFieldIdToFieldObjForPageLayoutData();

	for (let index = 0; index < fieldPositions.length; index++) {
		let fieldPositionObj = fieldPositions[index];
		let sectionIdFieldId = fieldPositionObj.sectionId + "-" + fieldPositionObj.fieldId;

		let pageLayoutFieldObj = sectionIdFieldIdToFieldObjForPageLayoutData[sectionIdFieldId];

		//checking that a field from a section has been dragged to another section
		if (pageLayoutFieldObj == undefined || pageLayoutFieldObj == null) {
			let fieldObjectFromPageLayout = getFieldByIdOrVirIdInPageLayoutObject(fieldPositionObj.fieldId);
			if (!fieldObjectFromPageLayout) {
				continue;
			}
			removeFieldFromSectionAndAddToTargetSectionInPageLayout(fieldObjectFromPageLayout, fieldPositionObj.fieldId, fieldPositionObj.sectionId);
			fieldObjectFromPageLayout.sectionId = fieldPositionObj.sectionId;
			pageLayoutFieldObj = fieldObjectFromPageLayout;
			pageLayoutFieldObj.virtualId = fieldObjectFromPageLayout.id != null ? fieldObjectFromPageLayout.id : fieldObjectFromPageLayout.virtualId;
			fieldInfo.push(fieldObjectFromPageLayout);
		}
		if (pageLayoutFieldObj.position != fieldPositionObj.position) {
			pageLayoutFieldObj.position = fieldPositionObj.position;
			pageLayoutFieldObj.opType = pageLayoutFieldObj.opType == "create" ? "create" : "update";
			let fieldPositionInFieldInfo = getFieldObjPositionInFieldInfo(fieldPositionObj.fieldId);
			if (fieldPositionInFieldInfo == -1) {
				fieldInfo.push(pageLayoutFieldObj);
			} else {
				fieldInfo[fieldPositionInFieldInfo] = pageLayoutFieldObj;
			}
		}
		// let moduleSection = sectionInfo.find(obj => obj.opType === "create" && obj.type === "module");
		// let sectionId = moduleSection
	}

	pageLayoutData.layout.sections.sort(function (next, prev) { return next.position - prev.position });
	for (let i = 0; i < pageLayoutData.layout.sections.length; i++) {
		let fields = pageLayoutData.layout.sections[i].fields;
		fields.sort(function (next, prev) { return next.position - prev.position });
	}
	fieldInfo.sort(function (next, prev) { return next.position - prev.position });

	isFieldPositionChanged = false;
}

function processDataForFieldAddedBackFromUnUsedList(fieldId) {

	let field = getFieldByIdOrVirIdInPageLayoutObject(fieldId);
	// delete field.isDeleted;

	let fieldObjPos = getFieldObjPositionInFieldInfo(fieldId);
	if (fieldObjPos != -1) {
		fieldInfo[fieldObjPos].opType = 'update';
		if (fieldInfo[fieldObjPos].virtualId != undefined && isNaN(fieldInfo[fieldObjPos].virtualId)) {
			fieldInfo[fieldObjPos].opType = 'create';
		}
	}
}

function setupFieldPropertyEditPopUp(field) {

	$($('#field-prop-unique-chkbx').parent()).css('display', 'none');
	$($('#field-prop-array-chkbx').parent()).css('display', 'none');
	$($('#field-prop-quick-add-chkbx').parent()).css('display', 'none');
	$($('.field-prop-input-box')).css('display', 'none');
	$($('.field-prop-drop-down')).css('display', 'none');

	$('.zc-pick').css('display', 'none');

	//d-none class also hides the element
	$('#EditProperties1 .file-upload-extension-dropdown').addClass('d-none');
	$('#EditProperties1 .file-upload-size-limit-div').addClass('d-none');

	// Removing Error boxes for label input box
	$('#EditProperties1 .error-field-label').css('display', 'none');
	$('#field-prop-label').parent().removeClass('error-msg');

	// Removing Error boxes for prop input box 1
	$('.field-prop-input-box').find('span.error-text').css('display', 'none');
	$('.field-prop-input-box').find('div.form-group').removeClass('error-msg');

	$($('#field-prop-search-chkbx').parent()).css('display', 'none');

	$('.entriesallowedpt .invalid-max-entries').addClass('d-none').text('');
	$('#EditProperties1 .entriesallowedpt').addClass('d-none').find('.form-group.upper-group').removeClass('error-msg');

	let fieldType = field.fieldConf.type;

	const $uniqueCheckBoxElem = $('#field-prop-unique-chkbx')

	$($('#field-prop-search-chkbx').parent()).css('display', 'block');

	if (field.opType == 'create') {
		$('#field-prop-search-chkbx').prop('disabled', false);
		$('label[for="field-prop-search-chkbx"]').removeClass('disable-label');
	} else {
		//  disable searchable checkbox
		$('#field-prop-search-chkbx').prop('disabled', true).siblings('label').addClass('disable-label');
		$('#field-prop-unique-chkbx').prop('disabled', true).siblings('label').addClass('disable-label');
	}

	if (field.isSearchable) {
		$('#field-prop-search-chkbx').prop('checked', true);
	} else {
		$('#field-prop-search-chkbx').prop('checked', false);
	}

	if (fieldType == 'single_line') {

		$($('#field-prop-array-chkbx').parent()).css('display', 'block');

		if (field?.fieldConf?.isMultipleEntriesAllowed) {
			$('#field-prop-array-chkbx').prop('checked', true);
			$('#field-prop-array-chkbx').siblings('.entriesallowedpt').removeClass('d-none').find('input.form-control').val(field.fieldConf.maxEntriesAllowed);
			$('#field-prop-array-chkbx').siblings('.entriesallowedpt').removeClass('d-none').find('.form-group.upper-group').addClass('not-mid');
		} else {
			$('#field-prop-array-chkbx').siblings('.entriesallowedpt').addClass('d-none').find('input.form-control').val('');
			$('#field-prop-array-chkbx').prop('checked', false);
		}


		$($('#field-prop-unique-chkbx').parent()).css('display', 'block');
		if (field.isUnique) {
			$('#field-prop-unique-chkbx').prop('checked', true);
		} else {
			$('#field-prop-unique-chkbx').prop('checked', false);
		}

		if (field.opType == 'create') {

			$('#field-prop-array-chkbx').prop('disabled', false);
			$('label[for="field-prop-array-chkbx"]').removeClass('disable-label');
			$uniqueCheckBoxElem.prop('disabled', false).siblings('label').removeClass('disable-label');
		} else {
			//  disable unique checkbox
			$uniqueCheckBoxElem.prop('disabled', true).siblings('label').addClass('disable-label');

			if (field?.fieldConf?.isMultipleEntriesAllowed) {
				$('#field-prop-unique-chkbx').prop('checked', false);
				$('#field-prop-unique-chkbx').prop('disabled', true);
				$('label[for="field-prop-unique-chkbx"]').addClass('disable-label');
			} else {
				// $('#field-prop-unique-chkbx').prop('disabled', false);
				// $('label[for="field-prop-unique-chkbx"]').removeClass('disable-label');
			}

			$('#field-prop-array-chkbx').prop('disabled', true);
			$('label[for="field-prop-array-chkbx"]').addClass('disable-label');
		}

		//Input box field Property
		$($('.field-prop-input-box')).css('display', 'block');

		$($('.field-prop-input-box').find('span.form-title')).html('Number of characters allowed');
		$($('.field-prop-input-box').find('input')[0]).val(field.fieldConf.maxLength);

		return;
	}
	if (fieldType == 'multi_line') {

		if (field.opType == 'create') {
			$('#field-prop-array-chkbx').prop('disabled', false);
			$('label[for="field-prop-array-chkbx"]').removeClass('disable-label');
		} else {
			$('#field-prop-array-chkbx').prop('disabled', true);
			$('label[for="field-prop-array-chkbx"]').addClass('disable-label');
		}

		//Input box field Property
		$($('.field-prop-input-box')).css('display', 'block');

		$($('.field-prop-input-box').find('span.form-title')).html('Number of characters allowed');
		$($('.field-prop-input-box').find('input')[0]).val(field.fieldConf.maxLength);

		return;
	}
	if (fieldType == 'email') {

		$($('#field-prop-array-chkbx').parent()).css('display', 'block');
		if (field?.fieldConf?.isMultipleEntriesAllowed) {
			$('#field-prop-array-chkbx').prop('checked', true);
			$('#field-prop-array-chkbx').siblings('.entriesallowedpt').removeClass('d-none').find('input.form-control').val(field.fieldConf.maxEntriesAllowed);
			$('#field-prop-array-chkbx').siblings('.entriesallowedpt').removeClass('d-none').find('.form-group.upper-group').addClass('not-mid');
		} else {
			$('#field-prop-array-chkbx').siblings('.entriesallowedpt').addClass('d-none').find('input.form-control').val('');
			$('#field-prop-array-chkbx').prop('checked', false);
		}

		// Unique CheckBox
		$($('#field-prop-unique-chkbx').parent()).css('display', 'block');
		if (field.isUnique) {
			$('#field-prop-unique-chkbx').prop('checked', true);
		} else {
			$('#field-prop-unique-chkbx').prop('checked', false);
		}

		if (field.opType == 'create') {
			$('#field-prop-array-chkbx').prop('disabled', false);
			$('label[for="field-prop-array-chkbx"]').removeClass('disable-label');
			$uniqueCheckBoxElem.prop('disabled', false).siblings('label').removeClass('disable-label');
		} else {
			$('#field-prop-array-chkbx').prop('disabled', true);
			$('label[for="field-prop-array-chkbx"]').addClass('disable-label');

			$uniqueCheckBoxElem.prop('disabled', true).siblings('label').addClass('disable-label');
		}
		return;
	}
	if (fieldType == 'mobile') {

		$($('#field-prop-array-chkbx').parent()).css('display', 'block');
		if (field?.fieldConf?.isMultipleEntriesAllowed) {
			$('#field-prop-array-chkbx').prop('checked', true);
			$('#field-prop-array-chkbx').siblings('.entriesallowedpt').removeClass('d-none').find('input.form-control').val(field.fieldConf.maxEntriesAllowed);
			$('#field-prop-array-chkbx').siblings('.entriesallowedpt').removeClass('d-none').find('.form-group.upper-group').addClass('not-mid');
		} else {
			$('#field-prop-array-chkbx').siblings('.entriesallowedpt').addClass('d-none').find('input.form-control').val('');
			$('#field-prop-array-chkbx').prop('checked', false);
		}

		// Unique CheckBox
		$($('#field-prop-unique-chkbx').parent()).css('display', 'block');
		if (field.isUnique) {
			$('#field-prop-unique-chkbx').prop('checked', true);
		} else {
			$('#field-prop-unique-chkbx').prop('checked', false);
		}

		if (field.opType == 'create') {
			$('#field-prop-array-chkbx').prop('disabled', false);
			$('label[for="field-prop-array-chkbx"]').removeClass('disable-label');

			$uniqueCheckBoxElem.prop('disabled', false).siblings('label').removeClass('disable-label');
		} else {
			$('#field-prop-array-chkbx').prop('disabled', true);
			$('label[for="field-prop-array-chkbx"]').addClass('disable-label');


			$uniqueCheckBoxElem.prop('disabled', true).siblings('label').addClass('disable-label');
		}

		return;
	}
	if (fieldType == 'integer') {

		//Input box field Property
		$($('.field-prop-input-box')).css('display', 'block');

		$($('.field-prop-input-box').find('span.form-title')).html('Number of digits allowed');
		$($('.field-prop-input-box').find('input')[0]).val(field.fieldConf.maxDigits);

		$($('#field-prop-array-chkbx').parent()).css('display', 'block');
		if (field?.fieldConf?.isMultipleEntriesAllowed) {
			$('#field-prop-array-chkbx').prop('checked', true);
			$('#field-prop-array-chkbx').siblings('.entriesallowedpt').removeClass('d-none').find('input.form-control').val(field.fieldConf.maxEntriesAllowed);
			$('#field-prop-array-chkbx').siblings('.entriesallowedpt').removeClass('d-none').find('.form-group.upper-group').addClass('not-mid');
		} else {
			$('#field-prop-array-chkbx').siblings('.entriesallowedpt').addClass('d-none').find('input.form-control').val('');
			$('#field-prop-array-chkbx').prop('checked', false);
		}

		$($('#field-prop-unique-chkbx').parent()).css('display', 'block');
		if (field.isUnique) {
			$('#field-prop-unique-chkbx').prop('checked', true);
		} else {
			$('#field-prop-unique-chkbx').prop('checked', false);
		}

		if (field.opType == 'create') {
			$('#field-prop-array-chkbx').prop('disabled', false);
			$('label[for="field-prop-array-chkbx"]').removeClass('disable-label');


			$uniqueCheckBoxElem.prop('disabled', false).siblings('label').removeClass('disable-label');
		} else {
			$('#field-prop-array-chkbx').prop('disabled', true);
			$('label[for="field-prop-array-chkbx"]').addClass('disable-label');

			$uniqueCheckBoxElem.prop('disabled', true).siblings('label').addClass('disable-label');
		}

	}
	if (fieldType == 'percent') {
		$($('#field-prop-array-chkbx').parent()).css('display', 'block');
		if (field?.fieldConf?.isMultipleEntriesAllowed) {
			$('#field-prop-array-chkbx').prop('checked', true);
			$('#field-prop-array-chkbx').siblings('.entriesallowedpt').removeClass('d-none').find('input.form-control').val(field.fieldConf.maxEntriesAllowed);
			$('#field-prop-array-chkbx').siblings('.entriesallowedpt').removeClass('d-none').find('.form-group.upper-group').addClass('not-mid');
		} else {
			$('#field-prop-array-chkbx').siblings('.entriesallowedpt').addClass('d-none').find('input.form-control').val('');
			$('#field-prop-array-chkbx').prop('checked', false);
		}

		if (field.opType == 'create') {
			$('#field-prop-array-chkbx').prop('disabled', false);
			$('label[for="field-prop-array-chkbx"]').removeClass('disable-label');
		} else {
			$('#field-prop-array-chkbx').prop('disabled', true);
			$('label[for="field-prop-array-chkbx"]').addClass('disable-label');
		}
		return;
	}
	if (fieldType == 'decimal') {

		//Input box field Property
		$($('.field-prop-input-box')).css('display', 'block');

		$($('#field-prop-array-chkbx').parent()).css('display', 'block');
		if (field?.fieldConf?.isMultipleEntriesAllowed) {
			$('#field-prop-array-chkbx').prop('checked', true);
			$('#field-prop-array-chkbx').siblings('.entriesallowedpt').removeClass('d-none').find('input.form-control').val(field.fieldConf.maxEntriesAllowed);
			$('#field-prop-array-chkbx').siblings('.entriesallowedpt').removeClass('d-none').find('.form-group.upper-group').addClass('not-mid');
		} else {
			$('#field-prop-array-chkbx').siblings('.entriesallowedpt').addClass('d-none').find('input.form-control').val('');
			$('#field-prop-array-chkbx').prop('checked', false);
		}


		if (field.opType == 'create') {
			$('#field-prop-array-chkbx').prop('disabled', false);
			$('label[for="field-prop-array-chkbx"]').removeClass('disable-label');
		} else {
			$('#field-prop-array-chkbx').prop('disabled', true);
			$('label[for="field-prop-array-chkbx"]').addClass('disable-label');
		}

		$($('.field-prop-input-box').find('span.form-title')).html('Number of digits allowed');
		$($('.field-prop-input-box').find('input')[0]).val(field.fieldConf.maxDigits);

		//Drop down field property
		$($('.field-prop-drop-down')).css('display', 'block');
		$('.field-prop-drop-down').find('select')[0].sumo.unSelectAll();
		$('.field-prop-drop-down').find('select')[0].sumo.selectItem(field.fieldConf.noOfDecimalPlaces);
		return;
	}
	if (fieldType == 'currency') {

		//Input box field Property
		$($('.field-prop-input-box')).css('display', 'block');

		$($('.field-prop-input-box').find('span.form-title')).html('Number of digits allowed');
		$($('.field-prop-input-box').find('input')[0]).val(field.fieldConf.maxDigits);

		$($('#field-prop-array-chkbx').parent()).css('display', 'block');
		if (field?.fieldConf?.isMultipleEntriesAllowed) {
			$('#field-prop-array-chkbx').prop('checked', true);
			$('#field-prop-array-chkbx').siblings('.entriesallowedpt').removeClass('d-none').find('input.form-control').val(field.fieldConf.maxEntriesAllowed);
			$('#field-prop-array-chkbx').siblings('.entriesallowedpt').removeClass('d-none').find('.form-group.upper-group').addClass('not-mid');
		} else {
			$('#field-prop-array-chkbx').siblings('.entriesallowedpt').addClass('d-none').find('input.form-control').val('');
			$('#field-prop-array-chkbx').prop('checked', false);
		}

		if (field.opType == 'create') {
			$('#field-prop-array-chkbx').prop('disabled', false);
			$('label[for="field-prop-array-chkbx"]').removeClass('disable-label');
		} else {
			$('#field-prop-array-chkbx').prop('disabled', true);
			$('label[for="field-prop-array-chkbx"]').addClass('disable-label');
		}

		//Drop down field property
		$($('.field-prop-drop-down')).css('display', 'block');
		$('.field-prop-drop-down').find('select')[0].sumo.selectItem(field.fieldConf.noOfDecimalPlaces);
		return;
	}
	if (fieldType == 'date') {
		$($('#field-prop-array-chkbx').parent()).css('display', 'block');
		if (field?.fieldConf?.isMultipleEntriesAllowed) {
			$('#field-prop-array-chkbx').prop('checked', true);
			$('#field-prop-array-chkbx').siblings('.entriesallowedpt').removeClass('d-none').find('input.form-control').val(field.fieldConf.maxEntriesAllowed);
			$('#field-prop-array-chkbx').siblings('.entriesallowedpt').removeClass('d-none').find('.form-group.upper-group').addClass('not-mid');
		} else {
			$('#field-prop-array-chkbx').siblings('.entriesallowedpt').addClass('d-none').find('input.form-control').val('');
			$('#field-prop-array-chkbx').prop('checked', false);
		}

		if (field.opType == 'create') {
			$('#field-prop-array-chkbx').prop('disabled', false);
			$('label[for="field-prop-array-chkbx"]').removeClass('disable-label');
		} else {
			$('#field-prop-array-chkbx').prop('disabled', true);
			$('label[for="field-prop-array-chkbx"]').addClass('disable-label');
		}

		return;
	}
	if (fieldType == 'date_time') {
		$($('#field-prop-array-chkbx').parent()).css('display', 'block');
		if (field?.fieldConf?.isMultipleEntriesAllowed) {
			$('#field-prop-array-chkbx').prop('checked', true);
			$('#field-prop-array-chkbx').siblings('.entriesallowedpt').removeClass('d-none').find('input.form-control').val(field.fieldConf.maxEntriesAllowed);
			$('#field-prop-array-chkbx').siblings('.entriesallowedpt').removeClass('d-none').find('.form-group.upper-group').addClass('not-mid');
		} else {
			$('#field-prop-array-chkbx').siblings('.entriesallowedpt').addClass('d-none').find('input.form-control').val('');
			$('#field-prop-array-chkbx').prop('checked', false);
		}

		if (field.opType == 'create') {
			$('#field-prop-array-chkbx').prop('disabled', false);
			$('label[for="field-prop-array-chkbx"]').removeClass('disable-label');
		} else {
			$('#field-prop-array-chkbx').prop('disabled', true);
			$('label[for="field-prop-array-chkbx"]').addClass('disable-label');
		}
		return;
	}
	if (fieldType == 'pick_list') {
		$('.zc-pick').css('display', 'block');

		let options = field.fieldConf.listOfOptions;
		// removing old options from the previous pop-ups to populate new ones
		$('.pick-list-options').remove();
		if (options.length != 0) {
			for (let i = 0; i < options.length; i++) {
				$('#EditProperties1 div.zc-pick div.zc-pick-scroll').append(getOptionRowForPickList(options[i]));
				$('#EditProperties1 div.zc-pick div.zc-pick-scroll').mCustomScrollbar("destroy");
				$('#EditProperties1 div.zc-pick div.zc-pick-scroll').mCustomScrollbar();
			}
		}
		return;
	}
	if (fieldType == 'multi_select') {

		$('.zc-pick').css('display', 'block');

		let options = field.fieldConf.listOfOptions;
		// removing old options from the previous pop-ups to populate new ones
		$('.pick-list-options').remove();

		if (options.length != 0) {

			for (let i = 0; i < options.length; i++) {
				$('div.zc-pick div.zc-pick-scroll').append(getOptionRowForPickList(options[i]));
				$('#EditProperties1 div.zc-pick div.zc-pick-scroll').mCustomScrollbar("destroy");
				$('#EditProperties1 div.zc-pick div.zc-pick-scroll').mCustomScrollbar();
			}
		}
		return;
	}
	if (fieldType == 'url') {

		$($('#field-prop-array-chkbx').parent()).css('display', 'block');
		if (field?.fieldConf?.isMultipleEntriesAllowed) {
			$('#field-prop-array-chkbx').prop('checked', true);
			$('#field-prop-array-chkbx').siblings('.entriesallowedpt').removeClass('d-none').find('input.form-control').val(field.fieldConf.maxEntriesAllowed);
			$('#field-prop-array-chkbx').siblings('.entriesallowedpt').removeClass('d-none').find('.form-group.upper-group').addClass('not-mid');
		} else {
			$('#field-prop-array-chkbx').siblings('.entriesallowedpt').addClass('d-none').find('input.form-control').val('');
			$('#field-prop-array-chkbx').prop('checked', false);
		}

		$($('#field-prop-unique-chkbx').parent()).css('display', 'block');
		if (field.isUnique) {
			$('#field-prop-unique-chkbx').prop('checked', true);
		} else {
			$('#field-prop-unique-chkbx').prop('checked', false);
		}

		if (field.opType == 'create') {
			$('#field-prop-array-chkbx').prop('disabled', false);
			$('label[for="field-prop-array-chkbx"]').removeClass('disable-label');

			$uniqueCheckBoxElem.prop('disabled', false).siblings('label').removeClass('disable-label');
		} else {
			$('#field-prop-array-chkbx').prop('disabled', true);
			$('label[for="field-prop-array-chkbx"]').addClass('disable-label');

			$uniqueCheckBoxElem.prop('disabled', true).siblings('label').addClass('disable-label');
		}

		//Input box field Property
		$($('.field-prop-input-box')).css('display', 'block');

		$($('.field-prop-input-box').find('span.form-title')).html('Number of characters allowed');
		$($('.field-prop-input-box').find('input')[0]).val(field.fieldConf.maxLength);

		return;
	}
	if (fieldType == 'checkbox') {
		//No actions for now
		return;
	}
	if (fieldType == 'file_upload') {
		$($('#field-prop-array-chkbx').parent()).css('display', 'block');
		if (field?.fieldConf?.isMultipleEntriesAllowed) {
			$('#field-prop-array-chkbx').prop('checked', true);
			$('#field-prop-array-chkbx').siblings('.entriesallowedpt').removeClass('d-none').find('input.form-control').val(field.fieldConf.maxEntriesAllowed);
			$('#field-prop-array-chkbx').siblings('.entriesallowedpt').removeClass('d-none').find('.form-group.upper-group').addClass('not-mid');
		} else {
			$('#field-prop-array-chkbx').siblings('.entriesallowedpt').addClass('d-none').find('input.form-control').val('');
			$('#field-prop-array-chkbx').prop('checked', false);
		}

		if (field.opType == 'create') {
			$('#field-prop-array-chkbx').prop('disabled', false);
			$('label[for="field-prop-array-chkbx"]').removeClass('disable-label');
		} else {
			$('#field-prop-array-chkbx').prop('disabled', true);
			$('label[for="field-prop-array-chkbx"]').addClass('disable-label');
		}

		$('#EditProperties1 .file-upload-extension-dropdown').removeClass('d-none');
		$('#EditProperties1 .file-upload-size-limit-div').removeClass('d-none');
		for (let index = 0; index < field.fieldConf.allowedExtension.length; index++) {
			$('#EditProperties1 .file-upload-extension-dropdown .custom-new-select')[0].sumo.selectItem(field.fieldConf.allowedExtension[index]);
		}
		$("#EditProperties1 .max-file-size-input").val(field.fieldConf.maxSize.size);
		$("#EditProperties1 .min-file-size-input").val(field.fieldConf.minSize.size);
		$("#EditProperties1 .min-file-size-unit")[0].sumo.selectItem(field.fieldConf.minSize.unit);
		$("#EditProperties1 .max-file-size-unit")[0].sumo.selectItem(field.fieldConf.maxSize.unit);
	}
}

function setupFieldPropertyEditPopUpForNewField(fieldType) {
	$("#new-field-type-input").val(fieldType);

	let fieldId = "F" + (fieldVirtualId - 1);
	let icon = getIconForFieldType(fieldType, false);

	$('#addNewFieldProperty .zc-popup-title').find('img').attr('src', icon);

	// Reseting error boxes

	$('#addNewFieldProperty .error-msg').removeClass('error-msg');

	// Resetting unique checkbox value
	$('#add-new-field-prop-unique-chkbx').prop('checked', false);
	// Resetting searchable checkbox value
	$("#add-new-field-prop-search-chkbx").prop("checked", false);

	$($('#add-new-field-prop-unique-chkbx').parent()).css('display', 'none');
	$($('#add-new-field-prop-search-chkbx').parent()).css('display', 'none');
	$($('#add-new-field-prop-array-chkbx').parent()).css('display', 'none');
	$($('#add-new-field-prop-quick-add-chkbx').parent()).css('display', 'none');

	$("#add-new-field-prop-mand-chkbx").prop("checked", false);
	$("#add-new-field-prop-unique-chkbx").prop("checked", false);
	$("#add-new-field-prop-search-chkbx").prop("checked", false);
	$("#add-new-field-prop-array-chkbx").prop("checked", false);

	$($('#addNewFieldProperty .field-prop-input-box')).css('display', 'none');
	$($('#addNewFieldProperty .field-prop-drop-down')).css('display', 'none');

	$('#addNewFieldProperty .zc-pick').css('display', 'none');

	//d-none class also hides the element
	$('#addNewFieldProperty .file-upload-extension-dropdown').addClass('d-none');
	$('#addNewFieldProperty .file-upload-size-limit-div').addClass('d-none');

	// Removing Error boxes for label input box
	$('#addNewFieldProperty .error-field-label').css('display', 'none');
	$('#add-new-field-prop-label').parent().removeClass('error-msg');

	// Resetting array checkbox and maxEntriesAllowed box value 
	$('.entriesallowedpt .invalid-max-entries').addClass('d-none').text('');
	$('.entriesallowedpt').addClass('d-none').find('.form-group.upper-group').removeClass('error-msg not-mid');
	$($('#add-new-field-prop-array-chkbx')).prop('checked', false);
	$('.entriesallowedpt').addClass('d-none').find('input.form-control').val('');


	// Removing Error boxes for prop input box 1
	$('#addNewFieldProperty .field-prop-input-box').find('span.error-text').css('display', 'none');
	$('#addNewFieldProperty .field-prop-input-box').find('div.form-group').removeClass('error-msg');
	$($('#add-new-field-prop-search-chkbx').parent()).css('display', 'block');


	if ($('#addNewFieldProperty').find('.add-field-source-module-list').length > 0) {
		fetchFieldsOrNot = false;
		$('#addNewFieldProperty').find('.add-field-source-module-list')[0].sumo.unSelectAll();
		$('#addNewFieldProperty').find('.add-field-source-module-list')[0].sumo.selectItem(0);
		fetchFieldsOrNot = true;
	}

	if (fieldType == 'single_line') {

		$($('#add-new-field-prop-unique-chkbx').parent()).css('display', 'block');
		$($('#add-new-field-prop-array-chkbx').parent()).css('display', 'block');

		//Input box field Property
		$($('#addNewFieldProperty .field-prop-input-box')).css('display', 'block');

		$($('#addNewFieldProperty .field-prop-input-box').find('span.form-title')).html('Number of characters allowed');
		$('#addNewFieldProperty .field-prop-input-box').find('input').val('30');

		return;
	}
	if (fieldType == 'multi_line') {

		$($('#addNewFieldProperty .field-prop-input-box')).css('display', 'block');
		$($('#add-new-field-prop-array-chkbx').parent()).css('display', 'block');

		$($('#addNewFieldProperty .field-prop-input-box').find('span.form-title')).html('Number of characters allowed');
		$('#addNewFieldProperty .field-prop-input-box').find('input').val('300');

		return;
	}
	if (fieldType == 'email') {

		// Unique CheckBox
		$($('#add-new-field-prop-unique-chkbx').parent()).css('display', 'block');
		$($('#add-new-field-prop-array-chkbx').parent()).css('display', 'block');
		return;
	}
	if (fieldType == 'mobile') {
		// Unique CheckBox
		$($('#add-new-field-prop-unique-chkbx').parent()).css('display', 'block');
		$($('#add-new-field-prop-array-chkbx').parent()).css('display', 'block');
		return;
	}
	if (fieldType == 'integer') {

		//Input box field Property
		$($('#addNewFieldProperty .field-prop-input-box')).css('display', 'block');
		$($('#add-new-field-prop-array-chkbx').parent()).css('display', 'block');
		$($('#add-new-field-prop-unique-chkbx').parent()).css('display', 'block');

		$($('#addNewFieldProperty .field-prop-input-box').find('span.form-title')).html('Number of digits allowed');
		$('#addNewFieldProperty .field-prop-input-box').find('input').val('15');

	}
	if (fieldType == 'percent') {
		//No actions for now
		$($('#add-new-field-prop-array-chkbx').parent()).css('display', 'block');
		return;
	}
	if (fieldType == 'decimal') {

		//Input box field Property
		$($('#add-new-field-prop-array-chkbx').parent()).css('display', 'block');
		$($('#addNewFieldProperty .field-prop-input-box')).css('display', 'block');

		$($('#addNewFieldProperty .field-prop-input-box').find('span.form-title')).html('Number of digits allowed');
		$('#addNewFieldProperty .field-prop-input-box').find('input').val('15');

		//Drop down field property
		$($('#addNewFieldProperty .field-prop-drop-down')).css('display', 'block');
		return;
	}
	if (fieldType == 'currency') {

		$($('#add-new-field-prop-array-chkbx').parent()).css('display', 'block');
		//Input box field Property
		$($('#addNewFieldProperty .field-prop-input-box')).css('display', 'block');

		$($('#addNewFieldProperty .field-prop-input-box').find('span.form-title')).html('Number of digits allowed');
		$('#addNewFieldProperty .field-prop-input-box').find('input').val('10');

		//Drop down field property
		$($('#addNewFieldProperty .field-prop-drop-down')).css('display', 'block');
		return;
	}
	if (fieldType == 'date') {
		$($('#add-new-field-prop-array-chkbx').parent()).css('display', 'block');
		//No actions for now
		return;
	}
	if (fieldType == 'date_time') {
		$($('#add-new-field-prop-array-chkbx').parent()).css('display', 'block');
		//No actions for now
		return;
	}
	if (fieldType == 'pick_list') {
		$('#addNewFieldProperty .zc-pick').css('display', 'block');
		let optionsForSelectTypeField = $('.zc-pick .form-group-remove');
		for(let idx = 1; idx< optionsForSelectTypeField.length; idx++){
			$($(optionsForSelectTypeField)[idx]).trigger('click');
		}
		$($(optionsForSelectTypeField)[0]).parent().find('input.form-control').val('Option 1');
		return;
	}
	if (fieldType == 'multi_select') {
		$('#addNewFieldProperty .zc-pick').css('display', 'block');
		let optionsForSelectTypeField = $('.zc-pick .form-group-remove');
		for(let idx = 1; idx< optionsForSelectTypeField.length; idx++){
			$($(optionsForSelectTypeField)[idx]).trigger('click');
		}
		$($(optionsForSelectTypeField)[0]).parent().find('input.form-control').val('Option 1');
		return;
	}
	if (fieldType == 'url') {

		$($('#add-new-field-prop-array-chkbx').parent()).css('display', 'block');
		$($('#add-new-field-prop-unique-chkbx').parent()).css('display', 'block');

		//Input box field Property
		$($('#addNewFieldProperty .field-prop-input-box')).css('display', 'block');

		$($('#addNewFieldProperty .field-prop-input-box').find('span.form-title')).html('Number of characters allowed');
		$('#addNewFieldProperty .field-prop-input-box').find('input').val('200');

		return;
	}
	if (fieldType == 'checkbox') {
		//No actions for now
		return;
	}
	if (fieldType == 'file_upload') {
		$('#addNewFieldProperty .file-upload-extension-dropdown').removeClass('d-none');
		$('#addNewFieldProperty .file-upload-size-limit-div').removeClass('d-none');
		$($('#add-new-field-prop-array-chkbx').parent()).css('display', 'block');
	}
}

function handleCheckboxChange() {
	let changeallowpt = $(this).closest('.zc-checkbox').find('.entriesallowedpt');
	let optionChecked = $(this).is(':checked');
	if (optionChecked) {
		changeallowpt.removeClass('d-none');
	} else {
		changeallowpt.addClass('d-none');
	}

	if($(event.srcElement).hasClass('class-for-linking')){
		let seletedSourceModuleId = $(this).parents('#addNewFieldProperty').find('.add-field-source-module-list').val();
		if (seletedSourceModuleId != undefined && seletedSourceModuleId != -1) {
			 let sourceFieldDropdown = $(this).parents('#addNewFieldProperty').find('.add-field-source-field-list');
			 let fieldType = $('#new-field-type-input').val();
			populateSourceFieldsDropdownByModuleIdAndFieldType(seletedSourceModuleId, sourceFieldDropdown, -1, fieldType, optionChecked);
		}
	}

}

function isValidFieldPropertyDataForNewField(fieldType) {

	let isunique = $("#add-new-field-prop-unique-chkbx").is(":checked");
	let isArray = $("#add-new-field-prop-array-chkbx").is(":checked");

	if (isunique && isArray) {
		$('.unique-array-error').removeClass('d-none');
		return false
	} else {
		$('.unique-array-error').addClass('d-none');
	}

	if (fieldType == 'single_line' || fieldType == 'multi_line' || fieldType == 'url') {

		let maxLength = $('#addNewFieldProperty .field-prop-input-box').find('input').val();

		if (isNaN(maxLength) || (fieldType == 'single_line' && parseInt(maxLength) > MAX_LENGTH_SINGLE_LINE)
			|| (fieldType == 'multi_line' && parseInt(maxLength) > MAX_LENGTH_MULTI_LINE)
			|| (fieldType == 'url' && parseInt(maxLength) > MAX_LENGTH_URL)) {
			// Invalid input data either string/exceeds length

			$('#addNewFieldProperty .field-prop-input-box').find('span.error-text').css('display', 'block');
			$('#addNewFieldProperty .field-prop-input-box').find('div.form-group').addClass('error-msg');

			return false;
		}
	}

	if (fieldType == "integer" || fieldType == "decimal" || fieldType == "currency") {
		let maxDigits = $("#addNewFieldProperty .field-prop-input-box").find("input").val();

		if (isNaN(maxDigits) || Number(maxDigits) <= 0 ||
			(fieldType == "integer" && Number(maxDigits) > MAX_DIGITS_INTEGER) ||
			(fieldType == "decimal" && Number(maxDigits) > MAX_DIGITS_DECIMAL) ||
			(fieldType == "currency" && Number(maxDigits) > MAX_DIGITS_CURRENCY)
		) {
			// Invalid input data either string/exceeds max digits

			$("#addNewFieldProperty .field-prop-input-box").find("span.error-text").css("display", "block");
			$("#addNewFieldProperty .field-prop-input-box").find("div.form-group").addClass("error-msg");
			return false;
		}
	}

	if (fieldType == 'pick_list' || fieldType == 'multi_select') {

		let optionsDiv = $('#addNewFieldProperty .pick-list-options input');

		let isValid = true;

		for (let i = 0; i < optionsDiv.length; i++) {
			let value = $(optionsDiv[i]).val();

			if (value.trim() == '') {
				isValid = false;
				$(optionsDiv[i]).parent('div').addClass('error-msg');
			}
		}
		if (!isValid) {
			return isValid;
		}
	}

	if (fieldType == 'file_upload') {
		let fileExtensionDropdown = $("#addNewFieldProperty .file-upload-extension-dropdown .custom-new-select");
		let isValid = false;
		if (fileExtensionDropdown.val() != null && fileExtensionDropdown.val() != '') {
			$('#addNewFieldProperty .extension-dropdown').parents('.form-group').removeClass('error-msg');
			$('#addNewFieldProperty .extension-dropdown').addClass('d-none');
			isValid = true;
		} else {
			$('#addNewFieldProperty .extension-dropdown').parents('.form-group').addClass('error-msg');
			$('#addNewFieldProperty .extension-dropdown').removeClass('d-none');
		}

		let maxSize = $("#addNewFieldProperty .max-file-size-input").val().trim();
		let maxSizeUnit = $("#addNewFieldProperty .max-file-size-unit").val();
		if ((maxSizeUnit == "MB" && maxSize > 30) || (maxSizeUnit == "KB" && maxSize > 30000)) {
			crm.showErrorMsg("Max file size can be upto 30MB only.");
			isValid = false;
		}

		let minSize = $("#addNewFieldProperty .min-file-size-input").val().trim();
		let minSizeUnit = $("#addNewFieldProperty .min-file-size-unit").val();
		if ((minSizeUnit == "MB" && minSize > 30) || (minSizeUnit == "KB" && minSize > 30000)) {
			crm.showErrorMsg("Minimum file size cannot be greater than 30MB.");
			isValid = false;
		}
		if (minSize < 0 || maxSize < 0) {
			crm.showErrorMsg("File size cannot be negative");
			isValid = false;
		}
		if ((minSize >= maxSize) && (maxSizeUnit == minSizeUnit)) {
			crm.showErrorMsg("Minimum file size cannot be greater than maximum file size.");
			isValid = false;
		}

		return isValid;
	}

	//valid input
	$('#addNewFieldProperty .field-prop-input-box').find('span.error-text').css('display', 'none');
	$('#addNewFieldProperty .field-prop-input-box').find('div.form-group').removeClass('error-msg');;

	return true;
}

function getPositionOfSectionByLabel(sectionLabel) {
	let allSectionElems = $('.zc-standard-form .zc-standard-dottedbox .section-label');
	for (let indx = 0; indx < allSectionElems.length; indx++) {

		if ($(allSectionElems[indx]).text() === sectionLabel) {
			return (indx + 1);
		}
	}

	return -1;
}

function getSectionIdFieldIdToFieldObjForPageLayoutData() {
	let sectionIdFieldIdToFieldObj = {};

	for (let secIndex = 0; secIndex < pageLayoutData.layout.sections.length; secIndex++) {
		let section = pageLayoutData.layout.sections[secIndex];

		for (let fieldIndex = 0; fieldIndex < section.fields.length; fieldIndex++) {
			let field = section.fields[fieldIndex];

			let sectionIdFieldId = ((section.id != undefined) ? section.id : section.virtualId) + "-" + ((field.id != undefined) ? field.id : field.virtualId);
			sectionIdFieldIdToFieldObj[sectionIdFieldId] = field;
		}
	}

	return sectionIdFieldIdToFieldObj;
}

function removeFieldFromSectionAndAddToTargetSectionInPageLayout(actionField, fieldId, targetSectionId) {
	for (let secIndex = 0; secIndex < pageLayoutData.layout.sections.length; secIndex++) {
		let section = pageLayoutData.layout.sections[secIndex];
		let sectionIdOrVirtualId = section.id != null ? section.id : section.virtualId;
		if (sectionIdOrVirtualId == targetSectionId) {
			actionField['opType'] = 'update';
			section.fields.push(actionField);
			continue;
		}
		for (let fieldIndex = 0; fieldIndex < section.fields.length; fieldIndex++) {
			let field = section.fields[fieldIndex];
			if (field.id == fieldId) {
				section.fields.splice(fieldIndex, 1);
			}
		}
	}
}

function getSectionIdByFieldId(fieldId) {
	for (let secIndex = 0; secIndex < pageLayoutData.layout.sections.length; secIndex++) {
		let section = pageLayoutData.layout.sections[secIndex];
		for (let fieldIndex = 0; fieldIndex < section.fields.length; fieldIndex++) {
			let field = section.fields[fieldIndex];
			if (field.id == fieldId || field.virtualId == fieldId) {
				return section.id != null ? section.id : section.virtualId;
			}
		}
	}
}

function getFieldPositionInPageLayoutData(fieldId) {
	for (let secIndex = 0; secIndex < pageLayoutData.layout.sections.length; secIndex++) {
		let section = pageLayoutData.layout.sections[secIndex];
		for (let fieldIndex = 0; fieldIndex < section.fields.length; fieldIndex++) {
			let field = section.fields[fieldIndex];
			if (field.id == fieldId || field.virtualId == fieldId) {
				return field.position;
			}
		}
	}
}

function getNumberOfSections() {
	return $('.drag-section').find('.zc-standard-dottedbox').length - 1;
}

function hideNoSectionsElement() {
	$("#no-section-found").addClass('d-none');
}

function showNoSectionsElement() {
	$("#no-section-found").removeClass('d-none');
}

function populateSourceFieldsDropdownByModuleIdAndFieldType(selectedSourceModuleId, sourceFieldDropdown, sourceFieldId, fieldType, isMultipleEntriesChecked) {
	let url;
	url = "/api/v1/modules/" + selectedSourceModuleId + "/fields-by-type?fieldType=" + fieldType + "&isArray=" + isMultipleEntriesChecked;
	if (isTemplateLayout) {
		url = mappings.DRAFT_MODULES_FIELDS_BY_FIELD_TYPE.replace("{moduleId}", selectedSourceModuleId) + "?fieldType=" + fieldType;
	}
	$.ajax({
		url: url,
		type: "GET"
	})
		.success(function (result) {
			for (let i = sourceFieldDropdown.find('option').length; i >= 1; i--) {
				sourceFieldDropdown[0].sumo.remove(i - 1);
			}
			$.each(result, function (index, field) {
				sourceFieldDropdown[0].sumo.add(field.id, field.label);
			});
			sourceFieldDropdown[0].sumo.add(-1, "None", 0);
			sourceFieldDropdown[0].sumo.unSelectAll();
			sourceFieldDropdown[0].sumo.selectItem("" + sourceFieldId);
		})
		.error(function (result) {
			crm.showErrorMsg("");
		});
}

function setupModulesListForAddingModuleInLayout() {
	let scope = "ORGANIZATION";
	let url = mappings.MODULES + "?scope=" + scope + "&referenceId=" + templateId;
	if (isTemplateLayout) {
		scope = "DRAFT";
		url = mappings.DRAFT_MODULES + "?scope=" + scope + "&referenceId=" + templateId;
	}

	$.ajax({
		url: url,
		type: "GET",
		contentType: "application/json",
	}).success(function (result) {
		let modulesListDropdown = $('#addNewModuleInLayout .selectmoduleclk .custom-new-select');

		//removing previous options from list
		for (let index = 1; index < modulesListDropdown.length; index++) {
			modulesListDropdown[0].sumo.remove(index);
		}

		//populating list with modules
		let position = 0;
		for (let index = 0; index < result.length; index++) {
			let moduleSection = result[index];
			let isModuleAlreadyAssociated = false;
			for (let y = 0; y < pageLayoutData.layout.sections.length; y++) {
				if (pageLayoutData.layout.sections[y].type == "module" && pageLayoutData.layout.sections[y].moduleId == moduleSection.id) {
					isModuleAlreadyAssociated = true;
					break;
				}
			}
			if (moduleSection.id != selectedModuleId && !isModuleAlreadyAssociated) {
				position += 1;
				modulesListDropdown[0].sumo.add(moduleSection.id, moduleSection.label, position);
			}
		}
	}).error(function () {
		crm.showErrorMsg("Some error occured while getting modules")
	});
}

function isValidSectionLabel(label, element) {

	if (label == '' || typeof label === "undefined") {
		element.parents('.form-group.upper-group').addClass('error-msg');
		element.parents('.form-group.upper-group').find('.error-text.d-none span.error-msg-tag').text('Invalid section label');
		element.parents('.form-group.upper-group').find('.error-text.d-none').removeClass('d-none');
		return false;
	}

	for (let secIndex = 0; secIndex < pageLayoutData.layout.sections.length; secIndex++) {
		let section = pageLayoutData.layout.sections[secIndex];
		if (section.label === label) {
			element.parents('.form-group.upper-group').addClass('error-msg');
			element.parents('.form-group.upper-group').find('.error-text.d-none span.error-msg-tag').text('Section label already exists');
			element.parents('.form-group.upper-group').find('.error-text.d-none').removeClass('d-none');
			return false;
		}
	}
	element.parents('.form-group.upper-group').removeClass('error-msg');
	element.parents('.form-group.upper-group').find('.error-text').addClass('d-none');
	return true;
}

function setupFieldsForModuleTypeSection(sectionId, sectionName, sectionModuleId) {
	let url = "/api/v1/modules/" + sectionModuleId + "/fields";
	if (isTemplateLayout) {
		url = mappings.DRAFT_MODULES_FIELDS.replace("{moduleId}", sectionModuleId);
	}
	$(".selectmoduleclk").removeClass("error-msg");
	$(".selectmoduleclk .error-text").addClass('d-none');
	$.ajax({
		url: url,
		type: "GET",
		data: { isSearchable: true }
	})
		.success(function (result) {
			$('ul#module-section-fields-edit li:visible').remove();
			let sectionFields = [];
			for (let index = 0; index < pageLayoutData.layout.sections.length; index++) {
				if (pageLayoutData.layout.sections[index].id == sectionId || pageLayoutData.layout.sections[index].virtualId == sectionId) {
					sectionFields = pageLayoutData.layout.sections[index].fields;
				}
			}
			for (let index = 0; index < result.length; index++) {
				let clonedElement = $('#renameModuleInLayout li.li-to-clone.d-none').clone();
				$(clonedElement).removeClass('li-to-clone').removeClass('d-none');
				$(clonedElement).find('input').attr("id", "module-field-id-" + result[index].id);
				$(clonedElement).find('label').attr("for", "module-field-id-" + result[index].id);
				$(clonedElement).find('label').text(result[index].label);
				$(clonedElement).find('input').prop('checked', false);
				for (let y = 0; y < sectionFields.length; y++) {
					if (sectionFields[y].id == result[index].id) {
						$(clonedElement).find('input').prop('checked', true);
						break;
					}
				}
				$(clonedElement).attr('data-type', JSON.stringify(result[index].fieldConf));
				$(clonedElement).attr('data-field-permission', JSON.stringify(result[index].permissions));
				$("#module-section-fields-edit").append(clonedElement);
			}
		})
		.error(function () {
			crm.showErrorMsg("Some error occured while fetching fields for module");
		});
}

function updateModuleSectionFields(section, fieldsToDisplay) {
	let newSectionFields = [];
	for (let index = 0; index < fieldsToDisplay.length; index++) {
		newSectionFields.push(fieldsToDisplay[index]);
		if (fieldsToDisplay[index].opType == "create") {
			let liElement = $('<li class="zc-disabled"></li>');
			let fieldDiv = getFieldInputBox(fieldsToDisplay[index].id, fieldsToDisplay[index].fieldConf.type, fieldsToDisplay[index].label);
			let fieldELement = liElement.html(fieldDiv);
			$($('.zc-standard-dottedbox .section-label[data-id=' + section.id + ']')
				.parents('.zc-standard-dottedbox').find('.zc-standard-boxfiled .field-panel')[index % 2])
				.append(fieldELement);
		} else {
			$('.zc-standard-dottedbox .section-label[data-id=' + section.id + ']')
				.parents('.zc-standard-dottedbox').find('input[data=' + fieldsToDisplay[index].id + ']')
				.parents('li.zc-disabled').remove();
		}
	}
	let newSectionObj = {
		virtualId: section.id != null ? section.id : section.virtualId,
		opType: 'update',
		label: section.label,
		position: section.position,
		fields: [],
		layoutId: selectedLayoutId,
		type: 'module'
	};
	newSectionObj.fields = newSectionFields;
	sectionInfo.push(newSectionObj);
	pageLayoutData.layout.sections.push(newSectionObj);
	let moduleInfoObj = { "moduleId": section.moduleId, "moduleFields": newSectionFields, "virtualSectionId": section.id };
	modulesInfo.push(moduleInfoObj);
}