<#include "/main.ftl">
  <@mainFrame title="Fields Permissions List">
      <main class="wrapper-outer crm-main-wrapper zc-responsive-pages zcfix-table">
        <input type="text" class="dependency-id-for-dependency" value=${dependency.id?c} hidden>
        <input type="text" class="layout-id-for-dependency" value=${dependency.layoutId?c} hidden>
        <input type="text" class="parent-field-id-for-dependency" value=${parentField.id?c} hidden>
        <input type="text" class="child-field-id-for-dependency" value=${childField.id?c} hidden>
        <div class="main-inner zc-leadtable zc-main-inner dependency-page-warp  nospace">
          <div class="zc-pipelinetop fieldleadwrap">
            <div class="zc-pipeline">
              <div class="pipeline-left">
                <div class="pipeline-title">
                  <a href="/settings/module/${selectedModuleId?c}/field-dependencies" class="backbtn"><i class="zc-icon-22"></i></a>
                  <h2>Add New Dependency</h2>
                </div>
                <div class="leadiner">
                  <div class="leadname">
                    <#--  <h3>It is for Standard Form </h3>  -->
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="zc-table-outer">
            <div class="zc-table-box horizental-scroll">
              <div class="zc-table-top import-tabletop dependencytop">
                <h2>Edit <#if childField??>${childField.label}</#if> Dependency on <#if parentField??>${parentField.label}</#if></h2>
                <div class="stateselectrow d-flex">
                  <ul>
                    <li class='parent-field-li'>
                      <div class="form-group upper-group not-mid">
                        <span class="form-title">Select 
                          <#if parentField??>
                            ${parentField.label}
                          </#if>
                        </span>
                        <select class="custom-new-select parent-field-select">
                          <option value="null" class='d-none'>Select field</option>
                          <#if parentField?? && parentField.fieldConf.type=="checkbox">
                            <option value="TRUE">TRUE</option>
                            <option value="FALSE">FALSE</option>
                            <#elseif parentField??>
                              <#list parentField.fieldConf.listOfOptions as option>
                                  <option value="${option}">${option}</option>
                              </#list>
                          </#if>
                        </select>
                      </div>
                    </li>
                    <li class='child-field-li'>
                      <div class="form-group upper-group not-mid">
                        <span class="form-title">Select City</span>
                        <select class="custom-new-select child-field-select" multiple>
                          <#if childField??>
                              <#list childField.fieldConf.listOfOptions as option>
                                  <option value="${option}">${option}</option>
                              </#list>
                          </#if>
                        </select>
                      </div>
                    </li>
                    <li class='add-new-dependency-button'>
                      <button class="zc-btn zc-btn-border"><i>
                          <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path id="Vector" d="M4 8.52246H12" stroke="#2776DF" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                            <path id="Vector_2" d="M8 12.5225V4.52246" stroke="#2776DF" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                          </svg>
                        </i> Add Dependency</button>
                    </li>
                  </ul>
                </div>
              </div>
              <div class="zc-table-top dependenc-top-border">
                <div class="zc-tbleft">
                  <span>This page lets you map a parent field value with child field values. The child field will only contain the values as per the dependencies created.</span>
                </div>
                <div class="zc-tbright">
                  <div class="dote-icon">
                    <ul class="drop-wrap topbarbtnsrow d-flex">
                      <li>
                        <div class="zc-multiactisearch">
                          <div class="form-group searchbox">
                            <button class="btn-search">
                              <i><img src="/images/search-normal.svg" alt="search-normal.svg"></i>
                            </button>
                            <input class="form-control" type="text" value="" placeholder="Search...">
                          </div>
                        </div>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              <div class="zc-tablewrap">
              <input type="text" id="selected-module-id-create-field-dependency-page" value="${selectedModuleId?c}" hidden>
                <table class="hovertable dependencytable">
                  <thead>
                    <tr class="dependRow">
                      <th class="state-name">${parentField.label}</th>
                      <th class="city">${childField.label}</th>
                      <th class="invi-btn">&nbsp;</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr class="dependRow d-none row-to-clone-field-dependency-add">
                      <td class="layout-name"><span class="tdname"><a href="#" class='search-field-name'>Assam</a></span>
                      </td>
                      <td>
                        <div class="tdname">
                          <div class="morecitywrap">
                            <ul>
                              <li >Adoni</li>
                            </ul>
                          </div>
                        </div>
                      </td>
                      <td class="invi-btn zc-actiontd">
                        <div class="actionouter vectortooltiphover">
                          <a href="javascript:void(0)" class="zc-action-dots zc-tooltip-trigger editcitystatejs"
                            data-tooltip="Edit">
                            <i>
                              <img src="/images/editicon.svg" alt="editicon.svg">
                            </i>
                          </a>
                        </div>
                        <div class="actionouter vectortooltiphover">
                          <a href="javascript:void(0)" class="zc-action-dots zc-remove-delate zc-tooltip-trigger"
                            data-tooltip="Delete">
                            <i>
                              <svg width="16" height="17" viewBox="0 0 18 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path
                                  d="M16.5 4.98307C13.725 4.70807 10.9333 4.56641 8.15 4.56641C6.5 4.56641 4.85 4.64974 3.2 4.81641L1.5 4.98307M6.08325 4.14199L6.26659 3.05033C6.39992 2.25866 6.49992 1.66699 7.90825 1.66699H10.0916C11.4999 1.66699 11.6083 2.29199 11.7333 3.05866L11.9166 4.14199M14.7084 7.61621L14.1667 16.0079C14.0751 17.3162 14.0001 18.3329 11.6751 18.3329H6.32508C4.00008 18.3329 3.92508 17.3162 3.83341 16.0079L3.29175 7.61621M7.6084 13.75H10.3834M6.91675 10.417H11.0834"
                                  stroke="#0F1425" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
                              </svg>
                            </i>
                          </a>
                        </div>
                      </td>
                      <td class="overlaycolbox d-none">
                        <div class="overlaylistpt d-flex">
                          <ul>
                            <li>
                              <div class="form-group">
                                <select class="custom-new-select edit-dependency-parent">
                                  <#if parentField?? && parentField.fieldConf.type=="checkbox">
                                    <option value="TRUE">TRUE</option>
                                    <option value="FALSE">FALSE</option>
                                    <#elseif parentField??>
                                      <#list parentField.fieldConf.listOfOptions as option>
                                          <option value="${option}">${option}</option>
                                      </#list>
                                  </#if>
                                </select>
                              </div>
                            </li>
                            <li>
                              <div class="form-group edit-dependency-child">
                                <select class="custom-new-select" multiple>
                                  <#if childField??>
                                      <#list childField.fieldConf.listOfOptions as option>
                                          <option value="${option}">${option}</option>
                                      </#list>
                                  </#if>
                                </select>
                              </div>
                            </li>
                            <li class="btnlist">
                              <button class="zc-btn zc-btn-primary hideoverlaytdjs">Save</button>
                              <button class="zc-btn zc-btn-border hideoverlaytdjs">Cancel</button>
                            </li>
                          </ul>
                        </div>
                      </td>
                    </tr>
                    <#list dependency.fieldDependencyConf as conf>
                      <tr class="dependRow">
                        <td class="layout-name"><span class="tdname"><a href="#" class='search-field-name'>${conf.parentFieldValue}</a></span>
                        </td>
                        <td>
                          <div class="tdname">
                            <div class="morecitywrap">
                              <ul>
                                <#list conf.childFieldValues as value>
                                  <li>${value}<#if value?counter != conf.childFieldValues?size>, </#if></li>
                                </#list>
                              </ul>
                            </div>
                          </div>
                        </td>
                        <td class="invi-btn zc-actiontd">
                          <div class="actionouter vectortooltiphover">
                            <a href="javascript:void(0)" class="zc-action-dots zc-tooltip-trigger editcitystatejs"
                              data-tooltip="Edit">
                              <i>
                                <img src="/images/editicon.svg" alt="editicon.svg">
                              </i>
                            </a>
                          </div>
                          <div class="actionouter vectortooltiphover">
                            <a href="javascript:void(0)" class="zc-action-dots zc-remove-delate zc-tooltip-trigger"
                              data-tooltip="Delete">
                              <i>
                                <svg width="16" height="17" viewBox="0 0 18 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                  <path
                                    d="M16.5 4.98307C13.725 4.70807 10.9333 4.56641 8.15 4.56641C6.5 4.56641 4.85 4.64974 3.2 4.81641L1.5 4.98307M6.08325 4.14199L6.26659 3.05033C6.39992 2.25866 6.49992 1.66699 7.90825 1.66699H10.0916C11.4999 1.66699 11.6083 2.29199 11.7333 3.05866L11.9166 4.14199M14.7084 7.61621L14.1667 16.0079C14.0751 17.3162 14.0001 18.3329 11.6751 18.3329H6.32508C4.00008 18.3329 3.92508 17.3162 3.83341 16.0079L3.29175 7.61621M7.6084 13.75H10.3834M6.91675 10.417H11.0834"
                                    stroke="#0F1425" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
                                </svg>
                              </i>
                            </a>
                          </div>
                        </td>
                        <td class="overlaycolbox d-none">
                          <div class="overlaylistpt d-flex">
                            <ul>
                              <li>
                                <div class="form-group">
                                  <select class="custom-new-select edit-dependency-parent">
                                    <#if parentField?? && parentField.fieldConf.type=="checkbox">
                                      <option value="TRUE">TRUE</option>
                                      <option value="FALSE">FALSE</option>
                                      <#elseif parentField??>
                                        <#list parentField.fieldConf.listOfOptions as option>
                                            <option value="${option}">${option}</option>
                                        </#list>
                                    </#if>
                                  </select>
                                </div>
                              </li>
                              <li>
                                <div class="form-group">
                                  <select class="custom-new-select edit-dependency-child" multiple>
                                    <#if childField??>
                                        <#list childField.fieldConf.listOfOptions as option>
                                            <option value="${option}">${option}</option>
                                        </#list>
                                    </#if>
                                  </select>
                                </div>
                              </li>
                              <li class="btnlist">
                                <button class="zc-btn zc-btn-primary hideoverlaytdjs">Save</button>
                                <button class="zc-btn zc-btn-border hideoverlaytdjs">Cancel</button>
                              </li>
                            </ul>
                          </div>
                        </td>
                      </tr>
                    </#list>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
        <div class="zc-btn-row d-flex align-items-center fixeddependenciesbtns">
          <a href="/settings/module/${selectedModuleId?c}/field-dependencies" class="zc-btn zc-btn-border">Cancel</a>
          <button type="button" class="zc-btn zc-btn-primary successclkjs open-popup" data-popup-id="EditFieldDependency">Save</button>
        </div>
      </main>
  </@mainFrame>
<script type="text/javascript" src="/js/crm/fieldDependencies.js"></script>