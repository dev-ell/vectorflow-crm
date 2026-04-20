package com.vector.ui.controller;
import java.io.IOException;
import java.util.Collections;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Set;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.servlet.ModelAndView;

import com.amazonaws.jmespath.InvalidTypeException;
import com.amazonaws.services.kms.model.AlreadyExistsException;
import com.vector.ui.commons.dto.UserDTO;
import com.vector.ui.commons.dto.module.FieldDTO;
import com.vector.ui.commons.dto.module.FieldDependencyDTO;
import com.vector.ui.commons.dto.module.LayoutDTO;
import com.vector.ui.commons.dto.module.ModuleDTO;
import com.vector.ui.commons.dto.module.ModuleDataAssignmentRuleDTO;
import com.vector.ui.commons.dto.module.render.PageLayoutRenderDTO;
import com.vector.ui.commons.enums.FieldPermissionType;
import com.vector.ui.commons.enums.FieldType;
import com.vector.ui.commons.exceptions.ReverseMappingException;
import com.vector.ui.commons.exceptions.UnauthorizedException;
import com.vector.ui.commons.util.JsonUtil;
import com.vector.ui.service.ModuleDataService;
import com.vector.ui.service.ModuleSettingService;
import com.vector.ui.service.VectorWebAPIService;
import com.vector.ui.service.comparator.ModuleComparatorByPosition;
import com.vector.ui.service.comparator.ModuleDataAccessGroupsService;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.extern.slf4j.Slf4j;

@Slf4j
@Controller
@RequestMapping("/settings/module")
public class ModuleSettingController extends BaseController {

    @Autowired
    private ModuleSettingService moduleSettingService;

    @Autowired
    private VectorWebAPIService vectorWebService;

    @Autowired
    private ModuleDataAccessGroupsService manageGroupsService;

    @Autowired
    private ModuleDataService moduleServiceUI;

    @Autowired
    private VectorWebAPIService vectorWebAPIService;

    @GetMapping(value = "/{moduleId}/layout-by-industry")
    public void createNewLayoutByIndustryType(HttpServletRequest request, HttpServletResponse response,
            @NotNull @PathVariable Long moduleId) throws IOException {

        // Add check to confirm that the user's orgId = module.orgId
        List<LayoutDTO> layouts = moduleSettingService.getLayoutsForModuleId(moduleId);
        if (!layouts.isEmpty()) {
            response.sendRedirect("/settings/module/" + moduleId + "/layouts");
            return;
        }

        Long layoutId = moduleSettingService.createDefaultLayoutByIndustryType(moduleId);

        response.sendRedirect("/settings/module/" + moduleId + "/layout/" + layoutId);
    }

    @PostMapping(value = "/{moduleId}/layout", consumes = MediaType.APPLICATION_FORM_URLENCODED_VALUE)
    public void createNewLayoutByLayoutId(HttpServletRequest request, HttpServletResponse response,
            @NotNull @PathVariable Long moduleId,
            LayoutDTO layoutDTO) throws IOException {

        Long layoutId = moduleSettingService.createLayoutByCloning(moduleId, layoutDTO);
        response.sendRedirect("/settings/module/" + moduleId + "/layout/" + layoutId);
    }

    @GetMapping
    public ModelAndView getModules(HttpServletRequest request, HttpServletResponse response) throws IOException {
        Long orgId = getUserDetails().getOrganizationDetails().getId();
        log.info("Fetching all modules for organization Id : {}", orgId);

        // TODO Add check organization Id
        List<ModuleDTO> modulesList = moduleSettingService.getAllModulesByOrganizationId(orgId);

        Map<Long, String> rolesMap = moduleSettingService.getRolesByOrgId(orgId);
        // Map<Long, String> permissionsMap =
        // moduleSettingService.getAllPermissionsByModuleType(ModuleType.GENERIC);
        // Set<Long> genericModulePermissions = permissionsMap.keySet();

        Set<Long> userIds = new HashSet<>();
        modulesList.forEach(module -> userIds.add(module.getUpdatedBy()));

        ModelAndView modelAndView = new ModelAndView("/settings/moduleList");

        Collections.sort(modulesList, new ModuleComparatorByPosition());

        modelAndView.addObject("usersMap", vectorWebService.getUserDetailsByUserIds(userIds));
        modelAndView.addObject("rolesMap", rolesMap);
        // modelAndView.addObject("permissionsMap", permissionsMap);
        // modelAndView.addObject("genModPermissions", genericModulePermissions);
        modelAndView.addObject("modulesList", modulesList);

        return modelAndView;
    }

