<#include "/main.ftl">
<@mainFrame title="Layouts">
<main class="wrapper-outer crm-main-wrapper zc-responsive-pages">
   <div class="main-inner zc-standard-main">
      <form action="javascript:void(0);">
         <div class="zc-pipelinetop zc-standard-layout">
            <div class="zc-pipeline">
               <div class="pipeline-left">
                  <div class="pipeline-title">
                     <a href="<#if url?starts_with('/settings')>/settings/module/${selectedModuleId?c}/layouts<#elseif url?starts_with('/templates')>/templates/${templateId?c}/modules</#if>" class="backbtn"><i
                        class="zc-icon-22"></i></a>
                     <h2 id='layout-label'>
                        ${(pageLayoutData.layout.label)!"Standard Layout"}
                     </h2>
                     <span class="zc-defaulttag">
                     ${selectedModuleLabel!"Module"}
                     </span>
                     <#if !url?starts_with('/templates')>
                     <div class="vectortooltiphover">
                     <#--  <div class="vectortooltiphover <#if userDetails.authorities?seq_contains('module_customization_edit') ><#else>d-none</#if>">  -->
                        <a href="javascript:void(0)" class="zc-hover-icon editlayoutclk">
                        <i>
                        <img src="/images/editicon.svg" alt="editicon.svg">
                        </i>
                        </a>
                        <span class="vector-tootip">Edit</span>
                     </div>
                     </#if>
                  </div>
               </div>
               <div class="pipeline-right">
                  <ul class="d-flex">
                     <li>
                        <a href="javascript:void(0);" class="zc-btn zc-btn-border preview-click">
                        <i class="zc-icon-01"></i> Preview</a>
                     </li>
                  </ul>
               </div>
            </div>
         </div>
         <div class="zc-standard-outer">
            <div class="zc-standard-inner">
               <div id="field-clonable" class="standard-filed-input dote-icon" style="display:none">
                  <i class="dotsgroup">
                  <img src="/images/groupdot.svg" alt="groupdot.svg">
                  </i>
                  <i class="main-field-icon standard-filed-img">
                  <img src="/images/fieldIcons/single-line.svg" alt="single_line.svg">
                  </i>
                  <input type="text" value="New Field" data="0" data-type="single_line"
                     class="form-control field-label" disabled>
                  <span class="non-removable" style='display:none'>Non-removable</span>
                  <div class="zc-standard-leftauto">
                     <div class="vectortooltiphover standard-filed-img custom-searchable-img" style='display:none'>
                        <a href="javascript:void(0)" class="zc-hover-icon zc-tooltip-trigger"
                           data-tooltip="Searchable">
                        <i>
                        <img src="/images/searchable.svg" alt="timer123.svg">
                        </i>
                        </a>
                     </div>
                     <div class="vectortooltiphover standard-filed-img custom-unique-img" style='display:none'>
                        <a href="javascript:void(0)" class="zc-hover-icon zc-tooltip-trigger"
                           data-tooltip="unique">
                        <i>
                        <img src="/images/markuniq.svg" alt="timer1.svg">
                        </i>
                        </a>
                     </div>
                     <div class="standard-filed-dot dropdownsubmenu">
                     <#--  <div class="standard-filed-dot dropdownsubmenu <#if userDetails.authorities?seq_contains('module_customization_edit') ><#else>d-none</#if>">  -->
                        <a href="javascript:void(0)" class="zc-hover-icon">
                        <i>
                        <img src="/images/threedot.svg" alt="threedot.svg">
                        </i>
                        </a>
                        <div class="btnsubmenu">
                           <ul class="btncheckul t">
                              <li>
                                 <div class="zc-checkboxwrap">
                                    <div class="md-checkbox mandatory-checkbox-div">
                                       <input id="checkbox12" class="zc-mandatory" type="checkbox">
                                       <label for="checkbox12">Mark as Mandatory</label>
                                    </div>
                                 </div>
                              </li>
                              <li>
                                 <div class="zc-checkboxwrap">
                                    <div class="md-checkbox unique-checkbox-div">
                                       <input id="checkbox13" class="unique-checkbox" type="checkbox">
                                       <label for="checkbox13">Mark as Unique</label>
                                    </div>
                                 </div>
                              </li>
                              <li>
                                 <div class="zc-checkboxwrap">
                                    <div class="md-checkbox search-checkbox-div">
                                       <input id="checkbox14" class="search-checkbox" type="checkbox">
                                       <label for="checkbox14">Mark as Searchable</label>
                                    </div>
                                 </div>
                              </li>
                              <li>
                              </li>
                           </ul>
                           <ul>
                              <li>
                                 <a href="javascript:void(0);" class="editpropertiesclick1">
                                    <i>
                                       <svg width="14" height="14" viewBox="0 0 14 14" fill="none"
                                          xmlns="http://www.w3.org/2000/svg">
                                          <path
                                             d="M7.00033 3.38824C7.3225 5.17465 8.70912 6.52643 10.792 6.70766M7.9233 2.17744L1.93521 8.28496C1.70911 8.51689 1.4903 8.97372 1.44654 9.28999L1.17667 11.5671C1.08185 12.3894 1.69452 12.9517 2.54058 12.8111L4.88914 12.4246C5.21735 12.3684 5.67685 12.1364 5.90296 11.8975L11.891 5.78994C12.9267 4.73571 13.3935 3.53388 11.7816 2.06498C10.177 0.610142 8.959 1.1232 7.9233 2.17744Z"
                                             stroke="#0F1425" stroke-opacity="0.84" stroke-miterlimit="10"
                                             stroke-linecap="round" stroke-linejoin="round"></path>
                                       </svg>
                                    </i>
                                    Edit Properties
                                 </a>
                              </li>
                              <#if !url?starts_with('/templates')>
                              <li>
                                 <a href="javascript:void(0);" class="setpremissionclick">
                                    <i>
                                       <svg width="14" height="14" viewBox="0 0 14 14" fill="none"
                                          xmlns="http://www.w3.org/2000/svg">
                                          <path
                                             d="M3.49984 5.83366V4.66699C3.49984 2.73616 4.08317 1.16699 6.99984 1.16699C9.9165 1.16699 10.4998 2.73616 10.4998 4.66699V5.83366M8.45817 9.33366C8.45817 10.1391 7.80525 10.792 6.99984 10.792C6.19442 10.792 5.5415 10.1391 5.5415 9.33366C5.5415 8.52824 6.19442 7.87533 6.99984 7.87533C7.80525 7.87533 8.45817 8.52824 8.45817 9.33366ZM9.9165 12.8337H4.08317C1.74984 12.8337 1.1665 12.2503 1.1665 9.91699V8.75033C1.1665 6.41699 1.74984 5.83366 4.08317 5.83366H9.9165C12.2498 5.83366 12.8332 6.41699 12.8332 8.75033V9.91699C12.8332 12.2503 12.2498 12.8337 9.9165 12.8337Z"
                                             stroke="#0F1425" stroke-opacity="0.84" stroke-linecap="round"
                                             stroke-linejoin="round">
                                          </path>
                                       </svg>
                                    </i>
                                    Set Permission
                                 </a>
                              </li>
                              </#if>
                              <li class="delete delete-field">
                              <#--  <li class="delete delete-field <#if userDetails.authorities?seq_contains('module_customization_delete') ><#else>d-none</#if>">  -->
                                 <a href="javascript:void(0);">
                                    <i>
                                       <svg width="16" height="17" viewBox="0 0 18 20"
                                          fill="none" xmlns="http://www.w3.org/2000/svg">
                                          <path
                                             d="M16.5 4.98307C13.725 4.70807 10.9333 4.56641 8.15 4.56641C6.5 4.56641 4.85 4.64974 3.2 4.81641L1.5 4.98307M6.08325 4.14199L6.26659 3.05033C6.39992 2.25866 6.49992 1.66699 7.90825 1.66699H10.0916C11.4999 1.66699 11.6083 2.29199 11.7333 3.05866L11.9166 4.14199M14.7084 7.61621L14.1667 16.0079C14.0751 17.3162 14.0001 18.3329 11.6751 18.3329H6.32508C4.00008 18.3329 3.92508 17.3162 3.83341 16.0079L3.29175 7.61621M7.6084 13.75H10.3834M6.91675 10.417H11.0834"
                                             stroke="#0F1425" stroke-width="1.5" stroke-linecap="round"
                                             stroke-linejoin="round">
                                          </path>
                                       </svg>
                                    </i>
                                    Remove Field
                                 </a>
                              </li>
                           </ul>
                        </div>
                     </div>
                  </div>
               </div>
               <div class="zc-standard-form drag-section">
                  <#-- <#if pageLayoutData.layout.sections?size==0> -->
                  <div id="no-section-found" class="zc-standard-dottedbox d-none">
                     <div class="zc-standard-top">
                        <div class="zc-standard-left">
                           <h2 class='section-not-found-label'>Please add a section.</h2>
                        </div>
                     </div>
                  </div>
                  <#-- </#if> -->
                  <#list pageLayoutData.layout.sections as section>
                  <div class="zc-standard-dottedbox">
                     <div class="zc-standard-top">
                        <div class="zc-standard-left">
                           <h2 data-module-id=${section.moduleId!-1} class='section-label' data-id='${section.id?c}' data-module-section-id=${section.moduleId!-1} is-module-section=<#if section.moduleId??>"true"<#else>"false"</#if> data-field-pos-altered = 'false'>
                           ${section.label}
                           </h2>
                           <#if section.moduleId??><span class="zc-defaulttag">
                           <#list modulesList as module>
                           <#if module.id==section.moduleId>
                           ${module.label}
                           </#if>
                           </#list>
                           </span>
                           </#if>
                           <a href="javascript:void(0);" class="zc-btn zc-btn-border  rename-click">
                           <#--  <a href="javascript:void(0);" class="zc-btn zc-btn-border  rename-click <#if userDetails.authorities?seq_contains('module_customization_edit') ><#else>d-none</#if>">  -->
                              <svg width="14" height="14" viewBox="0 0 14 14" fill="none"
                                 xmlns="http://www.w3.org/2000/svg">
                                 <path
                                    d="M7.92305 2.17841L1.93497 8.28594C1.70886 8.51787 1.49005 8.9747 1.44629 9.29097L1.17643 11.5681C1.08161 12.3904 1.69428 12.9527 2.54034 12.8121L4.8889 12.4256C5.21711 12.3693 5.67661 12.1374 5.90271 11.8984L11.8908 5.79092C12.9265 4.73668 13.3933 3.53486 11.7814 2.06596C10.1768 0.611119 8.95875 1.12418 7.92305 2.17841Z"
                                    stroke="#0F1425" stroke-miterlimit="10" stroke-linecap="round"
                                    stroke-linejoin="round" />
                                 <path d="M7 3.38965C7.32217 5.17606 8.70879 6.52784 10.7917 6.70907"
                                    stroke="#0F1425" stroke-miterlimit="10" stroke-linecap="round"
                                    stroke-linejoin="round" />
                              </svg>
                              Edit
                           </a>
                        </div>
                        <div class="zc-standard-right vectortooltiphover">
                        <#--  <div class="zc-standard-right vectortooltiphover <#if userDetails.authorities?seq_contains('module_customization_delete')><#else>d-none</#if>">  -->
                           <a href="javascript:void(0);" class="zc-btn zc-btn-border zc-btn-delete">
                              <svg width="16" height="16" viewBox="0 0 16 16" fill="none"
                                 xmlns="http://www.w3.org/2000/svg">
                                 <path
                                    d="M14 3.98634C11.78 3.76634 9.54667 3.65301 7.32 3.65301C6 3.65301 4.68 3.71967 3.36 3.85301L2 3.98634M5.66667 3.31301L5.81333 2.43967C5.92 1.80634 6 1.33301 7.12667 1.33301H8.87333C10 1.33301 10.0867 1.83301 10.1867 2.44634L10.3333 3.31301M12.5667 6.09301L12.1333 12.8063C12.06 13.853 12 14.6663 10.14 14.6663H5.86C4 14.6663 3.94 13.853 3.86667 12.8063L3.43333 6.09301M6.88667 10.9997H9.10667M6.33333 8.33301H9.66667"
                                    stroke="#0F1425" stroke-opacity="0.66" stroke-linecap="round"
                                    stroke-linejoin="round" />
                              </svg>
                              Delete Section
                           </a>
                           <span class="vector-tootip">This section cannot be deleted
                           <br>as it contains mandatory fields.
                           </span>
                        </div>
                     </div>
                     <div class="zc-standard-boxfiled field-drop">
                        <div class="zc-standard-filed">
                           <ul class="<#if !section.moduleId??>drag-list</#if> field-panel">
                              <#list section.fields as field>
                              <#if (field.position) % 2!=0>
                              <li class="<#if section.moduleId??>zc-disabled</#if>">
                                 <@fieldInputBox field />
                              </li>
                              </#if>
                              </#list>
                           </ul>
                        </div>
                        <div class="zc-standard-filed">
                           <ul class="<#if !section.moduleId??>drag-list</#if> field-panel">
                              <#list section.fields as field>
                              <#if (field.position) % 2==0>
                              <li class="<#if section.moduleId??>zc-disabled</#if>">
                                 <@fieldInputBox field />
                              </li>
                              </#if>
                              </#list>
                           </ul>
                        </div>
                     </div>
                  </div>
                  </#list>
               </div>
            </div>
         </div>
         <div class="zc-standard-dottedbox" id="clonable-section" hidden>
            <div class="zc-standard-top">
               <div class="zc-standard-left">
                  <h2 class='section-label' data-module-section-id='-1' is-module-section="false" data-id='0' data-field-pos-altered='true'>New Section</h2>
                  <a href="javascript:void(0);" class="zc-btn zc-btn-border rename-click">
                  <#--  <a href="javascript:void(0);" class="zc-btn zc-btn-border rename-click <#if userDetails.authorities?seq_contains('module_customization_edit')><#else>d-none</#if>">  -->
                     <svg width="14" height="14" viewBox="0 0 14 14" fill="none"
                        xmlns="http://www.w3.org/2000/svg">
                        <path
                           d="M7.92305 2.17841L1.93497 8.28594C1.70886 8.51787 1.49005 8.9747 1.44629 9.29097L1.17643 11.5681C1.08161 12.3904 1.69428 12.9527 2.54034 12.8121L4.8889 12.4256C5.21711 12.3693 5.67661 12.1374 5.90271 11.8984L11.8908 5.79092C12.9265 4.73668 13.3933 3.53486 11.7814 2.06596C10.1768 0.611119 8.95875 1.12418 7.92305 2.17841Z"
                           stroke="#0F1425" stroke-miterlimit="10" stroke-linecap="round"
                           stroke-linejoin="round" />
                        <path d="M7 3.38965C7.32217 5.17606 8.70879 6.52784 10.7917 6.70907"
                           stroke="#0F1425" stroke-miterlimit="10" stroke-linecap="round"
                           stroke-linejoin="round" />
                     </svg>
                     Edit1
                  </a>
               </div>
               <div class="zc-standard-right vectortooltiphover">
               <#--  <div class="zc-standard-right vectortooltiphover <#if userDetails.authorities?seq_contains('module_customization_delete')><#else>d-none</#if>">  -->
                  <a href="javascript:void(0);" class="zc-btn zc-btn-border zc-btn-delete">
                     <svg width="16" height="16" viewBox="0 0 16 16" fill="none"
                        xmlns="http://www.w3.org/2000/svg">
                        <path
                           d="M14 3.98634C11.78 3.76634 9.54667 3.65301 7.32 3.65301C6 3.65301 4.68 3.71967 3.36 3.85301L2 3.98634M5.66667 3.31301L5.81333 2.43967C5.92 1.80634 6 1.33301 7.12667 1.33301H8.87333C10 1.33301 10.0867 1.83301 10.1867 2.44634L10.3333 3.31301M12.5667 6.09301L12.1333 12.8063C12.06 13.853 12 14.6663 10.14 14.6663H5.86C4 14.6663 3.94 13.853 3.86667 12.8063L3.43333 6.09301M6.88667 10.9997H9.10667M6.33333 8.33301H9.66667"
                           stroke="#0F1425" stroke-opacity="0.66" stroke-linecap="round"
                           stroke-linejoin="round" />
                     </svg>
                     Delete Section 
                  </a>
                  <span class="vector-tootip">This section cannot be deleted
                  <br>as it contains mandatory fields.</span>
               </div>
            </div>
            <div class="zc-standard-boxfiled">
               <div class="zc-standard-filed">
                  <ul class="drag-list field-panel">
                  </ul>
               </div>
               <div class="zc-standard-filed">
                  <ul class="drag-list field-panel">
                  </ul>
               </div>
            </div>
         </div>
         <div class="zc-btn-group d-flex align-items-center">
            <a href="/settings/module/${(selectedModuleId!0)?c}/layouts" class="zc-btn zc-btn-border cancel-btn">Cancel</a>
            <button type="submit" class="zc-btn zc-btn-primary save-btn"> Save</button>
            <#--  <button type="submit" class="zc-btn zc-btn-primary save-btn <#if userDetails.authorities?seq_contains('module_customization_edit')><#else>disabled</#if>"> Save</button>  -->
         </div>
      </form>
      <#include "/module/fieldSidePanel.ftl">
   </div>
