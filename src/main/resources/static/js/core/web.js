//  $(window).on('load', function() { 
//     if ($('.upper-group .form-control').length > 0) {
//     $('.upper-group .form-control').focus(function () {
//             $(this).parents(".upper-group").addClass('not-mid');
//         })

//         $('.upper-group .form-control').blur(function () {
//             var tmpval = $(this).val();
//             if (tmpval == '') {
//                 console.log('el')
//                 $(this).parents(".upper-group").toggleClass('not-mid');
//             }
//         }); 
//     }
// })


// ----floatin input label in input and select
$(window).on('load', function () {
	// $('.upper-group').find('.form-control').each(function (index, ele) {
	// 	var $ele = $(ele);
	// 	if ($ele.val() != '' || $ele.is(':selected') === true) {
	// 		$ele.parents('.upper-group').addClass('not-mid');
	// 	}
	// })


	// $('.form-control').on('focus', function (e) {
	// 	$(this).parents('.upper-group').addClass('not-mid');
	// }).on('blur', function () {
	// 	if ($(this).val().length > 0) {
	// 		$(this).parents('.upper-group').addClass('not-mid');
	// 	} else {
	// 		$(this).parents('.upper-group').removeClass('not-mid');
	// 	}
	// });
	// $('.form-control').on('change', function (e) {
	// 	if ($(this).is('select')) {
	// 		if ($(this).val() === $("option:first", $(this)).val()) {
	// 			$(this).parents('.upper-group').removeClass('not-mid');
	// 		}
	// 		else {
	// 			$(this).parents('.upper-group').addClass('not-mid');
	// 		}
	// 	}
	// })
})



// $(".error-valid").each(function(e){ 
// 	preventDefault(e);
//     if($(this).html().trim()==""){
//         $(this).parent().removeClass("error-msg");
//     }else{
// 		$(this).parent().addClass("error-msg");
// 	}
// });

// $(".error").parents('.form-group').find('.form-title').css({"color": "red"});




if ($(".custom-new-select").length > 0) {
  $(".custom-new-select").SumoSelect({
    search: true,
    searchText: "Type here.",
  });
}

// let prevSelectedOptionSumoSelect;
// $("select.custom-new-select").on('click', function () {
$("select.custom-new-select").siblings('.optWrapper').find('li').on('mouseenter', function () {
	let $lis = $(this).siblings('.opt');
	let ind = -1;
	$lis.each(function () {
		ind = $(this).parents('ul').find('li.selected').index();
	})

	// prevSelectedOptionSumoSelect = ind == -1 ? 0 : ind;
});

$("select.custom-new-select").siblings('.optWrapper').find('li').on('click', function () {
	let indexNum = $(this).parents('.optWrapper').find('.opt.selected').index();
	let sumoObj = $(this).parents('.optWrapper').siblings('.custom-new-select')[0].sumo;

	// if (prevSelectedOptionSumoSelect == indexNum) {
	// 	sumoObj.unSelectItem(indexNum);
	// 	// prevSelectedOptionSumoSelect = undefined;
	// }
})
// (function ($) {
// 	$(window).load(function () {
// 		if ($('.optWrapper ul').length > 0) {
// 			$(".optWrapper ul").mCustomScrollbar({
// 				scrollButtons: {
// 					enable: true
// 				},
// 				//theme: "dark",
// 				//horizontalScroll: true,
// 				advanced: { updateOnContentResize: true, updateOnBrowserResize: true }
// 			});
// 		}
// 	});
// })(jQuery);


/* Show Hide Password */
$(".togglePassword").click(function () {
	$(this).toggleClass("active");
	input = $(this).parent().find("input");
	if (input.attr("type") == "password") {
		input.attr("type", "text");
	} else {
		input.attr("type", "password");
	}
});

/* Header Search */
if($('.input-search').length > 0){
const search = document.querySelector('.search-box-panel')
const btn = document.querySelector('.btn-ico')
const input = document.querySelector('.input-search')
btn.addEventListener('click', () => {
	search.classList.toggle('active')
	input.focus()
})
}
/* Sidebar Toggle */
$(function () {
	var Accordion = function (el, multiple) {
		this.el = el || {};
		this.multiple = multiple || false;

		// Variables privadas
		var links = this.el.find('.dropdownmenu > a');
		// Evento
		links.on('click', { el: this.el, multiple: this.multiple }, this.dropdown)
	}
	Accordion.prototype.dropdown = function (e) {
		var $el = e.data.el;
		$this = $(this),
			$next = $this.next();

		 $next.slideToggle();
		$this.parent().toggleClass('active');

		if (!e.data.multiple) {
			$el.find('.submenu').not($next).slideUp().parent().removeClass('active');
		};
	}
	var accordion = new Accordion($('.admin-sidebar'), false);
});



$(".menutoggleicon").on('click', function () {
	$(".admin-sidebar").toggleClass("small-sidebar");
	$("body").toggleClass("sidebarmenu");
});

 
// $(".dropdownsubmenu > a").on('click', function (e) { 
//     if($(this).parents('.dropdownsubmenu').hasClass("active")){
//          $(this).parents('.dropdownsubmenu').removeClass("active"); 
//     } else { 
//         $(".dropdownsubmenu").removeClass('active');
//         $(this).parents('.dropdownsubmenu').addClass("active");
//     } 
//     e.stopPropagation();
// });

// $(".btnsubmenu").on('click', function (e) { 
//     e.stopPropagation();
// });

// $(document).on("click", function(e) { 
//     if ($(e.target).is(".dropdownsubmenu, .btnsubmenu") === false) {
//       $(".dropdownsubmenu").removeClass("active");
//     }
//   });

// $(document).on('click', '.dropdownsubmenu > a', function(e) {
// 	if ($(this).parents('.dropdownsubmenu').hasClass("active")) {
// 		$(this).parents('.dropdownsubmenu').removeClass("active");
// 	} else {
// 		$(".dropdownsubmenu").removeClass('active');
// 		$(this).parents('.dropdownsubmenu').addClass("active");
// 	}
	
// });

// $(document).on("click", function(e) { 
// 	if (!$(e.target).parents().is(".dropdownsubmenu, .btnsubmenu")) {
// 	  $(".dropdownsubmenu").removeClass("active");
// 	}
//   });



  /**menu bottom touch to upper open start**/
  $('.dropdownsubmenu.zc-submenu').click(function() {
	var $dropdownMenu = $(this).find('.btnsubmenu');
	var offset = $(this).offset();
	var parentHeight = $(this).height();
	var dropdownHeight = $dropdownMenu.outerHeight();
  
	var spaceBelow = $(window).height() - (offset.top + parentHeight);
	var spaceAbove = offset.top;
  
	if (spaceBelow < dropdownHeight && spaceAbove > spaceBelow) {
	  $dropdownMenu.css({ 
		//top: -dropdownHeight,
		bottom: -parentHeight,
		top:'auto'
	  });
	} else {
	  $dropdownMenu.css({
	 //   top: parentHeight,
	  //  bottom: 'auto'
	  });
	}
  });
 /**menu bottom touch to upper open end**/

// $(document).on("click", function(e) { 
// 	console.log('testing==>', $(e.target).is(".btnsubmenu"));
//     // if ($(e.target).is(".dropdownsubmenu") === false) {
//     //   $(".dropdownsubmenu").removeClass("active");
//     // }
//   });
 

// $(document).mouseup(function (e) {	
// 	//$(".dropdownsubmenu").removeClass("active");
// 	if ($(e.target).closest(".dropdownsubmenu>a").length
// 				=== 0) {
// 		$(".dropdownsubmenu").removeClass("active");
// 	}
// });

 

(function($){
	$(window).on("load",function(){
	// 	$(".horizental-scroll").mCustomScrollbar({
	// 		scrollInertia:100
	// 	});

	// 	$(".x-scroll").mCustomScrollbar({
	// 		axis:"x", // vertical and horizontal scrollbar
	// 		scrollInertia:100
	// 	});
	 
	// 	/* mouse wheel scroll */
	// 	if($(".wheelscroll").length>0){
	// 	const scrollContainer = document.querySelector(".wheelscroll"); 
	// 	scrollContainer.addEventListener("wheel", (evt) => {
	// 		evt.preventDefault();
	// 		scrollContainer.scrollLeft += evt.deltaY;
	// 	});
	// }
/* mouse wheel scroll */
	});
})(jQuery);



/*logo upload */ 
function showPreview(event){
	if(event.target.files.length > 0){
	  var src = URL.createObjectURL(event.target.files[0]);
	  var preview = document.getElementById("file-ip-1-preview");
	  preview.src = src;
	  preview.style.display = "block";
	}
  }

 /* pop up js */
 $('[data-open-modal]').on('click', function(){
	var id = $(this).attr('data-open-modal');
	$('.comman-modal-wrap#'+id).removeClass('d-none');
	$('.comman-modal-wrap#'+id).addClass('open-it d-flex');
	$('body').addClass('hidden-scroll');
  }); 
  $('[data-close-modal], .shadow-overlay').on('click', function(){
	$(this).parents('.comman-modal-wrap').removeClass('open-it d-flex');
	$(this).parents('.comman-modal-wrap').addClass('d-none');
	$('body').removeClass('hidden-scroll');
  }); 
 

/******* VectorCRM ***** */
$(".zcmenuclose").on('click', function(){
$('body').toggleClass('open-info-pipeline');
});

