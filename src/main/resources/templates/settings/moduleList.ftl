<#include "/main.ftl">
  <@mainFrame title="Modules List">
    <main class="wrapper-outer crm-main-wrapper zc-responsive-pages">
      <div class="main-inner zc-leadtable zc-main-inner no-zc-search-module zc-module-table">
        <div class="zc-pipelinetop">
          <div class="zc-pipeline">
            <div class="pipeline-left">
              <div class="pipeline-title">
                <h2>Module</h2>
              </div>
            </div>
            <div class="zc-multiactisearch">
              <div class="form-group searchbox">
                <button class="btn-search">
                  <i><img src="/images/search-normal.svg" alt="search-normal.svg"></i>
                </button>
                <input class="form-control" type="text" placeholder="Search Module">
              </div>
              <div class="multiactionbtn ">
                <a href="javascript:void(0);" class="zc-btn zc-btn-border zcright-arrow open-reorder">
                    <i class="zc-icon-24 arrow-top"></i>
                    Reorder Modules
                </a>
                <a href="#" class="addnewmodelclk <#if org?? && userDetails.authorities?seq_contains('org_${org.id?c}_module_create')><#else>d-none</#if>"> <i class="zc-icon-63"></i> New Module</a>
              </div>
            </div>
          </div>
        </div>
        <div class="zc-table-outer">
          <div class="zc-table-box">
            <div class="zc-tablewrap zc-thround tabelscrollwrap">
              <table class="hovertable">
                <thead>
                  <tr>
                    <th>Module Name</th>
                    <th>Shared With</th>
                    <th>Last Modified By</th>
                    <th>&nbsp;</th>
                  </tr>
                </thead>
                <tr class="noMatchFound row-hide empty">
                  <td colspan="4">
                    <div class="zc-empty-group">
                      <div class="img_cont">
                        <img src="/images/empty-schedule.png" alt="empty schedule">
                      </div>
                      <div class="zc-empty-group-content">
                        <h2>No Data Found</h2>
                      </div>
                    </div>
                  </td>
                </tr>
                <#list modulesList as module>
                  <tr>
                    <td><span class="tdname search-field-name"><a href="/settings/module/${module.id?c}/layouts">
                          ${module.label}
                        </a></span>
                    </td>
                    <td class="zc-tootltiprow">
                      <#if module.permissions?has_content>
                        <#list module.permissions as role, permission>
                          <#if role?counter lt 4>
                            <span>
                              <#list rolesMap as key,value>
                                <#if role==key>
                                  ${value}
                                </#if>
                              </#list>
                              <#if role?has_next && role?counter !=3>
                                ,
                              </#if>
                            </span>
                            <#else><span class="zc-tbtootltip">& ${module.permissions?size - 3}
                                others</span>
                              <#break>
                          </#if>
                        </#list>
                      </#if>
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
                                <#if module.updatedAt??>${module.updatedAt?datetime}<#else>Never</#if>
                              </span>
                            </h3>
                          </div>
                        </div>
                    </td>
                    <td class="zc-actiontd">
                      <div class="dropdownsubmenu">
                        <a href="javascript:void(0)" class="zc-action-dots <#if userDetails.authorities?seq_contains('module_customization_edit')><#else>d-none</#if>">
                          <i><img src="/images/threedot.svg" alt="icon" /></i>
                        </a>
                        <div class="btnsubmenu">
                          <ul>
                            <li oncLick="crm.module.renameModule('${module.label}','${module.id?c}')">
                              <a href="javascript:void(0);" class="renamemodelclk"><i>
                                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none"
                                    xmlns="http://www.w3.org/2000/svg">
                                    <path
                                      d="M7.00033 3.38824C7.3225 5.17465 8.70912 6.52643 10.792 6.70766M7.9233 2.17744L1.93521 8.28496C1.70911 8.51689 1.4903 8.97372 1.44654 9.28999L1.17667 11.5671C1.08185 12.3894 1.69452 12.9517 2.54058 12.8111L4.88914 12.4246C5.21735 12.3684 5.67685 12.1364 5.90296 11.8975L11.891 5.78994C12.9267 4.73571 13.3935 3.53388 11.7816 2.06498C10.177 0.610142 8.959 1.1232 7.9233 2.17744Z"
                                      stroke="#0F1425" stroke-opacity="0.84" stroke-miterlimit="10"
                                      stroke-linecap="round" stroke-linejoin="round" />
                                  </svg>
                                </i>
                                Rename</a>
                            </li>
                            <li>
                              <a href="/settings/module/${module.id?c}/layouts"><i>
                                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none"
                                    xmlns="http://www.w3.org/2000/svg">
                                    <path
                                      d="M5.24984 12.8337H8.74984C11.6665 12.8337 12.8332 11.667 12.8332 8.75033V5.25033C12.8332 2.33366 11.6665 1.16699 8.74984 1.16699H5.24984C2.33317 1.16699 1.1665 2.33366 1.1665 5.25033V8.75033C1.1665 11.667 2.33317 12.8337 5.24984 12.8337Z"
                                      stroke="#0F1425" stroke-linecap="round" stroke-linejoin="round" />
                                    <path d="M5.8335 1.16699V12.8337" stroke="#0F1425" stroke-linecap="round"
                                      stroke-linejoin="round" />
                                    <path d="M5.8335 7H12.8335" stroke="#0F1425" stroke-linecap="round"
                                      stroke-linejoin="round" />
                                  </svg>
                                </i>
                                Forms</a>
                            </li>
                            <li>
                              <a href="/settings/module/${module.id?c}/fields"><i>
                                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none"
                                    xmlns="http://www.w3.org/2000/svg">
                                    <path
                                      d="M8.45833 2.62533V3.79199C8.45833 4.43366 8.98333 4.95866 9.625 4.95866H10.7917M4.66667 7.58366H7M4.66667 9.91699H9.33333M12.25 4.08366V9.91699C12.25 11.667 11.375 12.8337 9.33333 12.8337H4.66667C2.625 12.8337 1.75 11.667 1.75 9.91699V4.08366C1.75 2.33366 2.625 1.16699 4.66667 1.16699H9.33333C11.375 1.16699 12.25 2.33366 12.25 4.08366Z"
                                      stroke="#0F1425" stroke-miterlimit="10" stroke-linecap="round"
                                      stroke-linejoin="round" />
                                  </svg> </i>Fields Listing</a>
                            </li>
                            <li>
                              <a href="/settings/module/${module.id?c}/field-permissions"><i>
                                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none"
                                    xmlns="http://www.w3.org/2000/svg">
                                    <path
                                      d="M8.45784 2.62435V3.79102C8.45784 4.43268 8.98284 4.95768 9.62451 4.95768H10.7912M5.59984 7.69965V7.23302C5.59984 6.45719 5.83317 5.83301 6.99984 5.83301C8.1665 5.83301 8.39983 6.45719 8.39983 7.23302V7.69965M12.2495 4.08268V9.91602C12.2495 11.666 11.3745 12.8327 9.33284 12.8327H4.66618C2.62451 12.8327 1.74951 11.666 1.74951 9.91602V4.08268C1.74951 2.33268 2.62451 1.16602 4.66618 1.16602H9.33284C11.3745 1.16602 12.2495 2.33268 12.2495 4.08268ZM8.1665 10.4997H5.83317C4.89984 10.4997 4.6665 10.2663 4.6665 9.33301V8.86631C4.6665 7.93298 4.89984 7.69965 5.83317 7.69965H8.1665C9.09984 7.69965 9.33317 7.93298 9.33317 8.86631V9.33301C9.33317 10.2663 9.09984 10.4997 8.1665 10.4997Z"
                                      stroke="#0F1425" stroke-linecap="round" stroke-linejoin="round" />
                                  </svg> </i>Fields Permission</a>
                            </li>
                            <li onclick="crm.module.populateModulePermissions('${module.id?c}','${module.label}')">
                              <a href="javascript:void(0);" class="modulepremissionlclk"><i>
                                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none"
                                    xmlns="http://www.w3.org/2000/svg">
                                    <path
                                      d="M3.49984 5.83366V4.66699C3.49984 2.73616 4.08317 1.16699 6.99984 1.16699C9.9165 1.16699 10.4998 2.73616 10.4998 4.66699V5.83366M8.45817 9.33366C8.45817 10.1391 7.80525 10.792 6.99984 10.792C6.19442 10.792 5.5415 10.1391 5.5415 9.33366C5.5415 8.52824 6.19442 7.87533 6.99984 7.87533C7.80525 7.87533 8.45817 8.52824 8.45817 9.33366ZM9.9165 12.8337H4.08317C1.74984 12.8337 1.1665 12.2503 1.1665 9.91699V8.75033C1.1665 6.41699 1.74984 5.83366 4.08317 5.83366H9.9165C12.2498 5.83366 12.8332 6.41699 12.8332 8.75033V9.91699C12.8332 12.2503 12.2498 12.8337 9.9165 12.8337Z"
                                      stroke="#0F1425" stroke-opacity="0.84" stroke-linecap="round"
                                      stroke-linejoin="round" />
                                  </svg> </i>Set Permission</a>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </td>
                  </tr>
                </#list>
              </table>
            </div>
          </div>
        </div>
      </div>
    </main>
    <div id="AddNewModelLayout" class="zc-right-fixed-model zc-popup-outer">
      <#--  <#assign permissions = genModPermissions?join(",") />  -->
      <#--  <div id="genModPermissions" style="display:none">${permissions}</div>  -->
      <form id = "CreateModule" action="/settings/module" method="post">
        <#--  <input type="hidden" name="${_csrf.parameterName}" value="${_csrf.token}" />  -->
        <div class="zc-popup-sidebar zc-sm-sidebar">
          <div class="zc-popup-top">
            <div class="zc-popup-title">
              <h2>Add New Module</h2>
            </div>
            <div class="zc-popup-close">
              <a href="javascript:void(0);" class="zc-close"><i class="zc-icon-03"></i></a>
            </div>
          </div>
          <div class="zc-popup-form">
            <div class="zc-form-fields">
              <div class="row">
                <div class="col-md-12">
                  <div class="title-div form-group upper-group not-mid">
                    <span class="form-title">Module Name</span>
                    <input class="form-control" id="new-module-name" type="text" value="" name="label">
                    <span class="error-text" style="display:none">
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
                  </div>
                </div>
                <div class="col-md-12">
                  <span class="form-role">Role(s) you want to assign the module permission to.
                  </span>
                  <div class="roles-div form-group upper-group not-mid">
                    <span class="form-title">Click to Select Roles</span>
                    <select onchange="crm.module.checkRoles()" id="selected-roles-new-module" class="custom-new-select" multiple>
                      <#list rolesMap as key,value>
                        <option value=${key?c}>
                          ${value}
                        </option>
                      </#list>
                    </select>
                    <span class="error-text" style="display:none">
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
                      <span class='error-msg-tag'>Please select atleast one role</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="zc-btn-row d-flex align-items-center">
            <a href="#" class="closepop zc-btn zc-btn-border">Cancel</a>
            <button type="button" oncLick="crm.module.newModuleValidator()" class="zc-btn zc-btn-primary <#if org?? && userDetails.authorities?seq_contains('org_${org.id?c}_module_create')><#else>disabled</#if>">
              Save & Continue
            </button>
          </div>
        </div>
      </form>
      <div class="zc-overlay">&nbsp;</div>
    </div>
    <div id="RenameModelName" class="zc-popup-outer zc-popup-center">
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
            <button type="button" oncLick="crm.module.updateModuleName()" class="zc-btn zc-btn-primary">Update</button>
          </div>
        </div>
      </form>
      <div class="zc-overlay">&nbsp;</div>
    </div>
    <div id="ModulePermissionLead" class="zc-popup-outer zc-popup-center">
      <form action="#">
        <div class="zc-popup-sidebar zc-sm-sidebar">
          <div class="zc-popup-top">
            <div class="zc-popup-title">
              <h2 id="module-label-set-permissions">Label</h2>
            </div>
          </div>
          <div class="zc-popup-form">
            <div class="zc-form-fields">
              <div class="row">
                <div class="col-md-12">
                  <span class="form-role">Role(s) that should have access to the module.
                  </span>
                  <div class="roles-div form-group upper-group not-mid">
                    <span class="form-title">Click to Select Roles</span>
                    <select id="selected-roles-update-module" class="custom-new-select" multiple>
                      <#list rolesMap as key,value>
                        <option value=${key?c}>
                          ${value}
                        </option>
                      </#list>
                    </select>
                    <span class="error-text" style="display:none">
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
                      <span class='error-msg-tag'>Please select atleast one role</span>
                    </span>
                  </div>
                  <input class="module-id-text-box" type="text" value="1" hidden />
                </div>
                <div class="zc-btn-row d-flex align-items-center">
                  <a href="javascript:void(0);" class="closepop zc-close zc-btn zc-btn-border">Cancel</a>
                  <button oncLick="crm.module.updateModulePermissions()" type="button" class="zc-btn zc-btn-primary">
                    Update
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </form>
      <div class="zc-overlay">&nbsp;</div>
    </div>

    <div id="reorderModule" class="zc-right-fixed-model zc-popup-outer custom-lead-model zc-popup-outer">
        <form action="#">
        <#--  <input type="hidden" name="${_csrf.parameterName}" value="${_csrf.token}" />  -->
            <div class="zc-popup-sidebar zc-sm-sidebar">
                <div class="zc-popup-top">
                    <div class="zc-popup-title">
                        <h2>Reorder Modules</h2>
                    </div>
                    <div class="zc-popup-close">
                        <a href="javascript:void(0);" class="zc-close"><i class="zc-icon-03"></i></a>
                    </div>
                </div>
                <#--  <div class="zc-popup-top recorder-info"><span>You can choose the order in which modules are displayed in the side menu.</span>
                </div>  -->
                <div class="zc-popup-form reorder-module">
                    <div class="filters-info Customize-leadCard" id="sortable-container">
                        <ul class="selected-field selectedjstags" >
                            <#list modulesList as module>
                                <li class="drag-fields-list">
                                    <div class="zc-checkboxwrap">
                                        <i class="dotsgroup">
                                            <img src="/images/groupdot.svg" alt="groupdot.svg">
                                        </i><label class="label-color">
                                          <span class="selected-field-label" data-module-id="${module.id}" data-module-label="${module.label}" >${module.label}</span></label>
                                    </div>
                                </li>
                            </#list>
                        </ul>
                    </div>
                </div>
                <div class="zc-btn-row d-flex align-items-center">
                    <a href="javascript:void(0);" class="closepop zc-btn zc-btn-border zc-close">Cancel</a>
                    <button type="button" class="zc-btn zc-btn-primary" id="getOrderButton"> Update</button>
                </div>
            </div>
        </form>
        <div class="zc-overlay">&nbsp;</div>
    </div>
  </@mainFrame>
  <script type="text/javascript" src="/js/crm/moduleList.js"></script>