<table class="hovertable dependencylisttable">
  <thead>
    <tr class="mainRow">
      <th class="layout-name">Form Name</th>
      <th class="shared-to">Parent Field</th>
      <th class="shared-to">Child Field</th>
      <th class="modified">Last Modified By</th>
      <th class="status">Status</th>
      <th class="invi-btn">&nbsp;</th>
    </tr>
  </thead>
  <tbody>
    <#list dependencies as dependency>
      <tr class="mainRow" data-dependency-id=${dependency.id?c}>
        <td class="layout-name"  data-layout-id="<#list layoutsList as layout><#if layout.id==dependency.layoutId>${layout.id?c}<#break></#if></#list>" >
          <span class="tdname">
            <a href="#">
              <#list layoutsList as layout>
                <#if layout.id==dependency.layoutId>
                  ${layout.label}
                  <#break>
                </#if>
              </#list>
            </a>
          </span>
        </td>
        <td class="shared-to" data-parent-field-id="<#list fieldsList as field><#if field.id == dependency.parentFieldId>${field.id?c}<#break></#if></#list>"><span class="tdname"><#list fieldsList as field><#if field.id == dependency.parentFieldId>${field.label}<#break></#if></#list></span></td>
        <td class="layout-name" data-child-field-id="<#list fieldsList as field><#if field.id == dependency.childFieldId>${field.id?c}<#break></#if></#list>" ><span class="tdname"><#list fieldsList as field><#if field.id == dependency.childFieldId>${field.label}<#break></#if></#list></span></td>
        <td class="modified zc-nameimg">
          <div class="leadiner">
            <figure class=" navybluedate">
              <#list usersMap as key,value>
                <#if dependency.updatedBy==key>
                  <#if ((value?trim!'USER')?last_index_of(' ')) == -1>
                      ${(value?trim!'USER')[0]}
                  <#else>
                      ${(value?trim!'USER')[0] +
                      (value?trim!'USER')[(value?trim!'USER')?last_index_of(' ')+1]}
                  </#if>
                </#if>
              </#list>
            </figure>
            <div class="leadname">
              <h3>
                <#list usersMap as key,value>
                  <#if dependency.updatedBy==key>
                    ${value?trim} -
                  </#if>
                </#list>
                <span>
                  ${dependency.updatedAt?datetime}
                </span>
              </h3>
            </div>
          </div>
        </td>
        <!-- class="status switchcheck" -->
        <td class="status">
          <div class="zc-switchbox">
            <label class="switch">
              <#if dependency.status==true>
                  <input type="checkbox" class='dependency-status-input' checked <#if userDetails.authorities?seq_contains('module_customization_edit')><#else>disabled</#if>>
                  <#else>
                    <input type="checkbox" class='dependency-status-input' <#if userDetails.authorities?seq_contains('module_customization_edit')><#else>disabled</#if>>
              </#if>
              <span class="slider round"></span>
            </label>
          </div>
        </td>
        <td class="invi-btn zc-actiontd">
          <div class="actionouter vectortooltiphover">
            <a href="/settings/module/${selectedModuleId?c}/field-dependency/${dependency.id?c}/edit" class="zc-action-dots zc-tooltip-trigger <#if userDetails.authorities?seq_contains('module_customization_edit')><#else>d-none</#if>" data-tooltip="Edit">
              <i>
                <img src="/images/editicon.svg" alt="editicon.svg">
              </i>
            </a>
          </div>
        </td>
      </tr>
    </#list>
  </tbody>
</table>