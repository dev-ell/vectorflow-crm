<#include "/main.ftl">
  <@mainFrame title="Templates">
    <main class="wrapper-outer crm-main-wrapper super-admin-main zc-responsive-pages">
      <div class="main-inner nomargin">
        <div class="zctabcontent innertemplate">
          <div class="adminform">
            <form action="#">
              <div class="admincheckbar mb0">
                <div class="vectortooltiphover">
                  <a href="/templates/${templateId}/modules" class="backbtn zc-hover-icon">
                    <i class="zc-icon-22"></i>
                  </a>
                  <!-- <span class="vector-tootip">Back to Lead</span> -->
                </div>
                <div class="steplistwrap">
                  <ul class="d-flex">
                    <li class="done">
                      <div onclick="location.href='javascript:void(0);';">
                        <div class="line">
                          <span class="cricle"></span>
                        </div>
                        <div class="text-step">Define</div>
                      </div>
                    </li>
                    <li class="done">
                      <div onclick="location.href='javascript:void(0);';">
                        <div class="line">
                          <span class="cricle"><span class="sonar-wave sonar-wave1"></span>
                            <span class="sonar-wave sonar-wave2"></span>
                            <span class="sonar-wave sonar-wave3"></span></span>
                        </div>
                        <div class="text-step">Roles </div>
                      </div>
                    </li>
                    <li class="active">
                      <div onclick="location.href='javascript:void(0);';">
                        <div class="line">
                          <span class="cricle"></span>
                        </div>
                        <div class="text-step">Modules </div>
                      </div>
                    </li>
                    <!-- <li class="">
                              <div onclick="location.href='javascript:void(0);';">
                                  <div class="line">
                                    <span class="cricle"></span>
                                  </div>
                                  <div class="text-step">Conversion Mapping</div>
                              </div>
                            </li> -->
                    <li class="">
                      <div onclick="location.href='javascript:void(0);';">
                        <div class="line">
                          <span class="cricle"></span>
                        </div>
                        <div class="text-step">Pipeline</div>
                      </div>
                    </li>
                    <li class="">
                      <div onclick="location.href='javascript:void(0);';">
                        <div class="line">
                          <span class="cricle"></span>
                        </div>
                        <div class="text-step">Reports</div>
                      </div>
                    </li>
                    <li class="">
                      <div onclick="location.href='javascript:void(0);';">
                        <div class="line">
                          <span class="cricle"></span>
                        </div>
                        <div class="text-step">Dashboards</div>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
              <div class="zc-table-outer stepstablewrap">
                <div class="zc-table-box zc-role-form">
                  <div class="zc-table-top">
                    <div class="zc-tbleft">
                      <h2 class="zc-title">Link Modules
                        <!-- <span class="smalltext">(for Leads Module)</span> -->
                      </h2>
                      <span>You can link fields to copy data to the target module from the source module.</span>
                    </div>
                    <div class="zc-tbright d-flex">
                      <div class="zc-rightinside d-flex">
                        <a href="javascript:void(0);" class="zc-btn zc-btn-primary newLinkClick"> <i> <svg width="20" height="21" viewBox="0 0 20 21" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M5 10.5H15" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
                          <path d="M10 15.5V5.5" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
                          </svg></i> New Module Link
                        </a>
                      </div>
                  </div>
                  </div>
                  <div id = "template-module-links-wrapper">
                    <#include "/adminTemplates/templateLinkModulesList.ftl" />
                  </div>
                </div>
              </div>
              <div class="zc-btn-group d-flex align-items-center fixedgrup">
                <a href="/templates/${templateId}/modules" class="closepop zc-btn zc-btn-border">Back to Module</a>
                <!-- <button type="submit" class="zc-btn zc-btn-primary ">Continue</button>  -->
              </div>
            </form>
          </div>
        </div>
      </div>
    </main>
  </@mainFrame>
  <div id="EditLinkingModel" class="zc-right-fixed-model zc-popup-outer overlay-custom-class">
    <input type="text" class="edit-module-link-id-input" val="" hidden>
    <form action="#">
      <div class="zc-popup-sidebar zc-sm-sidebar">
        <div class="zc-popup-top">
          <div class="zc-popup-title">
            <h2>Edit Linking</h2>
          </div>
          <div class="zc-popup-close">
            <a href="#" class="zc-close"><i class="zc-icon-03"></i></a>
          </div>
        </div>
        <div class="zc-popup-form editlinkingpage">
          <div class="zc-createfiled">
            <div class="zc-retitle">
              <h4>Source Module</h4>
              <div class="vectortooltiphover">
                <a href="javascript:void(0)" class="zc-hover-icon">
                  <img src="/images/i.svg" alt="i.svg">
                </a>
                <span class="vector-tootip">This defines the module and field from which the data will be automatically copied</span>
              </div>
            </div>
            <div class="row">
              <div class="col-md-12">
                <div class="form-group upper-group not-mid">
                  <span class="form-title">Module</span>
                  <div class="form-group upper-group not-mid zc-customselect">
                    <select class="custom-new-select-3 module-link-source-module-list">
                      <option value="-1">None</option>
                      <#list templateModules as module>
                        <option value="${module.id?c}">${module.label}</option>
                      </#list>
                    </select>
                    <@moduleLinkFieldValidation "Source Module"/>
                  </div>
                </>
              </div>
              <div class="col-md-12">
                <div class="form-group upper-group not-mid">
                  <span class="form-title">Field</span>
                  <div class="form-group upper-group not-mid zc-customselect">
                    <select class="custom-new-select-3 module-link-source-field-list">
                      <option value="-1">None</option>
                    </select>
                    <@moduleLinkFieldValidation "Source Field"/>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="zc-createfiled">
            <div class="zc-retitle">
              <h4>Target Module</h4>
              <div class="vectortooltiphover">
                <a href="javascript:void(0)" class="zc-hover-icon">
                  <img src="/images/i.svg" alt="i.svg">
                </a>
                <span class="vector-tootip">This defines the module and field to which the data will be automatically copied to</span>
              </div>
            </div>
            <div class="row">
              <div class="col-md-12">
                <div class="form-group upper-group not-mid">
                  <span class="form-title">Module</span>
                  <div class="form-group upper-group not-mid zc-customselect">
                    <select class="custom-new-select-3 module-link-target-module-list">
                      <option value="-1">None</option>
                    </select>
                    <@moduleLinkFieldValidation "Target Module"/>
                  </div>
                </div>
              </div>
              <div class="col-md-12">
                <div class="form-group upper-group not-mid">
                  <span class="form-title">Field</span>
                  <div class="form-group upper-group not-mid zc-customselect">
                    <select class="custom-new-select-3 module-link-target-field-list">
                      <option value="-1">None</option>
                    </select>
                    <@moduleLinkFieldValidation "Target Field"/>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="zc-btn-row d-flex align-items-center">
          <a href="javascript:void(0);" class="closepop zc-btn zc-btn-border">Cancel</a>
          <button type="button" class="zc-btn zc-btn-primary continuesaveclk">Save</button>
        </div>
      </div>
    </form>
    <div class="">&nbsp;</div>
  </div>
  <div id="AddLinkingModel" class="zc-right-fixed-model zc-popup-outer overlay-custom-class">
    <form action="#">
      <div class="zc-popup-sidebar zc-sm-sidebar">
        <div class="zc-popup-top">
          <div class="zc-popup-title">
            <h2>Add Linking</h2>
            <!-- <a href="#">Edit Page Layout</a> -->
          </div>
          <div class="zc-popup-close">
            <a href="#" class="zc-close"><i class="zc-icon-03"></i></a>
          </div>
        </div>
        <div class="zc-popup-form editlinkingpage">
          <div class="zc-createfiled">
            <div class="zc-retitle">
              <h4>Source Module</h4>
              <div class="vectortooltiphover">
                <span class="infopt infocricleouter vectortooltiphover">
                  <span class="infocricle">
                      <svg width="2" height="8" viewBox="0 0 2 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M1.00062 1.72008C0.753958 1.72008 0.547292 1.64341 0.380625 1.49008C0.220625 1.33008 0.140625 1.13341 0.140625 0.900078C0.140625 0.666745 0.220625 0.473412 0.380625 0.320078C0.547292 0.160078 0.753958 0.0800781 1.00062 0.0800781C1.24729 0.0800781 1.45062 0.160078 1.61063 0.320078C1.77729 0.473412 1.86063 0.666745 1.86063 0.900078C1.86063 1.13341 1.77729 1.33008 1.61063 1.49008C1.45062 1.64341 1.24729 1.72008 1.00062 1.72008ZM1.69063 2.38008V7.92008H0.290625V2.38008H1.69063Z" fill="#0F1425" fill-opacity="0.84"></path>
                      </svg>
                  </span>
                  <span class="vector-tootip">
                      This defines the module and field from which the data will be automatically copied
                  </span>
                </span>
              </div>
            </div>
            <div class="row">
              <div class="col-md-12">
                <div class="form-group upper-group not-mid ">
                  <span class="form-title">Module</span>
                  <div class="form-group upper-group not-mid zc-customselect">
                    <select class="custom-new-select-3 module-link-source-module-list">
                      <option value="-1">None</option>
                      <#list templateModules as module>
                        <option value="${module.id?c}">${module.label}</option>
                      </#list>
                    </select>
                    <@moduleLinkFieldValidation "Source Module"/>
                  </div>
                </div>
              </div>
              <div class="col-md-12">
                <div class="form-group upper-group not-mid">
                  <span class="form-title">Field</span>
                  <div class="form-group upper-group not-mid zc-customselect">
                    <select class="custom-new-select-3 module-link-source-field-list">
                      <option value="-1">None</option>
                    </select>
                    <@moduleLinkFieldValidation "Source Field"/>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="zc-createfiled">
            <div class="zc-retitle">
              <h4>Target Module</h4>
              <div class="vectortooltiphover">
                <a href="javascript:void(0)" class="zc-hover-icon">
                  <img src="/images/i.svg" alt="i.svg">
                </a>
                <span class="vector-tootip">This defines the module and field to which the data will be automatically copied to</span>
              </div>
            </div>
            <div class="row">
              <div class="col-md-12">
                <div class="form-group upper-group not-mid">
                  <span class="form-title">Module</span>
                  <div class="form-group upper-group not-mid zc-customselect">
                    <select class="custom-new-select-3 module-link-target-module-list">
                      <option value="-1">None</option>
                    </select>
                    <@moduleLinkFieldValidation "Target Module"/>
                  </div>
                </div>
              </div>
              <div class="col-md-12">
                <div class="form-group upper-group not-mid">
                  <span class="form-title">Field</span>
                  <div class="form-group upper-group not-mid zc-customselect">
                    <select class="custom-new-select-3 module-link-target-field-list">
                      <option value="-1">None</option>
                    </select>
                    <@moduleLinkFieldValidation "Target Field"/>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="zc-btn-row d-flex align-items-center">
          <a href="javascript:void(0);" class="closepop zc-btn zc-btn-border">Cancel</a>
          <button type="button" class="zc-btn zc-btn-primary continuesaveclk">Save</button>
        </div>
      </div>
    </form>
    <div class="">&nbsp;</div>
  </div>
  <script>
  var templateId = ${templateId?c};
  var enablePagination = false;
  </script>
  <#macro moduleLinkFieldValidation message>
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
      <span class='error-msg-tag'>${message} cannot be empty</span>
  </span>
  </#macro>
  <script src="/js/crm/templates.js"></script>
  <script type="text/javascript" src="/js/crm/templateModuleLinks.js"></script>
