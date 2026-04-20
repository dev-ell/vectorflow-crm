package com.vector.ui.service;

import java.util.Collections;
import java.util.Iterator;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.stream.Collectors;

import org.apache.commons.collections4.CollectionUtils;
import org.apache.commons.lang3.StringUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.fasterxml.jackson.core.type.TypeReference;
import com.vector.ui.commons.dto.UserDTO;
import com.vector.ui.commons.dto.module.ModuleDTO;
import com.vector.ui.commons.dto.workflow.WorkflowBotDTO;
import com.vector.ui.commons.dto.workflow.WorkflowNodeDTO;
import com.vector.ui.commons.rest.ApiResponse;
import com.vector.ui.commons.util.JsonUtil;
import com.vector.ui.commons.util.workflow.OrganizationEncryptorDecryptor;
import com.vector.ui.conf.feign.WorkflowBuilderFeignClient;

import lombok.extern.slf4j.Slf4j;

@Service
@Slf4j
public class WorkflowService {

    @Autowired
    private WorkflowBuilderFeignClient workflowBuilderApisFeignClient;

    @Autowired
    private TemplateService templateService;

    @Autowired
    private ModuleSettingService moduleSettingService;

    public static final String BEARER_TYPE = "Bearer";

    public List<WorkflowBotDTO> getWorkflowsByOrganizationId(Long organizationId) {
        String encryptOrganizationId = OrganizationEncryptorDecryptor.encryptOrganisationId(organizationId.toString());
        log.info("Calling pipeline Api with organization: {}, encryptOrganizationId: {}, URI: {}", organizationId, encryptOrganizationId,
                WorkflowBuilderFeignClient.WORKFLOW_BOT_CONTROLLER_URL);

        ApiResponse apiResponse = workflowBuilderApisFeignClient.getWorkflowsByOrganizationId(encryptOrganizationId);

        Map<String, List<WorkflowBotDTO>> apiResponseMap = JsonUtil.readValueAsTypeRef(JsonUtil.writeValueAsString(apiResponse.getResult()),
                new TypeReference<Map<String, List<WorkflowBotDTO>>>() {
                });

        List<WorkflowBotDTO> workflows = apiResponseMap.get("bots");

        List<ModuleDTO> modules = moduleSettingService.getAllModulesByOrganizationId(organizationId);

        if (CollectionUtils.isEmpty(modules)) {
            modules = templateService.getTemplateModulesByTemplateId(organizationId);
        }

        if (CollectionUtils.isNotEmpty(modules) && CollectionUtils.isNotEmpty(workflows)) {

            Map<Long, String> moduleIdToNameMap = modules.stream().collect(Collectors.toMap(ModuleDTO::getId, ModuleDTO::getLabel));

            try {
                Iterator<WorkflowBotDTO> iterator = workflows.iterator();
                while (iterator.hasNext()) {
                    WorkflowBotDTO workflowDTO = iterator.next();
                    if (StringUtils.isBlank(moduleIdToNameMap.get(workflowDTO.getModuleId()))) {
                        iterator.remove();
                    } else {
                        workflowDTO.setModuleName(moduleIdToNameMap.get(workflowDTO.getModuleId()));
                    }
                }
            } catch (Exception e) {
                log.error("some error occured while fetching pipeline details for organizationId: {}", organizationId, e);
            }

            return workflows;
        }
        return Collections.emptyList();

    }

    public WorkflowBotDTO createWorkflow(Long organizationId, UserDTO userDetails, WorkflowBotDTO workflowBotDTO) {
        workflowBotDTO.setUpdatedBy(userDetails.getFullName());
        workflowBotDTO.setOrganizationId(organizationId);
        workflowBotDTO.setIsActive(true);

        try {
            return workflowBuilderApisFeignClient.createWorkflow(workflowBotDTO);
        } catch (Exception e) {
            log.error("some error occured while creating workflow for organizationId: {}", organizationId, e);
            return null;
        }
    }

    public List<Map<String, Object>> getTransitionsByStateId(Long stateId, Long organizationId, Long moduleId, String docId) {
        return workflowBuilderApisFeignClient.getTransitionsByStateId(stateId,
                OrganizationEncryptorDecryptor.encryptOrganisationId(organizationId.toString()), moduleId, docId);
    }

    public ApiResponse updateWorkflow(WorkflowBotDTO workflowBotDTO, UserDTO userDetails) {
        log.info("Calling Api to update workflow for user id: {}, and workflow details: {}", userDetails.getId(), workflowBotDTO);

        workflowBotDTO.setUpdatedBy(userDetails.getFullName());
        workflowBotDTO.setOrganizationId(userDetails.getOrganizationDetails().getId());
        workflowBotDTO.setChannelType("VectorWork");

        ApiResponse updatedWorkflow = workflowBuilderApisFeignClient.updateWorkflow(workflowBotDTO);
        log.info("Response recieved for Workflow Id: {}", workflowBotDTO.getId(), updatedWorkflow);
        return updatedWorkflow;
    }

    public Map<Long, String> getAnchorWorkflowStates(Long orgId, Long moduleId) {
        String encryptOrganizationId = OrganizationEncryptorDecryptor.encryptOrganisationId(orgId.toString());
        List<WorkflowNodeDTO> workflowStates = workflowBuilderApisFeignClient.getWorkflowStates(encryptOrganizationId, moduleId);

        Map<Long, String> statesIdToNameMap = new LinkedHashMap<>();
        if (Objects.nonNull(workflowStates) && !workflowStates.isEmpty()) {
            for (WorkflowNodeDTO workflowNodeDTO : workflowStates) {
                String stateName = workflowNodeDTO.getNodeName();
                if (Objects.nonNull(workflowNodeDTO.getNodeData().getStateArgs())
                        && StringUtils.isNotEmpty(workflowNodeDTO.getNodeData().getStateArgs().getLabel())) {
                    stateName = workflowNodeDTO.getNodeData().getStateArgs().getLabel();
                }
                statesIdToNameMap.put(workflowNodeDTO.getId(), stateName);
            }
            return statesIdToNameMap;
        }

        return statesIdToNameMap;
    }

}