$(".zc-search-button").click(function() {
	$(".zc-search-input-form").addClass("active") 
});

$(".iclose").click(function() {
	$(".zc-search-input-form").removeClass("active") 
});


 

 
if($('.stage-slick').length > 0){
	$('.stage-slick').slick({
		dots: false,
		infinite: false,
		speed: 300,
		slidesToShow: 5,
		responsive: [
			{
				breakpoint: 1299,
				settings: {
					slidesToShow: 4.3,
					infinite: true,
				}
			},
			{
				breakpoint: 1024,
				settings: {
					slidesToShow: 3,
					infinite: true,
				}
			},
			{
				breakpoint: 600,
				settings: {
					slidesToShow: 2,
				}
			},
			{
				breakpoint: 480,
				settings: {
					slidesToShow: 1,
	
				}
			}
		]
	});
	}


	// $(".editleadclk").on('click', function(){
	// 	$('body').addClass('hidden-scroll');
	// 	$("#EditLeadModel").addClass('open-it')
	//  });

	 $(".addleadclk").on('click', function(){
		$('body').addClass('hidden-scroll');
		$("#AddLeadModel").addClass('open-it')
	 });

	 

	//  $(".editlayoutclk").on('click', function(){
	// 	$('body').addClass('hidden-scroll');
	// 	$("#EditLayoutModel").addClass('open-it')
	//  });

	 $(".addnewlayoutclk").on('click', function(){
		$('body').addClass('hidden-scroll');
		$("#AddNewLayoutModel").addClass('open-it')
	 });


	 $(".addnewmodelclk").on('click', function(){
		$('body').addClass('hidden-scroll');
		$("#AddNewModelLayout").addClass('open-it')
	 });

	//  $(".editpropertiesclick1").on('click', function(){
	// 	$('body').addClass('hidden-scroll');
	// 	$("#EditProperties1").addClass('open-it')
	//  });

	 $(".editpropertiesclick2").on('click', function(){
		$('body').addClass('hidden-scroll');
		$("#EditProperties2").addClass('open-it')
	 });
	 

	//  $(".setpremissionclick").on('click', function(){
	// 	$('body').addClass('hidden-scroll');
	// 	$("#setPermissionModel").addClass('open-it')
	//  });


	//  $(".editleadclk").on('click', function(){
	// 	$('body').addClass('hidden-scroll');
	// 	$("#EditLeadModel").addClass('open-it')
	//  });

	//  $(".preview-click").on('click', function(){
	// 	$('body').addClass('hidden-scroll');
	// 	$("#previewLeadModel").addClass('open-it')
	//  });

	 $(".filter-click").on('click', function(){
		$('body').addClass('hidden-scroll');
		$("#FilterModel").addClass('open-it')
	 });

	 $(".taskclk").on('click', function(){
		$('body').addClass('hidden-scroll');
		$("#ScheduleTaskModel").addClass('open-it')
	 }); 

	 $(".schedulemeetingclk").on('click', function(){
		$('body').addClass('hidden-scroll');
		$("#ScheduleMeeting").addClass('open-it')
	 });

	 $(".schedulecallclk").on('click', function(){
		$('body').addClass('hidden-scroll');
		$("#ScheduleCallModel").addClass('open-it')
	 });


	 $(".renamemodelclk").on('click', function(){
		$('body').addClass('hidden-scroll');
		$("#RenameModelName").addClass('open-it')
	 });


	 $(".modulepremissionlclk").on('click', function(){
		$('body').addClass('hidden-scroll');
		$("#ModulePermissionLead").addClass('open-it')
	 });

	 $(".addcallloglclk").on('click', function(){
		$('body').addClass('hidden-scroll');
		$("#AddCallLogModel").addClass('open-it')
	 });
	 
 $(".reportsclk").on('click', function(){
		$('body').addClass('hidden-scroll');
		$("#AddNewFolderModel").addClass('open-it')
	 });

	 $(".deletereportsclk").on('click', function(){
		$('body').addClass('hidden-scroll');
		$("#DeleteReportModel").addClass('open-it')
	 });


	 $(".schedulereportclk").on('click', function(){
		$('body').addClass('hidden-scroll');
		$("#NewReportSchedulerModel").addClass('open-it')
	 });


	 $(".shareconfigclick").on('click', function(){
		$('body').addClass('hidden-scroll');
		$("#ShareConfigurationModel").addClass('open-it')
	 });

	 $(".custmizeclick").on('click', function(){
		$('body').addClass('hidden-scroll custmizebody');
		$("#CustomizeModel").addClass('open-it')
	 });

	 $(".sprclick").on('click', function(){
		$('body').addClass('hidden-scroll');
		$("#SetPermissionReportModel").addClass('open-it')
	 });
	 
	 $(".edituserclk").on('click', function(){
		$('body').addClass('hidden-scroll');
		$("#EditUserModel").addClass('open-it')
	 });
	 
	 $(".inviteuserclk").on('click', function(){
		$('body').addClass('hidden-scroll');
		$("#InviteNewUsersModel").addClass('open-it')
	 });

	 $(".invitebulkclick").on('click', function(){
		$('body').addClass('hidden-scroll');
		$("#invitUsersBulkModel").addClass('open-it')
	 });


	 $(".invitepreviewclk").on('click', function(){ 
		$("#invitUsersBulkModel").removeClass('open-it')
		$("#PreviewModel").addClass('open-it')
	 });

	 $(".cancelpreviewclk").on('click', function(){ 
		$("#PreviewModel").removeClass('open-it');
		$("#invitUsersBulkModel").addClass('open-it'); 
	 });
	 

 
	//  $(".addnewgroupclick").on('click', function(){
	// 	$('body').addClass('hidden-scroll');
	// 	$("#AddNewGroupModel").addClass('open-it')
	//  });

	 $(".addnewruleclick").on('click', function(){
		$('body').addClass('hidden-scroll');
		$("#AddNewRuleModel").addClass('open-it')
	 });

	 $(".userinadminclick").on('click', function(){
		$('body').addClass('hidden-scroll');
		$("#UserInAdmin").addClass('open-it')
	 });

	 $(".editaccessclick").on('click', function(){
		$('body').addClass('hidden-scroll');
		$("#EditAccessModel").addClass('open-it')
	 });

	 $(".addnewroleclick").on('click', function(){
		$('body').addClass('hidden-scroll');
		$("#AddNewRoleModel").addClass('open-it')
	 });
	 


	//   // rename section modal 
	//   $(".rename-click").on('click', function(){
	// 	$('body').addClass('hidden-scroll');
	// 	$("#RenameSectionModel").addClass('open-it')
	//  });
	// SingleLineModel section modal 
	$(".singleline-click").on('click', function(){
		$('body').addClass('hidden-scroll');
		$("#SingleLineModel").addClass('open-it')
	 });
	//  SingleLineModel section modal

	// MultiLineModel section modal 
	$(".multi-line-click").on('click', function(){
		$('body').addClass('hidden-scroll');
		$("#MultiLineModel").addClass('open-it')
	 });
	//  MultiLineModel section modal
	 
	// EmailModel section modal 
	$(".email-click").on('click', function(){
		$('body').addClass('hidden-scroll');
		$("#EmailFieldeModel").addClass('open-it')
	 });
	//  EmailModel section modal

	// MobileModel section modal 
	$(".mobile-click").on('click', function(){
		$('body').addClass('hidden-scroll');
		$("#MobileFieldeModel").addClass('open-it')
	 });
	//  MobileModel section modal

	// IntegerModel section modal 
	$(".integer-click").on('click', function(){
		$('body').addClass('hidden-scroll');
		$("#IntegerFieldeModel").addClass('open-it')
	 });
	//  IntegerModel section modal

	// PercentModel section modal 
	$(".percent-click").on('click', function(){
		$('body').addClass('hidden-scroll');
		$("#PercentFieldeModel").addClass('open-it')
	 });
	//  PercentModel section modal

	// DecimalModel section modal 
	$(".decimal-click").on('click', function(){
		$('body').addClass('hidden-scroll');
		$("#DecimalFieldeModel").addClass('open-it')
	 });
	//  DecimalModel section modal

	// CurrencyModel section modal 
	$(".currency-click").on('click', function(){
		$('body').addClass('hidden-scroll');
		$("#CurrencyFieldeModel").addClass('open-it')
	 });
	//  CurrencyModel section modal

	// DateModel section modal 
	$(".date-click").on('click', function(){
		$('body').addClass('hidden-scroll');
		$("#DateFieldeModel").addClass('open-it')
	 });
	//  DateModel section modal

	// Date-TimeModel section modal 
	$(".date-time-click").on('click', function(){
		$('body').addClass('hidden-scroll');
		$("#DateTimeFieldeModel").addClass('open-it')
	 });
	//  Date-TimeModel section modal

	// Pick-ListModel section modal 
	$(".pick-list-click").on('click', function(){
		$('body').addClass('hidden-scroll');
		$("#PickListeModel").addClass('open-it')
	 });
	//  Pick-ListModel section modal

	// Multi-SelectModel section modal 
	$(".multi-select-click").on('click', function(){
		$('body').addClass('hidden-scroll');
		$("#MultiSelectModel").addClass('open-it')
	 });
	//  Multi-SelectModel section modal

	// UrlModel section modal 
	$(".url-click").on('click', function(){
		$('body').addClass('hidden-scroll');
		$("#URLFieldModel").addClass('open-it')
	 });
	//  UrlModel section modal

	// CheckboxModel section modal 
	$(".checkbox-click").on('click', function(){
		$('body').addClass('hidden-scroll');
		$("#CheckboxFieldModel").addClass('open-it')
	 });
	//  CheckboxModel section modal

	// $(".displaypopclk").on('click', function(){
	// 	$('body').addClass('hidden-scroll');
	// 	$("#FilterModel").removeClass('open-it')
	// 	$("#DisplayColumnsModel").addClass('open-it')
	//  });

	 $(".myacclick").on('click', function(){
		$('body').addClass('hidden-scroll');
		$("#AccountSettingLayout").addClass('open-it')
	 });
	 
	 $(".organizationclick").on('click', function(){
		$('body').addClass('hidden-scroll');
		$("#OrganizationModel").addClass('open-it');
		$("#AccountSettingLayout").removeClass('open-it');
	 });
	 
	 $(".edituserprofileclk").on('click', function(){
		$('body').addClass('hidden-scroll');
		$("#EditUserProfileModel").addClass('open-it')
	 });
	 

	 $(".dashfilter-click").on('click', function(){
		$('body').addClass('hidden-scroll');
		$("#FilterOptionModel").addClass('open-it')
	 });


	//  Customize Lead Card start
	$(".CustomLead-click").on('click', function(){
		$('body').addClass('hidden-scroll');
		$("#CustomLeadCardModel").addClass('open-it')
	 });
	//  Customize Lead Card end

	//  Customize Lead Card start
	// $(".ManageTag-click").on('click', function(){
	// 	$('body').addClass('hidden-scroll');
	// 	$("#ManageTagModel").addClass('open-it')
	//  });
	//  Customize Lead Card end
	 

	$(".viewplan-click").on('click', function(){
		$('body').addClass('hidden-scroll');
		$("#ViewPlanModel").addClass('open-it')
	 });
	

	 $(".sentcocustomerclick").on('click', function(){
		$('body').addClass('hidden-scroll');
		$("#SendtoCustomer").addClass('open-it')
	 });
	

	 //compose mail model start
	$(".compose-btn").on('click', function(){
		$('body').addClass('hidden-scroll');
		$("#ComaposeMailModel").addClass('open-it')
	}); 
	//compose mail model end
	// send mail model start
	$(".open-send-mail").on('click', function(){
		$('body').addClass('hidden-scroll');
		$("#SendMailModel").addClass('open-it')
	}); 
	// send mail model start

	 

    // $(".zc-close:not(.custom-close),.zc-overlay,.closepop").on(
    //   "click",
    //   function () {
    //     $("body").removeClass("hidden-scroll custmizebody");
    //     $(".zc-right-fixed-model, .zc-popup-center").removeClass("open-it");
    //   }
    // );
 

	 $(".addnewuserclk").on('click', function(){
		$('.addusersrow').addClass('showbox'); 
	 });
	 


