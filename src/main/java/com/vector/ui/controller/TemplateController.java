package com.vector.ui.controller;
import java.io.IOException;
import java.util.ArrayList;
import java.util.Collections;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Set;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.util.CollectionUtils;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.servlet.ModelAndView;
import org.springframework.web.util.UriComponentsBuilder;

import com.vector.ui.commons.dto.IndustryType;
import com.vector.ui.commons.dto.OrgRole;
import com.vector.ui.commons.dto.UserDTO;
import com.vector.ui.commons.dto.module.FieldDTO;
import com.vector.ui.commons.dto.module.LayoutDTO;
import com.vector.ui.commons.dto.module.ModuleDTO;
import com.vector.ui.commons.dto.module.TagDTO;
import com.vector.ui.commons.dto.module.TemplateAuditLogDTO;
import com.vector.ui.commons.dto.module.render.PageLayoutRenderDTO;
import com.vector.ui.commons.dto.query.Filter;
import com.vector.ui.commons.dto.query.ModuleLinksPageDTO;
import com.vector.ui.commons.dto.query.SearchQuery;
import com.vector.ui.commons.dto.query.Sort;
import com.vector.ui.commons.dto.workflow.WorkflowBotDTO;
import com.vector.ui.commons.enums.ModuleType;
import com.vector.ui.commons.enums.OperatorType;
import com.vector.ui.commons.enums.TemplateCheckpoint;
import com.vector.ui.commons.util.Mappings;
import com.vector.ui.dto.TemplateDTO;
import com.vector.ui.dto.TemplateObject;
import com.vector.ui.dto.TemplateRoleDTO;
import com.vector.ui.service.ModuleSettingService;
import com.vector.ui.service.TemplateService;
import com.vector.ui.service.VectorWebAPIService;
import com.vector.ui.service.WorkflowService;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.constraints.NotNull;
import lombok.extern.slf4j.Slf4j;

@Slf4j
@Controller
@RequestMapping("/templates")
public class TemplateController extends BaseController {

    @Autowired
    private TemplateService templateService;

    @Autowired
    private VectorWebAPIService vectorWebService;

    @Autowired
    private WorkflowService workflowService;

    @Autowired
    private ModuleSettingService moduleSettingService;

    private static final String REQUEST_PARAM_WORKFLOW = "pipelineId";
    private static final String REQUEST_PARAM_MODULE = "moduleId";

    private static final String TEMPLATE_PATH = "/adminTemplates";
    private static final String TEMPLATES_LIST = TEMPLATE_PATH + "/templatesListing";
    private static final String TEMPLATES_DRAFT_LIST = TEMPLATE_PATH + "/templatesDraftListing";
    private static final String DEFINE_TEMPLATE = TEMPLATE_PATH + "/defineTemplate";
    private static final String ROLES_LIST = TEMPLATE_PATH + "/templateRolesList";
    private static final String MODULES_LIST = TEMPLATE_PATH + "/templateModulesList";
    private static final String PIPELINES_EMPTY_VIEW = TEMPLATE_PATH + "/templatePipelinesEmptyView";
    private static final String PIPELINES_LIST_VIEW = TEMPLATE_PATH + "/templatePipelinesListView";
    private static final String REPORTS_EMPTY_VIEW = TEMPLATE_PATH + "/templateEmptyReport";
    private static final String TEMPLATE_WORKFLOW = TEMPLATE_PATH + "/templateWorkflow";
    private static final String MODULE_LINKS = TEMPLATE_PATH + "/linkModules";
    private static final String VERSION_HISTORY = TEMPLATE_PATH + "/versionHistory";
    private static final String CUSTOMISE_MODULE_CARD = TEMPLATE_PATH + "/customizeTemplateModuleCard";

