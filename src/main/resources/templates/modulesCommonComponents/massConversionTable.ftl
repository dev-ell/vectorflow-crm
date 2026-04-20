  <div class="main-inner zc-leadtable zc-main-inner importlogs conversitionmapouter bottomfixedbar massconserouter">
    <div class="zccontenttop zc-pipelinetop">
      <div class="zc-pipeline">
        <div class="pipeline-left d-flex">
          <div class="pipeline-title">
            <h2>Convert selected ${currentModuleLabel} into</h2>
          </div>
          <div class="pipeline-tag">
            <div class="zc-SumoSelect">
              <div class="form-group">
                <select id="target-module-select-dropdown" class="custom-new-select-3">
                  <#list targetModulesList as module>
                    <option value="${module.id}" class="<#if userDetails.authorities?seq_contains('${module.id}_create')><#else>d-none</#if>" <#if module.id == targetModuleId>selected</#if>>${module.label}</option>
                  </#list>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="d-flex consolirowfilter">
        <div class="masstext">
          <p>When selecting the target module, pre-filled fields will be provided based on the <a href="#">linking Rules</a>.</p>
        </div>
      </div>
    </div>
    <div id="mass-conversion-tabele-wrapper-div">
      <#include "/modulesCommonComponents/massConversionFieldsTable.ftl"/>
    </div>
  </div>
<script>
  var layoutId = ${targetLayoutId?c};
</script>