// 	 // CreateNewDashboard
// $(".newdashboardclick").on('click', function(){
// 	$('body').addClass('hidden-scroll');
// 	$("#CreateNewDashboard").addClass('open-it')
//  });
// // share -deshboard
//  $(".setpermissionclick").on('click', function(){
// 	$('body').addClass('hidden-scroll');
// 	$("#ShareDashboard").addClass('open-it')
//  });

// // New report
// $(".newreportsclick").on('click', function(){
// 	$('body').addClass('hidden-scroll');
// 	$("#CreateAReport").addClass('open-it')
//  });

// // Edit Report
// $(".editpopupclick").on('click', function(){
// 	$('body').addClass('hidden-scroll');
// 	$("#EditReport").addClass('open-it')
//  });
// // Edit Name Role
// $(".editnameclk").on('click', function(){
// 	$('body').addClass('hidden-scroll');
// 	$("#EditNameRole").addClass('open-it')
//  });


//  $(".importleadsclick").on('click', function(){
// 	$('body').addClass('hidden-scroll');
// 	$("#invitLeadsModel").addClass('open-it')
//  });
//  $(".bulkimportleadsclick").on('click', function(){
// 	$('body').addClass('hidden-scroll');
// 	$("#ImportLeadBulkModel").addClass('open-it');
// 	$("#ImportLeadPreviewModel").removeClass('open-it');
//  });
//  $(".impprevclick").on('click', function(){
// 	$('body').addClass('hidden-scroll');
// 	//$("#ImportLeadBulkModel").removeClass('open-it');
// 	$("#ImportLeadPreviewModel").addClass('open-it');
//  });
 
//  $(".reuploadclick").on('click', function(){
// 	$('body').addClass('hidden-scroll');
// 	$("#ImportLeadPreviewModel").removeClass('open-it');
// 	$("#ImportLeadBulkModel").addClass('open-it');
	
//  });


// My Subscriptions start
//  $(".cancelsubclk").on('click', function(){
// 	$('body').addClass('hidden-scroll'); 
// 	$("#HelpImproveModel").removeClass('open-it'); 
// 	$("#CancelImproveModel").removeClass('open-it'); 
// 	$("#CancelReasonSubmit").removeClass('open-it');
// 	$("#SorrytoSeeYouModel").addClass('open-it'); 
//  });

//  $(".talktosupportclk").on('click', function(){
// 	$('body').addClass('hidden-scroll'); 
// 	$("#SorrytoSeeYouModel").removeClass('open-it'); 
// 	$("#CancelImproveModel").removeClass('open-it'); 
// 	$("#CancelReasonSubmit").removeClass('open-it');
// 	$("#HelpImproveModel").addClass('open-it'); 
	
//  });

//  $(".iwantcancelclk").on('click', function(){
// 	$('body').addClass('hidden-scroll'); 
// 	$("#SorrytoSeeYouModel").removeClass('open-it'); 
// 	$("#HelpImproveModel").removeClass('open-it'); 
// 	$("#CancelReasonSubmit").removeClass('open-it');
// 	$("#CancelImproveModel").addClass('open-it'); 
//  });


//  $(".cancreasonclk").on('click', function(){
// 	$('body').addClass('hidden-scroll'); 
// 	$("#SorrytoSeeYouModel").removeClass('open-it'); 
// 	$("#HelpImproveModel").removeClass('open-it');  
// 	$("#CancelImproveModel").removeClass('open-it'); 
// 	$("#CancelReasonSubmit").addClass('open-it'); 
//  });
 

//  $(".cancelsuccessclk").on('click', function(){
// 	$('body').addClass('hidden-scroll'); 
// 	$("#SorrytoSeeYouModel").removeClass('open-it'); 
// 	$("#HelpImproveModel").removeClass('open-it');  
// 	$("#CancelImproveModel").removeClass('open-it'); 
// 	$("#CancelReasonSubmit").removeClass('open-it'); 
// 	$("#CancelSuccessModel").addClass('open-it'); 
	
//  });

 


//  $(".othersreasonclk").on('click', function(){
// 	 $(this).parents('.zc-form-fields').find('.writereasonwrap').removeClass('d-none');  
// 	 $(this).parents('.zc-form-fields').removeClass('zc-role-mb');
//  });
//  $(".otherresremove").on('click', function(){
// 	$(this).parents('.zc-form-fields').find('.writereasonwrap').addClass('d-none');  
// 	$(this).parents('.zc-form-fields').addClass('zc-role-mb');
// });
 


 
//  // My Subscriptions end

//  $(".editpipelineclk").on('click', function(){
// 	$('body').addClass('hidden-scroll');
// 	$("#EditPipelineModel").addClass('open-it')
//  });
 
//  $(".newpipelineclk").on('click', function(){
// 	$('body').addClass('hidden-scroll');
// 	$("#NewPipelineModel").addClass('open-it')
//  });

//  $(".establish-contact-click").on('click', function(){
// 	$('body').addClass('hidden-scroll');
// 	$("#EstContactModal").addClass('open-it')
//  });

//  $(".no-ans-click").on('click', function(){
// 	$('body').addClass('hidden-scroll');
// 	$("#NoAnswerModal").addClass('open-it')
//  });
 

//  $(".assigntoclk").on('click', function(){
// 	$('body').addClass('hidden-scroll');
// 	$("#AssignToModel").addClass('open-it')
//  });
 
//  $(".individualplanclick").on('click', function(){
// 	$('body').addClass('hidden-scroll');
// 	$("#IndividualPlanModel").addClass('open-it')
//  });

 $('.successbuttonclk').on('click', function(){  
	(function(){ 
	 $('#SuccessModel').addClass('open-it');
	 $("#ImportLeadPreviewModel").removeClass('open-it')
	 $("#ImportLeadBulkModel").removeClass('open-it')
	 
setTimeout(function(){ 
	 $('#SuccessModel').removeClass('open-it');

},3000); /* 1000 = 1 second*/
})();
});


// $('.successnewbuttonclk').on('click', function(){   
// 	 $('#SuccessModelNew').addClass('open-it');
// 	 $("#ImportLeadPreviewModel").removeClass('open-it')
// 	 $("#ImportLeadBulkModel").removeClass('open-it') 
// });



//  $(".addfieldclk").on('click', function(){  
// 	$('.itemwrap').removeClass('open').addClass('close')
// 	$(this).parents('.itemwrap').removeClass('close').addClass('open'); 
//     });

//  $(".customfieldclk").on('click', function(){  
// 	$('.itemwrap').removeClass('open').addClass('close')
// 	$(this).parents('.itemwrap').removeClass('close').addClass('open'); 
	
