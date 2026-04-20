<form action="#">
  <div class="zc-popup-sidebar">
    <div class="zc-popup-top">
      <div class="zc-popup-title zc-popup-invite">
        <h2>Convert ${currentModuleLabel}</h2>
        <p class="form-role">When selecting the target module, pre-filled fields will be provided based on the
          <a href="/settings/link-modules/1"> linking Rules</a>.
        </p>
      </div>
      <div class="zc-popup-close">
        <a href="#" class="zc-close"><i class="zc-icon-03"></i></a>
      </div>
    </div>
    <div class="zc-popup-form">
      <div class="zc-form-fields">
        <!-- <h4>Lead Information</h4> -->
        <div class="row">
          <div class="col-md-6">
            <div class="form-group upper-group not-mid">
              <span class="form-title">Convert to</span>
              <select class="custom-new-select-3 converttoselect">
                <option value="" class="d-none" selected>Convert to</option>
                  <#list targetModulesList as moduleOption>
                    <option value="${moduleOption.id?c}">${moduleOption.label}</option>
                  </#list>
              </select>
            </div>
          </div>
        </div>
      </div>
      <div class="addtagsumeryouter convertdealinfo">
        <div class="zc-empty-group emptyconvertlead d-none">
          <div class="img_cont">
            <img src="/images/empty-state01.png" alt="state01">
          </div>
          <div class="zc-empty-group-content">
            <h2>Based on your selection a form will come here</h2>
          </div>
        </div>
        <div id = "target-module-form-wrapper">
        </div>
      </div>
    </div>
    <div class="zc-btn-row d-flex align-items-center">
      <a href="javascript:void(0);" class="zc-close closepop zc-btn zc-btn-border">Cancel</a>
      <button type="button" class="zc-btn zc-btn-primary convertbtnmsg"> Convert</button>
    </div>
  </div>
</form>
<div class="zc-overlay">&nbsp;</div>
