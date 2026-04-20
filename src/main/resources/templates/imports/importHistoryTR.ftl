<#list documentImportJobs as job>
    <tr class="clonetablenew">
        <td><span class="tdname"><a href="/import-history/${job.id}/records">${job.fileName}</a></span><span class="zc-defaulttag d-none">New</span></td>
        <td><span class="tdname">${getModuleLabel(job.moduleId)!''}</span></td>
        <td><span class="tdname">${job.totalDocuments}</span></td>
        <td><span class="tdname">${job.totalSuccessDocuments}</span></td>
        <td><span class="tdname tderrored">${job.totalFailedDocuments}</span></td>

        <td class="zc-nameimg">
            <div class="leadiner">
                <figure class="navybluedate">${getNameLetters(getUserName(job.createdBy))}</figure>
                <div class="leadname">
                    <h3>${getUserName(job.createdBy)} - <span>${job.createdAt?datetime}</span></h3>
                </div>
            </div>
        </td>
        <td><span class="zc-green-badge">Completed</span></td>
        <td class="zc-actiontd centertext">
            <div class="actionouter vectortooltiphover">
                <a href="${job.fileUrl}" class="zc-action-dots">
                    <i>
                        <svg width="20" height="18" viewBox="0 0 20 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M5.625 7.79024L10 12.1652L14.375 7.79024M10 12.1667V0.5" stroke="#0F1425" stroke-opacity="0.55" stroke-linecap="round" stroke-linejoin="round">
                            </path>
                            <path d="M1.25 15.085C6.92292 16.9808 13.0771 16.9808 18.75 15.085" stroke="#0F1425" stroke-opacity="0.55" stroke-linecap="round"
                                stroke-linejoin="round"></path>
                        </svg>
                    </i>
                </a>
                <span class="vector-tootip">Download</span>
            </div>
        </td>
    </tr>
</#list>


<#function getUserName userId>
    <#list usersMap as key,value>
        <#if userId==key>
            <#return value>
        </#if>
    </#list>
</#function>

<#function getModuleLabel moduleId>
    <#list modulesList as module>
        <#if moduleId==module.id>
            <#return module.label>
        </#if>
    </#list>
</#function>

<#function getNameLetters name>
    <#if (name!'USER')?last_index_of(' ') == -1>
        <#return (name!' USER')[0]>
    <#else>
        <#return (name!'USER')[0] + (name!'USER')[(name!'USER')?last_index_of(' ')+1]>
    </#if>
</#function>