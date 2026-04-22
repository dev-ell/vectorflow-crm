<#import "/spring.ftl" as spring />
<#macro mainFrame title="">
<#setting datetime_format="dd MMM, yyyy hh:mm a">  <#--  TODO: Time format is hard coded here, it will be configurable in future -->

<#setting time_zone="Asia/Kolkata"> <#-- TODO: Timezone is hard coded here, it will be configurable in future -->

<#assign totalNumberOfModules = (modulesList?size)!0>

<#--  Defining a list which will hold first 4/5 modules   -->
<#assign topFiveModulesList = []>
<#--  Defining a list which will hold remaining modules (other than top 4/5 modules)   -->
<#assign remainingModulesList = []>

<#-- Iterating modules list generating two different lists   -->
<#--  NOTE: these list will be used only if total modules are more than 5  -->
<#if modulesList?has_content>
   <#list modulesList as module>
      <#assign currentIndex = module?index>

      <#--  We can change RHS if we want to change number of modules visible in main sideBar   -->
      <#if currentIndex <= 3>
      <#assign topFiveModulesList = topFiveModulesList + [module]>
      <#else>
      <#assign remainingModulesList = remainingModulesList + [module]>
      </#if>
   </#list>
</#if>

   <!DOCTYPE html>
   <html lang="en">

   <head>
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=0">
      <meta name="description" content="">
      <meta name="author" content="GirnarSoft">
      <meta name="theme-color" content="#3966f1">
      <#-- <meta name="_csrf" content="${_csrf.token}"/> -->
      <#-- TODO - Abhinav remove this, its just for testing -->
      <#--  <meta http-equiv="Content-Security-Policy" content="upgrade-insecure-requests">  -->
      <title>VECTOR ${title}</title>
      <script src="/js/core/jquery-1.11.1.min.js"> </script>
      <script src="/js/core/jquery.csv.min.js"> </script>
      <#--  <script src="/js/crm/templates.js"></script>  -->
      <link rel="icon" type="image/x-icon" href="/images/fav.png">
      <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap"
         rel="stylesheet">
      <link type="text/css" rel="stylesheet" href="/css/font-awesome.css">
      <link type="text/css" rel="stylesheet" href="/css/custom.css">
      <link type="text/css" rel="stylesheet" href="/css/daterangepicker.css">
      <#--  <link rel="icon" type="image/png" sizes="16x16" href="/images/fav.png">  -->
      <link href="/css/nouislider.min.css" rel="stylesheet">
      <link href="/css/style.css" rel="stylesheet">
      <link rel="stylesheet" href="/css/jquery.mCustomScrollbar.min.css">
      <link rel="stylesheet" type="text/css" href="/css/icons.css">
      <link rel="stylesheet" type="text/css" href="/css/campaigns.css">
      <link rel="stylesheet" type="text/css" href="/css/selectize.css">
      <link href="/css/vectorcrm.css" rel="stylesheet">
      <link href="/css/vectorcrmresponsive.css" rel="stylesheet">
      <link type="text/css" rel="stylesheet" href="/css/vectorcrm-super-admin.css">
      <link type="text/css" rel="stylesheet" href="/css/crm/crmStyle.css">
      <!--[if lt IE 9]>
      <script src="/js/core/html5shiv.min.js"></script>
      <script src="/js/core/respond.min.js"></script>
      <![endif]-->
   </head>

   <body class="pt-0">
      <#include "/header.ftl">
         <#assign url=springMacroRequestContext.getRequestUri()>
            <aside class="admin-sidebar crmsidebar">

               <ul>
                  <li class="">
                     <a class="" href="/dashboard"">
                        <i class="menuico">
                           <img class="defaulticon" src="/images/dashboard.svg" alt="icon">
                           <img class="activeicon" src="/images/dashboard-hover.svg" alt="icon">
                        </i>
                        <span>Dashboard</span>
                     </a>
                  </li>
                  <#if ROLE_TYPE == "GIRNAR_ADMIN">
                     <li class="<#if url?starts_with('/templates')>current-active</#if>">
                        <a class="" href="/templates">
                           <i class="menuico">
                              <img class="defaulticon" src="/images/templates.svg" alt="icon">
                              <img class="activeicon" src="/images/templates-hover.svg" alt="icon">
                           </i>
                           <span>Templates</span>
                        </a>
                     </li> 
                  <#else>
                  <#--  If modules are 5 or less than 5, we can change RHS accordingly  -->
                  <#if totalNumberOfModules <= 5>
                     <#if modulesList?has_content>
                        <#list modulesList?sort_by("position") as module>
                           <li class="<#if '${module.type}' != 'USER' && userDetails.authorities?seq_contains('${module.id}_view')><#else>d-none</#if>  <#if url?starts_with('/module/${module.id?c}')>current-active</#if>">
                              <a class="" href="/module/${module.id?c}">
                                 <i class="menuico">
                                    <img class="defaulticon" src="/images/${module.type.value}.svg" alt="icon">
                                    <img class="activeicon" src="/images/${module.type.value}-hover.svg" alt="icon">
                                 </i>
                                 <span>${module.label}</span>
                              </a>
                           </li>
                        </#list>
                     </#if>
                  <#else>
                     <#-- If modules are more than 5   -->
                     <#if topFiveModulesList?has_content>
                        <#list topFiveModulesList?sort_by("position") as module>
                           <li class="<#if url?starts_with('/module/${module.id?c}')>current-active</#if> <#if '${module.type}' != 'USER' && userDetails.authorities?seq_contains('${module.id?c}_view')><#else>d-none</#if>   ">
                              <a class="" href="/module/${module.id?c}">
                                 <i class="menuico">
                                    <img class="defaulticon" src="/images/${module.type.value}.svg" alt="icon">
                                    <img class="activeicon" src="/images/${module.type.value}-hover.svg" alt="icon">
                                 </i>
                                 <span>${module.label}</span>
                              </a>
                           </li>
                        </#list>
                     </#if>
                  </#if>
                  <li class="zc-submenu zc-submenu-dropdown dropdownsubmenu <#if totalNumberOfModules <= 5 >d-none</#if>">
                     <a class="" href="javascript:void(0);">
                        <i class="menuico">
                           <img class="defaulticon" src="/images/reports.svg" alt="icon">
                           <img class="activeicon" src="/images/reports-hover.svg" alt="icon">
                        </i>
                        <span>More</span>
                     </a>
                     <div class="zc-dropmenu btnsubmenu">
                        <ul class="zc-droporderlist">
                           <#-- If modules are more than 5   -->
                           <#list remainingModulesList?sort_by("position") as module>
                                 <li class="<#if '${module.type}' != 'USER' && userDetails.authorities?seq_contains('${module.id?c}_view')><#else>d-none</#if>">
                                    <a href="/module/${module.id?c}">
                                       <i>
                                          <img class="defaulticon" src="/images/${module.type.value}.svg" alt="icon">
                                          <#--  <img class="activeicon" src="/images/${module.type.value}-hover.svg" alt="icon">  -->
                                       </i>
                                       ${module.label}
                                    </a>
                                 </li>
                           </#list>
                        </ul>
                     </div>
                  </li>

                  <li class="zc-submenu zc-submenu-dropdown dropdownsubmenu <#if url?starts_with('/reports')>current-active</#if>">
                     <a class="" href="javascript:void(0);">
                        <i class="menuico">
                           <img class="defaulticon" src="/images/reports.svg" alt="icon">
                           <img class="activeicon" src="/images/reports-hover.svg" alt="icon">
                        </i>
                        <span>Analytics</span>
                     </a>
                     <div class="zc-dropmenu btnsubmenu">
                        <span class="zc-droptitle">Analytics</span>
                        <ul class="zc-droporderlist">
                           <li>
                              <a href="/analytics/manage-dashboards">
                                 <i><img src="/images/analyticsdash.svg" alt="analyticsdash.svg"></i>
                                 Manage Dashboards
                              </a>
                           </li>
                           <li>
                              <a href="/analytics/manage-reports">
                                 <i><img src="/images/analyticschart.svg" alt="analyticschart.svg"></i>
                                 Reports
                              </a>
                           </li>
                        </ul>
                     </div>
                  </li>
                  </#if>
                  <li class=" <#if url?starts_with("/settings")>current-active</#if> zc-submenu zc-submenu-dropdown dropdownsubmenu">
                     <a class="" href="javascript:void(0);">
                        <i class="menuico">
                           <img class="defaulticon" src="/images/settings.svg" alt="icon">
                           <img class="activeicon" src="/images/settings-hover.svg" alt="icon">
                        </i>
                        <span>Settings</span>
                     </a>
                     <div class="zc-dropmenu btnsubmenu">
                        <span class="zc-droptitle">Settings</span>
                        <ul class="zc-droporderlist">
                           <li>
                              <a href="/settings/manage-user?tab=user">
                                 <i><img src="/images/user-octagon.svg" alt="user-octagon.svg"></i>
                                 User, Roles, Permissions
                              </a>
                           </li>
                           <li class="zc-dropdownicons <#if url?starts_with('/templates')>d-none</#if>">
                              <a href="javascript:void(0)">
                                 <i><img src="/images/cusetting.svg" alt="cusetting.svg"></i>
                                 Customization
                              </a>
                              <ul class="zc-droplistitem">
                              <#if org??>
                                 <li class="<#if userDetails.authorities?seq_contains('org_${org.id?c}_module_create')><#else>d-none</#if>">
                                    <a href="/settings/module">Modules, Forms, Fields</a>
                                 </li>
                              </#if>
                                 <li>
                                    <a href="/settings/pipeline" class="<#if userDetails.authorities?seq_contains('pipeline_customization_edit')><#else>d-none</#if>">Pipelines, Stages, Actions</a>
                                 </li>
                                 <li class="d-none">
                                    <a href="javascript:void(0);">Integrations</a>
                                 </li>
                                 <li>
                                    <a href="/settings/link-modules/1">Link Modules</a>
                                 </li>
                              </ul>
                           </li>
                           <li>
                              <a href="/import-history">
                                 <i><img src="/images/document-upload.svg" alt="user-octagon.svg"></i>
                                 Import History
                              </a>
                           </li>
                        </ul>
                     </div>
                  </li>
               </ul>

               <ul class="help-block">
                  <li>
                     <a class="" href="javascript:void(0);">
                        <i class="menuico">
                           <img class="defaulticon" src="/images/help.svg" alt="icon">
                           <img class="activeicon" src="/images/help-hover.svg" alt="icon">
                        </i>
                        <span>Help</span>
                     </a>
                  </li>
               </ul>
               <!-- <div class="move-down">Down</div> -->
            </aside>
            <#nested />
            <#include "/accountSettings.ftl">
            <#include "/successMsg.ftl">
            <#include "/errorMsg.ftl">
            <#include "/warningMsg.ftl">
            <#include "/footer.ftl">

               <script src="/js/crm/jquery.cookie.min.js"> </script>
               <script src="/js/core/selectize.min.js"></script>
               <script src="/js/core/odometer.js"></script>
               <#--  <script src="js/core/bootstrap-multiselect.min.js"> </script>  -->
               <#--  <script src="js/core/select2.full.min.js"></script>  -->
               <#--  <script src="js/core/custom.js"> </script>  -->
               <script src="/js/core/moment.min.js"></script>
               <script src="/js/core/jquery.mCustomScrollbar.concat.min.js"> </script>
               <script src="/js/core/jquery.sumoselect.min.js"></script>
               <script src="/js/core/jquery-ui.min.js"></script>
               <script src="/js/core/daterangepicker.min.js"></script>
               <script src="/js/core/web.js"> </script>
               <script src="/js/crm/crm.js"></script>
               <script src="/js/crm/crm-util.js"></script>
               <script src="/js/crm/extendedUser.js"></script>
               <@createMappingsConstants values=urlMappings namespace="mappings" />
   </body>
      <span id='hidden-custom-attr-span' class='d-none' hidden-custom-attr=''></span>
   </html>
