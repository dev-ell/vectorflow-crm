<#include "/main.ftl">
   <@mainFrame title="Forms List">
      <main class="wrapper-outer crm-main-wrapper zc-responsive-pages zcfix-table">
         <div class="main-inner zc-leadtable zc-main-inner">
            <#include "/settings/moduleOuter.ftl">
               <div class="zc-table-outer">
                  <div class="zc-table-box horizental-scroll">
                     <div class="zc-table-top">
                        <div class="zc-tbleft">
                           <span>Design your own forms to fit your business processes, then assign them to your user
                              accounts based on permission roles.</span>
                        </div>
                        <div class="zc-tbright">
                           <div class="zc-multiactisearch">
                              <div class="multiactionbtn ">
                                 <a href="javascript:void(0);" class="addnewlayoutclk <#if org?? && userDetails.authorities?seq_contains('org_${org.id?c}_module_create')><#else>d-none</#if>" > <i class="zc-icon-63"></i> New
                                    Form</a>
                              </div>
                           </div>
                        </div>
                     </div>
                     <div class="zc-tablewrap zc-thround tabelscrollwrap">
                        <table class="hovertable">
                           <thead>
                              <tr class="mainRow">
                                 <th>Form Name</th>
                                 <th>Shared With</th>
                                 <th>Last Modified By</th>
                                 <th>Status</th>
                                 <th>&nbsp;</th>
                              </tr>
                           </thead>
                           <#list layoutsList as layout>
                              <tr class="mainRow tr-layout-${layout.id?c}" tr-layout-id-attr='${layout.id?c}'>
                                 <td class="layout-nmae"><span class="tdname"><a
                                          href="/settings/module/${selectedModuleId?c}/layout/${layout.id?c}">
                                          ${layout.label!''}
                                       </a></span>
                                    <#--  <#if layout?index==0>
                                       <span class="zc-defaulttag">Default</span>
                                    </#if>  -->
                                 </td>
                                 <td class="shared-to zc-tootltiprow">
                                    <#if layout.sharedToRoles??>
                                       <#assign length=layout.sharedToRoles?size>
                                          <#list layout.sharedToRoles as role>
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
                                                <#else>
                                                   <div class="zc-tool">
                                                      ${length - 3} Other
                                                      <span class="vector-tootip">
                                                         <div>
                                                            <#list layout.sharedToRoles as role>
                                                               <#if role?counter gte 4>
                                                                  <#list rolesMap as key,value>
                                                                     <#if role==key>
                                                                        <small>
                                                                           ${value}
                                                                        </small>
                                                                     </#if>
                                                                  </#list>
                                                               </#if>
                                                            </#list>
                                                         </div>
                                                      </span>
                                                   </div>
                                                   <#break>
                                             </#if>
                                          </#list>
                                    </#if>
                                 </td>
                                 <td class="modified zc-nameimg">
                                    <div class="leadiner">
                                       <figure class=" navybluedate">
                                          <#list usersMap as key,value>
                                             <#if layout.updatedBy==key>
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
                                                <#if layout.updatedBy==key>
                                                   ${value?trim} -
                                                </#if>
                                             </#list>
                                             <span>
                                                <#if layout.updatedAt??>${layout.updatedAt?datetime}<#else>N/A</#if>
                                             </span>
                                          </h3>
                                       </div>
                                    </div>
                                 </td>
                                 <td class="status switchcheck">
                                    <div class="zc-switchbox">
                                       <label class="switch">
                                          <#if layout.isActive==true>
                                             <input type="checkbox" checked <#if userDetails.authorities?seq_contains('module_customization_delete')><#else>disabled</#if>>
                                             <#else>
                                                <input type="checkbox" <#if userDetails.authorities?seq_contains('module_customization_delete')><#else>disabled</#if>>
                                          </#if>
                                          <span class="slider round"></span>
                                       </label>
                                    </div>
                                 </td>
                                 <td class="invi-btn zc-actiontd">
                                    <div class="dropdownsubmenu <#if userDetails.authorities?seq_contains('module_customization_edit')><#else>d-none</#if>" data-layout-id="${layout.id?c}">
                                       <a href="javascript:void(0)" class="zc-action-dots">
                                          <i><img src="/images/threedot.svg" alt="icon"></i>
                                       </a>
                                       <div class="btnsubmenu">
                                          <ul>
                                             <li
                                                oncLick="crm.module.layout.renameLayout('${layout.label!''}','${layout.id?c}', '${layout.moduleId?c}')">
                                                <a href="javascript:void(0);" class="renamelayoutclk"><i>
                                                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none"
                                                         xmlns="http://www.w3.org/2000/svg">
                                                         <path
                                                            d="M9.9165 1.16634V1.74967M9.9165 1.74967V12.2497M9.9165 1.74967C9.9165 1.74967 9.9165 1.16634 9.62484 0.874674C9.33317 0.583008 8.74984 0.583008 8.74984 0.583008M9.9165 1.74967C9.9165 1.74967 9.9165 1.16634 10.2082 0.874674C10.4998 0.583008 11.0832 0.583008 11.0832 0.583008M9.9165 12.2497V12.833M9.9165 12.2497C9.9165 12.2497 9.9165 12.833 9.62484 13.1247C9.33317 13.4163 8.74984 13.4163 8.74984 13.4163M9.9165 12.2497C9.9165 12.2497 9.9165 12.833 10.2082 13.1247C10.4998 13.4163 11.0832 13.4163 11.0832 13.4163M9.9165 11.6663H4.08317C1.74984 11.6663 1.1665 11.083 1.1665 8.74967V5.24967C1.1665 2.91634 1.74984 2.33301 4.08317 2.33301H9.9165C12.2498 2.33301 12.8332 2.91634 12.8332 5.24967V8.74967C12.8332 11.083 12.2498 11.6663 9.9165 11.6663Z"
                                                            stroke="#0F1425" stroke-opacity="0.84"
                                                            stroke-linecap="round" stroke-linejoin="round" />
                                                      </svg>
                                                   </i> Rename</a>
                                             </li>
                                             <li>
                                                <a href="/settings/module/${selectedModuleId?c}/layout/${layout.id?c}" ;><i>
                                                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none"
                                                         xmlns="http://www.w3.org/2000/svg">
                                                         <path
                                                            d="M7.00033 3.38824C7.3225 5.17465 8.70912 6.52643 10.792 6.70766M7.9233 2.17744L1.93521 8.28496C1.70911 8.51689 1.4903 8.97372 1.44654 9.28999L1.17667 11.5671C1.08185 12.3894 1.69452 12.9517 2.54058 12.8111L4.88914 12.4246C5.21735 12.3684 5.67685 12.1364 5.90296 11.8975L11.891 5.78994C12.9267 4.73571 13.3935 3.53388 11.7816 2.06498C10.177 0.610142 8.959 1.1232 7.9233 2.17744Z"
                                                            stroke="#0F1425" stroke-opacity="0.84"
                                                            stroke-miterlimit="10" stroke-linecap="round"
                                                            stroke-linejoin="round" />
                                                      </svg>
                                                   </i>Edit
                                                   Form</a>
                                             </li>
                                             <li>
                                                <a href="#" class="clone-layout"><i>
                                                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none"
                                                         xmlns="http://www.w3.org/2000/svg">
                                                         <path
                                                            d="M9.9165 7.81699V9.56699C9.9165 11.9003 8.98317 12.8337 6.64984 12.8337H4.43317C2.09984 12.8337 1.1665 11.9003 1.1665 9.56699V7.35033C1.1665 5.01699 2.09984 4.08366 4.43317 4.08366H6.18317M9.9165 7.81699H8.04984C6.64984 7.81699 6.18317 7.35033 6.18317 5.95033V4.08366M9.9165 7.81699L6.18317 4.08366M6.7665 1.16699H9.09984M4.08317 2.91699C4.08317 1.94866 4.86484 1.16699 5.83317 1.16699H7.3615M12.8332 4.66699V8.27783C12.8332 9.18199 12.0982 9.91699 11.194 9.91699M12.8332 4.66699H11.0832C9.77067 4.66699 9.33317 4.22949 9.33317 2.91699V1.16699L12.8332 4.66699Z"
                                                            stroke="#0F1425" stroke-linecap="round"
                                                            stroke-linejoin="round" />
                                                      </svg>
                                                   </i>Clone Form</a>
                                             </li>
                                             <li
                                                oncLick="crm.module.layout.populateLayoutPermissions('${layout.id?c}','${layout.label!''}', '${layout.moduleId?c}')">
                                                <a href="#" class="layoutpermissionlclk"><i>
                                                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none"
                                                         xmlns="http://www.w3.org/2000/svg">
                                                         <path
                                                            d="M3.49984 5.83366V4.66699C3.49984 2.73616 4.08317 1.16699 6.99984 1.16699C9.9165 1.16699 10.4998 2.73616 10.4998 4.66699V5.83366M8.45817 9.33366C8.45817 10.1391 7.80525 10.792 6.99984 10.792C6.19442 10.792 5.5415 10.1391 5.5415 9.33366C5.5415 8.52824 6.19442 7.87533 6.99984 7.87533C7.80525 7.87533 8.45817 8.52824 8.45817 9.33366ZM9.9165 12.8337H4.08317C1.74984 12.8337 1.1665 12.2503 1.1665 9.91699V8.75033C1.1665 6.41699 1.74984 5.83366 4.08317 5.83366H9.9165C12.2498 5.83366 12.8332 6.41699 12.8332 8.75033V9.91699C12.8332 12.2503 12.2498 12.8337 9.9165 12.8337Z"
                                                            stroke="#0F1425" stroke-opacity="0.84"
                                                            stroke-linecap="round" stroke-linejoin="round" />
                                                      </svg>
                                                   </i>Set Permission</a>
                                             </li>
                                             <li>
                                                <a href="#" class="removeicon <#if userDetails.authorities?seq_contains('module_customization_delete')><#else>d-none</#if>"><i><svg width="16" height="17"
                                                         viewBox="0 0 18 20" fill="none"
                                                         xmlns="http://www.w3.org/2000/svg">
                                                         <path
                                                            d="M16.5 4.98307C13.725 4.70807 10.9333 4.56641 8.15 4.56641C6.5 4.56641 4.85 4.64974 3.2 4.81641L1.5 4.98307M6.08325 4.14199L6.26659 3.05033C6.39992 2.25866 6.49992 1.66699 7.90825 1.66699H10.0916C11.4999 1.66699 11.6083 2.29199 11.7333 3.05866L11.9166 4.14199M14.7084 7.61621L14.1667 16.0079C14.0751 17.3162 14.0001 18.3329 11.6751 18.3329H6.32508C4.00008 18.3329 3.92508 17.3162 3.83341 16.0079L3.29175 7.61621M7.6084 13.75H10.3834M6.91675 10.417H11.0834"
                                                            stroke="#0F1425" stroke-width="1.5" stroke-linecap="round"
                                                            stroke-linejoin="round"></path>
                                                      </svg></i>Delete Form</a>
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
      <div id="RenameLayoutName" style="background:rgba(15, 20, 37, 0.66);" class="zc-popup-outer zc-popup-center">
         <form action="#">
         <#--  <input type="hidden" name="${_csrf.parameterName}" value="${_csrf.token}" />  -->
            <div class="zc-popup-sidebar zc-sm-sidebar">
               <div class="zc-popup-top">
                  <div class="zc-popup-title">
                     <h2>Rename Form Name</h2>
                  </div>
               </div>
               <div class="zc-popup-form">
                  <div class="zc-form-fields">
                     <div class="row">
                        <div class="col-md-12">
                           <div class="rename-layout-div form-group upper-group not-mid">
                              <span class="form-title">Form Name</span>
                              <input class="form-control rename-text-box" type="text" value="Leads" />
                              <#-- <span id="rename-layout-label" class="error-msg show-or-hide">This label is already
                                 taken</span> -->
                                 <input class="layout-id-text-box" type="text" value="1" hidden />
                                 <input class="module-id-text-box" type="text" value="1" hidden />
                                 <span class="error-text error-rename-layout">
                                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none"
                                       xmlns="http://www.w3.org/2000/svg">
                                       <g clip-path="url(#clip0_4579_9870)">
                                          <path
                                             d="M5.14538 1.92961L0.910377 8.99961C0.823061 9.15083 0.77686 9.32226 0.776371 9.49687C0.775882 9.67148 0.821122 9.84318 0.90759 9.99488C0.994058 10.1466 1.11874 10.273 1.26923 10.3615C1.41972 10.4501 1.59078 10.4977 1.76538 10.4996H10.2354C10.41 10.4977 10.581 10.4501 10.7315 10.3615C10.882 10.273 11.0067 10.1466 11.0932 9.99488C11.1796 9.84318 11.2249 9.67148 11.2244 9.49687C11.2239 9.32226 11.1777 9.15083 11.0904 8.99961L6.85538 1.92961C6.76624 1.78267 6.64074 1.66117 6.49097 1.57686C6.34121 1.49254 6.17224 1.44824 6.00038 1.44824C5.82851 1.44824 5.65954 1.49254 5.50978 1.57686C5.36002 1.66117 5.23451 1.78267 5.14538 1.92961V1.92961Z"
                                             stroke="#FF8888" stroke-width="1.2" stroke-linecap="round"
                                             stroke-linejoin="round" />
                                          <path d="M6 4.5V6.5" stroke="#FF8888" stroke-width="1.2"
                                             stroke-linecap="round" stroke-linejoin="round" />
                                          <path d="M6 8V8.25" stroke="#FF8888" stroke-width="1.2" stroke-linecap="round"
                                             stroke-linejoin="round" />
                                       </g>
                                       <defs>
                                          <clipPath id="clip0_4579_9870">
                                             <rect width="12" height="12" fill="white" />
                                          </clipPath>
                                       </defs>
                                    </svg>
                                    <span class='error-msg-tag'>Form name already exists</span>
                                 </span>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
               <div class="zc-btn-row d-flex align-items-center">
                  <a href="javascript:void(0);" class="zc-close zc-btn zc-btn-border">Cancel</a>
                  <button type="button" oncLick="crm.module.layout.updateLayoutName()" class="zc-btn zc-btn-primary">Update</button>
               </div>
            </div>
         </form>
         <div class="">&nbsp;</div>
      </div>
      <div id="AddNewLayoutModel" style="background:rgba(15, 20, 37, 0.66);" class="zc-right-fixed-model zc-popup-outer">
         <form id = "CreateLayout" action="/settings/module/${selectedModuleId?c}/layout" method="post">
         <#--  <input type="hidden" name="${_csrf.parameterName}" value="${_csrf.token}" />  -->
            <div class="zc-popup-sidebar zc-sm-sidebar">
               <div class="zc-popup-top">
                  <div class="zc-popup-title">
                     <h2>Add New Form</h2>
                     <!-- <a href="javascript:void(0);">Edit Page Layout</a> -->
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
                              <span class="form-title">Form Name</span>
                              <input class="form-control" id="new-layout-name" type="text" value="" name="label">
                              <#-- <span id="layout-label-input" class="error-msg show-or-hide">Enter another
                                 name</span> -->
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
                                    <span class='error-msg-tag'>Form name already exists</span>
                                 </span>
                           </div>
                        </div>
                        <div class="col-md-12">
                           <div class="form-group upper-group form-comment">
                              <span class="form-title">Description</span>
                              <textarea class="form-control comment-group" rows="5" id="comment" name="description"
                                 value="Singh"></textarea>
                           </div>
                        </div>
                        <div class="col-md-12">
                           <span class="form-role">Role(s) you want to assign the form permission to.
                           </span>
                           <div class="roles-div form-group upper-group not-mid">
                              <span class="form-title">Click to Select Roles</span>
                              <select onchange="crm.module.layout.checkRoles()" id="selected-roles-new-layout" class="custom-new-select" name="sharedToRoles" multiple>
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
                           <div class="zc-wraning rolewarnings d-none ">
                              <i class="waricon"><img src="/images/Alert-Icons.svg" alt=""></i>
                              <div class="warlistwrap"><span>This will remove access to the old form and assign this form to selcted roles.</span>
                              </div>
                           </div>
                        </div>
                        <div class="col-md-12">
                           <span class="form-role">Clone a form</span>
                           <div class="clone-div form-group upper-group not-mid">
                              <span class="form-title">Select form to clone</span>
                              <select id="selected-layout-to-clone" class="custom-new-select" name="cloneLayoutId">
                                 <#list layoutsList as layout>
                                    <option value=${layout.id?c}>
                                       ${layout.label!''}
                                    </option>
                                 </#list>
                              </select>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
               <div class="zc-btn-row d-flex align-items-center">
                  <a href="javascript:void(0);" class="closepop zc-btn zc-btn-border">Cancel</a>
                  <button type="button" onclick="crm.module.layout.newLayoutValidator()" class="zc-btn zc-btn-primary">Save &
                     Continue</button>
               </div>
            </div>
         </form>
         <div class="">&nbsp;</div>
      </div>

