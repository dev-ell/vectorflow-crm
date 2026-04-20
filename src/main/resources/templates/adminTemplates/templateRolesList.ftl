<#include "/main.ftl">
    <@mainFrame title="Templates">
        <main class="wrapper-outer crm-main-wrapper super-admin-main zc-responsive-pages">
            <div class="main-inner nomargin modulecustomouter">
                <div class="zctabcontent innertemplate">
                    <div class="adminform">
                        <form action="#">
                            <div class="admincheckbar mb0">
                                <div class="vectortooltiphover">
                                    <a href="/templates/${templateId}/define" class="backbtn zc-hover-icon">
                                        <i class="zc-icon-22"></i>
                                    </a>
                                    <!-- <span class="vector-tootip">Back to Lead</span> -->
                                </div>
                                <div class="steplistwrap">
                                    <ul class="d-flex">
                                        <li class="done">
                                            <div onclick="location.href='javascript:void(0);';">
                                                <div class="line">
                                                    <span class="cricle"></span>
                                                </div>
                                                <div class="text-step">Define</div>
                                            </div>
                                        </li>
                                        <li class="active">
                                            <div onclick="location.href='javascript:void(0);';">
                                                <div class="line">
                                                    <span class="cricle"><span class="sonar-wave sonar-wave1"></span>
                                                        <span class="sonar-wave sonar-wave2"></span>
                                                        <span class="sonar-wave sonar-wave3"></span></span>
                                                </div>
                                                <div class="text-step">Roles </div>
                                            </div>
                                        </li>
                                        <li class="">
                                            <div onclick="location.href='javascript:void(0);';">
                                                <div class="line">
                                                    <span class="cricle"></span>
                                                </div>
                                                <div class="text-step">Modules </div>
                                            </div>
                                        </li>
                                        <!-- <li class="">
                                    <div onclick="location.href='javascript:void(0);';">
                                        <div class="line">
                                            <span class="cricle"></span>
                                        </div>
                                        <div class="text-step">Conversion Mapping</div>
                                    </div>
                                    </li> -->
                                        <li class="">
                                            <div onclick="location.href='javascript:void(0);';">
                                                <div class="line">
                                                    <span class="cricle"></span>
                                                </div>
                                                <div class="text-step">Pipeline</div>
                                            </div>
                                        </li>
                                        <li class="">
                                            <div onclick="location.href='javascript:void(0);';">
                                                <div class="line">
                                                    <span class="cricle"></span>
                                                </div>
                                                <div class="text-step">Reports</div>
                                            </div>
                                        </li>
                                        <li class="">
                                            <div onclick="location.href='javascript:void(0);';">
                                                <div class="line">
                                                    <span class="cricle"></span>
                                                </div>
                                                <div class="text-step">Dashboards</div>
                                            </div>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                            <div class="zc-table-outer stepstablewrap">
                                <div class="zc-table-box zc-role-form">
                                    <div class="zc-table-top">
                                        <div class="zc-tbleft">
                                            <h2 class="zc-title">Roles</h2>
                                            <!-- <span>With role you can provide different set of permissions to various users.</span> -->
                                        </div>
                                        <div class="zc-tbright">
                                            <div class="zc-multiactisearch">
                                                <div class="multiactionbtn ">
                                                    <a href="javascript:void(0);" class="addnewroleclick"> <i> <svg width="20" height="21" viewBox="0 0 20 21" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                <path d="M5 10.5H15" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
                                                                <path d="M10 15.5V5.5" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
                                                            </svg></i> New Role</a>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="zc-tablewrap">
                                        <table id="droppableArea" class="hovertable">
                                            <thead>
                                                <tr>
                                                    <th>Role</th>
                                                    <th>Description</th>
                                                    <th>Last Modified By</th>
                                                    <th>&nbsp;</th>
                                                </tr>
                                            </thead>
                                            <tbody id="ttbod">
                                                <tr class="d-none">
                                                    <td class="text-center" colspan="4">No modules found</td>
                                                </tr>
                                                <tr id="rolemanager" class="rolemanager d-none">
                                                    <td><span class="tdname"><a href="javascript:void(0);">Manager</a></span></td>
                                                    <td class="tdtext">
                                                        <span class="btnmore">
                                                            <span class="text toggle-text">
                                                                This profile will have all the permissions except administrative privileges.
                                                            </span>
                                                        </span>
                                                    </td>
                                                    <td class="zc-nameimg">
                                                        <#--  <div class="leadiner">
                                                            <figure class="navybluedate">RS</figure>
                                                            <div class="leadname">
                                                                <h3>Rakesh Singh - <span>01 Dec, 2022 01:25 PM</span></h3>
                                                            </div>
                                                        </div>  -->
                                                    </td>
                                                    <td class="zc-actiontd">
                                                        <div class="dropdownsubmenu">
                                                            <a href="javascript:void(0)" class="zc-action-dots">
                                                                <i><img src="/images/threedot.svg" alt="icon"></i>
                                                            </a>
                                                            <div class="btnsubmenu">
                                                                <ul>
                                                                    <li class="edit-template-role">
                                                                        <a href="#"><i>
                                                                                <svg width="14" height="14" viewBox="0 0 14 14" fill="none"
                                                                                    xmlns="http://www.w3.org/2000/svg">
                                                                                    <path
                                                                                        d="M7.00033 3.38824C7.3225 5.17465 8.70912 6.52643 10.792 6.70766M7.9233 2.17744L1.93521 8.28496C1.70911 8.51689 1.4903 8.97372 1.44654 9.28999L1.17667 11.5671C1.08185 12.3894 1.69452 12.9517 2.54058 12.8111L4.88914 12.4246C5.21735 12.3684 5.67685 12.1364 5.90296 11.8975L11.891 5.78994C12.9267 4.73571 13.3935 3.53388 11.7816 2.06498C10.177 0.610142 8.959 1.1232 7.9233 2.17744Z"
                                                                                        stroke="#0F1425" stroke-opacity="0.84"
                                                                                        stroke-miterlimit="10" stroke-linecap="round"
                                                                                        stroke-linejoin="round" />
                                                                                </svg>
                                                                            </i>Edit</a>
                                                                    </li>
                                                                    <li>
                                                                        <a href="javascript:void(0);" class="clonerow"><i>
                                                                                <svg width="14" height="14" viewBox="0 0 14 14" fill="none"
                                                                                    xmlns="http://www.w3.org/2000/svg">
                                                                                    <path
                                                                                        d="M9.9165 7.81699V9.56699C9.9165 11.9003 8.98317 12.8337 6.64984 12.8337H4.43317C2.09984 12.8337 1.1665 11.9003 1.1665 9.56699V7.35033C1.1665 5.01699 2.09984 4.08366 4.43317 4.08366H6.18317M9.9165 7.81699H8.04984C6.64984 7.81699 6.18317 7.35033 6.18317 5.95033V4.08366M9.9165 7.81699L6.18317 4.08366M6.7665 1.16699H9.09984M4.08317 2.91699C4.08317 1.94866 4.86484 1.16699 5.83317 1.16699H7.3615M12.8332 4.66699V8.27783C12.8332 9.18199 12.0982 9.91699 11.194 9.91699M12.8332 4.66699H11.0832C9.77067 4.66699 9.33317 4.22949 9.33317 2.91699V1.16699L12.8332 4.66699Z"
                                                                                        stroke="#0F1425" stroke-linecap="round"
                                                                                        stroke-linejoin="round" />
                                                                                </svg>
                                                                            </i>Clone</a>
                                                                    </li>
                                                                    <li class="delete">
                                                                        <a href="javascript:void(0);" class="deleteclonerow deleteRolerow"><i><img src="/images/trash.svg" alt="trash"
                                                                                    class="mCS_img_loaded"></i>Delete</a>
                                                                    </li>
                                                                </ul>
                                                            </div>
                                                        </div>
                                                    </td>
                                                </tr>
                                                    <tr class="d-none" id="roleRowToClone">
                                                        <input type="text" id="template-existing-role-id" val="" hidden>
                                                        <td><span class="tdname"><a href="javascript:void(0);" id="roleName"></a></span></td>
                                                        <td class="tdtext">
                                                            <span class="btnmore">
                                                                <span class="text toggle-text" id="cloneToggleText">
                                                                    
                                                                </span>
                                                            </span>
                                                        </td>
                                                        <td class="zc-nameimg">
                                                        <div class="leadiner">
                                                            <figure class="navybluedate">RS</figure>
                                                            <div class="leadname">
                                                                <h3 class="user-name">Rakesh Singh - <span class="">01 Dec, 2022 01:25 PM</span></h3>
                                                            </div>
                                                        </div>
                                                        </td>
                                                        <td class="zc-actiontd">
                                                            <div class="dropdownsubmenu">
                                                                <a href="javascript:void(0)" class="zc-action-dots">
                                                                    <i><img src="/images/threedot.svg" alt="icon"></i>
                                                                </a>
                                                                <div class="btnsubmenu">
                                                                    <ul>
                                                                        <li class="edit-template-role">
                                                                            <a href="#"><i>
                                                                                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none"
                                                                                        xmlns="http://www.w3.org/2000/svg">
                                                                                        <path
                                                                                            d="M7.00033 3.38824C7.3225 5.17465 8.70912 6.52643 10.792 6.70766M7.9233 2.17744L1.93521 8.28496C1.70911 8.51689 1.4903 8.97372 1.44654 9.28999L1.17667 11.5671C1.08185 12.3894 1.69452 12.9517 2.54058 12.8111L4.88914 12.4246C5.21735 12.3684 5.67685 12.1364 5.90296 11.8975L11.891 5.78994C12.9267 4.73571 13.3935 3.53388 11.7816 2.06498C10.177 0.610142 8.959 1.1232 7.9233 2.17744Z"
                                                                                            stroke="#0F1425" stroke-opacity="0.84"
                                                                                            stroke-miterlimit="10" stroke-linecap="round"
                                                                                            stroke-linejoin="round" />
                                                                                    </svg>
                                                                                </i>Edit</a>
                                                                        </li>
                                                                        <li>
                                                                            <a href="javascript:void(0);" class="clonerow"><i>
                                                                                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none"
                                                                                        xmlns="http://www.w3.org/2000/svg">
                                                                                        <path
                                                                                            d="M9.9165 7.81699V9.56699C9.9165 11.9003 8.98317 12.8337 6.64984 12.8337H4.43317C2.09984 12.8337 1.1665 11.9003 1.1665 9.56699V7.35033C1.1665 5.01699 2.09984 4.08366 4.43317 4.08366H6.18317M9.9165 7.81699H8.04984C6.64984 7.81699 6.18317 7.35033 6.18317 5.95033V4.08366M9.9165 7.81699L6.18317 4.08366M6.7665 1.16699H9.09984M4.08317 2.91699C4.08317 1.94866 4.86484 1.16699 5.83317 1.16699H7.3615M12.8332 4.66699V8.27783C12.8332 9.18199 12.0982 9.91699 11.194 9.91699M12.8332 4.66699H11.0832C9.77067 4.66699 9.33317 4.22949 9.33317 2.91699V1.16699L12.8332 4.66699Z"
                                                                                            stroke="#0F1425" stroke-linecap="round"
                                                                                            stroke-linejoin="round" />
                                                                                    </svg>
                                                                                </i>Clone</a>
                                                                        </li>
                                                                        <li class="delete admindelete d-none">
                                                                            <a href="javascript:void(0);" class="deleteclonerow"><i><img src="/images/trash.svg" alt="trash"
                                                                                        class="mCS_img_loaded"></i>Delete</a>
                                                                        </li>
                                                                    </ul>
                                                                </div>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                <#list templateRoles as role>
                                                    <tr>
                                                        <input type="text" id="template-existing-role-id" val="${role.id?c}" hidden>
                                                        <td><span class="tdname"><a href="javascript:void(0);">${role.name}</a></span></td>
                                                        <td class="tdtext">
                                                            <span class="btnmore">
                                                                <span class="text toggle-text" id="roleDesc_${role.id}">
                                                                    ${role.description!''}
                                                                </span>
                                                            </span>
                                                        </td>
                                                        <td class="zc-nameimg">
                                                            <div class="leadiner">
                                                                <#--  <#if role.createdByUserName??>  -->
                                                                    <figure class="navybluedate">
                                                                    <#if ((role.createdByUserName!'USER')?last_index_of(' ')) == -1>
                                                                        ${(role.createdByUserName!'USER')[0]}
                                                                    <#else>
                                                                        ${(role.createdByUserName!'USER')[0] +
                                                                        (role.createdByUserName!'USER')[(role.createdByUserName!'USER')?last_index_of(' ')+1]} 
                                                                    </#if>
                                                                    </figure>
                                                                <#--  </#if>  -->

                                                                <#--  <#if role.createdByUserName??>  -->
                                                                    <div class="leadname">
                                                                    <#if role.createdAt?has_content && role.createdAt?datetime?has_content>
                                                                        <#assign date = role.createdAt?datetime>
                                                                        <h3>${role.createdByUserName!'USER'} - <span>${date?datetime}</span></h3>
                                                                    <#else>
                                                                        <h3>${role.createdByUserName!'USER'}</h3>
                                                                    </#if>
                                                                    </div>
                                                                <#--  </#if>  -->
                                                            </div>
                                                        </td>
                                                        <td class="zc-actiontd">
                                                            <div class="dropdownsubmenu">
                                                                <a href="javascript:void(0)" class="zc-action-dots">
                                                                    <i><img src="/images/threedot.svg" alt="icon"></i>
                                                                </a>
                                                                <div class="btnsubmenu">
                                                                    <ul>
                                                                        <li class="edit-template-role roles-three-dots" data-role-id="${role.id}" data-role-name="${role.name}">
                                                                            <a href="#"><i>
                                                                                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none"
                                                                                        xmlns="http://www.w3.org/2000/svg">
                                                                                        <path
                                                                                            d="M7.00033 3.38824C7.3225 5.17465 8.70912 6.52643 10.792 6.70766M7.9233 2.17744L1.93521 8.28496C1.70911 8.51689 1.4903 8.97372 1.44654 9.28999L1.17667 11.5671C1.08185 12.3894 1.69452 12.9517 2.54058 12.8111L4.88914 12.4246C5.21735 12.3684 5.67685 12.1364 5.90296 11.8975L11.891 5.78994C12.9267 4.73571 13.3935 3.53388 11.7816 2.06498C10.177 0.610142 8.959 1.1232 7.9233 2.17744Z"
                                                                                            stroke="#0F1425" stroke-opacity="0.84"
                                                                                            stroke-miterlimit="10" stroke-linecap="round"
                                                                                            stroke-linejoin="round" />
                                                                                    </svg>
                                                                                </i>Edit</a>
                                                                        </li>
                                                                        <li>
                                                                            <a href="javascript:void(0);" class="clonerow"><i>
                                                                                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none"
                                                                                        xmlns="http://www.w3.org/2000/svg">
                                                                                        <path
                                                                                            d="M9.9165 7.81699V9.56699C9.9165 11.9003 8.98317 12.8337 6.64984 12.8337H4.43317C2.09984 12.8337 1.1665 11.9003 1.1665 9.56699V7.35033C1.1665 5.01699 2.09984 4.08366 4.43317 4.08366H6.18317M9.9165 7.81699H8.04984C6.64984 7.81699 6.18317 7.35033 6.18317 5.95033V4.08366M9.9165 7.81699L6.18317 4.08366M6.7665 1.16699H9.09984M4.08317 2.91699C4.08317 1.94866 4.86484 1.16699 5.83317 1.16699H7.3615M12.8332 4.66699V8.27783C12.8332 9.18199 12.0982 9.91699 11.194 9.91699M12.8332 4.66699H11.0832C9.77067 4.66699 9.33317 4.22949 9.33317 2.91699V1.16699L12.8332 4.66699Z"
                                                                                            stroke="#0F1425" stroke-linecap="round"
                                                                                            stroke-linejoin="round" />
                                                                                    </svg>
                                                                                </i>Clone</a>
                                                                        </li>
                                                                        
                                                                        <li class="delete admindelete <#if role.name == 'Administrator'>d-none</#if>">
                                                                            <a href="javascript:void(0);" class="deleteclonerow deleteRolerow sallrow" data-role-id='${role.id}'><i><img src="/images/trash.svg" alt="trash"
                                                                                        class="mCS_img_loaded"></i>Delete</a>
                                                                        </li>
                                                                    </ul>
                                                                </div>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                </#list>
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>
                            <div class="zc-btn-group d-flex align-items-center fixedgrup">
                                <a href="javascript:void(0);" class="closepop zc-btn zc-btn-border" id="saveRolesAsDraftButton">Save as Draft</a>
                                <button type="button" class="zc-btn zc-btn-primary templates-roles-continue-button">Continue</button>
                                <!-- <a href="javascript:void(0);" class="zc-btn zc-btn-primary disabled"> Save & Continue</a> -->
                            </div>
                        </form>
                        <div class="zcdashreport">
                            <div class="dashsearchwrap">
                                <div class="add-dash">
                                    <span>Previously Created Roles</span>
                                    <div class="zc-multiactisearch">
                                        <div class="zc-search-input ">
                                            <button class="zc-search-button"><img src="/images/search-normal.svg" alt="search-normal.svg"></button>
                                            <div class="zc-search-input-form">
                                                <input type="text" class="searchInput" value="" placeholder="Search">
                                                <button class="iclose">
                                                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path d="M1.46436 8.53493L8.53542 1.46387M8.53542 8.53493L1.46436 1.46387" stroke="#0F1425" stroke-opacity="0.55" stroke-linecap="round" stroke-linejoin="round"></path>
                                                    </svg>
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="zcdragable">
                                <ul class="dragablelist mCustomScrollbar" id="globalRoleslist">
                                    <#list globalRoles as role>
                                        <#if role.type == "custom" || role.type == "template">
                                            <li class="bardragable drag-item-table drag-item-table1" id="${role.id}">
                                                <div class="dragablewrap">
                                                    <div class="dragabletext">
                                                        <input type="text" value="" hidden>
                                                        <span>${role.name}</span>
                                                        <span hidden data-role-id="${role.id}"></span>
                                                        <p>${role.description!''}</p>
                                                    </div>
                                                </div>
                                            </li>
                                        </#if>
                                    </#list>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    </@mainFrame>

