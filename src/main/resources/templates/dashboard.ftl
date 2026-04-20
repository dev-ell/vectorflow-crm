<#include "/main.ftl" />
<head>
    <#--  <meta http-equiv="Content-Security-Policy" content="upgrade-insecure-requests" />  -->
</head>
<@mainFrame title="Dashboard">
    <link href="/zw/css/iframe.css" rel="stylesheet">

    <style>

    </style>

    <main class="wrapper-outer crm-main-wrapper zc-responsive-pages">
        <div class="iframe-outer-body">
          <iframe name="iframe_dashboard_main" src="" id="iframe_dashboard_main" class="" seamless></iframe>
        </div>
        
        <div id="iframe-panel-div" class="zc-right-fixed-model zc-popup-outer iframe-panel">
          <iframe name="iframe_dashboard_right_panel" id="iframe_dashboard_right_panel" seamless></iframe>
        </div>
    </main>
    <script type="text/javascript" src="${integrationUrl}"></script>
</@mainFrame>
