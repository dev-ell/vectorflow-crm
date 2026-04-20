<#include "/loader.ftl">
<#if template??>
  <div id = "version-history-content-block">
    <div class="zc-popup-top">
      <div class="zc-popup-title">
        <h2>${template.label} - Version History
          <span class="subtitle">
            <#list templateIndustries as industry>
              ${industry.name} <#if industry?has_next>,</#if>
            </#list>
          </span>
        </h2>
      </div>
      <div class="zc-popup-close">
        <a href="#" class="zc-close"><i class="zc-icon-03"></i></a>
      </div>
    </div>
    <div class="zc-popup-form">
      <div class="zc-form-fields">
        <div class="zc-timelinewrap">
          <div class="zc-timelinelist">
            <ul>
              <#list dateToLogsMap as date, logs>
                <li class="datetimeline">
                  <div class="timecircle timecircleactive">&nbsp;</div>
                  <div class="timelinetext">
                    <span class="timehead">${date}</span>
                  </div>
                </li>
                <#list logs as log>
                  <li class="<#if log?has_next><#else>timelinecrm</#if>">
                    <span class="timedate">${log.updatedAt?string('hh:mm a')}</span>
                    <div class="timecircle">&nbsp;</div>
                    <div class="fileuploaded">
                      <div class="timedetails">
                        <span>${log.entityName} <#if log.operationType != "ADDED" >${log.fieldName}</#if> ${log.operationType?lower_case} by
                          <b>
                            <#list usersMap as key,value>
                              <#if log.updatedBy == key>${value}<#break></#if>
                            </#list>
                          </b>
                        </span>
                        <p>${log.oldValue!""} <#if log.oldValue?has_content && log.newValue?has_content>to</#if> ${log.newValue!""}</p>
                      </div>
                    </div>
                  </li>
                </#list>
              </#list>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </div>
</#if>