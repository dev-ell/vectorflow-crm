package com.vector.ui.controller;
import com.vector.ui.commons.dto.OrgRole;
import com.vector.ui.commons.dto.UserDTO;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.Iterator;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Map.Entry;
import java.util.Objects;
import java.util.stream.Collectors;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;

import org.apache.commons.collections4.CollectionUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.ModelAndView;

import com.vector.ui.commons.dto.module.BulkDocImportDTO;
import com.vector.ui.commons.dto.module.FieldDTO;
import com.vector.ui.commons.dto.module.FieldDependencyDTO;
import com.vector.ui.commons.dto.module.LayoutDTO;
import com.vector.ui.commons.dto.module.ModuleDTO;
import com.vector.ui.commons.dto.module.ModuleLinkRenderDTO;
import com.vector.ui.commons.dto.module.TagDTO;
import com.vector.ui.commons.dto.module.data.MassModuleConvertDTO;
import com.vector.ui.commons.dto.module.data.ModuleDataDTO;
import com.vector.ui.commons.dto.module.data.TimelineEntryDTO;
import com.vector.ui.commons.dto.module.render.LayoutRenderDTO;
import com.vector.ui.commons.dto.module.render.PageLayoutRenderDTO;
import com.vector.ui.commons.dto.module.render.SectionRenderDTO;
import com.vector.ui.commons.dto.query.ModuleAssociationData;
import com.vector.ui.commons.dto.query.SearchQuery;
import com.vector.ui.commons.enums.ModuleType;
import com.vector.ui.commons.enums.OperatorType;
import com.vector.ui.commons.enums.ViewType;
import com.vector.ui.commons.util.JsonUtil;
import com.vector.ui.commons.util.Mappings;
import com.vector.ui.commons.util.OperatorClassifierUtil;
import com.vector.ui.service.ModuleDataService;
import com.vector.ui.service.ModuleSettingService;
import com.vector.ui.service.WorkflowService;
import com.vector.ui.service.VectorWebAPIService;

import lombok.extern.slf4j.Slf4j;

@Slf4j
@RestController
@RequestMapping("/module/{moduleId}")
public class ModuleDataController extends BaseController {

    @Autowired
    private ModuleDataService moduleServiceUI;

    @Autowired
    private ModuleSettingService moduleSettingService;

    @Autowired
    private VectorWebAPIService vectorWebService;

    @Autowired
    private WorkflowService workflowService;