    @GetMapping
    public ModelAndView getTemplatesList(HttpServletRequest request, HttpServletResponse response) throws IOException {

        log.info("Request recieved to fetch all templates/drafts");
        ModelAndView modelAndView = new ModelAndView(TEMPLATE_PATH + "/templatesWrapper");

        SearchQuery queryObject = new SearchQuery();

        Sort sort = new Sort("label", "ASC");
        queryObject.setSort(sort);

        List<Filter> filters = new ArrayList<>();
        Filter filter = new Filter("label", OperatorType.EQUALS, 0l);
        filters.add(filter);
        queryObject.setFilters(filters);

        TemplateObject draftTemplateObject = templateService.getAllDraftTemplatesByQuery(queryObject);

        TemplateObject templateObject = templateService.getAllTemplatesByQuery(queryObject);

        List<TemplateDTO> templates = templateObject.getTemplates();
        List<TemplateDTO> draftTemplates = draftTemplateObject.getTemplates();

        Long totalTemplatesCount = templateObject.getTotalTemplatesCount();
        Long totalDraftTemplatesCount = draftTemplateObject.getTotalTemplatesCount();

        List<IndustryType> industries = templateService.getIndustryTypes();
        Map<IndustryType, Long> industryToUsageCountMap = templateService.getIndustryToUsageCountMap(industries,
                templates);
        Map<Long, Long> templateUsageMap = templateService.getTemplateUsageMap();

        Set<Long> userIds = new HashSet<>();
        templates.forEach(template -> userIds.add(template.getUpdatedBy()));
        draftTemplates.forEach(template -> userIds.add(template.getUpdatedBy()));

        modelAndView.addObject("templates", templates);
        modelAndView.addObject("draftTemplates", draftTemplates);
        modelAndView.addObject("totalTemplatesCount", totalTemplatesCount);
        modelAndView.addObject("totalDraftTemplatesCount", totalDraftTemplatesCount);
        modelAndView.addObject("templateUsageMap", templateUsageMap);
        modelAndView.addObject("industries", industries);
        modelAndView.addObject("industryToUsageCountMap", industryToUsageCountMap);
        modelAndView.addObject("usersMap", Map.of(1l, "john"));

        return modelAndView;
    }

    @PostMapping(value = "/list")
    public ModelAndView getTemplatesListView(HttpServletRequest request, HttpServletResponse response,
            @RequestBody SearchQuery queryObject) {
        log.info("Fetching templates according to filters and sort parameter : {}", queryObject);
        ModelAndView modelAndView = new ModelAndView(TEMPLATES_LIST);
        TemplateObject templateObject = templateService.getAllTemplatesByQuery(queryObject);

        List<TemplateDTO> templates = templateObject.getTemplates();
        Long totalTemplatesCount = templateObject.getTotalTemplatesCount();
        List<IndustryType> industries = templateService.getIndustryTypes();
        Map<IndustryType, Long> industryToUsageCountMap = templateService.getIndustryToUsageCountMap(industries,
                templates);
        Map<Long, Long> templateUsageMap = templateService.getTemplateUsageMap();

        Set<Long> userIds = new HashSet<>();
        templates.forEach(template -> userIds.add(template.getUpdatedBy()));

        modelAndView.addObject("templates", templates);
        modelAndView.addObject("totalTemplatesCount", totalTemplatesCount);
        modelAndView.addObject("templateUsageMap", templateUsageMap);
        modelAndView.addObject("industries", industries);
        modelAndView.addObject("industryToUsageCountMap", industryToUsageCountMap);
        modelAndView.addObject("usersMap", vectorWebService.getUserDetailsByUserIds(userIds));
        return modelAndView;
    }

    @PostMapping(value = "/drafts/list")
    public ModelAndView getDraftTemplatesListView(HttpServletRequest request, HttpServletResponse response,
            @RequestBody SearchQuery queryObject) {
        log.info("Fetching draft templates according to pagination: {}", queryObject);
        ModelAndView modelAndView = new ModelAndView(TEMPLATES_DRAFT_LIST);
        TemplateObject templateObject = templateService.getAllDraftTemplatesByQuery(queryObject);

        List<TemplateDTO> templates = templateObject.getTemplates();
        Long totalTemplatesCount = templateObject.getTotalTemplatesCount();
        List<IndustryType> industries = templateService.getIndustryTypes();
        Map<Long, Long> templateUsageMap = templateService.getTemplateUsageMap();

        Set<Long> userIds = new HashSet<>();
        templates.forEach(template -> userIds.add(template.getUpdatedBy()));

        modelAndView.addObject("draftTemplates", templates);
        modelAndView.addObject("totalDraftTemplatesCount", totalTemplatesCount);
        modelAndView.addObject("templateUsageMap", templateUsageMap);
        modelAndView.addObject("industries", industries);
        modelAndView.addObject("usersMap", vectorWebService.getUserDetailsByUserIds(userIds));
        return modelAndView;
    }

