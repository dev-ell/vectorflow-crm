<#include "/main.ftl">
    <@mainFrame title="imports">
        <main class="wrapper-outer crm-main-wrapper zc-responsive-pages">
            <div class="main-inner zc-leadtable zc-main-inner import-history">
                <div class="zc-pipelinetop">
                    <div class="zc-pipeline">
                        <div class="pipeline-left">
                            <div class="pipeline-title">
                                <h2>Import History</h2>
                            </div>

                        </div>
                        <div class="pipeline-right d-none">
                            <div class="zc-multiactisearch">

                                <div class="dote-icon sorting">
                                    <ul class="drop-wrap">
                                        <li class="profile_wrap dropdownsubmenu">
                                            <a href="javascript:void(0);" class="zc-btn zc-btn-border zcright-arrow">
                                                <i class="zc-icon-24 arrow-top"></i>
                                                Sort
                                                <i class="zc-icon-21 arrow"></i>
                                            </a>
                                            <div class="btnsubmenu sort-wrap">

                                                <ul>

                                                    <li>
                                                        <div class="zc-SumoSelect">
                                                            <div class="form-group">
                                                                <div class="SumoSelect" tabindex="0"><select class="custom-new-select SumoUnder" tabindex="-1">
                                                                        <option value="Import">Import Label</option>
                                                                        <option value="Modified">Last Modified By</option>
                                                                        <option value="Status">Import Status</option>
                                                                    </select>
                                                                    <p class="CaptionCont SelectBox search" title=" Import Label"><span> Import
                                                                            Label</span><label><i></i></label><input type="text" class="search-txt" value=""
                                                                            placeholder="Type here."></p>
                                                                    <div class="optWrapper">
                                                                        <ul class="options mCustomScrollbar _mCS_1 mCS_no_scrollbar">
                                                                            <div id="mCSB_1" class="mCustomScrollBox mCS-light mCSB_vertical mCSB_inside" style="max-height: 0px;"
                                                                                tabindex="0">
                                                                                <div id="mCSB_1_container" class="mCSB_container mCS_y_hidden mCS_no_scrollbar_y"
                                                                                    style="position:relative; top:0; left:0;" dir="ltr">
                                                                                    <li class="opt selected"><label>Import Label</label></li>
                                                                                    <li class="opt"><label>Last Modified By</label></li>
                                                                                    <li class="opt"><label>Import Status</label></li>
                                                                                </div>
                                                                                <div id="mCSB_1_scrollbar_vertical"
                                                                                    class="mCSB_scrollTools mCSB_1_scrollbar mCS-light mCSB_scrollTools_vertical"
                                                                                    style="display: none;"><a href="#" class="mCSB_buttonUp"></a>
                                                                                    <div class="mCSB_draggerContainer">
                                                                                        <div id="mCSB_1_dragger_vertical" class="mCSB_dragger"
                                                                                            style="position: absolute; min-height: 30px; top: 0px;">
                                                                                            <div class="mCSB_dragger_bar" style="line-height: 30px;"></div>
                                                                                        </div>
                                                                                        <div class="mCSB_draggerRail"></div>
                                                                                    </div><a href="#" class="mCSB_buttonDown"></a>
                                                                                </div>
                                                                            </div>
                                                                        </ul>
                                                                        <p class="no-match"></p>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <a class="sales-all zc-btn zc-btn-border" href="javascript:void(0);">
                                                            <i><img src="images/arrow.svg" alt="arrow.svg"></i>
                                                        </a>
                                                    </li>

                                                </ul>
                                            </div>
                                        </li>
                                    </ul>
                                </div>
                                <div class="multiactionbtn ">
                                    <a href="javascript:void(0);" class="addleadclk"> <i><img src="images/import-lead.svg" alt="add"></i>Import Leads</a>
                                    <div class="dropdownbtns dote-icon dote-import  dropdownsubmenu">
                                        <a href="javascript:void(0);">
                                            <img src="images/arrow_down.svg" alt="">
                                        </a>
                                        <div class="btnsubmenu btnsetting">
                                            <ul>
                                                <li>
                                                    <a href="javascript:void(0);" class="bulkimportleadsclick"><i>

                                                            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                <path
                                                                    d="M9.2574 6.91289C8.65409 7.50291 7.84377 7.83328 6.9999 7.83328C6.15604 7.83328 5.34571 7.50291 4.7424 6.91289C3.8522 6.95287 3.01077 7.33089 2.38968 7.96987C1.76858 8.60885 1.4146 9.46067 1.3999 10.3516V11.4804C1.3999 11.7774 1.5179 12.0623 1.72794 12.2724C1.93798 12.4824 2.22286 12.6004 2.5199 12.6004H11.4799C11.7769 12.6004 12.0618 12.4824 12.2719 12.2724C12.4819 12.0623 12.5999 11.7774 12.5999 11.4804V10.3516C12.5852 9.46067 12.2312 8.60885 11.6101 7.96987C10.989 7.33089 10.1476 6.95287 9.2574 6.91289Z"
                                                                    stroke="#0F1425" stroke-opacity="0.84" stroke-linecap="round" stroke-linejoin="round"></path>
                                                                <path
                                                                    d="M6.9999 7.84039C7.8539 7.84039 8.67292 7.50114 9.27679 6.89727C9.88065 6.29341 10.2199 5.47439 10.2199 4.62039C10.2199 3.76639 9.88065 2.94737 9.27679 2.34351C8.67292 1.73964 7.8539 1.40039 6.9999 1.40039C6.14591 1.40039 5.32689 1.73964 4.72302 2.34351C4.11915 2.94737 3.7799 3.76639 3.7799 4.62039C3.7799 5.47439 4.11915 6.29341 4.72302 6.89727C5.32689 7.50114 6.14591 7.84039 6.9999 7.84039Z"
                                                                    stroke="#0F1425" stroke-opacity="0.84" stroke-linecap="round" stroke-linejoin="round"></path>
                                                            </svg>

                                                        </i>Import Leads</a>
                                                </li>
                                                <li>
                                                    <a href="javascript:void(0);" class="bulkimportleadsclick"><i>

                                                            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                <path
                                                                    d="M13.1775 10.8481C13.3307 10.6973 13.4167 10.4928 13.4167 10.2795V9.46911C13.406 8.82943 13.1479 8.21787 12.695 7.75911M0.822692 10.8481C0.669537 10.6973 0.583496 10.4928 0.583496 10.2795V9.46911C0.594213 8.82943 0.852326 8.21787 1.30521 7.75911M8.64621 7.00033C8.20629 7.42393 7.61543 7.66112 7.00011 7.66112C6.3848 7.66112 5.79393 7.42393 5.35402 7.00033C4.70492 7.02903 4.09137 7.30042 3.63849 7.75918C3.18561 8.21793 2.9275 8.8295 2.91678 9.46917V10.2796C2.91678 10.4928 3.00282 10.6973 3.15598 10.8481C3.30913 10.9989 3.51685 11.0837 3.73345 11.0837H10.2668C10.4834 11.0837 10.6911 10.9989 10.8442 10.8481C10.9974 10.6973 11.0834 10.4928 11.0834 10.2796V9.46917C11.0727 8.8295 10.8146 8.21793 10.3617 7.75918C9.90885 7.30042 9.29531 7.02903 8.64621 7.00033ZM11.9584 5.83366C12.1905 5.83366 12.4131 5.74147 12.5772 5.57738C12.7413 5.41328 12.8334 5.19072 12.8334 4.95866C12.8334 4.72659 12.7413 4.50403 12.5772 4.33994C12.4131 4.17585 12.1905 4.08366 11.9584 4.08366C11.7264 4.08366 11.5038 4.17585 11.3397 4.33994C11.1756 4.50403 11.0834 4.72659 11.0834 4.95866C11.0834 5.19072 11.1756 5.41328 11.3397 5.57738C11.5038 5.74147 11.7264 5.83366 11.9584 5.83366ZM7.00011 7.58366C7.61895 7.58366 8.21244 7.33783 8.65003 6.90024C9.08761 6.46266 9.33345 5.86916 9.33345 5.25033C9.33345 4.63149 9.08761 4.03799 8.65003 3.60041C8.21244 3.16282 7.61895 2.91699 7.00011 2.91699C6.38127 2.91699 5.78778 3.16282 5.3502 3.60041C4.91261 4.03799 4.66678 4.63149 4.66678 5.25033C4.66678 5.86916 4.91261 6.46266 5.3502 6.90024C5.78778 7.33783 6.38127 7.58366 7.00011 7.58366ZM2.04178 5.83366C1.80972 5.83366 1.58716 5.74147 1.42306 5.57738C1.25897 5.41328 1.16678 5.19072 1.16678 4.95866C1.16678 4.72659 1.25897 4.50403 1.42306 4.33994C1.58716 4.17585 1.80972 4.08366 2.04178 4.08366C2.27384 4.08366 2.4964 4.17585 2.6605 4.33994C2.82459 4.50403 2.91678 4.72659 2.91678 4.95866C2.91678 5.19072 2.82459 5.41328 2.6605 5.57738C2.4964 5.74147 2.27384 5.83366 2.04178 5.83366Z"
                                                                    stroke="#0F1425" stroke-opacity="0.84" stroke-linecap="round" stroke-linejoin="round"></path>
                                                            </svg>

                                                        </i>Import Contacts</a>
                                                </li>
                                                <li>
                                                    <a href="javascript:void(0);" class="bulkimportleadsclick">
                                                        <i>

                                                            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                <path
                                                                    d="M4.66675 4.08366H7.00008M7.00008 4.08366H9.33341M7.00008 4.08366C7.3309 4.24907 7.90092 4.80846 7.92015 5.83366M7.92015 5.83366C7.92352 6.01362 7.90992 6.20794 7.87508 6.41699C7.75266 7.15152 6.70841 7.87533 5.25008 7.87533L7.58341 10.5003M7.92015 5.83366H4.66675M7.92015 5.83366H9.33341M12.8334 7.00033C12.8334 10.222 10.2217 12.8337 7.00008 12.8337C3.77842 12.8337 1.16675 10.222 1.16675 7.00033C1.16675 3.77866 3.77842 1.16699 7.00008 1.16699C10.2217 1.16699 12.8334 3.77866 12.8334 7.00033Z"
                                                                    stroke="#0F1425" stroke-opacity="0.84" stroke-linecap="round" stroke-linejoin="round"></path>
                                                            </svg>

                                                        </i>Import Deals</a>
                                                </li>
                                                <li>
                                                    <a href="javascript:void(0);" class="bulkimportleadsclick"><i>

                                                            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                <path
                                                                    d="M9.33334 9.71864C9.33334 8.66864 8.28918 7.81701 7.00001 7.81701C5.71084 7.81701 4.66668 8.66864 4.66668 9.71864M12.2967 5.00535V8.99533C12.2967 9.64866 11.9467 10.2553 11.3808 10.5878L7.91584 12.5887C7.35001 12.9153 6.65001 12.9153 6.07834 12.5887L2.61334 10.5878C2.04751 10.2612 1.69751 9.65449 1.69751 8.99533V5.00535C1.69751 4.35201 2.04751 3.74532 2.61334 3.41282L6.07834 1.41199C6.64418 1.08533 7.34418 1.08533 7.91584 1.41199L11.3808 3.41282C11.9467 3.74532 12.2967 4.34618 12.2967 5.00535ZM8.35918 5.05782C8.35918 5.80846 7.75066 6.41699 7.00001 6.41699C6.24936 6.41699 5.64084 5.80846 5.64084 5.05782C5.64084 4.30717 6.24936 3.69867 7.00001 3.69867C7.75066 3.69867 8.35918 4.30717 8.35918 5.05782Z"
                                                                    stroke="#0F1425" stroke-opacity="0.84" stroke-linecap="round" stroke-linejoin="round"></path>
                                                            </svg>

                                                        </i>Import Users</a>
                                                </li>

                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="recentimportwrap">
                    <h2>Recent Import</h2>
                    <#if documentImportJobs?size !=0>
                    <ul>
                        <li>
                            <div class="recentlinewrap">
                                <div class="recenttext">
                                    <span>${documentImportJobs[0].fileName}</span>
                                </div>
                                <#assign totalCount = documentImportJobs[0].totalDocuments>
                                <#assign successCount = documentImportJobs[0].totalSuccessDocuments>
                                <#assign failedCount = documentImportJobs[0].totalFailedDocuments>
                                <div class="percentagebar progress-bar">
                                    <#attempt>
                                    <div class="percentageline" data-size="${((successCount+failedCount)/totalCount)*100}" style="width: 0%;"><span class="percent">0</span> </div>
                                        <#recover>
                                    <div class="percentageline" data-size="0" style="width: 0%;"><span class="percent">0</span> </div>
                                    </#attempt>
                                </div>
                            </div>
                        </li>
                        <li>
                            <div class="recentlinewrap">
                                <div class="recenttext">
                                    <span>Successful</span>
                                </div>
                                <div class="recordswrap">
                                    <span class="nullvalue d-none">--</span>
                                    <span class="datavalue">${documentImportJobs[0].totalSuccessDocuments}</span>
                                </div>
                            </div>
                        </li>
                        <li>
                            <div class="recentlinewrap">
                                <div class="recenttext">
                                    <span>Failed</span>
                                </div>
                                <div class="recordswrap">
                                    <span class="nullvalue d-none">--</span>
                                    <span class="datavalue datared">${documentImportJobs[0].totalFailedDocuments}</span>
                                </div>
                            </div>
                        </li>
                    </ul>
                    </#if>
                </div>
                <div class="zc-table-outer">
                    <div class="zc-table-box">
                        <div class="zc-table-top import-tabletop">
                            <h2>Previous Imports</h2>
                        </div>
                        <div class="zc-tablewrap">
                            <table class="hovertable">
                                <thead>
                                    <tr>
                                        <th class="importtootip">File name
                                            <div class="vectortooltiphover">
                                                <a href="javascript:void(0)" class="zc-hover-icon">
                                                    <i>
                                                        <img src="images/info-circle.svg" alt="info-circle.svg">
                                                    </i>
                                                </a>
                                                <span class="vector-tootip">Use this label to filter out records processed during the
                                                    particular import</span>
                                            </div>
                                        </th>
                                        <th>Module</th>
                                        <th>Total Imported</th>
                                        <th>Successful</th>
                                        <th>Failed</th>
                                        <th>Last Modified By</th>
                                        <th>Status</th>
                                        <th>&nbsp;</th>
                                    </tr>
                                </thead>
                                <tbody id="importHistoryTbody">
                                <#list documentImportJobs as job>
                                    <tr class="clonetablenew">
                                        <td><span class="tdname"><a href="/import-history/${job.id}/records">${job.fileName}</a></span><span class="zc-defaulttag d-none">New</span></td>
                                        <td><span class="tdname">${getModuleLabel(job.moduleId)!''}</span></td>
                                        <td><span class="tdname">${job.totalDocuments}</span></td>
                                        <td><span class="tdname">${job.totalSuccessDocuments}</span></td>
                                        <td><span class="tdname tderrored">${job.totalFailedDocuments}</span></td>

                                        <td class="zc-nameimg">
                                            <div class="leadiner">
                                                <figure class="navybluedate">${getNameLetters(getUserName(job.createdBy))}</figure>
                                                <div class="leadname">
                                                    <h3>${getUserName(job.createdBy)!''} - <span>${(job.createdAt?datetime)!''}</span></h3>
                                                </div>
                                            </div>
                                        </td>
                                         <#if job.status != 'FAILED'>
                                            <td><span class="zc-green-badge">${job.status}</span></td>
                                             <#else>
                                            <td><span class="zc-red-badge">${job.status}</span></td>
                                         </#if>
                                         <#--  <td><span class="zc-green-badge">${job.status}</span></td>  -->
                                        <td class="zc-actiontd centertext">
                                            <div class="actionouter vectortooltiphover">
                                                <a href="${job.fileUrl}" class="zc-action-dots">
                                                    <i>
                                                        <svg width="20" height="18" viewBox="0 0 20 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                            <path d="M5.625 7.79024L10 12.1652L14.375 7.79024M10 12.1667V0.5" stroke="#0F1425" stroke-opacity="0.55"
                                                                stroke-linecap="round" stroke-linejoin="round"></path>
                                                            <path d="M1.25 15.085C6.92292 16.9808 13.0771 16.9808 18.75 15.085" stroke="#0F1425" stroke-opacity="0.55"
                                                                stroke-linecap="round" stroke-linejoin="round"></path>
                                                        </svg>
                                                    </i>
                                                </a>
                                                <span class="vector-tootip">Download</span>
                                            </div>
                                        </td>
                                    </tr>
                                </#list>
                                </tbody>
                            </table>
                        </div>
                        <#assign minRecords = 10>
                        <#assign lastPage=(jobsCount/minRecords)?ceiling> 
                        <#--  <#assign lastPage=21>  -->
                        <div class="pagination">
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
                                <#if lastPage <= 7>
                                <#list 1..lastPage as n>
                                <li class="nums">
                                    <a class="<#if n==1>active</#if> ">${n}</a>
                                </li>
                                </#list>
                                </#if>
                                <#if (lastPage > 7)>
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
                        </div>
                </div>
            </div>
        </main>
    </@mainFrame>
    <script>
        let pageObj = {
            currentPage: 1,
            eventLabel:'pageChangedEventImportHistory'
        };
        let MAX_PAGE = ${lastPage};
    </script>
    <script type="text/javascript" src="/js/crm/leadsModule/importHistory.js"></script>
    <script type="text/javascript" src="/js/crm/leadsModule/CLMCustomPagination.js"></script>

<#function getUserName userId>
    <#list usersMap as key,value>
        <#if userId==key>
            <#return value>
        </#if>
    </#list>
</#function>

<#function getModuleLabel moduleId>
    <#list modulesList as module>
        <#if moduleId==module.id>
            <#return module.label>
        </#if>
    </#list>
</#function>

<#function getNameLetters name>
    <#if (name!'USER')?last_index_of(' ') == -1>
        <#return (name!' USER')[0]>
    <#else>
        <#return (name!'USER')[0] + (name!'USER')[(name!'USER')?last_index_of(' ')+1]>
    </#if>
</#function>