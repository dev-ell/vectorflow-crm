<#include "/main.ftl" />
<#--  <#include "/modulesCommonComponents/userExtendedForm.ftl" />  -->
<@mainFrame title="Reports">
   <main class="wrapper-outer crm-main-wrapper zc-responsive-pages">
      <div class="main-inner zc-leadtable zc-main-inner no-zc-search-module">

         <div class="zc-pipelinetop">
            <div class="zc-pipeline">
               <div class="pipeline-left">
                  <div class="pipeline-title">
                     <h2>Manage Users and Control</h2>
                  </div>
               </div>
            </div>
            <div class="zctabs">
               <ul>
                  <li class='<#if tab=="user">active</#if>'>
                     <a href="/settings/manage-user?tab=user">Users
                     </a>
                  </li>
                  <li class='<#if tab=="role">active</#if>'>
                     <a href="/settings/manage-user?tab=role">Roles
                     </a>
                  </li>
                  <li class='<#if tab=="groups">active</#if>'>
                     <a href="/settings/manage-user?tab=groups">Groups
                     </a>
                  </li>
               </ul>
            </div>
         </div>

         <#if tab=="user">
            <div class="iframe-outer-body">
               <iframe name="iframe_user_main" src="" id="iframe_user_main" class="" seamless></iframe>
            </div>

            <div id="iframe-panel-div" class="zc-right-fixed-model zc-popup-outer iframe-panel">
               <iframe name="iframe_user_right_panel" id="iframe_user_right_panel" seamless></iframe>
            </div>
         </#if>

         <#if tab=="role">
            <div class="iframe-outer-body">
               <iframe name="iframe_role_main" src="" id="iframe_role_main" class="" seamless></iframe>
            </div>

            <div id="iframe-panel-div" class="zc-right-fixed-model zc-popup-outer iframe-panel">
               <iframe name="iframe_role_right_panel" id="iframe_role_right_panel" seamless></iframe>
            </div>
         </#if>

         <#if tab=="groups">
            <div id="group-tab-wrapper">
               <div class="zc-table-outer">
                  <div class="zc-table-box">
                     <div class="zc-table-top">
                        <div class="zc-tbleft">
                           <span>This page lists all public groups created for your organization.</span>
                        </div>
                        <div class="zc-tbright">
                           <div class="zc-multiactisearch">
                              <div class="form-group searchbox">
                                 <button class="btn-search">
                                 <i><img src="/images/search-normal.svg" alt="search-normal.svg"></i>
                                 </button>
                                 <input class="form-control" type="text" value="" placeholder="Search group">
                              </div>
                              <div class="multiactionbtn ">
                                 <a href="javascript:void(0);" class="addnewgroupclick">
                                    <i>
                                       <svg width="20" height="21" viewBox="0 0 20 21" fill="none"
                                          xmlns="http://www.w3.org/2000/svg">
                                          <path d="M5 10.5H15" stroke="white" stroke-width="1.5" stroke-linecap="round"
                                             stroke-linejoin="round" />
                                          <path d="M10 15.5V5.5" stroke="white" stroke-width="1.5" stroke-linecap="round"
                                             stroke-linejoin="round" />
                                       </svg>
                                    </i>
                                    New Group
                                 </a>
                              </div>
                           </div>
                        </div>
                     </div>
                     <div class="zc-tablewrap">
                        <table class="hovertable group-table-list">
                           <tr>
                              <th>Group Name</th>
                              <th>Description</th>
                              <th>&nbsp;</th>
                           </tr>
                           <#list groupsList as group>
                              <#if group.isDeleted==false>
                                 <#include "/settings/manageUsers/groupsListingRow.ftl">
                              </#if>
                           </#list>
                        </table>
                     </div>
                  </div>
               </div>
            </div>
            <input  id="criteria-value-box-text" class=" form-control d-none" type="text" autocomplete="off">
            <input  id="criteria-value-box-date" class=" form-control d-none" type="text" name="date" autocomplete="off">
            <input  id="criteria-value-box-datetime" class=" form-control d-none" type="text" name="datetimes" autocomplete="off">
            <select id="criteria-value-box-select" class="d-none">
               <option value="-1" class="d-none">None</option>
            </select>
            <#include "/settings/manageUsers/addNewGroupModel.ftl">
            <div id="EditGroupModel" class="zc-right-fixed-model commanfields zc-popup-outer overlay-custom-class">
               <#include "/settings/manageUsers/editgroupModel.ftl">
            </div>
            <#include "/confirmationPopup.ftl">
         </#if>
      </div>
   </main>
   <#if tab=="role" || tab=="user">
      <script src="${integrationUrl}"></script>
      <link rel="stylesheet" href="/zw/css/iframe.css">
      <#elseif tab=="groups">
         <script src="/js/crm/manageGroups.js"></script>
         <script>
            var operatorsMap = ${operatorsMap};
            var usersMap = ${usersMap};
            var tagsList = ${tagsList};
            var rolesMap = ${rolesMap};
            var moduleIdToFieldsMap = ${moduleIdToFieldsMap};
         </script>
   </#if>

</@mainFrame>