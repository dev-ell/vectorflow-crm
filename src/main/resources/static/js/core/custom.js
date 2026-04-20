$(document).ready(function() {

    //agent profile view popup
    $(document).on('click', '.bd-cf-profile-view', function() {
        $('#agent-info-popup.bd-cf-popup-overlay').show();
        $('#chat-popup.bd-cf-popup-overlay').hide();
    });
    $(document).on('click', '#agent-info-popup.bd-cf-popup-overlay .bd-cf-popup-close', function() {
        $('#agent-info-popup.bd-cf-popup-overlay').hide();
    });
    

     //Agent chat popup
     $('.agent-report tr td:not(:last-child)').click(function () { 
        $('#chat-popup.bd-cf-popup-overlay').show();
    });
    $(document).on('click', '#chat-popup.bd-cf-popup-overlay .bd-cf-popup-close', function() {
        $('#chat-popup.bd-cf-popup-overlay').hide();
    });
    
    // custom report selection 
     
        $("input[name$='creport']").click(function() {
            var test = $(this).val();
            $("div.cr-com").hide();
            $("#" + test).show();
    }); 
    //more recepients
    
    $(document).on('click', '.bd-cr-recep-more', function() {
        
        $('.bd-cr-recepient-list ul').toggleClass('bd-cr-recep-less');
    });
    
    //confirm delete popup 
    $(document).on('click', '.bd-wl-delete', function() {
        $('#delete-confirmation').fadeIn();
    });
    

    //custom report more action
    $(document).on('click', '.bd-wl-more', function() {
        $(this).find('.bd-cn-dropdown').slideToggle();
    });

      //create channel popup
      $(document).on('click', '.bd-cn-add', function() {
        $('.channel-overlay').show();
    });

    //channel more add button
    
    $(document).on('click', '.bd-cn-more-box', function() {
        $(this).parent('.bd-cn-more').find('.bd-cn-dropdown').slideToggle();
    });
    //live chat bot configurator */
    
    //popup profile icon update open and close 
    $(document).on('click', '.bd-cf-icon-panel .bd-cf-more', function() {
        $('.bd-cf-popup-overlay').show();
    });
    $(document).on('click', '.bd-cf-popup-close', function() {
        $('.bd-cf-popup-overlay').hide();
    });

    //email to developer open and close 
    $(document).on('click', '#email-developer-btn', function(e) {
        e.preventDefault();
        $('#emailtodeveloper.bd-cf-popup-overlay').show();
    });
    $(document).on('click', '#emailtodeveloper .bd-cf-popup-close', function() {
        $('#emailtodeveloper.bd-cf-popup-overlay').hide();
    });
    
    //position update
    $(document).on('click', '.widgetLeft', function() {
        $(this).addClass('selected');
        $('.widgetright').removeClass('selected')
        $('.bd-cf-right-fix').addClass('bd-pos-left').removeClass('bd-pos-right');
    });
    $(document).on('click', '.widgetright', function() {
        $(this).addClass('selected');
        $('.widgetLeft').removeClass('selected')
        $('.bd-cf-right-fix').removeClass('bd-pos-left').addClass('bd-pos-right');
        
    });


    // shape update
    $(document).on('click', '.bd-cf-square', function() {
        $(this).addClass('selected');
        $('.bd-cf-circle').removeClass('selected')
        $('.lc-wel-msg').addClass('bd-cf-square-box').removeClass('bd-cf-circle-box');
    });
    $(document).on('click', '.bd-cf-circle', function() {
        $(this).addClass('selected');
        $('.bd-cf-square').removeClass('selected')
        $('.lc-wel-msg').addClass('bd-cf-circle-box').removeClass('bd-cf-square-box');
    });
    

    // button click on ripple
    $(document).on('click', '.bd-cf-ripple-box', function() {
        //$('#bd-cf-ripple-btn').prop('checked', true);
        var checkBoxes = $("#bd-cf-ripple-btn");
        if(checkBoxes.prop("checked")==true){
            checkBoxes.prop("checked", false);
            $('.lc-wel-msg .bd-cf-ripple').fadeOut();     
        }
        else{
            checkBoxes.prop("checked", true);
            $('.lc-wel-msg .bd-cf-ripple').fadeIn();
        }
    });

    // button click on updown
    $(document).on('click', '.bd-cf-updown-box', function() {
        //$('#bd-cf-ripple-btn').prop('checked', true);
        var checkBoxes = $("#bd-cf-updown-btn");
        if(checkBoxes.prop("checked")==true){
            checkBoxes.prop("checked", false);
            $('.lc-wel-msg .lc-chat-fixed').removeClass('bd-cf-updown'); 
        }
        else{
            checkBoxes.prop("checked", true);
            $('.lc-wel-msg .lc-chat-fixed').addClass('bd-cf-updown'); 
        }
    });
    
    //popup message box
    $(document).on('click', '.bd-cf-message-btn', function() {
        //$('#bd-cf-ripple-btn').prop('checked', true);
        var checkBoxes = $("#popup-message-check");
        if(checkBoxes.prop("checked")==true){
            checkBoxes.prop("checked", false);
            $('.bd-cf-message-box').slideUp();
        }
        else{
            checkBoxes.prop("checked", true);
            $('.bd-cf-message-box').slideDown();
        }
    });
    //new navigation
    $(document).on('click', '.nav-toggle-main', function() {
        $('body').toggleClass('nav-expand');
        $('.header_container').toggleClass('pd-l-230');
        $('main').toggleClass('pd-l-230');
    });

    $(document).on('click', '.nav-dropdown-menu', function() {
        $('.nav-inner-dropdown').toggleClass('sun-nav-show');
        $(this).toggleClass('nav-menu-open');
    });


// new navigation 

	//filter dropdown
    $(document).on('click', '.bt-multiselect-custom', function(event) {
        if ($(this).parent('.bt-selection').find('.multi-filter-dropdown:hidden').length > 0) {
            $('.multi-filter-dropdown').hide();
        }
        $(this).toggleClass('bt-multiselect-open');
        $(this).parent('.bt-selection').find('.multi-filter-dropdown').slideToggle();
    });
     
    //list search 
    $(document).on("keyup", ".lc-list-search", function() {
        
        var searchText = this.value;
        var searchRegex = new RegExp(searchText, "i");
        var hasFilter = searchText.length > 0;
        var $list = $(".lc-data-list");
        console.log('abc ----',searchText);
        $list.toggleClass("lc-filtered", hasFilter);
 
        $list.find("li").each(function(i, el) {
            var $el = $(el)
            var elText = $el.text();
            var match = searchRegex.test(elText);
 
            $el.toggleClass("lc-found", match)
        })
        var found = $(".lc-data-list li.lc-found").length;
        if (found == '0') {
            $('.lc-list-empty').removeClass('lc-hide');
        } else {
            $('.lc-list-empty').addClass('lc-hide');
        }
    });

	// select2 add
 $('.single-select').select2(); 
    if ($('.add #channelGroupValue').length > 0) {
        var channelTypeSelected = $('.add #channelGroupValue option:selected');
        $(".add .channel_type_t_token_info").hide();
        var data = channelTypeSelected.data("channel-type");
        if (data != "") {
            $(".add #channel_type_t_" + data).show();
            $(".add #channel_type_t_" + data + " input").each(function() {
                $(this).attr("required", "required");
            });
        }
    }
    $(document).on('change', '.add #channelGroupValue', function() {
        var channelTypeSelected = $('#channelGroupValue option:selected');
        $(".add .channel_type_t_token_info").hide();
        $(".add .channel_type_t_token_info input").each(function() {
            $(this).removeAttr("required");
        });
        var data = channelTypeSelected.data("channel-type");
        if (data != "") {
            $(".add #channel_type_t_" + data).show();
            $(".add #channel_type_t_" + data + " input").each(function() {
                $(this).attr("required", "required");
            });
        }
    });
    $(document).on('change', '.edited #channelGroupValue', function() {
        var channelTypeSelected = $('.edited #channelGroupValue option:selected');
        $(".edited .channel_type_t_token_info").hide();
        $(".edited .channel_type_t_token_info input").each(function() {
            $(this).removeAttr("required");
        });
        var data = channelTypeSelected.data("channel-type");
        if (data != "") {
            $(".edited #channel_type_t_" + data).show();
            $(".edited #channel_type_t_" + data + " input").each(function() {
                $(this).attr("required", "required");
                // $(this).attr("disabled", "disabled");
            });
        }
    });

    if ($(".scroller_custom").length > 0) {
        $(".scroller_custom").niceScroll({
            scrollspeed: 60,
            smoothscroll: true,
            cursorborder: "",
            cursorcolor: "#000",
            boxzoom: false,
            cursoropacitymax: 0,
            touchbehavior: true,
            overflowx: true,
            autohidemode: false,
        });
    }

    $(document).on("click", ".delete-item", function(e) {
        var conf = confirm("Are you sure you want to delete.");

        if (!conf) {
            e.preventDefault();
            return false;
        } else {
            var m_id = $(this).data("id");
            var obj = $(this).data("obj");
            var loc = $(this).data("loc")
            $.ajax({
                type: "DELETE",
                url: "/" + obj + "/delete/" + m_id,
                success: function(response) {
                    if (loc) {
                        window.location = "/" + loc;
                    } else {
                        window.location = "/business#" + obj + "-tab";
                        window.location.reload();
                    }
                },
                error: function(jqXHR) {
                    alert('something went wrong!')
                }
            });
            return true;
        }
    });

    $(".digitsOnly").keypress(function (e) {
        //if the letter is not digit then display error and don't type anything
        if (e.which != 8 && e.which != 0 && (e.which < 48 || e.which > 57)) {
           //display error message
           $("#errmsg").html("Digits Only").show().fadeOut("slow");
                  return false;
       }
      });

    $('#templateApprovalRequired').bind('change', function() {
        document.getElementById("templateApprovalRequired").value = document.getElementById("templateApprovalRequired").checked;
    });

    $('#incomingMediaSupported').bind('change', function() {
        document.getElementById("incomingMediaSupported").value = document.getElementById("incomingMediaSupported").checked;
    });

    $('#userVerified').bind('change', function() {
        document.getElementById("userVerified").value = document.getElementById("userVerified").checked;
    });

    //accordion usage and plan page
     $('.accordion .item .heading').click(function() {

            var a = $(this).closest('.item');
            var b = $(a).hasClass('open');
            var c = $(a).closest('.accordion').find('.open');

            if(b != true) {
                $(c).find('.content').slideUp(200);
                $(c).removeClass('open');
            }

            $(a).toggleClass('open');
            $(a).find('.content').slideToggle(200);

        }).first().trigger('click');


});

