      <!--/ Field Properties 1 Model-->
      <div id="EditProperties1" class="zc-right-fixed-model zc-popup-outer overlay-custom-class edit-and-add-popup">
         <input type="text" id="edit-field-type-input" hidden value="" >
         <form action="javascript:void(0);">
            <div class="zc-popup-sidebar zc-sm-sidebar">

               <div class="zc-popup-top">
                  <div class="zc-popup-title">
                     <i class="zc-mail"><img src="/images/dropdown.svg" alt="popup" /></i>
                     <h2>Field Properties</h2>
                     <!-- <a href="javascript:void(0);">Edit Page Layout</a> -->
                  </div>
                  <div class="zc-popup-close">
                     <a href="javascript:void(0);" class="zc-close"><i class="zc-icon-03"></i></a>
                  </div>
               </div>
               <div class="zc-popup-form">

                  <div class="zc-form-fields">
                     <div class="row">
                     <#--  Label Input Box  -->
                        <div class="col-md-12">
                           <div class="form-group upper-group">
                              <span class="form-title">Field label</span>
                              <input class="form-control" id="field-prop-label" type="text" value="Lead Source">
                              <span class="error-text error-field-label" style="display:none">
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
                                 <span>Field Name already exists.</span>
                              </span>
                           </div>
                        </div>
                     <#--  Input Text Box 01  -->
                        <div class="col-md-12 field-prop-input-box">
                           <div class="form-group upper-group">
                              <span class="form-title">Number of characters allowed </span>
                              <input class="form-control" type="text" value="100">
                              <span class="error-text" style="display:none">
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
                                 Invalid data entered.
                              </span>
                           </div>
                        </div>
                     <#--  Input Drop Down 01  -->
                        <div class="col-md-12 field-prop-drop-down">
                           <div class="form-group upper-group not-mid">
                              <span class="form-title">Number Of Decimal Places </span>
                              <select class="custom-new-select">
                                 <option value="0">0</option>
                                 <option value="1">1</option>
                                 <option value="2">2</option>
                                 <option value="3">3</option>
                                 <option value="4">4</option>
                                 <option value="5">5</option>
                              </select>
                           </div>
                        </div>

                        <div class="file-upload-extension-dropdown" class="col-md-12">
                           <div class="form-group upper-group not-mid">
                              <span class="form-title">Allowed File Extensions </span>
                              <select class="custom-new-select" multiple>
                                 <option value="pdf">Acrobat (.pdf)</option>
                                 <option value="doc">Text (.doc, .docx)</option>
                                 <option value="excel">Excel (.xls, .xlsx)</option>
                                 <option value="image">Image (.jpg, .jpeg, .png)</option>
                                 <option value="ppt">Powerpoint(.ppt, .pptx)</option>
                                 <option value="audio">Audio (.mp3)</option>
                                 <option value="video">Video (.mp4)</option>
                              </select>
                              <span class="extension-dropdown error-text d-none">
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
                                 Select atleast one allowed extension.
                              </span>
                           </div>
                        </div>
                        <div class="file-upload-size-limit-div" class="col-md-12">
                           <div class="minmaxsizechart">
                              <div class="mxchartouter">
                              <h3>Minimum File Size</h3>
                              <div class="row">
                                 <div class="col-sm-6">
                                    <div class="form-group upper-group">
                                       <span class="form-title">Enter size</span>
                                       <input class="form-control min-file-size-input" type="text">
                                    </div>
                                 </div>
                                 <div class="col-sm-6">
                                    <div class="form-group upper-group not-mid">
                                       <span class="form-title">Select</span>
                                       <select class="custom-new-select min-file-size-unit">
                                          <option value="KB" selected>KB</option>
                                          <option value="MB">MB</option>
                                       </select>
                                    </div>
                                 </div>
                              </div>
                           </div>
                           <div class="mxchartouter">
                              <h3>Maximum File Size</h3>
                              <div class="row">
                                 <div class="col-sm-6">
                                    <div class="form-group upper-group">
                                       <span class="form-title">Enter size</span>
                                       <input class="form-control max-file-size-input" type="text">
                                    </div>
                                 </div>
                                 <div class="col-sm-6">
                                    <div class="form-group upper-group not-mid">
                                       <span class="form-title">Select</span>
                                       <select class="custom-new-select max-file-size-unit">
                                          <option value="KB">KB</option>
                                          <option value="MB" selected>MB</option>
                                       </select>
                                    </div>
                                 </div>
                              </div>
                           </div>
                           </div>
                        </div>

                     <#--  Pick List section  -->
                        <div class="col-md-12 ">
                           <div class="zc-pick">
                              <h2>Pick List Option</h2>
                              <div class="zc-pick-scroll horizental-scroll mCustomScrollbar _mCS_4">
                              </div>
                              <div class="zc-addbtn">
                                 <a href="javascript:void(0);" id='add-momre-options'><i class="zc-icon-63"></i> Add More</a>
                              </div>
                           </div>
                        </div>
                        <#if ((url?starts_with('/templates')) && (templateModules?size > 1) ) || ((url?starts_with('/settings')) && (modulesList?size > 0))>
                           <div class="col-md-12">
                              <div class="zc-sourcemodule">
                                 <div class="modeltitle">
                                    <h3 class="titlesource">Source Module</h3>
                                    <p>You can also link fields to copy data from the source module.</p>
                                 </div>
                                 <div class="row zcsorcerow">
                                    <div class="col-md-6">
                                    <div class="form-group upper-group not-mid">
                                       <span class="form-title">Source Module</span>
                                       <select class="custom-new-select add-field-source-module-list">
                                          <option value="-1">None</option>
                                          <#if templateModules?has_content && templateModules?size gt 0>
                                             <#list templateModules as module>
                                                <#if module.id != selectedModuleId>
                                                   <option value="${module.id?c}">${module.label}</option>
                                                </#if>
                                             </#list>
                                             <#else>
                                             <#list modulesList as module>
                                                <#if module.id != selectedModuleId>
                                                   <option value="${module.id?c}">${module.label}</option>
                                                </#if>
                                             </#list>
                                          </#if>
                                       </select>
                                    </div>
                                    </div>
                                    <div class="col-md-6">
                                       <div class="form-group upper-group not-mid">
                                          <span class="form-title">Select Field</span>
                                          <select class="custom-new-select add-field-source-field-list">
                                             <option value="-1">None</option>
                                          </select>
                                       </div>
                                    </div>
                                 </div>
                              </div>
                           </div>
                        </#if>
                        <div class="col-md-12">
                           <div class="zc-checkbox allowcheckclk checkboxwithicon ">
                              <div class="md-checkbox">
                                 <input id="field-prop-mand-chkbx" type="checkbox">
                                 <label for="field-prop-mand-chkbx">
                                    <span class="iconpanel">
                                       <img src="/images/markas.svg" alt="" />
                                    </span>
                                    Mark as Mandatory
                                    <span href="javascript:void(0);">
                                       Set the field to be
                                       mandatory or optional.
                                    </span>
                                 </label>
                              </div>

                              <div class="md-checkbox">
                                 <input id="field-prop-unique-chkbx" type="checkbox">
                                 <label for="field-prop-unique-chkbx">
                                    <span class="iconpanel">
                                       <img src="/images/markuniq.svg" alt="" />
                                    </span>
                                    Mark as Unique
                                    <span href="javascript:void(0);">
                                       Apply only for future
                                       records.
                                    </span>
                                 </label>
                              </div>

                              <div class="md-checkbox">
                                 <input id="field-prop-search-chkbx" type="checkbox">
                                 <label for="field-prop-search-chkbx">
                                    <span class="iconpanel">
                                       <img src="/images/searchable.svg" alt="" />
                                    </span>
                                    Mark as Searchable
                                    <span href="javascript:void(0);">
                                       Apply only for future records.
                                    </span>
                                 </label>
                              </div>
                              <div class="md-checkbox">
                                 <input id="field-prop-array-chkbx" class="class-for-linking" type="checkbox" />
                                 <label for="field-prop-array-chkbx"><span class="iconpanel">
                                       <img src="/images/allowmultiple.svg" alt="" /></span>
                                    <small class="largetext">Allow Multiple Entries
                                       <span class="infopt infocricleouter vectortooltiphover">
                                          <span class="infocricle">
                                             <svg width="2" height="8" viewBox="0 0 2 8" fill="none"
                                                xmlns="http://www.w3.org/2000/svg">
                                                <path
                                                   d="M1.00062 1.72008C0.753958 1.72008 0.547292 1.64341 0.380625 1.49008C0.220625 1.33008 0.140625 1.13341 0.140625 0.900078C0.140625 0.666745 0.220625 0.473412 0.380625 0.320078C0.547292 0.160078 0.753958 0.0800781 1.00062 0.0800781C1.24729 0.0800781 1.45062 0.160078 1.61063 0.320078C1.77729 0.473412 1.86063 0.666745 1.86063 0.900078C1.86063 1.13341 1.77729 1.33008 1.61063 1.49008C1.45062 1.64341 1.24729 1.72008 1.00062 1.72008ZM1.69063 2.38008V7.92008H0.290625V2.38008H1.69063Z"
                                                   fill="#0F1425" fill-opacity="0.84">
                                                </path>
                                             </svg>
                                          </span>
                                          <span class="vector-tootip"> Configure
                                             how many maximum records can be added while filling the form. Multiple
                                             records can be added using the "<a href="#">Add More</a>" button
                                          </span>
                                       </span></small>
                                    <span>Allow adding multiple records for this field.</span>
                                 </label>
                                 <div class="entriesallowedpt d-none">
                                    <div class="form-group upper-group">
                                       <span class="form-title">No. of Entries Allowed</span>
                                       <input class="form-control" type="text" value="" />
                                       <span class="error-text invalid-max-entries d-none">Invalid max entries </span>
                                    </div>
                                 </div>
                              </div>
                              <#--  <div class="md-checkbox">
                                 <input id="field-prop-quick-add-chkbx" type="checkbox">
                                 <label for="field-prop-quick-add-chkbx">Show in Quick-Add<span href="javascript:void(0);">The field show in the
                                       quick add lead form.</span></label>
                              </div>  -->

                               <span class="error-msg unique-array-error d-none" style="display: inline-flex; align-items: center;">
                                 <svg width="25" height="25" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <g clip-path="url(#clip0_4579_9870)">
                                       <path
                                          d="M5.14538 1.92961L0.910377 8.99961C0.823061 9.15083 0.77686 9.32226 0.776371 9.49687C0.775882 9.67148 0.821122 9.84318 0.90759 9.99488C0.994058 10.1466 1.11874 10.273 1.26923 10.3615C1.41972 10.4501 1.59078 10.4977 1.76538 10.4996H10.2354C10.41 10.4977 10.581 10.4501 10.7315 10.3615C10.882 10.273 11.0067 10.1466 11.0932 9.99488C11.1796 9.84318 11.2249 9.67148 11.2244 9.49687C11.2239 9.32226 11.1777 9.15083 11.0904 8.99961L6.85538 1.92961C6.76624 1.78267 6.64074 1.66117 6.49097 1.57686C6.34121 1.49254 6.17224 1.44824 6.00038 1.44824C5.82851 1.44824 5.65954 1.49254 5.50978 1.57686C5.36002 1.66117 5.23451 1.78267 5.14538 1.92961V1.92961Z"
                                          stroke="#FF8888" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"></path>
                                       <path d="M6 4.5V6.5" stroke="#FF8888" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"></path>
                                       <path d="M6 8V8.25" stroke="#FF8888" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"></path>
                                    </g>
                                    <defs>
                                       <clipPath id="clip0_4579_9870">
                                          <rect width="12" height="12" fill="white"></rect>
                                       </clipPath>
                                    </defs>
                                 </svg>
                                 <span class="error-text array-unique-error" style="margin-left: 6px;">Field cannot be marked as unique and allow multiple entries together</span>
                              </span>

                           </div>
                        </div>
                     </div>
                  </div>

               </div>
               <div class="zc-btn-row d-flex align-items-center">
                  <a href="javascript:void(0);" class="closepop zc-btn zc-btn-border">Cancel</a>
                  <button type="button" class="zc-btn zc-btn-primary"> Update</button>
                  <#--  <button type="button" class="zc-btn zc-btn-primary <#if userDetails.authorities?seq_contains('module_customization_edit')><#else>disabled</#if>"> Update</button>  -->
               </div>

            </div>
         </form>
         <div class="">&nbsp;</div>
      </div>

      <!--/ Field Properties: Add New field-->
      <div id="addNewFieldProperty" class="zc-right-fixed-model zc-popup-outer overlay-custom-class edit-and-add-popup">
         <input type="text" id="new-field-type-input" hidden value="" >
         <form action="javascript:void(0);">
            <div class="zc-popup-sidebar zc-sm-sidebar">

               <div class="zc-popup-top">
                  <div class="zc-popup-title">
                     <i class="zc-mail"><img src="/images/dropdown.svg" alt="popup" /></i>
                     <h2>Field Properties</h2>
                  </div>
                  <div class="zc-popup-close">
                     <a href="javascript:void(0);" class="zc-close"><i class="zc-icon-03"></i></a>
                  </div>
               </div>
               <div class="zc-popup-form">

                  <div class="zc-form-fields">
                     <div class="row">
                     <#--  Label Input Box  -->
                        <div class="col-md-12">
                           <div class="form-group upper-group">
                              <span class="form-title">Field label</span>
                              <input class="form-control" id="add-new-field-prop-label" type="text" value="">
                              <span class="error-text error-field-label" >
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
                                 <span>Field Name already exists.</span>
                              </span>
                           </div>
                        </div>
                     <#--  Input Text Box 01  -->
                        <div class="col-md-12 field-prop-input-box">
                           <div class="form-group upper-group">
                              <span class="form-title">Number of characters allowed </span>
                              <input class="form-control" type="text" value="100">
                              <span class="error-text" style="display:none">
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
                                 Invalid data entered.
                              </span>
                           </div>
                        </div>
                     <#--  Input Drop Down 01  -->
                        <div class="col-md-12 field-prop-drop-down">
                           <div class="form-group upper-group not-mid">
                              <span class="form-title">Number Of Decimal Places </span>
                              <select class="custom-new-select">
                                 <option value="0">0</option>
                                 <option value="1">1</option>
                                 <option value="2">2</option>
                                 <option value="3">3</option>
                                 <option value="4">4</option>
                                 <option value="5">5</option>
                              </select>
                           </div>
                        </div>

                     <#--  Pick List section  -->
                        <div class="col-md-12 ">
                           <div class="zc-pick">
                              <h2>Pick List Option</h2>
                              <div class="zc-pick-scroll horizental-scroll mCustomScrollbar _mCS_4">
                                 <div class="mobile-fields pick-list-options">
                                    <div class="form-group upper-group">
                                       <input class="form-control" type="text" value="Option 1">
                                       <span class="zc-dote"><img src="/images/drag-dot.svg" alt=""/></span>
                                    </div>
                                    <div class="form-group form-group-remove vectortooltiphover">
                                       <a href="javascript:void(0);">
                                          <i class="zc-icon-48"></i>
                                       </a>
                                       <span class="vector-tootip">Delete</span>
                                    </div>
                                 </div>
                              </div>
                              <div class="zc-addbtn">
                                 <a href="javascript:void(0);" id='add-more-options'><i class="zc-icon-63"></i> Add More</a>
                              </div>
                           </div>
                        </div>
                        <div class="file-upload-extension-dropdown" class="col-md-12">
                           <div class="form-group upper-group not-mid">
                              <span class="form-title">Allowed File Extensions </span>
                              <select class="custom-new-select" multiple>
                                 <option value="pdf">Acrobat (.pdf)</option>
                                 <option value="doc">Text (.doc, .docx)</option>
                                 <option value="excel">Excel (.xls, .xlsx)</option>
                                 <option value="image">Image (.jpg, .jpeg, .png)</option>
                                 <option value="ppt">Powerpoint(.ppt, .pptx)</option>
                                 <option value="audio">Audio (.mp3)</option>
                                 <option value="video">Video (.mp4)</option>
                              </select>
                              <span class="extension-dropdown error-text d-none">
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
                                 Select atleast one allowed extension.
                              </span>
                           </div>
                        </div>
                        <div class="file-upload-size-limit-div" class="col-md-12">
                           <div class="minmaxsizechart">
                              <div class="mxchartouter">
                              <h3>Minimum File Size</h3>
                              <div class="row">
                                 <div class="col-sm-6">
                                    <div class="form-group upper-group">
                                       <span class="form-title">Enter size</span>
                                       <input class="form-control min-file-size-input" type="text">
                                    </div>
                                 </div>
                                 <div class="col-sm-6">
                                    <div class="form-group upper-group not-mid">
                                       <span class="form-title">Select</span>
                                       <select class="custom-new-select min-file-size-unit">
                                          <option value="KB" selected>KB</option>
                                          <option value="MB">MB</option>
                                       </select>
                                    </div>
                                 </div>
                              </div>
                           </div>
                           <div class="mxchartouter">
                              <h3>Maximum File Size</h3>
                              <div class="row">
                                 <div class="col-sm-6">
                                    <div class="form-group upper-group">
                                       <span class="form-title">Enter size</span>
                                       <input class="form-control max-file-size-input" type="text">
                                    </div>
                                 </div>
                                 <div class="col-sm-6">
                                    <div class="form-group upper-group not-mid">
                                       <span class="form-title">Select</span>
                                       <select class="custom-new-select max-file-size-unit">
                                          <option value="KB">KB</option>
                                          <option value="MB" selected>MB</option>
                                       </select>
                                    </div>
                                 </div>
                              </div>
                           </div>
                           </div>
                        </div>
                        <#if ((url?starts_with('/templates')) && (templateModules?size > 1))>
                           <div class="col-md-12">
                              <div class="zc-sourcemodule">
                                 <div class="modeltitle">
                                    <h3 class="titlesource">Source Module</h3>
                                    <p>You can also link fields to copy data from the source module.</p>
                                 </div>
                                 <div class="row zcsorcerow">
                                    <div class="col-md-6">
                                       <div class="form-group upper-group not-mid">
                                          <span class="form-title">Source Module</span>
                                          <select class="custom-new-select add-field-source-module-list">
                                             <option value="-1">None</option>
                                                <#list templateModules as module>
                                                   <#if module.id != selectedModuleId>
                                                      <option value="${module.id?c}">${module.label}</option>
                                                   </#if>
                                                </#list>
                                          </select>
                                       </div>
                                    </div>
                                    <div class="col-md-6">
                                       <div class="form-group upper-group not-mid">
                                          <span class="form-title">Select Field</span>
                                          <select class="custom-new-select add-field-source-field-list">
                                             <option value="-1">None</option>
                                          </select>
                                       </div>
                                    </div>
                                 </div>
                              </div>
                           </div>
                        </#if>
                        <#if ((url?starts_with('/settings')) && (modulesList?size > 0))>
                           <div class="col-md-12">
                              <div class="zc-sourcemodule">
                                 <div class="modeltitle">
                                    <h3 class="titlesource">Source Module</h3>
                                    <p>You can also link fields to copy data from the source module.</p>
                                 </div>
                                 <div class="row zcsorcerow">
                                    <div class="col-md-6">
                                       <div class="form-group upper-group not-mid">
                                          <span class="form-title">Source Module</span>
                                          <select class="custom-new-select add-field-source-module-list">
                                             <option value="-1">None</option>
                                                <#list modulesList as module>
                                                   <#if module.id != selectedModuleId>
                                                      <option value="${module.id?c}">${module.label}</option>
                                                   </#if>
                                                </#list>
                                          </select>
                                       </div>
                                    </div>
                                    <div class="col-md-6">
                                       <div class="form-group upper-group not-mid">
                                          <span class="form-title">Select Field</span>
                                          <select class="custom-new-select add-field-source-field-list">
                                             <option value="-1">None</option>
                                          </select>
                                       </div>
                                    </div>
                                 </div>
                              </div>
                           </div>
                        </#if>
                        <div class="col-md-12">
                           <div class="zc-checkbox allowcheckclk checkboxwithicon">
                              <div class="md-checkbox">
                                 <input id="add-new-field-prop-mand-chkbx" type="checkbox">
                                 <label for="add-new-field-prop-mand-chkbx">
                                    <span class="iconpanel">
                                       <img src="/images/markas.svg" alt="" />
                                    </span>
                                    Mark as Mandatory
                                    <span>
                                       Set the field to be mandatory or optional.
                                    </span>
                                 </label>
                              </div>

                              <div class="md-checkbox">
                                 <input id="add-new-field-prop-unique-chkbx" type="checkbox">
                                 <label for="add-new-field-prop-unique-chkbx">
                                    <span class="iconpanel">
                                       <img src="/images/markuniq.svg" alt="" />
                                    </span>
                                    Mark as Unique
                                    <span>Apply only for future records.
                                    </span>
                                 </label>
                              </div>

                              <div class="md-checkbox">
                                 <input id="add-new-field-prop-search-chkbx" type="checkbox">
                                 <label for="add-new-field-prop-search-chkbx">
                                    <span class="iconpanel">
                                       <img src="/images/searchable.svg" alt="" />
                                    </span> Mark as Searchable<span>
                                       Apply only for future records.
                                    </span>
                                 </label>
                              </div>

                              <div class="md-checkbox">
                                 <input id="add-new-field-prop-array-chkbx" class="class-for-linking" type="checkbox" />
                                 <label for="add-new-field-prop-array-chkbx"><span class="iconpanel">
                                       <img src="/images/allowmultiple.svg" alt="" /></span>
                                    <small class="largetext">Allow Multiple Entries
                                       <span class="infopt infocricleouter vectortooltiphover">
                                          <span class="infocricle">
                                             <svg width="2" height="8" viewBox="0 0 2 8" fill="none"
                                                xmlns="http://www.w3.org/2000/svg">
                                                <path
                                                   d="M1.00062 1.72008C0.753958 1.72008 0.547292 1.64341 0.380625 1.49008C0.220625 1.33008 0.140625 1.13341 0.140625 0.900078C0.140625 0.666745 0.220625 0.473412 0.380625 0.320078C0.547292 0.160078 0.753958 0.0800781 1.00062 0.0800781C1.24729 0.0800781 1.45062 0.160078 1.61063 0.320078C1.77729 0.473412 1.86063 0.666745 1.86063 0.900078C1.86063 1.13341 1.77729 1.33008 1.61063 1.49008C1.45062 1.64341 1.24729 1.72008 1.00062 1.72008ZM1.69063 2.38008V7.92008H0.290625V2.38008H1.69063Z"
                                                   fill="#0F1425" fill-opacity="0.84">
                                                </path>
                                             </svg>
                                          </span>
                                          <span class="vector-tootip"> Configure
                                             how many maximum records can be added while filling the form. Multiple
                                             records can be added using the "<a href="#">Add More</a>" button
                                          </span>
                                       </span></small>
                                    <span>Allow adding multiple records for this field.</span>
                                 </label>
                                 <div class="entriesallowedpt d-none">
                                    <div class="form-group upper-group">
                                       <span class="form-title">No. of Entries Allowed</span>
                                       <input class="form-control" type="text" value="" />
                                       <span class="error-text invalid-max-entries d-none">Invalid max entries</span>
                                    </div>
                                 </div>
                              </div>
                              <#--  <div class="md-checkbox">
                                 <input id="add-new-field-prop-quick-add-chkbx" type="checkbox">
                                 <label for="add-new-field-prop-quick-add-chkbx">Show in Quick-Add<span href="javascript:void(0);">The field show in the
                                       quick add lead form.</span></label>
                              </div> -->

                              <span class="error-msg unique-array-error d-none" style="display: inline-flex; align-items: center;">
                                 <svg width="25" height="25" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <g clip-path="url(#clip0_4579_9870)">
                                       <path
                                          d="M5.14538 1.92961L0.910377 8.99961C0.823061 9.15083 0.77686 9.32226 0.776371 9.49687C0.775882 9.67148 0.821122 9.84318 0.90759 9.99488C0.994058 10.1466 1.11874 10.273 1.26923 10.3615C1.41972 10.4501 1.59078 10.4977 1.76538 10.4996H10.2354C10.41 10.4977 10.581 10.4501 10.7315 10.3615C10.882 10.273 11.0067 10.1466 11.0932 9.99488C11.1796 9.84318 11.2249 9.67148 11.2244 9.49687C11.2239 9.32226 11.1777 9.15083 11.0904 8.99961L6.85538 1.92961C6.76624 1.78267 6.64074 1.66117 6.49097 1.57686C6.34121 1.49254 6.17224 1.44824 6.00038 1.44824C5.82851 1.44824 5.65954 1.49254 5.50978 1.57686C5.36002 1.66117 5.23451 1.78267 5.14538 1.92961V1.92961Z"
                                          stroke="#FF8888" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"></path>
                                       <path d="M6 4.5V6.5" stroke="#FF8888" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"></path>
                                       <path d="M6 8V8.25" stroke="#FF8888" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"></path>
                                    </g>
                                    <defs>
                                       <clipPath id="clip0_4579_9870">
                                          <rect width="12" height="12" fill="white"></rect>
                                       </clipPath>
                                    </defs>
                                 </svg>
                                 <span class="error-text" style="margin-left: 6px;">Field cannot be marked as unique and allow multiple entries together</span>
                              </span>

                           </div>
                        </div>
                     </div>
                  </div>

               </div>
               <div class="zc-btn-row d-flex align-items-center">
                  <a href="javascript:void(0);" class="closepop zc-btn zc-btn-border">Cancel</a>
                  <button type="button" class="zc-btn zc-btn-primary"> Add</button>
                  <#--  <button type="button" class="zc-btn zc-btn-primary <#if userDetails.authorities?seq_contains('module_customization_edit')><#else>disabled</#if>"> Add</button>  -->
               </div>

            </div>
         </form>
         <div class="">&nbsp;</div>
      </div>