</main>
<!-- Rename section name -->
<div id="RenameSectionModel" class="zc-right-fixed-model zc-popup-outer overlay-custom-class">
<#--  <div id="RenameSectionModel" class="zc-right-fixed-model zc-popup-outer overlay-custom-class <#if userDetails.authorities?seq_contains('module_customization_edit')><#else>d-none</#if>">  -->
   <form action="javascript:void(0);">
      <div class="zc-popup-sidebar zc-sm-sidebar">
         <div class="zc-popup-top">
            <div class="zc-popup-title">
               <h2>Edit Section</h2>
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
                     <div class="form-group upper-group not-mid" id="section-rename-div">
                        <span class="form-title">Section Name</span>
                        <input class="form-control section-heading" type="text" value="Lead Information">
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
                           The typed value is invalid
                        </span>
                     </div>
                  </div>
                  <div class="col-md-12">
                     <div class="zc-checkbox allowcheckclk checkboxwithicon">
                        <div class="md-checkbox ">
                           <input id="ame-8"  type="checkbox">
                           <label for="ame-8">
                              <span class="iconpanel"> <img src="/images/allowmultiple.svg"
                                 alt=""></span> 
                              <small class="largetext">
                                 Allow Multiple Entries 
                                 <span
                                    class="infopt infocricleouter vectortooltiphover">
                                    <span class="infocricle">
                                       <svg width="2" height="8" viewBox="0 0 2 8" fill="none"
                                          xmlns="http://www.w3.org/2000/svg">
                                          <path
                                             d="M1.00062 1.72008C0.753958 1.72008 0.547292 1.64341 0.380625 1.49008C0.220625 1.33008 0.140625 1.13341 0.140625 0.900078C0.140625 0.666745 0.220625 0.473412 0.380625 0.320078C0.547292 0.160078 0.753958 0.0800781 1.00062 0.0800781C1.24729 0.0800781 1.45062 0.160078 1.61063 0.320078C1.77729 0.473412 1.86063 0.666745 1.86063 0.900078C1.86063 1.13341 1.77729 1.33008 1.61063 1.49008C1.45062 1.64341 1.24729 1.72008 1.00062 1.72008ZM1.69063 2.38008V7.92008H0.290625V2.38008H1.69063Z"
                                             fill="#0F1425" fill-opacity="0.84"></path>
                                       </svg>
                                    </span>
                                    <span class="vector-tootip">
                                    Configure how many maximum records can be added while filling the form.
                                    Multiple records can be added using the "<a href="#">Add More</a>"
                                    button. And If multiple entries are allowed then 'Mark as unique' for all the fields added in the section will be disabled
                                    </span>
                                 </span>
                              </small>
                              <span>Allow adding multiple records for this field.</span>
                           </label>
                           <div class="entriesallowedpt d-none">
                              <div class="form-group upper-group not-mid">
                                 <span class="form-title">No. of Entries Allowed</span>
                                 <input class="form-control" type="text" value="">
                              </div>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </div>
         <div class="zc-btn-row d-flex align-items-center">
            <a href="javascript:void(0);" class="closepop zc-btn zc-btn-border">Cancel</a>
            <button type="submit" class="zc-btn zc-btn-primary"> Update</button>
         </div>
      </div>
   </form>
   <div class="">&nbsp;</div>
