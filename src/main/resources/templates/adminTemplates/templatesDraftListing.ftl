<#assign totalProgress = 100>
<#assign steps = 6>

<#assign basePercent = totalProgress / steps>
<#assign roundedResult = basePercent?floor>

<#assign defineProgess = roundedResult>
<#assign roleProgess = roundedResult * 2>
<#assign moduleProgess = roundedResult * 3>
<#assign pipelineProgess = roundedResult * 4>
<#assign reportProgess = roundedResult * 5>
<#assign dashboardProgess = roundedResult * 6>
<div class="zc-tablewrap">
    <table class="hovertable">
        <thead>
            <tr>
                <th>Icon</th>
                <th>Template Name</th>
                <th>Industry</th>
                <th>Team Size</th>
                <th>Last Modified By</th>
                <th>Status</th>
                <th>&nbsp;</th>
            </tr>
        </thead>
        <tbody>
            <#list draftTemplates as template>
                <tr>
                    <#--  icon  -->
                    <td><span class="tdname iconpt"><img src="${template.iconURL}" alt="" width="30px"></span></td>
                    <#--  name  -->
                    <td><span class="tdname search-field-name">
                            ${template.label}
                        </span>
                    </td>
                    <#--  industries  -->
                    <td class="shared-to zc-tootltiprow">
                        <#assign industriesLength=template.industries?size>
                        <#list template.industries as industryId>
                            <#if industryId?counter lt 3>
                                <span>
                                    <#list industries as industry>
                                        <#if industry.id==industryId>
                                            ${industry.name}
                                        </#if>
                                    </#list>
                                    <#if industryId?has_next && industryId?counter !=2>
                                        ,
                                    </#if>
                                </span>
                                <#else>
                                    <div class="zc-tool">
                                        +${industriesLength-2} Other
                                        <span class="vector-tootip">
                                            <div>
                                                <#list template.industries as industryId>
                                                    <#if industryId?counter gte 3>
                                                        <#list industries as industry>
                                                            <#if industry.id==industryId>
                                                                <small>
                                                                    ${industry.name}
                                                                </small>
                                                            </#if>
                                                        </#list>
                                                    </#if>
                                                </#list>
                                            </div>
                                        </span>
                                    </div>
                                <#break>
                            </#if>
                        </#list>
                    </td>
                    <#--  team size  -->
                    <td class="shared-to zc-tootltiprow">
                        <#assign templateTeamSizeLength=template.teamSizes?size>
                            <#list template.teamSizes as team>
                                <#if team?counter lt 3>
                                    <span class="tdname tderrored">
                                        ${team}
                                        <#if team?has_next && team?counter !=3>
                                            ,
                                        </#if>
                                    </span>
                                    <#else>
                                        <div class="zc-tool">
                                            ${templateTeamSizeLength - 2} Other
                                            <span class="vector-tootip">
                                                <div>
                                                    <#if team?counter gte 3>
                                                        <small>
                                                            ${team}
                                                        </small>
                                                    </#if>
                                                </div>
                                            </span>
                                        </div>
                                        <#break>
                                </#if>
                            </#list>
                    </td>
                    <td class="zc-nameimg">
                        <div class="leadiner">
                            <figure class=" navybluedate">
                                <#list usersMap as key,value>
                                    <#if template.updatedBy==key>
                                        <#if ((value?trim!'USER')?last_index_of(' ')) == -1>
                                            ${(value?trim!'USER')[0]}
                                        <#else>
                                            ${(value?trim!'USER')[0] + (value?trim!'USER')[(value?trim!'USER')?last_index_of(' ')+1]}
                                        </#if>
                                    </#if>
                                </#list>
                            </figure>
                            <div class="leadname">
                                <h3>
                                    <#list usersMap as key,value>
                                        <#if template.updatedBy==key>
                                        ${value?trim} -
                                        </#if>
                                    </#list>
                                    <span>
                                        ${template.updatedAt?datetime}
                                    </span>
                                </h3>
                            </div>
                        </div>
                    </td>
                    <#--  status  -->
                    <td>
                        <div class="recentimportwrap recentprogress">
                            <ul>
                               <li>
                                  <div class="recentlinewrap">
                                     <div class="percentagebar progress-bar">
                                        <div class="percentageline" data-size="<#if 'DEFINE' == template.checkpoint>${roundedResult}<#elseif 'ROLES' == template.checkpoint>${roleProgess}<#elseif 'MODULES' == template.checkpoint>${moduleProgess}<#elseif 'PIPELINE' == template.checkpoint>${pipelineProgess}<#elseif 'REPORTS' == template.checkpoint>${reportProgess}<#elseif 'DASHBOARDS' == template.checkpoint>${dashboardProgess}<#else></#if>">
                                           <span class="percent"></span>
                                        </div>
                                     </div>
                                     <div class="txt">Completed</div>
                                  </div>
                               </li>
                            </ul>
                        </div>
                    </td>
                    <#--  action  -->
                    <td class="zc-actiontd centertext">
                        <div class="d-flex align-items-center justify-content-end comptemoouter">
                           <a href="/templates/${template.id}" class="zc-btn zc-blue-border">Complete Template</a>
                           <div class="dropdownsubmenu">
                              <a href="javascript:void(0)" class="zc-action-dots">
                                 <i><img src="/images/threedot.svg" alt="icon"></i>
                              </a>
                              <div class="btnsubmenu">
                                 <ul>
                                    <li class="delete">
                                       <a href="/api/v1/templates/${template.id}/delete" class="btnDeleteRow deleteTemplateBtn" ><i><img src="/images/trash.svg" alt="trash" class="mCS_img_loaded"></i>Delete</a>
                                    </li>
                                 </ul>
                              </div>
                           </div>
                        </div>
                    </td>
                </tr>
            </#list>
        </tbody>
    </table>
</div>
<div class="pagination template-listing-pagination-draft">
    <#assign totalDraftPages = (totalDraftTemplatesCount/10)?ceiling >
    <ul>
        <li>
            <a href="javascript:void(0);" class="prev-btn-draft">
                <i>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M6.83252 3L1.83252 8L6.83252 13" stroke="#0F1425" stroke-opacity="0.84" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" />
                        <path d="M14.1675 8H2.16748" stroke="#0F1425" stroke-opacity="0.84" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" />
                    </svg>
                </i>
            </a>
        </li>
        <div id = "template-page-numbers-draft"></div>
        <li>
            <a href="javascript:void(0);" class="next-btn-draft">
                <i>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M9.16748 3L14.1675 8L9.16748 13" stroke="#0F1425" stroke-opacity="0.84" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" />
                        <path d="M1.83252 8H13.8325" stroke="#0F1425" stroke-opacity="0.84" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" />
                    </svg>
                </i>
            </a>
        </li>
    </ul>
</div>
<script>
    var enablePagination = true;
    var totalDraftPages = ${totalDraftPages?c};
</script>