    @GetMapping("/define")
    public ModelAndView getDefineNewTemplateForm(HttpServletRequest request, HttpServletResponse response) {
        ModelAndView defineTemplateView = new ModelAndView(DEFINE_TEMPLATE);

        List<IndustryType> industries = templateService.getIndustryTypes();
        List<String> teamsSizes = templateService.getListOfTeamSizes();
        List<TagDTO> tags = templateService.getTagsForTemplates();

        defineTemplateView.addObject("industries", industries);
        defineTemplateView.addObject("teamSizes", teamsSizes);
        defineTemplateView.addObject("tags", tags);

        return defineTemplateView;
    }

    @PostMapping(value = "/define")
    public void createTemplate(HttpServletRequest request, HttpServletResponse response,
            @ModelAttribute("templateDto") TemplateDTO templateDto) throws IOException {

        UserDTO userDetails = getUserDetails();
        log.info("Request recieved to create new Template with Details: {}, by UserId: {}", templateDto,
                userDetails.getId());

        Long createdTemplateId = templateService.createTemplate(templateDto, userDetails);
        if (Objects.nonNull(createdTemplateId)) {
            response.sendRedirect("/templates/" + createdTemplateId + "/roles");
        } else {
            response.sendRedirect("/error?message=not_created");
        }
    }

    @GetMapping(value = "/{templateId}/define")
    public ModelAndView getEditTemplateForm(HttpServletRequest request, HttpServletResponse response,
            @PathVariable Long templateId) {
        ModelAndView modelAndView = new ModelAndView(DEFINE_TEMPLATE);

        TemplateDTO templateDetail = templateService.getTemplateById(templateId);

        List<IndustryType> industries = templateService.getIndustryTypes();
        List<String> teamsSizes = templateService.getListOfTeamSizes();
        List<TagDTO> tags = templateService.getTagsForTemplates();

        modelAndView.addObject("industries", industries);
        modelAndView.addObject("teamSizes", teamsSizes);
        modelAndView.addObject("tags", tags);
        modelAndView.addObject("templateDetail", templateDetail);

        return modelAndView;

    }

    @GetMapping(value = "/{templateId}/edit")
    public ModelAndView editTemplateForm(HttpServletRequest request, HttpServletResponse response,
            @PathVariable Long templateId) {
        ModelAndView modelAndView = new ModelAndView(DEFINE_TEMPLATE);

        TemplateDTO templateDetail = templateService.getTemplateInEditById(templateId);

        List<IndustryType> industries = templateService.getIndustryTypes();
        List<String> teamsSizes = templateService.getListOfTeamSizes();
        List<TagDTO> tags = templateService.getTagsForTemplates();

        modelAndView.addObject("industries", industries);
        modelAndView.addObject("teamSizes", teamsSizes);
        modelAndView.addObject("tags", tags);
        modelAndView.addObject("templateDetail", templateDetail);

        return modelAndView;

    }

    @PostMapping(value = "/{templateId}/define")
    public void updateTemplate(HttpServletRequest request, HttpServletResponse response,
            @ModelAttribute("templateDto") TemplateDTO templateDto, @PathVariable("templateId") Long templateId)
            throws IOException {
        log.info("Updating template: {} with details : {}", templateId, templateDto);

        Long createdTemplateId = templateService.updateTemplate(templateId, templateDto);
        if (Objects.nonNull(createdTemplateId)) {
            response.sendRedirect("https://" + request.getServerName() + "/templates/" + createdTemplateId + "/roles");
        } else {
            response.sendRedirect("https://" + request.getServerName() + "/error?message=not_created");
        }
    }

    @GetMapping("/{templateId}/roles")
    public ModelAndView getTemplateRoles(HttpServletRequest request, HttpServletResponse response,
            @PathVariable("templateId") Long templateId) {

        UserDTO userDetails = getUserDetails();
        if (!isTemplateExist(templateId)) {
            throw new RuntimeException();
        }
        log.info("Fetching roles for TemplateId: {}, UserId: {}", templateId, userDetails.getId());

        ModelAndView modelAndView = new ModelAndView(ROLES_LIST);

        List<OrgRole> vectorGlobalRoles = templateService.getGlobalRoles();

        List<OrgRole> templateExistingRoles = templateService.getRolesByTemplateId(templateId);

        List<TemplateRoleDTO> roles = getRoles(templateExistingRoles);

        List<OrgRole> filterGlobalRoles = vectorGlobalRoles.stream()
                .filter(vectorRole -> !templateExistingRoles.contains(vectorRole))
                .collect(Collectors.toList());

        modelAndView.addObject("globalRoles", filterGlobalRoles);
        modelAndView.addObject("templateRoles", roles);
        modelAndView.addObject("templateId", templateId);
        return modelAndView;
    }