</div>
<#include "/module/addModuleSection.ftl">
<#include "/module/renameModuleSection.ftl">
<!-- Add new section -->
<div id="newSectionModel" class="zc-right-fixed-model zc-popup-outer overlay-custom-class">
<form action="javascript:void(0);">
<div class="zc-popup-sidebar zc-sm-sidebar">
<div class="zc-popup-top">
   <div class="zc-popup-title">
      <h2>New Section Name</h2>
   </div>
   <div class="zc-popup-close">
      <a href="javascript:void(0);" class="zc-close"><i class="zc-icon-03"></i></a>
   </div>
</div>
<div class="zc-popup-form">
<div class="zc-form-fields">
   <div class="row">
      <div class="col-md-12">
         <div class="form-group upper-group not-mid">
            <span class="form-title">Section Name</span>
            <input class="form-control" type="text" value="">
            <span class="error-text" style="display:none">
               <svg width="12" height="12" viewBox="0 0 12 12" fill="none"
                  xmlns="http://www.w3.org/2000/svg">
                  <g clip-path="url(#clip0_4579_9870)">
                     <path
                        d="M5.14538 1.92961L0.910377 8.99961C0.823061 9.15083 0.77686 9.32226 0.776371 9.49687C0.775882 9.67148 0.821122 9.84318 0.90759 9.99488C0.994058 10.1466 1.11874 10.273 1.26923 10.3615C1.41972 10.4501 1.59078 10.4977 1.76538 10.4996H10.2354C10.41 10.4977 10.581 10.4501 10.7315 10.3615C10.882 10.273 11.0067 10.1466 11.0932 9.99488C11.1796 9.84318 11.2249 9.67148 11.2244 9.49687C11.2239 9.32226 11.1777 9.15083 11.0904 8.99961L6.85538 1.92961C6.76624 1.78267 6.64074 1.66117 6.49097 1.57686C6.34121 1.49254 6.17224 1.44824 6.00038 1.44824C5.82851 1.44824 5.65954 1.49254 5.50978 1.57686C5.36002 1.66117 5.23451 1.78267 5.14538 1.92961V1.92961Z"
                        stroke="#FF8888" stroke-width="1.2" stroke-linecap="round"
                        stroke-linejoin="round" />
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
               The typed value is invalid
            </span>
         </div>
      </div>
      <div class="col-md-12">
         <div class="zc-checkbox allowcheckclk checkboxwithicon">
            <div class="md-checkbox ">
               <input id="ame-7" class="section-array-option" type="checkbox">
               <label for="ame-7">
                  <span class="iconpanel"> <img src="/images/allowmultiple.svg"
                     alt=""></span> 
                  <small class="largetext">
                     Allow Multiple Entries 
                     <span
                        class="infopt infocricleouter vectortooltiphover">
                        <span class="infocricle">
                           <svg width="2" height="8" viewBox="0 0 2 8" fill="none"
                              xmlns="http://www.w3.org/2000/svg">
                              <path
                                 d="M1.00062 1.72008C0.753958 1.72008 0.547292 1.64341 0.380625 1.49008C0.220625 1.33008 0.140625 1.13341 0.140625 0.900078C0.140625 0.666745 0.220625 0.473412 0.380625 0.320078C0.547292 0.160078 0.753958 0.0800781 1.00062 0.0800781C1.24729 0.0800781 1.45062 0.160078 1.61063 0.320078C1.77729 0.473412 1.86063 0.666745 1.86063 0.900078C1.86063 1.13341 1.77729 1.33008 1.61063 1.49008C1.45062 1.64341 1.24729 1.72008 1.00062 1.72008ZM1.69063 2.38008V7.92008H0.290625V2.38008H1.69063Z"
                                 fill="#0F1425" fill-opacity="0.84"></path>
                           </svg>
                        </span>
                        <span class="vector-tootip">
                        Configure how many maximum records can be added while filling the form.
                        Multiple records can be added using the "<a href="#">Add More</a>" button. And If multiple entries are allowed then 'Mark as unique' for all
                        the fields added in the section will be disabled
                        </span>
                     </span>
                  </small>
                  <span>Allow adding multiple records for this field.</span>
               </label>
               <div class="entriesallowedpt d-none">
                  <div class="form-group upper-group not-mid">
                     <span class="form-title">No. of Entries Allowed</span>
                     <input class="form-control" type="text" value="2">
                     <span class="error-text invalid-max-entries d-none">Invalid max entries </span>
                  </div>
               </div>
            </div>
         </div>
         <div class="zc-btn-row d-flex align-items-center">
            <a href="javascript:void(0);" class="closepop zc-btn zc-btn-border">Cancel</a>
            <button type="button" class="zc-btn zc-btn-primary add-section-btn"> Add</button>
            <#--  <button type="button" class="zc-btn zc-btn-primary add-section-btn <#if userDetails.authorities?seq_contains('module_customization_edit')><#else>disabled</#if>"> Add</button>  -->
         </div>
      </div>
   </div>