    @GetMapping(value = "/{moduleId}/layouts")
    public ModelAndView getLayoutsByModuleId(HttpServletRequest request, HttpServletResponse response,
            @NotNull @PathVariable Long moduleId)
            throws IOException {
        log.info("Fetching layouts for module Id : {}", moduleId);
        Long orgId = getUserDetails().getOrganizationDetails().getId();

        List<ModuleDTO> modulesList = moduleSettingService.getAllModulesByOrganizationId(orgId);
        List<LayoutDTO> layoutsList = moduleSettingService.getLayoutsForModuleId(moduleId);
        Map<Long, String> rolesMap = moduleSettingService.getRolesByOrgId(orgId);

        Set<Long> userIds = new HashSet<>();
        modulesList.forEach(module -> userIds.add(module.getUpdatedBy()));

        ModelAndView modelAndView = new ModelAndView("/settings/layoutsList");

        modelAndView.addObject("usersMap", vectorWebService.getUserDetailsByUserIds(userIds));
        modelAndView.addObject("rolesMap", rolesMap);
        modelAndView.addObject("layoutsList", layoutsList);
        modelAndView.addObject("modulesList", modulesList);
        modelAndView.addObject("selectedModuleId", moduleId);

        return modelAndView;
    }

    @GetMapping(value = "/{moduleId}/fields")
    public ModelAndView getFieldsByModuleId(HttpServletRequest request, HttpServletResponse response,
            @NotNull @PathVariable Long moduleId) {

        log.info("Fetching all fields for module id : {}", moduleId);
        Long orgId = getUserDetails().getOrganizationDetails().getId();

        List<ModuleDTO> modulesList = moduleSettingService.getAllModulesByOrganizationId(orgId);
        List<LayoutDTO> layoutsList = moduleSettingService.getLayoutsForModuleId(moduleId);
        Map<Long, List<String>> fieldToLayoutMappings = moduleSettingService.getAllFieldsToLayoutMappings(moduleId);
        List<FieldDTO> fieldsList = moduleSettingService.getAllFieldsByModuleId(moduleId);

        ModelAndView modelAndView = new ModelAndView("/settings/fieldsListing");

        modelAndView.addObject("fieldToLayoutMappings", fieldToLayoutMappings);
        modelAndView.addObject("modulesList", modulesList);
        modelAndView.addObject("selectedModuleId", moduleId);
        modelAndView.addObject("layoutsList", layoutsList);
        modelAndView.addObject("fieldsList", fieldsList);
        modelAndView.addObject("selectedModuleId", moduleId);

        return modelAndView;
    }

    @GetMapping(value = "/{moduleId}/field-permissions")
    public ModelAndView getFieldPermissionsByModuleId(HttpServletRequest request, HttpServletResponse response,
            @NotNull @PathVariable Long moduleId) throws Exception {

        log.info("Request to get field permissions list received");
        Long orgId = getUserDetails().getOrganizationDetails().getId();

        List<ModuleDTO> modulesList = moduleSettingService.getAllModulesByOrganizationId(orgId);
        Map<Long, String> rolesMap = moduleSettingService.getRolesByOrgId(orgId);
        List<FieldDTO> fieldsList = moduleSettingService.getAllFieldsByModuleId(moduleId);
        Map<Long, List<String>> fieldToLayoutMappings = moduleSettingService.getAllFieldsToLayoutMappings(moduleId);

        ModelAndView modelAndView = new ModelAndView("/settings/fieldsPermissions");

        modelAndView.addObject("modulesList", modulesList);
        modelAndView.addObject("selectedModuleId", moduleId);
        modelAndView.addObject("fieldsList", fieldsList);
        modelAndView.addObject("selectedModuleId", moduleId);
        modelAndView.addObject("rolesMap", rolesMap);
        modelAndView.addObject("fieldToLayoutMappings", fieldToLayoutMappings);

        return modelAndView;
    }

