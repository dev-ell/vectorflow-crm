<#include "/main.ftl">
    <@mainFrame title="Pipelines">
        <main class="wrapper-outer crm-main-wrapper super-admin-main zc-responsive-pages">
            <div class="main-inner nomargin emptytempwrap">
                <div class="zctabcontent innertemplate zc-empty-wrap">
                    <div class="adminform">
                        <form>
                            <div class="admincheckbar mb0">
                                <div class="vectortooltiphover">
                                    <a href="/templates/${templateId}/modules" class="backbtn zc-hover-icon">
                                        <i class="zc-icon-22"></i>
                                    </a>
                                    <span class="vector-tootip">Back to Role</span>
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
                                        <li class="done">
                                            <div onclick="location.href='javascript:void(0);';">
                                                <div class="line">
                                                    <span class="cricle"></span>
                                                </div>
                                                <div class="text-step">Modules </div>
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
                            <div class="zc-empty-outer">
                                <div class="zc-empty-group">
                                    <div class="img_cont">
                                        <img src="/images/empty-module.png" alt="state01">
                                    </div>
                                    <div class="zc-empty-group-content">
                                        <h2>No pipelines yet</h2>
                                        <p>This page allows you to manage lead & deal processes by <br>organizing the stages in
                                            pipeline.</p>
                                    </div>
                                    <a href="javascript:void(0);" class="zc-empty-btn newpipelineclk">
                                        <i>
                                            <svg width="20" height="21" viewBox="0 0 20 21" fill="none"
                                                xmlns="http://www.w3.org/2000/svg">
                                                <path d="M5 10.5H15" stroke="white" stroke-width="1.5" stroke-linecap="round"
                                                    stroke-linejoin="round" />
                                                <path d="M10 15.5V5.5" stroke="white" stroke-width="1.5" stroke-linecap="round"
                                                    stroke-linejoin="round" />
                                            </svg>
                                        </i>
                                        New Pipeline</a>
                                </div>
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
                        <h2>Create New Pipeline</h2>
                        <!-- <a href="#">Edit Page Layout</a> -->
                    </div>
                    <div class="zc-popup-close">
                        <a href="#" class="zc-close"><i class="zc-icon-03"></i></a>
                    </div>
                </div>
                <div class="zc-popup-form">
                    <div class="zc-form-fields">
                        <div class="row">
                            <div class="col-md-12">
                                <div class="form-group upper-group">
                                    <span class="form-title">Pipeline eg: Leads, Deals</span>
                                    <input class="form-control" name="name" type="text" value="">
                                </div>
                            </div>
                            <div class="col-md-12">
                                <div class="form-group upper-group not-mid">
                                    <span class="form-title">Select Module </span>
                                    <select class="select-new" name="moduleId">
                                        <#list modulesList as module>
                                            <option id="module_${module.id?c}"  value="${module.id?c}">
                                                ${module.label}
                                            </option>
                                        </#list>
                                    </select>
                                </div>
                            </div>
                            <div class="col-md-12">
                                <div class="form-group upper-group form-comment">
                                    <span class="form-title">Description</span>
                                    <textarea class="form-control comment-group" rows="5" id="comment" value="" name="text" ></textarea>
                                </div>
                            </div>
                            
                        </div>
                    </div>
                </div>
                <div class="zc-btn-row d-flex align-items-center">
                    <a href="javascript:void(0);" class="closepop zc-btn zc-btn-border">Cancel</a>
                    <button type="submit" class="zc-btn zc-btn-primary" id="continuesaveclk">Save & Continue</button>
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
    var enablePagination = false;
    </script>
    <script src="/js/crm/templates.js"></script>