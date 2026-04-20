<#list documentImportRecords as record>
    <tr>
        <td><span class="tdname">${record.rowId}</span></td>
        <#if record.documentId??>
            <td><span class="tdname">Lead <a style="display:inline" href="/module/${record.moduleDTO.moduleId}/${record.documentId}">${record.documentId}</a> Successfully
                    imported</span></td>
            <#else>
                <#list record.errorMessage as error>
                    <td><span class="tdname">${error}</span></td>
                </#list>
        </#if>
        <#if record.errorMessage?size==0>
            <td><span class="zc-green-badge">Success</span></td>
            <#else>
                <td><span class="zc-red-badge">Failed</span></td>
        </#if>
    </tr>
</#list>