    @GetMapping
    public ModelAndView getDefaultView(@PathVariable("moduleId") Long moduleId) throws Exception {
        ModelAndView modelAndView = new ModelAndView("/modulesCommonComponents/commonBar");
        ViewType viewType = ViewType.FUNNEL;

        UserDTO userDetails = getUserDetails();

        Long orgId = userDetails.getDefaultOrgId();

        Long userRoleId = userDetails.getOrgRoles().stream()
                .filter(e -> Objects.nonNull(e.getOrgId()) && e.getOrgId().equals(orgId))
                .findAny()
                .map(OrgRole::getId)
                .orElse(1L); // Fallback to 1L if not found

        log.info("Fetching documents of module id : {} for organization Id : {} on {} view", moduleId, orgId, viewType);

        List<ModuleDTO> modulesList = moduleSettingService.getAllModulesByOrganizationId(orgId);
        ModuleDTO moduleDTO = modulesList.stream()
                .filter(e -> e.getId().equals(moduleId))
                .findFirst()
                .orElseThrow(() -> new Exception("Module not found for id: " + moduleId));
        if (moduleDTO.getType().equals(ModuleType.USER)) {
            throw new Exception("There is no view for mmodule type extended user");
        }
        List<LayoutDTO> layoutsList = moduleServiceUI.getLayoutsForModuleId(moduleId);
        Long layoutIdForCurrentUser = moduleServiceUI.getActiveLayoutForUser(layoutsList, userRoleId);
        Map<Long, String> users = vectorWebService.getAllUserDetailsByOrgIdAndProductId(orgId);
        if (Objects.nonNull(layoutIdForCurrentUser)) {
            List<FieldDTO> layoutFields = moduleServiceUI.getFieldsByLayoutId(moduleId, layoutIdForCurrentUser);
            moduleServiceUI.removeSystemDefinedFields(layoutFields);
            Map<String, Object> workflowDetails = moduleServiceUI.getWorkflowStates(moduleId, orgId);
            Map<Long, String> workflowStates = (Map<Long, String>) workflowDetails.get("workflowStates");
            String workflowName = (String) workflowDetails.get("pipelineName");

            Map<Long, List<ModuleDataDTO>> stateToModuleMapping = null;
            if (Objects.isNull(workflowStates)) {
                stateToModuleMapping = new HashMap<>();
                viewType = ViewType.DEFAULT;
            }

            List<ModuleDataDTO> leads = moduleServiceUI.getAllModuleDataByTypeAndModuleId(moduleId, viewType);

            if (viewType.equals(ViewType.FUNNEL)) {
                stateToModuleMapping = moduleServiceUI.getStateToModuleDataMapping(workflowStates, leads);
            }

            List<FieldDTO> fields = moduleServiceUI.getFieldsByModuleId(moduleId, true);
            List<FieldDTO> fieldsForTableView = moduleServiceUI.getFieldsByModuleId(moduleId, Boolean.FALSE);
            List<FieldDTO> fieldsToShowToUser = moduleSettingService.getFieldsByUserRole(moduleId, layoutIdForCurrentUser, userRoleId);
            Long totalDocumentsCount = Long.valueOf(moduleServiceUI.getAllDocumentsByModuleId(moduleId).size());

            List<OperatorType> standardOperator = OperatorClassifierUtil.getStandardOperators();
            List<OperatorType> stringOperator = OperatorClassifierUtil.getStringOperators();
            List<OperatorType> numericOperator = OperatorClassifierUtil.getNumericOperators();
            Map<String, String> systemDefinedFields = moduleServiceUI.getSystemDefinedFieldsForLeads(moduleId);

            List<TagDTO> tags = moduleServiceUI.getAllTagsByOrgId();

            Map<String, List<FieldDTO>> usedAndUnusedFieldsMap = moduleServiceUI.getUsedAndUnusedFieldsMap(moduleId);
            PageLayoutRenderDTO pageLayoutRenderDTO = moduleSettingService.getPageLayoutById(moduleId, layoutIdForCurrentUser);
            pageLayoutRenderDTO.getLayout().getSections().sort((o1, o2) -> o1.getPosition().compareTo(o2.getPosition()));
            pageLayoutRenderDTO.getLayout().getSections().forEach(section -> {
                section.getFields().sort((o1, o2) -> o1.getPosition().compareTo(o2.getPosition()));
            });

            List<ModuleDTO> targetModulesList = moduleServiceUI.findTargetModulesToConvertFromSource(moduleId).stream().distinct()
                    .collect(Collectors.toList());

            List<FieldDTO> mandatoryFields = layoutFields.stream().filter(e -> e.getIsMandatory()).collect(Collectors.toList());
            List<FieldDTO> nonMandatoryFields = layoutFields.stream().filter(e -> !e.getIsMandatory()).collect(Collectors.toList());
            List<FieldDependencyDTO> fieldDependencies = moduleSettingService.getAllFieldDependenciesByLayoutId(layoutIdForCurrentUser);

            modelAndView.addObject("targetModulesList", targetModulesList);
            modelAndView.addObject("layoutFields", layoutFields);
            modelAndView.addObject("mandatoryFields", mandatoryFields);
            modelAndView.addObject("nonMandatoryFields", nonMandatoryFields);
            modelAndView.addObject("stateToModuleMapping", stateToModuleMapping);
            modelAndView.addObject("modules", leads);
            modelAndView.addObject("fields", fields);
            modelAndView.addObject("fieldsForTableView", fieldsForTableView);
            modelAndView.addObject("fieldsToShowToUser", fieldsToShowToUser);
            modelAndView.addObject("workflowStates", workflowStates);
            modelAndView.addObject("pipelineName", workflowName);
            modelAndView.addObject("systemDefinedFields", systemDefinedFields);
            modelAndView.addObject("tags", tags);
            modelAndView.addObject("standardOperator", standardOperator);
            modelAndView.addObject("numericOperator", numericOperator);
            modelAndView.addObject("stringOperator", stringOperator);
            modelAndView.addObject("usedFields", usedAndUnusedFieldsMap.get("used"));
            modelAndView.addObject("unusedFields", usedAndUnusedFieldsMap.get("unused"));
            modelAndView.addObject("boldFieldId", moduleServiceUI.getBoldFieldId(moduleId));
            modelAndView.addObject("totalModules", totalDocumentsCount);
            modelAndView.addObject("pageNumber", 1l);
            modelAndView.addObject("pageLayout", pageLayoutRenderDTO);
            modelAndView.addObject("fieldDependencies", JsonUtil.writeValueAsString(fieldDependencies));

        }
        modelAndView.addObject("userRoleId", userRoleId);
        modelAndView.addObject("users", users);
        modelAndView.addObject("userId", getUserDetails().getId());
        modelAndView.addObject("layoutId", layoutIdForCurrentUser);
        modelAndView.addObject("orgId", orgId);
        modelAndView.addObject("viewType", viewType.getValue());
        modelAndView.addObject("moduleId", moduleId);
        modelAndView.addObject("modulesList", modulesList);
        return modelAndView;
    }

