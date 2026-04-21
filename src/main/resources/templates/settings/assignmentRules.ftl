<#include "/main.ftl">
   <@mainFrame title="Assignment Rules">
   <main class="wrapper-outer crm-main-wrapper  zc-responsive-pages zcfix-table">
     <div class="main-inner zc-leadtable zc-main-inner nospace ">
      <#include "/settings/moduleOuter.ftl">
      <div class="zc-table-outer">
        <div class="zc-table-box horizental-scroll">
          <div class="zc-table-top">
            <div class="zc-tbleft">
              <span>Assignment Rules helps you automatically assign records to users based on specified
                criteria.</span>
            </div>
            <div class="zc-tbright">
              <div class="zcbtngroup">
                <div class="zc-multiactisearch listbtnsrowhead">
                  <div class="form-group searchbox">
                    <button class="btn-search">
                      <i><img src="/images/search-normal.svg" alt="search-normal.svg" class="mCS_img_loaded"></i>
                    </button>
                    <input class="form-control" type="text" value="" placeholder="Search Rules">
                  </div>
                  <div class="multiactionbtn ">
                    <a href="#" class="open-popup" id="new-assignment-rule-click" data-popup-id="CreateNewRule"> <i class="zc-icon-63"></i> Create New
                      Rule</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="zc-tablewrap">
            <table class="hovertable dargabletablewrap drag-rules-list">
              <thead>
                <tr class="mainRow">
                  <th class="srno">Sr. No.</th>
                  <th class="layout-name">Rule Name</th>
                  <th class="shared-to">Distribution Method</th>
                  <th class="modified">Last Modified By</th>
                  <th class="status">Status</th>
                  <th class="invi-btn">&nbsp;</th>
                </tr>
              </thead>
              <tbody>
                <#list assignmentRules![] as assignmentRule>
                  <tr data-assignment-rule-id = ${(assignmentRule.id!0)?c} class="mainRow drag-fields-list">
                    <td class="srno ">
                      <div class="srinner">${assignmentRule.position?c}</div>
                    </td>
                    <td class="layout-name"><span class="tdname"><a class="search-field-name" href="#">${assignmentRule.label}</a></span></td>
                    <td class="shared-to"><span>${getDisplayNameForAssignmentTechnique((assignmentRule.primaryAssignmentTechnique.name)!"")}</span></td>
                    <td class="modified zc-nameimg">
                      <div class="leadiner">
                        <figure class="navybluedate">
                          <#list usersLabelMap as key,value>
                            <#if assignmentRule.updatedBy==key>
                              <#if ((value?trim!'USER')?last_index_of(' ')) == -1>
                                  ${(value?trim!'USER')[0]}
                              <#else>
                                  ${(value?trim!'USER')[0] +
                                  (value?trim!'USER')[(value?trim!'USER')?last_index_of(' ')+1]} 
                              </#if>
                            </#if>
                          </#list>
                        </figure>
                        <div class="leadname">
                          <h3>
                            <#list usersLabelMap as key,value>
                              <#if assignmentRule.updatedBy==key>
                                ${value?trim} -
                              </#if>
                            </#list>
                            <span>${assignmentRule.updatedAt?datetime}</span>
                          </h3>
                        </div>
                      </div>
                    </td>
                    <td class="status switchcheck">
                      <div class="zc-switchbox">
                        <label class="switch">
                          <#if assignmentRule.status==true>
                              <input class="switchclk" type="checkbox" checked <#if userDetails.authorities?seq_contains('module_customization_edit')><#else>disabled</#if>>
                              <#else>
                                <input class="switchclk" type="checkbox" <#if userDetails.authorities?seq_contains('module_customization_edit')><#else>disabled</#if>>
                          </#if>
                          <span class="slider round"></span>
                        </label>
                      </div>
                    </td>
                    <td class="zc-actiontd invi-btn">
                      <div class="actionouter vectortooltiphover">
                        <a href="javascript:void(0);" class="zc-action-dots zc-tooltip-trigger edit-rule-tootip-clk" data-tooltip="Edit">
                          <i>
                            <img src="/images/editicon.svg" alt="editicon.svg">
                          </i>
                        </a>
                        <!-- <span class="vector-tootip">Edit Role</span> -->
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
<div id="CreateNewRule" class="zc-right-fixed-model commanfields zc-popup-outer overlay-custom-class">
  <form action="#">
    <div class="zc-popup-sidebar">
      <div class="zc-popup-top">
        <div class="zc-popup-title">
          <h2>Create New Rule</h2>
        </div>
        <div class="zc-popup-close">
          <a href="#" class="zc-close"><i class="zc-icon-03"></i></a>
        </div>
      </div>
      <div class="zc-popup-form zc-add-new">
        <div class="zc-form-fields">
          <div class="row">
            <div class="col-md-6">
              <div class="form-group upper-group not-mid">
                <span class="form-title">Rule Name</span>
                <input class="form-control rule-name" type="text" value="">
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
                    <span class='error-msg-tag'>Assignment Rule name already exists.</span>
                </span>
              </div>
            </div>
            <div class="col-md-12">
              <div class="form-group upper-group form-comment">
                <span class="form-title ">Description</span>
                <textarea class="form-control comment-group" rows="5" name="text"></textarea>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="zc-btn-row d-flex align-items-center">
        <a href="javascript:void(0);" class="closepop zc-btn zc-btn-border">Cancel</a>
        <button type="button" class="zc-btn zc-btn-primary open-popup" data-popup-id="RuleCustomization">
          Save & Continue</button>
      </div>
    </div>
  </form>
  <div class="">&nbsp;</div>
</div>

