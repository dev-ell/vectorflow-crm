<div id="userExtendedForm" class="zc-right-fixed-model zc-popup-outer overlay-custom-class">
    <form id="editLeadForm" action="#">
        <div class="zc-popup-sidebar">
            <div class="zc-popup-top">
                <div class="zc-popup-title">
                    <h2 data-role-id='${userRoleId?c}'>
                        Edit <#list modulesList as module>
                            <#if module.id==moduleId>
                                ${module.label}
                                <span class="d-none module-label" data-module-label='${module.label}'>
                                </span>
                                <#break>
                            </#if>
                        </#list>
                    </h2>
                    <a href="/settings/module/${moduleId?c}/layout/${layoutId?c}"  class="<#if !userDetails.authorities?seq_contains('user_customize_user')>d-none</#if>" target="_blank">Customize Form</a>
                </div>
                <div class="zc-popup-close">
                    <a href="#" class="zc-close"><i class="zc-icon-03"></i></a>
                </div>
            </div>
            <div class="zc-popup-form">
            <#if pageLayout??>
                <#list pageLayout.layout.sections as section>
                    <div class="zc-form-fields zc-lead-info addressouterbox <#if section.sectionConf?? && section.sectionConf.isMultipleEntriesAllowed()?c=='true'>array-section</#if> <#if isSectionReadonly(section.id)>disabled</#if> " data-section-id="${section.id}">
                        <div class="headsections d-flex">
                            <h4 class="d-flex align-items-center">
                                ${section.label}
                                <#if section.sectionConf?? && section.sectionConf.isMultipleEntriesAllowed()?c=='true'>
                                    <a href="javascript:void(0);" class="addmorebtns">+ Add More</a>
                                </#if>
                            </h4>
                            <#if section.sectionConf?? && section.sectionConf.isMultipleEntriesAllowed()?c=='true'>
                                <a href="javascript:void(0);"
                                    class="zc-btn zc-btn-border zc-btn-delete ml-auto asas ">
                                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none"
                                        xmlns="http://www.w3.org/2000/svg">
                                        <path
                                            d="M14 3.98634C11.78 3.76634 9.54667 3.65301 7.32 3.65301C6 3.65301 4.68 3.71967 3.36 3.85301L2 3.98634M5.66667 3.31301L5.81333 2.43967C5.92 1.80634 6 1.33301 7.12667 1.33301H8.87333C10 1.33301 10.0867 1.83301 10.1867 2.44634L10.3333 3.31301M12.5667 6.09301L12.1333 12.8063C12.06 13.853 12 14.6663 10.14 14.6663H5.86C4 14.6663 3.94 13.853 3.86667 12.8063L3.43333 6.09301M6.88667 10.9997H9.10667M6.33333 8.33301H9.66667"
                                            stroke="#0F1425" stroke-opacity="0.66" stroke-linecap="round"
                                            stroke-linejoin="round">
                                        </path>
                                    </svg> Delete Section
                                </a>
                            </#if>
                        </div>
                        <#if section.moduleId??>
                            <div class="row">
                                <div class="col-md-6">
                                    <div class="mobilenosearch">
                                        <div class="form-group upper-group dateinput">
                                            <span class="form-title">
                                                <#list modulesList as module>
                                                    <#if module.id==section.moduleId>
                                                        ${module.label}
                                                        <#break>
                                                    </#if>
                                                </#list>
                                            </span>
                                            <#-- old code -->
                                                <#-- <input class="form-control moblistcheck" type="text" value="" data-module-id=${section.moduleId!-1} data-doc-id=""> -->
                                                    <#-- new logic -->
                                                        <input class="form-control moblistcheck" type="text" value="" data-module-id=${section.moduleId!-1} data-doc-id="
                                                        <#list associatedDocuments as doc>
                                                            <#if section.moduleId==doc.moduleId>
                                                             ${doc.id}
                                                             <#break>
                                                            </#if>
                                                        </#list>
                                                ">
                                                        <div class="arrowlabel"><i class="arrow"></i></div>
                                        </div>
                                        <div class="dote-icon moblist d-none">
                                            <div class="btnsubmenu ">
                                                <ul>
                                                    <#-- <#include "/loader.ftl"> -->
                                                        <li class='doc-id-li-to-clone d-none'>
                                                            <a href="javascript:void(0)">+91 8233123456</a>
                                                        </li>
                                                </ul>
                                                <div class="newfolder">
                                                    <a href="#"
                                                        oncLick="crm.lead.goToNewModuleCreation(${section.moduleId?c})"
                                                        class="reportsclk"> <i class="zc-icon-63"></i> New
                                                        Contact</a>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </#if>
                        <div class="row">
                            <div class="col-md-6">
                                <#list section.fields as field>
                                    <#if field.position%2 != 0>
                                        <#if field.fieldConf.type == "single_line" || field.fieldConf.type == "multi_line"  || field.fieldConf.type == "email" || field.fieldConf.type == "mobile" || field.fieldConf.type == "url" || field.fieldConf.type == "number" || field.fieldConf.type == "integer" || field.fieldConf.type == "decimal" || field.fieldConf.type == "percent" || field.fieldConf.type == "currency" >
                                            <@textInputBox field section/>
                                            <#elseif field.fieldConf.type == "pick_list">
                                                <@singleSelectDiv field section/>
                                            <#elseif field.fieldConf.type == "multi_select">
                                                <@multiSelectDiv field section/>
                                            <#elseif field.fieldConf.type == "checkbox">
                                                <@checkbox field section/>
                                            <#elseif field.fieldConf.type == "file_upload">
                                                <@fileUploadDiv field section/>
                                                <#elseif field.fieldConf.type=="date_time">
                                                    <@dateTimeInputDiv field section />
                                                        <#elseif field.fieldConf.type=="date">
                                                            <@dateInputDiv field section />
                                        </#if>
                                    </#if>
                                </#list>
                            </div>
                            <div class="col-md-6">
                                 <#list section.fields as field>
                                    <#if field.position%2 == 0>
                                        <#if field.fieldConf.type == "single_line"  || field.fieldConf.type == "multi_line"  || field.fieldConf.type == "email" || field.fieldConf.type == "mobile" || field.fieldConf.type == "url" || field.fieldConf.type == "number" || field.fieldConf.type == "integer" || field.fieldConf.type == "decimal" || field.fieldConf.type == "percent" || field.fieldConf.type == "currency" >
                                            <@textInputBox field section/>
                                            <#elseif field.fieldConf.type == "pick_list">
                                                <@singleSelectDiv field section/>
                                            <#elseif field.fieldConf.type == "multi_select">
                                                <@multiSelectDiv field section/>
                                            <#elseif field.fieldConf.type == "checkbox">
                                                <@checkbox field section/>
                                            <#elseif field.fieldConf.type == "file_upload">
                                                <@fileUploadDiv field section/>
                                             <#elseif field.fieldConf.type=="date_time">
                                                <@dateTimeInputDiv field section />
                                            <#elseif field.fieldConf.type=="date">
                                                <@dateInputDiv field section />
                                        </#if>
                                    </#if>
                                </#list>
                            </div>
                        </div>
                    </div>
                </#list>
            </#if>
            </div>
            <div class="zc-btn-row d-flex align-items-center">
                <div class='failure-msg' style="display:none">
                    <span>Some Error Occured!!</span>
                </div>
                <a href="javascript:void(0);" class="closepop zc-btn zc-btn-border">Cancel</a>
                <button type="button" class="zc-btn zc-btn-primary"> Update</button>
            </div>
        </div>
    </form>
    <div class="">&nbsp;</div>