    @GetMapping(value = "/layout/{layoutId}")
    public PageLayoutRenderDTO getLayoutById(@NotNull @PathVariable("moduleId") Long moduleId,
            @NotNull @PathVariable("layoutId") Long layoutId) {

        PageLayoutRenderDTO pageLayoutRenderDTO = moduleSettingService.getPageLayoutById(moduleId, layoutId);
        pageLayoutRenderDTO.getLayout().getSections().sort((o1, o2) -> o1.getPosition().compareTo(o2.getPosition()));
        pageLayoutRenderDTO.getLayout().getSections().forEach(section -> {
            section.getFields().sort((o1, o2) -> o1.getPosition().compareTo(o2.getPosition()));
        });
        return pageLayoutRenderDTO;
    }

    @GetMapping(value = "/{leadId}")
    public ModelAndView getCommonModuleDataView(@PathVariable("moduleId") Long moduleId, @PathVariable("leadId") String docId) {
        ModelAndView modelAndView = new ModelAndView("/commonComponents/leadDetailsCommon");
        UserDTO userDetails = getUserDetails();
        Long orgId = userDetails.getDefaultOrgId();
        Long userRoleId = userDetails.getOrgRoles().get(0).getId();

        log.info("Request recieved to get details for doc with id : {} with organization Id : {}", docId, orgId);

        List<LayoutDTO> layoutsList = moduleServiceUI.getLayoutsForModuleId(moduleId);
        Long layoutIdForCurrentUser = moduleServiceUI.getActiveLayoutForUser(layoutsList, userRoleId);
        ModuleDataDTO moduleData = moduleServiceUI.getModuleDataById(docId, moduleId);

        List<ModuleAssociationData> associationsOfModuleData = moduleData.getModuleData();
        List<ModuleDataDTO> associatedDocuments = new ArrayList<>();
        for (ModuleAssociationData association : CollectionUtils.emptyIfNull(associationsOfModuleData)) {
            ModuleDataDTO doc = moduleServiceUI.getModuleDataById(association.getDocId(), moduleId);
            associatedDocuments.add(doc);
        }

        Map<String, Object> workflowDetails = moduleServiceUI.getWorkflowStates(moduleId, orgId);
        if (!workflowDetails.isEmpty()) {
            String workflowName = (String) workflowDetails.get("pipelineName");
            Map<Long, String> workflowStates = (Map<Long, String>) workflowDetails.get("workflowStates");
            Entry<Long, String> currentStateDetails = Map.entry(moduleData.getStateId(), workflowStates.get(moduleData.getStateId()));
            List<Map<String, Object>> nextPossibleTransitions = new ArrayList<>();
            if (Objects.nonNull(currentStateDetails)) {
                nextPossibleTransitions = workflowService.getTransitionsByStateId(currentStateDetails.getKey(), orgId, moduleId, docId);
            }

            modelAndView.addObject("workflowStates", workflowStates);
            modelAndView.addObject("pipelineName", workflowName);
            modelAndView.addObject("currentState", currentStateDetails);
            modelAndView.addObject("nextPossibleTransitions", nextPossibleTransitions);
        }

        List<ModuleDTO> modulesList = moduleSettingService.getAllModulesByOrganizationId(orgId);

        PageLayoutRenderDTO pageLayoutDTO = moduleSettingService.getPageLayoutById(moduleId, layoutIdForCurrentUser);
        pageLayoutDTO.getLayout().getSections().sort((o1, o2) -> o1.getPosition().compareTo(o2.getPosition()));
        pageLayoutDTO.getLayout().getSections().forEach(section -> {
            section.getFields().sort((o1, o2) -> o1.getPosition().compareTo(o2.getPosition()));
        });

        checkForVisibilityActions(moduleData, pageLayoutDTO);

        List<TagDTO> tags = moduleServiceUI.getAllTagsByOrgId();
        List<FieldDependencyDTO> fieldDependencies = moduleSettingService.getAllFieldDependenciesByLayoutId(layoutIdForCurrentUser);

        List<FieldDTO> fieldsToShowToUser = moduleSettingService.getFieldsByUserRole(moduleId, layoutIdForCurrentUser, userRoleId);

        modelAndView.addObject("usersMap", vectorWebService.getAllUserDetailsByOrgIdAndProductId(orgId));
        modelAndView.addObject("userRoleId", userRoleId);
        modelAndView.addObject("leadId", docId);
        modelAndView.addObject("lead", moduleData);
        modelAndView.addObject("associatedDocuments", associatedDocuments);
        modelAndView.addObject("pageLayout", pageLayoutDTO);
        modelAndView.addObject("moduleId", moduleId);
        modelAndView.addObject("layoutId", layoutIdForCurrentUser);
        modelAndView.addObject("tags", tags);
        modelAndView.addObject("modulesList", modulesList);
        modelAndView.addObject("fieldDependencies", JsonUtil.writeValueAsString(fieldDependencies));
        modelAndView.addObject("fieldsToShowToUser", fieldsToShowToUser);
        return modelAndView;
    }