    private List<TemplateRoleDTO> getRoles(List<OrgRole> templateExistingRoles) {

        List<Long> userIds = templateExistingRoles.stream().map(OrgRole::getCreatedBy).collect(Collectors.toList());

        Map<Long, String> userNamesByUserIds = vectorWebService.getUserNamesByUserIds(userIds);

        return templateExistingRoles.stream().map(role -> {
            TemplateRoleDTO templateRoleDTO = new TemplateRoleDTO();
            templateRoleDTO.setId(role.getId());
            templateRoleDTO.setName(role.getName());
            templateRoleDTO.setCreatedByUserId(role.getCreatedBy());
            templateRoleDTO.setCreatedByUserName(userNamesByUserIds.get(role.getCreatedBy()));
            templateRoleDTO.setCreatedAt(role.getCreatedAt());
            templateRoleDTO.setDescription(role.getDescription());
            return templateRoleDTO;
        }).collect(Collectors.toList());

    }

    @PostMapping("/{templateId}/roles/{roleId}")
    public ResponseEntity<Boolean> assosiateTemplateRolesOnDrop(HttpServletRequest request,
            HttpServletResponse response,
            @PathVariable("templateId") Long templateId, @PathVariable("roleId") Long roleId) throws IOException {
        if (!isTemplateExist(templateId)) {
            throw new RuntimeException();
        }
        log.info("Associating role : {} for new template with id: {}", roleId, templateId);
        return ResponseEntity.ok(templateService.associateRolesWithTemplate(templateId, roleId));
    }

    @PostMapping("/{templateId}/role/new")
    public ResponseEntity<TemplateRoleDTO> createRole(HttpServletRequest request, HttpServletResponse response,
            @PathVariable("templateId") Long templateId, @RequestBody OrgRole roleDTO) throws IOException {
        if (!isTemplateExist(templateId)) {
            throw new RuntimeException();
        }

        UserDTO userDetails = getUserDetails();

        log.info("Creating new role with details : {} and associating with template id : {}", roleDTO, templateId);
        OrgRole createdRole = templateService.createRoleAndAssociateWithTemplate(userDetails, roleDTO, templateId);


        return ResponseEntity
                .ok(new TemplateRoleDTO(createdRole.getId(), createdRole.getName(), createdRole.getDescription(),
                        createdRole.getCreatedBy(), userDetails.getFullName(), createdRole.getCreatedAt()));
    }

    @PutMapping("/{templateId}/role/{roleId}")
    public ResponseEntity<OrgRole> updateRole(HttpServletRequest request, HttpServletResponse response,
            @PathVariable("templateId") Long templateId, @PathVariable("roleId") Long roleId, @RequestBody OrgRole roleDTO)
            throws IOException {

        if (!isTemplateExist(templateId)) {
            throw new RuntimeException();
        }
        log.info("Updating role with id: {} to : {} and associating with template id : {}", roleId, roleDTO,
                templateId);
        Boolean isRoleRemoved = templateService.removeRoleFromTemplate(templateId, roleId);

        if (isRoleRemoved) {
            return ResponseEntity
                    .ok(templateService.createRoleAndAssociateWithTemplate(getUserDetails(), roleDTO, templateId));
        }
        return ResponseEntity.ok(null);
    }

    @GetMapping(value = "/{templateId}/reports")
    public ModelAndView getReports(HttpServletRequest request, HttpServletResponse response,
            @PathVariable("templateId") Long templateId) {

        ModelAndView reportsEmptyView = new ModelAndView(REPORTS_EMPTY_VIEW);
        return reportsEmptyView;
    }