</div>
<#macro errorBlock>
    <span class="error-text d-none">Invalid value</span>
</#macro>
<#macro textInputBox field section>
    <#assign isArray=field.fieldConf.isMultipleEntriesAllowed()>
    <#if (isArray?c)=='true'>
        <div data-virtual-identifier=${field.virtualIdentifier} data-field-type=${field.fieldConf.type} data-section-id="${section.id}" field-is-mandatory=${field.isMandatory?c}
            class="mailbox field field-input array-field <#if !section.moduleId??>not-module<#else>module-field</#if>  <#if isFieldReadonly(field.virtualIdentifier)>disabled</#if>  " data-id="${field.id}">
            <div class="addmoresectionpt">
                <#assign fieldValueArray=(lead.data[field.virtualIdentifier]!'')>
                    <#if (fieldValueArray?is_sequence)?c=='true'>
                        <#list fieldValueArray as fieldValue>
                            <div class="cloneoutermail arr">
                                <div class="d-flex mailbox">
                                    <div class="form-group upper-group <#if section.moduleId?? || lead.data[field.virtualIdentifier]??>not-mid</#if>">
                                        <span class="form-title form-titlewrap">
                                            <span class="dotedtext">
                                                ${field.label}
                                            </span>
                                            <input class="form-control" type="text" <#if section.moduleId??>disabled</#if>
                                            value=
                                                <#if section.moduleId??>
                                                    <#list associatedDocuments as doc>
                                                        <#if section.moduleId==doc.moduleId>
                                                            "${doc.data[field.virtualIdentifier]!""}"
                                                            <#break>
                                                        </#if>
                                                    </#list>
                                                    <#else>
                                                        <#if field.fieldConf.type=="mobile"  || field.fieldConf.type == "number" || field.fieldConf.type == "integer" || field.fieldConf.type == "decimal" || field.fieldConf.type == "percent" || field.fieldConf.type == "currency">
                                                            "${fieldValue?c!""}"
                                                            <#else>
                                                            "${fieldValue!""}"
                                                        </#if>
                                                </#if>
                                            >
                                    </div>
                                    <a href="javascript:void(0);" class="delete-btn zc-tooltip-trigger <#if fieldValueArray?size < 2>d-none </#if> " data-tooltip="Delete"><i>
                                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M17.5 4.98307C14.725 4.70807 11.9333 4.56641 9.15 4.56641C7.5 4.56641 5.85 4.64974 4.2 4.81641L2.5 4.98307"
                                                    stroke="#0F1425" stroke-opacity="0.55" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                                                <path
                                                    d="M7.08333 4.14297L7.26666 3.0513C7.4 2.25964 7.49999 1.66797 8.90833 1.66797H11.0917C12.5 1.66797 12.6083 2.29297 12.7333 3.05964L12.9167 4.14297"
                                                    stroke="#0F1425" stroke-opacity="0.55" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                                                <path
                                                    d="M15.7083 7.61719L15.1667 16.0089C15.075 17.3172 15 18.3339 12.675 18.3339H7.325C5 18.3339 4.92501 17.3172 4.83334 16.0089L4.29167 7.61719"
                                                    stroke="#0F1425" stroke-opacity="0.55" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                                                <path d="M8.60834 13.75H11.3833" stroke="#0F1425" stroke-opacity="0.55" stroke-width="1.5" stroke-linecap="round"
                                                    stroke-linejoin="round" />
                                                <path d="M7.91667 10.418H12.0833" stroke="#0F1425" stroke-opacity="0.55" stroke-width="1.5" stroke-linecap="round"
                                                    stroke-linejoin="round" />
                                            </svg>
                                        </i>
                                    </a>
                                </div>
                                <div class="error-text d-none">Invalid Value.</div>
                            </div>
                        </#list>
                        <#else>
                        <div class="cloneoutermail arr">
                            <div class="d-flex mailbox">
                                <div class="form-group upper-group">
                                    <span class="form-title form-titlewrap">
                                        <span class="dotedtext">
                                            ${field.label}
                                        </span>
                                        <span class="mandatorytag <#if field.isMandatory==false>d-none</#if>">(mandatory)</span>
                                    </span>
                                    <input class="form-control" type="text" <#if section.moduleId??>disabled</#if>
                                        value=
                                        <#if section.moduleId??>
                                            <#list associatedDocuments as doc>
                                                <#if section.moduleId==doc.moduleId>
                                                    ${doc.data[field.virtualIdentifier]!""}
                                                    <#break>
                                                </#if>
                                            </#list>
                                            <#else>
                                                <#if ((lead.data[field.virtualIdentifier]!'')?is_sequence)?c=='false'>
                                                    '${lead.data[field.virtualIdentifier]!""}'
                                                </#if>
                                        </#if>
                                        >
                                </div>
                                <a href="javascript:void(0);" class="delete-btn zc-tooltip-trigger d-none" data-tooltip="Delete"><i>
                                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M17.5 4.98307C14.725 4.70807 11.9333 4.56641 9.15 4.56641C7.5 4.56641 5.85 4.64974 4.2 4.81641L2.5 4.98307" stroke="#0F1425"
                                                stroke-opacity="0.55" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                                            <path
                                                d="M7.08333 4.14297L7.26666 3.0513C7.4 2.25964 7.49999 1.66797 8.90833 1.66797H11.0917C12.5 1.66797 12.6083 2.29297 12.7333 3.05964L12.9167 4.14297"
                                                stroke="#0F1425" stroke-opacity="0.55" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                                            <path
                                                d="M15.7083 7.61719L15.1667 16.0089C15.075 17.3172 15 18.3339 12.675 18.3339H7.325C5 18.3339 4.92501 17.3172 4.83334 16.0089L4.29167 7.61719"
                                                stroke="#0F1425" stroke-opacity="0.55" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                                            <path d="M8.60834 13.75H11.3833" stroke="#0F1425" stroke-opacity="0.55" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                                            <path d="M7.91667 10.418H12.0833" stroke="#0F1425" stroke-opacity="0.55" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                                        </svg>
                                    </i>
                                </a>
                            </div>
                            <div class="error-text d-none">Invalid Value.</div>
                        </div>
                    </#if>
                    <div class="warning-area warningdatajs d-none">
                        <div class="warning-wrap">
                            <i><img src="/images/warning.svg" alt="warning-icon" class="mCS_img_loaded"></i>
                            <p>You've added the maximum number of entries allowed. Please contact the admin if you
                                want to add more.</p>
                        </div>
                    </div>
                    <div class="addmorerow">
                        <a href="javascript:void(0);" class="addmorecloneclk">+ Add More</a>
                    </div>
            </div>
        </div>
    <#else>
        <div data-virtual-identifier=${field.virtualIdentifier} data-field-type=${field.fieldConf.type}  field-is-mandatory=${field.isMandatory?c} data-section-id="${section.id}"
            class="d-flex mailbox field field-input non-array-field  <#if !section.moduleId??>not-module<#else>module-field</#if> <#if isFieldReadonly(field.virtualIdentifier)>disabled</#if> " data-id="${field.id?c}">
            <div class="form-group upper-group <#if section.moduleId?? || lead.data[field.virtualIdentifier]??>not-mid</#if>">
                <span class="form-title form-titlewrap">
                    <span class="dotedtext">
                        ${field.label}
                    </span>
                    <span class="mandatorytag <#if field.isMandatory==false>d-none</#if>">(mandatory)</span>
                </span>
                <#-- <input class="form-control" type="text" value="" <#if section.moduleId??>disabled</#if>> -->
                    <input class="form-control" type="text" <#if section.moduleId??>disabled</#if>
                        value=
                        <#if section.moduleId??>
                            <#list associatedDocuments as doc>
                                <#if section.moduleId==doc.moduleId>
                                    "${doc.data[field.virtualIdentifier]!""}"
                                    <#break>
                                </#if>
                            </#list>
                            <#else>
                            <#if lead.data[field.virtualIdentifier]??>
                                <#if field.fieldConf.type=="mobile" || field.fieldConf.type == "number" || field.fieldConf.type == "integer" || field.fieldConf.type == "decimal" || field.fieldConf.type == "percent" || field.fieldConf.type == "currency">
                                    "${lead.data[field.virtualIdentifier]?c}"
                                    <#else>
                                    "${lead.data[field.virtualIdentifier]!""}"
                                </#if>
                                <#--  '${lead.data[field.virtualIdentifier]!""}'  -->
                                <#else>
                            </#if>
                        </#if>
                        >
                    <@errorBlock />
            </div>
        </div>
    </#if>
