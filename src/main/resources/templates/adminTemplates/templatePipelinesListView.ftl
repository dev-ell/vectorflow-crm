<#include "/main.ftl">
    <@mainFrame title="Pipelines">
        <main class="wrapper-outer crm-main-wrapper super-admin-main zc-responsive-pages">
            <div class="main-inner nomargin">
                <div class="zctabcontent innertemplate">
                    <div class="adminform">
                        <form action="report-empty.html">
                            <#-- checkpoints view  -->
                            <div class="admincheckbar mb0">
                                <div class="vectortooltiphover">
                                    <a href="/templates/${templateId}/modules" class="backbtn zc-hover-icon">
                                        <i class="zc-icon-22"></i>
                                    </a>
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
                                                <div class="text-step">Roles</div>
                                            </div>
                                        </li>
                                        <li class="done">
                                            <div onclick="location.href='javascript:void(0);';">
                                                <div class="line">
                                                    <span class="cricle"></span>
                                                </div>
                                                <div class="text-step">Modules</div>
                                            </div>
                                        </li>
                                        <li class="active">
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
                            <#--  main view  -->
                            <div class="zc-table-outer stepstablewrap">
                                <div class="zc-table-box zc-role-form">
                                    <div class="zc-table-top">
                                        <div class="zc-tbleft">
                                            <h2 class="zc-title">Pipeline</h2>
                                            <span>This page allows you to manage lead & deal processes by
                                                organizing the stages in pipeline.</span>
                                        </div>
                                        <div class="zc-tbright">
                                            <div class="zc-multiactisearch">
                                                <div class="multiactionbtn">
                                                    <a href="javascript:void(0);" id="newpipelineclkTemplate">
                                                        <i>
                                                            <svg width="20" height="21" viewBox="0 0 20 21" fill="none"
                                                                xmlns="http://www.w3.org/2000/svg">
                                                                <path d="M5 10.5H15" stroke="white" stroke-width="1.5"
                                                                    stroke-linecap="round" stroke-linejoin="round"></path>
                                                                <path d="M10 15.5V5.5" stroke="white" stroke-width="1.5"
                                                                    stroke-linecap="round" stroke-linejoin="round"></path>
                                                            </svg></i>
                                                        New Pipeline</a>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="zc-tablewrap">
                                        <table class="hovertable">
                                            <tr>
                                                <th>Pipeline Name</th>
                                                <th>Module</th>
                                                <th>Description</th>
                                                <th>Last Modified By</th>
                                                <th>&nbsp;</th>
                                            </tr>
                                            <#list workflows as workflow>
                                                <tr>
                                                    <!-- workflow-name -->
                                                    <td>
                                                        <span class="tdname">
                                                            <a class="open-pipeline-canvas" href="javascript:void(0);" id="pipelineName_${workflow.id?c}" data-pipeline-id="${workflow.id}" data-template="${templateId?c}" data-pipeline-module="${workflow.moduleId?c}" data-pipeline-name="${workflow.name}">
                                                                ${workflow.name}
                                                            </a>
                                                        </span>
                                                        <#if workflow.isAnchor == true>
                                                        <span class="zc-defaulttag">Primary</span></td>
                                                        </#if>
                                                    </td>
                                                    <!-- module-name   -->
                                                    <td class="tdtext">
                                                        <span class="tdname">
                                                            <a class="open-pipeline-canvas" href="javascript:void(0);" id="pipelineModuleId_${workflow.id?c}" data-template="${templateId?c}" data-pipeline-module="${workflow.moduleId?c}">${workflow.moduleName!'test module'}</a>
                                                        </span>
                                                    </td>
                                                    <!-- description   -->
                                                    <td class="tdtext">
                                                        <span class="btnmore">
                                                            <span class="text toggle-text" id="description_${workflow.id}">
                                                                ${workflow.description!""}
                                                            </span>
                                                        </span>
                                                    </td>
                                                    <!--  last modified by  -->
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
                                                    <td class="zc-actiontd">
                                                        <div class="dropdownsubmenu">
                                                            <a href="javascript:void(0)" class="zc-action-dots">
                                                                <i><img src="/images/threedot.svg" alt="icon" /></i>
                                                            </a>
                                                            <div class="btnsubmenu">
                                                                <ul>
                                                                    <li>
                                                                        <a href="#" class="editOption" data-pipeline-id="${workflow.id}" data-template="${templateId?c}" data-pipeline-module="${workflow.moduleId?c}" data-pipeline-name="${workflow.name}"><i>
                                                                                <svg width="14" height="14" viewBox="0 0 14 14" fill="none"
                                                                                    xmlns="http://www.w3.org/2000/svg">
                                                                                    <path
                                                                                        d="M8.16699 1.16797H5.25033C2.33366 1.16797 1.16699 2.33464 1.16699 5.2513V8.7513C1.16699 11.668 2.33366 12.8346 5.25033 12.8346"
                                                                                        stroke="#0F1425" stroke-linecap="round"
                                                                                        stroke-linejoin="round" />
                                                                                    <path d="M12.834 5.83594V7.58594" stroke="#0F1425"
                                                                                        stroke-linecap="round" stroke-linejoin="round" />
                                                                                    <path
                                                                                        d="M12.8337 5.83464H10.5003C8.75033 5.83464 8.16699 5.2513 8.16699 3.5013V1.16797L12.8337 5.83464Z"
                                                                                        stroke="#0F1425" stroke-linecap="round"
                                                                                        stroke-linejoin="round" />
                                                                                    <path
                                                                                        d="M10.6228 9.19754L8.55777 11.2625C8.47611 11.3442 8.40026 11.4959 8.38276 11.6067L8.27193 12.3942C8.2311 12.68 8.42943 12.8784 8.71527 12.8375L9.50277 12.7267C9.6136 12.7092 9.7711 12.6334 9.84694 12.5517L11.9119 10.4867C12.2678 10.1309 12.4369 9.71672 11.9119 9.19172C11.3928 8.67255 10.9786 8.8417 10.6228 9.19754Z"
                                                                                        stroke="#0F1425" stroke-miterlimit="10"
                                                                                        stroke-linecap="round" stroke-linejoin="round" />
                                                                                    <path
                                                                                        d="M10.3252 9.49609C10.5002 10.1261 10.9902 10.6161 11.6202 10.7911"
                                                                                        stroke="#0F1425" stroke-miterlimit="10"
                                                                                        stroke-linecap="round" stroke-linejoin="round" />
                                                                                </svg> </i>Edit pipeline</a>
                                                                    </li>
                                                                    <li>
                                                                        <a href="javascript:void(0);" class="clonerow cloneOption" data-pipeline-id="${workflow.id}" data-template="${templateId?c}" data-pipeline-module="${workflow.moduleId?c}" data-pipeline-name="${workflow.name}"><i>
                                                                                <svg width="14" height="14" viewBox="0 0 14 14" fill="none"
                                                                                    xmlns="http://www.w3.org/2000/svg">
                                                                                    <path
                                                                                        d="M9.9165 7.81699V9.56699C9.9165 11.9003 8.98317 12.8337 6.64984 12.8337H4.43317C2.09984 12.8337 1.1665 11.9003 1.1665 9.56699V7.35033C1.1665 5.01699 2.09984 4.08366 4.43317 4.08366H6.18317M9.9165 7.81699H8.04984C6.64984 7.81699 6.18317 7.35033 6.18317 5.95033V4.08366M9.9165 7.81699L6.18317 4.08366M6.7665 1.16699H9.09984M4.08317 2.91699C4.08317 1.94866 4.86484 1.16699 5.83317 1.16699H7.3615M12.8332 4.66699V8.27783C12.8332 9.18199 12.0982 9.91699 11.194 9.91699M12.8332 4.66699H11.0832C9.77067 4.66699 9.33317 4.22949 9.33317 2.91699V1.16699L12.8332 4.66699Z"
                                                                                        stroke="#0F1425" stroke-linecap="round"
                                                                                        stroke-linejoin="round" />
                                                                                </svg> </i>Clone pipeline</a>
                                                                    </li>
                                                                    <li>
                                                                        <a href="javascript:void(0);" class="clonerow setDefaultOption" data-pipeline-id="${workflow.id}" data-template="${templateId?c}" data-pipeline-module="${workflow.moduleId?c}" data-pipeline-name="${workflow.name}"><i>
                                                                                <img src="/images/starimg.svg" alt="trash"
                                                                                    class="mCS_img_loaded" /></i>Set as default</a>
                                                                    </li>
                                                                    <li class="delete" data-pipeline-id="${workflow.id}" data-template="${templateId?c}" data-pipeline-module="${workflow.moduleId?c}" data-pipeline-name="${workflow.name}">
                                                                        <a href="javascript:void(0);" class="deleteclonerow-pipeline editOptions" data-pipeline-id="${workflow.id}" data-template="${templateId?c}" data-pipeline-module="${workflow.moduleId?c}" data-pipeline-name="${workflow.name}"><i><img
                                                                                    src="/images/trash.svg" alt="trash"
                                                                                    class="mCS_img_loaded" /></i>Delete Pipeline</a>
                                                                    </li>
                                                                </ul>
                                                            </div>
                                                        </div>
                                                    </td>
                                                </tr>
                                            </#list>
                                        </table>
                                    </div>
                                </div>
                            </div>
                            <div class="zc-btn-group d-flex align-items-center fixedgrup">
                                <a href="javascript:void(0);" class="closepop zc-btn zc-btn-border">Save as Draft</a>
                                <button type="button" class="zc-btn zc-btn-primary" id="gotoReportPageBtn">
                                    Publish
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </main>
    </@mainFrame>
    <!--/Create New Pipeline-->
    <div id="NewPipelineBodyModel" class="zc-right-fixed-model zc-popup-outer">
        <form action="/templates/${templateId}/pipeline" method="post">
            <#--  <input type="hidden" name="${_csrf.parameterName}" value="${_csrf.token}" />  -->
            <div class="zc-popup-sidebar zc-sm-sidebar">
                <div class="zc-popup-top">
                    <div class="zc-popup-title">
                        <h2 id="pipelineFormHeading">Create New Pipeline</h2>
                        <!-- <a href="#">Edit Page Layout</a> -->
                    </div>
                    <div class="zc-popup-close">
                        <a href="#" class="zc-close"><i class="zc-icon-03"></i></a>
                    </div>
                </div>
                <div class="zc-popup-form">
                    <div class="zc-form-fields">
                        <div class="row">
                            <div class="col-md-12 d-none">
                                <div class="form-group upper-group" id="pipelineIdDiv">
                                    <span class="form-title">Pipeline id</span>
                                    <input class="form-control" type="text" id="pipelineIdNew" value="" name="id">
                                </div>
                            </div>
                            <#--  pipeline name  -->
                            <div class="col-md-12">
                                <div class="form-group upper-group" id="pipelineNameDiv">
                                    <span class="form-title">Pipeline eg: Leads, Deals</span>
                                    <input class="form-control" type="text" id="pipelineName" value="" name="name">
                                        <span class="error-text error-box" style="display:none" >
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
                            <#--  module id  -->
                            <div class="col-md-12">
                                <div class="form-group upper-group not-mid" id="moduleNameDiv">
                                    <span class="form-title">Select Module </span>
                                    <select class="select-new" id ="moduleId" name="moduleId">
                                        <#list modulesList as module>
                                            <option id="module_${module.id?c}" value="${module.id?c}">
                                                ${module.label}
                                            </option>
                                        </#list>
                                    </select>
                                </div>
                            </div>
                            <#--  description  -->
                            <div class="col-md-12">
                                <div class="form-group upper-group form-comment" id="descDiv">
                                    <span class="form-title">Description</span>
                                    <textarea class="form-control comment-group" rows="5" id="comment" name="description"></textarea>
                                </div>
                            </div>
                            <#--  Hidden becuase do not have clearity  -->
                            <#--  <div class="col-md-12">
                                <div class="zc-checkbox">
                                    <div class="md-checkbox">
                                        <input id="man-1" type="checkbox" checked="">
                                        <label for="man-1">Mark as Default
                                            <span>Typically refers to the predefined stages</span>
                                        </label>
                                    </div>
                                </div>
                            </div>  -->
                        </div>
                    </div>
                </div>
                <div class="zc-btn-row d-flex align-items-center">
                    <a href="javascript:void(0);" class="closepop zc-btn zc-btn-border">Cancel</a>
                    <button type="submit" class="zc-btn zc-btn-primary continuesaveclk">Save & Continue</button>
                </div>
            </div>
        </form>
        <div class="zc-overlay">&nbsp;</div>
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
    <script>
    var templateId = ${templateId};
    var enablePagination = false;
    </script>
    <script src="/js/crm/templates.js"></script>