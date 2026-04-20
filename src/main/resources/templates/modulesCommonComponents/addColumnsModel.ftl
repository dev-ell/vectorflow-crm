<!--/ Display Column Model start-->
<div id="DisplayColumnsModel" class="zc-right-fixed-model zc-popup-outer display-columns-model overlay-custom-class">
    <form action="#">
        <div class="zc-popup-sidebar zc-sm-sidebar">
            <div class="zc-popup-top">
                <div class="zc-popup-title">
                    <h2>Add Columns</h2>
                </div>
                <div class="zc-popup-close">
                    <a href="javascript:void(0);" class="zc-close"><i class="zc-icon-03"></i></a>
                </div>
            </div>
            <div class="zc-popup-form">
                <div class="filters-info">
                    <ul class = "colums-to-show-filter">
                        <li class="md-checkboxdisable">
                            <div class="zc-checkboxwrap">
                                <i class="dotsgroup">
                                    <img src="/images/groupdot.svg" alt="groupdot.svg">
                                </i>
                                <div class="md-checkbox ">
                                    <input id = "lead-id-checkbox" type="checkbox" checked>
                                    <label for="lead-id-checkbox">
                                        ID
                                    </label>
                                </div>
                            </div>
                        </li>
                        <li class="toggle-checkboxes">
                            <div class="zc-checkboxwrap">
                                <i class="dotsgroup">
                                    <img src="/images/groupdot.svg" alt="groupdot.svg">
                                </i>
                                <div class="md-checkbox ">
                                    <input id = "select-all-box" class="select-all-fields" type="checkbox" checked>
                                    <label for="select-all-box">
                                        Select All
                                    </label>
                                </div>
                            </div>
                        </li>
                        <#list fieldsForTableView as field>
                            <#if field.isSystemDefined == false>
                                <li class="toggle-checkboxes">
                                    <div class="zc-checkboxwrap">
                                        <i class="dotsgroup">
                                            <img src="/images/groupdot.svg" alt="groupdot.svg">
                                        </i>
                                        <div class="md-checkbox ">
                                            <input id="${field.id?c}" type="checkbox" value = "${field.label}" checked>
                                            <label for="${field.id?c}">
                                                ${field.label}
                                            </label>
                                        </div>
                                    </div>
                                </li>
                            </#if>
                        </#list>
                    </ul>
                </div>
            </div>
            <div class="zc-btn-row d-flex align-items-center">
                <a href="javascript:void(0);" id="cancel-colum-filter" class="closepop zc-btn zc-btn-border zc-close">Cancel</a>
                <button id="apply-colum-filter" type="button" class="closepop zc-btn zc-btn-primary"> Apply</button>
            </div>
        </div>
    </form>
    <div class="">&nbsp;</div>
</div>