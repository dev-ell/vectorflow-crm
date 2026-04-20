<#include "/main.ftl">
    <@mainFrame title="imports logs">
        <main class="wrapper-outer crm-main-wrapper zc-responsive-pages">
            <div class="main-inner zc-leadtable zc-main-inner importlogs">
                <div class="zc-pipelinetop">
                    <div class="zc-pipeline">
                        <div class="pipeline-left">
                            <div class="pipeline-title">
                                <a href="javascript:void(0)" class="backbtn"><i class="zc-icon-22"></i></a>
                                <h2 id="jobId" data-job-id="${documentImportJob.id}">${documentImportJob.fileName}</h2>
                            </div>

                        </div>
                    </div>
                    <div class="zctabs">
                        <ul>
                            <li class="active all-logs">
                                <a href="javascript:void(0)">All Logs <span>${documentImportJob.getTotalDocuments()}</span>
                                </a>
                            </li>
                            <li class="error-logs">
                                <a href="javascript:void(0)">Errored Logs <span>${documentImportJob.getTotalFailedDocuments()}</span>
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
                <div class="zctabcontent">
                    <div class="zc-table-outer">
                        <div class="zc-table-box importnospace">
                            <div class="zc-table-top import-tabletop">
                                <div class="zc-tbleft">
                                    <span>${documentImportJob.totalSuccessDocuments} of ${documentImportJob.getTotalDocuments()} records imported successfully.</span>
                                </div>
                                <div class="zc-tbright">
                                    <div class="importedsuccessfully d-flex align-items-center">
                                        <span>Download Errored Rows </span>
                                        <#if documentImportJob.failedDocsFileUrl??>
                                            <a href="${documentImportJob.failedDocsFileUrl}" class="zc-btn zc-btn-border">
                                                <i>
                                                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path d="M4.86426 7.75195L7.99983 10.8875L11.1354 7.75195" stroke="#0F1425" stroke-linecap="round" stroke-linejoin="round">
                                                        </path>
                                                        <path d="M8 10.8889V2.52734" stroke="#0F1425" stroke-linecap="round" stroke-linejoin="round"></path>
                                                        <path d="M1.729 12.9805C5.7948 14.3392 10.2055 14.3392 14.2713 12.9805" stroke="#0F1425" stroke-linecap="round"
                                                            stroke-linejoin="round"></path>
                                                    </svg>
                                                </i>
                                                Download</a>
                                        </#if>
                                    </div>
                                </div>
                            </div>
                            <div class="zc-tablewrap">
                                <table class="hovertable">
                                    <thead>
                                        <tr>
                                            <th>Row No.

                                            </th>
                                            <th>Message</th>
                                            <th>Status</th>

                                        </tr>
                                    </thead>
                                    <tbody id="rowsTbody">
                                    <#list documentImportRecords as record>
                                        <tr>
                                            <td><span class="tdname">${record.rowId}</span></td>
                                            <#if record.documentId??>
                                                <td><span class="tdname">Lead <a style="display:inline"href="/module/${record.moduleDTO.moduleId}/${record.documentId}">${record.documentId}</a> Successfully imported</span></td>
                                            <#else>
                                                    <#list record.errorMessage as error>
                                                        <td><span class="tdname">${error}</span></td>
                                                    </#list>
                                            </#if>
                                            <#if record.errorMessage?size==0>
                                                <td><span class="zc-green-badge">Success</span></td>
                                                <#else>
                                                    <td><span class="zc-red-badge">Failed</span></td>
                                            </#if>
                                        </tr>
                                    </#list>
                                    </tbody>
                                </table>
                            </div>
                            <#assign minRecords=10>
                            <#assign lastPage=(recordsCount/minRecords)?ceiling>
                             <div class="pagination">
                                 <ul class="pagination-ul">
                                     <!-- back button   -->
                                     <li>
                                         <a href="javascript:void(0);" class="prev-btn disable">
                                             <i>
                                                 <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                     <path d="M6.83252 3L1.83252 8L6.83252 13" stroke="#0F1425" stroke-opacity="0.84" stroke-width="1.5" stroke-miterlimit="10"
                                                         stroke-linecap="round" stroke-linejoin="round"></path>
                                                     <path d="M14.1675 8H2.16748" stroke="#0F1425" stroke-opacity="0.84" stroke-width="1.5" stroke-miterlimit="10"
                                                         stroke-linecap="round" stroke-linejoin="round"></path>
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
                                         <a href="javascript:void(0);" class="next-btn">
                                             <i>
                                                 <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                     <path d="M9.16748 3L14.1675 8L9.16748 13" stroke="#0F1425" stroke-opacity="0.84" stroke-width="1.5" stroke-miterlimit="10"
                                                         stroke-linecap="round" stroke-linejoin="round"></path>
                                                     <path d="M1.83252 8H13.8325" stroke="#0F1425" stroke-opacity="0.84" stroke-width="1.5" stroke-miterlimit="10"
                                                         stroke-linecap="round" stroke-linejoin="round"></path>
                                                 </svg>

                                             </i>
                                         </a>
                                     </li>
                                 </ul>
                             </div>
                        </div>
                    </div>

                </div>
            </div>
        </main>
    </@mainFrame>
    <script>
        let pageObj = {
            currentPage: 1,
            eventLabel: 'pageChangedEventImportHistoryLogs'
        };
        let MAX_PAGE = ${lastPage};
    </script>
    <script type="text/javascript" src="/js/crm/leadsModule/importHistoryLogs.js"></script>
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