if ($(".verticle_scroller_pt").length > 0) {
    document.querySelector('.verticle_scroller_pt').addEventListener('mousewheel', (e) => {
        document.querySelector('.verticle_scroller_pt').scrollLeft = document.querySelector('.verticle_scroller_pt').scrollLeft + e.deltaY;
    })
}

$(function() {
    var ink, d, x, y;
    $(".ripplelink,.sidebar_left ul li a,.sidebar_right ul li a").on('mouseover', function(e) {
        if ($(this).find(".ink").length === 0) {
            $(this).prepend("<span class='ink'></span>");
        }
        ink = $(this).find(".ink");
        ink.removeClass("animate");

        if (!ink.height() && !ink.width()) {
            d = Math.max($(this).outerWidth(), $(this).outerHeight());
            ink.css({
                height: d,
                width: d
            });
        }
        x = e.pageX - $(this).offset().left - ink.width() / 2;
        y = e.pageY - $(this).offset().top - ink.height() / 2;
        ink.css({
            top: y + 'px',
            left: x + 'px'
        }).addClass("animate");
    });
});
$(document).ready(function() {
    $(".filter_list_data").on('click', function() {
        $(this).parents(".addnew_all_list ").addClass("open_filter_it");
    });
    $(".close_filter").on('click', function() {
        $(this).parents(".addnew_all_list ").removeClass("open_filter_it");
    });
    $(".search_list_data").on('click', function() {
        $(this).parents(".addnew_all_list").addClass("open_search_it");
    });
    $(".search_close").on('click', function() {
        $(this).parents(".addnew_all_list ").removeClass("open_search_it");
    });
    $(".cdclick").on('click', function() {
        $(this).parents(".addnew_all_list").addClass("open_cdcount_it");
        $(".scroller_custom").attr("tabindex", Math.random()); // First scrollable DIV
    });
    $(".close_btn").on('click', function() {
        $(this).parents(".addnew_all_list ").removeClass("open_cdcount_it");
    });

    $(document).ready(function() {
        $('.jgDownload').each(function(i, item) {
            var data = $(item).attr('id');
            var daysLeft = $(item).attr('daysDiff');
            var gD = new JustGage({
                id: data,
                value: daysLeft,
                decimals: 0,
                min: 0,
                max: 20,
                valueFontFamily: "Fakt Pro Nor",
                gaugeWidthScale: 0.25,
                titleFontSize: "1",
                titlePosition: "up",
                valueFontSize: "5px",
                label: "Days Left",
                labelFontSize: "12px",
                width: 300,
                height: 200,
                relativeGaugeSize: true,
                levelColors: [
                    "#3a7ff8",
                ],
                gaugeColor: [
                    "#eaebff"
                ],
                pointer: true,
                counter: true,
            });
        })
    });

    if ($("#jgDownload").length > 0) {
        var gD = new JustGage({
            id: "jgDownload",
            value: 2,
            decimals: 0,
            min: 0,
            max: 8,
            valueFontFamily: "Fakt Pro Nor",
            gaugeWidthScale: 0.2,
            titleFontSize: "1",
            titlePosition: "up",
            valueFontSize: "5px",
            label: "Days Left",
            labelFontSize: "12px",
            width: 300,
            height: 200,
            relativeGaugeSize: true,
            levelColors: [
                "#3a7ff8",
            ],
            gaugeColor: [
                "#eaebff"
            ],
            pointer: true,
            counter: true,
        });
    }

    if ($("#jgDownload2").length > 0) {
        var gD = new JustGage({
            id: "jgDownload2",
            value: 4,
            decimals: 0,
            min: 0,
            max: 8,
            valueFontFamily: "Fakt Pro Nor",
            gaugeWidthScale: 0.2,
            titleFontSize: "1",
            titlePosition: "up",
            valueFontSize: "5px",
            label: "Days Left",
            labelFontSize: "12px",
            width: 300,
            height: 200,
            relativeGaugeSize: true,
            levelColors: [
                "#3a7ff8",
            ],
            gaugeColor: [
                "#eaebff"
            ],
            pointer: true,
            counter: true,
        });
    }

    if ($("#jgDownload3").length > 0) {
        var gD = new JustGage({
            id: "jgDownload3",
            value: 1,
            decimals: 0,
            min: 0,
            max: 8,
            valueFontFamily: "Fakt Pro Nor",
            gaugeWidthScale: 0.2,
            titleFontSize: "1",
            titlePosition: "up",
            valueFontSize: "5px",
            label: "Days Left",
            labelFontSize: "12px",
            width: 300,
            height: 200,
            relativeGaugeSize: true,
            levelColors: [
                "#3a7ff8",
            ],
            gaugeColor: [
                "#eaebff"
            ],
            pointer: true,
            counter: true,
        });
    }

    if ($("#jgDownload4").length > 0) {
        var gD = new JustGage({
            id: "jgDownload4",
            value: 16,
            decimals: 0,
            min: 0,
            max: 20,
            valueFontFamily: "Fakt Pro Nor",
            gaugeWidthScale: 0.25,
            titleFontSize: "1",
            titlePosition: "up",
            valueFontSize: "5px",
            label: "Days Left",
            labelFontSize: "12px",
            width: 300,
            height: 200,
            relativeGaugeSize: true,
            levelColors: [
                "#3a7ff8",
            ],
            gaugeColor: [
                "#eaebff"
            ],
            pointer: true,
            counter: true,
        });
    }
    if ($("#jgDownload5").length > 0) {
        var gD = new JustGage({
            id: "jgDownload5",
            value: 16,
            decimals: 0,
            min: 0,
            max: 20,
            valueFontFamily: "Fakt Pro Nor",
            gaugeWidthScale: 0.25,
            titleFontSize: "1",
            titlePosition: "up",
            valueFontSize: "5px",
            label: "Days Left",
            labelFontSize: "12px",
            width: 300,
            height: 200,
            relativeGaugeSize: true,
            levelColors: [
                "#3a7ff8",
            ],
            gaugeColor: [
                "#eaebff"
            ],
            pointer: true,
            counter: true,
        });
    }
    if ($("#jgDownload6").length > 0) {
        var gD = new JustGage({
            id: "jgDownload6",
            value: 8,
            decimals: 0,
            min: 0,
            max: 15,
            valueFontFamily: "Fakt Pro Nor",
            gaugeWidthScale: 0.25,
            titleFontSize: "1",
            titlePosition: "up",
            valueFontSize: "5px",
            label: "Days Left",
            labelFontSize: "12px",
            width: 300,
            height: 200,
            relativeGaugeSize: true,
            levelColors: [
                "#3a7ff8",
            ],
            gaugeColor: [
                "#eaebff"
            ],
            pointer: true,
            counter: true,
        });
    }
    if ($("#jgDownload7").length > 0) {
        var gD = new JustGage({
            id: "jgDownload7",
            value: 2,
            decimals: 0,
            min: 0,
            max: 8,
            valueFontFamily: "Fakt Pro Nor",
            gaugeWidthScale: 0.25,
            titleFontSize: "1",
            titlePosition: "up",
            valueFontSize: "5px",
            label: "Days Left",
            labelFontSize: "12px",
            width: 300,
            height: 200,
            relativeGaugeSize: true,
            levelColors: [
                "#3a7ff8",
            ],
            gaugeColor: [
                "#eaebff"
            ],
            pointer: true,
            counter: true,
        });
    }
    $(".more_sct_clk").on('mouseover', function() {
        $(this).parents(".card_camp_li").addClass("open_it");
    });

    $(".card_camp_li").on('mouseleave', function() {
        $(this).removeClass("open_it");
    });
    $(".more_agt_clk").on('mouseover', function() {
        $(this).parents(".card_agnt_li").addClass("open_it");
    });

    $(".card_agnt_li").on('mouseleave', function() {
        $(this).removeClass("open_it");
    });
    $(".agents_data").on('click', function() {
        $(this).addClass("active");
        $("body").addClass("agent_list_open");
        $(".list_agents_wrap").addClass("open_it");
    });
    $(".close_agent").on('click', function() {
        $(".agents_data").removeClass("active");
        $("body").removeClass("agent_list_open");
        $(".list_agents_wrap").removeClass("open_it");
    });
});
$(function() {
    if ($("#scroll_addCamp, #scroll_addChannel,#scroll_addDepartments").length > 0) {
        $('#scroll_addCamp, #scroll_addChannel,#scroll_addDepartments').scroll(function() {
            var scroll = $(this).scrollTop();
            var addcamp_btn = $(this).find(".addcamp_btn");
            if (scroll >= 1) {
                addcamp_btn.addClass(' scrolled_fixed');
                $(this).parents(".myadd_new_box ").addClass("right_spacept");
            } else {
                addcamp_btn.removeClass(' scrolled_fixed');
                $(this).parents(".myadd_new_box ").removeClass("right_spacept");
            }
        });
    }
});


