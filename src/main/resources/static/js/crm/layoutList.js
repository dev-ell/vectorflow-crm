// exposing namespaces in global scope
window.crm = window.crm || {};
window.crm.module = window.crm.module || {};
window.crm.module.layout = window.crm.module.layout || {};

// IIFE
(function (wd, doc, $, module, undefined) {

  let validNewLayoutName = false;
  let currentRoles=[];
  let currentLayoutLabel;

  //URLs used
  const BASE_URL = "/api/v1/modules/";
  const LAYOUT_LABEL_CHECK_URL = BASE_URL + selectedModuleId + "/layouts/exists?label=" ;

  $(doc).ready(function () {
    $("#new-layout-name").on("blur", function (event) {
      let name = $("#new-layout-name").val();
      if (name == null || name == "") {
        $("div.title-div").addClass("error-msg");
        $("div.title-div span.error-text").css({ display: "block" });
        $("div.title-div span.error-msg-tag").html('Please specify form name');
        validNewLayoutName = false;
      }
      else{
        let checkUrl = LAYOUT_LABEL_CHECK_URL + name;
        $.ajax({
          url: checkUrl,
          type: "GET",
        }).complete(function (result) {
          if (result.responseText == "true") {
            $("div.title-div").addClass("error-msg");
            $("div.title-div span.error-text").css({ display: "block" });
            $("div.title-div span.error-msg-tag").html('Form name already exists');
            validNewLayoutName = false;
          } else {
            validNewLayoutName = true;
            $(".title-div").removeClass("error-msg");
            $(".title-div .error-text").css({ display: "none" });
          }
        });
      }
   });

    $(".renamelayoutclk").on("click", function () {
      $("body").addClass("hidden-scroll");
      $("#RenameLayoutName").addClass("open-it");
    });

    $(".layoutpermissionlclk").on("click", function () {
      $("body").addClass("hidden-scroll");
      $("#FormPermissionMiddle").addClass("open-it");
    });

    $(".clone-layout").on("click", function () {
      $("body").addClass("hidden-scroll");
      $("#AddNewLayoutModel").addClass("open-it");
      let cloneLayoutId = $(this).parent().parent().parent().parent().attr('data-layout-id');
      $("#selected-layout-to-clone")[0].sumo.unSelectAll();
      $("#selected-layout-to-clone")[0].sumo.selectItem(cloneLayoutId);
    });

    //reset layout form on close
    $("#AddNewLayoutModel .closepop, #AddNewLayoutModel .zc-close").on("click", function () {
      module.layout.setNewLayoutForm();
    });

    $('#AlertModel .zc-popup-close').on('click', function(){
      $("#AlertModel").removeClass('open-it');
    });

    $('#AlertModel .closepop').on('click', function(){
      $("#AlertModel").removeClass('open-it');
      let layoutId = $('#hidden-custom-attr-span').attr('hidden-custom-attr');
      module.layout.changeStatusToInactive(layoutId)
      // $('table.hovertable tbody tr[tr-layout-id-attr="' + layoutId + '"]').find('.switchcheck input:checkbox').prop('checked', true);
    });

    $('#AssignNewFormModel .closepop').on('click', function(){
      $("#AssignNewFormModel").removeClass('open-it');
    });

    $('#AssignNewFormModel select').SumoSelect({ search: true, searchText: 'Type here.' });

    $('.switchcheck input:checkbox').change(function(){
      let layoutId = $(this).parents('tr').attr('tr-layout-id-attr');
      $('#hidden-custom-attr-span').attr('hidden-custom-attr', layoutId);
      if($(this).is(":checked")) {
        let url ="/api/v1/modules/"+selectedModuleId+"/layouts/"+layoutId + "/active-layout-exists";
        $.ajax({
          url: url,
          type: "GET",
        })
        .success(function(result){
          if(result){
            crm.showErrorMsg("Cannot enable this form as an active form already exists for the roles.");
            $('table.hovertable tbody tr[tr-layout-id-attr="' + layoutId + '"]').find('.switchcheck input:checkbox').prop('checked', false);
          } else {
            module.layout.changeStatusToActive(layoutId);
          }
        })
        .error(function(){
          crm.showErrorMsg("Some error occured");
        });
      } else {
        $("#AlertModel").addClass('open-it');
      }
  });

  $('#AssignNewFormModel .assignsuccess').on('click', function(){
    let targetLayoutId = $('#AssignNewFormModel select').val();
    if(targetLayoutId == null || targetLayoutId == undefined){
      $('#AssignNewFormModel .error-text').removeClass('d-none');
      $('#AssignNewFormModel .form-group.upper-group.not-mid').addClass('error-msg');
      $('#AssignNewFormModel .error-msg-tag').text('Select atleast one layout');
      return;
    }
    let targetLayoutLabel = $('#AssignNewFormModel select').find(':selected').text();
    let layoutId = $('#hidden-custom-attr-span').attr('hidden-custom-attr');
    let url ="/api/v1/modules/"+selectedModuleId+"/layouts/"+layoutId + "/assign-layout/" + targetLayoutId;
    $.ajax({
      url: url,
      type: "GET",
    })
    .success(function(){
      $("#AssignNewFormModel").removeClass('open-it');
      // crm.showSuccessMsg('Successfully assigned ' + targetLayoutLabel + ' to roles of disabled layout');
      location.reload();
    })
    .error(function(){
      crm.showErrorMsg("Some error occured");
    });
  });

  $('#FormPermissionMiddle .zc-popup-close').on('click', function(){
    //remove errors
    $('#FormPermissionMiddle .roles-div').removeClass('error-msg');
    $('#FormPermissionMiddle span.error-text').addClass('d-none');
    $("#FormPermissionMiddle").removeClass('open-it');
  });

  });

  module.layout.openAssignNewLayoutToRole = function(moduleId){
    $("#AlertModel").removeClass('open-it');
    $("#AssignNewFormModel").addClass('open-it');
    let url = "/api/v1/modules/"+moduleId+"/layouts/active";
    $.ajax({
      url: url,
      type: "GET",
    }).success(function (result) {
      for (let i = 0; i < result.length; i++) {
        if($('#hidden-custom-attr-span').attr('hidden-custom-attr') != result[i].id){
          $("#AssignNewFormModel select")[0].sumo.add(result[i].id, result[i].label);
        }
      }
    });
  };

  module.layout.renameLayout = function(label, layoutId, moduleId) {
    $(".rename-layout-div").removeClass("error-msg");
    $(".error-rename-layout").css({ display: "none" });
    $(".rename-text-box").val(label);
    $(".module-id-text-box").val(moduleId);
    $(".layout-id-text-box").val(layoutId);
    currentLayoutLabel = label;
  };

  module.layout.updateLayoutName = function() {
    let layoutId = $(".layout-id-text-box").val();
    let moduleId = $(".module-id-text-box").val();
    let url ="/api/v1/modules/"+moduleId+"/layouts/"+layoutId;
    let newLayoutLabel = $(".rename-text-box").val();
    let updatedData = { label: newLayoutLabel };

    if (newLayoutLabel == "" || newLayoutLabel == null) {
      $(".rename-layout-div").addClass("error-msg");
      $(".error-rename-layout").css({ display: "block" });
      $(".error-rename-layout .error-msg-tag").html('Please specify form name');
    } else{
      if (newLayoutLabel == currentLayoutLabel) {
        $("body").removeClass("hidden-scroll");
        $("#RenameLayoutName").removeClass("open-it");
      } else{
        $.ajax({
          url: url,
          type: "PUT",
          dataType: "json",
          contentType: "application/json",
          data: JSON.stringify(updatedData),
        })
          .success(function () {
            $(".rename-text-box").removeClass("error");
            $(".error-rename-layout").addClass("status-hide");
            $("body").removeClass("hidden-scroll");
            $("#RenameLayoutName").removeClass("open-it");
            window.location.href = "/settings/module/" + moduleId + "/layouts";
          })
          .error(function () {
            $(".rename-layout-div").addClass("error-msg");
            $(".error-rename-layout").css({ display: "block" });
            $(".error-rename-layout .error-msg-tag").html('Form name already exists')
          });
      }
    }
  };

  module.layout.populateLayoutPermissions = function(layoutId, label, moduleId) {
    $("#layout-label-set-permissions").html("Form Permission - " + label);
    $("#selected-roles-update-layout")[0].sumo.unSelectAll();
    $(".layout-id-text-box").val(layoutId);
    $(".module-id-text-box").val(moduleId);
    let url = "/api/v1/modules/"+moduleId+"/layouts/" + layoutId +"/roles";
    $.ajax({
      url: url,
      type: "GET",
    }).success(function (result) {
      currentRoles = [];
      for (let i = 0; i < result.length; i++) {
        currentRoles.push("" + result[i]);
        $("#selected-roles-update-layout")[0].sumo.selectItem("" + result[i]);
      }
    });
  };

  module.layout.updateLayoutPermissions = function() {
    let selectedRoles = $("#selected-roles-update-layout").val();
    let moduleId = $(".module-id-text-box").val();
    let layoutId = $(".layout-id-text-box").val();

    if (selectedRoles == null) {
      $(".roles-div").addClass("error-msg");
      $(".roles-div .error-text").css({ display: "block" });
    } else {
      let compare =
        selectedRoles.length === currentRoles.length &&
        selectedRoles.every(function (element) {
          return currentRoles.includes(element);
        });
        if(compare) {
          $("body").removeClass("hidden-scroll");
          $("#FormPermissionMiddle").removeClass("open-it");
        } else {
          let url ="/api/v1/modules/"+moduleId+"/layouts/"+layoutId;
        let updateData = { sharedToRoles: selectedRoles };
        $.ajax({
          url: url,
          type: "PUT",
          data: JSON.stringify(updateData),
          contentType: "application/json",
          dataType: "json",
        })
        .success(function () {
          $("body").removeClass("hidden-scroll");
          $("#FormPermissionMiddle").removeClass("open-it");
          window.location.href = "/settings/module/" + moduleId + "/layouts";
        })
        .error(function () {
          $(".update-permissions-validation").removeClass("show-or-hide");
          $(".update-permissions-validation").html(
            "Some error occured while updating permissions"
          );
        });
      }
    }
  };

  module.layout.checkRoles = function () {
    let selectedRoles = $("#selected-roles-new-layout").val();
    if (selectedRoles != null) {
      $(".roles-div").removeClass("error-msg");
      $(".roles-div .error-text").css({ display: "none" });
      $('#AddNewLayoutModel .rolewarnings').removeClass('d-none');
    } else {
      $(".roles-div").addClass("error-msg");
      $(".roles-div .error-text").css({ display: "block" });
      $('#AddNewLayoutModel .rolewarnings').addClass('d-none');
    }
  };

	module.layout.newLayoutValidator = function() {
		let selectedRoles = $("#selected-roles-new-layout").val();

		if (!validNewLayoutName) {
      let name = $("#new-layout-name").val();
      if(name == ""){
        $("div.title-div span.error-msg-tag").html('Please specify form name');
      }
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

		if (validNewLayoutName && selectedRoles != null) {
			$("#CreateLayout").submit();
		}
	};

  module.layout.changeStatusToActive = function(layoutId) {
    let moduleId = selectedModuleId;
    let url = "/api/v1/modules/" + moduleId + "/" + "layouts/" + layoutId + "?status=active";

    $.ajax({
      url: url,
      type: "POST",
    })
      .success(function () {
        location.reload();
      })
      .error(function () {
        crm.showErrorMsg("Some error occured");
      });
  };

  module.layout.changeStatusToInactive = function(layoutId) {
    let moduleId = selectedModuleId;
    let url = "/api/v1/modules/" + moduleId + "/" + "layouts/" + layoutId + "?status=inactive";

    $.ajax({
      url: url,
      type: "POST",
    })
      .success(function () {
        location.reload();
      })
      .error(function () {
        crm.showErrorMsg("Some error occured");
      });
  };

  module.layout.setNewLayoutForm = function(){
    $("#new-layout-name").val("");
    $("#selected-roles-new-layout")[0].sumo.unSelectAll();

    $("#AddNewLayoutModel div.title-div").removeClass("error-msg");
    $("#AddNewLayoutModel div.title-div span.error-text").css({ display: "none" });

    $("#comment").val("");
    $(".roles-div").removeClass("error-msg");
    $(".roles-div .error-text").css({ display: "none" });
    $("#AddNewLayoutModel").removeClass("open-it");
  }
})(window, document, $, window.crm.module);