<div id="FormPermissionMiddle" style="background:rgba(15, 20, 37, 0.66);" class="zc-right-fixed-model zc-deletereport zc-popup-outer zc-popup-center">
      <form action="#">
      <div class="zc-popup-sidebar zc-sm-sidebar">
         <div class="zc-popup-top">
            <div class="zc-popup-title">
               <h2 id="layout-label-set-permissions">Label</h2>
            </div>
         </div>
         <div class="zc-popup-form">
               <div class="zc-form-fields zc-role-mb">
                  <div class="row">
                     <div class="col-md-12">
                        <span class="form-role">Role(s) that should have access to the form.</span>
                        <div class="roles-div form-group upper-group assignformroles" style="margin-bottom: 1rem;"> <!--upsideopen-->
                           <select id="selected-roles-update-layout" class="custom-new-select" multiple>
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
                        <div class="zc-wraning rolewarnings" style="margin-bottom: 2rem;">
                           <i class="waricon"><img src="/images/Alert-Icons.svg" alt=""></i> <div class="warlistwrap"><span>This will remove access to the old form and assign this form to selected roles.</span>
                              <#--  <span><b>Administrator -</b> already assigned “Standard Form”</span>  -->
                           </div>
                        </div>
                           <input class="layout-id-text-box" type="text" value="1" hidden />
                           <input class="module-id-text-box" type="text" value="1" hidden />
                     </div>
                  </div>
               </div>
         </div>
         <div class="zc-btn-row d-flex align-items-center">
            <a href="javascript:void(0);" class="zc-popup-close zc-btn zc-btn-border">Cancel</a>
            <button onclick="crm.module.layout.updateLayoutPermissions()" type="button" class="zc-btn zc-btn-primary">Update</button>
         </div>
      </div>
   </form>
      <div class="">&nbsp;</div>
