package com.vector.ui.service;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Set;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.vector.ui.commons.dto.IndustryType;
import com.vector.ui.commons.dto.OrgRole;
import com.vector.ui.commons.dto.UserDTO;
import com.vector.ui.commons.enums.ModuleType;
import com.vector.ui.commons.util.prop.WebAppProps;

import lombok.extern.slf4j.Slf4j;

@Slf4j
@Service
public class VectorWebAPIService {

    @Autowired
    private WebAppProps vectorWebAppProps;

    public UserDTO getUserDetailById(Long userId) {
        return UserDTO.builder().id(userId).username("user" + userId).build();
    }

    public Map<Long, String> getAllUserDetailsByOrgIdAndProductId(Long orgId) {
        List<UserDTO> usersList = getAllUsersListByOrgAndProductId(orgId);

        Map<Long, String> usersMap = new HashMap<>();
        if (Objects.nonNull(usersList)) {
            usersList.forEach(user -> usersMap.put(user.getId(), user.getUsername()));
        }

        return usersMap;
    }

    public List<UserDTO> getAllUsersListByOrgAndProductId(Long orgId) {
        return List.of(getUserDetailById(1L));
    }

    public Map<Long, String> getUserDetailsByUserIds(Set<Long> userIds) {
        HashMap<Long, String> usersMap = new HashMap<>();
        userIds.forEach(id -> usersMap.put(id, "user" + id));
        return usersMap;
    }

    public Map<Long, String> getUserNamesByUserIds(List<Long> userIds) {
        return getUserDetailsByUserIds(new HashSet<>(userIds));
    }

    public Map<Long, String> getAllUserDetailsByProductId() {
        return Map.of(1L, "admin");
    }

    public Map<Long, String> getRolesByOrgIdAndProductId(Long orgId) {
        return getRolesListByOrgAndProductId(orgId).stream().collect(Collectors.toMap(OrgRole::getId, OrgRole::getName));
    }

    public List<OrgRole> getRolesListByOrgAndProductId(Long orgId) {
        return List.of(OrgRole.builder().id(1L).name("ADMIN").build());
    }

    public Map<Long, String> getAllPermissionsByModuleType(ModuleType moduleType) {
        Map<Long, String> permissions = new HashMap<>();
        permissions.put(1L, "create");
        permissions.put(2L, "view");
        permissions.put(3L, "edit");
        return permissions;
    }

    public List<IndustryType> getListOfIndustryTypes() {
        List<IndustryType> industries = new ArrayList<>();
        industries.add(new IndustryType(1L, "Automobile"));
        return industries;
    }

    public List<String> getListOfTeamSizes() {
        return List.of("50-100", "100-200");
    }

    public List<OrgRole> getGlobalRoles() {
        return List.of(OrgRole.builder().id(1L).name("ADMIN").build());
    }

    public OrgRole createRole(OrgRole orgRole) {
        return orgRole;
    }

    public List<OrgRole> getRoleDetailsByIds(List<Long> roleIds) {
        return roleIds.stream().map(id -> OrgRole.builder().id(id).name("Role" + id).build()).collect(Collectors.toList());
    }

    public List<OrgRole> getDefaultTemplateRoles() {
        return getGlobalRoles();
    }

    public List<String> getUserFields() {
        return List.of("id", "username");
    }
}
