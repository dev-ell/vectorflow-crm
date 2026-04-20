<#setting time_zone="Asia/Kolkata">
    <#list timelineDatetoEntryMap?keys as key>
        <li class="datetimeline">
            <div class="timecircle timecircleactive">&nbsp;</div>
            <#assign aa="today" />
            <div class="timelinetext">
                <span class="timehead">${(.now?string("dd MMM, yyyy") == key)?then('TODAY', key)}</span>
            </div>
        </li>
        <#list timelineDatetoEntryMap[key] as activity>
            <#if activity.type=='field'>
                <li class="entry" data-filter="field">
                    <span class="timedate">${activity.createdAt?string("hh:mm a")}</span>
                    <div class="timecircle">&nbsp;</div>
                    <div class="fileuploaded">
                        <figure>
                            <img src="/images/toggle-off.svg" alt="upload01.svg">
                        </figure>
                        <div class="timedetails">
                            <#if (activity.newValue!'')?is_sequence?c=='true'>
                                <span>${getFieldLabel(activity.fieldId)} field added by <b>${getUserName(activity.createdBy)}</b></span>
                                <#else>
                                    <span>${getFieldLabel(activity.fieldId)} field ${activity.operationType?lower_case} by <b>${getUserName(activity.createdBy)}</b></span>
                            </#if>
                            <#if (activity.newValue!'')?is_sequence?c=='true'>
                                <#list activity.newValue as value>
                                    <p>${getTransformedValue(activity.fieldId, value)}</p>
                                    <span>haha<span>
                                </#list>
                                <#else>
                                    <p>${(((activity.oldValue!'')?is_sequence)?c == 'false')?then((activity.oldValue??)?then(getTransformedValue(activity.fieldId,activity.oldValue),''), '')} ${(activity.operationType != 'UPDATED')?then("","to")}
                                        ${(((activity.newValue!'')?is_sequence)?c == 'false')?then((activity.newValue??)?then(getTransformedValue(activity.fieldId,activity.newValue),''), '')}</p>
                            </#if>
                        </div>
                    </div>
                </li>
            </#if>

            <#if activity.type=='state'>
                <li class="entry" data-filter="state">
                    <span class="timedate">${activity.createdAt?string("hh:mm a")}</span>
                    <div class="timecircle">&nbsp;</div>
                    <div class="fileuploaded">
                        <figure>
                            <img src="/images/recovery-convert1.svg" alt="recovery-convert1">
                        </figure>
                        <div class="timedetails">
                            <span>Stage Moved by <b>${getUserName(activity.createdBy)}</b></span>
                            <#if activity.operationType=='ADDED'>
                                <p> to ${getStateName(activity.newValue!'')}</p>
                                <#else>
                                    <p>${getStateName(activity.oldValue!'')} to ${getStateName(activity.newValue!'')}</p>
                            </#if>
                        </div>
                    </div>
                </li>
            </#if>

            <#if activity.type=='assignedTo'>
                <li class="entry" data-filter="assignedTo">
                    <span class="timedate">${activity.createdAt?string("hh:mm a")}</span>
                    <div class="timecircle">&nbsp;</div>
                    <div class="fileuploaded">
                        <figure>
                            <img src="/images/Assignee.svg" alt="assignee">
                        </figure>
                        <div class="timedetails">
                            <span>Assignee changed by <b>${getUserName(activity.createdBy)}</b></span>
                            <#if activity.operationType=='ADDED'>
                                <p> to ${getUserName(activity.newValue!'')}</p>
                                <#else>
                                    <p>${getUserName(activity.oldValue!'')} to ${getUserName(activity.newValue!'')}</p>
                            </#if>
                        </div>
                    </div>
                </li>
            </#if>

            <#--This needs to be implemnted, also update text message for conversion -->
            <#if activity.type=='conversion'>
                <li class="entry" data-filter="conversion">
                    <span class="timedate">${activity.createdAt?string("hh:mm a")}</span>
                    <div class="timecircle">&nbsp;</div>
                    <div class="fileuploaded">
                        <figure>
                            <img src="/images/Conversion.svg" alt="conversion">
                        </figure>
                        <div class="timedetails">
                            <span>Stage Moved by <b>${getUserName(activity.createdBy)}</b></span>
                            <p>${getStateName(activity.oldValue!null)} to  ${getStateName(activity.newValue!null)}</p>
                        </div>
                    </div>
                </li>
            </#if>

            <#if activity.type=='tag'>
                <li class="entry" data-filter="tag">
                    <span class="timedate">${activity.createdAt?string("hh:mm a")}</span>
                    <div class="timecircle">&nbsp;</div>
                    <div class="fileuploaded">
                        <figure>
                            <img src="/images/tag.svg" alt="tag">
                        </figure>
                        <div class="timedetails">
                            <#if activity.newValue?has_content>
                            <span> ${(activity.newValue?has_content)?then(activity.newValue?size, 0)} tags ${activity.operationType?lower_case} by <b>${getUserName(activity.createdBy)}</b></span>
                                <#list activity.newValue as tag>
                                    <p>${getTagLabel(tag)}</p>
                                </#list>
                            </#if>
                        </div>
                    </div>
                </li>
            </#if>

        </#list>
    </#list>

    <#function getStateName stateId>
        <#if stateId?string==''>
            <#return ''>
        </#if>
        <#list workflowStates as key,value>
            <#if stateId==key>
                <#return value>
            </#if>
        </#list>
    </#function>

    <#function getUserName userId>
        <#list usersMap as key,value>
            <#if userId==key>
                <#return value>
            </#if>
        </#list>
    </#function>

    <#function getTagLabel tagId>
        <#list tagIdToLabelMap as key,value>
            <#if tagId==key>
                <#return value>
            </#if>
        </#list>
    </#function>

    <#function getFieldLabel fieldId>
        <#list fields as field>
            <#if fieldId==field.id>
                <#return field.label>
            </#if>
        </#list>
    </#function>

    <#function getTransformedValue fieldId value>
        <#list fields as field>
            <#if fieldId==field.id>
                <#if (field.fieldConf.type =="date_time" && value??)>
                    <#return getTransformedDateTime(value)>
                </#if>

                <#if (field.fieldConf.type =="date" && value??)>
                    <#return getTransformedDate(value)>
                </#if>
                    <#return (value?c)>
            </#if>
        </#list>
    </#function>

<#function getTransformedDateTime(value)>
    <#attempt>
        <#return ((value?datetime("yyyy-MM-dd'T'HH:mm:ss"))?string("yyyy/MM/dd HH:mm:ss"))>
    <#recover>
        <#return ((value?datetime("yyyy/MM/dd"))?string("yyyy/MM/dd HH:mm:ss"))>
    </#recover>
</#function>


<#function getTransformedDate(value)>
    <#attempt>
        <#return ((value?datetime("yyyy-MM-dd'T'HH:mm:ss"))?string("yyyy/MM/dd"))>
    <#recover>
        <#return ((value?datetime("yyyy/MM/dd"))?string("yyyy/MM/dd"))>
    </#recover>
</#function>