</div>
<#include "editLayout.ftl">
<#include "/module/editPropertyPopup.ftl">
<#include "/module/fieldSetPermissions.ftl">
<#include "/module/layoutPreview.ftl">
<#macro fieldInputBox field>
<#if field.fieldConf??>
<#assign fieldType=field.fieldConf.type>
<#assign iconName=getFieldIconName(fieldType, field.isMandatory!false)>
<div class="standard-filed-input dote-icon <#if field.isMandatory?? && field.isMandatory>standard-filed-non</#if>">
   <i class="dotsgroup"> <img src="/images/groupdot.svg" alt="groupdot.svg"></i>
   <i class="standard-filed-img"><img src="/images/fieldIcons/${iconName}.svg" alt="${iconName}.svg"></i>
   <input type="text" value="${field.label}" data="${field.id?c}" data-type="${fieldType}" class="form-control field-label" disabled>
   <span class="non-removable" style='display:<#if field.isMandatory?? && field.isMandatory>block <#else> none</#if>'>Non-removable</span>
   <div class="zc-standard-leftauto">
      <div class="vectortooltiphover " style='display:<#if field.isSearchable?? && field.isSearchable>block <#else> none</#if>'>
         <a href="javascript:void(0)" class="zc-hover-icon zc-tooltip-trigger" data-tooltip="Searchable">
         <i>
         <img src="/images/searchable.svg" alt="timer2.svg">
         </i>
         </a>
         <!-- <span class="vector-tootip">Show in Quick-Add</span> -->
      </div>
      <div class="vectortooltiphover custom-unique-img" style='display:<#if field.isUnique?? && field.isUnique>block <#else> none</#if>'>
         <a href="javascript:void(0)" class="zc-hover-icon zc-tooltip-trigger" data-tooltip="Unique">
         <i>
         <img src="/images/markuniq.svg" class="custom-unique-img" alt="timer5.svg">
         </i>
         </a>
         <!-- <span class="vector-tootip">Show in Quick-Add</span> -->
      </div>
      <div class="standard-filed-dot dropdownsubmenu">
      <#--  <div class="standard-filed-dot dropdownsubmenu <#if userDetails.authorities?seq_contains('module_customization_edit')><#else>d-none</#if>">  -->
         <a href="javascript:void(0)" class="zc-hover-icon">
         <i>
         <img src="/images/threedot.svg" alt="threedot.svg">
         </i>
         </a>
         <div class="btnsubmenu">
            <ul class="btncheckul editFieldOptions">
               <li>
                  <div class="zc-checkboxwrap">
                     <div class="md-checkbox mandatory-checkbox-div">
                        <input id="checkbox12-${field.id?c}" class="zc-mandatory" type="checkbox" <#if field.isMandatory?? && field.isMandatory>checked
                        </#if>>
                        <label for="checkbox12-${field.id?c}">Mark as Mandatory</label>
                     </div>
                  </div>
               </li>
               <#if fieldType=='single_line' || fieldType=='email' || fieldType=='mobile' || fieldType=='url' || fieldType=='integer'>
               <li class="d-none <#if (field.fieldConf.isMultipleEntriesAllowed())?c == 'true'>zc-disabled</#if> <#if field.isUnique??>zc-disabled</#if> ">
                  <div class="zc-checkboxwrap">
                     <div class="md-checkbox unique-checkbox-div">
                        <input id="checkbox13-${field.id?c}" class="unique-checkbox" type="checkbox" <#if field.isUnique?? && field.isUnique>checked disabled<#else>disabled</#if> <#if (field.fieldConf.isMultipleEntriesAllowed())?c == 'true'>disabled</#if>  />
                        <label for="checkbox13-${field.id?c}">Mark as Unique</label>
                     </div>
                  </div>
               </li>
               </#if>
               <#--  <#if fieldType=='single_line' || fieldType=='email' || fieldType=='mobile' || fieldType=='url'>  -->
               <li class="d-none <#if field.isSearchable??>zc-disabled</#if>">
                  <div class="zc-checkboxwrap">
                     <div class="md-checkbox search-checkbox-div">
                        <input id="checkbox14-${field.id?c}" class="zc-searchable" type="checkbox" <#if field.isSearchable?? && field.isSearchable>checked disabled<#else>
                        disabled
                        </#if>>
                        <label for="checkbox14-${field.id?c}">Mark as Searchable</label>
                     </div>
                  </div>
               </li>
               <#--  </#if>  -->
            </ul>
            <ul>
               <li>
                  <a href="javascript:void(0);" class="editpropertiesclick1">
                     <i>
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                           <path
                              d="M7.00033 3.38824C7.3225 5.17465 8.70912 6.52643 10.792 6.70766M7.9233 2.17744L1.93521 8.28496C1.70911 8.51689 1.4903 8.97372 1.44654 9.28999L1.17667 11.5671C1.08185 12.3894 1.69452 12.9517 2.54058 12.8111L4.88914 12.4246C5.21735 12.3684 5.67685 12.1364 5.90296 11.8975L11.891 5.78994C12.9267 4.73571 13.3935 3.53388 11.7816 2.06498C10.177 0.610142 8.959 1.1232 7.9233 2.17744Z"
                              stroke="#0F1425" stroke-opacity="0.84" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
                        </svg>
                     </i>
                     Edit Properties
                  </a>
               </li>
               <#if !url?starts_with('/templates')>
               <li>
                  <a href="javascript:void(0);" class="setpremissionclick">
                     <i>
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                           <path
                              d="M3.49984 5.83366V4.66699C3.49984 2.73616 4.08317 1.16699 6.99984 1.16699C9.9165 1.16699 10.4998 2.73616 10.4998 4.66699V5.83366M8.45817 9.33366C8.45817 10.1391 7.80525 10.792 6.99984 10.792C6.19442 10.792 5.5415 10.1391 5.5415 9.33366C5.5415 8.52824 6.19442 7.87533 6.99984 7.87533C7.80525 7.87533 8.45817 8.52824 8.45817 9.33366ZM9.9165 12.8337H4.08317C1.74984 12.8337 1.1665 12.2503 1.1665 9.91699V8.75033C1.1665 6.41699 1.74984 5.83366 4.08317 5.83366H9.9165C12.2498 5.83366 12.8332 6.41699 12.8332 8.75033V9.91699C12.8332 12.2503 12.2498 12.8337 9.9165 12.8337Z"
                              stroke="#0F1425" stroke-opacity="0.84" stroke-linecap="round" stroke-linejoin="round">
                           </path>
                        </svg>
                     </i>
                     Set Permission
                  </a>
               </li>
               </#if>
               <li class="delete delete-field <#if field.isMandatory?? && field.isMandatory>delete-disabled</#if>">
               <#--  <li class="delete delete-field <#if field.isMandatory?? && field.isMandatory>delete-disabled</#if> <#if userDetails.authorities?seq_contains('module_customization_delete') ><#else>d-none</#if>">  -->
                  <a href="javascript:void(0);">
                     <i>
                        <svg width="16" height="17" viewBox="0 0 18 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                           <path
                              d="M16.5 4.98307C13.725 4.70807 10.9333 4.56641 8.15 4.56641C6.5 4.56641 4.85 4.64974 3.2 4.81641L1.5 4.98307M6.08325 4.14199L6.26659 3.05033C6.39992 2.25866 6.49992 1.66699 7.90825 1.66699H10.0916C11.4999 1.66699 11.6083 2.29199 11.7333 3.05866L11.9166 4.14199M14.7084 7.61621L14.1667 16.0079C14.0751 17.3162 14.0001 18.3329 11.6751 18.3329H6.32508C4.00008 18.3329 3.92508 17.3162 3.83341 16.0079L3.29175 7.61621M7.6084 13.75H10.3834M6.91675 10.417H11.0834"
                              stroke="#0F1425" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                           </path>
                        </svg>
                     </i>
                     Remove Field
                  </a>
               </li>
            </ul>
         </div>
      </div>
   </div>
