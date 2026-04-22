<div class="vector-accordion maccordion">
   <div class="itemwrap maccordion-card">
      <a href="javascript:void(0);" class="headingitem maccordion-title active">Add Field <i class="zc-icon-55"></i></a>
      <div class="contentitem maccordion-panel horizental-scroll" style="display:block;">
         <ul id="field-list-drag">
            <li class="vector-item field-item" data-type = "single_line"><a href="javascript:void(0);"><i class="zc-icon-08"></i>Single Line</a></li>
            <li class="vector-item field-item" data-type = "multi_line"><a href="javascript:void(0);"><i class="zc-icon-08"></i>Multi-Line</a></li>
            <li class="vector-item field-item" data-type = "email"><a href="javascript:void(0);"><i class="zc-icon-12"></i>Email</a></li>
            <li class="vector-item field-item" data-type = "mobile"><a href="javascript:void(0);"><i class="zc-icon-19"></i>Mobile</a></li>
            <li class="vector-item field-item" data-type = "integer"><a href="javascript:void(0);"><i class="zc-icon-15"></i>Integer</a></li>
            <li class="vector-item field-item" data-type = "percent"><a href="javascript:void(0);"><i class="zc-icon-30"></i>Percent</a></li>
            <li class="vector-item field-item" data-type = "decimal"><a href="javascript:void(0);"><i class="zc-icon-58"></i>Decimal</a></li>
            <li class="vector-item field-item" data-type = "currency"><a href="javascript:void(0);"><i class="zc-icon-60"></i>Currency</a></li>
            <li class="vector-item field-item" data-type = "date"><a href="javascript:void(0);"><i class="zc-icon-27"></i>Date</a></li>
            <li class="vector-item field-item" data-type = "date_time"><a href="javascript:void(0);"><i class="zc-icon-59"></i>Date/Time</a></li>
            <li class="vector-item field-item" data-type = "pick_list"><a href="javascript:void(0);"><i class="zc-icon-34"></i>Pick List</a></li>
            <li class="vector-item field-item" data-type = "multi_select"><a href="javascript:void(0);"><i class="zc-icon-10"></i>Multi-Select</a></li>
            <li class="vector-item field-item" data-type = "url"><a href="javascript:void(0);"><i class="zc-icon-14"></i>URL</a></li>
            <li class="vector-item field-item" data-type = "checkbox"><a href="javascript:void(0);"><i class="zc-icon-32"></i>Checkbox</a></li>
            <li class="vector-item field-item" data-type = "file_upload"><a href="javascript:void(0);"><i><img src="/images/upload.svg" alt="upload.svg"></i>File Upload</a></li>
         </ul>
            <div class="vector-item wvector section-drag" data-type = "section" style="padding-bottom: 10px;"><a class="add-section-drag" href="javascript:void(0);"><i class="zc-icon-63"></i>Add Section</a></div>
            <#if ROLE_TYPE != "GIRNAR_ADMIN">
               <div class="vector-item wvector module-drag" data-type = "module"><a class="add-section-drag" href="javascript:void(0);"><i class=""><img src="/images/module.svg" alt="module.svg"></i>Module</a></div>
            </#if>
      </div>
   </div>
   <!-- <div class="vectoritenwrap"></div> -->
   <div class=" itemwrap maccordion-card">
      <a href="javascript:void(0);" class="headingitem maccordion-title"><span>Unused Field (<span id="unused-field-count">${(pageLayoutData.unsedFields![])?size}</span>)</span><i class="zc-icon-55"></i></a>

      <div class="contentitem maccordion-panel horizental-scroll">
         <ul id="unused-field-list">
            <#list pageLayoutData.unsedFields![] as field>
               <li class="vector-item fullwidth  unused-field-item">
                  <a href="javascript:void(0);">
                     <i class="${getFieldIconClass(field.fieldConf.type)}"></i>
                     <span class="span-label" data="${field.id?c}" data-type=${field.fieldConf.type}> ${field.label} </span>
                     <div class="vectortooltiphover zc-remove-btn">
                        <div class="zc-hover-icon">
                           <i>
                              <svg width="18" height="20" viewBox="0 0 18 20" fill="none"
                                 xmlns="http://www.w3.org/2000/svg">
                                 <path
                                    d="M16.5 4.98307C13.725 4.70807 10.9333 4.56641 8.15 4.56641C6.5 4.56641 4.85 4.64974 3.2 4.81641L1.5 4.98307M6.08325 4.14199L6.26659 3.05033C6.39992 2.25866 6.49992 1.66699 7.90825 1.66699H10.0916C11.4999 1.66699 11.6083 2.29199 11.7333 3.05866L11.9166 4.14199M14.7084 7.61621L14.1667 16.0079C14.0751 17.3162 14.0001 18.3329 11.6751 18.3329H6.32508C4.00008 18.3329 3.92508 17.3162 3.83341 16.0079L3.29175 7.61621M7.6084 13.75H10.3834M6.91675 10.417H11.0834"
                                    stroke="#0F1425" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                                 </path>
                              </svg>
                           </i>
                        </div>

                     </div>

                  </a>
               </li>
            </#list>
            <li class="vector-item fullwidth unused-field-item" id="unused-field-clonable" hidden>
                  <a href="javascript:void(0);">
                     <i class="zc-icon-08"></i>
                     <span class="span-label" data="0" data-type="single_line"> Field </span>
                     <div class="vectortooltiphover zc-remove-btn">
                        <div class="zc-hover-icon">
                           <i>
                              <svg width="18" height="20" viewBox="0 0 18 20" fill="none"
                                 xmlns="http://www.w3.org/2000/svg">
                                 <path
                                    d="M16.5 4.98307C13.725 4.70807 10.9333 4.56641 8.15 4.56641C6.5 4.56641 4.85 4.64974 3.2 4.81641L1.5 4.98307M6.08325 4.14199L6.26659 3.05033C6.39992 2.25866 6.49992 1.66699 7.90825 1.66699H10.0916C11.4999 1.66699 11.6083 2.29199 11.7333 3.05866L11.9166 4.14199M14.7084 7.61621L14.1667 16.0079C14.0751 17.3162 14.0001 18.3329 11.6751 18.3329H6.32508C4.00008 18.3329 3.92508 17.3162 3.83341 16.0079L3.29175 7.61621M7.6084 13.75H10.3834M6.91675 10.417H11.0834"
                                    stroke="#0F1425" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                                 </path>
                              </svg>
                           </i>
                        </div>

                     </div>

                  </a>
               </li>
         </ul>
      </div>
   </div>

   <div class=" itemwrap maccordion-card">
      <#if (pageLayoutData.searchableFields?has_content)!false>
      <a href="javascript:void(0);" class="headingitem maccordion-title"><span>Searchable Fields (<span id="searchable-field-count">${(pageLayoutData.searchableFields![])?size}</span>)</span><i class="zc-icon-55"></i></a>

      <div class="contentitem maccordion-panel horizental-scroll">
         <ul id="searchable-field-list">
            <#list pageLayoutData.searchableFields![] as field>
               <li class="vector-item fullwidth  unused-field-item">
                  <a href="javascript:void(0);">
                     <i class="${getFieldIconClass(field.fieldConf.type)}"></i>
                     <span class="span-label" data="${field.id?c}" data-type=${field.fieldConf.type}> ${field.label} </span>
                  </a>
               </li>
            </#list>
            <li class="vector-item fullwidth unused-field-item" id="searchable-field-clonable" hidden>
                  <a href="javascript:void(0);">
                     <i class="zc-icon-08"></i>
                     <span class="span-label" data="0" data-type="single_line"> Field </span>
                  </a>
            </li>
         </ul>
      </div>
      </#if>
   </div>

   <div class=" itemwrap maccordion-card pointer-none">
      <a href="javascript:void(0);" class="headingitem maccordion-title">Custom Field 
         <span class="headingused">Used Custom Fields: <b><span>0</span>/<span>25</span></b> </span>
      </a>
   </div>
