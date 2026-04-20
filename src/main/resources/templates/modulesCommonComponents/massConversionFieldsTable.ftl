<div class="zctabcontent">
  <div class="zc-table-outer">
    <div class="zc-table-box importnospace">
      <div class="zc-tablewrap">
        <table class="hovertable conversionmaptable massconverttable">
          <thead>
            <tr class="throw-conversion">
              <#list targetModuleFields as field>
                <#if field.fieldConf.type == "pick_list" || field.fieldConf.type == "multi_select" || field.fieldConf.type == "checkbox">
                  <th header-field-id="${field.id?c}">${field.label}</th>
                  <#else>
                  <#assign isArray=field.fieldConf.isMultipleEntriesAllowed()>
                      <#if (isArray?c)=='true'>
                        <#list 1..field.fieldConf.maxEntriesAllowed as entry>
                          <th header-field-id="${field.id?c}">${field.label}</th>
                        </#list>
                        <#else>
                        <th header-field-id="${field.id?c}">${field.label}</th>
                      </#if>
                </#if>
              </#list>
            </tr>
          </thead>
          <tbody>
            <#list documents as doc>
              <tr class="tdrow-conversion" data-document-id="${doc.id}">
                <#list targetModuleFields as field>
                    <#if field.fieldConf.type == "pick_list" || field.fieldConf.type == "multi_select" || field.fieldConf.type == "checkbox">
                      <#if field.fieldConf.type == "pick_list">
                              <@singleSelectDiv field doc />
                            <#elseif field.fieldConf.type == "multi_select">
                              <@multiSelectDiv field doc />
                            <#elseif field.fieldConf.type == "checkbox">
                              <@checkboxInputDiv field doc />
                      </#if>
                      <#else>
                      <#assign isArray=field.fieldConf.isMultipleEntriesAllowed()>
                          <#if (isArray?c)=='true'>
                            <#list 1..field.fieldConf.maxEntriesAllowed as entry>
                              <#if field.fieldConf.type=="single_line" ||
                                    field.fieldConf.type=="multi_line" ||
                                    field.fieldConf.type=="email" ||
                                    field.fieldConf.type=="mobile" ||
                                    field.fieldConf.type=="url" ||
                                    field.fieldConf.type=="number" ||
                                    field.fieldConf.type=="integer" ||
                                    field.fieldConf.type=="decimal" ||
                                    field.fieldConf.type=="percent" ||
                                    field.fieldConf.type=="currency">
                                    <@textInputBox field doc entry?index/>
                                    <#elseif field.fieldConf.type =="date">
                                      <@dateInputBox field doc entry?index/>
                                    <#elseif field.fieldConf.type == "date_time">
                                      <@dateTimeInputBox field doc entry?index/>
                                    <#elseif field.fieldConf.type == "file_upload">
                                      <@fileUploadDiv field doc entry?index/>
                              </#if>
                            </#list>
                            <#else>
                              <#if field.fieldConf.type=="single_line" ||
                                    field.fieldConf.type=="multi_line" ||
                                    field.fieldConf.type=="email" ||
                                    field.fieldConf.type=="mobile" ||
                                    field.fieldConf.type=="url" ||
                                    field.fieldConf.type=="number" ||
                                    field.fieldConf.type=="integer" ||
                                    field.fieldConf.type=="decimal" ||
                                    field.fieldConf.type=="percent" ||
                                    field.fieldConf.type=="currency">
                                    <@textInputBox field doc "-1"/>
                                    <#elseif field.fieldConf.type =="date">
                                      <@dateInputBox field doc "-1"/>
                                    <#elseif field.fieldConf.type == "date_time">
                                      <@dateTimeInputBox field doc "-1"/>
                                    <#elseif field.fieldConf.type == "file_upload">
                                      <@fileUploadDiv field doc "-1"/>
                              </#if>
                          </#if>
                    </#if>
                </#list>
              </tr>
            </#list>
          </tbody>
        </table>
      </div>
      <div class="zc-btn-group d-flex align-items-center">
        <a href="javascript:void(0);" class="zc-btn zc-btn-border cancel-btn">Cancel</a>
        <button type="button" class="zc-btn zc-btn-primary save-btn convert-multiple-docs" id = "convert-multiple-docs"> Convert</button>
      </div>
    </div>
  </div>
</div>
<#macro errorBlock>
    <span class="error-text d-none">Invalid value</span>