</div>
</#if>
</#macro>
<#macro insertEmptyBox field>
<#if field.fieldConf??>
<#assign fieldType=field.fieldConf.type>
<#assign iconName=getFieldIconName(fieldType, field.isMandatory!false)>
<div style="visibility:hidden" class="standard-filed-input dote-icon <#if field.isMandatory?? && field.isMandatory>standard-filed-non</#if>">
   <i class="dotsgroup"> <img src="/images/groupdot.svg" alt="groupdot.svg"></i>
   <i class="standard-filed-img"><img src="/images/fieldIcons/${iconName}.svg" alt="${iconName}.svg"></i>
   <input type="text" value="${field.label}" data="dummy" data-type="${fieldType}" class="form-control field-label " disabled>
   <span class="non-removable" style='display:<#if field.isMandatory?? && field.isMandatory>block <#else> none</#if>'>Non-removable</span>
   <div class="zc-standard-leftauto">
      <div class="vectortooltiphover " style='display:<#if field.isSearchable?? && field.isSearchable>block <#else> none</#if>'>
         <a href="javascript:void(0)" class="zc-hover-icon zc-tooltip-trigger" data-tooltip="Searchable">
         <i>
         <img src="/images/searchable.svg" alt="timer2.svg">
         </i>
         </a>
         <!-- <span class="vector-tootip">Show in Quick-Add</span> -->
      </div>
      <div class="standard-filed-dot dropdownsubmenu">
         <a href="javascript:void(0)" class="zc-hover-icon">
         <i>
         <img src="/images/threedot.svg" alt="threedot.svg">
         </i>
         </a>
         <div class="btnsubmenu">
            <ul class="btncheckul ttt">
               <li>
                  <div class="zc-checkboxwrap">
                     <div class="md-checkbox mandatory-checkbox-div">
                        <input id="checkbox12-${field.id?c}" class="zc-mandatory" type="checkbox" <#if field.isMandatory?? && field.isMandatory>checked
                        </#if>>
                        <label for="checkbox12-${field.id?c}">Mark as Mandatory</label>
                     </div>
                  </div>
               </li>
               <#if fieldType=='single_line' || fieldType=='email' || fieldType=='mobile' || fieldType=='url'>
               <li>
                  <div class="zc-checkboxwrap">
                     <div class="md-checkbox unique-checkbox-div">
                        <input id="checkbox13-${field.id?c}" class="unique-checkbox" type="checkbox" <#if field.isUnique?? && field.isUnique>checked
                        </#if>/>
                        <label for="checkbox13-${field.id?c}">Mark as Unique</label>
                     </div>
                  </div>
               </li>
               </#if>
               <#--  <#if fieldType=='single_line' || fieldType=='email' || fieldType=='mobile' || fieldType=='url'>  -->
               <li class="<#if field.isSearchable??>zc-disabled</#if>">
                  <div class="zc-checkboxwrap">
                     <div class="md-checkbox search-checkbox-div">
                        <input id="checkbox14-${field.id?c}" class="zc-searchable" type="checkbox" <#if field.isSearchable?? && field.isSearchable>checked disabled<#else>disabled</#if>>
                        <label for="checkbox14-${field.id?c}">Mark as Searchable</label>
                     </div>
                  </div>
               </li>
               <#--  </#if>  -->
            </ul>
            <ul>
               <li>
                  <a href="javascript:void(0);" class="editpropertiesclick1">
                     <i>
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none"
                           xmlns="http://www.w3.org/2000/svg">
                           <path
                              d="M7.00033 3.38824C7.3225 5.17465 8.70912 6.52643 10.792 6.70766M7.9233 2.17744L1.93521 8.28496C1.70911 8.51689 1.4903 8.97372 1.44654 9.28999L1.17667 11.5671C1.08185 12.3894 1.69452 12.9517 2.54058 12.8111L4.88914 12.4246C5.21735 12.3684 5.67685 12.1364 5.90296 11.8975L11.891 5.78994C12.9267 4.73571 13.3935 3.53388 11.7816 2.06498C10.177 0.610142 8.959 1.1232 7.9233 2.17744Z"
                              stroke="#0F1425" stroke-opacity="0.84" stroke-miterlimit="10" stroke-linecap="round"
                              stroke-linejoin="round"></path>
                        </svg>
                     </i>
                     Edit Properties
                  </a>
               </li>
               <#if !url?starts_with('/templates')>
               <li>
                  <a href="javascript:void(0);" class="setpremissionclick">
                     <i>
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none"
                           xmlns="http://www.w3.org/2000/svg">
                           <path
                              d="M3.49984 5.83366V4.66699C3.49984 2.73616 4.08317 1.16699 6.99984 1.16699C9.9165 1.16699 10.4998 2.73616 10.4998 4.66699V5.83366M8.45817 9.33366C8.45817 10.1391 7.80525 10.792 6.99984 10.792C6.19442 10.792 5.5415 10.1391 5.5415 9.33366C5.5415 8.52824 6.19442 7.87533 6.99984 7.87533C7.80525 7.87533 8.45817 8.52824 8.45817 9.33366ZM9.9165 12.8337H4.08317C1.74984 12.8337 1.1665 12.2503 1.1665 9.91699V8.75033C1.1665 6.41699 1.74984 5.83366 4.08317 5.83366H9.9165C12.2498 5.83366 12.8332 6.41699 12.8332 8.75033V9.91699C12.8332 12.2503 12.2498 12.8337 9.9165 12.8337Z"
                              stroke="#0F1425" stroke-opacity="0.84" stroke-linecap="round"
                              stroke-linejoin="round">
                           </path>
                        </svg>
                     </i>
                     Set Permission
                  </a>
               </li>
               </#if>
               <li class="delete delete-field <#if field.isMandatory?? && field.isMandatory>delete-disabled</#if>">
               <#--  <li class="delete delete-field <#if field.isMandatory?? && field.isMandatory>delete-disabled</#if> <#if userDetails.authorities?seq_contains('module_customization_delete') ><#else>d-none</#if>">  -->
                  <a href="javascript:void(0);">
                     <i>
                        <svg width="16" height="17" viewBox="0 0 18 20" fill="none"
                           xmlns="http://www.w3.org/2000/svg">
                           <path
                              d="M16.5 4.98307C13.725 4.70807 10.9333 4.56641 8.15 4.56641C6.5 4.56641 4.85 4.64974 3.2 4.81641L1.5 4.98307M6.08325 4.14199L6.26659 3.05033C6.39992 2.25866 6.49992 1.66699 7.90825 1.66699H10.0916C11.4999 1.66699 11.6083 2.29199 11.7333 3.05866L11.9166 4.14199M14.7084 7.61621L14.1667 16.0079C14.0751 17.3162 14.0001 18.3329 11.6751 18.3329H6.32508C4.00008 18.3329 3.92508 17.3162 3.83341 16.0079L3.29175 7.61621M7.6084 13.75H10.3834M6.91675 10.417H11.0834"
                              stroke="#0F1425" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                           </path>
                        </svg>
                     </i>
                     Remove Field
                  </a>
               </li>
            </ul>
         </div>
      </div>
   </div>
