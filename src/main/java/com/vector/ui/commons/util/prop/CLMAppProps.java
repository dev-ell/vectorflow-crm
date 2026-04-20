package com.vector.ui.commons.util.prop;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.context.annotation.Configuration;

import lombok.Getter;

@Getter
@Configuration("uiCLMAppProps")
@ConfigurationProperties
public class CLMAppProps {

    @Value("http://localhost:8000")
    private String serverBaseUrl;

    // WorkflowBuilder Rest API urls

    @Value("/api/v1/workflow/auth")
    private String workflowAuthControllerUrl;

    @Value("/api/v1/workflow/bot")
    private String workflowBotControllerUrl;

    @Value("/api/v1/workflow/state")
    private String workflowStateControllerUrl;

    @Value("/api/v1/workflow/encrypt/{organizationId}")
    private String workflowEncryptOrgIdUrl;

}
