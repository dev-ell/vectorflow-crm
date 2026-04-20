<#include "/main.ftl">
    <@mainFrame title="Leads List">
        <main class="wrapper-outer crm-main-wrapper zc-responsive-pages">
            <div class="main-inner leadinfodtls pipelinespace">
                <#include "/moduleCommonActions/leadDetailsCommon.ftl">
                    <#include "/moduleCommonActions/leadDetails.ftl">
                        <#include "/moduleCommonActions/tabs.ftl">
                            <div class="zctabcontent">
                                <div class="zcactivelist">
                                    <div class="zc-chat">
                                        <div class="zc-empty-group">
                                            <div class="img_cont">
                                                <img src="/images/empty-chat.png" alt="empty chat">
                                            </div>
                                            <div class="zc-empty-group-content">
                                                <h2>Nothing Here</h2>
                                                <p>There are no emails in your feed. <a href="#" class=""> Start a Mail Conversation.</a> </p>
                                            </div>
                                        </div>
                                    </div>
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