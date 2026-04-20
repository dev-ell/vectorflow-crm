package com.vector.ui.util;

import java.util.List;

import com.vector.ui.commons.dto.OrgRole;
import com.vector.ui.commons.dto.OrganizationDTO;
import com.vector.ui.commons.dto.UserDTO;

public class UserContext {

    public static UserDTO getCurrentUser() {
        OrgRole adminRole = OrgRole.builder().id(1L).name("ADMIN").orgId(1L).build();
        // Build authorities list matching permissions checked in FreeMarker templates
        // Templates check: md_{moduleId}_create, md_{moduleId}_edit, {moduleId}_view,
        //                   {moduleId}_delete, {moduleId}_import, pipeline_customization_edit,
        //                   org_{orgId}_module_create
        List<String> authorities = List.of(
                "1_view", "2_view",
                "md_1_create", "md_2_create",
                "md_1_edit", "md_2_edit",
                "1_delete", "2_delete",
                "1_import", "2_import",
                "pipeline_customization_edit",
                "org_1_module_create"
        );
        return UserDTO.builder()
                .id(1L)
                .username("admin")
                .organizationDetails(OrganizationDTO.builder()
                        .id(1L)
                        .name("Default Organization")
                        .build())
                .roles(List.of(adminRole))
                .orgRoles(List.of(adminRole))
                .authorities(authorities)
                .build();
    }
}
