<#include "/main.ftl">
    <@mainFrame title="Templates">
        <#if (templates?size > 0 || draftTemplates?size > 0)>
            <main class="wrapper-outer crm-main-wrapper super-admin-main zc-responsive-pages zc-templates">
                <div class="main-inner tembbarspace">
                    <div class="zc-pipelinetop suberadmintopbar">
                        <div class="zc-pipeline">
                            <div class="pipeline-left">
                                <div class="pipeline-title">
                                    <h2>Industry wise CRM Templates</h2>
                                </div>
                                <p>Create industry wise CRM templates or customize templates for product or customers.</p>
                            </div>
                            <div class="pipeline-right d-flex align-items-center">
                                <ul class="d-flex">
                                    <li>
                                        <a href="/templates/define" class="zc-btn zc-btn-primary"><i> <svg width="20" height="21" viewBox="0 0 20 21" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M5 10.5H15" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
                                            <path d="M10 15.5V5.5" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
                                            </svg></i>
                                        New Template</a>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    <div class="zc-table-outer published-table">
                        <div class="zc-table-box">
                            <div class="zc-table-top  import-tabletop">
                                <div class="zc-tbleft">
                                    <h2>Drafts</h2>
                                </div>
                                <div class="zc-tbright"></div>
                            </div>
                            <div id="template-list-view-wrapper-draft">
                                <#include "/adminTemplates/templatesDraftListing.ftl" />
                            </div>
                        </div>
                    </div>
                    <div class="zc-table-outer published-table">
                        <div class="zc-table-box">
                            <div class="zc-table-top  import-tabletop">
                                <div class="zc-tbleft">
                                    <h2>Published Templates - All</h2>
                                </div>
                                <div class="zc-tbright">
                                    <ul class="d-flex rightsearchpanel">
                                        <li>
                                            <div class="zc-multiactisearch">
                                                <div class="form-group searchbox">
                                                    <button class="btn-search">
                                                        <i><img src="/images/search-normal.svg" alt="search-normal.svg" class="mCS_img_loaded"></i>
                                                    </button>
                                                    <input class="form-control" type="text" value="" placeholder="Search Template">
                                                </div>
                                            </div>
                                        </li>
                                        <li>
                                            <div class="dote-icon">
                                                <ul class="drop-wrap ">
                                                    <li class="profile_wrap dropdownsubmenu">
                                                        <a href="javascript:void(0);" class="zc-btn zc-btn-border zcright-arrow">
                                                            <span id="template-industry-filter" data-filter-industry-id=0>Industries</span>
                                                            <i class="zc-icon-21 arrow"></i>
                                                        </a>
                                                        <div class="btnsubmenu btnsetting ">
                                                            <ul class="horizental-scroll">
                                                                <li class="active">
                                                                    <a href="javascript:void(0);" class="ManageTag-click" data-industry-id=0 data-industry-label="All">All<span></span></a>
                                                                </li>
                                                                <#list industryToUsageCountMap as key, value>
                                                                    <li>
                                                                        <a href="javascript:void(0);" class="ManageTag-click filter-industry-template-list" data-industry-id="${key.id?c}" data-industry-label="${key.name}">
                                                                            ${key.name}
                                                                            <span>
                                                                                ${value}
                                                                            </span></a>
                                                                    </li>
                                                                </#list>
                                                            </ul>
                                                        </div>
                                                    </li>
                                                </ul>
                                            </div>
                                        </li>
                                        <#--  <li>
                                            <a href="javascript:void(0);" class="zc-btn zc-btn-border">
                                                <i class="zc-icon-05 arrow-top"></i>
                                                Filter
                                            </a>
                                        </li>  -->
                                        <li>
                                            <div class="dote-icon allsetting">
                                                <ul class="drop-wrap ">
                                                    <li class="profile_wrap dropdownsubmenu">
                                                        <a href="javascript:void(0);" class="zc-btn zc-btn-border zcright-arrow">
                                                            <i class="zc-icon-24 arrow-top"></i>
                                                            Sort
                                                            <i class="zc-icon-21 arrow"></i>
                                                        </a>
                                                        <div class="btnsubmenu btnsetting sort-templates">
                                                            <ul>
                                                                <li class="active">
                                                                    <a href="javascript:void(0);" class="sort-template-list" id="label">Template Name</a>
                                                                </li>
                                                                <li>
                                                                    <a href="javascript:void(0);" class="sort-template-list" id="updatedAt">Last Modified At</a>
                                                                </li>
                                                                <li>
                                                                    <a href="javascript:void(0);" class="sort-template-list" id="usage">Usage Count</a>
                                                                </li>
                                                                <#-- <li>
                                                                    <a href="javascript:void(0);" class="sort-template-list">Team Size</a>
                                                                </li> -->
                                                            </ul>
                                                            </div>
                                                        </li>
                                                </ul>
                                            </div>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                            <div id="template-list-view-wrapper">
                                <#include "/adminTemplates/templatesListing.ftl" />
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        <#else>
            <#include "/adminTemplates/emptyTemplate.ftl">
        </#if>
    </@mainFrame>
<script>
    var enablePagination = true;
</script>
<script src="/js/crm/templates.js"></script>