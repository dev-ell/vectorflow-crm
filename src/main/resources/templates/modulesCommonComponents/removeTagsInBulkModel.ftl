<!-- remove tag modal start-->
<div id="RemovetagModel" class="zc-right-fixed-model zc-popup-outer zc-popup-center tag-adder-popup">
    <form action="#">
        <div class="zc-popup-sidebar zc-sm-sidebar">
            <div class="zc-popup-top">
                <div class="zc-popup-title">
                    <h2>Remove Tags
                        <span class="form-role">Here is the list of tags available.</span>
                    </h2>
                </div>
            </div>
            <div class="zc-popup-form ">
                <div class="manage-tag-editerwrap">
                    <div class="addon-newtag">
                        <div class="tag-adder">
                            <div class="adder-wrap">
                                <span class="taglabel">Enter Tag Name</span>
                                <div class="zcnew-tag">
                                    <div class="selection-items items_list">
                                        <div class="add-tag-dropdown">
                                            <div class="selected_list">
                                            </div>
                                            <input type="text" maxlength="25" value="" id="trigger-input" placeholder="" autocomplete="off" data-search />
                                            <div class="options_list">
                                                <ul class="drop-wrap">
                                                    <li class="profile_wrap dropdownsubmenu">
                                                        <a href="javascript:void(0);" class="zc-btn zc-btn-border zcright-arrow">
                                                            <span class="color-dot">
                                                            </span>
                                                            <i class="zc-icon-21 arrow"></i>
                                                        </a>
                                                        <div class="new-tag" id="typer">
                                                            <p>New Tag<span></span></p>
                                                        </div>
                                                    </li>
                                                </ul>
                                                <#list tags as tag>
                                                    <div class="option option-${tag.id?c}" data-tag-id="${tag.id?c}" data-value="${tag.label}">
                                                        <span class="zc-green-badge" style="background-color:${tag.color}; color:black;">
                                                            <span class="tag-labels">
                                                                ${tag.label}
                                                                <span>
                                                                    <a href="javascript:void(0);" class="remove_item remove_item-1">
                                                                        <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                            <path d="M2.9165 7.08398L7.0832 2.91729" stroke="#1B3943" stroke-width="0.9" stroke-linecap="round" stroke-linejoin="round" />
                                                                            <path d="M7.0832 7.08271L2.9165 2.91602" stroke="#1B3943" stroke-width="0.9" stroke-linecap="round" stroke-linejoin="round" />
                                                                        </svg>
                                                                    </a>
                                                                </span>
                                                    </div>
                                                </#list>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="zc-btn-row d-flex align-items-center">
                <a href="javascript:void(0);" class="closepop zc-btn zc-btn-border">Cancel</a>
                <a href="javascript:void(0);" class="zc-remove-tag zc-btn">Remove</a>
            </div>
        </div>
    </form>
    <div class="zc-overlay">&nbsp;</div>
</div>