$(".btn_menu").on('click', function() {
    $(this).toggleClass("close_left_menu");
    $(".sidebar_left").toggleClass("open_it");
    $("body").toggleClass("leftmenu_open_it");
    $(this).find("i").toggleClass("icon-34");
    $(this).find("i").toggleClass("icon-20");
});



$(".cnf_open_clk").on('click', function() {
    $("body").append("<div class='fixed_div_shadow'></div>");
    $("body").addClass("cnf_open");
    $("#CnfModle").addClass("open_it");
});
$(".close_box").on('click', function() {
    $("body").removeClass("cnf_open");
    $(".cnf_outer").removeClass("open_it");
    $(".fixed_div_shadow").remove();
});
$(".list_task_outer .task_box").on('click', function() {
    var attr = $(this).attr("data-class")
    $("#CnfModle").removeClass("open_it");
    $("." + attr).click();

});


$(".card_downloader .send_count").on('click', function() {
    $("body").append("<div class='fixed_div_shadow'></div>");
    $("body").addClass("cnf_open");
    $("#SendPendingModal").addClass("open_it");

});
$(".addcamp_btn").on('click', function() {
    $("body").append("<div class='fixed_div_shadow'></div>");
    $("body").addClass("cnf_open");
    $("#TaskFormModle").addClass("open_it");
});

$(".add_access_token_btn").on('click', function() {
    $("body").append("<div class='fixed_div_shadow'></div>");
    $("body").addClass("cnf_open");
    $("#AddAccessToken").addClass("open_it");
});

$(".how_to_use_access_token_btn").on('click', function() {
    $("body").append("<div class='fixed_div_shadow'></div>");
    $("body").addClass("cnf_open");
    $("#HowToUseAccessToken").addClass("open_it");
});

$(".create_campaing_btn").on('click', function() {
    $("body").append("<div class='fixed_div_shadow'></div>");
    $("body").addClass("cnf_open");
    $("#NewTempModle").addClass("open_it");
});

$(".add_agent_btn").on('click', function() {
    $("body").append("<div class='fixed_div_shadow'></div>");
    $("body").addClass("cnf_open");
    $("#AddAgents").addClass("open_it");
});

$(".add_api_key_btn").on('click', function() {
    $("body").append("<div class='fixed_div_shadow'></div>");
    $("body").addClass("cnf_open");
    $("#AddApiKey").addClass("open_it");
});

$(".add_auditor_btn").on('click', function() {
    $("body").append("<div class='fixed_div_shadow'></div>");
    $("body").addClass("cnf_open");
    $("#AddAuditor").addClass("open_it");
});

$(".add_department_btn").on('click', function() {
    $("body").append("<div class='fixed_div_shadow'></div>");
    $("body").addClass("cnf_open");
    $("#AddDepartment").addClass("open_it");
});

$(".add_channel_btn").on('click', function() {
    $("body").append("<div class='fixed_div_shadow'></div>");
    $("body").addClass("cnf_open");
    $("#AddChannel").addClass("open_it");
});

$(".add_template_btn").on('click', function() {
    $("body").append("<div class='fixed_div_shadow'></div>");
    $("body").addClass("cnf_open");
    $.ajax({
        url: "templates/new",
        success: function(res) {
            $('#UpdateTemplate').html(res);
            $('.multiselect').multiselect({
                buttonWidth: '100%',
                //includeSelectAllOption: true,
                nonSelectedText: 'Select Communication Channel'
            });
        }
    }).done(function() {
        setDropdownJs();
        setFormWhenMessageTypeSelected();
        setFormWhenSourceSelected();
        $("#variableFormm").hide();
    });

    $("#UpdateTemplate").addClass("open_it");
});

var currentTab = 0; // Current tab is set to be the first tab (0)

$(".add_campaign_btn").on('click', function() {
    showTab(currentTab);
    $("body").append("<div class='fixed_div_shadow'></div>");
    $("body").addClass("cnf_open");
    $("#AddCampaign").addClass("open_it");
});

$(".update_department_btn").on('click', function() {
    $("body").append("<div class='fixed_div_shadow'></div>");
    $("body").addClass("cnf_open");
    $.ajax({
        url: "departments/update/" + $(this).attr('data'),
        success: function(res) {
            $('#departmentFormContainer').html(res);
            initializeFormElement("UpdateDepartment");
        }
    });
    $("#UpdateDepartment").addClass("open_it");
});

$(".update_agent_btn").on('click', function() {
    $("body").append("<div class='fixed_div_shadow'></div>");
    $("body").addClass("cnf_open");
    $.ajax({
        url: "agents/update/" + $(this).attr('data'),
        success: function(res) {
            $('#agentFormContainer').html(res);
            initializeFormElement("UpdateAgent");
        }
    });

    $("#UpdateAgent").addClass("open_it");
});

$(".update_auditor_btn").on('click', function() {
    $("body").append("<div class='fixed_div_shadow'></div>");
    $("body").addClass("cnf_open");
    $.ajax({
        url: "auditors/update/" + $(this).attr('data'),
        success: function(res) {
            $('#auditorFormContainer').html(res);
            initializeFormElement("UpdateAuditor");
        }
    });

    $("#UpdateAuditor").addClass("open_it");
});