</#macro>
<#macro insertEmptyBox field section>
    <#assign isArray=field.fieldConf.isMultipleEntriesAllowed()>
        <#if (isArray?c)=='true'>
            <div style="visibility:hidden" field-is-mandatory=${field.isMandatory?c} data-virtual-identifier=${field.virtualIdentifier} data-field-type=${field.fieldConf.type} class="mailbox field field-input <#if section.moduleId??>not-module<#else>module-field</#if>">
                <div class="addmoresectionpt">
                    <div class="cloneoutermail error-msg">
                        <div class="d-flex mailbox">
                            <div class="form-group upper-group">
                                <span class="form-title form-titlewrap">
                                    <span class="dotedtext">
                                        ${field.label}
                                    </span>
                                    <span class="mandatorytag <#if field.isMandatory==false>d-none</#if>">(mandatory)</span>
                                </span>
                                <input class="form-control" type="text" value="" <#if section.moduleId??>disabled
        </#if>>
        <@errorBlock />
        </div>
        <a href="javascript:void(0);" class="delete-btn zc-tooltip-trigger d-none" data-tooltip="Delete"><i>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M17.5 4.98307C14.725 4.70807 11.9333 4.56641 9.15 4.56641C7.5 4.56641 5.85 4.64974 4.2 4.81641L2.5 4.98307" stroke="#0F1425" stroke-opacity="0.55" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                    <path d="M7.08333 4.14297L7.26666 3.0513C7.4 2.25964 7.49999 1.66797 8.90833 1.66797H11.0917C12.5 1.66797 12.6083 2.29297 12.7333 3.05964L12.9167 4.14297" stroke="#0F1425" stroke-opacity="0.55" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                    <path d="M15.7083 7.61719L15.1667 16.0089C15.075 17.3172 15 18.3339 12.675 18.3339H7.325C5 18.3339 4.92501 17.3172 4.83334 16.0089L4.29167 7.61719" stroke="#0F1425" stroke-opacity="0.55" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                    <path d="M8.60834 13.75H11.3833" stroke="#0F1425" stroke-opacity="0.55" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                    <path d="M7.91667 10.418H12.0833" stroke="#0F1425" stroke-opacity="0.55" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
            </i></a>
        </div>
        <div class="error-text">Invalid Value
        </div>
        </div>
        <div class="warning-area warningdatajs d-none">
            <div class="warning-wrap">
                <i><img src="/images/warning.svg" alt="warning-icon" class="mCS_img_loaded"></i>
                <p>You've added the maximum number of entries allowed. Please contact the admin if you
                    want to add more.</p>
            </div>
        </div>
        <div class="addmorerow">
            <a href="javascript:void(0);" class="addmorecloneclk">+ Add More</a>
        </div>
        </div>
        </div>
        <#else>
            <div style="visibility:hidden " field-is-mandatory=${field.isMandatory?c} data-virtual-identifier=${field.virtualIdentifier}
                data-field-type=${field.fieldConf.type}
                class="d-flex mailbox field field-input <#if section.moduleId??>not-module<#else>module-field</#if>"
                data-id="${field.id}">
                <div class="form-group upper-group">
                    <span class="form-title form-titlewrap">
                        <span class="dotedtext">
                            ${field.label}
                        </span>
                        <span class="mandatorytag <#if field.isMandatory==false>d-none</#if>">(mandatory)</span>
                    </span>
                    <input class="form-control" type="text" value="" <#if section.moduleId??>disabled</#if>>
                    <@errorBlock />
                </div>
            </div>
            </#if>
