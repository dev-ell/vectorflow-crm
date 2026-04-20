
<div class="main-inner crmleadfunnel">
    <div class="zc-index-listtable">
        <div class="zc-table-outer">
            <div class="zc-table-box default-view-table displayrelative">
                <div class="displaycoloumnbox displaypopclk">
                    <a href="javascript:void(0);" class="zc-btn zc-btn-primary">
                        <i><svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M6 12H18M12 18V6" stroke="#292D32" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                            </svg>
                        </i>
                        <span> Add Column </span>
                    </a>
                </div>
                <div class="zc-tablewrap zc-thround ">
                    <table id="leads-list-table" class="hovertable" data-total-documents="${totalModules}">
                        <thead>
                            <tr>
                                <th class="tablecheck">
                                    <div class="zc-checkboxwrap">
                                        <div class="md-checkbox">
                                            <input id="headerCheckBox" class="select-all-leads" type="checkbox" class="trigger"
                                                data-trigger="checkbox_per_3">
                                            <label for="headerCheckBox">&nbsp;</label>
                                        </div>
                                    </div>
                                </th>
                                <th data-field-label="id">
                                    ID
                                </th>
                                <#list fieldsToShowToUser as field>
                                    <th data-field-label="${field.label}">
                                        ${field.label}
                                    </th>
                                </#list>
                                <th>
                                    &nbsp;
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                        <#list modules as lead>
                            <tr data-id="${lead.id}">
                                <td class="tablecheck">
                                    <div class="lead-select zc-checkboxwrap">
                                        <div class="md-checkbox">
                                            <input id="${lead.id}" type="checkbox" class="trigger"
                                                data-trigger="checkbox_per_3">
                                            <label for="${lead.id}">&nbsp;</label>
                                        </div>
                                    </div>
                                </td>
                                <td>
                                    <div class="leadiner hrefvalue" >
                                        <span class="tdname lead-id" data-id = '${lead.id}'>#${lead.id}</span>
                                    </div>
                                </td>
                                <#list fieldsToShowToUser as field>
                                    <td>
                                        <span class="tdname">
                                        <#assign fieldValue=getFieldValue(field,lead)>
                                        <#assign fieldValue = changeDateFormat(fieldValue, field)>
                                        <#--  ${fieldValue}  -->
                                            <#if !fieldValue?has_content>
                                                -
                                                <#elseif field.fieldConf.type=="date">
                                                    ${fieldValue}
                                                <#elseif field.fieldConf.type=="multi_select">
                                                    <#assign x = field.virtualIdentifier >
                                                    <#if lead.data[x]??>
                                                        <#list lead.data[x] as element>
                                                            ${element}<#sep>, </#sep>
                                                        </#list>
                                                    </#if>
                                                <#else>
                                                <#if !fieldValue?is_sequence>
                                                    ${fieldValue}
                                                </#if>
                                            </#if>
                                        </span>
                                    </td>
                                </#list>
                                <td class="zc-actiontd">
                                    <div class="dropdownsubmenu">
                                        <a href="javascript:void(0)" class="zc-action-dots">
                                            <i><img src="/images/threedot.svg" alt="icon"></i>
                                        </a>
                                        <div class="btnsubmenu">
                                            <ul>
                                                <#--  <li>
                                                    <a href="#" class="<#if userDetails.authorities?seq_contains('${moduleId}_convert')><#else>d-none</#if>"><i>
                                                            <svg width="16" height="15" viewBox="0 0 16 15" fill="none"
                                                                xmlns="http://www.w3.org/2000/svg">
                                                                <path
                                                                    d="M9.82 7.906V9.817C9.82 11.413 9.183 12.05 7.587 12.05H5.683C4.094 12.05 3.45 11.413 3.45 9.817V7.906C3.45 6.317 4.087 5.68 5.683 5.68H7.594C9.183 5.68 9.82 6.317 9.82 7.906ZM9.82 7.906V9.32H10.317C11.913 9.32 12.55 8.683 12.55 7.087V5.176C12.55 3.587 11.913 2.95 10.324 2.95H8.413C6.817 2.95 6.18 3.58 6.18 5.176V5.68H7.587C9.183 5.68 9.82 6.317 9.82 7.906ZM15 9.6C15 12.309 12.809 14.5 10.1 14.5L10.835 13.275M1 5.4C1 2.691 3.191 0.5 5.9 0.5L5.165 1.725"
                                                                    stroke="#0F1425" stroke-linecap="round" stroke-linejoin="round">
                                                                </path>
                                                            </svg>
                                                        </i> Convert to Deal</a>
                                                </li>  -->
                                                <li>
                                                    <a href="#"><i>
                                                            <svg width="14" height="15" viewBox="0 0 14 15" fill="none"
                                                                xmlns="http://www.w3.org/2000/svg">
                                                                <path
                                                                    d="M13.1775 11.3481C13.3307 11.1973 13.4167 10.9928 13.4167 10.7795V9.96911C13.406 9.32943 13.1479 8.71787 12.695 8.25911M0.822692 11.3481C0.669537 11.1973 0.583496 10.9928 0.583496 10.7795V9.96911C0.594213 9.32943 0.852326 8.71787 1.30521 8.25911M8.64621 7.50033C8.20629 7.92393 7.61543 8.16112 7.00011 8.16112C6.3848 8.16112 5.79393 7.92393 5.35402 7.50033C4.70492 7.52903 4.09137 7.80042 3.63849 8.25918C3.18561 8.71793 2.9275 9.3295 2.91678 9.96917V10.7796C2.91678 10.9928 3.00282 11.1973 3.15598 11.3481C3.30913 11.4989 3.51685 11.5837 3.73345 11.5837H10.2668C10.4834 11.5837 10.6911 11.4989 10.8442 11.3481C10.9974 11.1973 11.0834 10.9928 11.0834 10.7796V9.96917C11.0727 9.3295 10.8146 8.71793 10.3617 8.25918C9.90885 7.80042 9.29531 7.52903 8.64621 7.50033ZM11.9584 6.33366C12.1905 6.33366 12.4131 6.24147 12.5772 6.07738C12.7413 5.91328 12.8334 5.69072 12.8334 5.45866C12.8334 5.22659 12.7413 5.00403 12.5772 4.83994C12.4131 4.67585 12.1905 4.58366 11.9584 4.58366C11.7264 4.58366 11.5038 4.67585 11.3397 4.83994C11.1756 5.00403 11.0834 5.22659 11.0834 5.45866C11.0834 5.69072 11.1756 5.91328 11.3397 6.07738C11.5038 6.24147 11.7264 6.33366 11.9584 6.33366ZM7.00011 8.08366C7.61895 8.08366 8.21244 7.83783 8.65003 7.40024C9.08761 6.96266 9.33345 6.36916 9.33345 5.75033C9.33345 5.13149 9.08761 4.53799 8.65003 4.10041C8.21244 3.66282 7.61895 3.41699 7.00011 3.41699C6.38127 3.41699 5.78778 3.66282 5.3502 4.10041C4.91261 4.53799 4.66678 5.13149 4.66678 5.75033C4.66678 6.36916 4.91261 6.96266 5.3502 7.40024C5.78778 7.83783 6.38127 8.08366 7.00011 8.08366ZM2.04178 6.33366C1.80972 6.33366 1.58716 6.24147 1.42306 6.07738C1.25897 5.91328 1.16678 5.69072 1.16678 5.45866C1.16678 5.22659 1.25897 5.00403 1.42306 4.83994C1.58716 4.67585 1.80972 4.58366 2.04178 4.58366C2.27384 4.58366 2.4964 4.67585 2.6605 4.83994C2.82459 5.00403 2.91678 5.22659 2.91678 5.45866C2.91678 5.69072 2.82459 5.91328 2.6605 6.07738C2.4964 6.24147 2.27384 6.33366 2.04178 6.33366Z"
                                                                    stroke="black" stroke-linecap="round" stroke-linejoin="round">
                                                                </path>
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
                                                <#--  <li>
                                                    <a href="#"><i>
                                                            <svg width="14" height="15" viewBox="0 0 14 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                <path d="M9.0415 3.99935H11.9582M10.4998 5.45768V2.54102M12.8157 11.1918C12.8157 11.4018 12.769 11.6177 12.6698 11.8277C12.5707 12.0377 12.4423 12.236 12.2732 12.4227C11.9873 12.7377 11.6723 12.9652 11.3165 13.111C10.9665 13.2568 10.5873 13.3327 10.179 13.3327C9.584 13.3327 8.94817 13.1927 8.27734 12.9068C7.6065 12.621 6.93567 12.236 6.27067 11.7518C5.59984 11.2618 4.964 10.7193 4.35734 10.1185C3.7565 9.51185 3.214 8.87602 2.72984 8.21102C2.2515 7.54602 1.8665 6.88102 1.5865 6.22185C1.3065 5.55685 1.1665 4.92102 1.1665 4.31435C1.1665 3.91768 1.2365 3.53852 1.3765 3.18852C1.5165 2.83268 1.73817 2.50602 2.04734 2.21435C2.42067 1.84685 2.829 1.66602 3.26067 1.66602C3.424 1.66602 3.58734 1.70102 3.73317 1.77102C3.88484 1.84102 4.019 1.94602 4.124 2.09768L5.47734 4.00518C5.58234 4.15102 5.65817 4.28518 5.71067 4.41352C5.76317 4.53602 5.79234 4.65852 5.79234 4.76935C5.79234 4.90935 5.7515 5.04935 5.66984 5.18352C5.594 5.31768 5.48317 5.45768 5.34317 5.59768L4.89984 6.05852C4.83567 6.12268 4.8065 6.19852 4.8065 6.29185C4.8065 6.33852 4.81234 6.37935 4.824 6.42602C4.8415 6.47268 4.859 6.50768 4.87067 6.54268C4.97567 6.73518 5.1565 6.98602 5.41317 7.28935C5.67567 7.59268 5.95567 7.90185 6.259 8.21102C6.574 8.52018 6.87734 8.80602 7.1865 9.06852C7.48984 9.32518 7.74067 9.50018 7.939 9.60518C7.96817 9.61685 8.00317 9.63435 8.044 9.65185C8.09067 9.66935 8.13734 9.67518 8.18984 9.67518C8.289 9.67518 8.36484 9.64018 8.429 9.57602L8.87234 9.13852C9.01817 8.99268 9.15817 8.88185 9.29234 8.81185C9.4265 8.73018 9.56067 8.68935 9.7065 8.68935C9.81734 8.68935 9.934 8.71268 10.0623 8.76518C10.1907 8.81768 10.3248 8.89352 10.4707 8.99268L12.4015 10.3635C12.5532 10.4685 12.6582 10.591 12.7223 10.7368C12.7807 10.8827 12.8157 11.0285 12.8157 11.1918Z" stroke="#292D32" stroke-linecap="round"></path>
                                                            </svg>
                                                        </i>Add Call</a>
                                                </li>  -->
                                                <li class="delete <#if userDetails.authorities?seq_contains('${moduleId}_delete')><#else>d-none</#if>">
                                                    <a href="#"><i><img src="/images/trash.svg" alt="trash" class="mCS_img_loaded"></i>Delete</a>
                                                </li>
                                            </ul>
                                        </div>
                                    </div>
                                </td>
                            </tr>
                        </#list>
                        </tbody>
                        </table>
                        </div>
                        <#assign minRecords=10>
                        <#assign lastPage= (totalModules/10)?ceiling> <#-- <#assign lastPage=21> -->
                        <#if (lastPage > 0)>
                        <div id="defaultViewPagination" class="pagination pagination-parent ">
                            <ul class="pagination-ul">
                                <!-- back button   -->
                                <li>
                                    <a href="javascript:void(0);" class="prev-btn disable">
                                        <i>
                                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M6.83252 3L1.83252 8L6.83252 13" stroke="#0F1425" stroke-opacity="0.84" stroke-width="1.5" stroke-miterlimit="10"
                                                    stroke-linecap="round" stroke-linejoin="round"></path>
                                                <path d="M14.1675 8H2.16748" stroke="#0F1425" stroke-opacity="0.84" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round"
                                                    stroke-linejoin="round"></path>
                                            </svg>
                                        </i>
                                    </a>
                                </li>
                                <#if lastPage <=7>
                                    <#list 1..lastPage as n>
                                        <li class="nums">
                                            <a class="<#if n==1>active</#if> ">${n}</a>
                                        </li>
                                    </#list>
                                </#if>
                                <#if (lastPage> 7)>
                                    <li class="first ev">
                                        <a class="active "><span>1</span></a>
                                    </li>
                                    <li class="left-dots nums">
                                        <a>2</a>
                                    </li>
                                    <div id="replacePages">
                                        <li class="nums">
                                            <a id="one" data-page="3">3</a>
                                        </li>
                                        <li class="nums">
                                            <a id="two" data-page="3">4</a>
                                        </li>
                                        <li class="nums">
                                            <a id="three" data-page="3">5</a>
                                        </li>
                                    </div>
                                    <li class="right-dots nums">
                                        <a>...</a>
                                    </li>
                                    <li class="last">
                                        <!--  Total number of pages  -->
                                        <a>${lastPage}</a>
                                    </li>
                                </#if>
                                <!-- formard  button   -->
                                <li>
                                    <a href="javascript:void(0);" class="next-btn <#if lastPage==1>disable</#if>">
                                        <i>
                                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M9.16748 3L14.1675 8L9.16748 13" stroke="#0F1425" stroke-opacity="0.84" stroke-width="1.5" stroke-miterlimit="10"
                                                    stroke-linecap="round" stroke-linejoin="round"></path>
                                                <path d="M1.83252 8H13.8325" stroke="#0F1425" stroke-opacity="0.84" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round"
                                                    stroke-linejoin="round"></path>
                                            </svg>

                                        </i>
                                    </a>
                                </li>
                            </ul>
                        </div>
                        </#if>
            </div>
        </div>
    </div>
