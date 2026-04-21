package com.vector.ui.controller;
import java.util.ArrayList;
import java.util.List;
import java.util.NoSuchElementException;
import java.util.Objects;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.util.CollectionUtils;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.ModelAndView;

import com.vector.ui.commons.dto.UserDTO;
import com.vector.ui.commons.dto.module.LayoutDTO;
import com.vector.ui.commons.dto.module.ModuleDTO;
import com.vector.ui.commons.dto.module.data.ModuleDataDTO;
import com.vector.ui.commons.dto.module.render.PageLayoutRenderDTO;
import com.vector.ui.commons.dto.query.ModuleAssociationData;
import com.vector.ui.commons.enums.ModuleType;
import com.vector.ui.commons.util.JsonUtil;
import com.vector.ui.commons.util.Mappings;
import com.vector.ui.service.ModuleDataService;
import com.vector.ui.service.ModuleSettingService;
import com.vector.ui.service.VectorWebAPIService;
import com.vector.ui.service.comparator.ModuleDataAccessGroupsService;
import com.vector.ui.util.Constants;

import jakarta.servlet.http.HttpServletResponse;
import lombok.extern.slf4j.Slf4j;

@RestController
@Slf4j
@RequestMapping(value = Mappings.SETTING_MANAGE_USER)
public class ManageUserSettingsController extends BaseController {

    static final String USER_TAB = "user";
    static final String ROLE_TAB = "role";
    static final String GROUPS_TAB = "groups";

    @Autowired
    private ModuleSettingService moduleSettingService;

    @Autowired
    private ModuleDataAccessGroupsService manageGroupsService;

    @Autowired
    private VectorWebAPIService vectorWebAPIService;

    @Autowired
    private ModuleDataService moduleServiceUI;

    @GetMapping
    public ModelAndView getManageUserPage(HttpServletResponse response, @RequestParam("tab") String tab) {

        UserDTO user = getUserDetails();
        log.info("Manage Users page access request by userId: {}, tab: {} and loading integration js", user.getId(), tab);

        String url = Constants.VECTORWEB_INTEGRATION_JS_URI + "?m=";
        ModelAndView modelAndView = new ModelAndView("/settings/manageUsers/manageUsers");

        switch (tab) {
            case USER_TAB:
                url += USER_TAB;
                modelAndView.addObject("integrationUrl", url);
                break;
            case ROLE_TAB:
                url += ROLE_TAB;
                modelAndView.addObject("integrationUrl", url);
                break;
            case GROUPS_TAB:
                modelAndView.addObject("groupsList", manageGroupsService.getAllGroupsByOrgId(user.getOrganizationDetails().getId()));
                modelAndView.addObject("operatorsMap", JsonUtil.writeValueAsString(manageGroupsService.getOperatorsMap()));
                modelAndView.addObject("usersMap", JsonUtil
                        .writeValueAsString(vectorWebAPIService.getAllUserDetailsByOrgIdAndProductId(user.getOrganizationDetails().getId())));
                modelAndView.addObject("tagsList", JsonUtil.writeValueAsString(moduleServiceUI.getAllTagsByOrgId()));
                modelAndView.addObject("rolesMap",
                        JsonUtil.writeValueAsString(moduleSettingService.getRolesByOrgId(user.getOrganizationDetails().getId())));
                modelAndView.addObject("listOfUsersInOrg",
                        vectorWebAPIService.getAllUsersListByOrgAndProductId(user.getOrganizationDetails().getId()));
                modelAndView.addObject("rolesList", vectorWebAPIService.getRolesListByOrgAndProductId(user.getOrganizationDetails().getId()));
                modelAndView.addObject("moduleIdToFieldsMap",
                        JsonUtil.writeValueAsString(moduleSettingService.getModuleIdToFieldsMap(user.getOrganizationDetails().getId())));
                break;
        }

        List<ModuleDTO> modulesList = moduleSettingService.getAllModulesByOrganizationId(getUserDetails().getOrganizationDetails().getId());
        modelAndView.addObject("tab", tab);
        modelAndView.addObject("modulesList", modulesList);

        return modelAndView;
    }

    /**
     * usedId is 'docId'
     *
     * @return user customized form
     */
    @GetMapping(value = "/{userId}")
    public ModelAndView addConfigureUserDetailsInModel(@PathVariable("userId") String docId) {
        ModelAndView editUserModelView = new ModelAndView("/modulesCommonComponents/userExtendedForm");
        UserDTO userDetails = getUserDetails();
        Long orgId = userDetails.getDefaultOrgId();
        Long userRoleId = (!org.springframework.util.CollectionUtils.isEmpty(userDetails.getRoles())) ? userDetails.getRoles().get(0).getId() : null;

        List<ModuleDTO> modulesList = moduleSettingService.getAllModulesByOrganizationId(orgId);
        ModuleDTO moduleDTO = modulesList.stream().filter(e -> e.getType().equals(ModuleType.USER)).findFirst().get();
        var moduleId = moduleDTO.getId();

        log.info("Request recieved to get details for doc with id : {} with organization Id : {}", docId, orgId);

        List<LayoutDTO> layoutsList = moduleServiceUI.getLayoutsForModuleId(moduleId);
        Long layoutIdForCurrentUser = moduleServiceUI.getActiveLayoutForUser(layoutsList, userRoleId);
        if (null == layoutIdForCurrentUser) {
            editUserModelView.addObject("pageLayout", null);
            editUserModelView.addObject("modulesList", modulesList);
            return editUserModelView;

        }
        ModuleDataDTO moduleData = moduleServiceUI.getModuleDataById(docId, moduleId);

        if (Objects.isNull(moduleData)) {
            moduleData = moduleServiceUI.createUserDocument(moduleId, docId);
        }

        if (Objects.isNull(moduleData)) {
            throw new NoSuchElementException(String.format("No such user document found with id: %s ", docId));
        }

        List<ModuleAssociationData> associationsOfModuleData = moduleData.getModuleData();
        List<ModuleDataDTO> associatedDocuments = new ArrayList<>();
        if (!CollectionUtils.isEmpty(associationsOfModuleData)) {
        for (ModuleAssociationData association : associationsOfModuleData) {
            ModuleDataDTO doc = moduleServiceUI.getModuleDataById(association.getDocId(), moduleId);
            associatedDocuments.add(doc);
        }}

        PageLayoutRenderDTO pageLayoutDTO = moduleSettingService.getPageLayoutById(moduleId, layoutIdForCurrentUser);
        // sorting sections and fields
        pageLayoutDTO.getLayout().getSections().sort((o1, o2) -> o1.getPosition().compareTo(o2.getPosition()));
        pageLayoutDTO.getLayout().getSections().forEach(section -> {
            section.getFields().sort((o1, o2) -> o1.getPosition().compareTo(o2.getPosition()));
        });

        editUserModelView.addObject("userRoleId", userRoleId);
        editUserModelView.addObject("leadId", docId);
        editUserModelView.addObject("lead", moduleData);
        editUserModelView.addObject("associatedDocuments", associatedDocuments);
        editUserModelView.addObject("pageLayout", pageLayoutDTO);
        editUserModelView.addObject("pageLayoutJSON", JsonUtil.writeValueAsString(pageLayoutDTO));
        editUserModelView.addObject("moduleId", moduleId);
        editUserModelView.addObject("layoutId", layoutIdForCurrentUser);
        editUserModelView.addObject("modulesList", modulesList);

        return editUserModelView;

    }
}
