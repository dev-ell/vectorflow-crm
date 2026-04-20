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
                                                <option value="Select-Something">All Call Logs</option>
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
                                                <a href="javascript:void(0);" class="zc-btn zc-btn-border addcallloglclk"><i class="zc-icon-26"></i> Add Call Log</a>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                                <div class="zcactivelist">
                                    <ul>
                                        <li>
                                            <div class="activedata">
                                                <i class="icon_space">
                                                    <img src="/images/call-pick.svg" alt="businesscall.svg">
                                                </i>
                                                <div class="activetext">
                                                    <div class="zcactivestatus">
                                                        <h2><a href="javascript:void(0)">Call From: +91 8233841132</a></h2>
                                                        <span class="zc-commontag">
                                                            </i> Connected</span>
                                                    </div>
                                                    <div class="downtimearrow">
                                                        <i><img src="/images/donwarrow.svg" alt="donwarrow.svg"></i>
                                                        <p>31 Oct, 01:30 PM to 02:30 PM</p>
                                                    </div>
                                                    <p class="largep">A flash sale creates a sense of urgency among your customer base to buy
                                                        now. So especially if you have a business that does a lot of online sales.</p>
                                                </div>
                                            </div>
                                            <ul class="zc-action eyesicon">
                                                <li class="vectortooltiphover"><a href="javascript:void(0);"><i class="zc-icon-67"></i></a>
                                                    <span class="vector-tootip">Edit</span>
                                                </li>
                                                <li class="vectortooltiphover"><a href="javascript:void(0);" class="zc-remove-btn"><i>
                                                            <svg width="18" height="20" viewBox="0 0 18 20" fill="none"
                                                                xmlns="http://www.w3.org/2000/svg">
                                                                <path
                                                                    d="M16.5 4.98307C13.725 4.70807 10.9333 4.56641 8.15 4.56641C6.5 4.56641 4.85 4.64974 3.2 4.81641L1.5 4.98307M6.08325 4.14199L6.26659 3.05033C6.39992 2.25866 6.49992 1.66699 7.90825 1.66699H10.0916C11.4999 1.66699 11.6083 2.29199 11.7333 3.05866L11.9166 4.14199M14.7084 7.61621L14.1667 16.0079C14.0751 17.3162 14.0001 18.3329 11.6751 18.3329H6.32508C4.00008 18.3329 3.92508 17.3162 3.83341 16.0079L3.29175 7.61621M7.6084 13.75H10.3834M6.91675 10.417H11.0834"
                                                                    stroke="#0F1425" stroke-width="1.5" stroke-linecap="round"
                                                                    stroke-linejoin="round" />
                                                            </svg>
                                                        </i></a>
                                                    <span class="vector-tootip">Delete</span>
                                                </li>
                                            </ul>
                                            <div class="call-recording">
                                                <div class="leadiner">
                                                    <figure class="navybluedate">Rk</figure>
                                                    <div class="leadname">
                                                        <h3>Rajendra Kumar</h3>
                                                    </div>
                                                </div>
                                                <div class="recording-wrap">
                                                    <span>Recording :</span>
                                                    <div class="recording-time"> <i><img src="/images/playicon.svg" alt="playicon.svg"></i> 00:05:00</div>
                                                </div>
                                            </div>
                                        </li>
                                        <li>
                                            <div class="activedata">
                                                <i class="icon_space">
                                                    <img src="/images/call-remove.svg" alt="call-calling.svg">
                                                </i>
                                                <div class="activetext">
                                                    <div class="zcactivestatus">
                                                        <h2><a href="javascript:void(0)">Call From: +91 8233841132</a></h2>
                                                        <span class="zc-busytag">
                                                            </i> Busy</span>
                                                    </div>
                                                    <div class="downtimearrow">
                                                        <i><img src="/images/uparrow.svg" alt="uparrow.svg"></i>
                                                        <p>31 Oct, 01:30 PM to 02:30 PM</p>
                                                    </div>
                                                </div>
                                            </div>
                                            <ul class="zc-action eyesicon">
                                                <li class="vectortooltiphover"><a href="javascript:void(0);"><i class="zc-icon-67"></i></a>
                                                    <span class="vector-tootip">Edit</span>
                                                </li>
                                                <li class="vectortooltiphover"><a href="javascript:void(0);" class="zc-remove-btn"><i>
                                                            <svg width="18" height="20" viewBox="0 0 18 20" fill="none"
                                                                xmlns="http://www.w3.org/2000/svg">
                                                                <path
                                                                    d="M16.5 4.98307C13.725 4.70807 10.9333 4.56641 8.15 4.56641C6.5 4.56641 4.85 4.64974 3.2 4.81641L1.5 4.98307M6.08325 4.14199L6.26659 3.05033C6.39992 2.25866 6.49992 1.66699 7.90825 1.66699H10.0916C11.4999 1.66699 11.6083 2.29199 11.7333 3.05866L11.9166 4.14199M14.7084 7.61621L14.1667 16.0079C14.0751 17.3162 14.0001 18.3329 11.6751 18.3329H6.32508C4.00008 18.3329 3.92508 17.3162 3.83341 16.0079L3.29175 7.61621M7.6084 13.75H10.3834M6.91675 10.417H11.0834"
                                                                    stroke="#0F1425" stroke-width="1.5" stroke-linecap="round"
                                                                    stroke-linejoin="round" />
                                                            </svg>
                                                        </i></a>
                                                    <span class="vector-tootip">Delete</span>
                                                </li>
                                            </ul>
                                            <div class="call-recording">
                                                <div class="leadiner">
                                                    <figure class="navybluedate">Rk</figure>
                                                    <div class="leadname">
                                                        <h3>Rajendra Kumar</h3>
                                                    </div>
                                                </div>
                                            </div>
                                        </li>
                                        <li>
                                            <div class="activedata">
                                                <i class="icon_space">
                                                    <img src="/images/call-pick.svg" alt="businesscall.svg">
                                                </i>
                                                <div class="activetext">
                                                    <div class="zcactivestatus">
                                                        <h2><a href="javascript:void(0)">Call From: +91 8233841132</a></h2>
                                                        <span class="zc-commontag">
                                                            </i> Connected</span>
                                                    </div>
                                                    <div class="downtimearrow">
                                                        <i><img src="/images/donwarrow.svg" alt="donwarrow.svg"></i>
                                                        <p>31 Oct, 01:30 PM to 02:30 PM</p>
                                                    </div>
                                                    <p class="largep">So especially if you have a business that does a lot of online sales.</p>
                                                </div>
                                            </div>
                                            <ul class="zc-action eyesicon">
                                                <li class="vectortooltiphover"><a href="javascript:void(0);"><i class="zc-icon-67"></i></a>
                                                    <span class="vector-tootip">Edit</span>
                                                </li>
                                                <li class="vectortooltiphover"><a href="javascript:void(0);" class="zc-remove-btn"><i>
                                                            <svg width="18" height="20" viewBox="0 0 18 20" fill="none"
                                                                xmlns="http://www.w3.org/2000/svg">
                                                                <path
                                                                    d="M16.5 4.98307C13.725 4.70807 10.9333 4.56641 8.15 4.56641C6.5 4.56641 4.85 4.64974 3.2 4.81641L1.5 4.98307M6.08325 4.14199L6.26659 3.05033C6.39992 2.25866 6.49992 1.66699 7.90825 1.66699H10.0916C11.4999 1.66699 11.6083 2.29199 11.7333 3.05866L11.9166 4.14199M14.7084 7.61621L14.1667 16.0079C14.0751 17.3162 14.0001 18.3329 11.6751 18.3329H6.32508C4.00008 18.3329 3.92508 17.3162 3.83341 16.0079L3.29175 7.61621M7.6084 13.75H10.3834M6.91675 10.417H11.0834"
                                                                    stroke="#0F1425" stroke-width="1.5" stroke-linecap="round"
                                                                    stroke-linejoin="round" />
                                                            </svg>
                                                        </i></a>
                                                    <span class="vector-tootip">Delete</span>
                                                </li>
                                            </ul>
                                            <div class="call-recording">
                                                <div class="leadiner">
                                                    <figure class="navybluedate">Rk</figure>
                                                    <div class="leadname">
                                                        <h3>Rajendra Kumar</h3>
                                                    </div>
                                                </div>
                                                <div class="recording-wrap">
                                                    <span>Recording :</span>
                                                    <div class="recording-time"> <i><img src="/images/playicon.svg" alt="playicon.svg"></i> 00:05:00</div>
                                                </div>
                                            </div>
                                        </li>
                                        <li>
                                            <div class="activedata">
                                                <i class="icon_space">
                                                    <img src="/images/call-rejected.svg" alt="call-slash.svg">
                                                </i>
                                                <div class="activetext">
                                                    <div class="zcactivestatus">
                                                        <h2><a href="javascript:void(0)">Call From: +91 8233841132</a></h2>
                                                        <span class="zc-rejected">
                                                            </i> Rejected</span>
                                                    </div>
                                                    <div class="downtimearrow">
                                                        <i><img src="/images/rejectedarrow.svg" alt="rejectedarrow.svg"></i>
                                                        <p>31 Oct, 01:30 PM to 02:30 PM</p>
                                                    </div>
                                                </div>
                                            </div>
                                            <ul class="zc-action eyesicon">
                                                <li class="vectortooltiphover"><a href="javascript:void(0);"><i class="zc-icon-67"></i></a>
                                                    <span class="vector-tootip">Edit</span>
                                                </li>
                                                <li class="vectortooltiphover"><a href="javascript:void(0);" class="zc-remove-btn"><i>
                                                            <svg width="18" height="20" viewBox="0 0 18 20" fill="none"
                                                                xmlns="http://www.w3.org/2000/svg">
                                                                <path
                                                                    d="M16.5 4.98307C13.725 4.70807 10.9333 4.56641 8.15 4.56641C6.5 4.56641 4.85 4.64974 3.2 4.81641L1.5 4.98307M6.08325 4.14199L6.26659 3.05033C6.39992 2.25866 6.49992 1.66699 7.90825 1.66699H10.0916C11.4999 1.66699 11.6083 2.29199 11.7333 3.05866L11.9166 4.14199M14.7084 7.61621L14.1667 16.0079C14.0751 17.3162 14.0001 18.3329 11.6751 18.3329H6.32508C4.00008 18.3329 3.92508 17.3162 3.83341 16.0079L3.29175 7.61621M7.6084 13.75H10.3834M6.91675 10.417H11.0834"
                                                                    stroke="#0F1425" stroke-width="1.5" stroke-linecap="round"
                                                                    stroke-linejoin="round" />
                                                            </svg>
                                                        </i></a>
                                                    <span class="vector-tootip">Delete</span>
                                                </li>
                                            </ul>
                                            <div class="call-recording">
                                                <div class="leadiner">
                                                    <figure class="navybluedate">Rk</figure>
                                                    <div class="leadname">
                                                        <h3>Rajendra Kumar</h3>
                                                    </div>
                                                </div>
                                            </div>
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