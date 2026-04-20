<!-- Customize Lead Card start -->
<div id="CustomLeadCardModel" class="custom-lead-model zc-right-fixed-model zc-popup-outer overlay-custom-class">
    <form action="#">
        <div class="zc-popup-sidebar zc-sm-sidebar">
            <div class="zc-popup-top">
                <div class="zc-popup-title">
                    <h2>Customize <#list modulesList as module><#if module.id == moduleId>${module.label}</#if></#list> Card</h2>
                    <!-- <a href="javascript:void(0);">Edit Page Layout</a> -->
                </div>
                <div class="zc-popup-close">
                    <a href="javascript:void(0);" class="zc-close"><i class="zc-icon-03"></i></a>
                </div>
            </div>
            <div class="filters-info placecardleads fullplacecard">
                <h2>Card Preview</h2>
                <div class="vectorcard">
                    <div class="vectorcardtop">
                        <div class="list-box">
                            <div class="idwraptag">
                                <#--  <span class="idtag">8369</span>  -->
                                <span class="cardtag color1"> Tags</span>
                            </div>
                        </div>
                        <h2><a href="#"> <span class ="f-1">Lead Name</span></a></h2>
                        <p><span class ="f-2">Company</span> <span class="dote-vector"></span><span class ="f-3">Lead Source</span></p>
                    </div>
                    <div class="vectorcardcard">
                        <span> 
                        <span class="mail-vector vd-vector">
                        LO
                        </span>
                         <span class ="f-4">Last Activity Date</span></span>
                        <span class="vectorright"><span class ="f-5">27 Nov</span></span>
                    </div>
                    <div class="vectorcardcard newcardfootadd">
                        <span><span class ="f-6">CarDekho</span></span>
                    </div>
                </div>
            </div>
            <div class="zc-popup-form horizental-scroll cardprevspace">
                <#assign tagsSelected = false>
                <div class="filters-info Customize-leadCard">
                    <h2>Selected Fields <span><b>${usedFields?size}</b>/<small>6</small></span></h2>
                    <ul class="selected-field selectedjstags">
                        <#list usedFields as field>
                            <#if field.label == "Tags">
                                <#assign tagsSelected = true>
                                <li class="exclude-sort">
                                    <div class="zc-checkboxwrap">
                                        <div class="md-checkbox nondrag-tag">
                                            <input id="field-${field.id?c}" class="tagcheck" type="checkbox" checked>
                                            <label for="field-${field.id?c}" class="lead-label"><span class="selected-field-label">Tags</span></label>
                                            <span class="nondrag">Non draggable fields</span>
                                        </div>
                                    </div>
                                </li>
                                <#break>
                            </#if>
                        </#list>
                        <#list usedFields as field>
                            <#if boldFieldId == field.id>
                                <li class="exclude-sort">
                                    <div class="zc-checkboxwrap">
                                        <i class="dotsgroup d-none">
                                            <img src="/images/groupdot.svg" alt="groupdot.svg">
                                        </i>
                                        <div class="md-checkbox">
                                            <input id="field-${field.id?c}" type="checkbox" checked>
                                            <label for="field-${field.id?c}" class="lead-label bold-text"><span class="selected-field-label">${field.label}</span></label>
                                        </div>
                                        <a href="javascript:void(0);" style="display:none" class="makeBold">Make this field's value bold</a>
                                        <span class="boldface" style="display:flex"><i><img src="/images/check-round.svg" alt="check-icon"></i>Fields is
                                            boldfaced</span>
                                        <#--  <a href="javascript:void(0);" style="display:block" class="unbold">Unbold</a>  -->
                                    </div>
                                </li>
                                <#break>
                            </#if>
                        </#list>
                        <#list usedFields as field>
                            <#if field.label != "Tags" && boldFieldId != field.id>
                                <li class="drag-fields-list">
                                    <div class="zc-checkboxwrap">
                                        <i class="dotsgroup">
                                            <img src="/images/groupdot.svg" alt="groupdot.svg">
                                        </i>
                                        <div class="md-checkbox">
                                            <input id="field-${field.id?c}" type="checkbox" checked>
                                            <label for="field-${field.id?c}" class="lead-label"><span class="selected-field-label">${field.label}</span></label>
                                        </div>
                                        <a href="javascript:void(0);" style="display:block" class="makeBold">Make this field's value bold</a>
                                        <span class="boldface" style="display:none"><i><img src="/images/check-round.svg" alt="check-icon"></i>Fields is
                                            boldfaced</span>
                                        <#--  <a href="javascript:void(0);" style="display:none" class="unbold">Unbold</a>  -->
                                    </div>
                                </li>
                            </#if>
                        </#list>
                    </ul>
                </div>
                <div class="warning-msg">
                    <div class="warning-wrap">
                        <i><img src="/images/warning.svg" alt="warning-icon"></i>
                        <p>You've added the maximum number of fields. Remove one of the selected fields before adding
                            another.</p>
                    </div>
                </div>
                <div class="filters-info Customize-leadCard">
                    <h2>Available Fields</h2>
                    <ul class="availabel-field availablejstags">
                        <#list unusedFields as field>
                            <#if tagsSelected==false && field.label=="Tags">
                                <li class="exclude-sort">
                                    <div class="zc-checkboxwrap">
                                        <div class="md-checkbox nondrag-tag">
                                            <input id="field-${field.id?c}" class="tagcheck" type="checkbox">
                                            <label for="field-${field.id?c}" class="lead-label"><span class="selected-field-label">Tags</span></label>
                                            <span class="nondrag">Non draggable fields</span>
                                        </div>
                                    </div>
                                </li>
                                <#else>
                                    <li class="drag-fields-list">
                                        <div class="zc-checkboxwrap">
                                            <i class="dotsgroup">
                                                <img src="/images/groupdot.svg" alt="groupdot.svg">
                                            </i>
                                            <div class="md-checkbox">
                                                <input id="field-${field.id?c}" type="checkbox">
                                                <label for="field-${field.id?c}" class="lead-label"><span class="selected-field-label">${field.label}</span></label>
                                            </div>
                                            <a href="javascript:void(0);" class="makeBold">Make this field's value bold</a>
                                            <span class="boldface"><i><img src="/images/check-round.svg" alt="check-icon"></i>Fields is
                                                boldfaced</span>
                                            <#--  <a href="javascript:void(0);" class="unbold">Unbold</a>  -->
                                        </div>
                                    </li>
                            </#if>
                        </#list>
                    </ul>
                </div>
            </div>
            <div class="zc-btn-row d-flex align-items-center">
                <a href="javascript:void(0);" class="closepop zc-btn zc-btn-border zc-close">Cancel</a>
                <button type="submit" class="zc-btn zc-btn-primary"> Apply</button>
            </div>
        </div>
    </form>
    <div class="">&nbsp;</div>
</div>