</#macro>
<#macro textInputBox field doc index>
  <td data-virtual-identifier=${field.virtualIdentifier} data-field-type=${field.fieldConf.type} data-id='${field.id?c}' data-array-field-index="${index}">
    <div class="form-group upper-group not-mid field-div-check" data-virtual-identifier=${field.virtualIdentifier} data-field-type=${field.fieldConf.type} data-id='${field.id?c}' data-array-field-index="${index}">
      <#assign isArray=field.fieldConf.isMultipleEntriesAllowed()>
      <#if (isArray?c)=='true'>
        <#if targetToSourceFieldVirtualIdentifierMap[field.virtualIdentifier]??>
            <#assign fieldValueArray=(doc.data[targetToSourceFieldVirtualIdentifierMap[field.virtualIdentifier]]!'')>
            <#else>
                <#assign fieldValueArray=''>
        </#if>
        <#if (fieldValueArray?is_sequence)?c=='true'>
            <input class="form-control" type="text" value='${getValueAtIndexInArray(index,fieldValueArray)}'>
            <@errorBlock />
          <#else>
            <#if (fieldValueArray?is_sequence)?c=='false'>
              <input class="form-control" type="text" value='${fieldValueArray}'>
              <@errorBlock />
            </#if>
        </#if>
        <#--  <input class="form-control" type="text" value='${fieldValue!""}'>  -->
        <#else>
          <input class="form-control" type="text" value='${doc.data[targetToSourceFieldVirtualIdentifierMap[field.virtualIdentifier]!""]!""}'>
          <@errorBlock />
      </#if>
    </div>
  </td>
</#macro>
<#macro fileUploadDiv field doc index>
  <td data-virtual-identifier=${field.virtualIdentifier} data-field-type=${field.fieldConf.type} data-id='${field.id?c}' data-array-field-index="${index}">
    <div class="form-group upper-group not-mid field-div-check" data-virtual-identifier=${field.virtualIdentifier} data-field-type=${field.fieldConf.type} data-id='${field.id?c}' data-array-field-index="${index}">
      <input type="file"  class="file-upload-input-new-lead" disabled>
      <@errorBlock />
    </div>
  </td>
</#macro>
<#macro checkboxInputDiv field doc>
  <td data-virtual-identifier=${field.virtualIdentifier} data-field-type=${field.fieldConf.type} data-id='${field.id?c}'>
    <div class="md-checkbox field-div-check" data-virtual-identifier=${field.virtualIdentifier} data-field-type=${field.fieldConf.type} data-id='${field.id?c}' style="margin-top: 0px; margin-bottom: 0px;">
      <#if targetToSourceFieldVirtualIdentifierMap[field.virtualIdentifier]??>
        <#assign fieldValue=(doc.data[targetToSourceFieldVirtualIdentifierMap[field.virtualIdentifier]]!'')>
        <#else>
          <#assign fieldValue=''>
      </#if>
        <input id="mandate-field-${field.id?c}-${doc.id}" type="checkbox" <#if fieldValue?c=="true">checked</#if>>
        <@errorBlock />
        <label for="mandate-field-${field.id?c}-${doc.id}">${field.label}</label>
    </div>
  </td>
</#macro>
<#macro dateInputBox field doc index>
  <td data-virtual-identifier=${field.virtualIdentifier} data-field-type=${field.fieldConf.type} data-id='${field.id?c}' data-array-field-index="${index}">
    <div class="form-group upper-group not-mid field-div-check" data-virtual-identifier=${field.virtualIdentifier} data-field-type=${field.fieldConf.type} data-id='${field.id?c}' data-array-field-index="${index}">
      <#assign isArray=field.fieldConf.isMultipleEntriesAllowed()>
      <#if (isArray?c)=='true'>
        <#if targetToSourceFieldVirtualIdentifierMap[field.virtualIdentifier]??>
            <#assign fieldValueArray=(doc.data[targetToSourceFieldVirtualIdentifierMap[field.virtualIdentifier]]!'')>
            <#else>
                <#assign fieldValueArray=''>
        </#if>
        <#if (fieldValueArray?is_sequence)?c=='true'>
            <input name="date" autocomplete="off" class="form-control" type="text" value='${getValueAtIndexInArray(index,fieldValueArray)}'>
            <@errorBlock />
          <#else>
            <#if (fieldValueArray?is_sequence)?c=='false'>
              <input name="date" autocomplete="off" class="form-control" type="text" value='${fieldValueArray}'>
              <@errorBlock />
            </#if>
        </#if>
        <#--  <input class="form-control" type="text" value='${fieldValue!""}'>  -->
        <#else>
          <input name="date" autocomplete="off" class="form-control" type="text" value='${doc.data[targetToSourceFieldVirtualIdentifierMap[field.virtualIdentifier]!""]!""}'>
          <@errorBlock />
      </#if>
    </div>
  </td>
