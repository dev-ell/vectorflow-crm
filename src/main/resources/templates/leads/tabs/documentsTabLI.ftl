<#if lead.fileStats?has_content>
    <#list lead.fileStats as file>
        <#assign fileName=file.fileName>
            <#if fileName!="">
                <li class="documents-li">
                    <div class="activedata">
                        <div class="activetext">
                            <div class="zcactivestatus">
                                <h2>${fileName}</h2>
                            </div>
                            <p>
                                <span>
                                    <#assign kilobytes=(file.fileSize / 1024)?string("0.##")>
                                        ${kilobytes} KB
                                </span>
                                <span class="spandot">•</span>
                                ${file.updatedAt?date}
                                by
                                <#list usersMap as key,value>
                                    <#if file.updatedBy==key>
                                        ${value}
                                    </#if>
                                </#list>
                            </p>
                        </div>
                    </div>
                    <ul class="zc-action">
                        <li class="vectortooltiphover">
                            <a href=${file.fileUrl} class="zc-download-btn">
                                <i>
                                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path
                                            d="M12.9833 10.0009C12.9833 11.6509 11.65 12.9842 10 12.9842C8.35 12.9842 7.01666 11.6509 7.01666 10.0009C7.01666 8.35091 8.35 7.01758 10 7.01758C11.65 7.01758 12.9833 8.35091 12.9833 10.0009Z"
                                            stroke="#0F1425" stroke-opacity="0.55" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
                                        <path
                                            d="M9.99999 16.8913C12.9417 16.8913 15.6833 15.1579 17.5917 12.1579C18.3417 10.9829 18.3417 9.00794 17.5917 7.83294C15.6833 4.83294 12.9417 3.09961 9.99999 3.09961C7.05833 3.09961 4.31666 4.83294 2.40833 7.83294C1.65833 9.00794 1.65833 10.9829 2.40833 12.1579C4.31666 15.1579 7.05833 16.8913 9.99999 16.8913Z"
                                            stroke="#0F1425" stroke-opacity="0.55" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
                                    </svg>
                                </i>
                            </a>
                            <span class="vector-tootip">View</span>
                        </li>
                        <li class="vectortooltiphover">
                            <a href=${file.fileUrl} class="zc-download-btn" download>
                                <i>
                                    <svg width="18" height="20" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M2.8125 4.39453L5 6.58203L7.1875 4.39453" stroke="#2776DF" stroke-linecap="round" stroke-linejoin="round"></path>
                                        <path d="M5 6.58333V0.75" stroke="#2776DF" stroke-linecap="round" stroke-linejoin="round"></path>
                                        <path d="M0.625 8.04297C3.46146 8.99088 6.53854 8.99088 9.375 8.04297" stroke="#2776DF" stroke-linecap="round" stroke-linejoin="round">
                                        </path>
                                    </svg>
                                </i>
                            </a>
                            <span class="vector-tootip">Download</span>
                        </li>
                    </ul>
                </li>
            </#if>
    </#list>
</#if>