<!--/Add New Role-->
<div id="AddNewRoleModel" class="zc-right-fixed-model zc-popup-outer overlay-custom-class">
    <input type="text" id="template-role-id" value="" hidden>
    <form action="#">
    <#--  <input type="hidden" name="${_csrf.parameterName}" value="${_csrf.token}" />  -->
        <div class="zc-popup-sidebar zc-sm-sidebar">
            <div class="zc-popup-top">
                <div class="zc-popup-title">
                    <h2>Add Role</h2>
                    <!-- <a href="#">Edit Page Layout</a> -->
                </div>
                <div class="zc-popup-close">
                    <a href="#" class="zc-close"><i class="zc-icon-03"></i></a>
                </div>
            </div>
            <div class="zc-popup-form">
                <div class="zc-form-fields">
                    <div class="row">
                        <div class="col-md-12">
                            <div class="form-group upper-group not-mid">
                                <span class="form-title">Role eg: Manager, Agent</span>
                                <input id="edit-role-label-input" class="form-control" type="text" value="">
                                <@errorBlock/>
                            </div>
                        </div>
                        <div class="col-md-12">
                            <div class="form-group upper-group form-comment">
                                <span class="form-title">A few words about this role</span>
                                <textarea class="form-control comment-group" rows="5" id="comment" name="text"></textarea>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="zc-btn-row d-flex align-items-center">
                <a href="javascript:void(0);" class="closepop zc-btn zc-btn-border">Cancel</a>
                <button type="button" class="zc-btn zc-btn-primary continuesaveclk" id="addNewRoleSaveBtn" >Save & Continue</button>
            </div>
        </div>
    </form>
    <div class="">&nbsp;</div>
