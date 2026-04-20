package com.vector.ui.conf.feign;

import java.util.List;
import java.util.Map;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;

import com.vector.ui.commons.dto.workflow.WorkflowBotDTO;
import com.vector.ui.commons.dto.workflow.WorkflowNodeDTO;
import com.vector.ui.commons.rest.ApiResponse;
import com.vector.ui.conf.feign.conf.WorkflowBuilderFeignClientConfig;

@FeignClient(value = "workflowBuilderApisFeignClient", url = "http://localhost:8000", configuration = {
        WorkflowBuilderFeignClientConfig.class })
public interface WorkflowBuilderFeignClient {

    String ENCRPYT_ORGANIZATION_ID_URL = "/api/v1/workflow/encrypt/{organizationId}";
    String WORKFLOW_BOT_CONTROLLER_URL = "/api/v1/workflow/bot";
    String WORKFLOW_STATE_CONTROLLER_URL = "/api/v1/workflow/state";

    @GetMapping(WORKFLOW_BOT_CONTROLLER_URL)
    public ApiResponse getWorkflowsByOrganizationId(@RequestParam("organisationId") String organizationId);

    @GetMapping(ENCRPYT_ORGANIZATION_ID_URL)
    public ApiResponse getEncryptOrganizationId(@PathVariable("organizationId") Long organizationId);

    @PostMapping(WORKFLOW_BOT_CONTROLLER_URL + "/new")
    WorkflowBotDTO createWorkflow(@RequestBody WorkflowBotDTO workflowBotDTO);

    @GetMapping(WORKFLOW_BOT_CONTROLLER_URL + "/{pipelineId}")
    ApiResponse getWorkflowById(@PathVariable("pipelineId") Long pipelineId, @RequestParam("organisationId") String organizationId);

    @PutMapping(WORKFLOW_BOT_CONTROLLER_URL)
    public ApiResponse updateWorkflow(WorkflowBotDTO workflowBotDto);

    @GetMapping(WORKFLOW_BOT_CONTROLLER_URL + "/node/{pipelineId}")
    public ApiResponse getAllNodeByWorkflowId(@PathVariable Long pipelineId, @RequestParam(required = true) String organizationId,
            @RequestParam(required = false) String analyticsView, @RequestParam String startDate, @RequestParam String endDate);

    @GetMapping(WORKFLOW_STATE_CONTROLLER_URL + "/{stateId}/transitions")
    List<Map<String, Object>> getTransitionsByStateId(@PathVariable("stateId") Long stateId,
            @RequestParam("organizationId") String organizationId, @RequestParam("moduleId") Long moduleId,
            @RequestParam("docId") String docId);

    @GetMapping(WORKFLOW_BOT_CONTROLLER_URL + "/states")
    List<WorkflowNodeDTO> getWorkflowStates(@RequestParam("organizationId") String organisationId, @RequestParam("moduleId") Long moduleId);

}