//  });


$(".zc-newplay").click(function() {
	$(".zc-playvideo").addClass("active") 
});
$(".closevideo").click(function() {
	$(".zc-playvideo").removeClass("active") 
});
	 
$(function() {
	$('.maccordion-title').click(function(j) {
		var dropDown = $(this).closest('.maccordion-card').find('.maccordion-panel');
	   $(this).closest('.maccordion').find('.maccordion-panel').not(dropDown).slideUp();
	   
	   if ($(this).hasClass('active')) {
		  $(this).removeClass('active');
	   } else {
		  $(this).closest('.maccordion').find('.maccordion-title.active').removeClass('active');
		  $(this).addClass('active');
	   }
	   
	   dropDown.stop(false, true).slideToggle();
	  //  j.preventDefault();
	});
 });
 

	$('.step li.done').prevAll().addClass('done'); 
		$('.step li').click(function () {
			$('.step li').removeClass('current');
			$(".zc-progress-bar").removeClass("wonfiell");
			$(".zc-progress-bar").removeClass("lostfiell");
			$(".step li").removeClass('wonactive');
			$(".step li").removeClass('lostactive');

			$(this).addClass('done current');
			$(this).prevAll().addClass('done');
			$(this).nextAll().removeClass('done');
		});

	 
		$('.step li.wonpoint').click(function () { 
			$(".zc-progress-bar").addClass("wonfiell");
				$(".step li").prevAll().addClass('wonactive');
		});

		$('.step li.lostpoint').click(function () { 
			$(".zc-progress-bar").addClass("lostfiell");
				$(".step li").prevAll().addClass('lostactive');
		});

		
 
	function resetActive(event, percent, step) {
		$(".zc-progress-bar").css("width", percent + "%").attr("aria-valuenow", percent);
		$(".progress-completed").text(percent + "%");
		
	}
	 

	$(".zc-droporderlist .zc-dropdownicons > a").click(function(){
		$(this).parents('.zc-dropdownicons').toggleClass("active");
	});

	// Quick Add form start
	$(".quickaddclk").click(function() {
		$(this).parent('.vectordots').find('.quickAdd_form').slideDown("slow");
		   $(this).addClass('d-none');
	});
	$(".quickcloseclk").click(function() {
		$('.vectordots').removeClass('open-it'); 
		$('.quickAdd_form').slideUp("slow"); 
		
		setTimeout(function() {
		$('.quickaddclk').removeClass('d-none');
		},600);
	});
// Quick Add form end
 


$(function() {
	$(".checkbox-Period").hide();
	$('.trigger').change(function() {
		var hiddenId = $(this).attr("data-trigger");
		if ($(this).is(':checked')) {
			$("#" + hiddenId).show().css("display", "flex");
		}else{
			$("#" + hiddenId).hide();
		}
	});
});


/* gj */
$(".btnsubox li a").on('focus', function() {
    $(this).parent().addClass('active');
}).blur(function() {
    $(this).parent().removeClass('active');
});
 
 

// Show more text option 
var showChar = 70;  // How many characters are shown by default
var ellipsestext = "...";
var moretext = "More";
var lesstext = "Less";
//Cut content based on showChar length
if ($(".toggle-text").length) {
	$(".toggle-text").each(function() {
		var content = $(this).html();
		var content = content.trim(); 
 
		if(content.length > showChar) {
 
			var contentExcert = content.substr(0, showChar);
			var contentRest = content.substr(showChar, content.length - showChar);
			var html = contentExcert + '<span class="toggle-text-ellipses">' + ellipsestext + ' </span> <span class="toggle-text-content"><span>' + contentRest + '</span><a href="javascript:;" class="toggle-text-link">' + moretext + '</a></span>';
			$(this).html(html);
		}
	});
}

//Toggle content when click on read more link
$(".toggle-text-link").click(function(){
	if($(this).hasClass("less")) {
		$(this).removeClass("less");
		$(this).html(moretext);
	} else {
		$(this).addClass("less");
		$(this).html(lesstext);
	}
	$(this).parent().prev().toggle();
	$(this).prev().toggle();
	return false;
});




// leads reports checkbox
$(document).ready(function() {
	var countChecked = function() {
		var n = $( ".tablecheck input:checked" ).length; 
		$( n + (n === 1 ? " is" : " are") );
		if(n == 0){
			$(".report-header").css("display", "flex"); 
			$(".report-editer").css("display", "none"); 
		} else {
			$(".report-editer").css("display", "flex"); 
			$(".report-header").css("display", "none");
		}
	};
	countChecked();
	$( ".tablecheck  input[type=checkbox]" ).on( "click", countChecked );
});


 
if ($('#radio1-dd').length > 0) {
   $('#radio1-dd').change(function() {
	  if ($(this).is(':checked')) {
		 $("#tab-1").show();
		 $("#tab-2").hide();
	  }else{
		 $("#tab-2").hide();
	  }
   });
}
if($('#radio2-ff').length > 0){
   $('#radio2-ff').change(function() {
	  if ($(this).is(':checked')) {
		 $("#tab-2").show();
		 $("#tab-1").hide()
	  }else{
		 $("#tab-1").hide();
	  }
   }); 
}


$(function() {
  //$(".recordsboxs").hide();
  if($('.clickadmore').length > 0){
   $('.clickadmore').click(function() {
	  $(this).addClass('eventnone')
	  $("#myDIV").addClass("selected").show();
	  //$(".recordsboxs").addClass("selected").show();
	  $(".initial").show();
   });
}
if($('.clickadmore').length > 0){
   $('.add-list').click(function() {
	  $("#initialor").addClass("selected").show().css("display", "block");
	  $("#myDIV").hide();
   });
}
if($('.or').length > 0){
   $('.or').click(function() {
	  $("#myDIV").addClass("selected").show();
	  $("#initialor").hide();
   });
}
}); 

if($(".integrations-click").length > 0){
$(".integrations-click").on('click', function(){
	$('body').toggleClass('open-integration-menu');
	});
}

// $('input.form-control').keyup(function() {
// 	var caps = $(this).val(); 
// 	caps = caps.charAt(0).toUpperCase() + caps.slice(1);
// 	$(this).val(caps);
// });

/* auto expend textarea */
// var textarea = document.querySelector('textarea'); 
// textarea.addEventListener('keydown', autosize); 
// function autosize(){
//   var el = this;
//   setTimeout(function(){
//     el.style.cssText = 'height:auto; padding:0'; 
//     el.style.cssText = 'height:' + el.scrollHeight + 'px';
//   },0);
// }
 



$(window).scroll(function() {
    var scroll = $(window).scrollTop();
    if (scroll >= 30) {
        $('.vector-top-wrap').addClass("shadowfixed");
		$('.zc-pipelinetop').addClass("shadowfixed");
		
    } else {
        $('.vector-top-wrap').removeClass("shadowfixed");
		$('.zc-pipelinetop').removeClass("shadowfixed");
    }
});


autosize();
function autosize(){
    var text = $('.autosize');

    text.each(function(){
        $(this).attr('rows',1);
        resize($(this));
    });

    text.on('input', function(){
        resize($(this));
    });
    
    function resize ($text) {
        $text.css('height', 'auto');
        $text.css('height', $text[0].scrollHeight+'px');
    }
}


if($(".newuserscreenclk").length > 0){
	$(".newuserscreenclk").on('click', function(){
		$('.slider__item--1').removeClass('active');
		$('.screendone').removeClass('d-none');
		$('.slideonepart').removeClass('active');
		$('.slidesecpart').addClass('active');

		$('.slider__item--1').addClass('done');
		$('.slider__item--2').addClass('active');

		});
	}



if($(".shadowpartview").length > 0){
	$(".shadowpartview").on('click', function(){ 

		$('.slider__item--1').removeClass('done');
		$('.slider__item--2').removeClass('active');
		$('.slider__item--1').addClass('active');

		});
	}


 
	if($(".saveinviteclk").length > 0){
		$(".saveinviteclk").on('click', function(){ 
			$('.inviteuserbox').removeClass('d-none');
			$('.continuebtnlist').removeClass('discontinue');
			});
		}

		if($(".userclicklist").length > 0){
			$(".userclicklist").on('click', function(){ 
				$('.thirdview').removeClass('d-none'); 
				});
			}

			if($(".backclickico").length > 0){
				$(".backclickico").on('click', function(){ 
					$('.thirdview').addClass('d-none'); 
					});
 	}


	 if($(".bulkorderclk").length > 0){
		$(".bulkorderclk").on('click', function(){ 
			$('.fourthview').removeClass('d-none'); 
			});
}

if($(".bluckbackbtn").length > 0){
	$(".bluckbackbtn").on('click', function(){ 
		$('.fourthview').addClass('d-none'); 
		});
}



if($(".clkupload").length > 0){
	$(".clkupload").on('click', function(){ 
		$('.fourthview').addClass('d-none'); 
		$('.fifthview').removeClass('d-none'); 
		});
}

if($(".backuploadclk").length > 0){
	$(".backuploadclk").on('click', function(){ 
		$('.fourthview').removeClass('d-none'); 
		$('.fifthview').addClass('d-none'); 
		});
}

if($(".prevclibtn").length > 0){
	$(".prevclibtn").on('click', function(){ 
		$('#PreviewWorkflow').removeClass('d-none');  
		$('#PreviewWorkflow').addClass('d-flex');
		});
}

