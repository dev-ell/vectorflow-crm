<#include "/main.ftl" />
<head>
    <#--  <meta http-equiv="Content-Security-Policy" content="upgrade-insecure-requests" />  -->
</head>
<@mainFrame title="Manage Dashboards">
    <link href="/zw/css/iframe.css" rel="stylesheet">

    <style>
        iframe {
            border-style: none;
            padding: 0px;
            background: transparent;
            border: none;
            height: 100vh;
        }

        .iframe-main {
            padding: 0px;
        }

        .iframe-model {
            width: 100%;
        }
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