    private void checkForVisibilityActions(ModuleDataDTO moduleData, PageLayoutRenderDTO pageLayoutDTO) {
        LayoutRenderDTO layout = pageLayoutDTO.getLayout();
        List<Long> mandatoryFields = layout.getMandatoryFields();
        List<SectionRenderDTO> sections = layout.getSections();

        Iterator<SectionRenderDTO> sectionIterator = sections.iterator();

        while (sectionIterator.hasNext()) {
            SectionRenderDTO section = sectionIterator.next();
            List<FieldDTO> fields = section.getFields();

            if (moduleData.getHiddenSectionIds() != null && moduleData.getHiddenSectionIds().contains(section.getId())) {
                sectionIterator.remove();
                continue;
            }

            Iterator<FieldDTO> fieldIterator = fields.iterator();
            while (fieldIterator.hasNext()) {
                FieldDTO field = fieldIterator.next();
                if (moduleData.getMandatoryFieldIds() != null && moduleData.getMandatoryFieldIds().contains(field.getVirtualIdentifier())) {
                    field.setIsMandatory(true);
                    mandatoryFields.add(field.getId());
                }

                if (moduleData.getHiddenFieldIds() != null && moduleData.getHiddenFieldIds().contains(field.getVirtualIdentifier())) {
                    fieldIterator.remove();
                }
            }
            if (CollectionUtils.isEmpty(fields)) {
                sectionIterator.remove();
            }
        }
    }

    @GetMapping(value = Mappings.MODULE_DATA_TIMELINE)
    public ModelAndView getTimelineTabView(@PathVariable("moduleId") Long moduleId, @PathVariable("documentId") String documentId,
            @RequestParam("pageNum") int pageNum, @RequestParam(defaultValue = "35", value = "pageSize") Integer pageSize) {
        log.info(
                "REQUEST recieved to generate timeline entries <li> with following details:- ModuleId: {}, DocumentId: {}, PageNum: {}, PageSize: {}",
                moduleId, documentId, pageNum, pageSize);

        ModelAndView modelAndView = new ModelAndView("/leads/tabs/" + "timelineLI");
        UserDTO userDetails = getUserDetails();
        Long orgId = userDetails.getOrganizationDetails().getId();
        List<TimelineEntryDTO> timelineEntries = moduleServiceUI.getTimelineActivity(moduleId, documentId, pageNum, pageSize);
        Map<String, List<TimelineEntryDTO>> timelineDatetoEntryMap = new LinkedHashMap<>();

        for (TimelineEntryDTO activity : timelineEntries) {
            List<TimelineEntryDTO> list = timelineDatetoEntryMap.get(activity.getDateOnly());
            if (CollectionUtils.isEmpty(list)) {
                list = new ArrayList<>();
            }
            list.add(activity);
            timelineDatetoEntryMap.put(activity.getDateOnly(), list);
        }

        Map<Long, String> workflowStates = workflowService.getAnchorWorkflowStates(orgId, moduleId);

        List<TagDTO> tagsList = moduleServiceUI.getAllTagsByOrgId();
        Map<Long, String> tagIdToLabelMap = tagsList.stream().collect(Collectors.toMap(TagDTO::getId, TagDTO::getLabel));

        modelAndView.addObject("usersMap", vectorWebService.getAllUserDetailsByOrgIdAndProductId(orgId));
        modelAndView.addObject("fields", moduleServiceUI.getFieldsByModuleId(moduleId, false));
        modelAndView.addObject("workflowStates", workflowStates);
        modelAndView.addObject("tagIdToLabelMap", tagIdToLabelMap);
        modelAndView.addObject("timelineDatetoEntryMap", timelineDatetoEntryMap);

        return modelAndView;
    }

    @GetMapping(value = Mappings.MODULE_DATA_PIPELINE_HISTORY)
    public ModelAndView getPipelineHistoryTabView(@PathVariable("moduleId") Long moduleId, @PathVariable("documentId") String documentId) {
        ModelAndView modelAndView = new ModelAndView("/leads/tabs/" + "pipelineHistoryTab");
        UserDTO userDetails = getUserDetails();
        Long orgId = userDetails.getOrganizationDetails().getId();
        modelAndView.addObject("usersMap", vectorWebService.getAllUserDetailsByOrgIdAndProductId(orgId));
        modelAndView.addObject("fields", moduleServiceUI.getFieldsByModuleId(moduleId, false));

        return modelAndView;
    }

