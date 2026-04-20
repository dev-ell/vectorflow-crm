<!--/ Edit Access - Lead-->
<div id="AssignToModel" class="zc-right-fixed-model zc-popup-outer zc-popup-center">
    <form action="#">
        <div class="zc-popup-sidebar zc-sm-sidebar">
            <div class="zc-popup-top flexwraptitle">
                <div class="zc-popup-title ">
                    <h2>Assign to</h2>
                    <span>Select user you would like to assign leads to.</span>
                </div>
            </div>
            <div class="zc-popup-form">
                <div class="zc-form-fields">
                    <div class="row">
                        <div class="col-md-12">
                            <div class="form-group upper-group not-mid">
                                <span class="form-title">Select User</span>
                                <select class="custom-new-select">
                                    <#list users as key, value>
                                        <option value=${key?c}>${value}</option>
                                    </#list>
                                </select>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="zc-btn-row d-flex align-items-center">
                <a href="javascript:void(0);" class="closepop zc-btn zc-btn-border zc-close">Cancel</a>
                <button type="submit" class="zc-btn zc-btn-primary">Assign</button>
            </div>
        </div>
    </form>
    <div class="zc-overlay">&nbsp;</div>
</div>