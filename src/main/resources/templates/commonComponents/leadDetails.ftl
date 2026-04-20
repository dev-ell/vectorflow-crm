<div class="zcinfo">
    <div class="zcmenuclose fill-lead-details"><i class="zc-icon-44"></i> <span class="closezcmenu">Open</span>
        <span class="openzcmenu">Close</span>
    </div>
    <div class="zcinnerinfo horizental-scroll">
        <div class="zcinfolist">
            <h2>Tags </h2>
            <div class="centerallist add-new-tag active">
                <ul class="newtaglist">
                    <li style="display:none">
                        <a href="javascript:void(0);" class="zc-btn zc-btn-border zc-green-badge">
                            <span class="zc-green-badge">
                            </span></a><a href="javascript:void(0);" class="remove_item">
                            <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M2.9165 7.08398L7.0832 2.91729" stroke="#1B3943" stroke-width="0.9" stroke-linecap="round" stroke-linejoin="round"></path>
                                <path d="M7.0832 7.08271L2.9165 2.91602" stroke="#1B3943" stroke-width="0.9" stroke-linecap="round" stroke-linejoin="round"></path>
                            </svg>
                        </a>
                    </li>
                    <#if lead.tags??>
                        <#list lead.tags as tagId>
                            <#list tags as tag>
                                <#if tagId==tag.id>
                                    <li li-tag-id="${tag.id?c}">
                                        <a href="javascript:void(0);" class="zc-btn zc-btn-border zc-green-badge" style="background-color:${tag.color}; color:black;">
                                            <span class="zc-green-badge" style="background-color:${tag.color}; color:black;">
                                                ${tag.label}
                                            </span></a><a href="javascript:void(0);" class="remove_item" style="background-color:${tag.color}; color:black;">
                                            <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg"
                                                style="background-color:${tag.color}; color:black;">
                                                <path d="M2.9165 7.08398L7.0832 2.91729" stroke="#1B3943" stroke-width="0.9" stroke-linecap="round" stroke-linejoin="round"></path>
                                                <path d="M7.0832 7.08271L2.9165 2.91602" stroke="#1B3943" stroke-width="0.9" stroke-linecap="round" stroke-linejoin="round"></path>
                                            </svg>
                                        </a>
                                    </li>
                                    <#break>
                                </#if>
                            </#list>
                        </#list>
                    </#if>
                </ul>
                <ul class="newtag-btn">
                    <li>
                        <a href="javascript:void(0);" class="zc-btn zc-btn-border add-tag-btn addtagclick"><i class="zc-icon-63"></i> <span>New Tag</span></a>
                    </li>
                </ul>
            </div>
        </div>
        <#list pageLayout.layout.sections as section>
            <div class="zcinfolist <#if section.sectionConf?? && section.sectionConf.isMultipleEntriesAllowed()?c == 'true'>zcinfolist-array</#if>"
                <#if section.sectionConf?? && section.sectionConf.isMultipleEntriesAllowed()?c=='true'>data-lead-section-id="${section.id}"</#if>
                >
                <h2>
                    ${section.label}
                </h2>
                <div class="centerallist">
                    <ul class="row">
                        <#if section.moduleId??>
                            <#list section.fields as field>
                                <li class="col-md-6">
                                    <div class="centeraldiv">
                                        <span class="centeraltag">
                                            ${field.label}
                                        </span>
                                        <span class="centeraltext" data-field-id=${field.id} data-virtual-identifier=${field.virtualIdentifier}>
                                            <#assign modfieldValue="">
                                                <#list associatedDocuments as doc>
                                                    <#if section.moduleId==doc.moduleId>
                                                        <#assign modfieldValue=doc.data[field.virtualIdentifier]!"-">
                                                            <#break>
                                                    </#if>
                                                </#list>
                                                <#if field.fieldConf.type=="date">
                                                    ${modfieldValue}
                                                    <#elseif field.fieldConf.type=="mobile">
                                                        ${modfieldValue?c}
                                                        <#elseif field.fieldConf.type=="multi_select">
                                                            <#list modfieldValue as element>
                                                                ${element}
                                                                <#sep>, </#sep>
                                                            </#list>
                                                            <#elseif field.fieldConf.type=="checkbox">
                                                                ${modfieldValue?string('yes', 'no')}
                                                                <#elseif field.fieldConf.type=="file_upload">
                                                                    ${modfieldValue?substring(modfieldValue?last_index_of("_")+1, modfieldValue?length)}
                                                                    <#else>
                                                                        ${modfieldValue}
                                                </#if>
                                        </span>
                                    </div>
                                </li>
                            </#list>
                            <#else>
                                <#list section.fields as field>
                                    <li class="col-md-6 hiding-field-overflow <#if !isUserPermittedToViewField(field.id)>d-none</#if>">
                                        <div class="centeraldiv">
                                            <span class="centeraltag">
                                                ${field.label}
                                            </span>
                                            <span class="centeraltext" data-field-id=${field.id} data-virtual-identifier=${field.virtualIdentifier}>
                                                <#assign fieldValue=lead.data[field.virtualIdentifier]!"-">
                                                <#if field.fieldConf.isMultipleEntriesAllowed??>
                                                <#assign isArray=field.fieldConf.isMultipleEntriesAllowed()>
                                                <#else>
                                                <#assign isArray=false>
                                                </#if>
                                                <#if field.fieldConf.type=="date_time">
                                                    <#if (fieldValue?is_sequence)?c=='true'>
                                                        <#list fieldValue as value>
                                                            ${getTransformedDateTime(value)},
                                                        </#list>
                                                    </#if>

                                                    <#if (fieldValue?is_sequence)?c=='false'>
                                                        ${getTransformedDateTime(fieldValue)},
                                                    </#if>

                                                <#elseif field.fieldConf.type=="date">
                                                    <#if (fieldValue?is_sequence)?c=='true'>
                                                        <#list fieldValue as value>
                                                            ${getTransformedDate(value)},
                                                        </#list>
                                                    </#if>

                                                    <#if (fieldValue?is_sequence)?c=='false'>
                                                        ${getTransformedDate(fieldValue)},
                                                    </#if>

                                                <#elseif field.fieldConf.type=="mobile">
                                                    <#if fieldValue?is_sequence>
                                                        <#list fieldValue as singlevalue>
                                                            ${singlevalue?c}
                                                        </#list>
                                                        <#else>
                                                            ${fieldValue?c}
                                                    </#if>

                                                <#elseif field.fieldConf.type=="multi_select">
                                                        <#assign x=field.virtualIdentifier>
                                                         <#if lead.data[x]??>
                                                             <#list lead.data[x] as element>
                                                                 ${element}
                                                                 <#sep>, </#sep>
                                                             </#list>
                                                             <#else>
                                                                 -
                                                         </#if>
                                                <#elseif field.fieldConf.type=="checkbox">
                                                        <#--  ${fieldValue?string('yes', 'no')}  -->
                                                        ${fieldValue?c}
                                                    <#elseif field.fieldConf.type=="file_upload">

                                                    <#if (fieldValue?is_sequence)?c=='true'>
                                                        <#list fieldValue as value>
                                                            ${value?substring(value?last_index_of("_")+1, value?length)}
                                                            <#sep>, </#sep>
                                                        </#list>
                                                        <#else>
                                                            ${fieldValue?substring(fieldValue?last_index_of("_")+1, fieldValue?length)}
                                                    </#if>


                                                    <#else>
                                                        <#if isArray?c=='false'>
                                                            <#if (fieldValue?is_sequence)?c=='true'>
                                                                <#list fieldValue as value>
                                                                    ${value},
                                                                </#list>
                                                            </#if>
                                                            <#if (fieldValue?is_sequence)?c=='false'>
                                                                ${fieldValue}
                                                            </#if>
                                                        </#if>
                                                        <#if isArray?c=='true'>
                                                            <#if (fieldValue?is_sequence)?c=='true'>
                                                                <#list fieldValue as value>
                                                                    ${value}
                                                                    <#sep>, </#sep>
                                                                </#list>
                                                            </#if>
                                                            <#if (fieldValue?is_sequence)?c=='false'>
                                                                ${fieldValue}
                                                            </#if>
                                                        </#if>
                                                </#if>
                                            </span>
                                        </div>
                                    </li>
                                </#list>
                        </#if>
                    </ul>
                </div>
            </div>
        </#list>
    </div>