    @GetMapping(value = "/{templateId}/pipelines")
    public ModelAndView getPipelines(HttpServletRequest request, HttpServletResponse response,
            @PathVariable("templateId") Long templateId)
            throws IOException {

        log.info("Request received on Template controller, Getting all pipelines of Template: {}", templateId);

        List<WorkflowBotDTO> workflows = Collections.emptyList();
        List<ModuleDTO> modules = templateService.getTemplateModulesByTemplateId(templateId);

        if (CollectionUtils.isEmpty(modules)) {
            response.sendRedirect("https://" + request.getServerName() + "/templates/" + templateId + "/modules");
        }

        return getPipelineListView(templateId, workflows, modules);
    }

    private ModelAndView getPipelineListView(Long templateId, List<WorkflowBotDTO> workflows, List<ModuleDTO> modules) {
        ModelAndView pipelineListView = new ModelAndView(PIPELINES_LIST_VIEW);
        pipelineListView.addObject("templateId", templateId);
        pipelineListView.addObject("modulesList", modules);
        pipelineListView.addObject("workflows", workflows);
        return pipelineListView;
    }

    private ModelAndView getNoPipelinesView(Long templateId, List<ModuleDTO> modules) {
        ModelAndView emptyPipelineView = new ModelAndView(PIPELINES_EMPTY_VIEW);
        emptyPipelineView.addObject("templateId", templateId);
        emptyPipelineView.addObject("modulesList", modules);
        return emptyPipelineView;
    }

    @PostMapping("/{templateId}/pipeline")
    public void createWorkflow(HttpServletRequest request, HttpServletResponse response,
            @ModelAttribute WorkflowBotDTO workflowBotDto,
            @PathVariable("templateId") Long templateId, UriComponentsBuilder builder) throws Exception {

        UserDTO userDetails = getUserDetails();
        userDetails.getOrganizationDetails().setId(templateId);
        Long orgId = userDetails.getOrganizationDetails().getId();

        log.info("Request recieved to create new workflow for template Id: {} and User Id: {} with WorkflowDTO: {} ",
                orgId,
                userDetails.getId(), workflowBotDto);

        workflowBotDto.setOrganizationId(templateId);
        workflowBotDto.setChannelType("Channel");
        if (Objects.isNull(workflowBotDto.getId())) {
            WorkflowBotDTO createdWorkflow = workflowService.createWorkflow(templateId, userDetails, workflowBotDto);

            if (Objects.isNull(createdWorkflow)) {
                throw new Exception("Could not create workflow");
            } else {

                templateService.associateWorkflowWithTemplate(templateId, createdWorkflow);
                response.sendRedirect("https://" + request.getServerName() + "/templates/" + templateId + "/module/"
                        + createdWorkflow.getModuleId() + "/pipeline/" + createdWorkflow.getId());
            }
        } else {
            workflowService.updateWorkflow(workflowBotDto, userDetails);
            response.sendRedirect("https://" + request.getServerName() + "/templates/" + templateId + "/pipelines");
        }
    }

    @GetMapping("/{templateId}/module/{moduleId}/pipeline/{pipelineId}")
    public ModelAndView openWorkflow(HttpServletRequest request, HttpServletResponse response,
            @PathVariable("templateId") Long templateId,
            @PathVariable("moduleId") Long moduleId, @PathVariable("pipelineId") Long workflowId) {
        log.info("Going to load integration.js for moduleId: {} with details workflowId: {} ", moduleId, workflowId);

        String integrationUrl = "/wb/clm/integration.js" + "?" + REQUEST_PARAM_WORKFLOW + "=" + workflowId + "&"
                + REQUEST_PARAM_MODULE
                + "=" + moduleId + "&" + "organizationId" + "=" + templateId;

        List<ModuleDTO> modules = templateService.getTemplateModulesByTemplateId(templateId);

        ModelAndView workflowView = new ModelAndView(TEMPLATE_WORKFLOW);
        workflowView.addObject("integrationUrl", integrationUrl);
        workflowView.addObject("modulesList", modules);
        return workflowView;
    }

    @GetMapping("/{templateId}/modules/save-draft")
    public ResponseEntity<Boolean> saveModulesAsDraft(@PathVariable("templateId") Long templateId) {
        if (!isTemplateExist(templateId)) {
            throw new RuntimeException();
        }
        return ResponseEntity.ok(templateService.saveModulesAsDraft(templateId));
    }