</#macro>
<#macro dateTimeInputBox field doc index>
  <td data-virtual-identifier=${field.virtualIdentifier} data-field-type=${field.fieldConf.type} data-id='${field.id?c}' data-array-field-index="${index}">
    <div class="form-group upper-group not-mid field-div-check" data-virtual-identifier=${field.virtualIdentifier} data-field-type=${field.fieldConf.type} data-id='${field.id?c}' data-array-field-index="${index}">
      <#assign isArray=field.fieldConf.isMultipleEntriesAllowed()>
      <#if (isArray?c)=='true'>
        <#if targetToSourceFieldVirtualIdentifierMap[field.virtualIdentifier]??>
            <#assign fieldValueArray=(doc.data[targetToSourceFieldVirtualIdentifierMap[field.virtualIdentifier]]!'')>
            <#else>
                <#assign fieldValueArray=''>
        </#if>
        <#if (fieldValueArray?is_sequence)?c=='true'>
            <input name="datetimes" autocomplete="off" class="form-control" type="text" value='${getValueAtIndexInArray(index,fieldValueArray)}'>
            <@errorBlock />
          <#else>
            <#if (fieldValueArray?is_sequence)?c=='false'>
              <input name="datetimes" autocomplete="off" class="form-control" type="text" value='${fieldValueArray}'>
              <@errorBlock />
            </#if>
        </#if>
        <#--  <input class="form-control" type="text" value='${fieldValue!""}'>  -->
        <#else>
          <input name="datetimes" autocomplete="off" class="form-control" type="text" value='${doc.data[targetToSourceFieldVirtualIdentifierMap[field.virtualIdentifier]!""]!""}'>
          <@errorBlock />
      </#if>
    </div>
  </td>
</#macro>
<#macro singleSelectDiv field doc>
  <td data-virtual-identifier=${field.virtualIdentifier} data-field-type=${field.fieldConf.type} data-id='${field.id?c}'>
      <div class="form-group upper-group not-mid zc-customselect field-div-check" data-virtual-identifier=${field.virtualIdentifier} data-field-type=${field.fieldConf.type} data-id='${field.id?c}' >
        <select class="custom-new-select-3">
          <#assign selected=doc.data[targetToSourceFieldVirtualIdentifierMap[field.virtualIdentifier]!'']!''>
            <#list field.fieldConf.listOfOptions as option>
                <option value="${option}" <#if option==selected> selected</#if>>
                    ${option}
                </option>
            </#list>
        </select>
        <@errorBlock />
      </div>
  </td>
</#macro>
<#macro multiSelectDiv field doc>
  <td data-virtual-identifier=${field.virtualIdentifier} data-field-type=${field.fieldConf.type} data-id='${field.id?c}'>
      <div class="form-group upper-group not-mid zc-customselect field-div-check" data-virtual-identifier=${field.virtualIdentifier} data-field-type=${field.fieldConf.type} data-id='${field.id?c}' >
        <select class="custom-new-select-3" multiple>
            <#list field.fieldConf.listOfOptions as option>
                <#if doc.data[targetToSourceFieldVirtualIdentifierMap[field.virtualIdentifier]!'']?? && doc.data[targetToSourceFieldVirtualIdentifierMap[field.virtualIdentifier]]?is_sequence>
                    <option value='${option}' <#if doc.data[targetToSourceFieldVirtualIdentifierMap[field.virtualIdentifier]]?seq_contains(option)>selected
                </#if> >
                ${option}
                </option>
                <#else>
                    <option value='${option}' <#if option==doc.data[targetToSourceFieldVirtualIdentifierMap[field.virtualIdentifier]!'']!"select">selected</#if> >
                        ${option}
                    </option>
                    </#if>
            </#list>
        </select>
        <@errorBlock />
      </div>
  </td>
</#macro>
<#function getValueAtIndexInArray index array>
  <#list array as item>
    <#if item?index == index>
      <#return item>
    </#if>
  </#list>
  <#return "">
</#function>