<#include "/main.ftl">
   <@mainFrame title="Fields Permissions List">
      <main class="wrapper-outer crm-main-wrapper zc-responsive-pages zcfix-table">
         <div class="main-inner zc-leadtable zc-main-inner">
            <#include "/settings/moduleOuter.ftl">
               <div class="zc-table-outer">
                  <div class="zc-table-box horizental-scroll">
                     <div class="zc-table-top zc-listing-SumoSelect">
                        <div class="zc-tbleft zc-SumoSelect">
                           <div class="form-group">
                              <select class="custom-new-select" onchange="crm.fieldPermissions.getFieldPermissionsByRole()">
                                 <#list rolesMap as key,value>
                                    <option value=${key?c}>
                                       ${value}
                                    </option>
                                 </#list>
                              </select>
                           </div>
                        </div>
                        <div class="zc-tbright">
                           <div class="zc-multiactisearch">
                              <div class="form-group searchbox">
                                 <button class="btn-search">
                                    <i><img src="/images/search-normal.svg" alt="search-normal.svg"></i>
                                 </button>
                                 <input class="form-control" type="text" value=""
                                    placeholder="Search Fields">
                              </div>
                              <#-- <div class="multiactionbtn ">
                                 <a href="#" class=""> <i class="zc-icon-63"></i> Create & Edit Fields</a>
                           </div> -->
                        </div>
                     </div>
                  </div>
                  <div class="zc-tablewrap">
                     <table class="hovertable">
                        <thead>
                           <tr>
                              <th>Fields</th>
                              <th class="thcenter">Read and Write</th>
                              <th class="thcenter">Read Only</th>
                              <th class="thcenter">Don't Show</th>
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
                        <#list fieldsList as field>
                           <tr>
                              <td hidden><input class="field-id-text-box" type="text" value=${field.id?c}></td>
                              <td><span class="tdname search-field-name">
                                    ${field.label}
                                 </span> </td>
                              <td class="zc-radio-td rw-radio">
                                 <div class="form-group radioprocessing">
                                    <div class="zc-radio">
                                       <input onclick="crm.fieldPermissions.updateFieldPermission(${field.id?c})"
                                          class="rw-permission field-${field.id?c}" type="radio" name="${field.label}"
                                          value="${field.id?c}" <#if userDetails.authorities?seq_contains('module_customization_edit')><#else>disabled</#if>>
                                       <label>&nbsp;</label>
                                    </div>
                                    <div id="processing-div-field-${field.id?c}" style="display:none">
                                       <@processingMessage />
                                    </div>
                                    <div id="success-div-field-${field.id?c}" style="display:none">
                                       <@successMessage />
                                    </div>
                                    <div id="failed-div-field-${field.id?c}" style="display:none">
                                       <@failureMessage />
                                    </div>
                                 </div>
                              </td>
                              <td class="zc-radio-td read-radio">
                                 <div class="form-group radioprocessing">
                                    <div class="zc-radio">
                                       <input onclick="crm.fieldPermissions.updateFieldPermission(${field.id?c})"
                                          class="read-permission field-${field.id?c}" type="radio"
                                          name="${field.label}" value="${field.id?c}" <#if userDetails.authorities?seq_contains('module_customization_edit')><#else>disabled</#if>>
                                       <label>&nbsp;</label>
                                    </div>
                                    <div id="processing-div-field-${field.id?c}" style="display:none">
                                       <@processingMessage />
                                    </div>
                                    <div id="success-div-field-${field.id?c}" style="display:none">
                                       <@successMessage />
                                    </div>
                                    <div id="failed-div-field-${field.id?c}" style="display:none">
                                       <@failureMessage />
                                    </div>
                                 </div>
                              </td>
                              <td class="zc-radio-td hide-radio">
                                 <div class="form-group radioprocessing">
                                    <div class="zc-radio">
                                       <input onclick="crm.fieldPermissions.updateFieldPermission(${field.id?c})"
                                          class="hide-permission field-${field.id?c}" type="radio"
                                          name="${field.label}" value="${field.id?c}" <#if userDetails.authorities?seq_contains('module_customization_edit')><#else>disabled</#if>>
                                       <label>&nbsp;</label>
                                    </div>
                                    <div id="processing-div-field-${field.id?c}" style="display:none">
                                       <@processingMessage />
                                    </div>
                                    <div id="success-div-field-${field.id?c}" style="display:none">
                                       <@successMessage />
                                    </div>
                                    <div id="failed-div-field-${field.id?c}" style="display:none">
                                       <@failureMessage />
                                    </div>
                                 </div>
                              </td>
                           </tr>
                        </#list>
                     </table>
                  </div>
               </div>
         </div>
         <!-- <div class="d-flex align-items-center">
            <a href="javascript:void(0);" class="zc-btn zc-btn-md zc-btn-border">Cancel</a>
            <button type="submit" class="zc-btn zc-btn-md zc-btn-primary"> Save</button>
         </div>  -->
         </div>
      </main>
      <script>
      var selectedModuleId = ${selectedModuleId?c};
      </script>
      <#macro processingMessage>
         <div class="zc-processing">
            <div class="spinner">
               <div class="spinner__circle">
                  <div class="spinner__circle-gradient"></div>
                  <div class="spinner__circle-inner"></div>
               </div>
            </div>
            <span>Processing</span>
         </div>
      </#macro>
      <#macro successMessage>
         <div class="zc-processing zc-successfully">
            <i><img src="/images/greencheck.svg" alt="greencheck.svg"></i>
            <span>Successfully</span>
         </div>
      </#macro>
      <#macro failureMessage>
         <div class="zc-processing zc-error">
            <i><svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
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
            </i>
            <span>Something Wrong</span>
         </div>
      </#macro>
   </@mainFrame>
   <script type="text/javascript" src="/js/crm/fieldPermissions.js"></script>