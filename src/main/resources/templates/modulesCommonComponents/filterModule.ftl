<div id="FilterModel" class="zc-right-fixed-model zc-popup-outer">
    <form action="#">
        <div class="zc-popup-sidebar zc-sm-sidebar">
            <div class="zc-popup-top">
                <div class="zc-popup-title">
                    <h2>Filters</h2>
                </div>
                <div class="zc-popup-close">
                    <a href="javascript:void(0);" class="zc-close"><i class="zc-icon-03"></i></a>
                </div>
            </div>
            <div class="zc-popup-form">
                <div class="filters-info">
                    <h2><#list modulesList![] as module><#if module.id == moduleId>${module.label}</#if></#list> Information</h2>
                    <ul>
                        <#list systemDefinedFields!{} as virtualIdentifier, field>
                            <li class="filter-checkbox">
                                <div class="zc-checkboxwrap">
                                    <div class="md-checkbox">
                                        <input id="checkbox-${virtualIdentifier}" type="checkbox" class="trigger checkbox-trigger"
                                            data-trigger="checkbox_per_${virtualIdentifier}">
                                        <label value="${field!virtualIdentifier}" class = "field-name" for="checkbox-${virtualIdentifier}">
                                            ${field}
                                        </label>
                                    </div>
                                </div>
                                <div class="checkbox-Period" id="checkbox_per_${virtualIdentifier}">
                                    <div class="zc-SumoSelect">
                                        <span class="periodtag">Operator</span>
                                        <div class="form-group">
                                            <#if field=="assignedTo" || field=="createdBy" || field=="updatedBy">
                                                <select class="custom-new-select operationType">
                                                    <#list standardOperator as operator>
                                                        <option value="${operator}">${replaceUnderscore(operator)}</option>
                                                    </#list>
                                                </select>
                                                <#elseif field=="tags">
                                                    <select class="custom-new-select operationType">
                                                        <option value="EQUALS">CONTAINS</option>
                                                        <option value="DOES_NOT_EQUALS">NOT CONTAINS</option>
                                                    </select>
                                                <#elseif field=="id">
                                                    <select class="custom-new-select operationType">
                                                        <option value="EQUALS">EQUALS</option>
                                                        <option value="DOES_NOT_EQUALS">DOES NOT EQUALS</option>
                                                    </select>
                                                <#else>
                                                    <select class="custom-new-select operationType">
                                                        <option value="LESS_THAN_EQUALS">BEFORE</option>
                                                        <option value="GREATER_THAN_EQUALS">AFTER</option>
                                                    </select>
                                            </#if>
                                        </div>
                                    </div>
                                    <div class="zc-SumoSelect sumoselect-period">
                                        <span class="periodtag">Value</span>
                                        <div class="form-group">
                                            <#if field=="assignedTo" || field=="createdBy" || field=="updatedBy">
                                                <select class="custom-new-select filterValue">
                                                    <#list users as key, value>
                                                        <option value=${key?c}>${value}</option>
                                                    </#list>
                                                </select>
                                                <#elseif field=="assignedAt" || field=="createdAt" || field =="updatedAt">
                                                    <input class="zc-form-date filterValue" type="date">
                                                <#elseif field=="id">
                                                    <input class="zc-form-date filterValue" type="text">
                                                <#else>
                                                    <select class="custom-new-select filterValue">
                                                        <#list tags as tag>
                                                            <option value=${tag.id?c}>${tag.label}</option>
                                                        </#list>
                                                    </select>
                                            </#if>
                                        </div>
                                    </div>
                                </div>
                            </li>
                        </#list>
                        <#list fields as field>
                                <li class="filter-checkbox">
                                    <#assign fieldDataType = getFieldDataType(field)>
                                    <div class="zc-checkboxwrap">
                                        <div class="md-checkbox">
                                            <input id="checkbox-${field.id?c}" type="checkbox" class="trigger checkbox-trigger"
                                                data-trigger="checkbox_per_${field.id?c}">
                                            <label value="${field.queryIdentifier!field.virtualIdentifier}" class = "field-name" for="checkbox-${field.id?c}">
                                                ${field.label}
                                            </label>
                                        </div>
                                    </div>
                                    <div class="checkbox-Period" id="checkbox_per_${field.id?c}">
                                        <div class="zc-SumoSelect">
                                            <span class="periodtag">Operator</span>
                                            <div class="form-group">
                                                <#if field.label=="Assigned To" || field.label=="Created By" || field.label=="Updated By">
                                                    <select class="custom-new-select operationType">
                                                        <#list standardOperator as operator>
                                                            <option value="${operator}">${replaceUnderscore(operator)}</option>
                                                        </#list>
                                                    </select>
                                                    <#elseif field.label=="Tags">
                                                        <select class="custom-new-select operationType">
                                                            <option value="EQUALS">CONTAINS</option>
                                                            <option value="DOES_NOT_EQUALS">NOT CONTAINS</option>
                                                        </select>
                                                    <#else>
                                                        <select class="custom-new-select operationType">
                                                            <#if fieldDataType == "boolean" || fieldDataType == "number" ||fieldDataType == "string" || fieldDataType == "date">
                                                                <#if fieldDataType != "date">
                                                                    <#list standardOperator as operator>
                                                                        <option value="${operator}">${replaceUnderscore(operator)}</option>
                                                                    </#list>
                                                                </#if>
                                                                <#if fieldDataType != "boolean" && fieldDataType != "date">
                                                                    <#list getOperators(fieldDataType) as operator>
                                                                        <option value="${operator}">${replaceUnderscore(operator)}</option>
                                                                    </#list>
                                                                </#if>
                                                                <#if fieldDataType == "date">
                                                                    <option value="LESS_THAN_EQUALS">BEFORE</option>
                                                                    <option value="GREATER_THAN_EQUALS">AFTER</option>
                                                                </#if>
                                                            </#if>
                                                            <#if fieldDataType=="single_select" || fieldDataType == "multi_select">
                                                                <option value="CONTAINS">CONTAINS</option>
                                                                <option value="NOT_CONTAINS">NOT CONTAINS</option>
                                                            </#if>
                                                        </select>
                                                </#if>
                                            </div>
                                        </div>
                                        <div class="zc-SumoSelect sumoselect-period">
                                            <span class="periodtag">Value</span>
                                            <div class="form-group">
                                                <#if (field.isSystemDefined!false) == true>
                                                    <#if field.label=="Assigned To" || field.label=="Created By" || field.label=="Updated By">
                                                        <select class="custom-new-select filterValue">
                                                            <#list users as key, value>
                                                                <option value=${key?c}>${value}</option>
                                                            </#list>
                                                        </select>
                                                        <#elseif field.label=="Assigned At" || field.label=="Created At" || field.label=="Updated At">
                                                            <input class="zc-form-date filterValue" type="date">
                                                        <#else>
                                                            <select class="custom-new-select filterValue">
                                                                <#list tags as tag>
                                                                    <option value=${tag.id?c}>${tag.label}</option>
                                                                </#list>
                                                            </select>
                                                    </#if>
                                                    <#else>
                                                        <#if fieldDataType=="date">
                                                            <input class="zc-form-date filterValue" type="date">
                                                        </#if>
                                                        <#if fieldDataType=="string">
                                                            <input class="zc-form-date filterValue" type="text">
                                                        </#if>
                                                        <#if fieldDataType=="boolean">
                                                            <select class="custom-new-select filterValue">
                                                                <option value="true">TRUE</option>
                                                                <option value="false">FALSE</option>
                                                            </select>
                                                        </#if>
                                                        <#if fieldDataType=="number">
                                                            <input class="zc-form-date filterValue" type="number">
                                                        </#if>
                                                        <#if fieldDataType=="single_select">
                                                            <select class="custom-new-select filterValue">
                                                                <#list (field.fieldConf.listOfOptions)![] as option>
                                                                    <option value="${option}">${option}</option>
                                                                </#list>
                                                            </select>
                                                        </#if>
                                                        <#if fieldDataType=="multi_select">
                                                            <select class="custom-new-select filterValue">
                                                                <#list (field.fieldConf.listOfOptions)![] as option>
                                                                    <option value="${option}">${option}</option>
                                                                </#list>
                                                            </select>
                                                        </#if>
                                                </#if>
                                            </div>
                                        </div>
                                    </div>
                                </li>
                        </#list>
                    </ul>
                </div>
            </div>
            <span class="incorrect-field-values status-hide failure-msg">Invalid field values entered</span>
            <div class="zc-btn-row d-flex align-items-center">
                <a href="javascript:void(0);" class="closepop zc-btn zc-btn-border zc-close">Cancel</a>
                <button type="button" class="zc-btn zc-btn-primary"> Update</button>
            </div>
        </div>
    </form>
    <div class="zc-overlay">&nbsp;</div>