</div>
      <div id="LayoutPermissionLead" style="background:rgba(15, 20, 37, 0.66);" class="zc-popup-outer zc-popup-center">
         <form action="#">
            <div class="zc-popup-sidebar zc-sm-sidebar">
               <div class="zc-popup-top">
                  <div class="zc-popup-title">
                     <h2 id="layout-label-set-permissions">Label</h2>
                  </div>
               </div>
               <div class="zc-popup-form">
                  <div class="zc-form-fields">
                     <div class="row">
                        <div class="col-md-12">
                           <span class="form-role">Role(s) that should have access to the module.
                           </span>
                           <div class="roles-div form-group upper-group assignformroles">
                              <span class="form-title">Click to Select Roles</span>
                              <select id="selected-roles-update-layout" class="custom-new-select" multiple>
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
                           <input class="layout-id-text-box" type="text" value="1" hidden />
                           <input class="module-id-text-box" type="text" value="1" hidden />
                        </div>
                        <div class="zc-btn-row d-flex align-items-center">
                           <a href="javascript:void(0);" class="closepop zc-close zc-btn zc-btn-border">Cancel</a>
                           <button onclick="crm.module.layout.updateLayoutPermissions()" type="button" class="zc-btn zc-btn-primary">
                              Update
                           </button>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </form>
         <div class="">&nbsp;</div>
      </div>
      <script>
      var selectedModuleId = ${selectedModuleId?c}
      </script>
   </@mainFrame>
   <script type="text/javascript" src="/js/crm/layoutList.js"></script>