$(".update_channel_btn").on('click', function() {
    $("body").append("<div class='fixed_div_shadow'></div>");
    $("body").addClass("cnf_open");
    $.ajax({
        url: "channels/update/" + $(this).attr('data'),
        success: function(res) {
            $('#channelFormContainer').html(res);
            initializeFormElement("UpdateChannel");
            var channelTypeSelected = $('.edited #channelGroupValue option:selected');
            $(".channel_type_t_token_info").hide();
            var data = channelTypeSelected.data("channel-type");
            if (data != "") {
                $(".edited #channel_type_t_" + data).show();
                $(".edited #channel_type_t_" + data + " input").each(function() {
                    $(this).attr("required", "required");
                    // $(this).attr("disabled","disabled");
                });
            }
        }


    });


    $("#UpdateChannel").addClass("open_it");
});

$(".view-template-content").on('click', function() {
    $("body").append("<div class='fixed_div_shadow'></div>");
    $("body").addClass("cnf_open");

    $.ajax({
       url: "templates/view/" + $(this).attr('data-id'),
       success: function(res) {
           $('#template-content').html(res);
       }
    }).done(function() {
    });

    $("#template-content").addClass("open_it");
});


$(".update_template_btn").on('click', function() {
    $("body").append("<div class='fixed_div_shadow'></div>");
    $("body").addClass("cnf_open");
    $.ajax({
        url: "templates/update/" + $(this).attr('data'),
        success: function(res) {
            $('#UpdateTemplate').html(res);
            $('.multiselect').multiselect({
                buttonWidth: '100%',
                //includeSelectAllOption: true,
                // nonSelectedText: 'Select Communication Channel'
            });
        }
    }).done(function() {
        setDropdownJs();
        setFormWhenSourceSelected();
        setFormWhenMessageTypeSelected();
        if (db_msg_var == undefined || jQuery.isEmptyObject(db_msg_var)) {
            $("#variableFormm").hide();
        }

    });

    $("#UpdateTemplate").addClass("open_it");
});

$(".update_campaign_btn").on('click', function() {
    $("body").append("<div class='fixed_div_shadow'></div>");
    $("body").addClass("cnf_open");
    $.ajax({
        url: "/campaigns/update/" + $(this).attr('data'),
        success: function(res) {
            $('#updateCampaignForm').html(res);
            $('.multiselect').multiselect({
                buttonWidth: '100%',
                //includeSelectAllOption: true,
                // nonSelectedText: 'Select Communication Channel'
            });
        }
    }).done(function() {

    });

    $("#AddCampaign").remove();
    $("#UpdateCampaign").addClass("open_it");
    currentTab = 0; // Current tab is set to be the first tab (0)
    showTab(currentTab); // Display the current tab
});

