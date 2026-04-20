package com.vector.ui.service;

import java.util.ArrayList;
import java.util.Collections;
import java.util.HashMap;
import java.util.Iterator;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Map.Entry;
import java.util.Objects;
import java.util.Set;

import jakarta.validation.constraints.NotNull;

import org.apache.commons.lang3.StringUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.amazonaws.jmespath.InvalidTypeException;
import com.vector.ui.commons.dto.UserDTO;
import com.vector.ui.commons.dto.module.BulkDocImportDTO;
import com.vector.ui.commons.dto.module.DocumentImportJobDTO;
import com.vector.ui.commons.dto.module.FieldDTO;
import com.vector.ui.commons.dto.module.LayoutDTO;
import com.vector.ui.commons.dto.module.ModuleDTO;
import com.vector.ui.commons.dto.module.ModuleLinkRenderDTO;
import com.vector.ui.commons.dto.module.TagDTO;
import com.vector.ui.commons.dto.module.data.ModuleDataDTO;
import com.vector.ui.commons.dto.module.data.TimelineEntryDTO;
import com.vector.ui.commons.dto.module.render.PageLayoutRenderDTO;
import com.vector.ui.commons.dto.query.SearchQuery;
import com.vector.ui.commons.dto.workflow.WorkflowNodeDTO;
import com.vector.ui.commons.enums.FileType;
import com.vector.ui.commons.enums.ImportStatus;
import com.vector.ui.commons.enums.ViewType;
import com.vector.ui.commons.util.TimeIntervalGranularity;
import com.vector.ui.commons.util.TimeUtils;
import com.vector.ui.commons.util.workflow.OrganizationEncryptorDecryptor;
import com.vector.ui.aws.client.AwsS3StorageService;
import com.vector.ui.conf.feign.ApiServerFeignClient;
import com.vector.ui.conf.feign.WorkflowBuilderFeignClient;
import com.vector.ui.producer.module.data.ModuleDataProducer;

import lombok.extern.slf4j.Slf4j;

@Service
@Slf4j
public class ModuleDataService {

    @Autowired
    private ApiServerFeignClient apiServerFiegnClient;

    @Autowired
    private WorkflowBuilderFeignClient workflowBuilderApisFeignClient;

    // @Autowired
    private AwsS3StorageService awsS3StorageService;

    @Autowired
    ModuleDataProducer moduleDataProducer;

    public Map<String, Object> getWorkflowStates(Long moduleId, Long orgId) {
        String encryptOrganisationId = OrganizationEncryptorDecryptor.encryptOrganisationId(String.valueOf(orgId));
        log.info("Going to call workflow service for getting workflow state for Organization Id: {} and Module Id: {}",
                encryptOrganisationId, moduleId);
        try {
            List<WorkflowNodeDTO> workflows = workflowBuilderApisFeignClient.getWorkflowStates(encryptOrganisationId, moduleId);

            if (Objects.nonNull(workflows)) {

                LinkedHashMap<Long, String> workflowStates = new LinkedHashMap<>();
                for (WorkflowNodeDTO state : workflows) {

                    String stateLabel = state.getNodeData().getStateArgs().getLabel();

                    if (StringUtils.isBlank(stateLabel)) {
                        stateLabel = state.getNodeName();

                    }
                    workflowStates.put(state.getId(), stateLabel);
                }

                Map<String, Object> workflowDetails = new HashMap<>();
                workflowDetails.put("pipelineName", workflows.get(0).getBotName());
                workflowDetails.put("workflowStates", workflowStates);

                return workflowDetails;
            }

        } catch (Exception e) {
            log.info(
                    "Exception occured while calling workflow service for getting workflow state for Organization Id: {} and Module Id: {}",
                    encryptOrganisationId, moduleId);
        }
        return Map.of();
    }

    public List<FieldDTO> getFieldsByModuleId(Long moduleId, Boolean isSearchable) {
        log.info("Fetching fields for module id ; {}", moduleId);
        return apiServerFiegnClient.getAllFieldsByModuleId(moduleId, isSearchable).getBody();
    }

    public List<ModuleDataDTO> getAllModuleDataByTypeAndModuleId(Long moduleId, ViewType viewType) {
        List<ModuleDataDTO> moduleDataDto = new ArrayList<>();

        List<ModuleDataDTO> leads = apiServerFiegnClient.getAllLeadsByModuleId(moduleId, viewType).getBody();
        if (Objects.nonNull(leads)) {
            for (ModuleDataDTO lead : leads) {
                moduleDataDto.add(lead);
            }
        }
        return moduleDataDto;
    }

    public List<ModuleDataDTO> getAllDocumentsByModuleId(Long moduleId) {
        return Collections.emptyList();
    }

