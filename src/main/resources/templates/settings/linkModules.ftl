<#--  <#if (moduleLinkObjectsList?size > 0)>  -->
  <div class="zc-tablewrap">
    <table class="hovertable">
      <tr>
        <th>Source Module</th>
        <th>Source Module Field</th>
        <th>Target Module</th>
        <th>Target Module Field</th>
        <th>Last Modified By</th>
        <#if url?starts_with("/settings")>
          <th>Status</th>
        </#if>
        <th>&nbsp;</th>
      </tr>
      <#list moduleLinkObjectsList as link>
        <tr tr-module-link-id-attr = ${link.id?c}>
          <td><span data-attr-source-module-id=${link.sourceModule.id} class="tdname module-link-source-module"> ${link.sourceModule.label} </span></td>
          <td><span data-attr-source-field-id=${link.sourceField.id} class="tdname module-link-source-field"> ${link.sourceField.label}</span></td>
          <td><span data-attr-target-module-id=${link.targetModule.id} class="tdname module-link-target-module"> ${link.targetModule.label} </span></td>
          <td><span data-attr-target-field-id=${link.targetField.id} class="tdname module-link-target-field"> ${link.targetField.label}</span></td>
          <td class="zc-nameimg">
            <div class="leadiner">
              <figure class="navybluedate">
                <#list usersMap as key,value>
                  <#if link.updatedBy==key>
                    <#if ((value?trim!'USER')?last_index_of(' ')) == -1>
                        ${(value?trim!'USER')[0]}
                    <#else>
                        ${(value?trim!'USER')[0] +
                        (value?trim!'USER')[(value?trim!'USER')?last_index_of(' ')+1]} 
                    </#if>
                    <#break>
                  </#if>
                </#list>
              </figure>
              <div class="leadname">
                <h3>
                  <#list usersMap as key,value>
                    <#if link.updatedBy==key>
                      ${value?trim} -
                      <#break>
                    </#if>
                  </#list>
                  <span>
                    ${link.updatedAt?datetime}
                  </span>
                </h3>
              </div>
            </div>
          </td>
          <#if url?starts_with("/settings")>
            <td class="status switchcheck">
              <div class="zc-switchbox">
                  <label class="switch">
                    <#if link.isActive==true>
                        <input type="checkbox" checked >
                        <#else>
                          <input type="checkbox" >
                    </#if>
                    <span class="slider round"></span>
                  </label>
              </div>
            </td>
          </#if>
          <td class="zc-actiontd centertext">
            <div class="actionouter vectortooltiphover">
              <a href="javascript:void(0)" class="zc-action-dots editlinkclk">
                <i>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M9.0545 2.48794L2.21097 9.46797C1.95257 9.73303 1.7025 10.2551 1.65249 10.6166L1.34407 13.219C1.23571 14.1588 1.9359 14.8014 2.90283 14.6407L5.58689 14.199C5.96199 14.1347 6.48714 13.8696 6.74554 13.5965L13.5891 6.61652C14.7727 5.41168 15.3062 4.03816 13.464 2.35942C11.6302 0.696748 10.2382 1.2831 9.0545 2.48794Z" stroke="#0F1425" stroke-opacity="0.66" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" />
                    <path d="M8 3.87109C8.3682 5.9127 9.95291 7.45759 12.3333 7.66471" stroke="#0F1425" stroke-opacity="0.66" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>
                </i>
              </a>
              <span class="vector-tootip">Edit</span>
            </div>
          </td>
        </tr>
      </#list>
    </table>
  </div>
  <div class="pagination settings-module-link-pagination">
      <#assign totalPages = (moduleLinksCount/10)?ceiling >
      <#--  <#if totalPages>0 >  -->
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
          <div id = "settings-link-module-page-numbers"></div>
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
      <#--  </#if>  -->
  </div>
<#--  </#if>  -->
<script>
    var enablePagination = true;
    var totalPages = ${totalPages?c};
    var orgId = ${orgId?c};
</script>
