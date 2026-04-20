<#include "/main.ftl" />
<head>
    <#--  <meta http-equiv="Content-Security-Policy" content="upgrade-insecure-requests" />  -->
</head>
<@mainFrame title="Manage Reports">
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
        <div>
            <iframe name="iframe_report_main" id="iframe_report_main" class="crm-main-wrapper iframe-main" seamless></iframe>
		</div>

		<div id="iframe-panel-div" class="zc-right-fixed-model zc-popup-outer iframe-panel">
            <iframe name="iframe_report_right_panel" id="iframe_report_right_panel" seamless class="iframe-model"></iframe>
		</div>
    </main>
    <script type="text/javascript" src="${integrationUrl}"></script>
</@mainFrame>