    @GetMapping("/{templateId}/modules")
    public ModelAndView getModules(HttpServletRequest request, HttpServletResponse response,
            @PathVariable("templateId") Long templateId) {
        if (!isTemplateExist(templateId)) {
            throw new RuntimeException();
        }
        log.info("Fetching modules for new template");
        ModelAndView modelAndView = new ModelAndView(MODULES_LIST);

        List<ModuleDTO> globalModules = templateService.getGlobalModules();
        List<ModuleDTO> templateModules = templateService.getTemplateModulesByTemplateId(templateId);
        if (CollectionUtils.isEmpty(templateModules)) {
            templateModules = new ArrayList<>();
        }

        for (ModuleDTO module : templateModules) {
            if (globalModules.contains(module)) {
                globalModules.remove(module);
            }
        }
        List<Long> moduleIdsList = templateModules.parallelStream().map(ModuleDTO::getId).collect(Collectors.toList());
        List<LayoutDTO> layouts = templateService.getLayoutsByModuleIds(moduleIdsList);
        List<OrgRole> templateRoles = templateService.getRolesByTemplateId(templateId);

        Set<Long> userIds = new HashSet<>();
        templateModules.forEach(module -> userIds.add(module.getUpdatedBy()));
        globalModules.forEach(module -> userIds.add(module.getUpdatedBy()));

        Map<Long, String> permissionsMap = moduleSettingService.getAllPermissionsByModuleType(ModuleType.GENERIC);
        Set<Long> genericModulePermissions = permissionsMap.keySet();
        Map<String, List<Long>> moduleIdToSharedToRoleLabelMap = templateService.getModuleIdToSharedToRoleLabelMap(
                templateModules, permissionsMap, templateRoles);

        modelAndView.addObject("globalModules", globalModules);
        modelAndView.addObject("templateModules", templateModules);
        modelAndView.addObject("layouts", layouts);
        modelAndView.addObject("templateRoles", templateRoles);
        modelAndView.addObject("templateId", templateId);
        modelAndView.addObject("usersMap", vectorWebService.getUserDetailsByUserIds(userIds));
        modelAndView.addObject("permissionsMap", permissionsMap);
        modelAndView.addObject("genericModulePermissions", genericModulePermissions);
        // modelAndView.addObject("moduleIdToSharedToRoleLabelMap", moduleIdToSharedToLabelMap);

        return modelAndView;
    }

    @GetMapping(value = "/{templateId}/module/{moduleId}/create-layout")
    public void createLayoutForModuleId(HttpServletRequest request, HttpServletResponse response,
            @PathVariable("templateId") Long templateId, @NotNull @PathVariable Long moduleId) throws IOException {
        if (!isTemplateExist(templateId)) {
            throw new RuntimeException();
        }
        log.info("Creting layouts for module Id : {} and template id: {}", moduleId, templateId);

        List<LayoutDTO> layouts = moduleSettingService.getDraftLayoutsForModuleId(moduleId);
        if (!layouts.isEmpty()) {
            response.sendRedirect("/settings/module/" + moduleId + "/layouts");
            return;
        }

        Long layoutId = templateService.createDefaultDraftLayoutForModuleInTemplate(moduleId, templateId);

        response.sendRedirect("/templates/" + templateId + "/module/" + moduleId + "/layout/" + layoutId);
    }

    @GetMapping(value = "/{templateId}/module/{moduleId}/layout/{layoutId}")
    public ModelAndView getLayoutById(HttpServletRequest request, HttpServletResponse response,
            @NotNull @PathVariable("templateId") Long templateId, @NotNull @PathVariable("moduleId") Long moduleId,
            @NotNull @PathVariable("layoutId") Long layoutId) throws Exception {
        if (!isTemplateExist(templateId)) {
            throw new RuntimeException();
        }

        ModelAndView modelAndView = new ModelAndView("/module/addFieldLayout");

        PageLayoutRenderDTO pageLayoutRenderDTO = moduleSettingService.getDraftPageLayoutById(moduleId, layoutId);
        List<ModuleDTO> templateModules = templateService.getTemplateModulesByTemplateId(templateId);

        modelAndView.addObject("selectedModuleId", moduleId);
        modelAndView.addObject("selectedModuleLabel", moduleSettingService.getDraftModuleById(moduleId).getLabel());
        modelAndView.addObject("selectedLayoutId", layoutId);
        modelAndView.addObject("templateModules", templateModules);
        modelAndView.addObject("templateId", templateId);
        modelAndView.addObject("isTemplateLayout", true);

        pageLayoutRenderDTO.getLayout().getSections().sort((o1, o2) -> o1.getPosition().compareTo(o2.getPosition()));
        pageLayoutRenderDTO.getLayout().getSections().forEach(section -> {
            section.getFields().sort((o1, o2) -> o1.getPosition().compareTo(o2.getPosition()));
        });

        modelAndView.addObject("pageLayoutData", pageLayoutRenderDTO);

        return modelAndView;
    }

