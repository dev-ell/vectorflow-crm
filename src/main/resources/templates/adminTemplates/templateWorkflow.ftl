<#include "/main.ftl" />
<@mainFrame title="Workflow">
    <main class="wrapper-outer crm-main-wrapper zc-responsive-pages">
        <div class="admincheckbar mb0">
            <div class="vectortooltiphover">
                <a href="/templates/${templateId}/pipelines" class="backbtn zc-hover-icon">
                    <i class="zc-icon-22"></i>
                </a>
            </div>
            <div class="steplistwrap">
                <ul class="d-flex">
                    <li class="done">
                        <div onclick="location.href='javascript:void(0);';">
                            <div class="line">
                                <span class="cricle"></span>
                            </div>
                            <div class="text-step">Define</div>
                        </div>
                    </li>
                    <li class="done">
                        <div onclick="location.href='javascript:void(0);';">
                            <div class="line">
                                <span class="cricle"><span class="sonar-wave sonar-wave1"></span>
                                    <span class="sonar-wave sonar-wave2"></span>
                                    <span class="sonar-wave sonar-wave3"></span></span>
                            </div>
                            <div class="text-step">Roles</div>
                        </div>
                    </li>
                    <li class="done">
                        <div onclick="location.href='javascript:void(0);';">
                            <div class="line">
                                <span class="cricle"></span>
                            </div>
                            <div class="text-step">Modules</div>
                        </div>
                    </li>
                    <li class="active">
                        <div onclick="location.href='javascript:void(0);';">
                            <div class="line">
                                <span class="cricle"></span>
                            </div>
                            <div class="text-step">Pipeline</div>
                        </div>
                    </li>
                    <li class="">
                        <div onclick="location.href='javascript:void(0);';">
                            <div class="line">
                                <span class="cricle"></span>
                            </div>
                            <div class="text-step">Reports</div>
                        </div>
                    </li>
                    <li class="">
                        <div onclick="location.href='javascript:void(0);';">
                            <div class="line">
                                <span class="cricle"></span>
                            </div>
                            <div class="text-step">Dashboards</div>
                        </div>
                    </li>
                </ul>
            </div>
        </div>
        <section class="main_inner clearfix">
            <div id="workflowbuilder"></div>
        </section>
    </main>
</@mainFrame>
<script src="${integrationUrl}"></script>
<script>
var enablePagination = false;
</script>
<script src="/js/crm/templates.js"></script>