</#macro>

<#macro mainOrgFrame title="">
<#setting datetime_format="dd MMM, yyyy hh:mm a">  <#--  TODO: Time format is hard coded here, it will be configurable in future -->

<#setting time_zone="Asia/Kolkata"> <#-- TODO: Timezone is hard coded here, it will be configurable in future -->

<#assign totalNumberOfModules = (modulesList?size)!0>

<#--  Defining a list which will hold first 4/5 modules   -->
<#assign topFiveModulesList = []>
<#--  Defining a list which will hold remaining modules (other than top 4/5 modules)   -->
<#assign remainingModulesList = []>

<#-- Iterating modules list generating two different lists   -->
<#--  NOTE: these list will be used only if total modules are more than 5  -->
<#if modulesList?has_content>
   <#list modulesList as module>
      <#assign currentIndex = module?index>

      <#--  We can change RHS if we want to change number of modules visible in main sideBar   -->
      <#if currentIndex <= 3>
      <#assign topFiveModulesList = topFiveModulesList + [module]>
      <#else>
      <#assign remainingModulesList = remainingModulesList + [module]>
      </#if>
   </#list>
</#if>

   <!DOCTYPE html>
   <html lang="en">

   <head>
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=0">
      <meta name="description" content="">
      <meta name="author" content="GirnarSoft">
      <meta name="theme-color" content="#3966c1">
      <#--  <meta name="_csrf" content="${_csrf.token}"/>  -->
      <#-- TODO - Abhinav remove this, its just for testing -->
      <#--  <meta http-equiv="Content-Security-Policy" content="upgrade-insecure-requests">  -->
      <title>VectorWork ${title}</title>
      <link rel="icon" type="image/x-icon" href="/images/fav.png">
      <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap"
         rel="stylesheet">
      <link type="text/css" rel="stylesheet" href="/css/font-awesome.css">
      <link type="text/css" rel="stylesheet" href="/css/custom.css">
      <link type="text/css" rel="stylesheet" href="/css/daterangepicker.css">
      <#--  <link rel="icon" type="image/png" sizes="16x16" href="/images/fav.png">  -->
      <link href="/css/nouislider.min.css" rel="stylesheet">
      <link href="/css/style.css" rel="stylesheet">
      <link rel="stylesheet" href="/css/jquery.mCustomScrollbar.min.css">
      <link rel="stylesheet" type="text/css" href="/css/icons.css">
      <link rel="stylesheet" type="text/css" href="/css/campaigns.css">
      <link rel="stylesheet" type="text/css" href="/css/selectize.css">
      <link href="/css/vectorcrm.css" rel="stylesheet">
      <link href="/css/vectorcrmresponsive.css" rel="stylesheet">
      <link type="text/css" rel="stylesheet" href="/css/vectorcrm-super-admin.css">
      <link type="text/css" rel="stylesheet" href="/css/crm/crmStyle.css">
      <!--[if lt IE 9]>
      <script src="/js/core/html5shiv.min.js"></script>
      <script src="/js/core/respond.min.js"></script>
      <![endif]-->
   </head>

   <body class="pt-0">
      <#include "/header.ftl">
         <#assign url=springMacroRequestContext.getRequestUri()>
            
            <#nested />
            <#include "/accountSettings.ftl">
            <#include "/successMsg.ftl">
            <#include "/errorMsg.ftl">
            <#include "/warningMsg.ftl">
            <#include "/footer.ftl">

               <script src="/js/core/jquery-1.11.1.min.js"> </script>
               <script src="/js/crm/jquery.cookie.min.js"> </script>
               <script src="/js/core/selectize.min.js"></script>
               <script src="/js/core/odometer.js"></script>
               <#--  <script src="js/core/bootstrap-multiselect.min.js"> </script>  -->
               <#--  <script src="js/core/select2.full.min.js"></script>  -->
               <#--  <script src="js/core/custom.js"> </script>  -->
               <script src="/js/core/moment.min.js"></script>
               <script src="/js/core/jquery.mCustomScrollbar.concat.min.js"> </script>
               <script src="/js/core/jquery.sumoselect.min.js"></script>
               <script src="/js/core/jquery-ui.min.js"></script>
               <script src="/js/core/daterangepicker.min.js"></script>
               <script src="/js/core/web.js"> </script>
               <script src="/js/crm/crm.js"></script>
               <script src="/js/crm/extendedUser.js"></script>
               <@createMappingsConstants values=urlMappings namespace="mappings" />
   </body>
      <span id='hidden-custom-attr-span' class='d-none' hidden-custom-attr=''></span>
   </html>
</#macro>

<#macro createMappingsConstants values namespace>
  <script>
    // Create the namespace if it doesn't exist
    if (typeof ${namespace} === 'undefined') {
      var ${namespace} = {};
    }

    <#list values as key, value>
      ${namespace}.${key} = "${value}";
    </#list>
  </script>
</#macro>