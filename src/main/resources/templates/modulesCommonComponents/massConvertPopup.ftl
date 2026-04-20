<div id="MassConvertModel" class="zc-right-fixed-model zc-popup-outer zc-popup-center overlay-custom-class">
  <form id="mass-convert-popup-form" action="#">
  <#--  <input type="hidden" name="${_csrf.parameterName}" value="${_csrf.token}" />  -->
  <input type="text" id="source-module-id-for-convert" value="${moduleId?c}" name="sourceModuleId" hidden/>
    <div class="zc-popup-sidebar zc-sm-sidebar">
      <div class="zc-popup-top flexwraptitle">
        <div class="zc-popup-title ">
          <h2>Mass Convert</h2>
          <span>Choose the target module for converting the selected documents</span>
        </div>
      </div>
      <div class="zc-popup-form">
        <div class="zc-form-fields">
          <div class="row">
            <div class="col-md-12">
              <div class="form-group upper-group not-mid">
                <span class="form-title">Convert to</span>
                <select class="custom-new-select" name="targetModuleId">
                  <#list targetModulesList as moduleOption>
                    <option class="<#if userDetails.authorities?seq_contains('${moduleOption.id}_create')><#else>d-none</#if>" value="${moduleOption.id?c}">${moduleOption.label}</option>
                  </#list>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="zc-btn-row d-flex align-items-center">
        <a href="javascript:void(0);" class="closepop zc-btn zc-btn-border zc-close">Cancel</a>
        <button type="button" class="zc-btn zc-btn-primary">Continue</button>
      </div>
    </div>
  </form>
  <div class="">&nbsp;</div>
</div>