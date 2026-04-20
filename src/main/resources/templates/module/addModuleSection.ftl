<div id="addNewModuleInLayout" class="zc-right-fixed-model zc-popup-outer overlay-custom-class">
  <form action="javascript:void(0);">
    <div class="zc-popup-sidebar zc-sm-sidebar">
      <div class="zc-popup-top">
        <div class="zc-popup-title">
          <i class="zc-mail"><img src="/images/module.svg" alt="popup"></i>
          <h2>Module</h2>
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
                <input class="form-control module-section-label" type="text" value="">
                <@errorBlock />
              </div>
            </div>
            <div class="col-md-12">
              <div class="form-group upper-group not-mid selectmoduleclk">
                <span class="form-title">Select Module </span>
                <select class="custom-new-select ">
                  <option value="none" class="d-none" selected>Select Module</option>
                </select>
                <@errorBlock />
              </div>
            </div>
            <div class="col-md-12 filterchemain">
              <div class="filtercheckouter">
                <div class="displayformhead">
                  <h2>Select fields to display in form</h2>
                  <div class="zc-search-input">
                    <button type="button" class="zc-search-button">
                      <i>
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path
                            d="M6.70817 12.2503C9.76875 12.2503 12.2498 9.76924 12.2498 6.70866C12.2498 3.64808 9.76875 1.16699 6.70817 1.16699C3.64759 1.16699 1.1665 3.64808 1.1665 6.70866C1.1665 9.76924 3.64759 12.2503 6.70817 12.2503Z"
                            stroke="#0F1425" stroke-opacity="0.55" stroke-width="1.3" stroke-linecap="round"
                            stroke-linejoin="round"></path>
                          <path d="M12.8332 12.8337L11.6665 11.667" stroke="#0F1425" stroke-opacity="0.55" stroke-width="1.3"
                            stroke-linecap="round" stroke-linejoin="round"></path>
                        </svg>
                      </i>
                      <!-- <img src="images/search-normal.svg" alt="search-normal.svg"> -->
                    </button>
                    <div class="zc-search-input-form">
                      <input type="text" value="" placeholder="Search">
                      <button type="button" class="iclose">
                        <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M1.46436 8.53493L8.53542 1.46387M8.53542 8.53493L1.46436 1.46387" stroke="#0F1425"
                            stroke-opacity="0.55" stroke-linecap="round" stroke-linejoin="round"></path>
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
                <div class="filters-info horizental-scroll">
                  <ul id="module-section-fields">
                    <li class="li-to-clone d-none">
                      <div class="zc-checkboxwrap">
                        <i class="dotsgroup">
                          <img src="/images/groupdot.svg" alt="groupdot.svg">
                        </i>
                        <div class="md-checkbox ">
                          <input id="df01" type="checkbox" checked="">
                          <label for="df01">Mobile Number</label>
                        </div>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div class="col-md-12">
              <div class="zc-checkbox allowcheckclk checkboxwithicon">
                <div class="md-checkbox">
                  <input id="add-new-section-prop-array-chkbx" type="checkbox" />
                  <label for="add-new-section-prop-array-chkbx"><span class="iconpanel">
                      <img src="/images/allowmultiple.svg" alt="" /></span>
                    <small class="largetext">Allow Multiple Entries
                      <span class="infopt infocricleouter vectortooltiphover">
                        <span class="infocricle">
                          <svg width="2" height="8" viewBox="0 0 2 8" fill="none" xmlns="http://www.w3.org/2000/svg">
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
              </div>
            </div>
            
          </div>
        </div>
      </div>
      <div class="zc-btn-row d-flex align-items-center">
        <a href="javascript:void(0);" class="closepop zc-btn zc-btn-border">Cancel</a>
        <button type="button" class="zc-btn zc-btn-primary"> Add</button>
      </div>
    </div>
  </form>
  <div class="">&nbsp;</div>
</div>
<#macro errorBlock>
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
    <span class='error-msg-tag'>Module name already exists</span>
  </span>
</#macro>
<#macro freezeTooltip>
  <div class="freezebox"><span class="txtitlaic">Freeze</span> <span
      class="infopt infocricleouter vectortooltiphover">
      <span class="infocricle">
        <svg width="2" height="8" viewBox="0 0 2 8" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M1.00062 1.72008C0.753958 1.72008 0.547292 1.64341 0.380625 1.49008C0.220625 1.33008 0.140625 1.13341 0.140625 0.900078C0.140625 0.666745 0.220625 0.473412 0.380625 0.320078C0.547292 0.160078 0.753958 0.0800781 1.00062 0.0800781C1.24729 0.0800781 1.45062 0.160078 1.61063 0.320078C1.77729 0.473412 1.86063 0.666745 1.86063 0.900078C1.86063 1.13341 1.77729 1.33008 1.61063 1.49008C1.45062 1.64341 1.24729 1.72008 1.00062 1.72008ZM1.69063 2.38008V7.92008H0.290625V2.38008H1.69063Z"
            fill="#0F1425" fill-opacity="0.84"></path>
        </svg>
      </span>
      <span class="vector-tootip">
        This is added as the search field for this module hence cannot be removed
      </span>
    </span>
  </div>
</#macro>
<#macro mandatoryTooltip>
  <div class="freezebox"><span class="txtitlaic">Mandatory</span>
    <span class="infopt infocricleouter vectortooltiphover">
      <span class="infocricle">
        <svg width="2" height="8" viewBox="0 0 2 8" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M1.00062 1.72008C0.753958 1.72008 0.547292 1.64341 0.380625 1.49008C0.220625 1.33008 0.140625 1.13341 0.140625 0.900078C0.140625 0.666745 0.220625 0.473412 0.380625 0.320078C0.547292 0.160078 0.753958 0.0800781 1.00062 0.0800781C1.24729 0.0800781 1.45062 0.160078 1.61063 0.320078C1.77729 0.473412 1.86063 0.666745 1.86063 0.900078C1.86063 1.13341 1.77729 1.33008 1.61063 1.49008C1.45062 1.64341 1.24729 1.72008 1.00062 1.72008ZM1.69063 2.38008V7.92008H0.290625V2.38008H1.69063Z"
            fill="#0F1425" fill-opacity="0.84"></path>
        </svg>
      </span>
      <span class="vector-tootip">
        By default all mandatory fields of the module have been checked.
      </span>
    </span>
  </div>
</#macro>