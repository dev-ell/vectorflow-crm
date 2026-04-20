<#include "/main.ftl">
   <@mainFrame title="Fields List">
      <main class="wrapper-outer crm-main-wrapper zc-responsive-pages zcfix-table">
         <div class="main-inner zc-leadtable zc-main-inner">
            <#include "/settings/moduleOuter.ftl">
               <div class="zc-table-outer">
                  <div class="zc-table-box horizental-scroll">
                     <div class="zc-table-top zc-listing-SumoSelect">
                        <div class="zc-tbleft zc-SumoSelect">
                           <div class="form-group">
                              <select class="custom-new-select" onchange="crm.fieldsList.showCreateFieldButton()">
                                 <option value="allFields">All</option>
                                 <#list layoutsList as layout>
                                    <option value=${layout.id?c}>${layout.label}</option>
                                 </#list>
                              </select>
                           </div>
                        </div>
                        <div class="zc-tbright">
                           <div class="zc-multiactisearch">
                              <div class="form-group searchbox">
                                 <button class="btn-search">
                                    <i><img src="/images/search-normal.svg" alt="search-normal.svg"></i>
                                 </button>
                                 <input class="form-control" type="text" value=""
                                    placeholder="Search Fields">
                              </div>
                              <div class="multiactionbtn" style="display:none">
                                 <a href="#" class="createAndEditFieldButton"> <i class="zc-icon-63"></i> Create & Edit Fields</a>
                              </div>
                           </div>
                        </div>
                     </div>
                     <div class="zc-tablewrap">
                        <table class="hovertable">
                           <thead>
                              <tr>
                                 <th>Fields</th>
                                 <th>Data Type</th>
                                 <th>Custom Field</th>
                                 <th>Forms</th>
                              </tr>
                           </thead>
                           <tr class="noMatchFound row-hide empty">
                              <td colspan="4">
                                 <div class="zc-empty-group">
                                    <div class="img_cont">
                                       <img src="/images/empty-schedule.png" alt="empty schedule">
                                    </div>
                                    <div class="zc-empty-group-content">
                                       <h2>No Data Found</h2>
                                    </div>
                                 </div>
                              </td>
                           </tr>
                           <#list fieldsList as field>
                              <tr>
                                 <td hidden><input class="field-id-text-box" type="text" value=${field.id?c}></td>
                                 <td><span class="tdname search-field-name">${field.label}</span> </td>
                                 <td><span>${getFieldType(field.fieldConf.type)}</span></td>
                                 <td>
                                    <#if field.isSystemDefined==false>
                                    <span class="data-added"><i class="zc-icon-52"></i></span>
                                    </#if>
                                 </td>
                                 <td>
                                    <span class="tdname nameflex">
                                       <#list fieldToLayoutMappings as key,value>
                                          <#if key==field.id>
                                             <#list value as label>
                                                <#if label?counter lt 3>
                                                   <a href="/settings/module/${selectedModuleId?c}/layout/<#list layoutsList as layout><#if layout.label==label>${layout.id?c}</#if></#list>">${label}</a>
                                                   <#if label?has_next >
                                                      <small>,</small>
                                                   </#if>
                                                   <#else>
                                                   <div class="dropdownsubmenu">
                                                      <a class="zc-more" href="javascript:void(0);">${value?size - 2} More</a>
                                                      <div class="btnsubmenu">
                                                         <ul>
                                                            <#list value as label>
                                                               <#if label?counter gte 3>
                                                                  <a href="/settings/module/${selectedModuleId?c}/layout/<#list layoutsList as layout><#if layout.label==label>${layout.id?c}</#if></#list>">${label}</a>
                                                               </#if>
                                                            </#list>
                                                         </ul>
                                                      </div>
                                                   </div>
                                                   <#break>
                                                </#if>
                                             </#list>
                                          </#if>
                                       </#list>
                                    </span>
                                 </td>
                              </tr>
                           </#list>
                        </table>
                     </div>
                  </div>
               </div>
         </div>
      </main>
      <script>
         var selectedModuleId = ${selectedModuleId?c}
      </script>
      <#function getFieldType fieldType>
         <#if fieldType == "single_line">
            <#return "Single Line">
         <#elseif fieldType == "email">
            <#return "Email">
         <#elseif fieldType == "mobile">
            <#return "Mobile">
         <#elseif fieldType == "integer">
            <#return "Integer">
         <#elseif fieldType == "percent">
            <#return "Percentage">
         <#elseif fieldType == "decimal">
            <#return "Decimal">
         <#elseif fieldType == "currency">
            <#return "Currency">
         <#elseif fieldType == "date">
            <#return "Date">
         <#elseif fieldType == "date_time">
            <#return "Date Time">
         <#elseif fieldType == "pick_list">
            <#return "Pick List">
         <#elseif fieldType == "multi_select">
            <#return "Multi Select">
         <#elseif fieldType == "url">
            <#return "URL">
         <#elseif fieldType == "checkbox">
            <#return "Checkbox">
         <#elseif fieldType == "multi_line">
            <#return "Multi Line">
         <#elseif fieldType == "file_upload">
            <#return "File Upload">
         </#if>
      </#function>
   </@mainFrame>
   <script type="text/javascript" src="/js/crm/fieldsList.js"></script>