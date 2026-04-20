<#include "/main.ftl">
   <@mainFrame title="Fields Dependencies">
      <main class="wrapper-outer crm-main-wrapper zc-responsive-pages zcfix-table">
         <div class="main-inner zc-leadtable zc-main-inner">
            <#include "/settings/moduleOuter.ftl">
            <div class="zc-table-outer">
              <div class="zc-table-box horizental-scroll">
                <div class="zc-table-top">
                  <div class="zc-tbleft">
                    <span>Field dependencies allow you to create dependencies between two pick lists or between a pick list,
                      checkbox, and a multi-select pick list.</span>
                  </div>
                  <div class="zc-tbright">
                    <div class="dote-icon">
                      <ul class="drop-wrap topbarbtnsrow d-flex">
                        <li class="profile_wrap filter-dependencies">
                          <a href="javascript:void(0);" class="zc-btn zc-btn-border filter-click">
                            <i class="zc-icon-05 arrow-top"></i>
                            Filter
                          </a>
                        </li>
                        <li class="<#if org?? && userDetails.authorities?seq_contains('org_${org.id?c}_module_create')><#else>d-none</#if>">
                          <div class="zc-multiactisearch">
                            <div class="multiactionbtn ">
                              <a href="javascript:void(0);" class="open-popup" id="create-new-dependency-button" data-popup-id="NewDependencies"> <i
                                  class="zc-icon-63"></i> New Dependencies</a>
                            </div>
                          </div>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
                <div class="zc-tablewrap">
                  <#include "/settings/fieldDependenciesTable.ftl">
                </div>
                <#--  <div class="pagination field-dependencies-pagination">
                    <ul>
                        <li>
                            <a href="javascript:void(0);" class="prev-btn">
                                <i>
                                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M6.83252 3L1.83252 8L6.83252 13" stroke="#0F1425" stroke-opacity="0.84" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" />
                                        <path d="M14.1675 8H2.16748" stroke="#0F1425" stroke-opacity="0.84" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" />
                                    </svg>
                                </i>
                            </a>
                        </li>
                        <div id = "field-dependencies-page-numbers"></div>
                        <li>
                            <a href="javascript:void(0);" class="next-btn">
                                <i>
                                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M9.16748 3L14.1675 8L9.16748 13" stroke="#0F1425" stroke-opacity="0.84" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" />
                                        <path d="M1.83252 8H13.8325" stroke="#0F1425" stroke-opacity="0.84" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" />
                                    </svg>
                                </i>
                            </a>
                        </li>
                    </ul>
                </div>  -->
              </div>
            </div>
         </div>
      </main>
      <div id="NewDependencies" class="zc-right-fixed-model zc-popup-outer commanfields overlay-custom-class">
        <form action="#">
          <div class="zc-popup-sidebar zc-sm-sidebar">
            <div class="zc-popup-top">
              <div class="zc-popup-title">
                <h2>New Dependency</h2>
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

                      <span class="form-title">Select Form</span>
                      <select class="custom-new-select new-dependency-form-select">
                        <option class='d-none' value="-1">None</option>
                        <#list layoutsList as layout>
                          <option value="${layout.id?c}">${layout.label}</option>
                        </#list>
                      </select>
                    </div>
                  </div>
                </div>
                <div class="zc-createfiled zc-createfiledbg dependenciescard">
                  <div class="row">
                    <div class="col-md-12">
                      <div class="form-group upper-group not-mid">
                        <span class="form-title">Select Parent Field</span>
                        <select class="custom-new-select new-dependency-parent-field-select">
                          <option class='d-none' value="-1">Select field</option>
                        </select>
                      </div>
                      <div class="form-group upper-group not-mid mb0">
                        <span class="form-title">Select Child Field</span>
                        <select class="custom-new-select new-dependency-child-field-select">
                          <option class='d-none' value="-1">Select field</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class="zc-btn-row d-flex align-items-center">
              <a href="javascript:void(0);" class="closepop zc-btn zc-btn-border">Cancel</a>
              <button type="button" class="zc-btn zc-btn-primary" id="new-dependency-continue-button">Continue</button>
            </div>
          </div>
        </form>
      <div class="">&nbsp;</div>
    </div>
      <script>
        var selectedModuleId = ${selectedModuleId?c};
        var layoutIdToFieldsMap = ${layoutIdToFieldsMap};
      </script>
