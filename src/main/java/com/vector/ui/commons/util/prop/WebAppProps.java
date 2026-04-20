package com.vector.ui.commons.util.prop;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.context.annotation.Configuration;

import lombok.Getter;

@Getter
@Configuration("uiWebAppProps")
@ConfigurationProperties
public class WebAppProps {

    @Value("${vector.product-id}")
    private Long productId;

    @Value("${vector.basic-auth-token}")
    private String basicAuthToken;

    @Value("${vector.app-server-base-url}")
    private String appServerBaseUrl;

    @Value("${vector.api-server-base-url}")
    private String apiServerBaseUrl;

    @Value("${vector.app.logout-url}")
    private String appLogout;

    @Value("${vector.app.redirect-url}")
    private String appRedirect;

    @Value("${vector.api.permission-by-moduletype-all}")
    private String apiAllPermissionsByModuleType;

    @Value("${vector.api.create-roles}")
    private String apiCreateRoles;

    @Value("${vector.api.associate-module-roles-permissions}")
    private String apiAssociateModuleRolesPermissions;

    @Value("${vector.api.user-subordinates}")
    private String userSubordinates;

    @Value("${vector.api.user-supervisors}")
    private String userSupervisors;

}
