<#include "/main.ftl">
    <@mainFrame title="Templates">
        <main class="wrapper-outer crm-main-wrapper super-admin-main zc-responsive-pages">
            <div class="main-inner nomargin modulecustomouter">
                <div class="zctabcontent innertemplate">
                    <div class="adminform">
                        <form>
                            <div class="admincheckbar mb0">
                                <div class="vectortooltiphover">
                                    <a href="/templates/${templateId?c}/roles" class="backbtn zc-hover-icon">
                                        <i class="zc-icon-22"></i>
                                    </a>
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
                                        <li class="done">
                                            <div onclick="location.href='javascript:void(0);';">
                                                <div class="line">
                                                    <span class="cricle"><span class="sonar-wave sonar-wave1"></span>
                                                        <span class="sonar-wave sonar-wave2"></span>
                                                        <span class="sonar-wave sonar-wave3"></span></span>
                                                </div>
                                                <div class="text-step">Roles </div>
                                            </div>
                                        </li>
                                        <li class="active">
                                            <div onclick="location.href='javascript:void(0);';">
                                                <div class="line">
                                                    <span class="cricle"></span>
                                                </div>
                                                <div class="text-step">Modules </div>
                                            </div>
                                        </li>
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
                            <#--  <#if (templateModules?size>1)>  -->
                                <div class="zc-table-outer stepstablewrap">
                                    <div class="zc-table-box zc-role-form">
                                        <div class="zc-table-top">
                                            <div class="zc-tbleft">
                                                <h2 class="zc-title">Module</h2>
                                                <span>Create Industry wise module and publish it for your CRM.</span>
                                            </div>
                                            <div class="zc-tbright d-flex">
                                                <div class="zc-rightinside d-flex">
                                                    <#if (templateModules?size > 1)>
                                                        <a href="/templates/${templateId?c}/module-links/1" class="zc-btn zc-btn-border"> <i> 
                                                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                            <path d="M10.3866 7.99995C10.3866 9.31995 9.31995 10.3866 7.99995 10.3866C6.67995 10.3866 5.61328 9.31995 5.61328 7.99995C5.61328 6.67995 6.67995 5.61328 7.99995 5.61328C9.31995 5.61328 10.3866 6.67995 10.3866 7.99995Z" stroke="#0F1425" stroke-linecap="round" stroke-linejoin="round"/>
                                                            <path d="M7.9999 13.5138C10.3532 13.5138 12.5466 12.1271 14.0732 9.72714C14.6732 8.78714 14.6732 7.20714 14.0732 6.26714C12.5466 3.86714 10.3532 2.48047 7.9999 2.48047C5.64656 2.48047 3.45323 3.86714 1.92656 6.26714C1.32656 7.20714 1.32656 8.78714 1.92656 9.72714C3.45323 12.1271 5.64656 13.5138 7.9999 13.5138Z" stroke="#0F1425" stroke-linecap="round" stroke-linejoin="round"/>
                                                            </svg>
                                                            </i> Link Modules
                                                        </a>
                                                    </#if>
                                                    <a href="javascript:void(0);" class="zc-btn zc-btn-primary newmodelclk"> <i> <svg width="20" height="21" viewBox="0 0 20 21" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path d="M5 10.5H15" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
                                                        <path d="M10 15.5V5.5" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
                                                    </svg></i> New Module</a>
                                                </div>
                                            </div>
                                        </div>
                                        <div class="zc-tablewrap">
                                            <table id="droppableAreaModule" class="hovertable">
                                                <thead>
                                                    <tr>
                                                        <th>Module Name</th>
                                                        <th>Forms</th>
                                                        <th>Shared to</th>
                                                        <th>Last Modified By</th>
                                                        <th>&nbsp;</th>
                                                    </tr>
                                                </thead>
                                                <tbody id="template-modules-list">
                                                    <tr id="ModuleRow" class="rolemanager d-none ">
                                                        <td><span class="tdname">Module Name</span></td>
                                                        <td class="tdtext">
                                                            <span class="btnmore">
                                                                Layout
                                                            </span>
                                                        </td>
                                                        <td class="shared-to zc-tootltiprow"><span>Administrator, Standard, Agent</span>
                                                        </td>
                                                        <td class="zc-nameimg">
                                                            <div class="leadiner">
                                                                <figure class="navybluedate">RS</figure>
                                                                <div class="leadname">
                                                                    <h3>Rakesh Singh - <span>01 Dec, 2022 01:25 PM</span></h3>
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
                                                                        <li>
                                                                            <a href="#"><i>
                                                                                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none"
                                                                                        xmlns="http://www.w3.org/2000/svg">
                                                                                        <path
                                                                                            d="M7.00033 3.38824C7.3225 5.17465 8.70912 6.52643 10.792 6.70766M7.9233 2.17744L1.93521 8.28496C1.70911 8.51689 1.4903 8.97372 1.44654 9.28999L1.17667 11.5671C1.08185 12.3894 1.69452 12.9517 2.54058 12.8111L4.88914 12.4246C5.21735 12.3684 5.67685 12.1364 5.90296 11.8975L11.891 5.78994C12.9267 4.73571 13.3935 3.53388 11.7816 2.06498C10.177 0.610142 8.959 1.1232 7.9233 2.17744Z"
                                                                                            stroke="#0F1425" stroke-opacity="0.84"
                                                                                            stroke-miterlimit="10" stroke-linecap="round"
                                                                                            stroke-linejoin="round" />
                                                                                    </svg>
                                                                                </i>Rename Module</a>
                                                                        </li>
                                                                        <li>
                                                                            <a href="javascript:void(0);" class="CustomLead-click"><i>
                                                                                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 14 14" fill="none">
                                                                                <path d="M9.91675 12.25H4.08341C1.75008 12.25 1.16675 11.6667 1.16675 9.33333V4.66667C1.16675 2.33333 1.75008 1.75 4.08341 1.75H9.91675C12.2501 1.75 12.8334 2.33333 12.8334 4.66667V9.33333C12.8334 11.6667 12.2501 12.25 9.91675 12.25Z" stroke="#0F1425" stroke-linecap="round" stroke-linejoin="round"/>
                                                                                <path d="M8.16675 4.66797H11.0834" stroke="#0F1425" stroke-linecap="round" stroke-linejoin="round"/>
                                                                                <path d="M8.75 7H11.0833" stroke="#0F1425" stroke-linecap="round" stroke-linejoin="round"/>
                                                                                <path d="M9.91675 9.33203H11.0834" stroke="#0F1425" stroke-linecap="round" stroke-linejoin="round"/>
                                                                                <path d="M4.95842 6.58432C5.54154 6.58432 6.01425 6.11161 6.01425 5.52849C6.01425 4.94537 5.54154 4.47266 4.95842 4.47266C4.3753 4.47266 3.90259 4.94537 3.90259 5.52849C3.90259 6.11161 4.3753 6.58432 4.95842 6.58432Z" stroke="#0F1425" stroke-linecap="round" stroke-linejoin="round"/>
                                                                                <path d="M7.00008 9.52651C6.91841 8.68068 6.24758 8.01568 5.40175 7.93984C5.11008 7.91068 4.81258 7.91068 4.51508 7.93984C3.66925 8.02151 2.99841 8.68068 2.91675 9.52651" stroke="#0F1425" stroke-linecap="round" stroke-linejoin="round"/>
                                                                                </svg>
                                                                                </i>Customize Card</a>
                                                                        </li>
                                                                        <li>
                                                                            <a href="javascript:void(0);"><i>
                                                                                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                                        <path d="M5.25008 12.8346H8.75008C11.6667 12.8346 12.8334 11.668 12.8334 8.7513V5.2513C12.8334 2.33464 11.6667 1.16797 8.75008 1.16797H5.25008C2.33341 1.16797 1.16675 2.33464 1.16675 5.2513V8.7513C1.16675 11.668 2.33341 12.8346 5.25008 12.8346Z" stroke="#0F1425" stroke-linecap="round" stroke-linejoin="round" />
                                                                                        <path d="M5.83325 1.16797V12.8346" stroke="#0F1425" stroke-linecap="round" stroke-linejoin="round" />
                                                                                        <path d="M5.83325 7H12.8333" stroke="#0F1425" stroke-linecap="round" stroke-linejoin="round" />
                                                                                    </svg>
                                                                                </i>Form</a>
                                                                        </li>
                                                                        <#--  <li>
                                                                            <a href="javascript:void(0);"><i>
                                                                                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                                        <path d="M3.49984 5.83366V4.66699C3.49984 2.73616 4.08317 1.16699 6.99984 1.16699C9.9165 1.16699 10.4998 2.73616 10.4998 4.66699V5.83366M8.45817 9.33366C8.45817 10.1391 7.80525 10.792 6.99984 10.792C6.19442 10.792 5.5415 10.1391 5.5415 9.33366C5.5415 8.52824 6.19442 7.87533 6.99984 7.87533C7.80525 7.87533 8.45817 8.52824 8.45817 9.33366ZM9.9165 12.8337H4.08317C1.74984 12.8337 1.1665 12.2503 1.1665 9.91699V8.75033C1.1665 6.41699 1.74984 5.83366 4.08317 5.83366H9.9165C12.2498 5.83366 12.8332 6.41699 12.8332 8.75033V9.91699C12.8332 12.2503 12.2498 12.8337 9.9165 12.8337Z" stroke="#0F1425" stroke-opacity="0.84" stroke-linecap="round" stroke-linejoin="round"></path>
                                                                                    </svg>
                                                                                </i>Set Permission</a>
                                                                        </li>  -->
                                                                        <li class="delete">
                                                                            <a href="javascript:void(0);" class="delete-template-module-btn"><i><img src="/images/trash.svg" alt="trash"
                                                                                        class="mCS_img_loaded"></i>Delete</a>
                                                                        </li>
                                                                    </ul>
                                                                </div>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                        <tr>
                                                            <td class="text-center <#if (templateModules?size>0)>d-none</#if>" colspan="5">No modules found</td>
                                                        </tr>
                                                    <#list templateModules as module>
                                                        <tr tr-module-id-attr=${module.id?c}>
                                                            <#list layouts as layout>
                                                                <#if layout.moduleId == module.id>
                                                                    <#assign layoutId = layout.id?c>
                                                                    <#break>
                                                                </#if>
                                                            </#list>
                                                            <td><span class="tdname">${module.label}</span></td>
                                                            <td class="tdtext">
                                                                <span class="btnmore">
                                                                    <#list layouts as layout>
                                                                        <#if layout.moduleId == module.id>
                                                                            ${layout.label}
                                                                            <#break>
                                                                        </#if>
                                                                    </#list>
                                                                </span>
                                                            </td>
                                                            <td class="shared-to zc-tootltiprow">
                                                                <#if moduleIdToSharedToRoleLabelMap[module.label]?? >
                                                                    <#list moduleIdToSharedToRoleLabelMap[module.label] as roleId>
                                                                        <span>
                                                                            <#list templateRoles as role>
                                                                                <#if role.id==roleId>
                                                                                    ${role.name}
                                                                                </#if>
                                                                            </#list>
                                                                            <#if roleId?has_next && roleId?counter !=3>
                                                                                ,
                                                                            </#if>
                                                                        </span>
                                                                    </#list>
                                                                </#if>
                                                                <#--  <#assign roleIdsList = module.permissions?keys>
                                                                <#list roleIdsList as key>
                                                                    <#if key?counter lt 4>
                                                                        <span>
                                                                            <#list templateRoles as role>
                                                                                <#if role.id==key>
                                                                                    ${role.name}
                                                                                </#if>
                                                                            </#list>
                                                                            <#if key?has_next && key?counter !=3>
                                                                                ,
                                                                            </#if>
                                                                        </span>
                                                                        <#else><span class="zc-tbtootltip">& ${module.permissions?size - 3}
                                                                            others</span>
                                                                        <#break>
                                                                    </#if>
                                                                </#list>  -->
                                                            </td>
                                                            <td class="zc-nameimg">
                                                                <div class="leadiner">
                                                                <figure class=" navybluedate">
                                                                    <#list usersMap as key,value>
                                                                    <#if module.updatedBy==key>
                                                                        <#if ((value?trim!'USER')?last_index_of(' ')) == -1>
                                                                            ${(value?trim!'USER')[0]}
                                                                        <#else>
                                                                            ${(value?trim!'USER')[0] +
                                                                            (value?trim!'USER')[(value?trim!'USER')?last_index_of(' ')+1]} 
                                                                        </#if>
                                                                    </#if>
                                                                    </#list>
                                                                </figure>
                                                                <div class="leadname">
                                                                    <h3>
                                                                    <#list usersMap as key,value>
                                                                        <#if module.updatedBy==key>
                                                                        ${value?trim} -
                                                                        </#if>
                                                                    </#list>
                                                                    <span>
                                                                        ${module.updatedAt?datetime}
                                                                    </span>
                                                                    </h3>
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
                                                                            <li id="template-module-list-rename">
                                                                                <a href="#"><i>
                                                                                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none"
                                                                                            xmlns="http://www.w3.org/2000/svg">
                                                                                            <path
                                                                                                d="M7.00033 3.38824C7.3225 5.17465 8.70912 6.52643 10.792 6.70766M7.9233 2.17744L1.93521 8.28496C1.70911 8.51689 1.4903 8.97372 1.44654 9.28999L1.17667 11.5671C1.08185 12.3894 1.69452 12.9517 2.54058 12.8111L4.88914 12.4246C5.21735 12.3684 5.67685 12.1364 5.90296 11.8975L11.891 5.78994C12.9267 4.73571 13.3935 3.53388 11.7816 2.06498C10.177 0.610142 8.959 1.1232 7.9233 2.17744Z"
                                                                                                stroke="#0F1425" stroke-opacity="0.84"
                                                                                                stroke-miterlimit="10" stroke-linecap="round"
                                                                                                stroke-linejoin="round" />
                                                                                        </svg>
                                                                                    </i>Rename Module</a>
                                                                            </li>
                                                                            <li>
                                                                                <a href="javascript:void(0);" class="CustomLead-click"><i>
                                                                                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 14 14" fill="none">
                                                                                    <path d="M9.91675 12.25H4.08341C1.75008 12.25 1.16675 11.6667 1.16675 9.33333V4.66667C1.16675 2.33333 1.75008 1.75 4.08341 1.75H9.91675C12.2501 1.75 12.8334 2.33333 12.8334 4.66667V9.33333C12.8334 11.6667 12.2501 12.25 9.91675 12.25Z" stroke="#0F1425" stroke-linecap="round" stroke-linejoin="round"/>
                                                                                    <path d="M8.16675 4.66797H11.0834" stroke="#0F1425" stroke-linecap="round" stroke-linejoin="round"/>
                                                                                    <path d="M8.75 7H11.0833" stroke="#0F1425" stroke-linecap="round" stroke-linejoin="round"/>
                                                                                    <path d="M9.91675 9.33203H11.0834" stroke="#0F1425" stroke-linecap="round" stroke-linejoin="round"/>
                                                                                    <path d="M4.95842 6.58432C5.54154 6.58432 6.01425 6.11161 6.01425 5.52849C6.01425 4.94537 5.54154 4.47266 4.95842 4.47266C4.3753 4.47266 3.90259 4.94537 3.90259 5.52849C3.90259 6.11161 4.3753 6.58432 4.95842 6.58432Z" stroke="#0F1425" stroke-linecap="round" stroke-linejoin="round"/>
                                                                                    <path d="M7.00008 9.52651C6.91841 8.68068 6.24758 8.01568 5.40175 7.93984C5.11008 7.91068 4.81258 7.91068 4.51508 7.93984C3.66925 8.02151 2.99841 8.68068 2.91675 9.52651" stroke="#0F1425" stroke-linecap="round" stroke-linejoin="round"/>
                                                                                    </svg>
                                                                                    </i>Customize Card</a>
                                                                            </li>
                                                                            <li>
                                                                                <a href="/templates/${templateId}/module/${module.id?c}/layout/${layoutId}"><i>
                                                                                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                                            <path d="M5.25008 12.8346H8.75008C11.6667 12.8346 12.8334 11.668 12.8334 8.7513V5.2513C12.8334 2.33464 11.6667 1.16797 8.75008 1.16797H5.25008C2.33341 1.16797 1.16675 2.33464 1.16675 5.2513V8.7513C1.16675 11.668 2.33341 12.8346 5.25008 12.8346Z" stroke="#0F1425" stroke-linecap="round" stroke-linejoin="round" />
                                                                                            <path d="M5.83325 1.16797V12.8346" stroke="#0F1425" stroke-linecap="round" stroke-linejoin="round" />
                                                                                            <path d="M5.83325 7H12.8333" stroke="#0F1425" stroke-linecap="round" stroke-linejoin="round" />
                                                                                        </svg>
                                                                                    </i>Form</a>
                                                                            </li>
                                                                            <#--  <li id = "template-module-edit-popup">
                                                                                <a href="javascript:void(0);"><i>
                                                                                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                                            <path d="M3.49984 5.83366V4.66699C3.49984 2.73616 4.08317 1.16699 6.99984 1.16699C9.9165 1.16699 10.4998 2.73616 10.4998 4.66699V5.83366M8.45817 9.33366C8.45817 10.1391 7.80525 10.792 6.99984 10.792C6.19442 10.792 5.5415 10.1391 5.5415 9.33366C5.5415 8.52824 6.19442 7.87533 6.99984 7.87533C7.80525 7.87533 8.45817 8.52824 8.45817 9.33366ZM9.9165 12.8337H4.08317C1.74984 12.8337 1.1665 12.2503 1.1665 9.91699V8.75033C1.1665 6.41699 1.74984 5.83366 4.08317 5.83366H9.9165C12.2498 5.83366 12.8332 6.41699 12.8332 8.75033V9.91699C12.8332 12.2503 12.2498 12.8337 9.9165 12.8337Z" stroke="#0F1425" stroke-opacity="0.84" stroke-linecap="round" stroke-linejoin="round"></path>
                                                                                        </svg>
                                                                                    </i>Edit Module</a>
                                                                            </li>  -->
                                                                            <li class="delete">
                                                                                <a href="javascript:void(0);" class="delete-template-module-btn"><i><img src="/images/trash.svg" alt="trash"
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
                                <#--  <#else>
                                    <#include "/adminTemplates/emptyModules.ftl">
                            </#if>  -->
                            <div class="zc-btn-group d-flex align-items-center fixedgrup">
                                <a href="javascript:void(0);" class="closepop zc-btn zc-btn-border" id="saveModulesAsDraftButton">Save as Draft</a>
                                <button type="button" class="zc-btn zc-btn-primary templates-modules-continue-button">Continue</button>
                                <!-- <a href="javascript:void(0);" class="zc-btn zc-btn-primary disabled"> Save & Continue</a> -->
                            </div>
                        </form>
                        <div class="zcdashreport">
                            <div class="dashsearchwrap">
                                <div class="add-dash">
                                    <span>Previously Created Modules</span>
                                    <div class="zc-multiactisearch">
                                        <div class="zc-search-input">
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
                                <ul class="dragablelist mCustomScrollbar">
                                    <#list globalModules as module>
                                        <li class="bardragable drag-item-modules drag-item-modules1" exisiting-module-attr-id="${module.id?c}">
                                            <div class="dragablewrap">
                                                <div class="dragabletext">
                                                    <span class="template-existing-module-label">${module.label}</span>
                                                    <p>Shared to: 
                                                        <span>
                                                            Administrator, Agent
                                                            <#--  <#list module.sharedToRoles as role>
                                                                <#list rolesMap as key,value>
                                                                    <#if role==key>
                                                                        ${value}
                                                                    </#if>
                                                                </#list><#sep>, </#sep>
                                                            </#list>  -->
                                                        </span>
                                                    </p>
                                                    <span class="template-existing-module-label d-none">
                                                        <#list layouts as layout>
                                                            <#if layout.moduleId == module.id>
                                                                ${layout.label}
                                                                <#break>
                                                            </#if>
                                                        </#list>
                                                    </span>
                                                </div>
                                            </div>
                                        </li>
                                    </#list>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    </@mainFrame>
    <!--/Add Module  Model-->
    <div id="AddModule" class="template-new-module-model zc-right-fixed-model zc-popup-outer addmodelpermission overlay-custom-class">
        <#assign permissions = genericModulePermissions?join(",") />
        <form action="#">
            <div class="zc-popup-sidebar ">
                <div class="zc-popup-top">
                    <div class="zc-popup-title">
                        <h2>Add Module</h2>
                    </div>
                    <div class="zc-popup-close">
                        <a href="javascript:void(0);" class="zc-close"><i class="zc-icon-03"></i></a>
                    </div>
                </div>
                <div class="zc-popup-form zc-tablebox">
                    <div class="zc-module-list">
                        <div class="row">
                            <div class="col-md-6">
                                <div class="form-group upper-group not-mid">
                                    <span class="form-title">Module eg: Contacts, Leads</span>
                                    <input class="form-control" type="text" value="">
                                    <span class="error-text d-none"><i class="error-ico"><img src="/images/Error.svg" alt=""></i><span>The typed value is invalid></span></span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="zc-form-fields">
                        <div class="row">
                            <div class="col-md-12">
                                <div class="titledeceptration">
                                    <p>Role you want to assign the module permission to.</p>
                                </div>
                            </div>
                            <div class="col-md-12">
                                <div class="zc-tablewrap ">
                                    <table class="hovertable">
                                        <tr>
                                            <th>Roles</th>
                                            <#list permissionsMap as key, value>
                                                <th class="thcenter">${value}</th>
                                            </#list>
                                        </tr>
                                        <#list templateRoles as role>
                                            <tr data-template-module-role-id="${role.id?c}">
                                                <#assign roleName = role.name>
                                                <td><span class="tdname">${roleName}</span> </td>
                                                <#list permissionsMap as key, value>
                                                    <td class="zc-radio-td">
                                                        <div class="zc-checkbox">
                                                            <div class="md-checkbox">
                                                                <input id="role-${role.id?c}-permission-${key?c}" data-template-module-permission-id=${key?c} type="checkbox" <#if roleName=="Administrator"> checked disabled</#if>>
                                                                <label for="role-${role.id?c}-permission-${key?c}">&nbsp;</label>
                                                            </div>
                                                        </div>
                                                    </td>
                                                </#list>
                                            </tr>
                                        </#list>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="zc-btn-row d-flex align-items-center">
                    <a href="javascript:void(0);" class="closepop zc-btn zc-btn-border">Cancel</a>
                    <button type="button" class="zc-btn zc-btn-primary"> Save & Continue</button>
                </div>
            </div>
        </form>
        <div class="">&nbsp;</div>
    </div>
    <div id="RenameTemplateModuleName" class="zc-popup-outer zc-popup-center overlay-custom-class">
      <form action="#">
        <div class="zc-popup-sidebar zc-sm-sidebar">
          <div class="zc-popup-top">
            <div class="zc-popup-title">
              <h2>Rename Module Name</h2>
            </div>
          </div>
          <div class="zc-popup-form">
            <div class="zc-form-fields">
              <div class="row">
                <div class="col-md-12">
                  <div class="rename-module-div form-group upper-group not-mid">
                    <span class="form-title">Module Name</span>
                    <input class="form-control rename-text-box" type="text" value="" />
                    <input class="module-id-text-box" type="text" value="1" hidden />
                    <span class="error-text error-rename-module" style="display:none">
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <g clip-path="url(#clip0_4579_9870)">
                          <path
                            d="M5.14538 1.92961L0.910377 8.99961C0.823061 9.15083 0.77686 9.32226 0.776371 9.49687C0.775882 9.67148 0.821122 9.84318 0.90759 9.99488C0.994058 10.1466 1.11874 10.273 1.26923 10.3615C1.41972 10.4501 1.59078 10.4977 1.76538 10.4996H10.2354C10.41 10.4977 10.581 10.4501 10.7315 10.3615C10.882 10.273 11.0067 10.1466 11.0932 9.99488C11.1796 9.84318 11.2249 9.67148 11.2244 9.49687C11.2239 9.32226 11.1777 9.15083 11.0904 8.99961L6.85538 1.92961C6.76624 1.78267 6.64074 1.66117 6.49097 1.57686C6.34121 1.49254 6.17224 1.44824 6.00038 1.44824C5.82851 1.44824 5.65954 1.49254 5.50978 1.57686C5.36002 1.66117 5.23451 1.78267 5.14538 1.92961V1.92961Z"
                            stroke="#FF8888" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" />
                          <path d="M6 4.5V6.5" stroke="#FF8888" stroke-width="1.2" stroke-linecap="round"
                            stroke-linejoin="round" />
                          <path d="M6 8V8.25" stroke="#FF8888" stroke-width="1.2" stroke-linecap="round"
                            stroke-linejoin="round" />
                        </g>
                        <defs>
                          <clipPath id="clip0_4579_9870">
                            <rect width="12" height="12" fill="white" />
                          </clipPath>
                        </defs>
                      </svg>
                      <span class='error-msg-tag'>Module name already exists</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="zc-btn-row d-flex align-items-center">
            <a href="#" class="closepop zc-close zc-btn zc-btn-border">Cancel</a>
            <button type="button" class="zc-btn zc-btn-primary">Update</button>
          </div>
        </div>
      </form>
      <div class="">&nbsp;</div>
    </div>
    <!--/Clone Module  Model-->
    <div id="CloneModule" class="template-new-module-model zc-right-fixed-model zc-popup-outer addmodelpermission overlay-custom-class">
        <#assign permissions = genericModulePermissions?join(",") />
        <form action="#">
            <div class="zc-popup-sidebar ">
                <div class="zc-popup-top">
                    <div class="zc-popup-title">
                        <h2>Clone Module</h2>
                    </div>
                    <div class="zc-popup-close">
                        <a href="javascript:void(0);" class="zc-close"><i class="zc-icon-03"></i></a>
                    </div>
                </div>
                <div class="zc-popup-form zc-tablebox">
                    <div class="zc-module-list">
                        <div class="row">
                            <div class="col-md-6">
                                <div class="form-group upper-group not-mid">
                                    <span class="form-title">Module eg: Contacts, Leads</span>
                                    <input class="form-control" type="text" value="">
                                    <span class="error-text d-none"><i class="error-ico"><img src="/images/Error.svg" alt=""></i><span>The typed value is invalid></span></span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="zc-form-fields">
                        <div class="row">
                            <div class="col-md-12">
                                <div class="titledeceptration">
                                    <p>Role you want to assign the module permission to.</p>
                                </div>
                            </div>
                            <div class="col-md-12">
                                <div class="zc-tablewrap ">
                                    <table class="hovertable">
                                        <tr>
                                            <th>Roles</th>
                                            <#list permissionsMap as key, value>
                                                <th class="thcenter">${value}</th>
                                            </#list>
                                        </tr>
                                        <#list templateRoles as role>
                                            <tr data-template-module-role-id="${role.id?c}">
                                                <#assign roleName = role.name>
                                                <td><span class="tdname">${roleName}</span> </td>
                                                <#list permissionsMap as key, value>
                                                    <td class="zc-radio-td">
                                                        <div class="zc-checkbox">
                                                            <div class="md-checkbox">
                                                                <input id="clone-role-${role.id?c}-permission-${key?c}" data-template-module-permission-id=${key?c} type="checkbox" <#if role.type=="system"> checked disabled</#if>>
                                                                <label for="clone-role-${role.id?c}-permission-${key?c}">&nbsp;</label>
                                                            </div>
                                                        </div>
                                                    </td>
                                                </#list>
                                            </tr>
                                        </#list>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="zc-btn-row d-flex align-items-center">
                    <a href="javascript:void(0);" class="closepop zc-btn zc-btn-border">Cancel</a>
                    <button type="button" class="zc-btn zc-btn-primary"> Save & Continue</button>
                </div>
            </div>
        </form>
        <div class="">&nbsp;</div>
    </div>
    <!--/Edit Module  Model-->
    <div id="EditTemplateModule" class="template-new-module-model zc-right-fixed-model zc-popup-outer addmodelpermission overlay-custom-class">
        <#assign permissions = genericModulePermissions?join(",") />
        <form action="#">
            <div class="zc-popup-sidebar ">
                <div class="zc-popup-top">
                    <div class="zc-popup-title">
                        <h2>Edit Module</h2>
                    </div>
                    <div class="zc-popup-close">
                        <a href="javascript:void(0);" class="zc-close"><i class="zc-icon-03"></i></a>
                    </div>
                </div>
                <div class="zc-popup-form zc-tablebox">
                    <div class="zc-module-list">
                        <div class="row">
                            <div class="col-md-6">
                                <div class="form-group upper-group not-mid">
                                    <span class="form-title">Module eg: Contacts, Leads</span>
                                    <input class="form-control" type="text" value="">
                                    <span class="error-text d-none"><i class="error-ico"><img src="/images/Error.svg" alt=""></i><span>The typed value is invalid></span></span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="zc-form-fields">
                        <div class="row">
                            <div class="col-md-12">
                                <div class="titledeceptration">
                                    <p>Role you want to assign the module permission to.</p>
                                </div>
                            </div>
                            <div class="col-md-12">
                                <div class="zc-tablewrap ">
                                    <table class="hovertable">
                                        <tr>
                                            <th>Roles</th>
                                            <#list permissionsMap as key, value>
                                                <th class="thcenter">${value}</th>
                                            </#list>
                                        </tr>
                                        <#list templateRoles as role>
                                            <tr data-template-module-role-id="${role.id?c}">
                                                <#assign roleName = role.name>
                                                <td><span class="tdname">${roleName}</span> </td>
                                                <#list permissionsMap as key, value>
                                                    <td class="zc-radio-td">
                                                        <div class="zc-checkbox">
                                                            <div class="md-checkbox">
                                                                <input id="edit-role-${role.id?c}-permission-${key?c}" data-template-module-permission-id=${key?c} type="checkbox" <#if role.type=="system"> checked disabled</#if>>
                                                                <label for="edit-role-${role.id?c}-permission-${key?c}">&nbsp;</label>
                                                            </div>
                                                        </div>
                                                    </td>
                                                </#list>
                                            </tr>
                                        </#list>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="zc-btn-row d-flex align-items-center">
                    <a href="javascript:void(0);" class="closepop zc-btn zc-btn-border">Cancel</a>
                    <button type="button" class="zc-btn zc-btn-primary"> Save & Continue</button>
                </div>
            </div>
        </form>
        <div class="">&nbsp;</div>
    </div>
<!-- Customize Lead Card start -->
<div id="CustomizeTempModuleCard" class="custom-lead-model zc-right-fixed-model zc-popup-outer overlay-custom-class">
    <form action="#">
        <div class="zc-popup-sidebar zc-sm-sidebar">
            <#--  <#include "/adminTemplates/customizeTemplateModuleCard.ftl" />  -->
        </div>
    </form>
    <div class="">&nbsp;</div>
</div>
    <script>
        var templateId = ${templateId?c};
        var enablePagination = false;
    </script>
<script src="/js/crm/templates.js"></script>