    @GetMapping(value = "/{moduleId}/layout/{layoutId}")
    public ModelAndView getLayoutById(HttpServletRequest request, HttpServletResponse response,
            @NotNull @PathVariable Long moduleId,
            @NotNull @PathVariable Long layoutId) throws Exception {

        UserDTO userDetails = getUserDetails();
        Long orgId = userDetails.getOrganizationDetails().getId();
        log.info("Received request to view layout edit page for layout id: {}, for user: {} and organization id: {}",
                layoutId,
                userDetails.getId(), orgId);

        Map<Long, String> rolesMap = moduleSettingService.getRolesByOrgId(orgId);
        PageLayoutRenderDTO pageLayoutRenderDTO = moduleSettingService.getPageLayoutById(moduleId, layoutId);

        List<ModuleDTO> modulesList = moduleSettingService.getAllModulesByOrganizationId(orgId);

        ModelAndView modelAndView = new ModelAndView("/module/addFieldLayout");

        modelAndView.addObject("modulesList", modulesList);
        modelAndView.addObject("selectedModuleId", moduleId);
        modelAndView.addObject("selectedModuleLabel", moduleSettingService.getModuleById(moduleId).getLabel());
        modelAndView.addObject("selectedLayoutId", layoutId);
        modelAndView.addObject("orgId", orgId);
        modelAndView.addObject("isTemplateLayout", false);
        modelAndView.addObject("fields",
                JsonUtil.writeValueAsString(moduleSettingService.getAllFieldsByModuleId(moduleId)));

        // sorting sections and fields
        pageLayoutRenderDTO.getLayout().getSections().sort((o1, o2) -> o1.getPosition().compareTo(o2.getPosition()));
        pageLayoutRenderDTO.getLayout().getSections().forEach(section -> {
            section.getFields().sort((o1, o2) -> o1.getPosition().compareTo(o2.getPosition()));
        });

        modelAndView.addObject("pageLayoutData", pageLayoutRenderDTO);
        modelAndView.addObject("rolesMap",
                moduleSettingService.getRolesMapForLayout(rolesMap, pageLayoutRenderDTO.getLayout()));

        return modelAndView;
    }

    @GetMapping(value = "/{moduleId}/field-dependencies")
    public ModelAndView getFieldDependenciesByModuleId(@NotNull @PathVariable Long moduleId) throws Exception {

        log.info("Request to get field dependencies for module id: {} list received", moduleId);
        UserDTO userDetails = getUserDetails();
        Long orgId = userDetails.getOrganizationDetails().getId();

        List<ModuleDTO> modulesList = moduleSettingService.getAllModulesByOrganizationId(orgId);
        Map<Long, String> rolesMap = moduleSettingService.getRolesByOrgId(orgId);
        Map<Long, List<FieldDTO>> layoutIdToFieldsMap = new HashMap<>();
        List<LayoutDTO> layoutsList = moduleSettingService.getLayoutsForModuleId(moduleId);
        for (LayoutDTO layout : layoutsList) {
            List<FieldDTO> fieldsList = moduleSettingService.getFieldsByUserRole(moduleId, layout.getId(),
                    userDetails.getRoles().get(0).getId());
            layoutIdToFieldsMap.put(layout.getId(), fieldsList);
        }
        List<FieldDependencyDTO> dependencies = moduleSettingService.getAllFieldDependenciesByModuleId(moduleId);
        Set<Long> userIds = new HashSet<>();
        dependencies.forEach(dependency -> userIds.add(dependency.getUpdatedBy()));

        ModelAndView modelAndView = new ModelAndView("/settings/fieldDependencies");

        modelAndView.addObject("modulesList", modulesList);
        modelAndView.addObject("layoutsList", layoutsList);
        modelAndView.addObject("selectedModuleId", moduleId);
        modelAndView.addObject("fieldsList", moduleSettingService.getAllFieldsByModuleId(moduleId));
        modelAndView.addObject("layoutIdToFieldsMap", JsonUtil.writeValueAsString(layoutIdToFieldsMap));
        modelAndView.addObject("selectedModuleId", moduleId);
        modelAndView.addObject("rolesMap", rolesMap);
        modelAndView.addObject("dependencies", dependencies);
        modelAndView.addObject("usersMap", vectorWebService.getUserDetailsByUserIds(userIds));

        return modelAndView;
    }

