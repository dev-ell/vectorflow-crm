<div class="zc-tablewrap">
    <table class="hovertable">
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
                        <#list templateUsageMap as key, value>
                            <#if key == template.id>${value!0}<#break></#if>
                        </#list>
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
                                        ${template.updatedAt?datetime}
                                    </span>
                                </h3>
                            </div>
                        </div>
                    </td>
                    <td class="zc-actiontd">
                        <div class="d-flex align-items-center justify-content-end comptemoouter">
                            <div class="actionouter vectortooltiphover">
                                <a href="javascript:void(0)" class="zc-action-dots zc-tooltip-trigger template-clone-button" data-tooltip="Clone">
                                    <i>
                                        <img src="/images/document-copy.svg" alt="document-copy.svg">
                                    </i>
                                </a>
                                <!-- <span class="vector-tootip">Clone</span> -->
                            </div>
                            <div class="actionouter vectortooltiphover">
                                <a class="zc-action-dots zc-tooltip-trigger editTemplate" href="/templates/${template.id}/edit"  data-template-id="${template.id}" data-tooltip="Edit">
                                    <i>
                                        <img src="/images/editicon.svg" alt="editicon.svg">
                                    </i>
                                </a>
                                <!-- <span class="vector-tootip">Edit</span> -->
                            </div>
                            <div class="actionouter vectortooltiphover">
                                <a href="javascript:void(0)" class="zc-action-dots zc-tooltip-trigger" data-tooltip="Live Preview">
                                    <i>
                                        <img src="/images/document1.svg" alt="document1.svg">
                                    </i>
                                </a>
                                <!-- <span class="vector-tootip">live Preview</span> -->
                            </div>
                            <div class="dropdownsubmenu">
                                <a href="javascript:void(0)" class="zc-action-dots">
                                    <i><img src="/images/threedot.svg" alt="icon"></i>
                                </a>
                                <div class="btnsubmenu">
                                    <ul class="btncheckul">
                                        <li>
                                            <div class="zc-checkboxwrap">
                                                <div class="md-checkbox">
                                                    <input id="pta1" type="checkbox" checked="">
                                                    <label for="pta1">Mark Favourites</label>
                                                </div>
                                            </div>
                                        </li>
                                    </ul>
                                    <ul>
                                        <li>
                                            <a href="javascript:void(0);" class="version-history-click">
                                                <i>
                                                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path d="M1.16797 1.76562L1.77301 4.3559L4.3763 3.79362" stroke="#0F1425" stroke-opacity="0.66" stroke-linecap="round" stroke-linejoin="round" />
                                                        <path d="M1.16797 7.0013C1.16797 10.2213 3.7813 12.8346 7.0013 12.8346C10.2213 12.8346 12.8346 10.2213 12.8346 7.0013C12.8346 3.7813 10.2213 1.16797 7.0013 1.16797C4.84356 1.16797 2.95824 2.34146 1.94916 4.08464" stroke="#0F1425" stroke-opacity="0.66" stroke-linecap="round" stroke-linejoin="round" />
                                                        <path d="M9.16516 8.85307L7.35682 7.77391C7.04182 7.58724 6.78516 7.13807 6.78516 6.77057V4.37891" stroke="#0F1425" stroke-opacity="0.66" stroke-linecap="round" stroke-linejoin="round" />
                                                    </svg>
                                                </i>
                                                Version History
                                            </a>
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
<div class="pagination template-listing-pagination">
    <#assign totalPages = (totalTemplatesCount/10)?ceiling >
    <ul>
        <li>
            <a href="javascript:void(0);" class="prev-btn">
                <i>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M6.83252 3L1.83252 8L6.83252 13" stroke="#0F1425" stroke-opacity="0.84" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" />
                        <path d="M14.1675 8H2.16748" stroke="#0F1425" stroke-opacity="0.84" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" />
                    </svg>
                </i>
            </a>
        </li>
        <div id = "template-page-numbers"></div>
        <li>
            <a href="javascript:void(0);" class="next-btn">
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
<div id="VersionHistoryModel" class="zc-right-fixed-model zc-popup-outer version-history-wrap overlay-custom-class">
  <form action="#">
    <div class="zc-popup-sidebar ">
        <#include "/adminTemplates/versionHistory.ftl" />
    </div>
  </form>
  <div class="">&nbsp;</div>
</div>
<script>
    var enablePagination = true;
    var totalPages = ${totalPages?c};
</script>