    public List<LayoutDTO> getLayoutsForModuleId(@NotNull Long moduleId) {
        return apiServerFiegnClient.getAllLayoutsByModuleId(moduleId).getBody();
    }

    public ModuleDataDTO getModuleDataById(String id, Long moduleId) {
        return apiServerFiegnClient.getLeadById(moduleId, id).getBody();
    }

    public ModuleDataDTO createUserDocument(Long moduleId, String userId) {
        try {
            return apiServerFiegnClient.createUserDocument(moduleId, userId);
        } catch (Exception e) {
            log.error("CAE while creating user-document for userId: {} and moduleId: {}", userId, moduleId, e);
        }
        return null;
    }

    public PageLayoutRenderDTO getPageLayout(Long moduleId, Long layoutIdForCurrentUser) {
        return apiServerFiegnClient.getPageLayoutToRender(moduleId, layoutIdForCurrentUser).getBody();
    }

    public Map<Long, List<ModuleDataDTO>> getStateToModuleDataMapping(Map<Long, String> workflowStates, List<ModuleDataDTO> modules) {
        Map<Long, List<ModuleDataDTO>> stateToModuleDataMap = new LinkedHashMap<>();

        for (Long state : workflowStates.keySet()) {
            stateToModuleDataMap.put(state, new ArrayList<>());
        }

        for (ModuleDataDTO module : modules) {
            ModuleDataDTO lead = module;
            List<ModuleDataDTO> leadDtoList = stateToModuleDataMap.get(lead.getStateId()) == null ? new ArrayList<>()
                    : stateToModuleDataMap.get(lead.getStateId());
            leadDtoList.add(lead);
            stateToModuleDataMap.put(lead.getStateId(), leadDtoList);
        }

        return stateToModuleDataMap;
    }

    public List<ModuleDataDTO> getLeadsBySearchQuery(SearchQuery searchObject, Long moduleId) {
        List<ModuleDataDTO> moduleDataDto = new ArrayList<>();

        List<ModuleDataDTO> leads = apiServerFiegnClient.getAllLeadsByModuleIdAndSearchQuery(moduleId, searchObject).getBody();
        for (ModuleDataDTO lead : leads) {
            moduleDataDto.add(lead);
        }

        return moduleDataDto;
    }

    public Long getLeadsCountBySearchQuery(SearchQuery searchObject, Long moduleId) {
        searchObject.setNumRecords(10000);
        return apiServerFiegnClient.getAllDocumentsCountByModuleId(moduleId, searchObject);
    }

    public Map<String, List<ModuleDataDTO>> getLeadsMonthMapping(SearchQuery searchObject, Long moduleId) {
        Map<String, List<ModuleDataDTO>> monthToModuleDataMap = new LinkedHashMap<>();

        Map<Long, Set<ModuleDataDTO>> leadsMap = apiServerFiegnClient.getAllLeadsByMonthInterval(moduleId, searchObject).getBody();
        for (Entry<Long, Set<ModuleDataDTO>> entry : leadsMap.entrySet()) {
            List<ModuleDataDTO> moduleData = new ArrayList<>();
            for (ModuleDataDTO lead : entry.getValue()) {
                moduleData.add(lead);
            }
            String interval = TimeUtils.getIntervalByEpochAndGranularity(entry.getKey(), TimeIntervalGranularity.MONTH);
            monthToModuleDataMap.put(interval, moduleData);
        }
        return monthToModuleDataMap;
    }

    public Map<String, List<ModuleDataDTO>> getQuartersToLeadsMapping(SearchQuery searchObject, Long moduleId) {
        Map<String, List<ModuleDataDTO>> quarterToModuleDataMap = new LinkedHashMap<>();

        Map<Long, Set<ModuleDataDTO>> leadsMap = apiServerFiegnClient.getAllLeadsByQuarterInterval(moduleId, searchObject).getBody();
        for (Entry<Long, Set<ModuleDataDTO>> entry : leadsMap.entrySet()) {
            List<ModuleDataDTO> moduleData = new ArrayList<>();
            for (ModuleDataDTO lead : entry.getValue()) {
                moduleData.add(lead);
            }
            String interval = TimeUtils.getIntervalByEpochAndGranularity(entry.getKey(), TimeIntervalGranularity.QUARTER);
            quarterToModuleDataMap.put(interval, moduleData);
        }
        return quarterToModuleDataMap;

    }

    public List<TagDTO> getAllTagsByOrgId() {
        return apiServerFiegnClient.getAllTagsByOrgId().getBody();
    }

