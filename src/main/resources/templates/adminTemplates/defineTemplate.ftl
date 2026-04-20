<#include "/main.ftl">
    <@mainFrame title="Templates">
        <main class="wrapper-outer crm-main-wrapper super-admin-main zc-responsive-pages">
            <div class="main-inner nomargin">
                <div class="zctabcontent innertemplate">
                    <div class="adminform">
                        <form action="<#if templateDetail??>/templates/${templateDetail.id}/define<#else>/templates/define</#if>" method="post" id="templateForm" enctype="multipart/form-data">
                            <#-- <input type="hidden" name="${_csrf.parameterName}" value="${_csrf.token}" /> -->
                            <div class="admincheckbar">
                                <div class="vectortooltiphover">
                                    <a href="/templates" class="backbtn zc-hover-icon">
                                        <i class="zc-icon-22"></i>
                                    </a>
                                </div>
                                <div class="steplistwrap">
                                    <ul class="d-flex">
                                        <li class="active">
                                            <div onclick="location.href='javascript:void(0);';">
                                                <div class="line">
                                                    <span class="cricle"></span>
                                                </div>
                                                <div class="text-step">Define</div>
                                            </div>
                                        </li>
                                        <li class="">
                                            <div onclick="location.href='javascript:void(0);';">
                                                <div class="line">
                                                    <span class="cricle"><span class="sonar-wave sonar-wave1"></span>
                                                        <span class="sonar-wave sonar-wave2"></span>
                                                        <span class="sonar-wave sonar-wave3"></span></span>
                                                </div>
                                                <div class="text-step">Roles </div>
                                            </div>
                                        </li>
                                        <li class="">
                                            <div onclick="location.href='javascript:void(0);';">
                                                <div class="line">
                                                    <span class="cricle"></span>
                                                </div>
                                                <div class="text-step">Modules </div>
                                            </div>
                                        </li>
                                        <li class="">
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
                            <div class="templateformwrap">
                                <div class="temformtitle">
                                    <h2>Create Template</h2>
                                    <p>Build a Industry wise template and publish it for your CRM.</p>
                                </div>
                                <div class="row">
                                    <#--  name  -->
                                    <div class="col-md-12">
                                        <div class="form-group upper-group">
                                            <span class="form-title">Template Name</span>
                                                <#if templateDetail??>
                                                  <input class="form-control" name="label" id="define-template-name" type="text" value="${templateDetail.label}">
                                                  <input class="form-control d-none" name="id" data-template-id="${templateDetail.id}" type="text" value="${templateDetail.id}">
                                                <#else>
                                                  <input class="form-control" name="label" id="define-template-name" type="text" value="">
                                                </#if>
                                            <@errorBlock/>
                                        </div>
                                    </div>
                                    <#--  icon  -->
                                    <div class="col-md-12">
                                        <div class="form-group upper-group">
                                            <div class="zc-retitle">
                                                <h4>Upload template icon .png or .svg file</h4>
                                            </div>
                                            <div class="zc-lead-doc zc-recording">
                                                <div class="upload_file">
                                                    <div class="form-control form-group upper-group  dateinput">
                                                        <label for="define-template-icon"  class="upload_label"><span id="fileNameLabel" class="form-title file-name-no-wrap"><#if templateDetail??> ${templateDetail.iconURL!'Upload image'}<#else>Upload
                                                                file</#if></span></label>
                                                        <input type="file" name="iconFile" id="define-template-icon" class="file-upload" >
                                                        <input type="text" name="iconURL" id="define-template-icon-url" class="" hidden >
                                                        <i><img src="/images/Vector.svg" alt="calendra"></i>
                                                    </div>
                                                        <@errorBlock/>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <#--  industries  -->
                                    <div class="col-md-12">
                                        <div class="form-group upper-group not-mid">
                                            <span class="form-title">Industry</span>
                                            <select id="define-template-industries" name="industries" class="custom-new-select" multiple >
                                                <#list industries as industry>
                                                    <option value=${industry.id?c} <#if templateDetail?? &&templateDetail.industries?seq_contains(industry.id)> selected</#if> >${industry.name}</option>
                                                </#list>
                                            </select>
                                            <@errorBlock/>
                                        </div>
                                    </div>
                                    <#--  teamsizes  -->
                                    <div class="col-md-12">
                                        <div class="form-group upper-group not-mid">
                                            <span class="form-title">Team Size</span>
                                            <select  id="define-template-teamSize" name="teamSizes" class="custom-new-select" multiple \>
                                                <#list teamSizes as teamSize>
                                                    <option value="${teamSize}" <#if templateDetail?? && templateDetail.teamSizes?seq_contains(teamSize)> selected</#if>>${teamSize}</option>
                                                </#list>
                                            </select>
                                            <@errorBlock/>
                                        </div>
                                    </div>
                                    <#--  tags  -->
                                    <div class="col-md-12">
                                        <div class="temformtitle">
                                            <h2>Add Tags</h2>
                                            <p>Tags organize digital content by topic, type, and trend for easy search and indexing.
                                            </p>
                                        </div>
                                        <div class="form-group upper-group upsideopen">
                                            <select id="define-template-tags" class="selectinputtags" name="tags" name="select" multiple="multiple">
                                                <#list tags as tag>
                                                    <option value="${tag.label}" <#if templateDetail?? && templateDetail.tags?seq_contains(tag.label)> selected</#if>>${tag.label}</option>
                                                </#list>
                                            </select>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="zc-btn-group d-flex align-items-center fixedgrup">
                                <!--use class dissabled button "disabled" -->
                                <button type="button" id="savedefine" class="zc-btn zc-btn-primary <#if !templateDetail??></#if>">Save & Continue</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </main>
    </@mainFrame>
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