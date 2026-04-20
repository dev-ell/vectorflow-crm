<div class="zc-search-module">
   <div class="zc-search-form">
      <h2>Module</h2>
      <div class="zc-search-input">
         <button class="zc-search-button"><img src="/images/search-normal.svg" alt="search-normal.svg"></button>
         <div class="zc-search-input-form module-outer-searchbox">
            <input type="text" value="" placeholder="Search">
            <button class="iclose">
               <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M1.46436 8.53493L8.53542 1.46387M8.53542 8.53493L1.46436 1.46387" stroke="#0F1425"
                     stroke-opacity="0.55" stroke-linecap="round" stroke-linejoin="round"></path>
               </svg>
            </button>
         </div>
      </div>
   </div>
   <ul class="zc-click-module">
      <li class="noMatchFound row-hide">
         <span>No match found.</span>
      </li>
      <#list modulesList as module>
         <li class="<#if selectedModuleId == module.id && url?starts_with("/settings/module/") &&
            url?contains("${selectedModuleId?c}")>active</#if>"><a
               href="/settings/module/${module.id?c}/layouts">
               ${module.label}
            </a></li>
      </#list>
   </ul>
</div>
<div class="zc-pipelinetop">
   <div class="zc-pipeline">
      <div class="pipeline-left">
         <div class="pipeline-title">
            <a href="/settings/module" class="backbtn"><i class="zc-icon-22"></i></a>
            <#list modulesList as module>
               <#if selectedModuleId==module.id>
                  <h2>
                     ${module.label}
                  </h2>
               </#if>
            </#list>
         </div>
      </div>
   </div>
   <div class="zctabs">
      <ul>
         <#list modulesList as module>
            <#if selectedModuleId==module.id>
               <li class="<#if url?starts_with("/settings") && url?contains("layouts")>active
            </#if>">
            <a href="/settings/module/${module.id?c}/layouts">Forms
            </a>
            </li>
            <li class="<#if url?starts_with("/settings") && url?contains("fields")>active</#if>">
               <a href="/settings/module/${module.id?c}/fields">Fields Listing
               </a>
            </li>
            <li class="<#if url?starts_with("/settings") && url?contains("permissions")>active</#if>">
               <a href="/settings/module/${module.id?c}/field-permissions">Fields Permissions
               </a>
            </li>
            <li id="field-dependencies-tab-click" class="<#if url?starts_with("/settings") && url?contains("dependencies")>active</#if>">
               <a href="/settings/module/${module.id?c}/field-dependencies">Field Dependencies
               </a>
            </li>
            <#if getModuleType(moduleId) !='USER'>
               <li id="assignment-rules-tab-click"
                  class="<#if url?starts_with('/settings') && url?contains('assignment')>active</#if>">
                  <a href="/settings/module/${module.id?c}/assignment-rules">Assignment Rules
                  </a>
               </li>
            </#if>
            </#if>
         </#list>
      </ul>
   </div>
</div>
<script src="/js/core/jquery-1.11.1.min.js"> </script>
<script type="text/javascript" src="/js/crm/moduleOuter.js"></script>
<#function getModuleType moduleId>
    <#list modulesList as module>
        <#if moduleId==module.id>
            <#return module.type>
        </#if>
    </#list>
</#function>