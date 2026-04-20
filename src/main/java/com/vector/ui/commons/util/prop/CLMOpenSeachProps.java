package com.vector.ui.commons.util.prop;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.context.annotation.Configuration;

import lombok.Getter;

@Getter
@Configuration("uiCLMOpenSeachProps")
@ConfigurationProperties
public class CLMOpenSeachProps {

    // OpenSearch
    @Value("${vector.opensearch.use-ssl}")
    private Boolean openSearchUseSsl;

    @Value("${vector.opensearch.host}")
    private String openSearchHost;

    @Value("${vector.opensearch.port}")
    private int openSearchPort;

    @Value("${vector.opensearch.username:#{''}}")
    private String openSearchUsername;

    @Value("${vector.opensearch.password:#{''}}")
    private String openSearchPassword;
}
