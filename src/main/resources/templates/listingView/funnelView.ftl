
<div class="main-inner crmleadfunnel">
    <#if (stateToModuleMapping!{})?size == 0>
        <div class="zc-empty-group">
            <div class="img_cont">
                <img src="/images/empty-chat.png" alt="empty chat">
            </div>
            <div class="zc-empty-group-content">
                <h2>Nothing to show here as no states are defined.</h2>
                <p>Define states and mark the pipeline as primary view the content.</p>
            </div>
        </div>
        <#else>
        <div class="vectorcard-main wheelscroll mscrollspace">
            <#list stateToModuleMapping!{} as stateId, modules>
                <div class="vectorcardcol">
                    <div class="vectorcardouter">
                        <div class="vectorcardtitle vectorbg3">
                            <div class="vectorcardtooltip">
                                <#list workflowStates!{} as id, name>
                                    <span>
                                        <#if stateId?? && stateId == id>
                                            ${name}
                                        </#if>
                                    </span>
                                </#list>
                                <div class="vectortooltiphover">
                                    <a href="javascript:void(0)" class="zc-hover-icon editlayoutclk">
                                        <i>
                                            <img src="/images/information.svg" alt="information.svg">
                                        </i>
                                    </a>
                                    <span class="vector-tootip">info</span>
                                </div>
                            </div>
                             <p>${(modules![])?size} <#list modulesList![] as module><#if module.id==moduleId>${module.label}<#break></#if></#list></p>
                        </div>
                        <div class="horizental-scroll <#if (modules![])?size == 0>no-leadshorizental</#if>">
                            <#list modules![] as module>
                                <#assign fieldCount = 0 >
                                <#if module.stateId == stateId>
                                    <div class="vectorcard" data-id = "${module.id}">
                                        <div class="vectorcardtop">
                                            <div class="list-box">
                                                <div class="dote-icon">
                                                    <ul class="drop-wrap">
                                                        <li class="profile_wrap dropdownsubmenu">
                                                            <a href="javascript:void(0);">
                                                                <i>
                                                                    <img src="/images/threedot.svg" alt="icon" class="mCS_img_loaded">
                                                                </i>
                                                            </a>
                                                            <div class="btnsubmenu">
                                                                <ul class="mCustomScrollbar">
                                                                    <#--  <li>
                                                                        <a href="#" class="<#if userDetails.authorities?seq_contains('${moduleId}_convert')><#else>d-none</#if>"><i>
                                                                                <svg width="16" height="15" viewBox="0 0 16 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                                    <path d="M9.82 7.906V9.817C9.82 11.413 9.183 12.05 7.587 12.05H5.683C4.094 12.05 3.45 11.413 3.45 9.817V7.906C3.45 6.317 4.087 5.68 5.683 5.68H7.594C9.183 5.68 9.82 6.317 9.82 7.906ZM9.82 7.906V9.32H10.317C11.913 9.32 12.55 8.683 12.55 7.087V5.176C12.55 3.587 11.913 2.95 10.324 2.95H8.413C6.817 2.95 6.18 3.58 6.18 5.176V5.68H7.587C9.183 5.68 9.82 6.317 9.82 7.906ZM15 9.6C15 12.309 12.809 14.5 10.1 14.5L10.835 13.275M1 5.4C1 2.691 3.191 0.5 5.9 0.5L5.165 1.725" stroke="#0F1425" stroke-linecap="round" stroke-linejoin="round"></path>
                                                                                </svg>
                                                                            </i> Convert to Deal</a>
                                                                    </li>  -->
                                                                    <li>
                                                                        <a href="#"><i>
                                                                                <svg width="14" height="15" viewBox="0 0 14 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                                    <path d="M13.1775 11.3481C13.3307 11.1973 13.4167 10.9928 13.4167 10.7795V9.96911C13.406 9.32943 13.1479 8.71787 12.695 8.25911M0.822692 11.3481C0.669537 11.1973 0.583496 10.9928 0.583496 10.7795V9.96911C0.594213 9.32943 0.852326 8.71787 1.30521 8.25911M8.64621 7.50033C8.20629 7.92393 7.61543 8.16112 7.00011 8.16112C6.3848 8.16112 5.79393 7.92393 5.35402 7.50033C4.70492 7.52903 4.09137 7.80042 3.63849 8.25918C3.18561 8.71793 2.9275 9.3295 2.91678 9.96917V10.7796C2.91678 10.9928 3.00282 11.1973 3.15598 11.3481C3.30913 11.4989 3.51685 11.5837 3.73345 11.5837H10.2668C10.4834 11.5837 10.6911 11.4989 10.8442 11.3481C10.9974 11.1973 11.0834 10.9928 11.0834 10.7796V9.96917C11.0727 9.3295 10.8146 8.71793 10.3617 8.25918C9.90885 7.80042 9.29531 7.52903 8.64621 7.50033ZM11.9584 6.33366C12.1905 6.33366 12.4131 6.24147 12.5772 6.07738C12.7413 5.91328 12.8334 5.69072 12.8334 5.45866C12.8334 5.22659 12.7413 5.00403 12.5772 4.83994C12.4131 4.67585 12.1905 4.58366 11.9584 4.58366C11.7264 4.58366 11.5038 4.67585 11.3397 4.83994C11.1756 5.00403 11.0834 5.22659 11.0834 5.45866C11.0834 5.69072 11.1756 5.91328 11.3397 6.07738C11.5038 6.24147 11.7264 6.33366 11.9584 6.33366ZM7.00011 8.08366C7.61895 8.08366 8.21244 7.83783 8.65003 7.40024C9.08761 6.96266 9.33345 6.36916 9.33345 5.75033C9.33345 5.13149 9.08761 4.53799 8.65003 4.10041C8.21244 3.66282 7.61895 3.41699 7.00011 3.41699C6.38127 3.41699 5.78778 3.66282 5.3502 4.10041C4.91261 4.53799 4.66678 5.13149 4.66678 5.75033C4.66678 6.36916 4.91261 6.96266 5.3502 7.40024C5.78778 7.83783 6.38127 8.08366 7.00011 8.08366ZM2.04178 6.33366C1.80972 6.33366 1.58716 6.24147 1.42306 6.07738C1.25897 5.91328 1.16678 5.69072 1.16678 5.45866C1.16678 5.22659 1.25897 5.00403 1.42306 4.83994C1.58716 4.67585 1.80972 4.58366 2.04178 4.58366C2.27384 4.58366 2.4964 4.67585 2.6605 4.83994C2.82459 5.00403 2.91678 5.22659 2.91678 5.45866C2.91678 5.69072 2.82459 5.91328 2.6605 6.07738C2.4964 6.24147 2.27384 6.33366 2.04178 6.33366Z" stroke="black" stroke-linecap="round" stroke-linejoin="round"></path>
                                                                                </svg>
                                                                            </i>Add to Contacts</a>
                                                                    </li>
                                                                    <li>
                                                                        <a href="#"><i>
                                                                                <svg width="14" height="15" viewBox="0 0 14 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                                    <path d="M5.83333 5.75033L7.58333 4.87533M5.83333 9.25033L7.58333 10.417M12.0167 11.467C12.0167 11.5977 12.0003 11.7242 11.9677 11.8467C11.9309 12.0101 11.8656 12.1693 11.7798 12.3082C11.4981 12.7818 10.9795 13.1003 10.3833 13.1003C9.96275 13.1003 9.583 12.9411 9.29716 12.6797C9.17466 12.5736 9.06849 12.447 8.98683 12.3082C8.83574 12.0632 8.75 11.7732 8.75 11.467C8.75 11.026 8.92559 10.6218 9.21142 10.3278C9.5095 10.0215 9.926 9.83366 10.3833 9.83366C10.8652 9.83366 11.3021 10.0419 11.5961 10.3767C11.8574 10.6667 12.0167 11.0505 12.0167 11.467ZM12.0167 3.30033C12.0167 3.43099 12.0003 3.55757 11.9677 3.68007C11.9309 3.84341 11.8656 4.00266 11.7798 4.14149C11.4981 4.61516 10.9795 4.93366 10.3833 4.93366C9.96275 4.93366 9.583 4.7744 9.29716 4.51306C9.17466 4.4069 9.06849 4.28032 8.98683 4.14149C8.83574 3.89649 8.75 3.60658 8.75 3.30033C8.75 2.85933 8.92559 2.45508 9.21142 2.16108C9.5095 1.85483 9.926 1.66699 10.3833 1.66699C10.8652 1.66699 11.3021 1.87525 11.5961 2.21008C11.8574 2.5 12.0167 2.88383 12.0167 3.30033ZM5.01667 7.38366C5.01667 7.51433 5.00033 7.64091 4.96767 7.76341C4.93092 7.92674 4.86559 8.08599 4.77984 8.22482C4.49809 8.69849 3.9795 9.01699 3.38333 9.01699C2.96275 9.01699 2.583 8.85773 2.29717 8.5964C2.17467 8.49023 2.06849 8.36366 1.98683 8.22482C1.83574 7.97982 1.75 7.68991 1.75 7.38366C1.75 6.94266 1.92559 6.53842 2.21142 6.24442C2.5095 5.93817 2.926 5.75033 3.38333 5.75033C3.86517 5.75033 4.30208 5.95858 4.59608 6.29342C4.85742 6.58333 5.01667 6.96716 5.01667 7.38366Z" stroke="#0F1425" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
                                                                                </svg>
                                                                            </i> Share </a>
                                                                    </li>
                                                                    <li>
                                                                        <a href="#"><i>
                                                                                <svg width="14" height="15" viewBox="0 0 14 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                                    <path d="M5.57657 11.0003V8.08366M6.9999 9.54199H4.08324M4.66657 1.66699V3.41699M9.33324 1.66699V3.41699M9.2224 2.49533C11.1707 2.56533 12.1566 3.28283 12.2149 6.02449L12.2907 9.62366C12.3374 12.027 11.7832 13.2345 8.86657 13.2987L5.36657 13.3687C2.4499 13.427 1.84324 12.237 1.79657 9.83949L1.7149 6.23449C1.65657 3.49283 2.61907 2.73449 4.55574 2.58866L9.2224 2.49533Z" stroke="#0F1425" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
                                                                                </svg>
                                                                            </i>Add Meeting</a>
                                                                    </li>
                                                                    <li>
                                                                        <a href="#"><i>
                                                                                <svg width="14" height="15" viewBox="0 0 14 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                                    <path d="M5.43083 9.07533L6.30583 9.95033L8.63917 7.61699M9.33333 2.84533C11.2758 2.95033 12.25 3.66783 12.25 6.33366V9.83366C12.25 12.167 11.6667 13.3337 8.75 13.3337H5.25C2.33333 13.3337 1.75 12.167 1.75 9.83366V6.33366C1.75 3.67366 2.72417 2.95033 4.66667 2.84533M5.83333 4.00033H8.16667C9.33333 4.00033 9.33333 3.41699 9.33333 2.83366C9.33333 1.66699 8.75 1.66699 8.16667 1.66699H5.83333C5.25 1.66699 4.66667 1.66699 4.66667 2.83366C4.66667 4.00033 5.25 4.00033 5.83333 4.00033Z" stroke="#0F1425" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
                                                                                </svg>
                                                                            </i>Add Task</a>
                                                                    </li>
                                                                    <li class="delete <#if userDetails.authorities?seq_contains('${moduleId}_delete')><#else>d-none</#if>">
                                                                        <a href="#"><i><img src="/images/trash.svg" alt="trash" class="mCS_img_loaded"></i>Delete</a>
                                                                    </li>
                                                                </ul>
                                                            </div>
                                                        </li>
                                                    </ul>
                                                </div>
                                                <#--  <div class="dote-list">
                                                    <ul>
                                                        <li><a href="#"><i><img src="/images/callicon.svg" alt="call" /></i></a> <span
                                                                class="vector-tootip">
                                                                Make Call</span></li>
                                                        <li><a href="#"><i><img src="/images/mailicon.svg" alt="sms" /></i></a> <span
                                                                class="vector-tootip">
                                                                Send Mail</span></li>
                                                        <li><a href="#"><i><img src="/images/editicon.svg" alt=""></i></a>
                                                            <span class="vector-tootip"> Edit Lead </span>
                                                        </li>
                                                    </ul>
                                                </div>  -->
                                                <div class="idwraptag">
                                                    <#--  <span class="idtag">8369</span>  -->
                                                    <#if usedFields[0].label == "Tags">
                                                        <#assign fieldCount = fieldCount+1>
                                                        <#if module.tags?size != 0 >
                                                            <#list tags as tag>
                                                                <#if module.tags[0] == tag.id>
                                                                    <span class="cardtag" style="background-color:${tag.color}; color:black;">
                                                                        ${tag.label}
                                                                    </span>
                                                                    <#if module.tags?size !=0 && module.tags?size !=1 >
                                                                        <div class="tag-tool">
                                                                            <a href="javascript:void(0);"><i class="zc-icon-63"></i>${module.tags?size - 1}</a>
                                                                            <ul class="vector-tootip">
                                                                                <#list module.tags as tagId>
                                                                                    <#if tagId?index !=0 >
                                                                                        <#list tags as tag>
                                                                                            <#if tagId == tag.id>
                                                                                                <li><span class="zc-red-badge" style="background-color:${tag.color}; color:black;">${tag.label}</span></li>
                                                                                            </#if>
                                                                                        </#list>
                                                                                    </#if>
                                                                                </#list>
                                                                            </ul>
                                                                        </div>
                                                                    </#if>
                                                                </#if>
                                                            </#list>
                                                        </#if>
                                                    </#if>
                                                </div>
                                            </div>
                                            <h2>
                                                <a href="/module/${moduleId?c}/${module.id}#associationsTab" style="display: inline-block; width: 180px; height: 20px; cursor: pointer;">
                                                    <@fieldDisplay usedFields fieldCount module />
                                                </a>
                                            </h2>
                                            <p>
                                                <@fieldDisplay usedFields fieldCount module />
                                                <#if fieldCount<usedFields?size>
                                                    <#assign fieldValue=getFieldValue(usedFields[fieldCount],module)>
                                                    <#assign fieldValue = changeDateFormat(fieldValue, usedFields[fieldCount])>
                                                    <#assign fieldCount = fieldCount+1>
                                                    <#if fieldCount<usedFields?size>
                                                        <span class="dote-vector"></span>
                                                    </#if>
                                                    ${fieldValue}
                                                </#if>
                                            </p>
                                        </div>
                                        <div class="vectorcardcard">
                                            <span>
                                                <@fieldDisplay usedFields fieldCount module />
                                            </span>
                                            <span class=" vectorright">
                                                <@fieldDisplay usedFields fieldCount module />
                                            </span>
                                        </div>
                                        <div class="vectorcardcard newcardfootadd">
                                            <span><span>
                                            <@fieldDisplay usedFields fieldCount module />
                                            </span></span>
                                        </div>
                                        <div class="lead-select zc-checkboxwrap" >
                                            <div class="md-checkbox">
                                                <input id="${module.id}" type="checkbox" class="trigger" data-trigger="checkbox_per_3">
                                                <label for="${module.id}">&nbsp;</label>
                                            </div>
                                        </div>
                                    </div>
                                </#if>
                            </#list>
                            <#if modules?size == 0>
                                <span>No <#list modulesList as module><#if module.id == moduleId>${module.label}</#if></#list> in this stage</span>
                            </#if>
                        </div>
                    </div>
                </div>
            </#list>
        </div>
    </#if>
