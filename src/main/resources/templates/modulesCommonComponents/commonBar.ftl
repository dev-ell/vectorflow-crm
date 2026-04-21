<#include "/main.ftl">
    <@mainFrame title="">
    <div id = "mass-convert-wrapper-div">
        <main class="wrapper-outer crm-main-wrapper zc-responsive-pages cccc">
            <#if layoutId??>
                <#--  <#if stateToModuleMapping?size == 0>
                    <div class="zc-empty-group">
                        <div class="img_cont">
                            <img src="/images/empty-chat.png" alt="empty chat">
                        </div>
                        <div class="zc-empty-group-content">
                            <h2>Nothing to show here as no states are defined.</h2>
                            <p>Define states and mark the pipeline as primary view the content.</p>
                        </div>
                    </div>  -->
                <#--  <#else>  -->
                    <div class="vector-top-wrap">
                        <div class="vector-button">
                            <div class="dote-icon">
                                <ul class="drop-wrap">
                                    <li class="profile_wrap dropdownsubmenu view-change-dropdown">
                                        <a href="javascript:void(0);" class="zc-btn zc-btn-border zcright-arrow">
                                        <i id= "selected-view-icon" class="zc-icon-zc-07 arrow-top"></i>
                                            <span id="selected-lead-view">
                                                <#if viewType == "funnel">
                                                    Status View
                                                <#else>
                                                    Table View
                                                </#if>
                                            </span> <i class="zc-icon-21 arrow"></i>
                                        </a>
                                        <div id="leads-view-select" class="btnsubmenu">
                                            <ul>
                                                <li id="quarterly-view">
                                                    <a>
                                                        <i class="zc-icon-57"></i>
                                                        <span class="menurightview">
                                                                Timeline View
                                                            <span class="taglinemenu">View <#list modulesList as module><#if module.id == moduleId>${module.label}</#if></#list> pipelines over time</span>
                                                        </span>
                                                    </a>
                                                </li>
                                                <li id="funnel-view">
                                                    <a >
                                                        <i class="zc-icon-zc-07"></i>
                                                        <span class="menurightview">
                                                            Status View <span class="taglinemenu">Manage <#list modulesList as module><#if module.id == moduleId>${module.label}</#if></#list> by stages</span>
                                                        </span>
                                                    </a>
                                                </li>
                                                <li id="default-view">
                                                    <a>
                                                        <i class="zc-icon-43"></i>
                                                        <span class="menurightview">
                                                            Table View
                                                            <span class="taglinemenu">Classic view, with a list of <#list modulesList as module><#if module.id == moduleId>${module.label}</#if></#list></span>
                                                        </span>
                                                    </a>
                                                </li>
                                            </ul>
                                        </div>
                                    </li>
                                </ul>
                            </div>
                            <div class="dote-icon timeline-type" style="display:none">
                                <div class="zc-SumoSelect zc-SumoSelect-icon">
                                    <div class="form-group">
                                        <select class="custom-new-select">
                                            <option value="quarterly">Quarterly View</option>
                                            <option value="monthly">Monthly View</option>
                                        </select>
                                        <i class="selectfiltericon"><img src="/images/datelock.svg" alt="datelock.svg"></i>
                                    </div>
                                </div>
                            </div>
                            <div class="dote-icon d-none">
                                <ul class="drop-wrap">
                                    <li class="profile_wrap dropdownsubmenu">
                                        <a href="javascript:void(0);" class="zc-btn zc-btn-border zcright-arrow">
                                            <i class="zc-icon-27 arrow-top"></i>
                                            27 Oct - 27 Nov
                                            <i class="zc-icon-21 arrow"></i>
                                        </a>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div class="vector-button vector-button-mob">
                        <span>
                        </span>
                            <div class="multiactionbtn <#if userDetails.authorities?seq_contains('md_${moduleId}_create')><#else>d-none</#if>">
                            <#--  <div class="multiactionbtn">  -->
                                <a href="javascript:void(0);" class="addleadclk"> <i><img src="/images/add.svg" alt="add"></i>New <#list modulesList as module><#if module.id == moduleId>${module.label}</#if></#list></a>
                                <div class="dropdownbtns dote-icon dote-import  dropdownsubmenu">
                                    <a href="javascript:void(0);">
                                        <img src="/images/arrow_down.svg" alt="">
                                    </a>
                                    <div class="btnsubmenu btnsetting">
                                        <ul >
                                            <#--  <li class="<#if userDetails.authorities?seq_contains('${moduleId}_import')><#else>d-none</#if>">  -->
                                            <#--  since import permission is not fixed yet from vector this is just a work around  -->
                                            <li>
                                                <a href="javascript:void(0);" class="bulkimportleadsclick  "><i class="zc-icon-18"></i>Import <#list modulesList as module><#if module.id == moduleId>${module.label}</#if></#list></a>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                            <div class="dote-icon">
                                <ul class="drop-wrap">
                                    <li class="profile_wrap ">
                                        <a href="javascript:void(0);" class="zc-btn zc-btn-border filter-click">
                                            <i class="zc-icon-05 arrow-top"></i>
                                            Filter
                                        </a>
                                    </li>
                                </ul>
                            </div>
                            <div class="dote-icon sorting">
                                <ul class="drop-wrap">
                                    <li class="profile_wrap dropdownsubmenu">
                                        <a href="javascript:void(0);" class="zc-btn zc-btn-border zcright-arrow">
                                            <i class="zc-icon-24 arrow-top"></i>
                                            Sort
                                            <i class="zc-icon-21 arrow"></i>
                                        </a>
                                        <div class="btnsubmenu sort-wrap">
                                            <ul>
                                                <li> <span>Sort by</span> </li>
                                                <li>
                                                    <div class="zc-SumoSelect">
                                                        <div class="form-group">
                                                            <select class="custom-new-select" placeholder="">
                                                                <#list systemDefinedFields as virtualIdentifier, field>
                                                                    <#if field != "tags" && field != "id">
                                                                        <option value="${field!virtualIdentifier}">
                                                                            ${field}
                                                                        </option>
                                                                    </#if>
                                                                </#list>
                                                                <#list fields as field>
                                                                    <#if field.isSystemDefined==false>
                                                                        <#assign fType = (field.fieldConf.type)!"default">
                                                                        <#if fType != "multi_select" && fType != "pick_list">
                                                                            <option value="${field.queryIdentifier!field.virtualIdentifier}">
                                                                                ${field.label}
                                                                            </option>
                                                                        </#if>
                                                                    </#if>
                                                                </#list>
                                                            </select>
                                                        </div>
                                                    </div>
                                                    <a class="sales-all zc-btn zc-btn-border" ><i><img src="/images/arrow.svg" alt="arrow" /></i></a>
                                                </li>
                                            </ul>
                                        </div>
                                    </li>
                                </ul>
                            </div>
                            <div class="dote-icon allsetting">
                                <ul class="drop-wrap ">
                                    <li class="profile_wrap dropdownsubmenu">
                                        <a href="javascript:void(0);" class="zc-btn zc-btn-border zcright-arrow">
                                            <i>
                                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M14.6666 9.66667V9.85333C14.6666 12.2267 14.0733 12.8133 11.7066 12.8133H4.29325C1.92659 12.8133 1.33325 12.22 1.33325 9.85333V5.62667C1.33325 3.26 1.92659 2.66667 4.29325 2.66667H5.33325M7.99992 12.8135V14.0001M1.33325 10H14.6666M4.99992 14.6667H10.9999M11.6629 4.19987H11.6689M8.66659 3.09952V5.04424C8.66659 5.75877 8.66659 5.75877 9.33325 6.21378L11.1666 7.28557C11.4433 7.44735 11.8933 7.44735 12.1666 7.28557L13.9999 6.21378C14.6666 5.75877 14.6666 5.75877 14.6666 5.04762V3.09952C14.6666 2.38836 14.6666 2.38836 13.9999 1.93336L12.1666 0.861569C11.8933 0.699789 11.4433 0.699789 11.1666 0.861569L9.33325 1.93336C8.66659 2.38836 8.66659 2.38836 8.66659 3.09952Z" stroke="#0F1425" stroke-linecap="round" stroke-linejoin="round" />
                                                </svg>
                                            </i>
                                            Display Settings
                                            <i class="zc-icon-21 arrow"></i>
                                        </a>
                                        <div class="btnsubmenu btnsetting">
                                            <ul>
                                                <li>
                                                    <a href="javascript:void(0);" class="ManageTag-click">Manage Tags</a>
                                                </li>
                                                <li>
                                                    <a href="javascript:void(0);" class="CustomLead-click">Customize <#list modulesList as module><#if module.id == moduleId>${module.label}</#if></#list> Card</a>
                                                </li>
                                            </ul>
                                        </div>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div class="clearcard clearcardstrip d-none">
                            <div class="clearcount">
                                <span class="countdiv">2</span>
                                <div class="selecte-text">Card selected</div>
                                <a class="clearcardbtn" href="javascript:void(0);">Clear</a>
                            </div>
                            <div class="clearcardright">
                            <ul>
                                <li>
                                    <div class="multiactionbtn whitemultiactionbtn <#if userDetails.authorities?seq_contains('md_${moduleId}_edit')><#else>d-none</#if>">
                                        <a href="javascript:void(0);" class="addleadbtn addtagclick"> <i>
                                            <svg width="16" height="16" viewBox="0 0 20 20" fill="none"
                                                xmlns="http://www.w3.org/2000/svg">
                                                <path d="M5 10H15M10 15V5" stroke="#0F1425" stroke-width="1.5" stroke-linecap="round"
                                                    stroke-linejoin="round" />
                                            </svg>
                                        </i>Add Tag</a>
                                        <div class="dropdownbtns dote-icon dote-import dropdownsubmenu">
                                        <a href="javascript:void(0);">
                                            <img src="/images/arrow_drop_black.svg" alt="arrow_drop_black">
                                        </a>
                                        <div class="btnsubmenu btnsetting">
                                            <ul>
                                                <li>
                                                    <a href="#" class="tag-remover"><i>
                                                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path d="M4.08325 9.91602L9.91663 4.08264" stroke="#0F1425" stroke-opacity="0.84" stroke-linecap="round" stroke-linejoin="round"/>
                                                        <path d="M9.91663 9.91736L4.08325 4.08398" stroke="#0F1425" stroke-opacity="0.84" stroke-linecap="round" stroke-linejoin="round"/>
                                                    </svg>
                                                    </i>Remove Tag</a>
                                                </li>
                                            </ul>
                                        </div>
                                        </div>
                                    </div>
                                </li>
                                <li class="dotlist dote-icon">
                                    <div class="dropdownsubmenu">
                                        <a href="javascript:void(0);" class="zc-btn zc-btn-border"><i class="zc-icon-65"></i></a>
                                        <div class="btnsubmenu">
                                        <ul>
                                            <li>
                                                <a href="#" class="open-popup" data-popup-id="MassConvertModel" id="massConvertDocumentsBtn">
                                                <i>
                                                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none"
                                                        xmlns="http://www.w3.org/2000/svg">
                                                        <path
                                                            d="M9.82 8.406V10.317C9.82 11.913 9.183 12.55 7.587 12.55H5.683C4.094 12.55 3.45 11.913 3.45 10.317V8.406C3.45 6.817 4.087 6.18 5.683 6.18H7.594C9.183 6.18 9.82 6.817 9.82 8.406ZM9.82 8.406V9.82H10.317C11.913 9.82 12.55 9.183 12.55 7.587V5.676C12.55 4.087 11.913 3.45 10.324 3.45H8.413C6.817 3.45 6.18 4.08 6.18 5.676V6.18H7.587C9.183 6.18 9.82 6.817 9.82 8.406ZM15 10.1C15 12.809 12.809 15 10.1 15L10.835 13.775M1 5.9C1 3.191 3.191 1 5.9 1L5.165 2.225"
                                                            stroke="#0F1425" stroke-linecap="round" stroke-linejoin="round" />
                                                    </svg>
                                                </i>
                                                Mass Convert</a>
                                            </li>
                                            <#--  <li>
                                                <a href="#"><i>
                                                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none"
                                                        xmlns="http://www.w3.org/2000/svg">
                                                        <path
                                                            d="M13.1774 10.8481C13.3306 10.6973 13.4166 10.4928 13.4166 10.2795V9.46911C13.4059 8.82943 13.1478 8.21787 12.6949 7.75911M0.82257 10.8481C0.669415 10.6973 0.583374 10.4928 0.583374 10.2795V9.46911C0.594091 8.82943 0.852204 8.21787 1.30509 7.75911M8.64608 7.00033C8.20617 7.42393 7.61531 7.66112 6.99999 7.66112C6.38467 7.66112 5.79381 7.42393 5.3539 7.00033C4.70479 7.02903 4.09125 7.30042 3.63837 7.75918C3.18549 8.21793 2.92737 8.8295 2.91666 9.46917V10.2796C2.91666 10.4928 3.0027 10.6973 3.15585 10.8481C3.30901 10.9989 3.51673 11.0837 3.73332 11.0837H10.2667C10.4833 11.0837 10.691 10.9989 10.8441 10.8481C10.9973 10.6973 11.0833 10.4928 11.0833 10.2796V9.46917C11.0726 8.8295 10.8145 8.21793 10.3616 7.75918C9.90873 7.30042 9.29519 7.02903 8.64608 7.00033ZM11.9583 5.83366C12.1904 5.83366 12.4129 5.74147 12.577 5.57738C12.7411 5.41328 12.8333 5.19072 12.8333 4.95866C12.8333 4.72659 12.7411 4.50403 12.577 4.33994C12.4129 4.17585 12.1904 4.08366 11.9583 4.08366C11.7263 4.08366 11.5037 4.17585 11.3396 4.33994C11.1755 4.50403 11.0833 4.72659 11.0833 4.95866C11.0833 5.19072 11.1755 5.41328 11.3396 5.57738C11.5037 5.74147 11.7263 5.83366 11.9583 5.83366ZM6.99999 7.58366C7.61883 7.58366 8.21232 7.33783 8.64991 6.90024C9.08749 6.46266 9.33332 5.86916 9.33332 5.25033C9.33332 4.63149 9.08749 4.03799 8.64991 3.60041C8.21232 3.16282 7.61883 2.91699 6.99999 2.91699C6.38115 2.91699 5.78766 3.16282 5.35007 3.60041C4.91249 4.03799 4.66666 4.63149 4.66666 5.25033C4.66666 5.86916 4.91249 6.46266 5.35007 6.90024C5.78766 7.33783 6.38115 7.58366 6.99999 7.58366ZM2.04166 5.83366C1.80959 5.83366 1.58703 5.74147 1.42294 5.57738C1.25885 5.41328 1.16666 5.19072 1.16666 4.95866C1.16666 4.72659 1.25885 4.50403 1.42294 4.33994C1.58703 4.17585 1.80959 4.08366 2.04166 4.08366C2.27372 4.08366 2.49628 4.17585 2.66038 4.33994C2.82447 4.50403 2.91666 4.72659 2.91666 4.95866C2.91666 5.19072 2.82447 5.41328 2.66038 5.57738C2.49628 5.74147 2.27372 5.83366 2.04166 5.83366Z"
                                                            stroke="#0F1425" stroke-opacity="0.84" stroke-linecap="round"
                                                            stroke-linejoin="round" />
                                                    </svg>
                                                    </i>Add to Contacts</a>
                                            </li>  -->
                                            <li>
                                                <a href="javascript:void(0);" class="assigntoclk  <#if userDetails.authorities?seq_contains('md_${moduleId}_edit')><#else>d-none</#if>">
                                                    <i>
                                                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                            <path d="M9.33333 2.3457C11.2758 2.4507 12.25 3.1682 12.25 5.83404V9.33404C12.25 11.6674 11.6667 12.834 8.75 12.834H5.25C2.33333 12.834 1.75 11.6674 1.75 9.33404V5.83404C1.75 3.17404 2.72417 2.4507 4.66667 2.3457" stroke="#0F1425" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
                                                            <path d="M5.83341 3.49935H8.16675C9.33341 3.49935 9.33341 2.91602 9.33341 2.33268C9.33341 1.16602 8.75008 1.16602 8.16675 1.16602H5.83341C5.25008 1.16602 4.66675 1.16602 4.66675 2.33268C4.66675 3.49935 5.25008 3.49935 5.83341 3.49935Z" stroke="#0F1425" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
                                                            <path d="M5.43091 8.57552L6.30591 9.45052L8.63924 7.11719" stroke="#0F1425" stroke-linecap="round" stroke-linejoin="round"/>
                                                        </svg>
                                                    </i>Assign to
                                                </a>
                                            </li>
                                            <li>
                                                <a href="#"><i>
                                                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none"
                                                        xmlns="http://www.w3.org/2000/svg">
                                                        <path d="M5.83333 5.25033L7.58333 4.37533M5.83333 8.75033L7.58333 9.91699M12.0167 10.967C12.0167 11.0977 12.0003 11.2242 11.9677 11.3467C11.9309 11.5101 11.8656 11.6693 11.7798 11.8082C11.4981 12.2818 10.9795 12.6003 10.3833 12.6003C9.96275 12.6003 9.583 12.4411 9.29716 12.1797C9.17466 12.0736 9.06849 11.947 8.98683 11.8082C8.83574 11.5632 8.75 11.2732 8.75 10.967C8.75 10.526 8.92559 10.1218 9.21142 9.82775C9.5095 9.5215 9.926 9.33366 10.3833 9.33366C10.8652 9.33366 11.3021 9.54192 11.5961 9.87675C11.8574 10.1667 12.0167 10.5505 12.0167 10.967ZM12.0167 2.80033C12.0167 2.93099 12.0003 3.05757 11.9677 3.18007C11.9309 3.34341 11.8656 3.50266 11.7798 3.64149C11.4981 4.11516 10.9795 4.43366 10.3833 4.43366C9.96275 4.43366 9.583 4.2744 9.29716 4.01306C9.17466 3.9069 9.06849 3.78032 8.98683 3.64149C8.83574 3.39649 8.75 3.10658 8.75 2.80033C8.75 2.35933 8.92559 1.95508 9.21142 1.66108C9.5095 1.35483 9.926 1.16699 10.3833 1.16699C10.8652 1.16699 11.3021 1.37525 11.5961 1.71008C11.8574 2 12.0167 2.38383 12.0167 2.80033ZM5.01667 6.88366C5.01667 7.01433 5.00033 7.14091 4.96767 7.26341C4.93092 7.42674 4.86559 7.58599 4.77984 7.72482C4.49809 8.19849 3.9795 8.51699 3.38333 8.51699C2.96275 8.51699 2.583 8.35773 2.29717 8.0964C2.17467 7.99023 2.06849 7.86366 1.98683 7.72482C1.83574 7.47982 1.75 7.18991 1.75 6.88366C1.75 6.44266 1.92559 6.03842 2.21142 5.74442C2.5095 5.43817 2.926 5.25033 3.38333 5.25033C3.86517 5.25033 4.30208 5.45858 4.59608 5.79342C4.85742 6.08333 5.01667 6.46716 5.01667 6.88366Z"
                                                            stroke="#0F1425" stroke-miterlimit="10" stroke-linecap="round"
                                                            stroke-linejoin="round" />
                                                    </svg>
                                                    </i>Share
                                                </a>
                                            </li>
                                            <li class="delete delete-leads-multiple <#if userDetails.authorities?seq_contains('${moduleId}_delete')><#else>d-none</#if>">
                                                <a href="#">
                                                    <i>
                                                        <svg width="16" height="17" viewBox="0 0 18 20" fill="none"
                                                            xmlns="http://www.w3.org/2000/svg">
                                                            <path d="M16.5 4.98307C13.725 4.70807 10.9333 4.56641 8.15 4.56641C6.5 4.56641 4.85 4.64974 3.2 4.81641L1.5 4.98307M6.08325 4.14199L6.26659 3.05033C6.39992 2.25866 6.49992 1.66699 7.90825 1.66699H10.0916C11.4999 1.66699 11.6083 2.29199 11.7333 3.05866L11.9166 4.14199M14.7084 7.61621L14.1667 16.0079C14.0751 17.3162 14.0001 18.3329 11.6751 18.3329H6.32508C4.00008 18.3329 3.92508 17.3162 3.83341 16.0079L3.29175 7.61621M7.6084 13.75H10.3834M6.91675 10.417H11.0834"
                                                                stroke="#0F1425" stroke-width="1.5" stroke-linecap="round"
                                                                stroke-linejoin="round"></path>
                                                        </svg>
                                                    </i>Delete
                                                </a>
                                            </li>
                                        </ul>
                                        </div>
                                    </div>
                                </li>
                            </ul>
                            </div>
                        </div>
                    </div>
                    <div id="view-type-wrapper">
                        <#if viewType == "default">
                            <#include "/listingView/defaultView.ftl" />
                        <#else>
                            <#include "/listingView/funnelView.ftl" />
                        </#if>
                    </div>
                    <#include "/modulesCommonComponents/filterModule.ftl">
                    <#include "/modulesCommonComponents/addLeadModel.ftl">
                    <#include "/modulesCommonComponents/addColumnsModel.ftl">
                    <#include "/modulesCommonComponents/manageTags.ftl">
                    <#include "/modulesCommonComponents/addTagsInBulkModel.ftl">
                    <#include "/modulesCommonComponents/removeTagsInBulkModel.ftl">
                    <#include "/modulesCommonComponents/assignLeadsInBulk.ftl">
                    <#include "/modulesCommonComponents/customizeLeadCard.ftl">
                    <#include "/modulesCommonComponents/massConvertPopup.ftl">
                    <#include "/modulesCommonComponents/bulkImportDocuments.ftl">
                    <#include "/modulesCommonComponents/bulkImportDocumentsError.ftl">
                    <#include "/modulesCommonComponents/bulkImportDocumentsPreview.ftl">
                    <#include "/modulesCommonComponents/bulkImportDocumentsSuccess.ftl">
                    <#include "/modulesCommonComponents/bulkImportDocumentsFail.ftl">
                    <#--  <#include "/modulesCommonComponents/bulkImportLeads.ftl">  -->
                <#--  </#if>  -->
            <#else>
                <#--  <h1>User do not have access to any layout. Please assign a layout.</h1>  -->
                <div class="zc-empty-group">
                    <div class="img_cont">
                        <img src="/images/empty-chat.png" alt="empty chat">
                    </div>
                    <div class="zc-empty-group-content">
                        <h2>This page is not accessible, please contact your VectorWork admin for access.</h2>
                        <#--  <p>Request the admin to assign a form to view the content.</p>  -->
                    </div>
                </div>
            </#if>
        </main>
    </div>
    <#include "/confirmationPopup.ftl">
    </@mainFrame>
<script>
    var totalPages = '${(totalModules/10)?ceiling}';
    totalPages = parseInt(String(totalPages).replace(',',''))
    var orgId = ${orgId?c};
    var userId = ${userId?c};
    <#--  var moduleType =  "${moduleType}";  -->
    var moduleId = ${moduleId?c};
	var layoutId = ${layoutId?c}
    var fieldDependencies = ${fieldDependencies};
</script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/jquery-csv/1.0.11/jquery.csv.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.16.8/xlsx.full.min.js"></script>
    <script type="text/javascript" src="/js/crm/leadsModule/leadModule.js"></script>
    <script type="text/javascript" src="/js/crm/fieldDependencies.js"></script>
    <script type="text/javascript" src="/js/crm/leadsModule/bulkImportDocuments.js"></script>
    <script type="text/javascript" src="/js/crm/leadsModule/moduleConvert.js"></script>