</#macro>
<#macro singleSelectDiv field section>
    <div data-virtual-identifier=${field.virtualIdentifier} field-is-mandatory=${field.isMandatory?c} data-field-type=${field.fieldConf.type} class="form-group upper-group field not-mid field-input <#if section.moduleId??>module-field<#else>not-module</#if> <#if isFieldReadonly(field.virtualIdentifier)>disabled</#if>" data-id='${field.id?c}' data-section-id='${section.id}'>
        <span class="form-title form-titlewrap">
            <span class="dotedtext">
                ${field.label}
            </span>
            <span class="mandatorytag <#if field.isMandatory==false>d-none</#if>">(mandatory)</span>
        </span>
        <#assign selected=lead.data[field.virtualIdentifier]!"">
            <select class="custom-new-select dependency-type-field" data-field-id=${field.id?c} <#if section.moduleId??>disabled</#if>>
                <option value='null' class="d-none" <#if selected=="">selected</#if>>Select ${field.label}</option>
                <#list field.fieldConf.listOfOptions as option>
                    <option value="${option}"
                        <#if option==selected> selected</#if>>
                        ${option}
                    </option>
                </#list>
            </select>
            <@errorBlock />
    </div>
</#macro>
<#macro fileUploadDiv field section>
    <#assign isArray=field.fieldConf.isMultipleEntriesAllowed()>
        <div data-virtual-identifier=${field.virtualIdentifier} field-is-mandatory=${field.isMandatory?c} data-field-type=${field.fieldConf.type} class="uploadimgwrap field field-input <#if (isArray?c)=='true' >array-field</#if> <#if section.moduleId??>module-field<#else>not-module</#if> <#if isFieldReadonly(field.virtualIdentifier)>disabled</#if>" data-id=${field.id?c} data-section-id="${section.id}">
            <#assign fileUrl=lead.data[field.virtualIdentifier]!"">
                <div class="zc-retitle">
                    Upload
                    <#list field.fieldConf.allowedExtension as element>
                        ${element}
                        <#sep>, </#sep>
                    </#list>
                    file
                </div>
                <div class="zc-lead-doc zc-recording">
                    <div class="upload_file ">
                        <div class="form-control form-group upper-group  dateinput" style="margin-bottom: 0px;">
                            <label for="lead-file-upload-field-id-${field.id?c}" class="upload_label"><span class="form-title">
                                    ${field.label}
                                </span></label>
                            <input type="file" id="lead-file-upload-field-id-${field.id?c}" class="file-upload-input-new-lead" <#if section.moduleId??>disabled</#if>>
                            <#if fileUrl?is_sequence==true>
                                <input type="text" id="lead-file-upload-field-url-${field.id?c}" class="url-file d-none">
                                <#list fileUrl as url>
                                    <input type="text" class="url-file d-none" value=${url}>
                                </#list>
                                <#else>
                                    <input type="text" id="lead-file-upload-field-url-${field.id?c}" class="url-file d-none" value=${fileUrl}>
                            </#if>
                            <i><img src="/images/Vector.svg" alt="calendra"></i>
                        </div>
                        <div class="infomsg">You can only upload files up to ${field.fieldConf.maxSize.size!"30"} ${field.fieldConf.maxSize.unit!"MB"}
                        </div>
                        <ul class="file-upload-list">
                            <#if fileUrl?is_sequence==true>
                                <#list fileUrl as url>
                                    <#assign filenameWithExtension=url?substring(url?last_index_of("/")+1, url?length)>
                                        <#if filenameWithExtension!="">
                                            <li data-file-url=${url}>
                                                <div class="filelistouter">
                                                    <span class="filename">
                                                        ${filenameWithExtension}
                                                    </span>
                                                    <span class="remove-list"><img src="/images/close-file.svg" alt=""> </span>
                                                </div>
                                            </li>
                                        </#if>
                                </#list>
                                <#else>
                                    <#assign filenameWithExtension=fileUrl?substring(fileUrl?last_index_of("/")+1, fileUrl?length)>
                                        <#if filenameWithExtension!="">
                                            <li data-file-url=${fileUrl}>
                                                <div class="filelistouter">
                                                    <span class="filename">
                                                        ${filenameWithExtension}
                                                    </span>
                                                    <span class="remove-list"><img src="/images/close-file.svg" alt=""> </span>
                                                </div>
                                            </li>
                                        </#if>
                            </#if>
                        </ul>
                        <@maxEntriesWarning false />
                    </div>
                </div>
        </div>