if($(".flowclose").length > 0){
	$(".flowclose").on('click', function(){ 
		$('#PreviewWorkflow').addClass('d-none');  
		$('#PreviewWorkflow').removeClass('d-flex');
		});
}
 


// $(".standardclick").on('click', function (e) { 
//     if($(this).parents('.timezonept').hasClass("active")){
//          $(this).parents('.timezonept').removeClass("active"); 
//     } else { 
//         $(".timezonept").removeClass('active');
//         $(this).parents('.timezonept').addClass("active");
//     } 
//     e.stopPropagation();
// });

// $(".timestandard").on('click', function (e) { 
//     e.stopPropagation();
// });

$(document).on("click", function(e) { 
    if ($(e.target).is(".timezonept, .timestandard") === false) {
      $(".timezonept").removeClass("active");
    }
  });


//   $('.vectorcard .zc-checkboxwrap .md-checkbox input').change(function(){
//     if($(this).is(":checked")) {
//         $(this).parents('.zc-checkboxwrap').addClass('inputcheck'); 
		
//     } else {
// 		$(this).parents('.zc-checkboxwrap').removeClass('inputcheck'); 
//     }
// });



// $('.vectorcard .zc-checkboxwrap .md-checkbox input').change(function(){
//     if($(this).is(":checked")) { 
// 		$('.clearcardstrip').removeClass('d-none');
// 		$('.vector-top-wrap').addClass('csclearrow');
//     } else { 
// 		//$('.clearcardstrip').addClass('d-none')
//     }
// });

if($(".clearcardbtn").length > 0){
	$(".clearcardbtn").on('click', function(){ 
		$('.clearcardstrip').addClass('d-none');
		$('.vector-top-wrap').removeClass('csclearrow');
		});
}


// Customize Lead Card model warning text js
$(document).ready(function(){
// 	$('.availablejstags input[type="checkbox"]').change(function() {
// 	   $(this).parents('li').prependTo('.selectedjstags');

// 	   if ($(".selected-field li").length >= 6) {
// 		$(".warning-msg").show();
// 		$(".availabel-field label").addClass("disable");
// 	}
// 	if(this.checked != true){
// 		$(this).parents('li').prependTo('.availablejstags');
// 		$(".availabel-field label").removeClass("disable");
// 		$(".warning-msg").hide();
// 	}
//    });
});

// $(function(){
// 	if ($(".selected-field li").length >= 6) {
// 		$(".warning-msg").show();
// 		$(".availabel-field label").addClass("disable");
// 	}else{
// 		$(".warning-msg").hide();
// 		$(".availabel-field label").removeClass("disable");

// 	}
// });



$(function(){
	// $(".unbold").hide();
	// $(".boldface").hide();

	// $(".makeBold").click(function(){
	// 	$(this).hide();
	// 	$(this).parents('.zc-checkboxwrap').find(".unbold").show();
	// 	$(this).parents('.zc-checkboxwrap').find(".boldface").show();
	// 	$(this).parents('.zc-checkboxwrap').find('.lead-label').addClass("bold-text"); 
	// });
	// $(".unbold").click(function(){
	// 	$(this).hide();
	// 	$(this).parents('.zc-checkboxwrap').find(".boldface").hide();
	// 	$(this).parents('.zc-checkboxwrap').find('.lead-label').removeClass("bold-text");
	// 	$(this).parents('.zc-checkboxwrap').find(".makeBold").show();
	// });
});


// Manage Tags model edit tag js
// $(function(){
// 	$(".tag-edit-btn").on('click', function(){
// 		$('.manage-tag-editer').show();
// 		$('.tag-detailer').hide();
// 	});
// 	$(".change-close").on('click', function(){
// 		$('.manage-tag-editer').hide();
// 		$('.tag-detailer').show();
// 	});
// });


$(document).ready(function(){ 
    // var $checkboxes = $('.filter-generate-content input[type="checkbox"]');
        
    // $checkboxes.change(function(){ 
    //   //  $('#edit-count-checked-checkboxes').val(countCheckedCheckboxes);
	  
	//   setInterval(() => { 
	// 	var countCheckedCheckboxes = $checkboxes.filter(':checked').length;
    //     $('.downloadno').text(countCheckedCheckboxes); 
	//   })
    // });

});
 
// if($("#odometer").length > 0){
// 	//let  value = 7;
// setInterval(() => { 
// 	odometer.innerHTML = value;
//   },1000)
// }

/* plan variable model*/ 
$(".planvarmodelclick").on('click', function(){
	$('body').addClass('hidden-scroll');
	$("#AddNewPlanVariableModel").addClass('open-it')
 });

$('.numericclick').on('click', function(){
	$('.planvarwrapbox').removeClass('d-none');
	$('.timedata').addClass('d-none');
	$('.amountdata').addClass('d-none');
	$('.listdata').addClass('d-none'); 
	$('.numericdata').removeClass('d-none');
	$('.customdefvalueboxdata').addClass('d-none'); 
	
});

$('.alphabetclick').on('click', function(){
	$('.planvarwrapbox').addClass('d-none');
	$('.timedata').addClass('d-none');
	$('.amountdata').addClass('d-none');
	$('.numericdata').addClass('d-none');
	$('.listdata').addClass('d-none'); 
	$('.customdefvalueboxdata').addClass('d-none'); 
});


$('.timeclick').on('click', function(){
	$('.planvarwrapbox').removeClass('d-none');
	$('.numericdata').addClass('d-none');
	$('.amountdata').addClass('d-none');
	$('.listdata').addClass('d-none'); 
	$('.customdefvalueboxdata').addClass('d-none'); 
	$('.timedata').removeClass('d-none');
	
});


$('.amountclick').on('click', function(){
	
	$('.planvarwrapbox').removeClass('d-none');
	$('.numericdata').addClass('d-none'); 
	$('.timedata').addClass('d-none');
	$('.listdata').addClass('d-none'); 
	$('.customdefvalueboxdata').addClass('d-none'); 
	$('.amountdata').removeClass('d-none'); 
});



$('.bolleanclick').on('click', function(){ 
	$('.planvarwrapbox').addClass('d-none');
	$('.numericdata').addClass('d-none'); 
	$('.timedata').addClass('d-none'); 
	$('.amountdata').addClass('d-none'); 
	$('.listdata').addClass('d-none'); 
	$('.customdefvalueboxdata').addClass('d-none'); 
});



$('.listclick').on('click', function(){
	
	$('.planvarwrapbox').removeClass('d-none');
	$('.numericdata').addClass('d-none'); 
	$('.timedata').addClass('d-none');
 	$('.amountdata').addClass('d-none'); 
	 $('.customdefvalueboxdata').addClass('d-none'); 
	 $('.listdata').removeClass('d-none'); 
});


$('.customvarclick').on('click', function(){ 
	$('.planvarwrapbox').removeClass('d-none');
	$('.numericdata').addClass('d-none'); 
	$('.timedata').addClass('d-none');
 	$('.amountdata').addClass('d-none');  
	 $('.listdata').addClass('d-none'); 

	 $('.customdefvalueboxdata').removeClass('d-none'); 
	 
});

$('.numclick').on('click', function(){ 
	$('.numvalbox').removeClass('d-none').addClass('d-flex'); 
	 
});

$('.alpclick').on('click', function(){ 
	$('.numvalbox').addClass('d-none').removeClass('d-flex'); 
	 
});



// pricing plan js start

// recommended plan text section
// $('#recommendedplan').change(function() {
// 	if($(this).is(':checked')) {
// 		$(".recmd-plan-wrap").show();
// 	}else{
// 		$(".recmd-plan-wrap").hide();

// 	}
// });

// discount section
// $(".amount-discount").hide();
// $("#Percentage").change(function() {
// 	if($(this).is(':checked')) {
// 		$(".percentage-discount").show();
// 		$(".amount-discount").hide();
// 	}else{
// 		$(".percentage-discount").hide();
// 		$(".amount-discount").show();
// 	}
// })
// $("#Amount").change(function() {
// 	if($(this).is(':checked')) {
// 		$(".percentage-discount").hide();
// 		$(".amount-discount").show();
// 	}else{
// 		$(".percentage-discount").show();
// 		$(".amount-discount").hide();
// 	}
// })

// plan price start

// $("#Recurring").change(function() {
// 	if($(this).is(':checked')) {
// 		$(".plan-dtls").show();
// 		$(".recuring-plan-item").show();
		
// 	}else{
// 		$(".plan-dtls").hide();
// 		$(".recuring-plan-item").hide();
// 	}
// })
// $("#trial-plan").change(function() {
// 	if($(this).is(':checked')) {
// 		$(".plan-dtls").hide();
// 		$(".recuring-plan-item").hide();
// 	} else{
// 		$(".plan-dtls").show();
// 		$(".recuring-plan-item").show();
// 	}
// })


// $(".discount").hide();
// $(".recommended-plan .discount").show();
// $("#addmonth").change(function() {
// 	if($(this).is(':checked')) {
// 		$(".discount").show();
// 	}else{
// 		$(".discount").hide();
// 		// add this also
// 		$(".recommended-plan .discount").show();
// 	}
// })


// $(".more-variable").hide();
// if($(".plan-variables-tabel table tbody tr").length >= 11) {
// 	$(".more-variable").show();
// } 

// $(function() {
// 	$('.trigger-check').change(function() {
// 		var hiddenId = $(this).attr("data-trigger");
// 		if ($(this).is(':checked')) {
// 			$("#" + hiddenId).addClass("active");
// 		}else{
// 			$("#" + hiddenId).removeClass("active");
// 		}
// 	});
// });