</div>
<script>
    var templateId = ${templateId?c};
    var enablePagination = false;
</script>
<#macro errorBlock>
    <span class="error-text d-none">
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g clip-path="url(#clip0_4579_9870)">
            <path d="M5.14538 1.92961L0.910377 8.99961C0.823061 9.15083 0.77686 9.32226 0.776371 9.49687C0.775882 9.67148 0.821122 9.84318 0.90759 9.99488C0.994058 10.1466 1.11874 10.273 1.26923 10.3615C1.41972 10.4501 1.59078 10.4977 1.76538 10.4996H10.2354C10.41 10.4977 10.581 10.4501 10.7315 10.3615C10.882 10.273 11.0067 10.1466 11.0932 9.99488C11.1796 9.84318 11.2249 9.67148 11.2244 9.49687C11.2239 9.32226 11.1777 9.15083 11.0904 8.99961L6.85538 1.92961C6.76624 1.78267 6.64074 1.66117 6.49097 1.57686C6.34121 1.49254 6.17224 1.44824 6.00038 1.44824C5.82851 1.44824 5.65954 1.49254 5.50978 1.57686C5.36002 1.66117 5.23451 1.78267 5.14538 1.92961V1.92961Z" stroke="#FF8888" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" />
            <path d="M6 4.5V6.5" stroke="#FF8888" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" />
            <path d="M6 8V8.25" stroke="#FF8888" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" />
            </g>
            <defs>
            <clipPath id="clip0_4579_9870">
                <rect width="12" height="12" fill="white" />
            </clipPath>
            </defs>
        </svg>
        <span class='error-msg-tag'>Module name already exists</span>
    </span>
</#macro>
<script src="/js/crm/templates.js"></script>