</#macro>
<#macro checkbox field section>
    <div data-virtual-identifier=${field.virtualIdentifier} field-is-mandatory=${field.isMandatory?c} data-field-type=${field.fieldConf.type} class="zc-checkbox field field-input <#if section.moduleId??>module-field<#else>not-module</#if> <#if isFieldReadonly(field.virtualIdentifier)>disabled</#if>" data-id=${field.id?c} data-section-id='${section.id}'>
        <div class="md-checkbox">
            <#assign val=lead.data[field.virtualIdentifier]!false>
                <input id="mandate-${field.id?c}" class="dependency-type-field" data-field-id=${field.id?c} type="checkbox" <#if !section.moduleId??>
                <#if val?c=="true"> checked</#if>
                <#else>
                    <#list associatedDocuments as doc>
                        <#if section.moduleId==doc.moduleId>
                            ${doc.data[field.virtualIdentifier]!false}
                            <#break>
                        </#if>
                    </#list>
                    </#if>
                    <#if section.moduleId??>disabled</#if>>
                    <label for="mandate-${field.id?c}">${field.label}</label>
        </div>
    </div>
</#macro>
<#macro multiSelectDiv field section>
    <#if section.sectionConf?? && section.sectionConf.isMultipleEntriesAllowed()?c=='true'>
        <div data-virtual-identifier=${field.virtualIdentifier} field-is-mandatory=${field.isMandatory?c} data-field-type=${field.fieldConf.type} class="form-group upper-group field not-mid field-input <#if section.moduleId??>not-module<#else>module-field</#if> <#if isFieldReadonly(field.virtualIdentifier)>disabled</#if>" data-id=${field.id?c} data-section-id='${section.id}'>
            <span class="form-title form-titlewrap">
                <span class="dotedtext">
                    ${field.label}
                </span>
                <span class="mandatorytag <#if field.isMandatory==false>d-none</#if>">(mandatory)</span>
            </span>
            <select class="custom-new-select dependency-type-field" data-field-id=${field.id?c} multiple <#if section.moduleId??>disabled
    </#if>>
    <#list field.fieldConf.listOfOptions as option>
        <option value='${option}'>
            ${option}
        </option>
    </#list>
    </select>
    <@errorBlock />
    <#-- <input class="has-value-changed" value="false"> -->
        </div>
        <#else>
            <div data-virtual-identifier=${field.virtualIdentifier} field-is-mandatory=${field.isMandatory?c} data-field-type=${field.fieldConf.type} class="form-group upper-group field not-mid field-input <#if section.moduleId??>not-module<#else>module-field</#if> <#if isFieldReadonly(field.virtualIdentifier)>disabled</#if>" data-id=${field.id?c}>
                <span class="form-title form-titlewrap">
                    <span class="dotedtext">
                        ${field.label}
                    </span>
                    <span class="mandatorytag <#if field.isMandatory==false>d-none</#if>">(mandatory)</span>
                </span>
                <select class="custom-new-select dependency-type-field" data-field-id=${field.id?c} multiple <#if section.moduleId??>disabled</#if>>
                    <#list field.fieldConf.listOfOptions as option>
                        <#if lead.data[field.virtualIdentifier]?? && lead.data[field.virtualIdentifier]?is_sequence>
                            <option value='${option}' <#if lead.data[field.virtualIdentifier]?seq_contains(option)>selected
                        </#if> >
                        ${option}
                        </option>
                        <#else>
                            <option value='${option}' <#if option==lead.data[field.virtualIdentifier]!"select">selected</#if> >
                                ${option}
                            </option>
                            </#if>
                    </#list>
                </select>
                <@errorBlock />
                <#-- <input class="has-value-changed" value="false"> -->
            </div>
            </#if>
</#macro>
<#macro addMoreBtn class>
    <div class="addmorerow ${class}">
        <a href="javascript:void(0);" class="addmorecloneclk">+ Add More</a>
    </div>
</#macro>
<#macro maxEntriesWarning displayOrNot>
    <div class="warning-area warningdatajs d-none">
        <div class="warning-wrap">
            <i><img src="/images/warning.svg" alt="warning-icon" class="mCS_img_loaded"></i>
            <p>You've added the maximum number of entries allowed. Please contact the admin if you
                want to add more.</p>
        </div>
    </div>