</div>
<script>
    var viewType="funnel";
    var totalPages = 1;
    var orgId = ${orgId?c};
    var userId = ${userId?c};
</script>

<#macro fieldDisplay usedFields fieldCount module>
    <#if fieldCount < usedFields?size>
        <#if (fieldCount==3 && usedFields[fieldCount].label == "Assigned To") || (fieldCount==4 && usedFields[fieldCount].label == "Assigned To" && usedFields[0].label == "Tags")>
            <@showInitials usedFields fieldCount users module />
        </#if>
        <#assign fieldValue = getFieldValue(usedFields[fieldCount],module)>
        <#assign fieldValue = changeDateFormat(fieldValue, usedFields[fieldCount])>
        <#assign fieldCount = fieldCount+1>
        <#--  <#if usedFields[fieldCount].fieldConf.type=="multi_select">
            ${usedFields[fieldCount].label}
            <#else>  -->
            ${fieldValue}
        <#--  </#if>  -->
    </#if>
</#macro>
<#function getFieldValue field lead>
    <#local fieldLabel = field.label>
    <#if fieldLabel=="ID">
        <#return lead.id>
    </#if>
    <#if fieldLabel=="Created At">
        <#return lead.createdAt?date>
    </#if>
    <#if fieldLabel=="Updated At">
        <#return lead.updatedAt?date>
    </#if>
    <#if fieldLabel=="Assigned At">
        <#return lead.assignedAt?date>
    </#if>
    <#if fieldLabel=="Created By">
        <#list users as key,value>
            <#if lead.createdBy==key>
                <#return value?trim>
            </#if>
        </#list>
        <#return lead.createdBy>
    </#if>
    <#if fieldLabel=="Updated By">
        <#list users as key,value>
            <#if lead.updatedBy==key>
                <#return value?trim>
            </#if>
        </#list>
    </#if>
    <#if fieldLabel=="Assigned To">
        <#list users as key,value>
            <#if lead.assignedTo==key>
                <#return value?trim>
            </#if>
        </#list>
    </#if>
    <#assign fieldType = (field.fieldConf.type)!"single_line">
    <#assign virtualIdentifier=field.virtualIdentifier>
    <#local keyToFindInData=field.virtualIdentifier>
    <#if fieldType=="mobile">
        <#if lead.data[keyToFindInData]??><#assign numResult = lead.data[keyToFindInData]> <#else> <#assign numResult = ""></#if>
        <#return numResult>
    <#elseif fieldType=="checkbox">
        <#if lead.data[keyToFindInData]??><#assign boolResult = lead.data[keyToFindInData]?string('Yes', 'No')> <#else> <#assign boolResult = ""></#if>
        <#return boolResult>
        <#elseif fieldType=="multi_select">
            <#if lead.data[keyToFindInData]??>
                <#return lead.data[keyToFindInData]?size + " " +  fieldLabel>
                <#else>
                    <#return 0 + " " +fieldLabel>
            </#if>
    </#if>
    <#return lead.data[keyToFindInData]!" ">