    @GetMapping(value = Mappings.MODULE_DATA_DOCUMENTS_ATTACHED)
    public ModelAndView getDocumentsTabView(@PathVariable("moduleId") Long moduleId, @PathVariable("documentId") String documentId) {
        ModelAndView modelAndView = new ModelAndView("/leads/tabs/documentsTabLI");
        UserDTO userDetails = getUserDetails();
        Long orgId = userDetails.getOrganizationDetails().getId();

        ModuleDataDTO moduleData = moduleServiceUI.getModuleDataById(documentId, moduleId);
        modelAndView.addObject("usersMap", vectorWebService.getAllUserDetailsByOrgIdAndProductId(orgId));
        modelAndView.addObject("fields", moduleServiceUI.getFieldsByModuleId(moduleId, false));
        modelAndView.addObject("lead", moduleData);

        return modelAndView;
    }

    @GetMapping(value = Mappings.MODULE_DATA_ASSOCIATIONS)
    public ModelAndView getAssociationsTabView(@PathVariable("moduleId") Long moduleId, @PathVariable("documentId") String documentId) {
        ModelAndView modelAndView = new ModelAndView("/leads/tabs/associationsTabTR");
        UserDTO userDetails = getUserDetails();
        Long orgId = userDetails.getOrganizationDetails().getId();

        ModuleDataDTO moduleData = moduleServiceUI.getModuleDataById(documentId, moduleId);

        List<ModuleDTO> modulesList = moduleSettingService.getAllModulesByOrganizationId(orgId);
        modelAndView.addObject("usersMap", vectorWebService.getAllUserDetailsByOrgIdAndProductId(orgId));
        modelAndView.addObject("fields", moduleServiceUI.getFieldsByModuleId(moduleId, false));
        modelAndView.addObject("lead", moduleData);
        modelAndView.addObject("modulesList", modulesList);

        return modelAndView;
    }

    @PostMapping(value = "/view/funnel")
    public ModelAndView getDocumentsStatusView(@PathVariable("moduleId") Long moduleId, @RequestBody SearchQuery filterAndSortObject)
            throws Exception {
        Long orgId = getUserDetails().getOrganizationDetails().getId();
        String viewType = "funnel";
        log.info("Fetching documents of module id : {} for organization Id : {} on {} view", moduleId, orgId, viewType);

        ModelAndView modelAndView = new ModelAndView("/listingView/funnelView");

        addCommonObjectsToModel(modelAndView, viewType, filterAndSortObject, moduleId);

        return modelAndView;
    }

    @PostMapping(value = "/view/quarterly")
    public ModelAndView getDocumentsQuarterlyTimelineView(@PathVariable("moduleId") Long moduleId,
            @RequestBody SearchQuery filterAndSortObject) throws Exception {
        Long orgId = getUserDetails().getOrganizationDetails().getId();
        String viewType = "Quarterly";
        log.info("Fetching documents of module id : {} for organization Id : {} on {} view", moduleId, orgId, viewType);

        ModelAndView modelAndView = new ModelAndView("/listingView/timelineView/timelineQuarterlyView");

        addCommonObjectsToModel(modelAndView, viewType, filterAndSortObject, moduleId);

        Map<String, List<ModuleDataDTO>> quarterToModulesMap = moduleServiceUI.getQuartersToLeadsMapping(filterAndSortObject, moduleId);

        modelAndView.addObject("quarterToModulesMap", quarterToModulesMap);

        return modelAndView;
    }

    @PostMapping(value = "/view/monthly")
    public ModelAndView getDocumentsMonthlyTimelineView(@PathVariable("moduleId") Long moduleId, @RequestBody SearchQuery queryObject)
            throws Exception {
        Long orgId = getUserDetails().getOrganizationDetails().getId();
        String viewType = "Monthly";
        log.info("Fetching documents of module id : {} for organization Id : {} on {} view", moduleId, orgId, viewType);

        ModelAndView modelAndView = new ModelAndView("/listingView/timelineView/timelineMonthlyView");

        Map<String, List<ModuleDataDTO>> monthsToModulesMap = moduleServiceUI.getLeadsMonthMapping(queryObject, moduleId);

        addCommonObjectsToModel(modelAndView, viewType, queryObject, moduleId);

        modelAndView.addObject("monthsToModulesMap", monthsToModulesMap);

        return modelAndView;
    }

