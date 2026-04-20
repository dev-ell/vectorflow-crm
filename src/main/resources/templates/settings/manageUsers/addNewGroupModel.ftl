<!--/Add New Group-->
<div id="AddNewGroupModel" class="zc-right-fixed-model commanfields zc-popup-outer overlay-custom-class">
  <form action="#">
    <div class="zc-popup-sidebar">
      <div class="zc-popup-top">
        <div class="zc-popup-title">
          <h2>Add New Group</h2>
          <!-- <a href="#">Edit Page Form</a> -->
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
                <span class="form-title">Group Name</span>
                <input class="form-control group-label" type="text" value="">
              </div>
            </div>
            <div class="col-md-12">
              <div class="form-group upper-group form-comment">
                <span class="form-title">Description</span>
                <textarea class="form-control comment-group" rows="5" name="text"></textarea>
              </div>
            </div>
          </div>
          <div class="groupsourcespt">
              <h4>Group Sources</h4>
              <div class="row">
                <div class="col-md-6">
                    <div class="form-group upper-group not-mid">
                      <span class="form-title">Group Source Type</span>
                      <select class="custom-new-select select-group-source-option">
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
                          <div class="all-selected-count d-none">Selected: All</div>
                      </div>
                        <a class="zc-btn zc-blue-border moremamber-btn d-none" href="#"><svg
                            xmlns="http://www.w3.org/2000/svg" width="16" height="17" viewBox="0 0 16 17"
                            fill="none">
                            <path d="M4 8.5H12" stroke="#2776DF" stroke-width="1.5" stroke-linecap="round"
                                stroke-linejoin="round" />
                            <path d="M8 12.5V4.5" stroke="#2776DF" stroke-width="1.5" stroke-linecap="round"
                                stroke-linejoin="round" />
                          </svg> Add more members
                        </a>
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
                    <div class="zc-checkboxwrap includesubordinates">
                      <div class="md-checkbox">
                          <input id="subordinates-include-check-1" class="subordinates-include-check-1" type="checkbox">
                          <label for="subordinates-include-check-1">Include Subordinates</label>
                      </div>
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
                  <div class="zc-checkboxwrap includesubordinates">
                    <div class="md-checkbox">
                        <input class='subordinates-check-box' id="subordinates-include-check-2" type="checkbox">
                        <label for="subordinates-include-check-2">Include Subordinates</label>
                    </div>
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
          <div class="form-group upper-group not-mid" style="width: 50%;">
            <span class="form-title">Module</span>
            <select class="custom-new-select criteria-module-select">
              <option value="-1" class="d-none">None</option>
              <#list modulesList as module>
                <option value="${module.id?c}">${module.label}</option>
              </#list>
            </select>
          </div>
          <div class="zc-sharing">
            <div class="zc-field-criteia sharingruleouter ">
              <div class="zc-checkbox twolinecheckbox sharingcheckjs">
                <div class="md-checkbox">
                  <input id="addtagcheck" type="checkbox">
                  <label for="addtagcheck">Sharing Rule
                    <span>Based on Criteria collection of rules for shared data access management.</span>
                  </label>
                </div>
              </div>
              <div class="saringruledatapt d-none">
                <ul class="zc-counter-reset clonesharingjs">
                  <li class="sharingfields" data-share-count="1">
                    <a href="javascript:void(0);" style="z-index: 1;" class="add-list">AND</a>
                    <div class="mobile-fields">
                      <div class="form-group upper-group not-mid">
                        <span class="form-title">Select Field</span>
                        <select class="custom-new-select criteria-field-select">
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
                        <a href="javascript:void(0);" class="zc-remove-btn zc-tooltip-trigger" data-tooltip="Delete">
                          <i>
                            <svg width="18" height="20" viewBox="0 0 18 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <path d="M16.5 4.98307C13.725 4.70807 10.9333 4.56641 8.15 4.56641C6.5 4.56641 4.85 4.64974 3.2 4.81641L1.5 4.98307M6.08325 4.14199L6.26659 3.05033C6.39992 2.25866 6.49992 1.66699 7.90825 1.66699H10.0916C11.4999 1.66699 11.6083 2.29199 11.7333 3.05866L11.9166 4.14199M14.7084 7.61621L14.1667 16.0079C14.0751 17.3162 14.0001 18.3329 11.6751 18.3329H6.32508C4.00008 18.3329 3.92508 17.3162 3.83341 16.0079L3.29175 7.61621M7.6084 13.75H10.3834M6.91675 10.417H11.0834" stroke="#0F1425" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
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
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M3.5 7H10.5M7 10.5V3.5" stroke="#0F1425" stroke-linecap="round" stroke-linejoin="round"></path>
                      </svg>
                    </i>
                    <span>Add More</span>
                  </a>
                </div>
                <div class="readwritesection">
                  <div class="row">
                    <div class="col-md-6">
                      <div class="form-group upper-group not-mid">
                        <span class="form-title">Permission</span>
                          <select class="custom-new-select group-permission">
                            <option value="rwd">Read/Write/Delete</option>
                            <option value="rw">Read/Write</option>
                            <option value="r">Read</option>
                          </select>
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
        <button type="button" class="zc-btn zc-btn-primary add-new-group-button">Add</button>
      </div>
    </div>
  </form>
  <div class="">&nbsp;</div>
</div>