var unsubscriptionCounter = ($("#addUnsubscriptionRuleAction > .row").length);
$(document).on('click', '#addUnsubscriptionRuleActions', function() {
    var actionTemplate = $('#action_template').html();
    actionTemplate = actionTemplate.replace(/#index#/g, unsubscriptionCounter);
    $("#addUnsubscriptionRuleAction").append(
        actionTemplate);
    $("#addUnsubscriptionRuleAction > .row").last().find('.multiselect-async').multiselect({
        buttonWidth: '100%'
    });
    unsubscriptionCounter++;
});

var dataExtractionCounter = ($("#addDataExtractionRuleAction > .row").length) + 1;
$(document).on('click', '#addDataExtractionRuleActions', function() {
    var dataExtractionActionTemplate = $('#dataExtraction_action_template').html();
    dataExtractionActionTemplate = dataExtractionActionTemplate.replace(/#index#/g, dataExtractionCounter);
    $("#addDataExtractionRuleAction").append(
        dataExtractionActionTemplate);
    $("#addDataExtractionRuleAction > .row").last().find('.multiselect-async').multiselect({
        buttonWidth: '100%'
    });
    dataExtractionCounter++;
});

var httpHeaderCount = ($("#addHttpHeaders > .row").length) + 1;
$(document).on('click', '#addHttpHeadersClick', function() {
    var actionHeader = $('#action-header').html();
    actionHeader = actionHeader.replace(/#index#/g, httpHeaderCount);
    $("#addHttpHeaders").append(
        actionHeader);
    $("#addHttpHeaders > .row").last().find('.multiselect-async').multiselect({
        buttonWidth: '100%'
    });
    httpHeaderCount++;
});

function deleteHeaderRow(i) {
    $("#header-action-row-" + i).remove();
    $("#action-row-" + i).remove();
    $("#dataExtraction-action-row-" + i).remove();
}


$(document).on("click", ".fixed_div_shadow", function() {
    $(".close_box").trigger('click');
});
$(document).on("click", ".multiselect", function() {
    $(this).parent(".btn-group").toggleClass('open');
});
$(document).on("click", function(e) {
    var container = $(".btn-group");
    // if the target of the click isn't the container nor a descendant of the container
    if (!container.is(e.target) && container.has(e.target).length === 0) {
        $(".btn-group").removeClass("open");
    }
});
$(document).ready(function() {
    if ($("#multiselect").length > 0) {
        $('#multiselect').multiselect({
            buttonWidth: '100%',
            includeSelectAllOption: true,
            nonSelectedText: 'Select Communication Channel'
        });
    }
    if ($(".multiselect").length > 0) {
        initializeFormElement(0);
    }
});

function initializeFormElement(id) {
    var prefix = "";
    if (id != '0') {
        prefix = "#" + id + " ";
    }
    $(prefix + '.multiselect').multiselect({
        buttonWidth: '100%',
        //includeSelectAllOption: true,
        // nonSelectedText: 'Select Communication Channel'
    });

    if ($("#channelTypeEdit").length > 0) {
        var channelType = $('#channelTypeEdit').val();
        $(".channel_type_token_info").hide();
        $('#channel_type_edit_' + channelType).show();
        if (channelType != "") {
            $(this).find("option[value=" + channelType + "]").attr('selected', 'selected');
            $(this).val(channelType);
        }

    }
}

function getSelectedValues() {
    if ($("#multiselect").length > 0) {
        var selectedVal = $("#multiselect").val();
        for (var i = 0; i < selectedVal.length; i++) {
            var
                innerFunc = function innerFunc(i) {
                    setTimeout(function() {
                        location.href = selectedVal[i];
                    }, i * 2000);
                };
            if (window.CP.shouldStopExecution(0)) break;
            innerFunc(i);
        }
        window.CP.exitedLoop(0);
    }
}
$(document).ready(function domReady() {
    if ($("#select1,#input-group1").length > 0) {
        $("#select1").select2({
            theme: "material",
            dropdownParent: $('#input-group1')
        });
    }
    if ($("#select2").length > 0) {
        $("#select2").select2({
            theme: "material",
            dropdownParent: $('#input-group2')
        });
    }
    if ($("#select3").length > 0) {
        $("#select3").select2({
            theme: "material",
            dropdownParent: $('#input-group3')
        });
    }

    if ($("#select4").length > 0) {
        $("#select4").select2({
            theme: "material",
            dropdownParent: $('#input-group4')
        });
    }
    if ($("#select5").length > 0) {
        $("#select5").select2({
            theme: "material",
            dropdownParent: $('#input-group5')
        });
    }
    $(".filter_list_outer  .select2-selection__arrow")
        .addClass("material-icons")
        .html("<i class='icon-15'></i>");

    $('#channelType').bind('change', function() {
        var channelType = $('#channelType').val();
        $(".channel_type_token_info").hide();
        $('#channel_type_' + channelType).show();
        if (channelType != "") {
            $(this).find("option[value=" + channelType + "]").attr('selected', 'selected');
            $(this).val(channelType);
        }
    });

    $('#channelTypeEdit').bind('change', function() {
        var channelType = $('#channelTypeEdit').val();
        $(".channel_type_token_info").hide();
        $('#channel_type_edit_' + channelType).show();
        $(this).find("option[value=" + channelType + "]").attr('selected', 'selected');
        $(this).val(channelType);
    });

    $('#conditionRulesRegex').bind('change', function() {
        var conditionRulesRegex = $('#conditionRulesRegex').val();
        (conditionRulesRegex === 'REGEX' || conditionRulesRegex === 'JAVASCRIPT' ) ?
        $('#dataextraction_condition_type').show():
        $('#dataextraction_condition_type').hide();

        $(this).find("option[value=" + conditionRulesRegex + "]").attr('selected', 'selected');
        $(this).val(conditionRulesRegex);
    });

    $('#autoReplyMessageType').bind('change', function() {
        var autoReplyMessageType = $('#autoReplyMessageType').val();
        $(".channel_type_token_info").hide();
        $('#autoReply_Message_type_' + autoReplyMessageType).show();
        $(this).find("option[value=" + autoReplyMessageType + "]").attr('selected', 'selected');
        $(this).val(autoReplyMessageType);
    });

    $('#business-end-point-ids').bind('change', function() {
        var businessEndPointIds = $('#business-end-point-ids').val();
        if(businessEndPointIds > 0){
            $("#auto-reply-rule-body").prop('required',false);
        }
    });

    $('#autoReplyReceiptType').bind('change', function() {
        var autoReplyReceiptType = $('#autoReplyReceiptType').val();
        $(".channel_type_token_info").hide();
        $('#autoReply_Receipt_type_' + autoReplyReceiptType).show();
        $(this).find("option[value=" + autoReplyReceiptType + "]").attr('selected', 'selected');
        $(this).val(autoReplyReceiptType);
    });


    $('#delayMessageTimer').bind('change', function() {
        var delayMessageTimer = $('#delayMessageTimer').val();
        $(".channel_type_token_info_1").hide();
        if (delayMessageTimer == "delay_timer") {
            $('#delay_message_timer_' + delayMessageTimer).show();
            $(this).find("option[value=" + delayMessageTimer + "]").attr('selected', 'selected');
            $(this).val(delayMessageTimer);
        }
    });

    $('#adminLoginType').bind('change', function() {
        var adminLoginType = $('#adminLoginType').val();
        $("#passwordAdmin").hide();
        if (adminLoginType == "TRADITIONAL") {
            $('#passwordAdmin').show();
        }
    });

    $(document).on('change', '.unsubscriptionRuleAction', function() {
        var unsubscriptionRuleAction = $(this).val();
        var idx = $(this).attr("data-idx");
        $(".channel_type_token_info" + idx).hide();
        $('#unsubscription_rule_action_' + idx + '_' + unsubscriptionRuleAction).show();
        $(this).find("option[value=" + unsubscriptionRuleAction + "]").attr('selected', 'selected');
        $(this).val(unsubscriptionRuleAction);
    });

    $(document).on('change', '.dataExtractionRuleAction', function() {
        var dataExtractionRuleAction = $(this).val();
        var idx = $(this).attr("data-idx");
        $(".channel_type_token_info" + idx).hide();
        $('#data_extraction_rule_action_' + idx + '_' + dataExtractionRuleAction).show();
        $(this).find("option[value=" + dataExtractionRuleAction + "]").attr('selected', 'selected');
        $(this).val(dataExtractionRuleAction);
    });

    $('#agentChatAssignmentType').bind('change', function() {
        var agentChatAssignmentType = $('#agentChatAssignmentType').val();
        $(".channel_type_token_info").hide();
        $('#agent_chat_assignment_type_' + agentChatAssignmentType).show();
        $(this).find("option[value=" + agentChatAssignmentType + "]").attr('selected', 'selected');
        $(this).val(agentChatAssignmentType);
    });

});
if ($('.filter_tab .tab-link').length > 0) {
    $('.filter_tab .tab-link').click(function() {
        var tab_id = $(this).attr('data-tab');
        $('.filter_tab .tab-link').removeClass('active');
        $('.tab-content-pt').removeClass('current');

        $(this).addClass('active');
        $("#" + tab_id).addClass('current');

    })
}
$(".form_container .form-control").on('focus', function() {
    $(this).parent().addClass('active_focus');
}).blur(function() {
    $(this).parent().removeClass('active_focus');
});


$(".wfbapitgl").on('click', function() {
    $(".apb_inside").removeClass('open_it');
    $(this).parent(".apb_inside ").addClass('open_it');
});



if ($('.login_slider_logos').length > 0) {
    $('.login_slider_logos').slick({
        dots: false,
        infinite: false,
        arrows: false,
        speed: 300,
        lazyLoad: 'ondemand',
        slidesToShow: 8,
        slidesToScroll: 8,
        speed: 600,
        ease: 'Pow4.easeIn',
        //prevArrow: $(".prev_pletform"),
        // nextArrow: $(".next_pletform"),
        responsive: [{
            breakpoint: 1250,
            settings: {
                slidesToShow: 7,
                slidesToScroll: 7,
                dots: false
            }
        }, {
            breakpoint: 1200,
            settings: {
                slidesToShow: 6,
                slidesToScroll: 6,
                dots: false
            }
        }, {
            breakpoint: 993,
            settings: {
                slidesToShow: 4,
                slidesToScroll: 4,
                dots: false
            }
        }, {
            breakpoint: 769,
            settings: {
                slidesToShow: 3,
                slidesToScroll: 3,
                dots: false
            }
        }, {
            breakpoint: 520,
            settings: {
                slidesToShow: 2,
                slidesToScroll: 2,
                dots: false
            }
        }]
    });
}

if ($('.msg_slider').length > 0) {
    $('.msg_slider').slick({
        dots: true,
        infinite: false,
        arrows: false,
        speed: 300,
        lazyLoad: 'ondemand',
        slidesToShow: 1,
        slidesToScroll: 1,
        fade: true,
        cssEase: 'linear',
        adaptiveHeight: true
    });
}

if ($('#myHref').length > 0) {
    $("#myHref").on('click', function(e) {
        e.preventDefault();
        window.location = "/login/google";
    });
}

if ($('#myHref1').length > 0) {
    $("#myHref1").on('click', function(e) {
        e.preventDefault();
        window.location = "/facebooklogin";
    });
}

if ($('#myHrefLocal').length > 0) {
    $("#myHrefLocal").on('click', function(e) {
        e.preventDefault();
        window.location = "/login/local";
    });
}

if ($('#StartHref').length > 0) {

    $("#StartHref").on('click', function(e) {
        e.preventDefault();
        window.location.href = "index.html";
    });
}


var campaignData = {};

function validateTabForm(n) {
    if (n < 0) return true;

    $.each($.validator.methods, function(key, value) {
        $.validator.methods[key] = function() {
            if (arguments.length > 0) {
                arguments[0] = $.trim(arguments[0]);
            }

            return value.apply(this, arguments);
        };
    });
    var validator = $('form#regForm').validate({
        ignore: 'input[type="button"],input[type="submit"], input:hidden, .hiddenFunc ',

    });
    var tab = $(".tab:visible");
    var valid = true;
    $('input', tab).each(function(i, v) {
        valid = validator.element(v) && valid;
    });

    $('select', tab).each(function(i, v) {
        valid = validator.element(v) && valid;
    });
    return valid;
}

function nextPrev(n) {
    // This function will figure out which tab to display
    var x = document.getElementsByClassName("tab");
    // Exit the function if any field in the current tab is invalid:
    if (!validateTabForm(n)) return false;

    // Increase or decrease the current tab by 1:
    currentTab = currentTab + n;
    // if you have reached the end of the form... :
    if (currentTab >= x.length) {
        //...the form gets submitted:
        document.getElementById("regForm").submit();
        return false;
    }
    // Hide the current tab:
    x[currentTab-n].style.display = "none";
    // Otherwise, display the correct tab:
    showTab(currentTab);

    switch (currentTab) {
        case 1:
            campaignData.name = $("#campaign_name").val();
            campaignData.description = $("#description").val();
            break;
        case 2:
            campaignData.messages = [];
            $('.no_template').hide();
            $('.message_source').each(function() {
                var index = $(this).attr("data-index");
                var messageSource = {};
                messageSource.source = $(this).val();
                switch (messageSource.source) {
                    case "MANUAL":
                        messageSource.text = $("input[name='campaignMessageForms[" + index + "].text']").val();
                        break;
                    case "TEMPLATE":
                        messageSource.templateId = $("select[name='campaignMessageForms[" + index + "].templateId']").val();
                        messageSource.templateName = $("select[name='campaignMessageForms[" + index + "].templateId'] option:selected").text();
                        if(messageSource.templateName.includes(" (HSM -", 0)) {
                        	messageSource.templateName = messageSource.templateName.split(" (HSM -")[0];
                        	messageSource.isHsm = true;
                        } else {
                        	messageSource.isHsm = false;
                        }
                        break;
                }
                campaignData.messages[index] = messageSource;
            });
            break;
        case 3:
            campaignData.customerOption = $("input[name='customerOption']:checked").val();
            campaignData.scheduleOption = $("input[name='scheduleOption']:checked").val();
            campaignData.startDate = $("input[name='startDate']").val();
            campaignData.endDate = $("input[name='endDate']").val();

            $("#review_campaign_name").text(campaignData.name);
            $("#review_channel").text(campaignData.channelName);
            $('#review_messages').html("");
            for (var i = 0; i < campaignData.messages.length; i++) {
                if(campaignData.messages[i].source == "MANUAL") {
                    $("#review_messages").append("<div class='form-group'> <label for='name'>Messages "+ (i + 1) +" ("+ campaignData.messages[i].source +")</label> <span>"+ campaignData.messages[i].text +"</span></div>");
                } else {
                    $.ajax({
                        url: "/templates/" + campaignData.messages[i].templateId,
                        async : false,
                        success: function(res) {
                        	if(campaignData.messages[i].isHsm) {
                        		$("#review_messages").append("<div class='form-group'> <label for='name'>Messages "+ (i + 1) +" ("+ res.result.source +" - {"+res.result.name+"}) <div class='hsminfo'> <i class='fa fa-info-circle'></i><span class='hsminfotext'>This message will be treated as non-HSM if sent from any channel other than " + res.result.channel_type + "</span></div></label> <span>"+ res.result.template_content +"</span></div>");
                        	} else {
                        		$("#review_messages").append("<div class='form-group'> <label for='name'>Messages "+ (i + 1) +" ("+ res.result.source +" - {"+res.result.name+"})</label> <span>"+ res.result.template_content +"</span></div>");
                        	}
                        }
                    }).done(function() {});
                }
            }
            $("#review_schedule").html("");
            if (campaignData.startDate) {
                $("#review_schedule").append("<div class='form-group'> <label for='name'>Schedule</label> <span>Runs between "+campaignData.startDate+" and "+campaignData.endDate+"</span></div>");
            } else {
                $("#review_schedule").append("<div class='form-group'> <label for='name'>Schedule</label> <span>Runs Now</span></div>");
            }
            break;
    }
}

function validateForm() {
    // This function deals with validation of the form fields
    var x, input, select, i, valid = true;
    x = document.getElementsByClassName("tab");
    input = x[currentTab].getElementsByTagName("input");
    select = x[currentTab].getElementsByTagName("select");
    // A loop that checks every input field in the current tab:
    for (i = 0; i < input.length; i++) {
        if (!input[i].required) {
            valid = true;
            continue;
        }
        var style = window.getComputedStyle(input[i]);
        if (style.display === 'none') {
            valid = true;
            continue;
        }

        // If a field is empty...
        if (input[i].value == "") {
            if (!input[i].required) {
                valid = true;
                continue;
            }
            // add an "invalid" class to the field:
            input[i].className += " invalid";
            // and set the current valid status to false:
            valid = false;
            break;
        }
    }
    if (valid) {
        document.getElementsByClassName("step")[currentTab].className += " finish";
    } else return valid; // return the valid status
    for (i = 0; i < select.length; i++) {

        if (!select[i].required) {
            valid = true;
            continue;
        }
        // If a field is empty...
        if (select[i].value == "") {
            // add an "invalid" class to the field:
            select[i].className += " invalid";
            // and set the current valid status to false:
            valid = false;
            break;
        }
    }
    // If the valid status is true, mark the step as finished and valid:
    if (valid) {
        document.getElementsByClassName("step")[currentTab].className += " finish";
    }
    return valid; // return the valid status
}

function fixStepIndicator(n) {
    // This function removes the "active" class of all steps...
    var i, x = document.getElementsByClassName("step");
    for (i = 0; i < x.length; i++) {
        x[i].className = x[i].className.replace(" active", "");
    }
    //... and adds the "active" class to the current step:
    x[n].className += " active";
}

function filterData(handler) {
    if (filterClassCache == '' || filterValueCache == '' || filterValueCache == 'all') {
        return true;
    }
    var t = $(handler).find('.' + filterClassCache);
    if (t.text().trim().toLowerCase() == filterValueCache || t.hasClass(filterValueCache)) {
        return true;
    }

    return false;
}

function searchData(handler) {
    if (searchClassCache == '' || searchValueCache == '') {
        return true;
    }
    var t = $(handler).find('.' + searchClassCache);
    var find = false;
    t.each(function() {
        if ($(this).text().trim().toLowerCase().indexOf(searchValueCache) >= 0) {
            find = true;
        }
    });

    return find;
}

function getVariablesFromText() {
    var a = $('#txt').val();
    var re = /\{\{\w+\}\}/g;
    var myArray = a.match(re);
    if (myArray == null) {
        $("#variableFormmTBody").empty();
        $("#variableFormm").hide();
        return;
    } else {
        $("#variableFormm").show();
    }

    $("#variableFormmTBody > tr").each(function(index, value2) {
        var flag = 0;
        $(myArray).each(function(index, value) {
            if (value == "{{" + value2.id + "}}")
                flag = 1;
        });
        if (flag == 0)
            $("#" + value2.id).remove();
    });

    $("#variableFormmTBody").empty();
    for (idx in myArray) {
        var id = myArray[idx].replace(/{/g, "").replace(/}/g, "");
        var templateVariableNew = '<tr id = "' + id + '"> \
                                    <td>' + myArray[idx] + '</td>\
                                    <td>\
                                        <input class="form-control text-align-center" type="text" id="defaultValue' + id + '" name="variableFormList[' + idx + '].defaultValue" class="form-control" placeholder="Default Value">\
                                        <input type="hidden" name="variableFormList[' + idx + '].name" value="' + myArray[idx] + '">\
                                    </td>\
                                    <td>\
                                        <input type="checkbox" id="mandatory' + id + '" name="variableFormList[' + idx + '].mandatory">\
                                        <input type="hidden"  name="variableFormList[' + idx + '].mandatory" value=false>\
                                        <input type="hidden"  name="variableFormList[' + idx + '].deleted" value=false>\
                                    </td>\
                                </tr>';

        if (create_template == false) {
            if (db_msg_var == undefined) {
                $("#variableFormmTBody").append(templateVariableNew);
            } else {
                var ele = db_msg_var[myArray[idx].replace(/{/g, "").replace(/}/g, "")];
                if (ele == undefined) {
                    $("#variableFormmTBody").append(templateVariableNew);
                } else {
                    ele.mandatory ? ck = "checked" : ck = "";
                    var templateVariableDb = '<tr id = "' + id + '"> \
                                            <td>' + myArray[idx] + '</td>\
                                            <td>\
                                                <input class="form-control text-align-center" type="text" id="defaultValue' + id + '" name="variableFormList[' + idx + '].defaultValue" value="' + ele.defaultValue + '" placeholder="Default Value">\
                                                <input type="hidden" name="variableFormList[' + idx + '].name" value="' + myArray[idx] + '">\
                                            </td>\
                                            <td>\
                                                <input type="checkbox" id="mandatory' + id + '" name="variableFormList[' + idx + '].mandatory " ' + ck + ' >\
                                                <input type="hidden"  name="variableFormList[' + idx + '].mandatory" value=false>\
                                                <input type="hidden"  name="variableFormList[' + idx + '].deleted" value=false>\
                                            </td>\
                                        </tr>';
                    $("#variableFormmTBody").append(templateVariableDb);
                }
            }
        } else {
            $("#variableFormmTBody").append(templateVariableNew);
        }
    }
}

function setFormWhenSourceSelected() {
    if ($("#contentsource").val() == "MANUAL") {
        $("#messageTypeBlock").show();
        $("#templateContentBlock").show();
        $("#apiselect").hide();
    } else {
        $("#messageTypeBlock").hide();
        $("#templateContentBlock").hide();
        $("#upload").hide();
        $("#fileChoose").attr('required', false);
        //$("#apiselect").show();
    }
}

function setFormWhenMessageTypeSelected() {
    if ($("#messagetype").val() == "TEXT") {
        $("#templateContentBlock").show();
        $("#txt").attr('required', true);
        $("#upload").hide();
        $("#fileChoose").attr('required', false);
        $("#variableFormm").show();
        $(".defaultValueName").attr('required', true);
        $("#captionBlock").hide();
        $(".captionInput").attr('required', false);


    } else if ($("#messagetype").val() == "IMAGE") {
        $("#captionBlock").show();
        $(".captionInput").attr('required', true);
        $("#templateContentBlock").hide();
        $("#txt").attr('required', false);
        $("#upload").show();
        $("#fileChoose").attr('required', true);
        $("#fileChoose").attr('accept', "image/*");
        $("#fileChoose").attr('data-type', "image");
        $("#variableFormm").hide();
        $(".defaultValueName").attr('required', false);
    } else if ($("#messagetype").val() == "VIDEO") {
        $("#captionBlock").hide();
        $(".captionInput").attr('required', false);
        $("#templateContentBlock").hide();
        $("#txt").attr('required', false);
        $("#upload").show();
        $("#fileChoose").attr('required', true);
        $("#fileChoose").attr('accept', "video/*");
        $("#fileChoose").attr('data-type', "video");
        $("#variableFormm").hide();
        $(".defaultValueName").attr('required', false);
    } else {
        $("#captionBlock").hide();
        $(".captionInput").attr('required', false);
        $("#templateContentBlock").hide();
        $("#txt").attr('required', false);
        $("#upload").hide();
        $("#fileChoose").attr('required', false);
        $("#variableFormm").hide();
        $(".defaultValueName").attr('required', false);
    }
}

$(document).ready(function() {
    setDropdownJs();
});

function validateFileType(event) {
    if ($("#messagetype").val() == "TEXT")
        return true;

    if ($("#messagetype").val() == "IMAGE") {
        if (document.getElementById('fileChoose').files[0].type.includes("image"))
            return true;
        else
            $("#fileError").html("Selected file is not an image");
    } else if ($("#messagetype").val() == "VIDEO") {
        if (document.getElementById('fileChoose').files[0].type.includes("video"))
            return true;
        else
            $("#fileError").html("Selected file is not a video");

    }
    event.preventDefault();
    return false;
}

function allFormValidations(event) {
    if (validateName("#UpdateTemplate") == true) {
        return validateFileType(event);
    } else {
        return false;
    }
}

function setGlobalTemplate(global) {
	if(global.checked) {
		 $("#templateMultiSelectChannel").hide();
		 $("#hsmForm").hide();
		 $("#tmpVerEnt").hide();
		 $("#hsm").prop('checked', false);
		 $("#selectedChannel option:selected").prop("selected", false)
    } else {
    	$("#templateMultiSelectChannel").show();
    }
}

function setDropdownJs() {
    $("#txt").blur(function() {
        getVariablesFromText();
    });

    $("#txt").keyup(function(){
        getVariablesFromText();
    });

    $("#contentsource").change(function() {
        setFormWhenSourceSelected();
    });

    $("#messagetype").change(function() {
        setFormWhenMessageTypeSelected();
    });

    $("#selectedChannel").change(function() {
        $("#selectedChannel option:selected").each(function(index, value) {        	
            var channel = $(this).attr("data-channelType").trim();
            var totalSelected = $("#selectedChannel :selected").length;
            console.log('channel :' + channel)
            console.log('total selected :' + totalSelected);
            if (channel == "true" && totalSelected == 1) {
                $("#hsmForm").show();
            } else {
                $("#hsmForm").hide();
                $("#tmpVerEnt").hide();
            }
//            $("#tmpVerEnt").empty();
            $("#hsm").prop('checked', false);
        });
    });

    var selected = $("#selectedChannel").val();
    var previouslySelected;
    $("#hsm").change(function() {
        document.getElementById("hsm").value = document.getElementById("hsm").checked;
        if ($('#hsm').is(':checked')) {
            previouslySelected = selected;
            selected = $("#selectedChannel").val();
            //$("#tmpVerEnt").empty();
            var i = 0;
            var info_form;
            if (db_info_temp == undefined || create_template == true) {
                info_form = '                <div class="row" style="">\n' +
                    '                            <div class="col-sm-12">\n' +
                    '                                <div class="form-group">\n' +
                    '                                    <label for="channel_name">infobip message template name</label>\n' +
                    '                                    <input type="text" name="templateName" class="form-control" placeholder="Enter a valid name" required>\n' +                                                    
                    '                                </div>\n' +
                    '                            </div>\n' +
                    '                        </div>\n' +
                    '                        <div class="row " style="">\n' +
                    '                            <div class="col-sm-12">\n' +
                    '                                <div class="form-group">\n' +
                    '                                    <label for="channel_name">infobip message template namespace</label>\n' +
                    '                                    <input type="text" name="templateNamespace" class="form-control" placeholder="Enter a valid name" required>\n' +
                    '                                    <input type="hidden"  name="deleted" value=false>\n' +
                    '                                </div>\n' +
                    '                            </div>\n' +
                    '                        </div>';
            } else {
                if (db_info_temp[selected[i]] == undefined) {
                    info_form = '                <div class="row" style="">\n' +
                        '                            <div class="col-sm-12">\n' +
                        '                                <div class="form-group">\n' +
                        '                                    <label for="channel_name">infobip message template name</label>\n' +
                        '                                    <input type="text" name="templateName" class="form-control" placeholder="Enter a valid name" required>\n' +
                        '                                </div>\n' +
                        '                            </div>\n' +
                        '                        </div>\n' +
                        '                        <div class="row " style="">\n' +
                        '                            <div class="col-sm-12">\n' +
                        '                                <div class="form-group">\n' +
                        '                                    <label for="channel_name">infobip message template namespace</label>\n' +
                        '                                    <input type="text" name="templateNamespace" class="form-control" placeholder="Enter a valid name" required>\n' +
                        '                                    <input type="hidden"  name="deleted" value=false>\n' +
                        '                                </div>\n' +
                        '                            </div>\n' +
                        '                        </div>';
                } else {
                    info_form = '                <div class="row" style="">\n' +
                        '                            <div class="col-sm-12">\n' +
                        '                                <div class="form-group">\n' +
                        '                                    <label for="channel_name">infobip message template name</label>\n' +
                        '                                    <input type="text" value=' + db_info_temp[selected[i]].templateName + ' name="templateName" class="form-control" placeholder="Enter a valid name" required>\n' +                                                            
                        '                                </div>\n' +
                        '                            </div>\n' +
                        '                        </div>\n' +
                        '                        <div class="row " style="">\n' +
                        '                            <div class="col-sm-12">\n' +
                        '                                <div class="form-group">\n' +
                        '                                    <label for="channel_name">infobip message template namespace</label>\n' +
                        '                                    <input type="text" value=' + db_info_temp[selected[i]].templateNamespace + ' name="templateNamespace" class="form-control" placeholder="Enter a valid name" required>\n' +
                        '                                    <input type="hidden"  name="deleted" value=false>\n' +
                        '                                </div>\n' +
                        '                            </div>\n' +
                        '                        </div>';
                }
            }
            $("#tmpVerEnt").append(info_form);
        } else {
            $("#tmpVerEnt").empty();
        }
    });

}

function showResult() {
    $('.alert').fadeIn('fast').delay(10000).fadeOut('slow');
}

function textToArray() {

    var myArray = document.getElementById("textArea").value.split("\n");

    var result = '';
    for (i = 0; i < myArray.length; i++) {
        result = myArray[i];
    }

    // document.getElementById("result").innerHTML = result;
}


function deleteAgent(val) {

    var r = confirm("Please confirm to delete agent");
    if (r == true) {
        window.location = "/agents/delete/" + val
    } else {

    }
}

function deleteCampaign(val) {

    var r = confirm("Please confirm to delete campaign");
    if (r == true) {
        window.location = "/campaigns/delete/" + val
    } else {

    }
}

$(document).ready(function() {
    $(document).on("click", ".status_active_filter a.ripplelink", function() {
        $(".status_active_filter a.ripplelink").each(function() {
            $(this).removeClass("active");
        });
        $(this).addClass("active");

    });
})

$(document).ready(function() {

    var x = document.getElementById("hour_table");
    $(document).on("click", ".AllDay", function() {
        $('.hour_disabled').attr("disabled", "disabled");
    });

    $(document).on("click", ".WorkingDay", function() {
        $('.hour_disabled').removeAttr("disabled");
        // if (x.style.display === "none") {
        //     x.style.display = "block";
        // }
    });
    if ($('.AllDay').length > 0 && $('.AllDay').is(":checked")) {
        $('.hour_disabled').attr("disabled", "disabled");

    }
});


// $(document).ready(function() {
//     $('input.timepicker').timepicker({
//         timeFormat: 'HHmm'
//     });
// });
//
// $(document).ready(function() {
//     $('.datetimepicker').datetimepicker({
//         format: 'Y-m-d H:i',
//         minDate: getFormattedDate(new Date())
//     });
// });

function getFormattedDate(date) {
    var day = date.getDate();
    var month = date.getMonth() + 1;
    var year = date.getFullYear().toString().slice(2);
    return year + '-' + month + '-' + day;
}

function showTab(n) {
    // This function will display the specified tab of the form ...
    var x = document.getElementsByClassName("tab");
    x[n].style.display = "block";
    // ... and fix the Previous/Next buttons:
    if (n == 0) {
        document.getElementById("prevBtn").style.display = "none";
    } else {
        document.getElementById("prevBtn").style.display = "inline";
    }
    if (n == (x.length - 1)) {
        document.getElementById("nextBtn").innerHTML = "Submit";
    } else {
        document.getElementById("nextBtn").innerHTML = "Next";
    }
    // ... and run a function that displays the correct step indicator:
    fixStepIndicator(n)
}

function resetCampaign() {
    var x = document.getElementsByClassName("tab");
    for (var i=currentTab; i>=0; i--) {
      x[i].style.display = "none";
    }
    campaignData = {};
    currentTab = 0;
}

function checkUnsubscriptionRulesFormValidity() {
	
	$.each($(".unsub_autotext"), function(){ 
        if($(this).is(":hidden")) {
            hiddenBoxes.push($(this).text());
        }
    });
	
	if(validateUnsubscriptionRulesForm()) {
		document.getElementById("unsubRuleForm").submit();
	}
	
}

function validateUnsubscriptionRulesForm(i) {
	
	$.each($.validator.methods, function(key, value) {
        $.validator.methods[key] = function() {
            if (arguments.length > 0) {
                arguments[0] = $.trim(arguments[0]);
            }

            return value.apply(this, arguments);
        };
    });
    var validator = $('form#unsubRuleForm').validate({
        ignore: 'input[type="button"],input[type="submit"], input:hidden, .hiddenFunc ',

    });
    var valid = true;
    $('input').each(function(i, v) {
        valid = validator.element(v) && valid;
    });

    $('select').each(function(i, v) {
        valid = validator.element(v) && valid;
    });
    return valid;
	
}



/**  new js for campagian module **/



(function($){
    $(window).on("load",function(){
        
        var textareaLineHeight=parseInt($(".textarea-wrapper textarea").css("line-height"));
        
        $(".textarea-wrapper").mCustomScrollbar({
            scrollInertia:0,
            theme:"dark-3",
            advanced:{autoScrollOnFocus:false},
            mouseWheel:{disableOver:["select","option","keygen","datalist",""]},
            keyboard:{enable:false},
            snapAmount:textareaLineHeight
        });
        
        var textarea=$(".textarea-wrapper textarea"),textareaWrapper=$(".textarea-wrapper"),textareaClone=$(".textarea-wrapper .textarea-clone");
        
        textarea.bind("keyup keydown",function(e){
            var $this=$(this),textareaContent=$this.val(),clength=textareaContent.length,cursorPosition=textarea.getCursorPosition();
            textareaContent="<span>"+textareaContent.substr(0,cursorPosition)+"</span>"+textareaContent.substr(cursorPosition,textareaContent.length);
            textareaContent=textareaContent.replace(/\n/g,"<br />");
            textareaClone.html(textareaContent+"<br />");
            $this.css("height",textareaClone.height());
            var textareaCloneSpan=textareaClone.children("span"),textareaCloneSpanOffset=0,
                viewLimitBottom=(parseInt(textareaClone.css("min-height")))-textareaCloneSpanOffset,viewLimitTop=textareaCloneSpanOffset,
                viewRatio=Math.round(textareaCloneSpan.height()+textareaWrapper.find(".mCSB_container").position().top);
            if(viewRatio>viewLimitBottom || viewRatio<viewLimitTop){
                if((textareaCloneSpan.height()-textareaCloneSpanOffset)>0){
                    textareaWrapper.mCustomScrollbar("scrollTo",textareaCloneSpan.height()-textareaCloneSpanOffset-textareaLineHeight);
                }else{
                    textareaWrapper.mCustomScrollbar("scrollTo","top");
                }
            }
        });
        
        $.fn.getCursorPosition=function(){
            var el=$(this).get(0),pos=0;
            if("selectionStart" in el){
                pos=el.selectionStart;
            }else if("selection" in document){
                el.focus();
                var sel=document.selection.createRange(),selLength=document.selection.createRange().text.length;
                sel.moveStart("character",-el.value.length);
                pos=sel.text.length-selLength;
            }
            return pos;
        }
        
    });
})(jQuery);

//operator show div 

$(function() {
    $("#checkboxShow").on("click",function() {
      $(".operatorSec01").toggle(this.checked);
    });
  });

  $(function() {
    $("#mediaTemCheckbox").on("click",function() {
      $(".operatorSec02").toggle(this.checked);
    });
  });

  $(function() {
    $("#checkbox1").on("click",function() {
      $(".addRemoveRow").toggle(this.checked);
    });
  });

  



  // csutom select 

  $(".custom-select").each(function() {
    var classes = $(this).attr("class"),
        id      = $(this).attr("id"),
        name    = $(this).attr("name");
    var template =  '<div class="' + classes + '">';
        template += '<span class="custom-select-trigger">' + $(this).attr("placeholder") + '</span>';
        template += '<div class="custom-options mCustomScrollbar">';
        $(this).find("option").each(function() {
          template += '<span class="custom-option ' + $(this).attr("class") + '" data-value="' + $(this).attr("value") + '">' + $(this).html() + '</span>';
        });
    template += '</div></div>';
    
    $(this).wrap('<div class="custom-select-wrapper"></div>');
    $(this).hide();
    $(this).after(template);
  });
  $(".custom-option:first-of-type").hover(function() {
    $(this).parents(".custom-options").addClass("option-hover");
  }, function() {
    $(this).parents(".custom-options").removeClass("option-hover");
  });
  $(".custom-select-trigger").on("click", function() {
    $('html').one('click',function() {
      $(".custom-select").removeClass("opened");
    });
    $(this).parents(".custom-select").toggleClass("opened");
    event.stopPropagation();
  });
  $(".custom-option").on("click", function() {
    $(this).parents(".custom-select-wrapper").find("select").val($(this).data("value"));
    $(this).parents(".custom-options").find(".custom-option").removeClass("selection");
    $(this).addClass("selection");
    $(this).parents(".custom-select").removeClass("opened");
    $(this).parents(".custom-select").find(".custom-select-trigger").text($(this).text());
  });


 /* When the user clicks on the button, 
toggle between hiding and showing the dropdown content */
function myFunction() {
    document.getElementById("myDropdown").classList.toggle("show");
  }
  
  // Close the dropdown if the user clicks outside of it
  window.onclick = function(event) {
    if (!event.target.matches('.dropbtn')) {
      var dropdowns = document.getElementsByClassName("dropdown-content");
      var i;
      for (i = 0; i < dropdowns.length; i++) {
        var openDropdown = dropdowns[i];
        if (openDropdown.classList.contains('show')) {
          openDropdown.classList.remove('show');
        }
      }
    }
  }