// $(window).scroll(function() {
//     var scroll = $(window).scrollTop();
//     if (scroll >= 30) {
//         $('.zc-created-plans').addClass("active"); 
		
//     } else {
// 		$('.zc-created-plans').removeClass("active"); 
//     }
// });


// $(".tempopenclick").on('click', function(){
// 	$(".zc-module-plane").addClass("active");
// });
// $(".tempoverlay").on('click', function(){
// 	$(".zc-module-plane").removeClass("active");
// });

 
// if ($('.droppable-area1').length > 0) {
// $(".droppable-area1").sortable({
//     revert: true,
//     stop: function(event, ui) { 
//     }
// });
// }

  
// (function($) {
    
//     $('.zc-tdnamedata').sortable({
//      //   connectWith: 'ul'
//     });    
     
// })(jQuery);


  
// pricing plan js end 

// $('.checkinactclk').change(function(){
//     if($(this).is(":checked")) {
//         $('.multibtndatapt').addClass('inputcheck'); 
		
//     } else {
// 		$('.multibtndatapt').removeClass('inputcheck'); 
//     }
// });
$(function () {
	$(".checkinactclk").click(function () {
		if ($('.checkinactclk').is(":checked")) {
			$('.inactivebtnrow').removeClass('d-none'); 
			$('.multibtndatapt').addClass('d-none'); 
		} else {
			$('.inactivebtnrow').addClass('d-none'); 
			$('.multibtndatapt').removeClass('d-none'); 
		}
	});
});

 
	// $('input.form-control').keyup(function(event) {
	//   var textBox = event.target;
	//   var start = textBox.selectionStart;
	//   var end = textBox.selectionEnd;
	//   textBox.value = textBox.value.charAt(0).toUpperCase() + textBox.value.slice(1).toLowerCase();
	//   textBox.setSelectionRange(start, end);
	// });
   
 
	if ($('#yesradio').length > 0) {
		$('#yesradio').change(function() { 
			$(".indivi-non-bu-box").addClass('d-none'); 
			  $(".gstinbox").removeClass('d-none');  
		});
	 }
	 
	 if ($('#noradio').length > 0) {
		$('#noradio').change(function() { 
			  $(".gstinbox").addClass('d-none');  
			  $(".indivi-non-bu-box").removeClass('d-none'); 
		});
	 }


	 $(function () {
		$(".pcclick").click(function () {
			if ($('.pcclick').is(":checked")) {
				$('.clearcard').removeClass('d-none'); 
				 
			} else {
				$('.clearcard').addClass('d-none');  
			}
		});
	});


	 $(function () {
		$(".pcclick").click(function () {
			if ($('.pcclick').is(":checked")) {
				$('.clearcard').removeClass('d-none'); 
				$('.btnprevcon').removeClass('precontinue'); 
				
				$('.plansecwrap').addClass('d-none'); 
				 
			} else {
				$('.clearcard').addClass('d-none'); 
				$('.btnprevcon').addClass('precontinue'); 
				$('.plansecwrap').removeClass('d-none'); 
				
			}
		});
	});

	// $(".clearcardbtn").on('click',function(){ 
	// 	$('.pcclick:checked').prop('checked',false);
	// 	$('.clearcard').addClass('d-none');  
	// 	$('.btnprevcon').addClass('precontinue'); 
	// 	$('.plansecwrap').removeClass('d-none'); 
	// });


	$(".clickrightarrow").on('click',function(){ 
		$(this).parents('.zc-tabplan-box').toggleClass('open-details');
		$(this).parents('.zc-tabplan-box').find('.seedetailsplan').toggleClass('d-none');
	});

	$(".seedetailsplan").on('click',function(){ 
		$(this).parents('.zc-tabplan-box').find( ".clickrightarrow" ).trigger( "click" );
	});

	


	if ($('#add_text').length > 0) { 
	const textarea = document.getElementById("add_text");

	function setHeight(elem) {
	  const style = getComputedStyle(elem, null);
	  const verticalBorders = Math.round(parseFloat(style.borderTopWidth) + parseFloat(style.borderBottomWidth));
	  const maxHeight = parseFloat(style.maxHeight) || 300;
	  
	  elem.style.height = "auto";
	
	  const newHeight = elem.scrollHeight + verticalBorders;
	  
	  elem.style.overflowY = newHeight > maxHeight ? "auto" : "hidden";
	  elem.style.height = Math.min(newHeight, maxHeight) + "px";
	}
	
	textarea.addEventListener("input", (e) => {
	  setHeight(e.target);
	});
	
	setHeight(textarea);

}




// mail cc js start
// $(".cc-sender").hide();
// $(".cc-tag").on('click', function(){
// 	$(".cc-sender").css("display", "flex");
// 	$(".cc-tag").hide();
// });

// // mail composer Editor js start 
// $(document).ready(function(evt) {
// 	// FIXME : enable image & table resize
// 	document.execCommand("enableAbsolutePositionEditor", false, true)
// 	document.execCommand("enableInlineTableEditing", false, true)
// 	document.execCommand("enableObjectResizing", false, true) 
// 	// TODO : enable insert table 
// 	$('.btns button').click(function(evt) {
// 		let value = null
// 		if ($(this).hasClass("prompt")) {
// 			value = prompt('Enter the link here: ', 'http:\/\/');
// 		}
// 		execCmd($(this).data('cmd'), value)
// 	});

// 	$('.btns select').change(function(evt) {
// 		execCmd($(this).data('cmd'), $(this).val())
// 	});

// 	$('.btns input').change(function(evt) {
// 		execCmd($(this).data('cmd'), $(this).val())
// 	});
// }) 
// function execCmd(cmd, value) {
// 	document.execCommand(cmd, false, value);
// }

// function getStyle () {
// 	const colour = document.queryCommandValue("ForeColor");
// 	const fontSize = document.queryCommandValue("FontSize");
	
// 	alert(colour + ", " + fontSize)
// }
// mail composer Editor js end


// check button js
if ($('#continue-btn').length > 0) {
(()=> {
	const button = document.getElementById('continue-btn');
	const loading = document.querySelector('u-loading');
	const tick = document.querySelector('u-success');
	
	const setFinished = () => {
	  button.classList.remove('c-btn__loading');
	  button.classList.add('c-btn__finished');
	}
	
	const clickButton = (e) => {
	  console.log('clicked');
	  if(button.className.indexOf('loading') >= 0) {
		button.classList.remove('c-btn__loading');
		button.classList.remove('c-btn__finished');
	  } else {
		button.classList.add('c-btn__loading');
		setTimeout(setFinished, 570);
	  }
	  
	}
	
	button.addEventListener('click', e => clickButton(e));
	
})();
}

/******************* */
$.expr[":"].contains = $.expr.createPseudo(function(arg) {
	return function( elem ) {
		return $(elem).text().toUpperCase().indexOf(arg.toUpperCase()) >= 0;
	};
});

$(document).ready(function() {
	
	$('ul#to-tags').click(function() {
		$('#search-field').focus();
	});
	$('#search-field').keypress(function(event) {
		if (event.which == '13') {
			if (($(this).val() != '') && ($("#to-tags .addedTag:contains('" + $(this).val() + "') ").length == 0 ))  {	
					$('<li class="addedTag"> <div class="leadiner"><figure class="navybluedate">Rk</figure><div class="leadname"><h3>' + $(this).val() + '</h3></div></div></li>').insertBefore('#to-tags .tagAdd');
					$(this).val('');	
			} else {
				$(this).val('');

			}
		}
	});

});


$(document).ready(function() {
	$('#removeTagBtn').click(function() {
		$('#selectedTags option:selected').each(function(el) {
			$(this).appendTo($('#tags'));
		});
	});
	$('.tagRemove').click(function(event) {
		// event.preventDefault();
		$(this).parent().remove();
	});
	$('ul#cc-tags').click(function() {
		$('#cc-search-field').focus();
	});
	$('#cc-search-field').keypress(function(event) {
		if (event.which == '13') {
			if (($(this).val() != '') && ($("#cc-tags .addedTag:contains('" + $(this).val() + "') ").length == 0 ))  {
					$('<li class="addedTag">' + $(this).val() + '<span class="tagRemove" onclick="$(this).parent().remove();"><i><svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4.08301 9.91602L9.91638 4.08264" stroke="#0F1425" stroke-opacity="0.55" stroke-linecap="round" stroke-linejoin="round"/><path d="M9.91638 9.91736L4.08301 4.08398" stroke="#0F1425" stroke-opacity="0.55" stroke-linecap="round" stroke-linejoin="round"/></svg></i></span><input type="hidden" value="' 
					+ $(this).val() + '" name="tags[]"></li>').insertBefore('#cc-tags .tagAdd');
					$(this).val('');

			} else {
				$(this).val('');

			}
		}
	});

});
/******************* */

// multiple email tags js start