    public Map<String, List<FieldDTO>> getUsedAndUnusedFieldsMap(Long moduleId) {
        return apiServerFiegnClient.getUsedAndUnusedFieldsMap(moduleId).getBody();
    }

    public Long getBoldFieldId(Long moduleId) {
        return apiServerFiegnClient.getBoldFieldId(moduleId).getBody();
    }

    public List<FieldDTO> getFieldsByLayoutId(Long moduleId, Long layoutId) {
        return apiServerFiegnClient.getFieldsByLayoutId(moduleId, layoutId).getBody();
    }

    public Map<String, String> getSystemDefinedFieldsForLeads(Long moduleId) {
        return apiServerFiegnClient.getAllSystemDefinedFieldsByModuleId(moduleId).getBody();
    }

    public void removeSystemDefinedFields(List<FieldDTO> fieldsList) {

        Iterator<FieldDTO> fieldIterator = fieldsList.iterator();
        while (fieldIterator.hasNext()) {
            FieldDTO field = fieldIterator.next();
            if (Boolean.TRUE.equals(field.getIsSystemDefined())) {
                fieldIterator.remove();
            }
        }
    }

    public Long getActiveLayoutForUser(List<LayoutDTO> layoutDTOsList, long userRoleId) {
        for (LayoutDTO layoutDTO : layoutDTOsList) {
            if (Boolean.TRUE.equals(layoutDTO.getIsActive()) && layoutDTO.getSharedToRoles().contains(userRoleId)) {
                return layoutDTO.getId();
            }
        }

        return null;
    }

    public List<TimelineEntryDTO> getTimelineActivity(Long moduleId, String documentId, int pageNum, Integer pageSize) {
        try {
            return apiServerFiegnClient.getTimelineActivity(moduleId, documentId, pageNum, pageSize);
        } catch (Exception e) {
            log.info("REQUEST failed to API-SERVER with following details:- ModuleId: {}, DocumentId: {}, Exception: {}", moduleId,
                    documentId, e);
        }
        return Collections.emptyList();
    }

    public List<ModuleDTO> findTargetModulesToConvertFromSource(Long moduleId) {
        ResponseEntity<List<ModuleDTO>> response = apiServerFiegnClient.findTargetModulesToConvertFromSource(moduleId);
        if (Objects.isNull(response.getBody())) {
            return new ArrayList<>();
        }
        return response.getBody();
    }

    public List<ModuleDataDTO> getDocumentsById(Long moduleId, List<String> documentIds) {
        return apiServerFiegnClient.getAllDocumentsByIds(moduleId, documentIds).getBody();
    }

    public List<ModuleLinkRenderDTO> getModuleLinksBySourceAndTargetModule(Long sourceModuleId, Long targetModuleId) {
        return apiServerFiegnClient.getModuleLinksBySourceAndTargetModule(sourceModuleId, targetModuleId).getBody();
    }

    public void createDocumentImportJob(UserDTO userDetails, Long moduleId, BulkDocImportDTO bulkImportDTO) throws Exception {
        String temporaryFolder = "/media/module/import-data/" + userDetails.getOrganizationDetails().getId() + "/" + moduleId;
        String fileName = bulkImportDTO.getFile().getOriginalFilename();

        FileType fileType = null;
        if (fileName != null && fileName.endsWith(".csv")) {
            fileType = FileType.CSV;
        } else if (fileName != null && fileName.endsWith(".xls")) {
            fileType = FileType.XLS;
        } else if (fileName != null && fileName.endsWith(".xlsx")) {
            fileType = FileType.XLSX;
        }

        if (Objects.isNull(fileType)) {
            throw new InvalidTypeException("Invalid File type: " + fileName);
        }

        String filePath = awsS3StorageService.uploadIncomingMedia(bulkImportDTO.getFile(), true, temporaryFolder, userDetails);

        DocumentImportJobDTO bulkImportJobDTO = new DocumentImportJobDTO();

        bulkImportJobDTO.setModuleId(moduleId);
        bulkImportJobDTO.setFileName(fileName);
        bulkImportJobDTO.setFileType(fileType);

        bulkImportJobDTO.setOrgId(userDetails.getOrganizationDetails().getId());
        bulkImportJobDTO.setTags(bulkImportDTO.getTags());
        bulkImportJobDTO.setFileUrl(filePath);
        bulkImportJobDTO.setFieldMappings(bulkImportDTO.getFieldIdToNameMapping());
        bulkImportJobDTO.setCreatedBy(userDetails.getId());
        bulkImportJobDTO.setCreatedAt(TimeUtils.getCurrentDate());
        bulkImportJobDTO.setStatus(ImportStatus.ENQUEUED);

        moduleDataProducer.pushToQueue(bulkImportJobDTO);
    }
}