</div>
<#function getFieldDataType field>
    <#local dataTypeOfField="">
    <#assign fieldType=(field.fieldConf.type)!"">
    <#assign virtualIdentifier=(field.virtualIdentifier)!"">
    <#if fieldType=="single_line" || fieldType=="multi_line" || fieldType=="email" || fieldType=="url">
        <#local dataTypeOfField="string">
    <#elseif fieldType=="mobile" || fieldType=="integer" || fieldType=="percent" || fieldType=="decimal" || fieldType=="currency">
        <#local dataTypeOfField="number">
    <#elseif virtualIdentifier=="createdAt" || virtualIdentifier=="AssignedAt" || virtualIdentifier=="UpdatedAt" || fieldType=="date" || fieldType=="date_time">
        <#local dataTypeOfField="date">
    <#elseif fieldType=="checkbox">
        <#local dataTypeOfField="boolean">
    <#elseif fieldType=="pick_list">
        <#local dataTypeOfField="single_select">
    <#elseif fieldType=="multi_select">
        <#local dataTypeOfField="multi_select">
    </#if>
    <#return dataTypeOfField>
</#function>
<#function getOperators attributeType>
    <#if attributeType == 'string'>
    	<#return stringOperator>
    <#else>
    	<#return numericOperator>
    </#if>
</#function>
<#function replaceUnderscore field>
    <#return field?replace("_", " ", "r")>
</#function>