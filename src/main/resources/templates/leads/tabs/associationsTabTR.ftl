<tr class="table-head">
  <th class="assocutedname">Associated with</th>
  <th>ID</th>
</tr>
<#if lead.moduleData??>

<#list lead.moduleData as association>
  <tr>
    <td class="zc-nameimg assocutedname">
      <div class="leadiner">
        <div class="leadname">
          <h3>
            <#list modulesList as module>
              <#if module.id==association.moduleId>${module.label}</#if>
            </#list>
          </h3>
        </div>
      </div>
    </td>
    <td><span class="tdname"><a href="/module/${association.moduleId}/${association.docId}#associationsTab">#${association.docId}</a></span></td>
  </tr>
</#list>

</#if>