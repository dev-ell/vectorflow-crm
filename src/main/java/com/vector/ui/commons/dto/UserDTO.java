package com.vector.ui.commons.dto;

import java.util.ArrayList;
import java.util.List;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class UserDTO {
    private Long id;
    private String username;
    private String fullName;
    private String email;
    private OrganizationDTO organizationDetails;
    
    @Builder.Default
    private List<OrgRole> roles = new ArrayList<>();
    
    @Builder.Default
    private List<OrgRole> orgRoles = new ArrayList<>();

    @Builder.Default
    private List<String> authorities = new ArrayList<>();

    public String getFullName() {
        return fullName != null ? fullName : username;
    }

    public Long getDefaultOrgId() {
        return organizationDetails != null ? organizationDetails.getId() : null;
    }
}