</#macro>
<#macro insertEmptyBox field section>
    <#assign isArray=field.fieldConf.isMultipleEntriesAllowed()>
        <#if (isArray?c)=='true'>
            <div style="visibility:hidden" field-is-mandatory=${field.isMandatory?c} data-virtual-identifier=${field.virtualIdentifier} data-field-type=${field.fieldConf.type} class="mailbox field field-input <#if section.moduleId??>not-module<#else>module-field</#if>">
                <div class="addmoresectionpt">
                    <div class="cloneoutermail error-msg">
                        <div class="d-flex mailbox">
                            <div class="form-group upper-group">
                                <span class="form-title form-titlewrap">
                                    <span class="dotedtext">
                                        ${field.label}
                                    </span>
                                    <span class="mandatorytag <#if field.isMandatory==false>d-none</#if>">(mandatory)</span>
                                </span>
                                <input class="form-control" type="text" value="" <#if section.moduleId??>disabled
        </#if>>
        <@errorBlock />
        </div>
        <a href="javascript:void(0);" class="delete-btn zc-tooltip-trigger d-none" data-tooltip="Delete"><i>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M17.5 4.98307C14.725 4.70807 11.9333 4.56641 9.15 4.56641C7.5 4.56641 5.85 4.64974 4.2 4.81641L2.5 4.98307" stroke="#0F1425" stroke-opacity="0.55" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                    <path d="M7.08333 4.14297L7.26666 3.0513C7.4 2.25964 7.49999 1.66797 8.90833 1.66797H11.0917C12.5 1.66797 12.6083 2.29297 12.7333 3.05964L12.9167 4.14297" stroke="#0F1425" stroke-opacity="0.55" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                    <path d="M15.7083 7.61719L15.1667 16.0089C15.075 17.3172 15 18.3339 12.675 18.3339H7.325C5 18.3339 4.92501 17.3172 4.83334 16.0089L4.29167 7.61719" stroke="#0F1425" stroke-opacity="0.55" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                    <path d="M8.60834 13.75H11.3833" stroke="#0F1425" stroke-opacity="0.55" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                    <path d="M7.91667 10.418H12.0833" stroke="#0F1425" stroke-opacity="0.55" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
            </i></a>
        </div>
        <div class="error-text">A <a href="#">lead</a> with this mobile number exists already.
        </div>
        </div>
        <div class="warning-area warningdatajs d-none">
            <div class="warning-wrap">
                <i><img src="/images/warning.svg" alt="warning-icon" class="mCS_img_loaded"></i>
                <p>You've added the maximum number of entries allowed. Please contact the admin if you
                    want to add more.</p>
            </div>
        </div>
        <div class="addmorerow">
            <a href="javascript:void(0);" class="addmorecloneclk">+ Add More</a>
        </div>
        </div>
        </div>
        <#else>
            <div style="visibility:hidden " field-is-mandatory=${field.isMandatory?c} data-virtual-identifier=${field.virtualIdentifier}
                data-field-type=${field.fieldConf.type}
                class="d-flex mailbox field field-input <#if section.moduleId??>not-module<#else>module-field</#if>"
                data-id="${field.id}">
                <div class="form-group upper-group">
                    <span class="form-title form-titlewrap">
                        <span class="dotedtext">
                            ${field.label}
                        </span>
                        <span class="mandatorytag <#if field.isMandatory==false>d-none</#if>">(mandatory)</span>
                    </span>
                    <input class="form-control" type="text" value="" <#if section.moduleId??>disabled</#if>>
                    <@errorBlock />
                </div>
            </div>
            </#if>
</#macro>
<#macro dateInputDiv field section>
    <#assign isArray=field.fieldConf.isMultipleEntriesAllowed()>
        <#if (isArray?c)=='true'>
            <div data-virtual-identifier=${field.virtualIdentifier} data-field-type=${field.fieldConf.type} data-section-id="${section.id}" field-is-mandatory=${field.isMandatory?c}
                class="mailbox field field-input array-field <#if section.moduleId??>not-module<#else>module-field</#if> <#if isFieldReadonly(field.virtualIdentifier)>disabled</#if>" data-id="${field.id}">
                <div class="addmoresectionpt">
                    <#assign fieldValueArray=(lead.data[field.virtualIdentifier]!'')>
                        <#if (fieldValueArray?is_sequence)?c=='true'>
                            <#list fieldValueArray as fieldValue>
                                <div class="cloneoutermail arr">
                                    <div class="d-flex mailbox">
                                        <div class="form-group upper-group">
                                            <span class="form-title form-titlewrap">
                                                <span class="dotedtext">
                                                    ${field.label}
                                                </span>
                                                <span class="mandatorytag <#if field.isMandatory==false>d-none</#if>">(mandatory)</span>
                                            </span>
                                            <input class="form-control" type="text" autocomplete="off" name="date" <#if section.moduleId??>disabled</#if>
                                                value=
                                                <#if section.moduleId??>
                                                    <#list associatedDocuments as doc>
                                                        <#if section.moduleId==doc.moduleId>
                                                            ${doc.data[field.virtualIdentifier]!""}
                                                            <#break>
                                                        </#if>
                                                    </#list>
                                                    <#else>
                                                        '${fieldValue!""}'
                                                </#if>>
                                        </div>
                                        <a href="javascript:void(0);" class="delete-btn zc-tooltip-trigger <#if fieldValueArray?size < 2>d-none </#if> " data-tooltip="Delete">
                                            <i>
                                                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M17.5 4.98307C14.725 4.70807 11.9333 4.56641 9.15 4.56641C7.5 4.56641 5.85 4.64974 4.2 4.81641L2.5 4.98307" stroke="#0F1425"
                                                        stroke-opacity="0.55" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                                                    <path
                                                        d="M7.08333 4.14297L7.26666 3.0513C7.4 2.25964 7.49999 1.66797 8.90833 1.66797H11.0917C12.5 1.66797 12.6083 2.29297 12.7333 3.05964L12.9167 4.14297"
                                                        stroke="#0F1425" stroke-opacity="0.55" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                                                    <path
                                                        d="M15.7083 7.61719L15.1667 16.0089C15.075 17.3172 15 18.3339 12.675 18.3339H7.325C5 18.3339 4.92501 17.3172 4.83334 16.0089L4.29167 7.61719"
                                                        stroke="#0F1425" stroke-opacity="0.55" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                                                    <path d="M8.60834 13.75H11.3833" stroke="#0F1425" stroke-opacity="0.55" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                                                    <path d="M7.91667 10.418H12.0833" stroke="#0F1425" stroke-opacity="0.55" stroke-width="1.5" stroke-linecap="round"
                                                        stroke-linejoin="round" />
                                                </svg>
                                            </i>
                                        </a>
                                    </div>
                                    <div class="error-text d-none">Invalid Value.</div>
                                </div>
                            </#list>
                            <#else>
                            <div class="cloneoutermail arr">
                                <div class="d-flex mailbox">
                                    <div class="form-group upper-group">
                                        <span class="form-title form-titlewrap">
                                            <span class="dotedtext">
                                                ${field.label}
                                            </span>
                                            <span class="mandatorytag <#if field.isMandatory==false>d-none</#if>">(mandatory)</span>
                                        </span>
                                        <input class="form-control" autocomplete="off" type="text" name="date" <#if section.moduleId??>disabled</#if>
                                            value=
                                            <#if section.moduleId??>
                                                <#list associatedDocuments as doc>
                                                    <#if section.moduleId==doc.moduleId>
                                                        ${doc.data[field.virtualIdentifier]!""}
                                                        <#break>
                                                    </#if>
                                                </#list>
                                                <#else>
                                                    <#if ((lead.data[field.virtualIdentifier]!'')?is_sequence)?c=='false'>
                                                        '${lead.data[field.virtualIdentifier]!""}'
                                                    </#if>
                                            </#if>
                                        >
                                    </div>
                                    <a href="javascript:void(0);" class="delete-btn zc-tooltip-trigger d-none" data-tooltip="Delete"><i>
                                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M17.5 4.98307C14.725 4.70807 11.9333 4.56641 9.15 4.56641C7.5 4.56641 5.85 4.64974 4.2 4.81641L2.5 4.98307" stroke="#0F1425"
                                                    stroke-opacity="0.55" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                                                <path
                                                    d="M7.08333 4.14297L7.26666 3.0513C7.4 2.25964 7.49999 1.66797 8.90833 1.66797H11.0917C12.5 1.66797 12.6083 2.29297 12.7333 3.05964L12.9167 4.14297"
                                                    stroke="#0F1425" stroke-opacity="0.55" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                                                <path
                                                    d="M15.7083 7.61719L15.1667 16.0089C15.075 17.3172 15 18.3339 12.675 18.3339H7.325C5 18.3339 4.92501 17.3172 4.83334 16.0089L4.29167 7.61719"
                                                    stroke="#0F1425" stroke-opacity="0.55" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                                                <path d="M8.60834 13.75H11.3833" stroke="#0F1425" stroke-opacity="0.55" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                                                <path d="M7.91667 10.418H12.0833" stroke="#0F1425" stroke-opacity="0.55" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                                            </svg>
                                        </i>
                                    </a>
                                </div>
                                <div class="error-text d-none">Invalid Value.</div>
                            </div>
                        </#if>
                    <div class="warning-area warningdatajs d-none">
                        <div class="warning-wrap">
                            <i><img src="/images/warning.svg" alt="warning-icon" class="mCS_img_loaded"></i>
                            <p>You've added the maximum number of entries allowed. Please contact the admin if you
                                want to add more.</p>
                        </div>
                    </div>
                    <div class="addmorerow">
                        <a href="javascript:void(0);" class="addmorecloneclk">+ Add More</a>
                    </div>
                </div>
            </div>
            <#else>
            <div data-virtual-identifier=${field.virtualIdentifier} data-field-type=${field.fieldConf.type} data-section-id="${section.id}" field-is-mandatory=${field.isMandatory?c}
                class="d-flex mailbox field field-input <#if !section.moduleId??>not-module<#else>module-field</#if> <#if isFieldReadonly(field.virtualIdentifier)>disabled</#if>" data-id="${field.id?c}">
                <div class="form-group upper-group <#if section.moduleId??>not-mid</#if>">
                    <span class="form-title form-titlewrap">
                        <span class="dotedtext">
                            ${field.label}
                        </span>
                        <span class="mandatorytag <#if field.isMandatory==false>d-none</#if>">(mandatory)</span>
                    </span>
                    <#-- <input class="form-control" type="text" value="" <#if section.moduleId??>disabled</#if>> -->
                        <input class="form-control" type="text" autocomplete="off" name="date" <#if section.moduleId??>disabled</#if>
                        value=
                        <#if section.moduleId??>
                            <#list associatedDocuments as doc>
                                <#if section.moduleId==doc.moduleId>
                                    ${doc.data[field.virtualIdentifier]!""}
                                    <#break>
                                </#if>
                            </#list>
                            <#else>
                                '${lead.data[field.virtualIdentifier]!""}'
                        </#if>
                        >
                        <@errorBlock />
                </div>
            </div>
        </#if>