    @GetMapping(value = "/{moduleId}/field-dependency/create")
    public ModelAndView getCreateFieldDependencyModel(@Positive @NotNull @PathVariable Long moduleId,
            @Positive @NotNull @RequestParam("layoutId") Long layoutId,
            @Positive @NotNull @RequestParam("parentField") Long parentFieldId,
            @Positive @NotNull @RequestParam("childField") Long childFieldId) throws Exception {

        UserDTO userDetails = getUserDetails();
        Long orgId = userDetails.getOrganizationDetails().getId();

        log.info("fetching view to create field dependency for module id: {} in org id: {}", moduleId, orgId);

        List<ModuleDTO> modulesList = moduleSettingService.getAllModulesByOrganizationId(orgId);
        FieldDTO parentField = null;
        FieldDTO childField = null;
        List<FieldDTO> fieldsByLayoutId = moduleSettingService.getFieldsByUserRole(moduleId, layoutId,
                userDetails.getRoles().get(0).getId());

        for (FieldDTO field : fieldsByLayoutId) {
            if (field.getId().equals(parentFieldId)) {
                parentField = field;
            }
            if (field.getId().equals(childFieldId)) {
                childField = field;
            }
        }

        if (Objects.isNull(parentField) || Objects.isNull(childField)) {
            throw new RuntimeException(
                    "No field with id: " + (Objects.isNull(parentField) ? parentFieldId : childFieldId)
                            + " exists for layout id : " + layoutId + " in module id:" + moduleId);
        }

        if (childField.getFieldConf().getType().equals(FieldType.Name.CHECKBOX)) {
            throw new InvalidTypeException("Child field cannot be of type checkbox");
        }

        if ((!childField.getPermissions().get(FieldPermissionType.READ_WRITE)
                .contains(userDetails.getRoles().get(0).getId()))
                || (!parentField.getPermissions().get(FieldPermissionType.READ_WRITE)
                        .contains(userDetails.getRoles().get(0).getId()))) {
            throw new UnauthorizedException(
                    "User do not have READ-WRITE permission on the fields. So cannot create field dependency with these fields.");
        }

        if (Objects.nonNull(moduleSettingService.checkForCircularDependency(childFieldId, parentFieldId, layoutId))) {
            throw new ReverseMappingException(
                    "could not create field dependency as a reverse field dependency already exists in layout id: "
                            + layoutId);
        }

        if (Objects.nonNull(moduleSettingService.checkIfParentFieldExistsForAChildField(childFieldId, layoutId))) {
            throw new AlreadyExistsException(
                    "field dependency with child field id: " + childFieldId + " already exists");
        }

        ModelAndView modelAndView = new ModelAndView("/settings/createFieldDependency");

        modelAndView.addObject("modulesList", modulesList);
        modelAndView.addObject("selectedModuleId", moduleId);
        modelAndView.addObject("fields", fieldsByLayoutId);
        modelAndView.addObject("selectedModuleId", moduleId);
        modelAndView.addObject("parentField", parentField);
        modelAndView.addObject("layoutId", layoutId);
        modelAndView.addObject("childField", childField);

        return modelAndView;

    }