</@mainFrame>
<div id="FilterFieldDependenciesModel" class="zc-right-fixed-model zc-popup-outer overlay-custom-class">
    <form action="#">
        <div class="zc-popup-sidebar zc-sm-sidebar">
            <div class="zc-popup-top">
                <div class="zc-popup-title">
                    <h2>Filters</h2>
                </div>
                <div class="zc-popup-close">
                    <a href="javascript:void(0);" class="zc-close"><i class="zc-icon-03"></i></a>
                </div>
            </div>
            <div class="zc-popup-form">
                <div class="filters-info">
                    <ul>
                      <li>
                          <div class="zc-checkboxwrap">
                              <div class="md-checkbox">
                                  <input id="checkbox-layout-option" type="checkbox" class="trigger"
                                      data-trigger="checkbox_per_layout">
                                  <label class = "layout-option-filter" for="checkbox-layout-option">
                                      Form
                                  </label>
                              </div>
                          </div>
                          <div class="checkbox-Period" id="checkbox_per_layout">
                              <div class="zc-SumoSelect">
                                  <span class="periodtag">Operator</span>
                                  <div class="form-group">
                                    <select class="custom-new-select operationType">
                                      <option value="-1" class='d-none'>Select</option>
                                      <option value="EQ">Equals</option>
                                      <option value="NEQ">Not Equals</option>
                                    </select>
                                  </div>
                              </div>
                              <div class="zc-SumoSelect sumoselect-period">
                                  <span class="periodtag">Value</span>
                                  <div class="form-group">
                                    <select class="custom-new-select">
                                      <option value="-1" class='d-none'>Select</option>
                                      <#list layoutsList as layout>
                                        <option value="${layout.id?c}">${layout.label}</option>
                                      </#list>
                                    </select>
                                  </div>
                              </div>
                          </div>
                      </li>
                      <li>
                          <div class="zc-checkboxwrap">
                              <div class="md-checkbox">
                                  <input id="checkbox-parent-field-option" type="checkbox" class="trigger"
                                      data-trigger="checkbox_per_parent-field">
                                  <label class = "parent-field-option-filter" for="checkbox-parent-field-option">
                                      Parent Field
                                  </label>
                              </div>
                          </div>
                          <div class="checkbox-Period" id="checkbox_per_parent-field">
                              <div class="zc-SumoSelect">
                                  <span class="periodtag">Operator</span>
                                  <div class="form-group">
                                    <select class="custom-new-select operationType">
                                      <option value="-1" class='d-none'>Select</option>
                                      <option value="EQ">Equals</option>
                                      <option value="NEQ">Not Equals</option>
                                    </select>
                                  </div>
                              </div>
                              <div class="zc-SumoSelect sumoselect-period">
                                  <span class="periodtag">Value</span>
                                  <div class="form-group">
                                    <select class="custom-new-select">
                                      <option value="-1" class='d-none'>Select</option>
                                      <#list fieldsList as field>
                                        <option value="${field.id?c}">${field.label}</option>
                                      </#list>
                                    </select>
                                  </div>
                              </div>
                          </div>
                      </li>
                      <li>
                          <div class="zc-checkboxwrap">
                              <div class="md-checkbox">
                                  <input id="checkbox-child-field-option" type="checkbox" class="trigger"
                                      data-trigger="checkbox_per_child-field">
                                  <label class = "child-field-option-filter" for="checkbox-child-field-option">
                                      Child Field
                                  </label>
                              </div>
                          </div>
                          <div class="checkbox-Period" id="checkbox_per_child-field">
                              <div class="zc-SumoSelect">
                                  <span class="periodtag">Operator</span>
                                  <div class="form-group">
                                    <select class="custom-new-select operationType">
                                      <option value="-1" class='d-none'>Select</option>
                                      <option value="EQ">Equals</option>
                                      <option value="NEQ">Not Equals</option>
                                    </select>
                                  </div>
                              </div>
                              <div class="zc-SumoSelect sumoselect-period">
                                  <span class="periodtag">Value</span>
                                  <div class="form-group">
                                    <select class="custom-new-select">
                                      <option value="-1" class='d-none'>Select</option>
                                      <#list fieldsList as field>
                                        <option value="${field.id?c}">${field.label}</option>
                                      </#list>
                                    </select>
                                  </div>
                              </div>
                          </div>
                      </li>
                    </ul>
                </div>
            </div>
            <div class="zc-btn-row d-flex align-items-center">
                <a href="javascript:void(0);" class="closepop zc-btn zc-btn-border zc-close">Cancel</a>
                <button type="button" class="zc-btn zc-btn-primary filter-dependencies-continue">Continue</button>
            </div>
        </div>
    </form>
    <div class="">&nbsp;</div>
</div>
<script type="text/javascript" src="/js/crm/fieldDependencies.js"></script>