</div>

<div id="filerPagination">
    <div id="smallerloop" class="d-none">
        <li class="nums">
            <a class=""></a>
        </li>`
    </div>

    <div id="highloop" class="d-none">
        <li class="first ev">
            <a class="active "><span>1</span></a>
        </li>
        <li class="left-dots nums">
            <a>2</a>
        </li>
        <div id="replacePages">
            <li class="nums">
                <a id="one" data-page="3">3</a>
            </li>
            <li class="nums">
                <a id="two" data-page="3">4</a>
            </li>
            <li class="nums">
                <a id="three" data-page="3">5</a>
            </li>
        </div>
        <li class="right-dots nums">
            <a>...</a>
        </li>
        <li class="last">
            <!--  Total number of pages  -->
            <a id="changePage"></a>
        </li>
    </div>

    <div id="elemFilter" class="pagination d-none pagination-parent">
        <ul class="pagination-ul">
            <!-- back button   -->
            <li>
                <a href="javascript:void(0);" class="prev-btn disable">
                    <i>
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M6.83252 3L1.83252 8L6.83252 13" stroke="#0F1425" stroke-opacity="0.84" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round"
                                stroke-linejoin="round"></path>
                            <path d="M14.1675 8H2.16748" stroke="#0F1425" stroke-opacity="0.84" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round"
                                stroke-linejoin="round">
                            </path>
                        </svg>
                    </i>
                </a>
            </li>

            <!-- formard  button   -->
            <li>
                <a href="javascript:void(0);" class="next-btn">
                    <i>
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M9.16748 3L14.1675 8L9.16748 13" stroke="#0F1425" stroke-opacity="0.84" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round"
                                stroke-linejoin="round"></path>
                            <path d="M1.83252 8H13.8325" stroke="#0F1425" stroke-opacity="0.84" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round"
                                stroke-linejoin="round">
                            </path>
                        </svg>
                    </i>
                </a>
            </li>
        </ul>
    </div>
    <script>
        pageObj = {
            currentPage: 1,
            eventLabel: 'pageChangedEventDefaultView',
        };
        MAX_PAGE = ${lastPage};
    </script>`