</div>

<li class="non-moveable-clone d-none" style="visibility:hidden" id="empty-field-box">
   <div class="standard-filed-input dote-icon ">
      <i class="dotsgroup"> <img src="/images/groupdot.svg" alt="groupdot.svg"></i>
      <i class="standard-filed-img"><img src="/images/fieldIcons/single-line.svg" alt="single-line.svg"></i>
      <input type="text" value="FIRST-" data="-1" data-type="single_line" class="form-control field-label" disabled="">
      <span class="non-removable" style="display: none">Non-removable</span>
      <div class="zc-standard-leftauto">
         <div class="vectortooltiphover " style="display: none">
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
               <ul class="btncheckul">
                  <li>
                     <div class="zc-checkboxwrap">
                        <div class="md-checkbox mandatory-checkbox-div">
                           <input id="checkbox12-24" class="zc-mandatory" type="checkbox">
                           <label for="checkbox12-24">Mark as Mandatory</label>
                        </div>
                     </div>
                  </li>
                  <li>
                     <div class="zc-checkboxwrap">
                        <div class="md-checkbox unique-checkbox-div">
                           <input id="checkbox13-24" class="unique-checkbox" type="checkbox">
                           <label for="checkbox13-24">Mark as Unique</label>
                        </div>
                     </div>
                  </li>
                  <li class="zc-disabled">
                     <div class="zc-checkboxwrap">
                        <div class="md-checkbox search-checkbox-div">
                           <input id="checkbox14-24" class="zc-searchable" type="checkbox" disabled="">
                           <label for="checkbox14-24">Mark as Searchable</label>
                        </div>
                     </div>
                  </li>
               </ul>
               <ul>
                  <li>
                     <a href="javascript:void(0);" class="editpropertiesclick1">
                        <i>
                           <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <path d="M7.00033 3.38824C7.3225 5.17465 8.70912 6.52643 10.792 6.70766M7.9233 2.17744L1.93521 8.28496C1.70911 8.51689 1.4903 8.97372 1.44654 9.28999L1.17667 11.5671C1.08185 12.3894 1.69452 12.9517 2.54058 12.8111L4.88914 12.4246C5.21735 12.3684 5.67685 12.1364 5.90296 11.8975L11.891 5.78994C12.9267 4.73571 13.3935 3.53388 11.7816 2.06498C10.177 0.610142 8.959 1.1232 7.9233 2.17744Z" stroke="#0F1425" stroke-opacity="0.84" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
                           </svg>
                        </i>
                        Edit Properties</a>
                  </li>
                  <li>
                     <a href="javascript:void(0);" class="setpremissionclick">
                        <i>
                           <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <path d="M3.49984 5.83366V4.66699C3.49984 2.73616 4.08317 1.16699 6.99984 1.16699C9.9165 1.16699 10.4998 2.73616 10.4998 4.66699V5.83366M8.45817 9.33366C8.45817 10.1391 7.80525 10.792 6.99984 10.792C6.19442 10.792 5.5415 10.1391 5.5415 9.33366C5.5415 8.52824 6.19442 7.87533 6.99984 7.87533C7.80525 7.87533 8.45817 8.52824 8.45817 9.33366ZM9.9165 12.8337H4.08317C1.74984 12.8337 1.1665 12.2503 1.1665 9.91699V8.75033C1.1665 6.41699 1.74984 5.83366 4.08317 5.83366H9.9165C12.2498 5.83366 12.8332 6.41699 12.8332 8.75033V9.91699C12.8332 12.2503 12.2498 12.8337 9.9165 12.8337Z" stroke="#0F1425" stroke-opacity="0.84" stroke-linecap="round" stroke-linejoin="round">
                              </path>
                           </svg>
                        </i>Set Permission</a>
                  </li>
                  <li class="delete delete-field">
                  <#--  <li class="delete delete-field <#if userDetails.authorities?seq_contains('module_customization_delete') ><#else>d-none</#if>">  -->
                     <a href="javascript:void(0);">
                        <i>
                           <svg width="16" height="17" viewBox="0 0 18 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <path d="M16.5 4.98307C13.725 4.70807 10.9333 4.56641 8.15 4.56641C6.5 4.56641 4.85 4.64974 3.2 4.81641L1.5 4.98307M6.08325 4.14199L6.26659 3.05033C6.39992 2.25866 6.49992 1.66699 7.90825 1.66699H10.0916C11.4999 1.66699 11.6083 2.29199 11.7333 3.05866L11.9166 4.14199M14.7084 7.61621L14.1667 16.0079C14.0751 17.3162 14.0001 18.3329 11.6751 18.3329H6.32508C4.00008 18.3329 3.92508 17.3162 3.83341 16.0079L3.29175 7.61621M7.6084 13.75H10.3834M6.91675 10.417H11.0834" stroke="#0F1425" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                              </path>
                           </svg>
                        </i>
                        Remove Field</a>
                  </li>
               </ul>
            </div>
         </div>
      </div>
   </div>
</li>