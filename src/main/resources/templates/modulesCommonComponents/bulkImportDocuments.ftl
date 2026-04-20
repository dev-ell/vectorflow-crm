<div id="ImportLeadBulkModel" class="zc-right-fixed-model zc-popup-outer inportleadbulk ">
   <form id="documnetImportForm"action="#" method="POST" enctype="multipart/form-data">
   <#--  <input type="hidden" name="${_csrf.parameterName}" value="${_csrf.token}" />  -->
      <div class="zc-popup-sidebar zc-lg-sidebar">

         <div class="zc-popup-top">
            <div class="zc-popup-title">
               <h2>Import Documents in Bulk</h2>
               <!-- <a href="javascript:void(0);">Edit Page Form</a> -->
            </div>
            <div class="zc-popup-close">
               <a href="javascript:void(0);" class="zc-close"><i class="zc-icon-03"></i></a>
            </div>
         </div>
         <div class="zc-popup-form ">

            <div class="importleadsource-outer">
               <div class="import-group">
                  <h3 class="label-heading">Select the source of Import Lead</h3>
                  <div class="radio-tile-group ">
                     <div class="input-container">
                        <input id="radio_excel" class="radio-button" type="radio" name="radio" checked>
                        <div class="radio-tile">
                           <div class="check-icon">
                              <img src="/images/check.png" alt="img">
                           </div>
                           <label for="radio_excel" class="radio-tile-label" id="excel-btn">
                              <img src="/images/excel-icon1.png" alt="img">
                              CSV File
                           </label>
                        </div>
                     </div>
                     <div class="input-container d-none">
                        <input id="radio_api" class="radio-button" type="radio" name="radio">
                        <div class="radio-tile">
                           <div class="check-icon">
                              <img src="/images/check.png" alt="img">
                           </div>
                           <label for="radio_api" class="radio-tile-label" id="api-btn">
                              <img src="/images/spreadsheeturl.png" alt="img">
                              Spreadsheet URL
                           </label>
                        </div>
                     </div>
                  </div>
               </div>
               <div class="import-group">
                  <h3 class="label-heading">Import via CSV/Excel <a href="data:text/csv;charset=utf-8,Encoded_CSV_Content" download="data.csv" class="samplefile">Download a sample file</a></h3>

                  <div class="upload-attach-file">
                     <span class="uploaded-file">Upload file</span>
                     <label for="attach_file"><i><img src="/images/attach.svg" alt=""></i> Upload</label>
                     <input class="form-control" type="file" id="attach_file" name="file">
                  </div>
               </div>

               <div class="otherdata">
                  <div class="import-group">
                     <h3 class="label-heading">Column Mapping</h3>

                     <ul class="column-mapping-list">
                        <li class="col-row">
                           <div class="cellcol">Column In Leads</div>
                           <div class="cellcol swapicobox"></div>
                           <div class="cellcol">Columns In Data File</div>
                        </li>
                        <#list mandatoryFields as mField>
                        <li class="col-row mapping-row mapping-row-mand">
                           <div class="cellcol">
                              <div class="filterwrapbox">
                                 <div class="filter-by">
                                    <!-- <span class="form-title">Lead Name  <span class="lead-wrap">(mandatory)</span></span> -->
                                    <select name="sources" class="form-control custom-new-select zc-sumo">
                                          <option selected value="${mField.virtualIdentifier}">${mField.label}</option>
                                       <#list mandatoryFields as f>
                                          <#if f.label==mField.label>
                                             <#continue>
                                          </#if>
                                          <option value="${f.virtualIdentifier}">${f.label}</option>
                                       </#list>
                                    </select>
                                 </div>
                              </div>
                           </div>
                           <div class="cellcol swapicobox">
                              <img src="/images/arrow-swap-horizontal.svg" alt="swap">
                           </div>
                           <div class="cellcol">
                              <div class="filterwrapbox">
                                 <div class="filter-by">
                                    <select data-field-virtualId="${mField.virtualIdentifier}" name="sources" class="form-control custom-new-select custom-options">
                                       <option value="" selected></option>
                                    </select>
                                 </div>
                              </div>
                           </div>
                        </li>
                        </#list>
                        <#list nonMandatoryFields as field>
                        <li class="col-row mapping-row">
                           <div class="cellcol">
                              <div class="filterwrapbox">
                                 <div class="filter-by">
                                    <!-- <span class="form-title">Lead Name  <span class="lead-wrap">(mandatory)</span></span> -->
                                    <select class="form-control custom-new-select ss zc-sumo">
                                       <option selected value="${field.virtualIdentifier}">${field.label}</option>
                                       <#list nonMandatoryFields as f>
                                       <#if f.label == field.label>
                                          <#continue>
                                       </#if>
                                       <option value="${f.virtualIdentifier}">${f.label}</option>
                                       </#list>
                                    </select>
                                 </div>
                              </div>
                           </div>
                           <div class="cellcol swapicobox">
                              <img src="/images/arrow-swap-horizontal.svg" alt="swap">
                           </div>
                           <div class="cellcol">
                              <div class="filterwrapbox">
                                 <div class="filter-by">
                                    <select  data-field-virtualId="${field.virtualIdentifier}" class="form-control custom-new-select custom-options" name="fieldIdToNameMapping['${field.virtualIdentifier}']">
                                       <option></option>
                                    </select>
                                 </div>
                              </div>
                           </div>
                        </li>
                        </#list>
                     </ul>
                  </div>

                  <div class="addtagsumeryouter">
                     <div class="tagflexrowpart">
                        <div class="zc-checkbox twolinecheckbox">
                           <div class="md-checkbox">
                              <input id="addtagcheck" type="checkbox">
                              <label for="addtagcheck">Add Tags
                                 <span>Tags organize digital content by topic, type, and trend for easy search.</span>
                              </label>
                           </div>
                        </div>
                        <div class="tagorganizewrap tag-adder-popup d-none">
                           <div class="manage-tag-editerwrap">
                              <div class="addon-newtag">
                                 <div class="tag-adder">
                                    <div class="adder-wrap">
                                       <!-- <span class="taglabel">Enter Tag Name</span> -->
                                       <div class="zcnew-tag">
                                          <div class="selection-items select-item-list">
                                             <div class="add-tag-dropdown">
                                                <div class="selected_list">

                                                </div>

                                                <input type="text" maxlength="25" value="" id="tagger2" placeholder="" autocomplete="off" data-search>
                                                <div class="options_list">
                                                   <ul class="drop-wrap" >
                                                      <li class="profile_wrap dropdownsubmenu" id="openTag">
                                                         <a href="javascript:void(0);" class="zc-btn zc-btn-border zcright-arrow">
                                                            <span class="color-dot">
                                                            </span>
                                                            <i class="arrow">
                                                               <svg width="9" height="6" viewBox="0 0 9 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                  <path d="M0 0.910156H8.36L4.18 5.09016L0 0.910156Z" fill="#0F1425" />
                                                               </svg>
                                                            </i>
                                                         </a>
                                                         <div class="new-tag" id="message2">
                                                            <p>New Tag<span></span></p>
                                                         </div>
                                                      </li>
                                                   </ul>
                                                   <#list tags as tag>
                                                   <div class="option option-${tag.id?c}" data-tag-id="${tag.id?c}" data-value="${tag.label}">
                                                      <span class="zc-green-badge" style="background-color:${tag.color}; color:black;">
                                                         <span class="tag-label">${tag.label}</span>
                                                         <a href="javascript:void(0);" class="remove_item remove_item-1">
                                                            <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                               <path d="M2.9165 7.08398L7.0832 2.91729" stroke="#1B3943" stroke-width="0.9" stroke-linecap="round"
                                                                  stroke-linejoin="round" />
                                                               <path d="M7.0832 7.08271L2.9165 2.91602" stroke="#1B3943" stroke-width="0.9" stroke-linecap="round"
                                                                  stroke-linejoin="round" />
                                                            </svg>
                                                         </a>
                                                      </span>
                                                   </div>
                                                   </#list>
                                                </div>
                                                <div class="btnsubmenu">
                                                   <h3>Color</h3>
                                                   <p>Hit ‘Return’ to save this tag and Esc to cancel</p>
                                                   <ul>
                                                      <li>
                                                         <a href="javascript:void(0)">
                                                            <span class="select-color-dot greydot active">
                                                               <img class="select-color" src="/images/check1.svg" alt="">
                                                            </span>
                                                         </a>
                                                      </li>
                                                      <li>
                                                         <a href="javascript:void(0)">
                                                            <span class="select-color-dot hardpinkdot">
                                                               <img class="select-color" src="/images/check1.svg" alt="">
                                                            </span>
                                                         </a>
                                                      </li>
                                                      <li>
                                                         <a href="javascript:void(0)">
                                                            <span class="select-color-dot yellowdot">
                                                               <img class="select-color" src="/images/check1.svg" alt="">
                                                            </span>
                                                         </a>
                                                      </li>
                                                      <li>
                                                         <a href="javascript:void(0)">
                                                            <span class="select-color-dot lightylwdot">
                                                               <img class="select-color" src="/images/check1.svg" alt="">
                                                            </span>
                                                         </a>
                                                      </li>
                                                      <li>
                                                         <a href="javascript:void(0)">
                                                            <span class="select-color-dot greendot">
                                                               <img class="select-color" src="/images/check1.svg" alt="">
                                                            </span>
                                                         </a>
                                                      </li>
                                                      <li>
                                                         <a href="javascript:void(0)">
                                                            <span class="select-color-dot bluedot">
                                                               <img class="select-color" src="/images/check1.svg" alt="">
                                                            </span>
                                                         </a>
                                                      </li>
                                                      <li>
                                                         <a href="javascript:void(0)">
                                                            <span class="select-color-dot purpledot">
                                                               <img class="select-color" src="/images/check1.svg" alt="">
                                                            </span>
                                                         </a>
                                                      </li>
                                                      <li>
                                                         <a href="javascript:void(0)">
                                                            <span class="select-color-dot drkgrndot">
                                                               <img class="select-color" src="/images/check1.svg" alt="">
                                                            </span>
                                                         </a>
                                                      </li>
                                                      <li>
                                                         <a href="javascript:void(0)">
                                                            <span class="select-color-dot ltpinkdot">
                                                               <img class="select-color" src="/images/check1.svg" alt="">
                                                            </span>
                                                         </a>
                                                      </li>
                                                   </ul>
                                                </div>
                                             </div>
                                          </div>
                                       </div>
                                    </div>
                                    <div class="upper-group error-div d-none">
                                       <span class="error-text">Please provide a valid tag label</span>
                                    </div>
                                 </div>
                              </div>
                           </div>
                        </div>
                     </div>

                  </div>
               </div>

            </div>

         </div>
         <div class="zc-btn-row d-flex align-items-center">
            <a href="javascript:void(0);" class="closepop zc-btn zc-btn-border zc-close">Cancel</a>
            <button type="button" class="zc-btn zc-btn-primary impprevclick">Preview & Continue </button>
         </div>

      </div>
   </form>
   <div class="zc-overlay">&nbsp;</div>
</div>

<#--  <script type="text/javascript" src="/js/crm/leadsModule/bulkImportDocuments.js"></script>  -->
