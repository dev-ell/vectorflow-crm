<#include "/main.ftl">
<@mainOrgFrame title="Organization Setup">
    <main class="wrapper-outer crm-main-wrapper super-admin-main zc-responsive-pages zc-templates" style="padding-left: 0;">
        <div class="main-inner tembbarspace">
            <div class="zc-pipelinetop suberadmintopbar">
                <div class="zc-pipeline">
                    <div class="pipeline-left">
                        <div class="pipeline-title">
                            <h2>Industry wise CRM Templates</h2>
                        </div>
                        <p>Select template to setup your organisation with.</p>
                    </div>
                </div>
            </div>
            <div class="zc-table-outer published-table">
                <div class="zc-table-box">
                    <div class="zc-table-top  import-tabletop">
                        <div class="zc-tbleft">
                            <h2>Templates</h2>
                        </div>
                        <div class="zc-tbright">
                            <ul class="d-flex rightsearchpanel">
                                <li>
                                    <div class="zc-multiactisearch">
                                        <div class="form-group searchbox">
                                            <button class="btn-search">
                                                <i><img src="/images/search-normal.svg" alt="search-normal.svg" class="mCS_img_loaded"></i>
                                            </button>
                                            <input class="form-control" type="text" value="" placeholder="Search Template">
                                        </div>
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div >
                      <div class="zc-tablewrap">
                          <table class="hovertable" id="template=list-for-org-setup">
                              <thead>
                                  <tr>
                                      <th>Icon</th>
                                      <th>Template Name</th>
                                      <th>Industry</th>
                                      <th>Team Size</th>
                                      <th>Usage</th>
                                      <th>Last Modified By</th>
                                      <th>&nbsp;</th>
                                  </tr>
                              </thead>
                              <tbody>
                                  <#list templates as template>
                                      <tr template-list-data-id=${template.id?c}>
                                          <td><span class="tdname iconpt"><img src="${template.iconURL}" alt="" width="30px"></span></td>
                                          <td><span class="tdname search-field-name">
                                                  ${template.label}
                                              </span>
                                          </td>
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
                                          <td><span class="tdname">
                                            <#if templateUsageMap?size == 0>
                                                0
                                            <#else>
                                                <#list templateUsageMap as key, value>
                                                    <#if key == template.id>${value!0}<#break></#if>
                                                </#list>
                                            </#if>
                                          </span></td>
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
                                                              ${(template.updatedAt?datetime)!''}
                                                          </span>
                                                      </h3>
                                                  </div>
                                              </div>
                                          </td>
                                          <td class="zc-actiontd">
                                            <button type="button" class="zc-btn zc-btn-primary setupOrgUsingTemplate"><a href="/templates/setup/${template.id}" style="color: white;text-decoration: none;">Consume</a></button>
                                          </td>
                                      </tr>
                                  </#list>
                              </tbody>
                          </table>
                      </div>
                    </div>
                </div>
            </div>
        </div>
    </main>
</@mainOrgFrame>