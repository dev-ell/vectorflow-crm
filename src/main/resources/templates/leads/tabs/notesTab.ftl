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
                                                <option value="Select-Something">All Notes</option>
                                                <option value="Task">Task</option>
                                                <option value="Meeting">Meeting</option>
                                                <option value="Call">Call</option>
                                            </select>
                                            <i class="selectfiltericon"><img src="/images/filter01.svg" alt="filter01.svg"></i>
                                        </div>
                                    </div>
                                </div>
                                <div class="zcactivelist">
                                    <div class="zcadd_notes">
                                        <div class="zcadd_notes_wrap">
                                            <div class="form-group">
                                                <textarea class="addnote_text autosized" name="textarea" id="add_text" rows="3" placeholder="Write Some Notes"></textarea>
                                                <div class="addnotes_btns">
                                                    <div class="form-group">
                                                        <label class="file_attach_label" for="file_attach"><i><svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                    <path d="M6.32508 6.25888L4.88136 7.70256C4.08273 8.5012 4.08273 9.80155 4.88136 10.6002C5.67999 11.3988 6.98035 11.3988 7.77898 10.6002L10.052 8.32715C11.6493 6.72988 11.6493 4.13944 10.052 2.53193C8.45478 0.934668 5.86431 0.934668 4.2568 2.53193L1.77901 5.00973C0.406997 6.38174 0.406997 8.60359 1.77901 9.9756" stroke="#0F1425" stroke-opacity="0.84" stroke-linecap="round" stroke-linejoin="round" />
                                                                </svg>
                                                            </i> Attach File</label>
                                                        <input type="file" name="file-attach" id="file_attach">
                                                    </div>
                                                    <ul class="d-flex">
                                                        <li>
                                                            <a href="javascript:void(0);" class="zc-btn zc-btn-border">
                                                                Cancel
                                                            </a>
                                                        </li>
                                                        <li>
                                                            <a href="javascript:void(0);" class="zc-btn zc-btn-primary">
                                                                Save
                                                            </a>
                                                        </li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <ul class="lead_notes_listing">
                                        <li>
                                            <div class="activedata zc_notes">
                                                <div class="leadiner">
                                                    <figure class="navybluedate">Rk</figure>
                                                </div>
                                                <div class="activetext">
                                                    <div class="zcactivestatus">
                                                        <h3>Rajendra Kumar - <span>31 Oct, 01:30 PM to 02:30 PM</span></h3>
                                                    </div>
                                                    <p>Fusce porta lorem sed urna dignissim, sit amet placerat diam porttitor.</p>
                                                    <div class="zcimg_card">
                                                        <ul>
                                                            <li>
                                                                <div class="activedata">
                                                                    <img src="/images/download-img.svg" alt="Document">
                                                                    <div class="activetext">
                                                                        <div class="zcactivestatus">
                                                                            <h2>image 126.png</h2>
                                                                        </div>
                                                                        <p><span>186.36 kB </span></p>
                                                                    </div>
                                                                </div>
                                                                <a href="javascript:void(0);" class="zcdownload_btn"> <span><img src="/images/download.svg" alt="download-btn"></span> Download</a>
                                                            </li>
                                                        </ul>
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
                                            <div class="activedata zc_notes">
                                                <div class="leadiner">
                                                    <figure class="navybluedate">Rk</figure>
                                                </div>
                                                <div class="activetext">
                                                    <div class="zcactivestatus">
                                                        <h3>Rajendra Kumar - <span>31 Oct, 01:30 PM to 02:30 PM</span></h3>
                                                    </div>
                                                    <p>Fusce porta lorem sed urna dignissim, sit amet placerat diam porttitor.</p>
                                                    <div class="zcimg_card">
                                                        <ul>
                                                            <li>
                                                                <div class="activedata">
                                                                    <img src="/images/play-circle.svg" alt="Document">
                                                                    <div class="activetext">
                                                                        <div class="zcactivestatus">
                                                                            <h2>recording.mp3</h2>
                                                                        </div>
                                                                        <p><span>186.36 kB </span></p>
                                                                    </div>
                                                                </div>
                                                                <a href="javascript:void(0);" class="zcdownload_btn"> <span><img src="/images/download.svg" alt="download-btn"></span> Download</a>
                                                            </li>
                                                        </ul>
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