    @GetMapping(value = "/{templateId}/module-links/{pageNum}")
    public ModelAndView getLinkModulesForFirstPage(HttpServletRequest request, HttpServletResponse response,
            @NotNull @PathVariable("templateId") Long templateId, @NotNull @PathVariable("pageNum") int pageNum)
            throws Exception {
        if (!isTemplateExist(templateId)) {
            throw new RuntimeException();
        }
        log.info("Fetching modules link for template id : {} for page number: {}", templateId, pageNum);
        ModelAndView modelAndView = new ModelAndView(MODULE_LINKS);

        SearchQuery queryObject = new SearchQuery();
        queryObject.setNumRecords(10);
        queryObject.setPageNumber(pageNum);
        ModuleLinksPageDTO templateModulePageDTO = templateService.getModuleLinkPage(templateId, queryObject);
        List<ModuleDTO> templateModules = templateService.getTemplateModulesByTemplateId(templateId);
        if (templateModules.size() < 2) {
            throw new Exception("There should be atleast 2 modules in order to setup module links");
        }

        Set<Long> userIds = new HashSet<>();
        templateModules.forEach(module -> userIds.add(module.getUpdatedBy()));
        templateModulePageDTO.getModuleLinks().forEach(link -> userIds.add(link.getUpdatedBy()));

        modelAndView.addObject("moduleLinkObjectsList", templateModulePageDTO.getModuleLinks());
        modelAndView.addObject("moduleLinksCount", templateModulePageDTO.getTotalModuleLinksCount());
        modelAndView.addObject("templateModules", templateModules);
        modelAndView.addObject("usersMap", vectorWebService.getUserDetailsByUserIds(userIds));

        return modelAndView;
    }

    @PostMapping(value = "/{templateId}/module-links/{pageNum}")
    public ModelAndView getLinkModulesByPageNumber(HttpServletRequest request, HttpServletResponse response,
            @NotNull @PathVariable("templateId") Long templateId, @NotNull @PathVariable("pageNum") int pageNum) {
        if (!isTemplateExist(templateId)) {
            throw new RuntimeException();
        }
        log.info("Fetching modules link for template id : {} for page number: {}", templateId, pageNum);
        ModelAndView modelAndView = new ModelAndView(TEMPLATE_PATH + "/templateLinkModulesList");

        SearchQuery queryObject = new SearchQuery();
        queryObject.setNumRecords(10);
        queryObject.setPageNumber(pageNum);
        ModuleLinksPageDTO templateModulePageDTO = templateService.getModuleLinkPage(templateId, queryObject);
        List<ModuleDTO> templateModules = templateService.getTemplateModulesByTemplateId(templateId);
        Set<Long> userIds = new HashSet<>();
        templateModules.forEach(module -> userIds.add(module.getUpdatedBy()));

        modelAndView.addObject("moduleLinkObjectsList", templateModulePageDTO.getModuleLinks());
        modelAndView.addObject("moduleLinksCount", templateModulePageDTO.getTotalModuleLinksCount());
        modelAndView.addObject("templateModules", templateModules);
        modelAndView.addObject("usersMap", vectorWebService.getUserDetailsByUserIds(userIds));

        return modelAndView;
    }

    private boolean isTemplateExist(Long templateId) {
        log.info("Checking if requested template id is valid or not");
        return templateService.isTemplateExist(templateId);
    }