    @GetMapping(value = "/{moduleId}/field-dependency/{dependencyId}/edit")
    public ModelAndView getFieldDependencyEditModel(@Positive @NotNull @PathVariable("dependencyId") Long dependencyId,
            @Positive @NotNull @PathVariable("moduleId") Long moduleId) throws Exception {

        UserDTO userDetails = getUserDetails();
        Long orgId = userDetails.getOrganizationDetails().getId();

        List<ModuleDTO> modulesList = moduleSettingService.getAllModulesByOrganizationId(orgId);
        FieldDTO parentField = null;
        FieldDTO childField = null;
        FieldDependencyDTO dependency = moduleSettingService.getFieldDependencyById(dependencyId);
        if (Objects.isNull(dependency)) {
            throw new RuntimeException("Could not get field dependency with id: " + dependencyId);
        }
        List<FieldDTO> fieldsByLayoutId = moduleSettingService.getFieldsByUserRole(moduleId, dependency.getLayoutId(),
                userDetails.getRoles().get(0).getId());
        for (FieldDTO field : fieldsByLayoutId) {
            if (field.getId().equals(dependency.getParentFieldId())) {
                parentField = field;
            }
            if (field.getId().equals(dependency.getChildFieldId())) {
                childField = field;
            }
        }
        ModelAndView modelAndView = new ModelAndView("/settings/editDependency");

        modelAndView.addObject("modulesList", modulesList);
        modelAndView.addObject("selectedModuleId", moduleId);
        modelAndView.addObject("fields", fieldsByLayoutId);
        modelAndView.addObject("dependency", dependency);
        modelAndView.addObject("selectedModuleId", moduleId);
        modelAndView.addObject("parentField", parentField);
        modelAndView.addObject("childField", childField);

        return modelAndView;
    }

    @GetMapping(value = "{moduleId}/assignment-rules")
    public ModelAndView getAssignmentRulesByModuleId(@PathVariable("moduleId") Long moduleId) {
        UserDTO userDetails = getUserDetails();
        Long orgId = userDetails.getOrganizationDetails().getId();
        log.info("Fetching list of assignment rules for moduleId: {} and orgId: {}", moduleId, orgId);

        List<ModuleDTO> modulesList = moduleSettingService.getAllModulesByOrganizationId(orgId);
        Map<Long, String> rolesMap = moduleSettingService.getRolesByOrgId(orgId);
        List<LayoutDTO> layoutsList = moduleSettingService.getLayoutsForModuleId(moduleId);
        Set<Long> userIds = new HashSet<>();
        List<FieldDTO> moduleFields = moduleSettingService.getAllFieldsByModuleId(moduleId);
        List<String> userFields = vectorWebAPIService.getUserFields();
        List<ModuleDataAssignmentRuleDTO> assignmentRules = moduleSettingService.getAssignmentRulesByModuleId(moduleId);
        assignmentRules.forEach(rule -> userIds.add(rule.getUpdatedBy()));

        ModelAndView modelAndView = new ModelAndView("/settings/assignmentRules");
        modelAndView.addObject("modulesList", modulesList);
        modelAndView.addObject("assignmentRules", assignmentRules);
        modelAndView.addObject("moduleFields", moduleFields);
        modelAndView.addObject("userFields", userFields);
        modelAndView.addObject("layoutsList", layoutsList);
        modelAndView.addObject("selectedModuleId", moduleId);
        modelAndView.addObject("usersLabelMap", vectorWebService.getUserDetailsByUserIds(userIds));
        modelAndView.addObject("moduleFieldsList", JsonUtil.writeValueAsString(moduleFields));
        modelAndView.addObject("operatorsMap", JsonUtil.writeValueAsString(manageGroupsService.getOperatorsMap()));
        modelAndView.addObject("tagsList", JsonUtil.writeValueAsString(moduleServiceUI.getAllTagsByOrgId()));
        modelAndView.addObject("rolesMap",
                JsonUtil.writeValueAsString(
                        moduleSettingService.getRolesByOrgId(userDetails.getOrganizationDetails().getId())));
        modelAndView.addObject("listOfUsersInOrg",
                vectorWebAPIService.getAllUsersListByOrgAndProductId(userDetails.getOrganizationDetails().getId()));
        modelAndView.addObject("usersMap", JsonUtil
                .writeValueAsString(vectorWebAPIService
                        .getAllUserDetailsByOrgIdAndProductId(userDetails.getOrganizationDetails().getId())));
        modelAndView.addObject("groupsList",
                manageGroupsService.getAllGroupsByOrgId(userDetails.getOrganizationDetails().getId()));
        modelAndView.addObject("rolesList",
                vectorWebAPIService.getRolesListByOrgAndProductId(userDetails.getOrganizationDetails().getId()));
        return modelAndView;
    }

}