</#function>
<#--  <#function changeDateFormat fieldValue field>
    <#if !fieldValue??>
        <#return "">
    </#if>
    <#if (field.fieldConf.type)!"" == "date">
        <#return fieldValue?date>
        <#elseif (field.fieldConf.type)!"" == "date_time">
            <#return fieldValue?datetime("yyyy-MM-dd'T'HH:mm:ss.SSS'Z'")>
        <#else>
            <#return fieldValue>
    </#if>
</#function>  -->
<#function changeDateFormat fieldValue field>
    <#assign fieldType = (field.fieldConf.type)!"">
    <#if field.isSystemDefined!false == true>
        <#if (field.label!"") == "Assigned At" || (field.label!"") == "Created At" || (field.label!"") == "Updated At">
            <#if fieldValue?has_content>
                <#return fieldValue?date?string("dd MMM yyyy")>
            </#if>
        </#if>
        <#return fieldValue!"">
    </#if>
    
    <#if fieldType == "date">
        <#if fieldValue?has_content && (fieldValue?trim != "") && (fieldValue?trim != " ")>
            <#return fieldValue?datetime("yyyy-MM-dd'T'HH:mm:ss.SSS'Z'")?date?string("dd MMM yyyy")>
        </#if>
    <#elseif fieldType == "date_time">
        <#if fieldValue?has_content>
            <#return fieldValue?date>
        </#if>
    </#if>
    <#return fieldValue!"">
</#function>
<#macro showInitials usedFields fieldCount usersMap module>
    <#if (usedFields[fieldCount].label!"") == "Assigned To">
        <span class="mail-vector vd-vector">
            <#list usersMap as key, value>
                <#if (module.assignedTo!"")?string == key?string>
                    <#assign userName = (value!"")?trim>
                    <#if !userName?has_content>
                        <#assign userName = "USER">
                    </#if>
                    <#assign lastSpace = userName?last_index_of(' ')>
                    <#if lastSpace == -1>
                        ${userName[0]}
                    <#else>
                        ${userName[0]}${userName[lastSpace + 1]}
                    </#if>
                </#if>
            </#list>
        </span>
    </#if>
</#macro>

<#assign lastPage = ((totalModules!0) / 10)?ceiling>
<script>
    pageObj = {
        currentPage: 1,
        eventLabel: 'pageChangedEventDefaultView',
    };
    let MAX_PAGE = ${lastPage};
</script>