</div>
<!-- add new tag -->
<div id="AddNewtagModel" style="background:rgba(15, 20, 37, 0.66);" class="zc-right-fixed-model zc-popup-outer zc-popup-center tag-adder-popup">
    <input class="number-of-tags" type="text" value=${tags?size} hidden>
    <form action="#">
        <div class="zc-popup-sidebar zc-sm-sidebar">
            <div class="zc-popup-top">
                <div class="zc-popup-title">
                    <h2>Add New Tag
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
                                    <div class="selection-items">
                                        <div class="add-tag-dropdown">
                                            <div class="selected_list">
                                                <div class="option" hidden>
                                                    <span class="zc-green-badge">
                                                        <span class="tag-labels"><span class="new-added-tag">Hot</span>
                                                            <span>
                                                                <a href="javascript:void(0);" class="remove_item remove_item-1">
                                                                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                        <path d="M2.9165 7.08398L7.0832 2.91729" stroke="#1B3943" stroke-width="0.9" stroke-linecap="round" stroke-linejoin="round"></path>
                                                                        <path d="M7.0832 7.08271L2.9165 2.91602" stroke="#1B3943" stroke-width="0.9" stroke-linecap="round" stroke-linejoin="round"></path>
                                                                    </svg>
                                                                </a>
                                                            </span>
                                                        </span>
                                                    </span>
                                                </div>
                                            </div>
                                            <input type="text" maxlength="25" value="" id="tagger" placeholder="" autocomplete="off" data-search />
                                            <div class="options_list">
                                                <div class="option d-none">
                                                    <span class="zc-green-badge">
                                                        <span class="tag-labels"><span>
                                                                <a href="javascript:void(0);" class="remove_item remove_item-1">
                                                                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                        <path d="M2.9165 7.08398L7.0832 2.91729" stroke="#1B3943" stroke-width="0.9" stroke-linecap="round" stroke-linejoin="round" />
                                                                        <path d="M7.0832 7.08271L2.9165 2.91602" stroke="#1B3943" stroke-width="0.9" stroke-linecap="round" stroke-linejoin="round" />
                                                                    </svg>
                                                                </a>
                                                            </span>
                                                </div>
                                                <ul class="drop-wrap">
                                                    <li class="profile_wrap dropdownsubmenu">
                                                        <a href="javascript:void(0);" class="zc-btn zc-btn-border zcright-arrow dropdownsubmenu">
                                                            <span class="color-dot">
                                                            </span>
                                                            <i class="zc-icon-21 arrow"></i>
                                                        </a>
                                                        <div class="new-tag" id="details-page-message">
                                                            <p>New Tag<span></span></p>
                                                        </div>
                                                    </li>
                                                </ul>
                                                <#if tags??>
                                                <#list tags as tag>
                                                    <div class="option option-${tag.id?c}" data-tag-id="${tag.id?c}" data-value="${tag.label}" <#if lead.tags?? && lead.tags?seq_contains(tag.id)>style="display:none"</#if>>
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
                                                </#if>
                                            </div>
                                            <div class="btnsubmenu">
                                                <h3>Color</h3>
                                                <p>Hit ‘Return’ to save this tag and Esc to cancel</p>
                                                <ul class="new-tag-color-select">
                                                    <li>
                                                        <a href="javascript:void(0)">
                                                            <span class="select-color-dot greydot active">
                                                                <img class="select-color" src="/images/check1.svg" alt="">
                                                            </span>
                                                        </a>
                                                    </li>
                                                    <li>
                                                        <a href="javascript:void(0)">
                                                            <span class="select-color-dot hardpinkdot">
                                                                <img class="select-color" src="/images/check1.svg" alt="">
                                                            </span>
                                                        </a>
                                                    </li>
                                                    <li>
                                                        <a href="javascript:void(0)">
                                                            <span class="select-color-dot yellowdot">
                                                                <img class="select-color" src="/images/check1.svg" alt="">
                                                            </span>
                                                        </a>
                                                    </li>
                                                    <li>
                                                        <a href="javascript:void(0)">
                                                            <span class="select-color-dot lightylwdot">
                                                                <img class="select-color" src="/images/check1.svg" alt="">
                                                            </span>
                                                        </a>
                                                    </li>
                                                    <li>
                                                        <a href="javascript:void(0)">
                                                            <span class="select-color-dot greendot">
                                                                <img class="select-color" src="/images/check1.svg" alt="">
                                                            </span>
                                                        </a>
                                                    </li>
                                                    <li>
                                                        <a href="javascript:void(0)">
                                                            <span class="select-color-dot bluedot">
                                                                <img class="select-color" src="/images/check1.svg" alt="">
                                                            </span>
                                                        </a>
                                                    </li>
                                                    <li>
                                                        <a href="javascript:void(0)">
                                                            <span class="select-color-dot purpledot">
                                                                <img class="select-color" src="/images/check1.svg" alt="">
                                                            </span>
                                                        </a>
                                                    </li>
                                                    <li>
                                                        <a href="javascript:void(0)">
                                                            <span class="select-color-dot drkgrndot">
                                                                <img class="select-color" src="/images/check1.svg" alt="">
                                                            </span>
                                                        </a>
                                                    </li>
                                                    <li>
                                                        <a href="javascript:void(0)">
                                                            <span class="select-color-dot ltpinkdot">
                                                                <img class="select-color" src="/images/check1.svg" alt="">
                                                            </span>
                                                        </a>
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="upper-group" style="display:none">
                                <span class="error-text">Tag already exists</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="zc-btn-row d-flex align-items-center">
                <a href="javascript:void(0);" class="cancel-add-tag-btn zc-btn zc-btn-border">Cancel</a>
                <button type="button" class="zc-btn zc-btn-primary save-tag disabled">Save</button>
            </div>
        </div>
    </form>
    <div class="">&nbsp;</div>
</div>
<script>
</script>

<#function getTransformedDateTime(value)>
    <#if value == "-">
        <#return value>
    <#else>
        <#return ((value?datetime("yyyy-MM-dd'T'HH:mm:ss"))?string("yyyy/MM/dd HH:mm:ss"))>
    </#if>
</#function>

<#function getTransformedDate(value)>
    <#if value == "-">
        <#return value>
    <#else>
        <#return ((value?datetime("yyyy-MM-dd'T'HH:mm:ss"))?string("yyyy/MM/dd"))>
    </#if>
</#function>

<#function isUserPermittedToViewField fieldId>
    <#list fieldsToShowToUser as field>
        <#if (fieldId == field.id)>
             <#return true>
        </#if>
    </#list>
    <#return false>
</#function>
