      <div id="EditLayoutModel" class="zc-right-fixed-model zc-popup-outer overlay-custom-class">
         <form action="#">
            <div class="zc-popup-sidebar zc-sm-sidebar">

               <div class="zc-popup-top">
                  <div class="zc-popup-title">
                     <h2>Edit Form</h2>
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
                           <div class="form-group upper-group not-mid">
                              <span class="form-title">Form Name</span>
                              <input class="form-control" id="edit-layout-label-value" type="text" value="${pageLayoutData.layout.label}">
                              <span class="error-text d-none">
                                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                          <g clip-path="url(#clip0_4579_9870)">
                                          <path d="M5.14538 1.92961L0.910377 8.99961C0.823061 9.15083 0.77686 9.32226 0.776371 9.49687C0.775882 9.67148 0.821122 9.84318 0.90759 9.99488C0.994058 10.1466 1.11874 10.273 1.26923 10.3615C1.41972 10.4501 1.59078 10.4977 1.76538 10.4996H10.2354C10.41 10.4977 10.581 10.4501 10.7315 10.3615C10.882 10.273 11.0067 10.1466 11.0932 9.99488C11.1796 9.84318 11.2249 9.67148 11.2244 9.49687C11.2239 9.32226 11.1777 9.15083 11.0904 8.99961L6.85538 1.92961C6.76624 1.78267 6.64074 1.66117 6.49097 1.57686C6.34121 1.49254 6.17224 1.44824 6.00038 1.44824C5.82851 1.44824 5.65954 1.49254 5.50978 1.57686C5.36002 1.66117 5.23451 1.78267 5.14538 1.92961V1.92961Z" stroke="#FF8888" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
                                          <path d="M6 4.5V6.5" stroke="#FF8888" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
                                          <path d="M6 8V8.25" stroke="#FF8888" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
                                          </g>
                                          <defs>
                                          <clipPath id="clip0_4579_9870">
                                          <rect width="12" height="12" fill="white"/>
                                          </clipPath>
                                          </defs>
                                       </svg>
                                    The typed value is invalid
                                 </span>
                           </div>
                        </div>
                        <div class="col-md-12">
                           <div class="form-group upper-group form-comment">
                              <span class="form-title">Description</span>
                              <textarea class="form-control comment-group" rows="5" id="comment" name="text"
                                 value=""><#if pageLayoutData.layout.description??>${pageLayoutData.layout.description}</#if></textarea>
                           </div>
                        </div>
                        <#if !url?starts_with('/templates')>
                           <div class="col-md-12">
                              <span class="form-role">Role(s) you want to assign the layout permission to.</span>
                              <div class="form-group upper-group not-mid">
                                 <span class="form-title">Click to Select Roles</span>
                                 <select id="edit-layout-details-roles" class="custom-new-select" multiple>
                                    <#list rolesMap as key,value>
                                       <option value=${key?c}>${value}</option>
                                    </#list>
                                 </select>
                                 <span id="edit-layout-permissions-validation" class="error-msg show-or-hide">Select atleast 1
                                    permission</span>
                              </div>
                           </div>
                        </#if>
                  </div>
               </div>
               <div class="zc-btn-row d-flex align-items-center">
                  <a href="javascript:void(0);" class="closepop zc-btn zc-btn-border">Cancel</a>
                  <button type="button" class="zc-btn zc-btn-primary edit-layout-save-button"> Update</button>
               </div>

            </div>
         </form>
         <div class="">&nbsp;</div>
      </div>
      <script>
         var layoutLabel = "${pageLayoutData.layout.label}";
         <#--  var fieldsData = ${fields} ?? [];  -->
         var fieldsData =  [];

         let fieldIdToFieldObjMap = fieldsData.reduce((o,e)=>{
            o[e.id] = e;
            return o;
         }, {});
         var enablePagination = false;
      </script>