// if ($('.addcloneclick').length > 0) {
// $(document).on('click', '.addcloneclick', function(e) {
// 	var clone = $(this).closest('tr').clone(true).insertAfter( $(this).closest('tr'));
// 	$('.dropdownsubmenu').removeClass('active');
// });
// $(document).on('click', '.btnDeleteRow', function(e) {
// 	$(this).parents('tr').remove();
// });
// }

 
// /* Share Configuration start*/
// $(document).on('click', '#addselect', function(e) { 
// 	$('#selectholder1 input:checked').each(function () { 
// 	  $(this).parents('li').appendTo('#selectholder2 .mCSB_container');  
// 	});
//   });  
//   $(document).on('click', '#removeselect', function(e) {  
// 	$('#selectholder2 input:checked').each(function () { 
// 	 $(this).parents('li').appendTo('#selectholder1 .mCSB_container'); 
// 	});
//   });
/* Share Configuration end*/
 





//  add new tag js start
// $(".addtagclick").on('click', function(){
//     $('body').addClass('hidden-scroll');
//     $("#AddNewtagModel").addClass('open-it')
// });

$(document).ready(function(){
    $('.add-tag-dropdown').dropdown({multi_select:true});
});
$.fn.dropdown = function(options) {
    var $input = this.find('input'),
        $options_list = this.find('.options_list'); 
    $input.on('click', function(){
        $options_list
            .slideDown("fast").css('display', 'flex');
    });

    // $options_list.on('click','.option', function() {

    //     $(this).clone().appendTo('.selected_list');
    //     $(this).parents('.options_list').css('display', 'none');
    //     $(this).addClass('d-none');
    // });
};

// $(document).on('click', '.remove_item-1', function(){
//     $(this).parents('.option').remove();
//     $('.options_list .option-1').removeClass('d-none');
// });
$(document).on('click', '.remove_item-2', function(){
    $(this).parents('.option').remove();
    $('.options_list .option-2').removeClass('d-none');
});
$(document).on('click', '.remove_item-3', function(){
    $(this).parents('.option').remove();
    $('.options_list .option-3').removeClass('d-none');
});

$('.add-tag-dropdown .drop-wrap').hide();
// $('[data-search]').on('keyup', function() {
//     var searchVal = $(this).val();
//     var filterItems = $('[data-value]');

//     if ( searchVal != '' ) {
//         $(' [data-value*="' + searchVal.toLowerCase() + '"]').removeClass('d-none');
// 		filterItems.addClass('d-none');
//         if (searchVal !== filterItems) {
//             $('.add-tag-dropdown .drop-wrap').css('display', 'flex');
//             $(' [data-value*="' + searchVal.toLowerCase() + '"]').removeClass('d-none');
//             //$('.options_list').show();
// 			$('.selected_list .option').removeClass('d-none'); 
//         } else{
//             $('.add-tag-dropdown .drop-wrap').hide();
//             $('.options_list').show();
//         }
//     } 
//     else {
//         $('.options_list').show();
//         $('.add-tag-dropdown .drop-wrap').hide();
//         filterItems.removeClass('d-none');
//     }		
// }); 
$.fn.selectedList = function() {
    var list = [];
    this.find('.selected_list .option').each(function(ind, option) {
        list.push({
            key: $(option).attr('data-value'),
            value: $(option).find('.text').text().trim()
        })
    });
    return list;
};

$(".zcright-arrow.dropdownsubmenu").on('click', function (e) {
	if ($('.selection-items').hasClass("active")) {
		$('.selection-items').removeClass("active");
	} else {
		$('.selection-items').addClass("active");
	}
});
$(document).on("click", function (e) {
	if (!$(e.target).hasClass("dropdownsubmenu") && !$(e.target).hasClass("color-dot")) {
		$(".selection-items").removeClass("active");
	}
});
// $('.select-item-list input[type="text"]').on('keydown, keyup', function () {
//     //get a reference to the text input value
//     var texInputValue = $('#tagger').val();
    
//     //show the text input value in the UI
//     $('#message p span').html(texInputValue);
// });

// for remove tag
$('.items_list input[type="text"]').on('keydown, keyup', function () {
    //get a reference to the text input value
    var texInputValue = $('#trigger-input').val();
    
    //show the text input value in the UI
    $('#typer p span').html(texInputValue);
});

//  add new tag js end
$(document).on("click", function(e) { 
	if (!$(e.target).parents().is(".zcnew-tag")) {
	  $(".options_list").slideUp("fast").css('display', 'none');
	}
});



 



/* Dashboard js start */
// if ($('.drag-item').length > 0) {
// $('.drag-item').draggable({
// 	helper: "clone",
// 	placeholder: "highlight",
// 	opacity: 0.8,
// 	zIndex: 9999999,
// 	appendTo: "body",
	
// });
// }

 


if($(".clearcardbtn").length > 0){
	$(".clearcardbtn").on('click', function(){ 
		$('.clearcardstrip').addClass('d-none');
		$('.left-title-wrap').removeClass('d-none');
		$('.vector-button').removeClass('d-none');

		
		});
}


$(".convermapcheckbox input:checkbox:not(:checked)").each(function() {
    var column = "table ." + $(this).attr("name");
    $(column).hide();
	$(this).parents('li').addClass('un-checked');
});

$(".convermapcheckbox input:checkbox").click(function(){
    var column = "table ." + $(this).attr("name");
    $(column).toggle(); 
	$(this).parents('li').toggleClass('un-checked');
});


if ($('.convermapsorting').length > 0) {
	$(".convermapsorting").sortable({
		revert: false,
        axis: "y",
        placeholder: 'ui-state-highlight',
		items: "li:not(.un-checked)",
		start: function(e, ui) {
			// creates a temporary attribute on the element with the old index
			// $(this).attr('data-previndex', ui.item.index());
		},
		stop: function(event, ui) { 
			// console.log('raviii=>>',event);
			// var newIndex = ui.item.index();
			// var oldClass = ui.item.find('input').attr('name');
			// var th_new = $('.conversionmaptable tr').find('th').eq(newIndex+2);
			// var td_new = $('.conversionmaptable tr').find('td').eq(newIndex+2);
			// var newTableClass = td_new[0].className;
			// var newTd = td_new[0];
			// var newTh = th_new[0];
			// console.log('thhh',newTd);
			// console.log('tddd',newTh);
			// console.log('newTableClass',newTableClass);
			// $('.'+newTableClass).remove();
		 //$('.throw-conversion .'+oldClass).append(newTh);

 

			// var oldIndex = $(this).attr('data-previndex');
        // $(this).removeAttr('data-previndex');
		// console.log('this==>', $(this).find('input').attr('name'));
		// console.log('this==>', ui.item.find('input').attr('name'));
			// console.log('old=>>',oldIndex);
			// console.log('new=>>',newIndex);
			
			// var td_old = $('.conversionmaptable tr').find('td').eq(oldIndex+2);
			// console.log('td=>>',td_new[0].className);
			// console.log($(this).find('input').attr('name'), 'Current');
			// console.log($(this).parents('li').find('input'), 'After');

			

		} 
	});
	$(".convermapsorting").disableSelection();
	}
 


	//$( ".conversionmaptable" ).scrollLeft(500).find('tr td:first-child,tr th:first-child').addClass('shadowtable');



// $(".conversionmaptable").scrollLeft(function () {
// 	console.log('left scroll here');
// 	$(this).scrollLeft( 200 ).find('tr td:first-child,tr th:first-child').addClass('shadowtable'); 
// });
 
 
$(document).ready(function() {
    $(".conversitionmapouter .zc-tablewrap").on("scroll", function () {
        var cur = $(this).scrollLeft();
        if (cur == 0) {
            $('.conversitionmapouter tr td:first-child,.conversitionmapouter tr th:first-child').addClass('shadow-right').removeClass('shadowtable');
        } 
        else {
            var max = $(this)[0].scrollWidth - $(this).parent().width();
            if (cur == max) {
                $('.conversitionmapouter tr td:first-child,.conversitionmapouter tr th:first-child').addClass('shadowtable').removeClass('shadow-right');
            } else {
                $('.conversitionmapouter tr td:first-child,.conversitionmapouter tr th:first-child').addClass('shadow-right shadowtable');
            }
        }
    });
    //$(".zc-tablewrap").trigger("scroll");
});




$(".conversionmaptable .zc-customselect").change(function(){  
 $('.saveconversing').removeClass('disabled');  
 // Change the content based on the selected option value
 var selectedOption = $(this).find('.selected').text(); 
 $(".valuechangedata").text(selectedOption);
});



$('.saveconversing').on('click', function(){  
	(function(){ 
		$('#SuccessModelMapping').addClass('open-it'); 
		$('.saveconversing').addClass('disabled');  
	 
setTimeout(function(){ 
	 $('#SuccessModelMapping').removeClass('open-it');

},3000); /* 1000 = 1 second*/
})();
});

 

// leads reports checkbox
// $('.switchcheck input:checkbox').change(function(){
//     if($(this).is(":checked")) {
//        // $('div.menuitem').addClass("menuitemshow");
//     } else {
// 		$("#AlertModel").addClass('open-it'); 
//     }
// });


// $('.assignnewclick').on('click', function(){
// 	$("#AlertModel").removeClass('open-it'); 
// $("#AssignNewFormModel").addClass('open-it')
// });

// $('.assignsuccess').on('click', function(){
// 	$("#AlertModel").removeClass('open-it'); 
// $("#AssignNewFormModel").removeClass('open-it');
// $("#SuccessAssign").addClass('open-it')
// setTimeout(function(){ 
// 	$("#SuccessAssign").removeClass('open-it')

// },3000); 
// });

// $('.setpermissionclk').on('click', function(){ 
// 	$('#FormPermissionMiddle').addClass('open-it');
// });