</div>
<#function getFieldValue field lead>
    <#assign fieldType=field.fieldConf.type>
    <#assign virtualIdentifier=field.virtualIdentifier>
    <#local keyToFindInData=field.virtualIdentifier>
    <#local fieldLabel = field.label>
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
        <#list usersMap as key,value>
            <#if lead.createdBy==key>
                <#return value?trim>
            </#if>
        </#list>
        <#return lead.createdBy>
    </#if>
    <#if fieldLabel=="Updated By">
        <#list usersMap as key,value>
            <#if lead.updatedBy==key>
                <#return value?trim>
            </#if>
        </#list>
    </#if>
    <#if fieldLabel=="Assigned To">
        <#list usersMap as key,value>
            <#if lead.assignedTo==key>
                <#return value?trim>
            </#if>
        </#list>
    </#if>
    <#if fieldType=="mobile">
        <#if lead.data[keyToFindInData]??><#assign numResult = lead.data[keyToFindInData]> <#else> <#assign numResult = ""></#if>
        <#return numResult?c>
    <#elseif fieldType=="checkbox">
        <#if lead.data[keyToFindInData]??><#assign boolResult = lead.data[keyToFindInData]?string('Yes', 'No')> <#else> <#assign boolResult = 'No'></#if>
        <#return boolResult>
    </#if>
    <#return lead.data[keyToFindInData]!"">
</#function>
<#function changeDateFormat fieldValue field>
    <#if field.fieldConf.type=="date" && fieldValue!="">
        <#return fieldValue?datetime("yyyy-MM-dd'T'HH:mm:ss.SSSXXX")?date?string("dd MMM yyyy")>
        <#elseif  field.fieldConf.type=="date_time" && fieldValue!="">
            <#return fieldValue?datetime("yyyy-MM-dd'T'HH:mm:ss.SSSXXX")?date>
        <#else>
            <#return fieldValue>
    </#if>
</#function>
<script>
    var viewType="default";
    <#--  var moduleType =  "${moduleType}";  -->
</script>

<script>
    pageObj = {
        currentPage: 1,
        eventLabel: 'pageChangedEventDefaultView',
    };
    let MAX_PAGE = ${lastPage?c};
</script>
<#--  <script type="text/javascript" src="/js/crm/leadsModule/CLMCustomPagination.js"></script>  -->
