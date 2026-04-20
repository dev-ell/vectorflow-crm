<#include "/main.ftl">
    <@mainFrame title="Pipeline List">
        <main class="wrapper-outer crm-main-wrapper zc-responsive-pages">
            <div class="main-inner zc-leadtable zc-main-inner no-zc-search-module pipeline-configuration">
                <div class="zc-pipelinetop">
                    <div class="zc-pipeline">
                        <div class="pipeline-left">
                            <div class="pipeline-title">
                                <h2>Pipelines, Stages, Actions
                                </h2>
                            </div>
                        </div>
                        <div class="zc-titletext">
                            <div class="titletextleft">
                                <p>This page allows you to manage lead & deal processes by organizing the stages in pipeline.</p>
                            </div>
                            <div class="zc-multiactisearch">
                                <div class="multiactionbtn ">
                                    <a href="javascript:void(0);" class="newpipelineclk"> <i class="zc-icon-63 <#if userDetails.authorities?seq_contains('pipeline_customization_manage_pipelines')><#else>d-none</#if>"></i> New Pipeline</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="zc-table-outer">
                    <div class="zc-table-box">
                        <div class="zc-tablewrap zc-thround">
                            <table class="hovertable">
                                <tr>
                                    <th>Pipeline Name</th>
                                    <th>Module Name</th>
                                    <th>Description</th>
                                    <th>Last Modified</th>
                                    <th class="<#if userDetails.authorities?seq_contains('pipeline_customization_disable')><#else>d-none</#if>">Status</th>
                                    <th>&nbsp;</th>
                                </tr>
                                <#list workflows as workflow>
                                    <tr>
                                        <!-- pipeline name -->
                                        <td><span class="tdname"><a class="open-pipeline-canvas <#if userDetails.authorities?seq_contains('pipeline_customization_manage_pipelines')><#else>disable-label</#if>" href="javascript:void(0);" id="pipelineName_${workflow.id?c}" data-pipeline-module="${workflow.moduleId?c}" data-pipeline-name=${workflow.name}>${workflow.name}</a></span>
                                        <#if workflow.isAnchor == true>
                                        <span class="zc-defaulttag">Primary</span></td>
                                        </#if>
                                        <!-- module name -->
                                        <td><span class="tdname"><a class="open-pipeline-canvas <#if userDetails.authorities?seq_contains('pipeline_customization_manage_pipelines')><#else>disable-label</#if>" href="javascript:void(0);" id="pipelineModuleId_${workflow.id?c}" data-pipeline-module="${workflow.moduleId?c}">${workflow.moduleName!'test module'}</a></span></td>
                                        <!-- pipeline description   -->
                                        <td class="tdtext">
                                            <span class="btnmore">
                                                <span class="text toggle-text" id="pipelineDescription_${workflow.id?c}" data-pipeline-description="${workflow.description!''}">${workflow.description!''}
                                                </span>
                                            </span>
                                        </td>
                                        <!-- last modified by   -->
                                        <td class="zc-nameimg">
                                            <div class="leadiner">
                                                <figure class="navybluedate">
                                                <#if ((workflow.updatedBy!'USER')?last_index_of(' ')) == -1>
                                                    ${(workflow.updatedBy!'USER')[0]}
                                                <#else>
                                                    ${(workflow.updatedBy!'USER')[0] +
                                                    (workflow.updatedBy!'USER')[(workflow.updatedBy!'USER')?last_index_of(' ')+1]} 
                                                </#if>
                                                </figure>
                                                <div class="leadname">
                                                <#assign date = workflow.updatedAt?datetime>
                                                    <h3>${workflow.updatedBy!'USER'} - <span>${date?datetime}</span></h3>
                                                </div>
                                            </div>
                                        </td>
                                        <!--  pipeline status  -->
                                        <td class="status <#if userDetails.authorities?seq_contains('pipeline_customization_disable')><#else>d-none</#if>">
                                            <div class="zc-switchbox pipeline-status-hover">
                                                <label class="switch">
                                                    <input type="checkbox"  class="pipeline-status" id="pipelineStatus_${workflow.id?c}" data-pipeline-status="${workflow.isActive?string('yes','no')}" <#if workflow.isActive> checked </#if>>
                                                    <span class="slider round"></span>
                                                </label>
                                            </div>
                                        </td>
                                        <!--  pipeline icons on hover  -->
                                        <td class="zc-actiontd <#if userDetails.authorities?seq_contains('pipeline_customization_manage_pipelines')><#else>d-none</#if>">
                                            <div class="actionouter vectortooltiphover">
                                                <a href="javascript:void(0);" class="zc-action-dots editpipelineclk" id="editPipelineId_${workflow.id?c}">
                                                    <i>
                                                        <img src="/images/editicon.svg" alt="editicon.svg">
                                                    </i>
                                                </a>
                                                <span class="vector-tootip">Edit Pipeline</span>
                                            </div>
                                            <div class="actionouter vectortooltiphover">
                                                <a href="javascript:void(0);" class="zc-action-dots copyPipeline" id="copyPipelineId_${workflow.id?c}" data-module-id="${workflow.moduleId?c}" data-org-id="${workflow.organizationId?c}">
                                                    <i>
                                                        <img src="/images/document-copy.svg" alt="document-copy.svg">
                                                    </i>
                                                </a>
                                                <span class="vector-tootip">Clone Pipeline</span>
                                            </div>
                                            <div class="actionouter vectortooltiphover">
                                                <a href="javascript:void(0)" class="zc-action-dots userinadminclick-dd" id="primaryPipelineId_${workflow.id?c}" data-module-id="${workflow.moduleId?c}">
                                                    <i>
                                                        <img src="/images/starimg.svg" alt="starimg.svg">
                                                    </i>
                                                </a>
                                                <span class="vector-tootip">Set as Default</span>
                                            </div>
                                        </td>
                                    </tr>
                                </#list>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </main>


      <!--/Edit Pipeline-->
      <div id="EditPipelineModel" class="zc-right-fixed-model zc-popup-outer">
         <form action="/settings/pipeline/update" id="editPipelineForm" method="post">
            <#--  <input type="hidden" name="${_csrf.parameterName}" value="${_csrf.token}" />  -->
            <div class="zc-popup-sidebar zc-sm-sidebar">
               <div class="zc-popup-top">
                  <div class="zc-popup-title">
                     <h2>Edit Pipeline</h2>
                  </div>
                  <div class="zc-popup-close">
                     <a href="#" class="zc-close"><i class="zc-icon-03"></i></a>
                  </div>
               </div>
               <div class="zc-popup-form">
                  <div class="zc-form-fields">
                     <div class="row">
                        <div class="col-md-12">
                           <div class="form-group upper-group not-mid pipeline-name">
                              <span class="form-title">Pipeline Name</span>
                              <input class="form-control" id="pipelineNameEditForm" type="text" value="" name="name">
                              <input type="hidden" class="form-control" id="pipelineIdEditForm" type="text" value="" name="id">
                              
                              <span class="error-text error-box" style="display:none">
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
                                    <span class="validation-error-msg"></span>
                                </span>
                           </div>
                        </div>
                        <div class="col-md-12">
                           <div class="form-group upper-group not-mid disabled">
                              <span class="form-title">Select Module</span>
                              <select class="custom-new-select" id="moduleIdEditForm" name="moduleId">
                              <#list modulesList as module>
                                 <option id = "module_${module.id?c}" value="${module.id?c}">${module.label}</option>
                              </#list>
                              </select>
                           </div>
                        </div>
                        <div class="col-md-12">
                           <div class="form-group upper-group form-comment not-mid">
                              <span class="form-title">Description</span>
                              <textarea class="form-control comment-group" rows="5" id="pipelineDescEditForm" name="description">When someone fills a form on your webs</textarea>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
               <div class="zc-btn-row d-flex align-items-center">
                  <a href="javascript:void(0);" class="zc-close closepop zc-btn zc-btn-border">Cancel</a>
                  <button type="button" id="submitButtonEditForm" class="zc-btn zc-btn-primary">Save & Continue</button>
               </div>
            </div>
         </form>
         <div class="zc-overlay">&nbsp;</div>
      </div>


      <!--/Create New Pipeline-->
      <div id="NewPipelineModel" class="zc-right-fixed-model zc-popup-outer">
        <form action="/settings/pipeline/new" id="newPipelineForm" method="post">
        <#--  <input type="hidden" name="${_csrf.parameterName}" value="${_csrf.token}" />  -->
            <div class="zc-popup-sidebar zc-sm-sidebar">
            <!-- heading   -->
               <div class="zc-popup-top">
                  <div class="zc-popup-title">
                     <h2>Create New Pipeline</h2>
                  </div>
                  <div class="zc-popup-close">
                     <a href="#" class="zc-close"><i class="zc-icon-03"></i></a>
                  </div>
               </div>
               <div class="zc-popup-form">
                  <div class="zc-form-fields">
                     <div class="row">
                        <!--  pipeline name  -->
                        <div class="col-md-12">
                           <div class="form-group upper-group not-mid pipeline-name">
                                <span class="form-title">Pipeline Name</span>
                                <input class="form-control" id="pipelineNameNewForm" type="text" value="" placeholder="" name="name">
                                <span class="error-text error-box" style="display:none">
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
                                    <span class="validation-error-msg"></span>
                                </span>
                           </div>
                        </div>
                        <#--  module name  -->
                        <div class="col-md-12">
                           <div class="form-group upper-group not-mid">
                              <span class="form-title">Select Module</span>
                              <select class="custom-new-select" id="moduleIdNewForm" name="moduleId">
                              <#list modulesList as module>
                                  <option id = "module_${module.id?c}" value="${module.id?c}">${module.label}</option>
                              </#list>
                              </select>
                           </div>
                        </div>
                        <#--  description  -->
                        <div class="col-md-12">
                           <div class="form-group upper-group form-comment">
                              <span class="form-title">Description</span>
                              <textarea class="form-control comment-group" rows="5" name="description"></textarea>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
               <div class="zc-btn-row d-flex align-items-center">
                  <a href="javascript:void(0);" class="zc-close closepop zc-btn zc-btn-border">Cancel</a>
                  <button type="button" id="submitButtonNewForm" class="zc-btn zc-btn-primary">Save & Continue</button>
               </div>
            </div>
         </form>
         <div class="zc-overlay">&nbsp;</div>
      </div>
    </@mainFrame>
    <script src="/js/crm/pipeline.js"></script>