<div id="AlertModel" style="background:rgba(15, 20, 37, 0.66);" class="zc-right-fixed-model zc-popup-outer zc-deletereport zc-popup-center">
   <form action="#">
      <div class="zc-popup-sidebar zc-sm-sidebar">
         <div class="zc-popup-top">
            <div class="zc-popup-title">
               <h2>Alert</h2>
            </div>
            <div class="zc-popup-close">
               <a href="#" class="zc-close"><i class="zc-icon-03"></i></a>
            </div>
         </div>
         <div class="zc-popup-form">
            <div class="zc-form-fields">
               <div class="row">
                  <div class="col-md-12">
                     <p class="report-wrap">Assigned users will not be able to view/edit information. Do you want to assign a different form?</p>
                  </div>
               </div>
            </div>
         </div>
         <div class="zc-btn-row d-flex align-items-center">
            <a href="javascript:void(0);" class="closepop zc-btn zc-btn-border">No</a>
            <button type="button" class="zc-btn zc-btn-primary assignnewclick" onclick='crm.module.layout.openAssignNewLayoutToRole(${selectedModuleId?c})'>Yes</button>
         </div>
      </div>
   </form>
   <div class="">&nbsp;</div>
</div>

<div id="AssignNewFormModel" style="background:rgba(15, 20, 37, 0.66);" class="zc-right-fixed-model zc-deletereport zc-popup-outer zc-popup-center">
   <form action="#">
      <div class="zc-popup-sidebar zc-sm-sidebar">
         <div class="zc-popup-top">
            <div class="zc-popup-title">
               <h2>Assign another active form</h2>
            </div>
         </div>
         <div class="zc-popup-form">
            <div class="zc-form-fields zc-role-mb">
               <div class="row">
                  <div class="col-md-12">
                     <div class="form-group upper-group not-mid">
                        <span class="form-title">Select Form</span>
                        <select class="custom-new-select-2">
                        </select>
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
                           <span class='error-msg-tag'>Please select atleast one role</span>
                        </span>
                     </div>
                  </div>
               </div>
            </div>
         </div>
         <div class="zc-btn-row d-flex align-items-center">
            <a href="javascript:void(0);" class="zc-btn zc-btn-border closepop">Cancel</a>
            <button type="button" class="zc-btn zc-btn-primary assignsuccess">Assign Form</button>
         </div>
      </div>
   </form>
   <div class="">&nbsp;</div>
</div>