    @PostMapping(value = "/view/default")
    public ModelAndView getDocumentsTableView(@PathVariable("moduleId") Long moduleId, @RequestBody SearchQuery queryObject)
            throws Exception {
        Long orgId = getUserDetails().getOrganizationDetails().getId();
        String viewType = "default";
        log.info("Fetching documents of module id : {} for organization Id : {} on {} view", moduleId, orgId, viewType);

        ModelAndView modelAndView = new ModelAndView("/listingView/defaultView");

        addCommonObjectsToModel(modelAndView, viewType, queryObject, moduleId);

        return modelAndView;
    }

    @PostMapping(value = "/view/default/documents")
    public ModelAndView getDocuments(@PathVariable("moduleId") Long moduleId, @RequestBody SearchQuery queryObject) throws Exception {
        Long orgId = getUserDetails().getOrganizationDetails().getId();
        String viewType = "default";
        log.info("Fetching documents of module id : {} for organization Id : {} on {} view", moduleId, orgId, viewType);

        ModelAndView modelAndView = new ModelAndView("/listingView/defaultViewTable");

        addCommonObjectsToModel(modelAndView, viewType, queryObject, moduleId);

        return modelAndView;
    }

    private void addCommonObjectsToModel(ModelAndView modelAndView, String viewType, SearchQuery queryObject, Long moduleId) {

        UserDTO userDetails = getUserDetails();

        Long orgId = userDetails.getDefaultOrgId();
        Long userRoleId = userDetails.getOrgRoles().get(0).getId();

        List<OperatorType> standardOperator = OperatorClassifierUtil.getStandardOperators();
        List<OperatorType> stringOperator = OperatorClassifierUtil.getStringOperators();
        List<OperatorType> numericOperator = OperatorClassifierUtil.getNumericOperators();
        List<LayoutDTO> layoutsList = moduleServiceUI.getLayoutsForModuleId(moduleId);
        Long layoutIdForCurrentUser = moduleServiceUI.getActiveLayoutForUser(layoutsList, userRoleId);
        Map<String, String> systemDefinedFields = moduleServiceUI.getSystemDefinedFieldsForLeads(moduleId);

        Map<String, Object> workflowDetails = moduleServiceUI.getWorkflowStates(moduleId, orgId);
        String workflowName = (String) workflowDetails.get("pipelineName");
        Map<Long, String> workflowStates = (Map<Long, String>) workflowDetails.get("workflowStates");

        List<ModuleDataDTO> modules = moduleServiceUI.getLeadsBySearchQuery(queryObject, moduleId);

        Long docCount = null;
        if (CollectionUtils.isNotEmpty(queryObject.getFilters())) {
            docCount = moduleServiceUI.getLeadsCountBySearchQuery(queryObject, moduleId);
        }

        List<ModuleDTO> modulesList = moduleSettingService.getAllModulesByOrganizationId(orgId);
        Long totalDocumentCount = Long.valueOf(moduleServiceUI.getAllDocumentsByModuleId(moduleId).size());
        Map<Long, List<ModuleDataDTO>> stateToModulesMapping;
        if (Objects.isNull(workflowStates)) {
            stateToModulesMapping = new HashMap<>();
        } else {
            stateToModulesMapping = moduleServiceUI.getStateToModuleDataMapping(workflowStates, modules);
        }
        List<FieldDTO> fields = moduleServiceUI.getFieldsByModuleId(moduleId, true);
        List<FieldDTO> fieldsToShowToUser = moduleSettingService.getFieldsByUserRole(moduleId, layoutIdForCurrentUser, userRoleId);
        List<FieldDTO> fieldsForTableView = moduleServiceUI.getFieldsByModuleId(moduleId, Boolean.FALSE);

        List<TagDTO> tags = moduleServiceUI.getAllTagsByOrgId();

        Map<Long, String> users = vectorWebService.getAllUserDetailsByOrgIdAndProductId(orgId);
        Map<String, List<FieldDTO>> usedAndUnusedFieldsMap = moduleServiceUI.getUsedAndUnusedFieldsMap(moduleId);

        PageLayoutRenderDTO pageLayoutRenderDTO = moduleSettingService.getPageLayoutById(moduleId, layoutIdForCurrentUser);
        pageLayoutRenderDTO.getLayout().getSections().sort((o1, o2) -> o1.getPosition().compareTo(o2.getPosition()));
        pageLayoutRenderDTO.getLayout().getSections().forEach(section -> {
            section.getFields().sort((o1, o2) -> o1.getPosition().compareTo(o2.getPosition()));
        });

        List<ModuleDTO> targetModulesList = moduleServiceUI.findTargetModulesToConvertFromSource(moduleId).stream().distinct()
                .collect(Collectors.toList());
        List<FieldDependencyDTO> fieldDependencies = moduleSettingService.getAllFieldDependenciesByLayoutId(layoutIdForCurrentUser);

        modelAndView.addObject("targetModulesList", targetModulesList);
        modelAndView.addObject("userRoleId", userRoleId);
        modelAndView.addObject("userDetails", userDetails);
        modelAndView.addObject("modules", modules);
        modelAndView.addObject("modulesList", modulesList);
        modelAndView.addObject("stateToModuleMapping", stateToModulesMapping);
        modelAndView.addObject("fields", fields);
        modelAndView.addObject("fieldsForTableView", fieldsForTableView);
        modelAndView.addObject("fieldsToShowToUser", fieldsToShowToUser);
        modelAndView.addObject("workflowStates", workflowStates);
        modelAndView.addObject("pipelineName", workflowName);
        modelAndView.addObject("viewType", viewType);
        modelAndView.addObject("moduleId", moduleId);
        modelAndView.addObject("layoutId", layoutIdForCurrentUser);
        modelAndView.addObject("systemDefinedFields", systemDefinedFields);
        modelAndView.addObject("tags", tags);
        modelAndView.addObject("standardOperator", standardOperator);
        modelAndView.addObject("numericOperator", numericOperator);
        modelAndView.addObject("stringOperator", stringOperator);
        modelAndView.addObject("users", users);
        modelAndView.addObject("usedFields", usedAndUnusedFieldsMap.get("used"));
        modelAndView.addObject("unusedFields", usedAndUnusedFieldsMap.get("unused"));
        modelAndView.addObject("boldFieldId", moduleServiceUI.getBoldFieldId(moduleId));
        modelAndView.addObject("userId", getUserDetails().getId());
        modelAndView.addObject("orgId", orgId);
        modelAndView.addObject("totalModules", totalDocumentCount);
        modelAndView.addObject("docCount", docCount == null ? totalDocumentCount : docCount);
        modelAndView.addObject("pageNumber", queryObject.getPageNumber());
        modelAndView.addObject("pageLayout", pageLayoutRenderDTO);
        modelAndView.addObject("fieldDependencies", JsonUtil.writeValueAsString(fieldDependencies));

    }