<div id="NewRuleCustomization" class="zc-right-fixed-model commanfields zc-popup-outer rulecustomize-model overlay-custom-class">
  <form action="#">
    <div class="zc-popup-sidebar">
      <div class="zc-popup-top">
        <div class="popbackouter d-flex">
          <div class="zc-popup-title">
            <div class="vectortooltiphover">
              <a href="#" class="backbtn zc-hover-icon zc-tooltip-trigger closepop open-popup"
                data-popup-id="CreateNewRule" data-tooltip="Back">
                <i class="zc-icon-22"></i>
              </a>
            </div>
            <h2>Rule Customization <span class="form-role">Customize <b>rules</b> for efficient sales team
                allocation and workflow optimization.</span></h2>
          </div>
        </div>
        <div class="zc-popup-close">
          <a href="#" class="zc-close"><i class="zc-icon-03"></i></a>
        </div>
      </div>
      <div class="zc-popup-form zc-add-new">
        <div class="zc-form-fields">
          <div class="groupsourcespt rulecustomebox">
            <h4>Apply This Rule To</h4>
            <div class="zc-sharing  d-flex">
              <div class="form-group">
                <div class="zc-radio">
                  <input id="recordapply" class="apply-rule-record-criteria" data-apply-rule-record-type="allRecord" type="radio" name="singleselects" value="stage" checked="">
                  <label for="recordapply">All records</label>
                </div>
              </div>
              <div class="form-group">
                <div class="zc-radio">
                  <input type="radio" id="recordapply1" class="apply-rule-record-criteria" data-apply-rule-record-type="criteria" name="singleselects" value="stage">
                  <label for="recordapply1">Records matching certain conditions</label>
                </div>
              </div>
            </div>
            <div class="recordmatch zc-sharing d-none">
              <div class="sharingruleouter topmainshare">
                <div class="saringruledatapt">
                  <ul class="zc-counter-reset clonesharingjs">
                    <li class="sharingfields" data-share-count="1">
                      <a href="javascript:void(0);" class="add-list">AND</a>
                      <div class="mobile-fields">
                        <div class="form-group upper-group not-mid">
                          <span class="form-title">Select Field</span>
                          <select class="custom-new-select criteria-field-select">
                            <option value="null" class='d-none'>Select Field</option>
                            <#list moduleFields as field>
                              <option value="${field.queryIdentifier}">${field.label}</option>
                            </#list>
                          </select>
                        </div>
                        <div class="form-group upper-group not-mid">
                          <span class="form-title">Select</span>
                          <select class="custom-new-select criteria-operator-select">
                          </select>
                        </div>
                        <div class="form-group upper-group orandgroup not-mid">
                        </div>
                        <div class="form-group form-group-remove initial vectortooltiphover d-none">
                          <a href="javascript:void(0);" class="zc-remove-btn zc-tooltip-trigger"
                            data-tooltip="Delete">
                            <i>
                              <svg width="18" height="20" viewBox="0 0 18 20" fill="none"
                                xmlns="http://www.w3.org/2000/svg">
                                <path
                                  d="M16.5 4.98307C13.725 4.70807 10.9333 4.56641 8.15 4.56641C6.5 4.56641 4.85 4.64974 3.2 4.81641L1.5 4.98307M6.08325 4.14199L6.26659 3.05033C6.39992 2.25866 6.49992 1.66699 7.90825 1.66699H10.0916C11.4999 1.66699 11.6083 2.29199 11.7333 3.05866L11.9166 4.14199M14.7084 7.61621L14.1667 16.0079C14.0751 17.3162 14.0001 18.3329 11.6751 18.3329H6.32508C4.00008 18.3329 3.92508 17.3162 3.83341 16.0079L3.29175 7.61621M7.6084 13.75H10.3834M6.91675 10.417H11.0834"
                                  stroke="#0F1425" stroke-width="1.5" stroke-linecap="round"
                                  stroke-linejoin="round"></path>
                              </svg>
                            </i>
                          </a>
                        </div>
                      </div>
                    </li>
                  </ul>
                  <div class="zc-addbtn seppluseadd">
                    <a href="javascript:void(0);" class="clickrollingadd">
                      <i>
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none"
                          xmlns="http://www.w3.org/2000/svg">
                          <path d="M3.5 7H10.5M7 10.5V3.5" stroke="#0F1425" stroke-linecap="round"
                            stroke-linejoin="round"></path>
                        </svg>
                      </i>
                      <span>Add More</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="groupsourcespt rulecustomebox">
            <h4>Assign Records To</h4>
            <div class="zc-sharing d-flex">
              <div class="form-group">
                <div class="zc-radio">
                  <input id="assignrecord" type="radio" name="assignrecord" value="1" checked="">
                  <label for="assignrecord">Category</label>
                </div>
              </div>
              <div class="form-group">
                <div class="zc-radio">
                  <input type="radio" id="assignrecord1" name="assignrecord" value="2">
                  <label for="assignrecord1">Users matching certain conditions</label>
                </div>
              </div>
            </div>
            <div class="tab-content">
              <div id="tab1Content" class="tabcontentpt">
                <div class="row">
                  <div class="col-md-6">
                    <div class="form-group upper-group not-mid">
                      <span class="form-title">Group Source Type</span>
                      <select class="custom-new-select select-group-source-option" id="selectOption">
                        <option value="all-users-select-option">All Selected</option>
                        <option value="Users" selected>Users</option>
                        <option value="Roles">Roles</option>
                        <option value="Groups">Groups</option>
                      </select>
                    </div>
                  </div>
                  <div class="col-md-6">
                    <div class="selecteduserslist">
                      <div class="userscounts ">
                        <div class="not-all-selected">Selected: <span class="user-count-selected">0 Users </span> <span class="role-count-selected">0 Role</span> <span class="group-count-selected">0 Group</span></div>
                        <div class="all-selected-count d-none">Selected: All</div>                      </div>
                      <a class="zc-btn zc-blue-border moremamber-btn d-none" href="#"><svg
                          xmlns="http://www.w3.org/2000/svg" width="16" height="17" viewBox="0 0 16 17" fill="none">
                          <path d="M4 8.5H12" stroke="#2776DF" stroke-width="1.5" stroke-linecap="round"
                            stroke-linejoin="round" />
                          <path d="M8 12.5V4.5" stroke="#2776DF" stroke-width="1.5" stroke-linecap="round"
                            stroke-linejoin="round" />
                        </svg> Add more members</a>
                    </div>
                  </div>
                </div>
                <div class="groupsours-data groupfirst-data">
                  <div class="tablelistpt all-users-select-option-box">
                      <div class="zc-tablewrap">
                        <table class="hovertable">
                            <tr>
                              <th class="checktd">
                              </th>
                              <th>Users</th>
                              <th>Email</th>
                            </tr>
                            <#list listOfUsersInOrg as user>
                              <tr data-user-id=${user.id?c}>
                                <td class="checktd">
                                    <div class="zc-checkboxwrap">
                                      <div class="md-checkbox">
                                          <input class="member-checkbox-add-remove" id="all-user-id-${user.id?c}" data-user-id=${user.id?c} type="checkbox" disabled checked>
                                          <label for="all-user-id-${user.id?c}"></label>
                                      </div>
                                    </div>
                                </td>
                                <td><span class="tdname"><a href="#">${user.fullName}</a></span></td>
                                <td><span class="tdname"><a href="#">${user.email}</a></span></td>
                              </tr>
                            </#list>
                        </table>
                      </div>
                  </div>
                  <div class="tablelistpt users-box" data-member-type="user">
                      <div class="zc-tablewrap">
                        <table class="hovertable">
                            <tr>
                              <th class="checktd">
                              </th>
                              <th>Users</th>
                              <th>Email</th>
                            </tr>
                            <#list listOfUsersInOrg as user>
                              <tr data-user-id=${user.id?c}>
                                <td class="checktd">
                                    <div class="zc-checkboxwrap">
                                      <div class="md-checkbox">
                                          <input class="member-checkbox-add-remove" id="user-id-${user.id?c}" data-user-id=${user.id?c} type="checkbox">
                                          <label for="user-id-${user.id?c}"></label>
                                      </div>
                                    </div>
                                </td>
                                <td><span class="tdname"><a href="#">${user.fullName}</a></span></td>
                                <td><span class="tdname"><a href="#">${user.email}</a></span></td>
                              </tr>
                            </#list>
                        </table>
                      </div>
                  </div>
                  <div class="tablelistpt roles-box" data-member-type="role">
                      <div class="zc-tablewrap">
                        <table class="hovertable">
                            <tr>
                              <th class="checktd">
                              </th>
                              <th>Role</th>
                              <th>Description</th>
                            </tr>
                            <#list rolesList as role>
                              <tr>
                                <td class="checktd">
                                    <div class="zc-checkboxwrap">
                                      <div class="md-checkbox">
                                          <input class="member-checkbox-add-remove" id="role-id-${role.id?c}" data-role-id=${role.id?c} type="checkbox">
                                          <label for="role-id-${role.id?c}"></label>
                                      </div>
                                    </div>
                                </td>
                                <td><span class="tdname"><a href="#">${role.name}</a></span></td>
                                <td class="tdtext">
                                    <span class="btnmore">
                                      <span class="text toggle-text">
                                          ${role.description!""}
                                      </span>
                                    </span>
                                </td>
                              </tr>
                            </#list>
                        </table>
                      </div>
                  </div>
                  <div class="tablelistpt groups-box" data-member-type="group">
                      <div class="zc-tablewrap">
                        <table class="hovertable">
                            <tr>
                              <th class="checktd">
                              </th>
                              <th>Group</th>
                              <th>Members</th>
                            </tr>
                            <#list groupsList as group>
                              <#if group.isDeleted==false>
                                <tr>
                                  <td class="checktd">
                                      <div class="zc-checkboxwrap">
                                        <div class="md-checkbox">
                                            <input class="member-checkbox-add-remove" id="group-id-${group.id?c}" data-group-id=${group.id?c} type="checkbox">
                                            <label for="group-id-${group.id?c}"></label>
                                        </div>
                                      </div>
                                  </td>
                                  <td><span class="tdname"><a href="#">${group.label}</a></span></td>
                                  <td><span class="tdname">${group.groupMembers?size} members</span></td>
                                </tr>
                              </#if>
                            </#list>
                        </table>
                      </div>
                  </div>
                </div>
                <div class="groupsours-data allselected-data d-none">
                  <div class="tablelistpt users-box" >
                    <h3>Selected Users</h3>
                    <div class="zc-tablewrap">
                      <table class="hovertable">
                          <tr>
                            <th class="checktd">
                            </th>
                            <th>Users</th>
                            <th>Email</th>
                          </tr>
                          <#list listOfUsersInOrg as user>
                            <tr>
                              <td class="checktd">
                                  <div class="zc-checkboxwrap">
                                    <div class="md-checkbox">
                                        <input id="selected-user-id-${user.id?c}" type="checkbox" data-user-id=${user.id?c} checked>
                                        <label for="selected-user-id-${user.id?c}"></label>
                                    </div>
                                  </div>
                              </td>
                              <td><span class="tdname"><a href="#">${user.fullName}</a></span></td>
                              <td><span class="tdname"><a href="#">${user.email}</a></span></td>
                            </tr>
                          </#list>
                      </table>
                    </div>
                  </div>
                  <div class="tablelistpt roles-box">
                      <div class="zc-tablewrap">
                        <table class="hovertable">
                            <tr>
                              <th class="checktd">
                              </th>
                              <th>Role</th>
                              <th>Description</th>
                            </tr>
                            <#list rolesList as role>
                              <tr>
                                <td class="checktd">
                                    <div class="zc-checkboxwrap">
                                      <div class="md-checkbox">
                                          <input  data-role-id=${role.id?c} id="selected-role-id-${role.id?c}" type="checkbox" checked>
                                          <label for="selected-role-id-${role.id?c}"></label>
                                      </div>
                                    </div>
                                </td>
                                <td><span class="tdname"><a href="#">${role.name}</a></span></td>
                                <td class="tdtext">
                                    <span class="btnmore">
                                      <span class="text toggle-text">
                                          ${role.description!""}
                                      </span>
                                    </span>
                                </td>
                              </tr>
                            </#list>
                        </table>
                      </div>
                  </div>
                  <div class="tablelistpt groups-box">
                      <div class="zc-tablewrap">
                        <table class="hovertable">
                            <tr>
                              <th class="checktd">
                              </th>
                              <th>Group</th>
                              <th>Members</th>
                            </tr>
                            <#list groupsList as group>
                              <#if group.isDeleted==false>
                                <tr>
                                  <td class="checktd">
                                      <div class="zc-checkboxwrap">
                                        <div class="md-checkbox">
                                            <input data-group-id=${group.id?c} id="selected-group-id-${group.id?c}" type="checkbox" checked>
                                            <label for="selected-group-id-${group.id?c}"></label>
                                        </div>
                                      </div>
                                  </td>
                                  <td><span class="tdname"><a href="#">${group.label}</a></span></td>
                                  <td><span class="tdname">${group.groupMembers?size} members</span></td>
                                </tr>
                              </#if>
                            </#list>
                        </table>
                      </div>
                  </div>
                </div>
              </div>
              <div id="tab2Content" class="tabcontentpt d-none">

                <div class="sharingruleouter topmainshare">
                  <div class="saringruledatapt">
                    <ul class="zc-counter-reset clonesharingjs">
                      <li class="sharingfields" data-share-count="1">
                        <a href="javascript:void(0);" class="add-list">AND</a>
                        <div class="mobile-fields">
                          <div class="form-group upper-group not-mid">
                            <span class="form-title">Select Field</span>
                            <select class="custom-new-select criteria-field-select">
                              <option value="null" class='d-none'>Select Field</option>
                              <#list userFields as field>
                                <option value="${field}">${field}</option>
                              </#list>
                            </select>
                          </div>
                          <div class="form-group upper-group not-mid">
                            <span class="form-title">Select</span>
                            <select class="custom-new-select criteria-operator-select">
                            </select>
                          </div>
                          <div class="form-group upper-group orandgroup not-mid">
                          </div>
                          <div class="form-group form-group-remove initial vectortooltiphover d-none">
                            <a href="javascript:void(0);" class="zc-remove-btn zc-tooltip-trigger"
                              data-tooltip="Delete">
                              <i>
                                <svg width="18" height="20" viewBox="0 0 18 20" fill="none"
                                  xmlns="http://www.w3.org/2000/svg">
                                  <path
                                    d="M16.5 4.98307C13.725 4.70807 10.9333 4.56641 8.15 4.56641C6.5 4.56641 4.85 4.64974 3.2 4.81641L1.5 4.98307M6.08325 4.14199L6.26659 3.05033C6.39992 2.25866 6.49992 1.66699 7.90825 1.66699H10.0916C11.4999 1.66699 11.6083 2.29199 11.7333 3.05866L11.9166 4.14199M14.7084 7.61621L14.1667 16.0079C14.0751 17.3162 14.0001 18.3329 11.6751 18.3329H6.32508C4.00008 18.3329 3.92508 17.3162 3.83341 16.0079L3.29175 7.61621M7.6084 13.75H10.3834M6.91675 10.417H11.0834"
                                    stroke="#0F1425" stroke-width="1.5" stroke-linecap="round"
                                    stroke-linejoin="round"></path>
                                </svg>
                              </i>
                            </a>
                          </div>
                        </div>
                      </li>
                    </ul>
                    <div class="zc-addbtn seppluseadd">
                      <a href="javascript:void(0);" class="clickrollingadd">
                        <i>
                          <svg width="14" height="14" viewBox="0 0 14 14" fill="none"
                            xmlns="http://www.w3.org/2000/svg">
                            <path d="M3.5 7H10.5M7 10.5V3.5" stroke="#0F1425" stroke-linecap="round"
                              stroke-linejoin="round"></path>
                          </svg>
                        </i>
                        <span>Add More</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="groupsourcespt rulecustomebox">
            <h4>Distribute Records By</h4>
            <div class="zc-sharing d-flex primary-rule-assignment-technique">
              <div class="form-group">
                <div class="zc-radio">
                  <input id="distribute1" type="radio" name="drb" value="fixedsticky" checked="">
                  <label for="distribute1">Fixed Sticky</label>
                </div>
              </div>
              <div class="form-group">
                <div class="zc-radio">
                  <input type="radio" id="distribute2" name="drb" value="roundrobin">
                  <label for="distribute2">Round Robin</label>
                </div>
              </div>
              <div class="form-group">
                <div class="zc-radio">
                  <input type="radio" id="distribute3" name="drb" value="loadbalancing">
                  <label for="distribute3">Load Balancing</label>
                </div>
              </div>
            </div>
            <div class="commansticksdata fixedstickydata">
              <p class="subline">Assign the record to the user they previously interacted with</p>
              <div class="zc-sharing">
                <div class="zc-field-criteia sharingruleouter ">
                  <p>The field to identify the last assigned user </p>
                  <div class="row">
                    <div class="col-md-6">
                      <div class="form-group upper-group not-mid">
                        <span class="form-title">Select Field</span>
                        <select class="custom-new-select fixed-sticky-assignmentFieldIdentifier ">
                          <#list moduleFields as field>
                            <option value="${field.queryIdentifier}">${field.label}</option>
                          </#list>
                        </select>
                      </div>
                    </div>
                  </div>
                  <div class="saringruledatap destributionsection">
                    <p class="subline">Select distribution for new records or when last assigned user is unavailable
                    </p>
                    <div class="zc-sharing d-flex div-secondaryAssignmentTechnique">
                      <div class="form-group">
                        <div class="zc-radio">
                          <input type="radio" id="rr1" name="rr2" value="stage" secondaryAssignmentTechnique-val="round_robin">
                          <label for="rr1">Round Robin</label>
                        </div>
                      </div>
                      <div class="form-group">
                        <div class="zc-radio">
                          <input type="radio" id="rr2" name="rr2" value="stage" secondaryAssignmentTechnique-val="load_balancing">
                          <label for="rr2">Load Balancing</label>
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
        <a href="javascript:void(0);" class="closepop zc-btn zc-btn-border">Cancel</a>
        <button type="button" class="zc-btn zc-btn-primary assignment-rule-create-btn"> Create</button>
      </div>
    </div>
  </form>
  <div class="">&nbsp;</div>