    @GetMapping("/{templateId}")
    public void editTemplate(HttpServletRequest request, HttpServletResponse response,
            @PathVariable("templateId") Long templateId)
            throws IOException {

        String domain = request.getServerName();
        TemplateCheckpoint currentCheckpoint = templateService.getTemplateCheckpoint(templateId);

        if (Objects.isNull(currentCheckpoint)) {
            response.sendRedirect("/error");
        } else {
            switch (currentCheckpoint) {
                case DEFINE:
                    response.sendRedirect("https://" + domain + "/templates/" + templateId + "/define");
                    break;
                case ROLES:
                    response.sendRedirect("https://" + domain + "/templates/" + templateId + "/roles");
                    break;
                case MODULES:
                    response.sendRedirect("https://" + domain + "/templates/" + templateId + "/modules");
                    break;
                case PIPELINE:
                    response.sendRedirect("https://" + domain + "/templates/" + templateId + "/pipelines");
                    break;
                case REPORTS:
                    response.sendRedirect("https://" + domain + "/templates/" + templateId + "/reports");
                    break;
                case DASHBOARDS:
                    response.sendRedirect("https://" + domain + "/templates/" + templateId + "/dashboards");
                    break;
                default:
                    response.sendRedirect("/templates");
                    break;
            }
        }
    }

    @GetMapping(value = "/{templateId}/revision-history")
    public ModelAndView getRevisionHistoryForTemplate(@PathVariable("templateId") Long templateId,
            @RequestParam("pageNum") Long pageNumber) {
        log.info("Fetching revision history for template id : {}", templateId);

        ModelAndView modelAndView = new ModelAndView(VERSION_HISTORY);
        List<IndustryType> industries = templateService.getIndustryTypes();
        TemplateDTO template = templateService.getPublishedTemplateById(templateId);
        List<IndustryType> templateIndustries = new ArrayList<>();
        for (IndustryType industry : industries) {
            if (template.getIndustries().contains(industry.getId())) {
                templateIndustries.add(industry);
            }
        }
        Map<String, List<TemplateAuditLogDTO>> logs = templateService.getRevisionHistoryByTemplateId(templateId);
        Set<Long> userIds = new HashSet<>();
        for (Map.Entry<String, List<TemplateAuditLogDTO>> entry : logs.entrySet()) {
            entry.getValue().forEach(log -> userIds.add(log.getUpdatedBy()));
        }
        modelAndView.addObject("template", template);
        modelAndView.addObject("templateIndustries", templateIndustries);
        modelAndView.addObject("dateToLogsMap", logs);
        modelAndView.addObject("usersMap", vectorWebService.getUserDetailsByUserIds(userIds));

        return modelAndView;
    }

    @GetMapping(value = "/{templateId}/customize-module-card/{moduleId}")
    public ModelAndView getCustomizeModuleCardView(@PathVariable("templateId") Long templateId,
            @NotNull @PathVariable("moduleId") Long moduleId) {
        log.info("Fetching module card details for module id : {} in template id : {} ", moduleId, templateId);
        ModelAndView modelAndView = new ModelAndView(CUSTOMISE_MODULE_CARD);

        Map<String, List<FieldDTO>> usedAndUnusedFieldsMap = templateService.getUsedAndUnusedFieldsMap(moduleId);

        Long boldFieldId = templateService.getBoldFieldId(moduleId);

        if (CollectionUtils.isEmpty(usedAndUnusedFieldsMap.get("used"))) {
            for (int index = 0; index < usedAndUnusedFieldsMap.get("unused").size(); index++) {
                if (usedAndUnusedFieldsMap.get("unused").get(index).getLabel().equals("ID")
                        || usedAndUnusedFieldsMap.get("unused").get(index).getLabel().equals("Created At")
                        || usedAndUnusedFieldsMap.get("unused").get(index).getLabel().equals("Updated By")) {
                    usedAndUnusedFieldsMap.get("used").add(usedAndUnusedFieldsMap.get("unused").get(index));
                    usedAndUnusedFieldsMap.get("unused").remove(index);
                }
            }
        }

        modelAndView.addObject("usedFields", usedAndUnusedFieldsMap.get("used"));
        modelAndView.addObject("unusedFields", usedAndUnusedFieldsMap.get("unused"));
        modelAndView.addObject("boldFieldId", boldFieldId);
        modelAndView.addObject("draftModuleId", moduleId);

        return modelAndView;

    }

    @GetMapping(value = Mappings.Ui.Template.ORG_SETUP)
    public void setupOrg(@PathVariable("templateId") Long templateId) {

        templateService.setupOrg(templateId);

    }

}
