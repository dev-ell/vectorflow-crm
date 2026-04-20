<div class="zctabs">
    <ul>
        <#--  <li <#if url?contains("/activitiesTab")>class="active"</#if>>
            <a href="/leads/${leadId}/activitiesTab">Activities
                <span class="countdiv">2</span>
            </a>
        </li>  -->
        <#--  <li class='show-pipeline-history'>
            <a href="#pipelineHistoryTab">Pipleine History
            </a>
        </li>  -->
        <li class="show-assosiations">
            <a href="#associationsTab">Associated
            </a>
        </li>
        <#--  <li <#if url?contains("/notesTab")>class="active"</#if>>
            <a href="/leads/${leadId}/notesTab">Notes
                <span class="countdiv">2</span>
            </a>
        </li>  -->
        <#--  <li <#if url?contains("/emailsTab")>class="active"</#if>>
            <a href="/leads/${leadId}/emailsTab">Emails</a>
        </li>  -->
        <#--  <li <#if url?contains("/callLogsTab")>class="active"</#if>>
            <a href="/leads/${leadId}/callLogsTab">Call Logs<span class="countdiv">4</span></a>
        </li>  -->
        <#--  <li <#if url?contains("/chatsTab")>class="active"</#if>>
            <a href="/leads/${leadId}/chatsTab">Chats</a>
        </li>  -->
        <li class="show-documents">
            <a href="#documentsTab">Documents<span class="countdiv d-none">3</span></a>
        </li>
        <li class='show-timeline'>
            <a href="#timelineTab" class="">Timeline</a>
        </li>
    </ul>
</div>
<#include "/leads/tabs/timelineTab.ftl">
<#include "/leads/tabs/pipelineHistoryTab.ftl">
<#include "/leads/tabs/documentsTab.ftl">
<#include "/leads/tabs/associationsTab.ftl">