</div>

<div id="EditRule" class="zc-right-fixed-model commanfields zc-popup-outer overlay-custom-class">
  <form action="#">
    <div class="zc-popup-sidebar">
      <div class="zc-popup-top">
        <div class="zc-popup-title">
          <h2>Create New Rule</h2>
        </div>
        <div class="zc-popup-close">
          <a href="#" class="zc-close"><i class="zc-icon-03"></i></a>
        </div>
      </div>
      <div class="zc-popup-form zc-add-new">
        <div class="zc-form-fields">
          <div class="row">
            <div class="col-md-6">
              <div class="form-group upper-group not-mid">
                <span class="form-title">Rule Name</span>
                <input class="form-control rule-name" type="text" value="">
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
                    <span class='error-msg-tag'>Assignment Rule name already exists.</span>
                </span>
              </div>
            </div>
            <div class="col-md-12">
              <div class="form-group upper-group form-comment">
                <span class="form-title ">Description</span>
                <textarea class="form-control comment-group" rows="5" name="text"></textarea>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="zc-btn-row d-flex align-items-center">
        <a href="javascript:void(0);" class="closepop zc-btn zc-btn-border">Cancel</a>
        <button type="button" class="zc-btn zc-btn-primary open-popup" data-popup-id="RuleCustomization">
          Continue</button>
      </div>
    </div>
  </form>
  <div class="">&nbsp;</div>