</div>
</#if>
</#macro>
<#function getFieldIconClass fieldType>
<#if fieldType=="single_line" || fieldType=="multi_line">
<#return "zc-icon-08">
<#elseif fieldType=="email">
<#return "zc-icon-12">
<#elseif fieldType=="mobile">
<#return "zc-icon-19">
<#elseif fieldType=="integer">
<#return "zc-icon-15">
<#elseif fieldType=="percent">
<#return "zc-icon-30">
<#elseif fieldType=="decimal">
<#return "zc-icon-58">
<#elseif fieldType=="currency">
<#return "zc-icon-60">
<#elseif fieldType=="date">
<#return "zc-icon-27">
<#elseif fieldType=="date_time">
<#return "zc-icon-59">
<#elseif fieldType=="pick_list">
<#return "zc-icon-34">
<#elseif fieldType=="multi_select">
<#return "zc-icon-10">
<#elseif fieldType=="url">
<#return "zc-icon-14">
<#elseif fieldType=="checkbox">
<#return "zc-icon-32">
<#elseif fieldType=="file_upload">
<#return "zc-icon-32">
</#if>
</#function>
<#function getFieldIconName fieldType isMandatory>
<#local iconName="">
<#if fieldType=="single_line">
<#local iconName="single-line">
<#elseif fieldType=="multi_line">
<#local iconName="multi-line">
<#elseif fieldType=="email">
<#local iconName="email">
<#elseif fieldType=="mobile">
<#local iconName="mobile">
<#elseif fieldType=="integer">
<#local iconName="integer">
<#elseif fieldType=="percent">
<#local iconName="percent">
<#elseif fieldType=="decimal">
<#local iconName="decimal">
<#elseif fieldType=="currency">
<#local iconName="currency">
<#elseif fieldType=="date">
<#local iconName="date">
<#elseif fieldType=="date_time">
<#local iconName="date-time">
<#elseif fieldType=="pick_list">
<#local iconName="pick-list">
<#elseif fieldType=="multi_select">
<#local iconName="multi-select">
<#elseif fieldType=="url">
<#local iconName="url">
<#elseif fieldType=="checkbox">
<#local iconName="checkbox">
<#elseif fieldType="file_upload">
<#local iconName="upload">
</#if>
<#if isMandatory?? && isMandatory>
<#local iconName +="-red">
<#return iconName>
<#else>
<#return iconName>
</#if>
</#function>
<script>
   var selectedModuleId = ${(selectedModuleId!0)?c};
   var selectedLayoutId = ${selectedLayoutId?c};
   var templateId = ${(templateId!orgId)?c};
   var isTemplateLayout = ${isTemplateLayout?c};
   var enablePagination = false;
</script>
</@mainFrame>
<script type="text/javascript" src="/js/crm/editLayout.js"></script>
Explain