    @GetMapping(value = "/convert")
    public ModelAndView getConvertModuleDataPopup(@PathVariable("moduleId") Long moduleId) {
        ModelAndView modelAndView = new ModelAndView("/commonComponents/moduleConversion");

        UserDTO userDetails = getUserDetails();
        String currentModuleLabel = moduleSettingService.getModuleById(moduleId).getLabel();
        List<ModuleDTO> uniqueModulesList = moduleServiceUI.findTargetModulesToConvertFromSource(moduleId).stream().distinct()
                .collect(Collectors.toList());

        modelAndView.addObject("targetModulesList", uniqueModulesList);
        modelAndView.addObject("currentModuleLabel", currentModuleLabel);
        return modelAndView;
    }

    @PostMapping(value = "/mass-convert", consumes = MediaType.APPLICATION_JSON_VALUE)
    public ModelAndView getMassConversionView(@PathVariable("moduleId") Long moduleId, @RequestBody MassModuleConvertDTO dto) {
        ModelAndView modelAndView = new ModelAndView("/modulesCommonComponents/massConversionWrapper");
        addObjectsToModelForMassConvertView(modelAndView, dto);
        return modelAndView;
    }

    @PostMapping(value = "/mass-convert/change-target-module")
    public ModelAndView getViewForTargetModule(@PathVariable("moduleId") Long moduleId, @RequestBody MassModuleConvertDTO dto) {
        ModelAndView modelAndView = new ModelAndView("/modulesCommonComponents/massConversionFieldsTable");
        addObjectsToModelForMassConvertView(modelAndView, dto);
        return modelAndView;
    }