</div>

<div id="EditRuleCustomization" class="zc-right-fixed-model commanfields zc-popup-outer rulecustomize-model overlay-custom-class" data-rule-edit-id="-1" data-rule-edit-status="true" data-rule-edit-position="-1">
  <form action="assignment-rules-table.html">
    <div class="zc-popup-sidebar">
      <div class="zc-popup-top">
        <div class="popbackouter d-flex">
          <div class="zc-popup-title">
            <div class="vectortooltiphover">
              <a href="#" class="backbtn zc-hover-icon zc-tooltip-trigger closepop open-popup"
                data-popup-id="EditAssignmentRule" data-tooltip="Back">
                <i class="zc-icon-22"></i>
              </a>
            </div>
            <h2>Rule Customization <span class="form-role">Customize <b>rules</b> for efficient sales team
                allocation and workflow optimization.</span></h2>
          </div>
        </div>
        <div class="zc-popup-close">
          <a href="#" class="zc-close"><i class="zc-icon-03"></i></a>
        </div>
      </div>
      <div class="zc-popup-form zc-add-new">
        <div class="zc-form-fields">
          <div class="groupsourcespt rulecustomebox">
            <h4>Apply This Rule To</h4>
            <div class="zc-sharing  d-flex">
              <div class="form-group">
                <div class="zc-radio">
                  <input id="allrecordapply" class="apply-rule-record-criteria" data-apply-rule-record-type="allRecord" type="radio" name="singleselects" value="stage" checked="">
                  <label for="allrecordapply">All records</label>
                </div>
              </div>
              <div class="form-group">
                <div class="zc-radio">
                  <input type="radio" id="recordapply1" class="apply-rule-record-criteria" data-apply-rule-record-type="criteria" name="singleselects" value="stage">
                  <label for="recordapply1">Records matching certain conditions</label>
                </div>
              </div>
            </div>
            <div class="recordmatch zc-sharing d-none">
              <div class="sharingruleouter topmainshare">
                <div class="saringruledatapt">
                  <ul class="zc-counter-reset clonesharingjs">
                    <li class="sharingfields" data-share-count="1">
                      <a href="javascript:void(0);" class="add-list">AND</a>
                      <div class="mobile-fields">
                        <div class="form-group upper-group not-mid">
                          <span class="form-title">Select Field</span>
                          <select class="custom-new-select criteria-field-select">
                            <option value="null" class='d-none'>Select Field</option>
                            <#list moduleFields as field>
                              <option value="${field.queryIdentifier}">${field.label}</option>
                            </#list>
                          </select>
                        </div>
                        <div class="form-group upper-group not-mid">
                          <span class="form-title">Select</span>
                          <select class="custom-new-select criteria-operator-select">
                          </select>
                        </div>
                        <div class="form-group upper-group orandgroup not-mid">
                        </div>
                        <div class="form-group form-group-remove initial vectortooltiphover d-none">
                          <a href="javascript:void(0);" class="zc-remove-btn zc-tooltip-trigger"
                            data-tooltip="Delete">
                            <i>
                              <svg width="18" height="20" viewBox="0 0 18 20" fill="none"
                                xmlns="http://www.w3.org/2000/svg">
                                <path
                                  d="M16.5 4.98307C13.725 4.70807 10.9333 4.56641 8.15 4.56641C6.5 4.56641 4.85 4.64974 3.2 4.81641L1.5 4.98307M6.08325 4.14199L6.26659 3.05033C6.39992 2.25866 6.49992 1.66699 7.90825 1.66699H10.0916C11.4999 1.66699 11.6083 2.29199 11.7333 3.05866L11.9166 4.14199M14.7084 7.61621L14.1667 16.0079C14.0751 17.3162 14.0001 18.3329 11.6751 18.3329H6.32508C4.00008 18.3329 3.92508 17.3162 3.83341 16.0079L3.29175 7.61621M7.6084 13.75H10.3834M6.91675 10.417H11.0834"
                                  stroke="#0F1425" stroke-width="1.5" stroke-linecap="round"
                                  stroke-linejoin="round"></path>
                              </svg>
                            </i>
                          </a>
                        </div>
                      </div>
                    </li>
                  </ul>
                  <div class="zc-addbtn seppluseadd">
                    <a href="javascript:void(0);" class="clickrollingadd">
                      <i>
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none"
                          xmlns="http://www.w3.org/2000/svg">
                          <path d="M3.5 7H10.5M7 10.5V3.5" stroke="#0F1425" stroke-linecap="round"
                            stroke-linejoin="round"></path>
                        </svg>
                      </i>
                      <span>Add More</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="groupsourcespt rulecustomebox">
            <h4>Assign Records To</h4>
            <div class="zc-sharing d-flex">
              <div class="form-group">
                <div class="zc-radio">
                  <input id="editassignrecord" class='edit-mode-assignee-conditions' type="radio" name="assignrecord" value="1" checked="">
                  <label for="editassignrecord">Category</label>
                </div>
              </div>
              <div class="form-group">
                <div class="zc-radio">
                  <input type="radio" class='edit-mode-assignee-conditions' id="editassignrecord1" name="assignrecord" value="2">
                  <label for="editassignrecord1">Users matching certain conditions</label>
                </div>
              </div>
            </div>
            <div class="tab-content">
              <div id="tab1ContentEdit" class="tabcontentpt">
                <div class="row">
                  <div class="col-md-6">
                    <div class="form-group upper-group not-mid">
                      <span class="form-title">Group Source Type</span>
                      <select class="custom-new-select select-group-source-option" id="selectOption">
                        <option value="all-users-select-option">All Selected</option>
                        <option value="Users" selected>Users</option>
                        <option value="Roles">Roles</option>
                        <option value="Groups">Groups</option>
                      </select>
                    </div>
                  </div>
                  <div class="col-md-6">
                    <div class="selecteduserslist">
                      <div class="userscounts ">
                        <div class="not-all-selected">Selected: <span class="user-count-selected">0 Users </span> <span class="role-count-selected">0 Role</span> <span class="group-count-selected">0 Group</span></div>
                        <div class="all-selected-count d-none">Selected: All</div>                      </div>
                      <a class="zc-btn zc-blue-border moremamber-btn d-none" href="#"><svg
                          xmlns="http://www.w3.org/2000/svg" width="16" height="17" viewBox="0 0 16 17" fill="none">
                          <path d="M4 8.5H12" stroke="#2776DF" stroke-width="1.5" stroke-linecap="round"
                            stroke-linejoin="round" />
                          <path d="M8 12.5V4.5" stroke="#2776DF" stroke-width="1.5" stroke-linecap="round"
                            stroke-linejoin="round" />
                        </svg> Add more members</a>
                    </div>
                  </div>
                </div>
                <div class="groupsours-data groupfirst-data">
                  <div class="tablelistpt all-users-select-option-box">
                      <div class="zc-tablewrap">
                        <table class="hovertable">
                            <tr>
                              <th class="checktd">
                              </th>
                              <th>Users</th>
                              <th>Email</th>
                            </tr>
                            <#list listOfUsersInOrg as user>
                              <tr data-user-id=${user.id?c}>
                                <td class="checktd">
                                    <div class="zc-checkboxwrap">
                                      <div class="md-checkbox">
                                          <input class="member-checkbox-add-remove" id="edit-all-user-id-${user.id?c}" data-user-id=${user.id?c} type="checkbox" disabled checked>
                                          <label for="edit-all-user-id-${user.id?c}"></label>
                                      </div>
                                    </div>
                                </td>
                                <td><span class="tdname"><a href="#">${user.fullName}</a></span></td>
                                <td><span class="tdname"><a href="#">${user.email}</a></span></td>
                              </tr>
                            </#list>
                        </table>
                      </div>
                  </div>
                  <div class="tablelistpt users-box" data-member-type="user">
                      <div class="zc-tablewrap">
                        <table class="hovertable">
                            <tr>
                              <th class="checktd">
                              </th>
                              <th>Users</th>
                              <th>Email</th>
                            </tr>
                            <#list listOfUsersInOrg as user>
                              <tr data-user-id=${user.id?c}>
                                <td class="checktd">
                                    <div class="zc-checkboxwrap">
                                      <div class="md-checkbox">
                                          <input class="member-checkbox-add-remove not-all-input-box" id="edit-user-id-${user.id?c}" data-user-id=${user.id?c} type="checkbox">
                                          <label for="edit-user-id-${user.id?c}"></label>
                                      </div>
                                    </div>
                                </td>
                                <td><span class="tdname"><a href="#">${user.fullName}</a></span></td>
                                <td><span class="tdname"><a href="#">${user.email}</a></span></td>
                              </tr>
                            </#list>
                        </table>
                      </div>
                  </div>
                  <div class="tablelistpt roles-box" data-member-type="role">
                      <div class="zc-tablewrap">
                        <table class="hovertable">
                            <tr>
                              <th class="checktd">
                              </th>
                              <th>Role</th>
                              <th>Description</th>
                            </tr>
                            <#list rolesList as role>
                              <tr>
                                <td class="checktd">
                                    <div class="zc-checkboxwrap">
                                      <div class="md-checkbox">
                                          <input class="member-checkbox-add-remove not-all-input-box" id="edit-role-id-${role.id?c}" data-role-id=${role.id?c} type="checkbox">
                                          <label for="edit-role-id-${role.id?c}"></label>
                                      </div>
                                    </div>
                                </td>
                                <td><span class="tdname"><a href="#">${role.name}</a></span></td>
                                <td class="tdtext">
                                    <span class="btnmore">
                                      <span class="text toggle-text">
                                          ${role.description!""}
                                      </span>
                                    </span>
                                </td>
                              </tr>
                            </#list>
                        </table>
                      </div>
                  </div>
                  <div class="tablelistpt groups-box" data-member-type="group">
                      <div class="zc-tablewrap">
                        <table class="hovertable">
                            <tr>
                              <th class="checktd">
                              </th>
                              <th>Group</th>
                              <th>Members</th>
                            </tr>
                            <#list groupsList as group>
                              <#if group.isDeleted==false>
                                <tr>
                                  <td class="checktd">
                                      <div class="zc-checkboxwrap">
                                        <div class="md-checkbox">
                                            <input class="member-checkbox-add-remove not-all-input-box" id="edit-group-id-${group.id?c}" data-group-id=${group.id?c} type="checkbox">
                                            <label for="edit-group-id-${group.id?c}"></label>
                                        </div>
                                      </div>
                                  </td>
                                  <td><span class="tdname"><a href="#">${group.label}</a></span></td>
                                  <td><span class="tdname">${group.groupMembers?size} members</span></td>
                                </tr>
                              </#if>
                            </#list>
                        </table>
                      </div>
                  </div>
                </div>
                <div class="groupsours-data allselected-data d-none">
                  <div class="tablelistpt users-box" >
                    <h3>Selected Users</h3>
                    <div class="zc-tablewrap">
                      <table class="hovertable">
                          <tr>
                            <th class="checktd">
                            </th>
                            <th>Users</th>
                            <th>Email</th>
                          </tr>
                          <#list listOfUsersInOrg as user>
                            <tr>
                              <td class="checktd">
                                  <div class="zc-checkboxwrap">
                                    <div class="md-checkbox">
                                        <input id="selected-user-id-${user.id?c}" type="checkbox" data-user-id=${user.id?c} checked>
                                        <label for="selected-user-id-${user.id?c}"></label>
                                    </div>
                                  </div>
                              </td>
                              <td><span class="tdname"><a href="#">${user.fullName}</a></span></td>
                              <td><span class="tdname"><a href="#">${user.email}</a></span></td>
                            </tr>
                          </#list>
                      </table>
                    </div>
                  </div>
                  <div class="tablelistpt roles-box">
                      <div class="zc-tablewrap">
                        <table class="hovertable">
                            <tr>
                              <th class="checktd">
                              </th>
                              <th>Role</th>
                              <th>Description</th>
                            </tr>
                            <#list rolesList as role>
                              <tr>
                                <td class="checktd">
                                    <div class="zc-checkboxwrap">
                                      <div class="md-checkbox">
                                          <input  data-role-id=${role.id?c} id="selected-role-id-${role.id?c}" type="checkbox" checked>
                                          <label for="selected-role-id-${role.id?c}"></label>
                                      </div>
                                    </div>
                                </td>
                                <td><span class="tdname"><a href="#">${role.name}</a></span></td>
                                <td class="tdtext">
                                    <span class="btnmore">
                                      <span class="text toggle-text">
                                          ${role.description!""}
                                      </span>
                                    </span>
                                </td>
                              </tr>
                            </#list>
                        </table>
                      </div>
                  </div>
                  <div class="tablelistpt groups-box">
                      <div class="zc-tablewrap">
                        <table class="hovertable">
                            <tr>
                              <th class="checktd">
                              </th>
                              <th>Group</th>
                              <th>Members</th>
                            </tr>
                            <#list groupsList as group>
                              <#if group.isDeleted==false>
                                <tr>
                                  <td class="checktd">
                                      <div class="zc-checkboxwrap">
                                        <div class="md-checkbox">
                                            <input data-group-id=${group.id?c} id="selected-group-id-${group.id?c}" type="checkbox" checked>
                                            <label for="selected-group-id-${group.id?c}"></label>
                                        </div>
                                      </div>
                                  </td>
                                  <td><span class="tdname"><a href="#">${group.label}</a></span></td>
                                  <td><span class="tdname">${group.groupMembers?size} members</span></td>
                                </tr>
                              </#if>
                            </#list>
                        </table>
                      </div>
                  </div>
                </div>
              </div>
              <div id="tab2ContentEdit" class="tabcontentpt d-none">
                <div class="sharingruleouter topmainshare">
                  <div class="saringruledatapt">
                    <ul class="zc-counter-reset clonesharingjs">
                      <li class="sharingfields" data-share-count="1">
                        <a href="javascript:void(0);" class="add-list">AND</a>
                        <div class="mobile-fields">
                          <div class="form-group upper-group not-mid">
                            <span class="form-title">Select Field</span>
                            <select class="custom-new-select criteria-field-select">
                              <option value="null" class='d-none'>Select Field</option>
                              <#list userFields as field>
                                <option value="${field}">${field}</option>
                              </#list>
                            </select>
                          </div>
                          <div class="form-group upper-group not-mid">
                            <span class="form-title">Select</span>
                            <select class="custom-new-select criteria-operator-select">
                            </select>
                          </div>
                          <div class="form-group upper-group orandgroup not-mid">
                          </div>
                          <div class="form-group form-group-remove initial vectortooltiphover d-none">
                            <a href="javascript:void(0);" class="zc-remove-btn zc-tooltip-trigger"
                              data-tooltip="Delete">
                              <i>
                                <svg width="18" height="20" viewBox="0 0 18 20" fill="none"
                                  xmlns="http://www.w3.org/2000/svg">
                                  <path
                                    d="M16.5 4.98307C13.725 4.70807 10.9333 4.56641 8.15 4.56641C6.5 4.56641 4.85 4.64974 3.2 4.81641L1.5 4.98307M6.08325 4.14199L6.26659 3.05033C6.39992 2.25866 6.49992 1.66699 7.90825 1.66699H10.0916C11.4999 1.66699 11.6083 2.29199 11.7333 3.05866L11.9166 4.14199M14.7084 7.61621L14.1667 16.0079C14.0751 17.3162 14.0001 18.3329 11.6751 18.3329H6.32508C4.00008 18.3329 3.92508 17.3162 3.83341 16.0079L3.29175 7.61621M7.6084 13.75H10.3834M6.91675 10.417H11.0834"
                                    stroke="#0F1425" stroke-width="1.5" stroke-linecap="round"
                                    stroke-linejoin="round"></path>
                                </svg>
                              </i>
                            </a>
                          </div>
                        </div>
                      </li>
                    </ul>
                    <div class="zc-addbtn seppluseadd">
                      <a href="javascript:void(0);" class="clickrollingadd">
                        <i>
                          <svg width="14" height="14" viewBox="0 0 14 14" fill="none"
                            xmlns="http://www.w3.org/2000/svg">
                            <path d="M3.5 7H10.5M7 10.5V3.5" stroke="#0F1425" stroke-linecap="round"
                              stroke-linejoin="round"></path>
                          </svg>
                        </i>
                        <span>Add More</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="groupsourcespt rulecustomebox">
            <h4>Distribute Records By</h4>
            <div class="zc-sharing d-flex primary-rule-assignment-technique">
              <div class="form-group">
                <div class="zc-radio">
                  <input id="distribute1Edit" type="radio" name="drb" value="fixedsticky" checked="">
                  <label for="distribute1Edit">Fixed Sticky</label>
                </div>
              </div>
              <div class="form-group">
                <div class="zc-radio">
                  <input type="radio" id="distribute2Edit" name="drb" value="roundrobin">
                  <label for="distribute2Edit">Round Robin</label>
                </div>
              </div>
              <div class="form-group">
                <div class="zc-radio">
                  <input type="radio" id="distribute3Edit" name="drb" value="loadbalancing">
                  <label for="distribute3Edit">Load Balancing</label>
                </div>
              </div>
            </div>
            <div class="commansticksdata fixedstickydata">
              <p class="subline">Assign the record to the user they previously interacted with</p>
              <div class="zc-sharing">
                <div class="zc-field-criteia sharingruleouter ">
                  <p>The field to identify the last assigned user </p>
                  <div class="row">
                    <div class="col-md-6">
                      <div class="form-group upper-group not-mid">
                        <span class="form-title">Select Field</span>
                        <select class="custom-new-select fixed-sticky-assignmentFieldIdentifier ">
                          <#list moduleFields as field>
                            <option value="${field.queryIdentifier}">${field.label}</option>
                          </#list>
                        </select>
                      </div>
                    </div>
                  </div>
                  <div class="saringruledatap destributionsection">
                    <p class="subline">Select distribution for new records or when last assigned user is unavailable
                    </p>
                    <div class="zc-sharing d-flex div-secondaryAssignmentTechnique">
                      <div class="form-group">
                        <div class="zc-radio">
                          <input type="radio" id="edit-rr1" name="rr2" value="stage" secondaryAssignmentTechnique-val="round_robin">
                          <label for="edit-rr1">Round Robin</label>
                        </div>
                      </div>
                      <div class="form-group">
                        <div class="zc-radio">
                          <input type="radio" id="edit-rr2" name="rr2" value="stage" secondaryAssignmentTechnique-val="load_balancing">
                          <label for="edit-rr2">Load Balancing</label>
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
        <a href="javascript:void(0);" class="closepop zc-btn zc-btn-border">Cancel</a>
        <button type="button" class="zc-btn zc-btn-primary assignment-rule-edit-btn">Save</button>
      </div>
    </div>
  </form>
  <div class="">&nbsp;</div>
</div>
   </main>
      <script>
        var selectedModuleId = ${(selectedModuleId!0)?c};
      </script>
   </@mainFrame>


<input  id="criteria-value-box-text" class=" form-control d-none" type="text" autocomplete="off">
<input  id="criteria-value-box-date" class=" form-control d-none" type="text" name="date" autocomplete="off">
<input  id="criteria-value-box-datetime" class=" form-control d-none" type="text" name="datetimes" autocomplete="off">
<select id="criteria-value-box-select" class="d-none">
    <option value="-1" class="d-none">None</option>
</select>

<#function getDisplayNameForAssignmentTechnique name>
    <#if name=="fixed_sticky">
        <#return "Fixed Sticky">
    </#if>
    <#if name=="round_robin">
        <#return "Round Robin">
    </#if>
    <#if name=="load_balancing">
        <#return "Load Balancing">
    </#if>
    <#return name>
</#function>

<script>
  var moduleFieldsList = ${moduleFieldsList};
  var operatorsMap = ${operatorsMap};
  var usersMap = ${usersMap};
  var tagsList = ${tagsList};
  var rolesMap = ${rolesMap};
</script>
<script type="text/javascript" src="/js/crm/assignmentRules.js"></script>