<div id="ConfirmationPopup" class="zc-right-fixed-model zc-popup-outer zc-popup-center overlay-custom-class">
  <form id="group-delete-form" action="#">
  <#-- <input type="hidden" name="${_csrf.parameterName}" value="${_csrf.token}" /> -->
  <input type="text" id="id-to-delete" value="" hidden/>
    <div class="zc-popup-sidebar zc-sm-sidebar">
      <div class="zc-popup-top flexwraptitle">
        <div class="zc-popup-title ">
          <h2>Delete Group</h2>
          <span class="confirm-message">Are you sure you want to delete the group- <span id="group-name-delete-box"></span></span>
        </div>
      </div>
      <div class="zc-btn-row d-flex align-items-center">
        <a href="javascript:void(0);" class="closepop zc-btn zc-btn-border zc-close">Cancel</a>
        <button type="button" class="zc-btn zc-btn-primary">Yes</button>
      </div>
    </div>
  </form>
  <div class="">&nbsp;</div>
</div>