// if($(".selectinputtags").length>0){
// 	$(".selectinputtags").selectize({
// 	  plugins: ["remove_button"],
// 	  delimiter: ",",
// 	  persist: false,
// 	  placeholder: 'Click to Select Roles',
// 	  create: function (input) {
// 		return {
// 			value: input,
// 			text: input,
// 		};
// 	  },
// 	});
// 	}

// super admin start

 
function loading() {
  if ($(".percentageline").length > 0) {
    document.querySelectorAll(".percentageline").forEach(function (current) {
      let startWidth = 0;
      const endWidth = current.dataset.size;

      /* 
	  setInterval() time sholud be set as trasition time / 100. 
	  In our case, 2 seconds / 100 = 20 milliseconds. 
	  */
      const interval = setInterval(frame, 20);

      function frame() {
        if (startWidth >= endWidth) {
          clearInterval(interval);
        } else {
          startWidth++;
          current.style.width = `${endWidth}%`;
          current.firstElementChild.innerText = `${startWidth}%`;
        }
      }
    });
  }
}
setTimeout(loading, 1000);

setTimeout(() => {
  $("#successhistory").addClass("open-it");
  $(".nullvalue").addClass("d-none");
  $(".datavalue").removeClass("d-none");
  $(".clonetablenew").removeClass("d-none");
}, "3000");

setTimeout(() => {
  $("#successhistory").removeClass("open-it");
}, "6000");

$(".partnerwithbox .upicardsbtn").on("click", function () {
  $(this).addClass("active").siblings().removeClass("active");
  $(".confirmpaybt").removeClass("dissabled");
});

// clone and remove functions
$(".add-more-clone").on("click", function () {
  var $tableBody = $(".clone-list-wrap"),
    $trLast = $tableBody.find(".cloner-list:last"),
    $trNew = $trLast.clone();
  $trLast.after($trNew);
});

$(document).on("click", ".remove-btn-clone", function () {
  $(this).parents(".cloner-list").remove();
});

/* tags value start */
if ($(".selectinputtags").length > 0) {
  $(".selectinputtags").selectize({
    plugins: ["remove_button"],
    delimiter: ",",
    persist: false,
    placeholder: "Enter Tag Name",
    create: function (input) {
      return {
        value: input,
        text: input,
      };
    },
  });
}
/* tags value end */

// $(document).on("click", ".continuesaveclk", function () {
//   $("#AddNewRoleModel").removeClass("open-it");
//   $("#Loading").removeClass("d-none");
//   setTimeout(function () {
//     $("#SuccessModel").addClass("open-it");
//     $(".roleclonerow").removeClass("d-none");
//     $("#Loading").addClass("d-none");
//   }, 3000);
//   setTimeout(function () {
//     $("#SuccessModel").removeClass("open-it");
//   }, 6000);
// });

// $(document).on("click", ".clonerow", function () {
//   var $tr = $(this).closest("tr");
//   var $clone = $tr.clone();
//   //$clone.find(':text').val('');
//   $tr.before($clone);
//   $(".dropdownsubmenu").removeClass("active");
//   $clone.find(".admindelete").removeClass("d-none");
// });

// $(document).on("click", ".deleteclonerow", function () {
//   $(this).closest("tr").remove();
// });

/*modules js start*/
$(document).on("click", ".newmodelclk", function () {
  $("#AddModule").addClass("open-it");
});

$(document).on("click", ".addformmoduleclk", function () {
  $("#AddFormModule").addClass("open-it");
});

$(document).on("click", ".updateclk", function () {
  //get a reference to the text input value
  var texInputValue = $(".changetitle").val();
  //show the text input value in the UI
  $(".changetxt").html(texInputValue);

  var texDescValue = $(".changedesctext").val();
  $(".changedesc").html(texDescValue);

  $("#AddFormModule").removeClass("open-it");
});

$(".editpropertiesclicknew2").on("click", function () {
  $("body").addClass("hidden-scroll");
  $("#EditPropModel").addClass("open-it");
});

$(".editpropertieslgdata").on("click", function () {
  $("body").addClass("hidden-scroll");
  $("#EditPropModelNon").addClass("open-it");
});

$(".newpipelineclk").on("click", function () {
  $("body").addClass("hidden-scroll");
  $("#NewPipelineBodyModel").addClass("open-it");
});

// $(".editlinkclk").on("click", function () {
//   $("body").addClass("hidden-scroll");
//   $("#EditLinkingModel").addClass("open-it");
// });

window.onload = () => {
  $("#OnloadSuccess").addClass("open-it");
  setTimeout(() => {
    $("#OnloadSuccess").removeClass("open-it");
  }, 3000);
};

$(".genprevclick").on("click", function () {
  $(".emptyperview").addClass("d-none");
  $(".previewdatawrap").removeClass("d-none");
});

//  $(".newcustomizemodelclk").on('click', function(){
// 	$('body').addClass('hidden-scroll');
// 	$("#NewCustomizeModel").addClass('open-it')
//  });
// $(".version-history-click").on("click", function () {
//   $("#VersionHistoryModel").addClass("open-it");
// });

$(document).on("click", ".maximizeclick", function () {
  $(this).parents(".box").addClass("maximize");
  $(".maximizeicon").removeClass("d-none");
});
$(document).on("click", ".maximizeicon", function () {
  $(this).parents(".box").removeClass("maximize");
  $(this).addClass("d-none");
});

/* tooltip js*/
{
  /* use html <p class="zc-tooltip-trigger" data-tooltip="Tooltip">Hover</p> */
}
$(document).ready(function () {
  $(".zc-tooltip-trigger").hover(
    function () {
      var tooltipText = $(this).data("tooltip");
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

	// Event handler for moblistcheck focus
	$('.moblistcheck').on('focus', function() {
		// Hide the moblist dropdown of other input fields
		$('.moblist').not($(this).closest('.mobilenosearch').find('.moblist')).addClass('d-none');

		// Show the moblist dropdown of the current input field
	// Event handler for outside click to hide moblist
	$(document).on('click', function(event) {
	  var target = $(event.target);
  
	  // Check if the click is outside of the moblist elements
	  if (!target.closest('.moblistcheck, .moblist').length) {
		// Hide the moblist dropdown of all input fields
		$('.moblist').addClass('d-none');
	  }
	});		$(this).closest('.mobilenosearch').find('.moblist').removeClass('d-none');
	});

});

/* Roles New Draggabke js start*/
// if ($(".drag-item-table").length > 0) {
//   $(".drag-item-table").draggable({
//     helper: "clone",
//     placeholder: "highlight",
//     opacity: 0.8,
//     zIndex: 9999999,
//     revert: "invalid",
//     appendTo: "body",
//     connectWith: "#droppableArea tbody",
//   });
// }

// $("#droppableArea tbody").droppable({
//   tolerance: "pointer",
//   over: function (event, ui) {
//     $(this).prepend(`<tr class='blanktd'>
// 		<td colspan='4'>
// 		  <table>
// 			<tr>
// 			  <td></td>
// 			</tr> 
// 		  </table>
// 		</td>
// 	  </tr>`);
//   },
//   out: function (event, ui) {
//     $(".blanktd").remove().addClass("d-none");
//   },
//   drop: function (event, ui) {
//     var clonedRoleManager;
//     var droppedItem = ui.helper.attr("class");
//     if (droppedItem.includes("drag-item-table1")) {
//       clonedRoleManager = $("#rolemanager")
//         .clone()
//         .removeAttr("id")
//         .removeAttr("hidden");
//       clonedRoleManager.removeClass("d-none");
//     } else if (droppedItem.includes("drag-item-table2")) {
//       clonedRoleManager = $("#agent")
//         .clone()
//         .removeAttr("id")
//         .removeAttr("hidden");
//       clonedRoleManager.removeClass("d-none");
//     }
//     $(".blanktd").remove().addClass("d-none");
//     $(this).prepend(clonedRoleManager);
//   },
// });
/* Roles New Draggabke js end*/

if ($(".drag-item-modules").length > 0) {
  $(".drag-item-modules").draggable({
    helper: "clone",
    placeholder: "highlight",
    opacity: 0.8,
    zIndex: 9999999,
    revert: "invalid",
    appendTo: "body",
    connectWith: "#droppableAreaModule tbody",
  });
}

// $("#droppableAreaModule tbody").droppable({
//   tolerance: "pointer",
//   over: function (event, ui) {
//     $(this).prepend(`<tr class='blanktd'>
// 		<td colspan='4'>
// 		  <table>
// 			<tr>
// 			  <td></td>
// 			</tr> 
// 		  </table>
// 		</td>
// 	  </tr>`);
//   },
//   out: function (event, ui) {
//     $(".blanktd").remove().addClass("d-none");
//   },
//   drop: function (event, ui) {
//     var clonedRoleManager;
//     var droppedItem = ui.helper.attr("class");
//     if (droppedItem.includes("drag-item-modules")) {
//       clonedRoleManager = $("#ModuleRow")
//         .clone()
//         .removeAttr("id")
//         .removeAttr("hidden");
//       clonedRoleManager.removeClass("d-none");
//     }
//     //    else if (droppedItem.includes('drag-item-table2')) {
//     // 	clonedRoleManager = $('#agent').clone().removeAttr('id').removeAttr('hidden');
//     // 	clonedRoleManager.removeClass('d-none');
//     //   }
//     $(".blanktd").remove().addClass("d-none");
//     $(this).prepend(clonedRoleManager);
//   },
// });
 
 