    @GetMapping(value = "/get-layout-of-target-module/{targetModuleId}")
    public ModelAndView getLayoutForTargetModule(@PathVariable("moduleId") Long moduleId,
            @PathVariable("targetModuleId") Long targetModuleId, @RequestParam("docId") String docId) {
        ModelAndView modelAndView = new ModelAndView("/commonComponents/targetModuleLayoutForConversion");
        UserDTO userDetails = getUserDetails();

        List<ModuleDTO> modulesList = moduleSettingService.getAllModulesByOrganizationId(userDetails.getOrganizationDetails().getId());
        List<LayoutDTO> layoutsList = moduleServiceUI.getLayoutsForModuleId(targetModuleId);
        Long layoutIdForCurrentUser = moduleServiceUI.getActiveLayoutForUser(layoutsList, userDetails.getOrgRoles().get(0).getId());
        List<ModuleLinkRenderDTO> moduleLinks = moduleServiceUI.getModuleLinksBySourceAndTargetModule(moduleId, targetModuleId);

        PageLayoutRenderDTO pageLayoutDTO = moduleSettingService.getPageLayoutById(targetModuleId, layoutIdForCurrentUser);
        pageLayoutDTO.getLayout().getSections().sort((o1, o2) -> o1.getPosition().compareTo(o2.getPosition()));
        pageLayoutDTO.getLayout().getSections().forEach(section -> {
            section.getFields().sort((o1, o2) -> o1.getPosition().compareTo(o2.getPosition()));
        });

        ModuleDataDTO moduleData = moduleServiceUI.getModuleDataById(docId, moduleId);

        Map<String, String> targetToSourceFieldVirtualIdentifierMap = moduleLinks.stream().collect(Collectors
                .toMap(link -> link.getTargetField().getVirtualIdentifier(), link -> link.getSourceField().getVirtualIdentifier()));

        modelAndView.addObject("targetToSourceFieldVirtualIdentifierMap", targetToSourceFieldVirtualIdentifierMap);
        modelAndView.addObject("moduleLinks", moduleLinks);
        modelAndView.addObject("pageLayout", pageLayoutDTO);
        modelAndView.addObject("lead", moduleData);
        modelAndView.addObject("modulesList", modulesList);

        return modelAndView;
    }

    private void addObjectsToModelForMassConvertView(ModelAndView modelAndView, MassModuleConvertDTO dto) {
        UserDTO userDetails = getUserDetails();

        String currentModuleLabel = moduleSettingService.getModuleById(dto.getSourceModuleId()).getLabel();
        List<ModuleDTO> targetModulesList = moduleServiceUI.findTargetModulesToConvertFromSource(dto.getSourceModuleId()).stream()
                .distinct().collect(Collectors.toList());
        List<ModuleDTO> modulesList = moduleSettingService.getAllModulesByOrganizationId(userDetails.getOrganizationDetails().getId());
        List<ModuleDataDTO> documents = moduleServiceUI.getDocumentsById(dto.getSourceModuleId(), dto.getDocumentIdsToConvert());
        List<LayoutDTO> layoutsList = moduleServiceUI.getLayoutsForModuleId(dto.getTargetModuleId());
        Long layoutIdForCurrentUser = moduleServiceUI.getActiveLayoutForUser(layoutsList, userDetails.getOrgRoles().get(0).getId());
        List<FieldDTO> targetModuleFields = moduleSettingService.getFieldsByUserRole(dto.getTargetModuleId(), layoutIdForCurrentUser,
                userDetails.getOrgRoles().get(0).getId());

        List<ModuleLinkRenderDTO> moduleLinks = moduleServiceUI.getModuleLinksBySourceAndTargetModule(dto.getSourceModuleId(),
                dto.getTargetModuleId());

        Map<String, String> targetToSourceFieldVirtualIdentifierMap = moduleLinks.stream().collect(Collectors
                .toMap(link -> link.getTargetField().getVirtualIdentifier(), link -> link.getSourceField().getVirtualIdentifier()));
        List<ModuleDataDTO> docs = moduleServiceUI.getDocumentsById(dto.getSourceModuleId(), dto.getDocumentIdsToConvert());

        modelAndView.addObject("targetToSourceFieldVirtualIdentifierMap", targetToSourceFieldVirtualIdentifierMap);
        modelAndView.addObject("moduleLinks", moduleLinks);
        modelAndView.addObject("documents", docs);
        modelAndView.addObject("targetModuleId", dto.getTargetModuleId());
        modelAndView.addObject("documents", documents);
        modelAndView.addObject("targetModuleFields", targetModuleFields);
        modelAndView.addObject("modulesList", modulesList);
        modelAndView.addObject("targetModulesList", targetModulesList);
        modelAndView.addObject("currentModuleLabel", currentModuleLabel);
        modelAndView.addObject("targetLayoutId", layoutIdForCurrentUser);
    }

    @PostMapping("/bulk-import")
    public ResponseEntity createBulkImportJob(@PathVariable("moduleId") Long moduleId,
            @Valid @ModelAttribute BulkDocImportDTO documentImportDTO) throws Exception {
        UserDTO userDetails = getUserDetails();
        log.info("Uploading file to temporary folder for userId : {} and orgId : ()", userDetails.getId(),
                userDetails.getOrganizationDetails().getId());

        moduleServiceUI.createDocumentImportJob(userDetails, moduleId, documentImportDTO);
        return ResponseEntity.ok().build();
    }

}