</#macro>
<#macro dateTimeInputDiv field section>
    <#assign isArray=field.fieldConf.isMultipleEntriesAllowed()>
        <#if (isArray?c)=='true'>
            <div data-virtual-identifier=${field.virtualIdentifier} field-is-mandatory=${field.isMandatory?c} data-field-type=${field.fieldConf.type} data-section-id="${section.id}"
                class="mailbox field field-input array-field <#if section.moduleId??>not-module<#else>module-field</#if> <#if isFieldReadonly(field.virtualIdentifier)>disabled</#if>" data-id="${field.id}">
                <div class="addmoresectionpt">
                    <#assign fieldValueArray=(lead.data[field.virtualIdentifier]!'')>
                        <#if (fieldValueArray?is_sequence)?c=='true'>
                            <#list fieldValueArray as fieldValue>
                                <div class="cloneoutermail arr">
                                    <div class="d-flex mailbox">
                                        <div class="form-group upper-group">
                                            <span class="form-title form-titlewrap">
                                                <span class="dotedtext">
                                                    ${field.label}
                                                </span>
                                                <span class="mandatorytag <#if field.isMandatory==false>d-none</#if>">(mandatory)</span>
                                            </span>
                                            <input class="form-control" type="text" autocomplete="off" name="datetimes" <#if section.moduleId??>disabled</#if>
                                                value=
                                                <#if section.moduleId??>
                                                    <#list associatedDocuments as doc>
                                                        <#if section.moduleId==doc.moduleId>
                                                            ${doc.data[field.virtualIdentifier]!""}
                                                            <#break>
                                                        </#if>
                                                    </#list>
                                                    <#else>
                                                        '${fieldValue!""}'
                                                </#if>>
                                        </div>
                                        <a href="javascript:void(0);" class="delete-btn zc-tooltip-trigger <#if fieldValueArray?size < 2>d-none </#if> " data-tooltip="Delete">
                                            <i>
                                                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M17.5 4.98307C14.725 4.70807 11.9333 4.56641 9.15 4.56641C7.5 4.56641 5.85 4.64974 4.2 4.81641L2.5 4.98307" stroke="#0F1425"
                                                        stroke-opacity="0.55" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                                                    <path
                                                        d="M7.08333 4.14297L7.26666 3.0513C7.4 2.25964 7.49999 1.66797 8.90833 1.66797H11.0917C12.5 1.66797 12.6083 2.29297 12.7333 3.05964L12.9167 4.14297"
                                                        stroke="#0F1425" stroke-opacity="0.55" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                                                    <path
                                                        d="M15.7083 7.61719L15.1667 16.0089C15.075 17.3172 15 18.3339 12.675 18.3339H7.325C5 18.3339 4.92501 17.3172 4.83334 16.0089L4.29167 7.61719"
                                                        stroke="#0F1425" stroke-opacity="0.55" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                                                    <path d="M8.60834 13.75H11.3833" stroke="#0F1425" stroke-opacity="0.55" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                                                    <path d="M7.91667 10.418H12.0833" stroke="#0F1425" stroke-opacity="0.55" stroke-width="1.5" stroke-linecap="round"
                                                        stroke-linejoin="round" />
                                                </svg>
                                            </i>
                                        </a>
                                    </div>
                                    <div class="error-text d-none">Invalid Value.</div>
                                </div>
                            </#list>
                            <#else>
                            <div class="cloneoutermail arr">
                                <div class="d-flex mailbox">
                                    <div class="form-group upper-group">
                                        <span class="form-title form-titlewrap">
                                            <span class="dotedtext">
                                                ${field.label}
                                            </span>
                                            <span class="mandatorytag <#if field.isMandatory==false>d-none</#if>">(mandatory)</span>
                                        </span>
                                        <input class="form-control" type="text" autocomplete="off" name="datetimes" <#if section.moduleId??>disabled</#if>
                                            value=
                                            <#if section.moduleId??>
                                                <#list associatedDocuments as doc>
                                                    <#if section.moduleId==doc.moduleId>
                                                        ${doc.data[field.virtualIdentifier]!""}
                                                        <#break>
                                                    </#if>
                                                </#list>
                                                <#else>
                                                    <#if ((lead.data[field.virtualIdentifier]!'')?is_sequence)?c=='false'>
                                                        '${lead.data[field.virtualIdentifier]!""}'
                                                    </#if>
                                            </#if>
                                        >
                                    </div>
                                    <a href="javascript:void(0);" class="delete-btn zc-tooltip-trigger d-none" data-tooltip="Delete"><i>
                                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M17.5 4.98307C14.725 4.70807 11.9333 4.56641 9.15 4.56641C7.5 4.56641 5.85 4.64974 4.2 4.81641L2.5 4.98307" stroke="#0F1425"
                                                    stroke-opacity="0.55" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                                                <path
                                                    d="M7.08333 4.14297L7.26666 3.0513C7.4 2.25964 7.49999 1.66797 8.90833 1.66797H11.0917C12.5 1.66797 12.6083 2.29297 12.7333 3.05964L12.9167 4.14297"
                                                    stroke="#0F1425" stroke-opacity="0.55" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                                                <path
                                                    d="M15.7083 7.61719L15.1667 16.0089C15.075 17.3172 15 18.3339 12.675 18.3339H7.325C5 18.3339 4.92501 17.3172 4.83334 16.0089L4.29167 7.61719"
                                                    stroke="#0F1425" stroke-opacity="0.55" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                                                <path d="M8.60834 13.75H11.3833" stroke="#0F1425" stroke-opacity="0.55" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                                                <path d="M7.91667 10.418H12.0833" stroke="#0F1425" stroke-opacity="0.55" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                                            </svg>
                                        </i>
                                    </a>
                                </div>
                                <div class="error-text d-none">Invalid Value.</div>
                            </div>
                        </#if>
                    <div class="warning-area warningdatajs d-none">
                        <div class="warning-wrap">
                            <i><img src="/images/warning.svg" alt="warning-icon" class="mCS_img_loaded"></i>
                            <p>You've added the maximum number of entries allowed. Please contact the admin if you
                                want to add more.</p>
                        </div>
                    </div>
                    <div class="addmorerow">
                        <a href="javascript:void(0);" class="addmorecloneclk">+ Add More</a>
                    </div>
                </div>
            </div>
            <#else>
            <div data-virtual-identifier=${field.virtualIdentifier} field-is-mandatory=${field.isMandatory?c} data-field-type=${field.fieldConf.type} data-section-id="${section.id}"
                class="d-flex mailbox field field-input <#if !section.moduleId??>not-module<#else>module-field</#if> <#if isFieldReadonly(field.virtualIdentifier)>disabled</#if>" data-id="${field.id?c}">
                <div class="form-group upper-group <#if section.moduleId??>not-mid</#if>">
                    <span class="form-title form-titlewrap">
                        <span class="dotedtext">
                            ${field.label}
                        </span>
                        <span class="mandatorytag <#if field.isMandatory==false>d-none</#if>">(mandatory)</span>
                    </span>
                    <#-- <input class="form-control" type="text" value="" <#if section.moduleId??>disabled</#if>> -->
                        <input class="form-control" type="text" autocomplete="off" name="datetimes" <#if section.moduleId??>disabled</#if>
                        value=
                        <#if section.moduleId??>
                            <#list associatedDocuments as doc>
                                <#if section.moduleId==doc.moduleId>
                                    ${doc.data[field.virtualIdentifier]!""}
                                    <#break>
                                </#if>
                            </#list>
                            <#else>
                                '${lead.data[field.virtualIdentifier]!""}'
                        </#if>
                        >
                        <@errorBlock />
                </div>
            </div>
        </#if>
</#macro>

<#function isFieldReadonly(value)>
  <#return lead.readonlyFieldIds?? && lead.readonlyFieldIds?seq_contains(value)>
</#function>

<#function isSectionReadonly(value)>
  <#return lead.readonlySectionIds?? && lead.readonlySectionIds?seq_contains(value)>
</#function>

<script>
var moduleId = ${moduleId?c}
var layoutId = ${layoutId?c}
crm.extendedUser.pageLayoutData = ${pageLayoutJSON};
</script>