<#include "/main.ftl">
    <@mainFrame title="Leads List">
        <main class="wrapper-outer crm-main-wrapper zc-responsive-pages">
            <div class="main-inner leadinfodtls pipelinespace">
                <#include "/moduleCommonActions/leadDetailsCommon.ftl">
                    <#include "/moduleCommonActions/leadDetails.ftl">
                        <#include "/moduleCommonActions/tabs.ftl">
                            <div class="zctabcontent">
                                <div class="zccontenttop">
                                    <div class="zcactive zc-SumoSelect zc-SumoSelect-icon">
                                        <div class="form-group">
                                            <select class="custom-new-select">
                                                <option value="Select-Something">All Activities</option>
                                                <option value="Task">Task</option>
                                                <option value="Meeting">Meeting</option>
                                                <option value="Call">Call</option>
                                            </select>
                                            <i class="selectfiltericon"><img src="/images/filter01.svg" alt="filter01.svg"></i>
                                        </div>
                                    </div>
                                    <div class="zcbtngroup">
                                        <ul>
                                            <li>
                                                <a href="javascript:void(0);" class="zc-btn zc-btn-border taskclk"><i class="zc-icon-37"></i> Task</a>
                                            </li>
                                            <li>
                                                <a href="javascript:void(0);" class="zc-btn zc-btn-border schedulemeetingclk"><i class="zc-icon-38"></i>
                                                    Metting</a>
                                            </li>
                                            <li>
                                                <a href="javascript:void(0);" class="zc-btn zc-btn-border schedulecallclk"><i class="zc-icon-26"></i> Call</a>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                                <div class="zcactivelist">
                                    <ul>
                                        <li>
                                            <div class="activedata">
                                                <i class="icon_space">
                                                    <img src="/images/clipboard-tick-large.svg" alt="">
                                                </i>
                                                <div class="activetext">
                                                    <div class="zcactivestatus">
                                                        <h2>New Metting</h2>
                                                    </div>
                                                    <p>Today, 04:30 PM to 05:30 PM</p>
                                                    <div class="leadiner">
                                                        <figure class="orangedate">Rk</figure>
                                                        <div class="leadname">
                                                            <h3>Rajendra Kumar</h3>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <ul class="zc-action">
                                                <li class="vectortooltiphover">
                                                    <a href="javascript:void(0);" class="zcgreencheck "><i>
                                                            <svg width="16" height="12" viewBox="0 0 16 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                <path d="M1 6.76928L5.31302 11L15 1" stroke="#0F1425" stroke-opacity="0.66" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                                                            </svg>
                                                        </i>
                                                    </a>
                                                    <span class="vector-tootip">Completed
                                                    </span>
                                                </li>
                                                <li class="vectortooltiphover"><a href="javascript:void(0);"><i class="zc-icon-67"></i></a>
                                                    <span class="vector-tootip">Edit</span>
                                                </li>
                                                <li class="vectortooltiphover"><a href="javascript:void(0);" class="zc-remove-btn"><i>
                                                            <svg width="18" height="20" viewBox="0 0 18 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                <path d="M16.5 4.98307C13.725 4.70807 10.9333 4.56641 8.15 4.56641C6.5 4.56641 4.85 4.64974 3.2 4.81641L1.5 4.98307M6.08325 4.14199L6.26659 3.05033C6.39992 2.25866 6.49992 1.66699 7.90825 1.66699H10.0916C11.4999 1.66699 11.6083 2.29199 11.7333 3.05866L11.9166 4.14199M14.7084 7.61621L14.1667 16.0079C14.0751 17.3162 14.0001 18.3329 11.6751 18.3329H6.32508C4.00008 18.3329 3.92508 17.3162 3.83341 16.0079L3.29175 7.61621M7.6084 13.75H10.3834M6.91675 10.417H11.0834" stroke="#0F1425" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                                                            </svg>
                                                        </i></a>
                                                    <span class="vector-tootip">Delete</span>
                                                </li>
                                            </ul>
                                        </li>
                                        <li>
                                            <div class="activedata">
                                                <i class="icon_space">
                                                    <img src="/images/prepare-demo.svg" alt="">
                                                </i>
                                                <div class="activetext">
                                                    <div class="zcactivestatus">
                                                        <h2>Prepare for the demo</h2>
                                                        <span class="zc-commontag"> <i>
                                                                <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                    <path d="M0.939819 5.43268L3.44145 7.81457L9.06009 2.18457" stroke="white" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" />
                                                                </svg>
                                                            </i> Completed</span>
                                                    </div>
                                                    <p>31 Oct, 01:30 PM to 02:30 PM</p>
                                                    <div class="leadiner ">
                                                        <figure class="orangedate">Rk</figure>
                                                        <div class="leadname">
                                                            <h3>Rajendra Kumar</h3>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <ul class="zc-action">
                                                <li class="vectortooltiphover"><a href="javascript:void(0);"><i class="zc-icon-67"></i></a>
                                                    <span class="vector-tootip">Edit</span>
                                                </li>
                                                <li class="vectortooltiphover"><a href="javascript:void(0);" class="zc-remove-btn"><i>
                                                            <svg width="18" height="20" viewBox="0 0 18 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                <path d="M16.5 4.98307C13.725 4.70807 10.9333 4.56641 8.15 4.56641C6.5 4.56641 4.85 4.64974 3.2 4.81641L1.5 4.98307M6.08325 4.14199L6.26659 3.05033C6.39992 2.25866 6.49992 1.66699 7.90825 1.66699H10.0916C11.4999 1.66699 11.6083 2.29199 11.7333 3.05866L11.9166 4.14199M14.7084 7.61621L14.1667 16.0079C14.0751 17.3162 14.0001 18.3329 11.6751 18.3329H6.32508C4.00008 18.3329 3.92508 17.3162 3.83341 16.0079L3.29175 7.61621M7.6084 13.75H10.3834M6.91675 10.417H11.0834" stroke="#0F1425" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                                                            </svg>
                                                        </i></a>
                                                    <span class="vector-tootip">Delete</span>
                                                </li>
                                            </ul>
                                        </li>
                                        <li>
                                            <div class="activedata">
                                                <i class="icon_space">
                                                    <img src="/images/call-received.svg" alt="">
                                                </i>
                                                <div class="activetext">
                                                    <div class="zcactivestatus">
                                                        <h2>Call scheduled with Ted Watson</h2>
                                                        <span class="zc-commontag"> <i>
                                                                <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                    <path d="M0.939819 5.43268L3.44145 7.81457L9.06009 2.18457" stroke="white" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" />
                                                                </svg>
                                                            </i> Completed</span>
                                                    </div>
                                                    <p>31 Oct, 01:30 PM to 02:30 PM</p>
                                                    <div class="leadiner ">
                                                        <figure class="orangedate">Rk</figure>
                                                        <div class="leadname">
                                                            <h3>Rajendra Kumar</h3>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <ul class="zc-action">
                                                <li class="vectortooltiphover"><a href="javascript:void(0);"><i class="zc-icon-67"></i></a>
                                                    <span class="vector-tootip">Edit</span>
                                                </li>
                                                <li class="vectortooltiphover"><a href="javascript:void(0);" class="zc-remove-btn"><i>
                                                            <svg width="18" height="20" viewBox="0 0 18 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                <path d="M16.5 4.98307C13.725 4.70807 10.9333 4.56641 8.15 4.56641C6.5 4.56641 4.85 4.64974 3.2 4.81641L1.5 4.98307M6.08325 4.14199L6.26659 3.05033C6.39992 2.25866 6.49992 1.66699 7.90825 1.66699H10.0916C11.4999 1.66699 11.6083 2.29199 11.7333 3.05866L11.9166 4.14199M14.7084 7.61621L14.1667 16.0079C14.0751 17.3162 14.0001 18.3329 11.6751 18.3329H6.32508C4.00008 18.3329 3.92508 17.3162 3.83341 16.0079L3.29175 7.61621M7.6084 13.75H10.3834M6.91675 10.417H11.0834" stroke="#0F1425" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                                                            </svg>
                                                        </i></a>
                                                    <span class="vector-tootip">Delete</span>
                                                </li>
                                            </ul>
                                        </li>
                                    </ul>
                                </div>
                            </div>
            </div>
        </main>
    </@mainFrame>
    <script>
        var leadId = "${leadId}"
    </script>
    <script type="text/javascript" src="/js/crm/leadsModule/leadDetails.js"></script>
    <script type="text/javascript" src="/js/crm/fieldDependencies.js"></script>