package com.vector.ui.controller;
import com.vector.ui.commons.dto.UserDTO;

import java.io.IOException;
import java.util.List;
import java.util.Objects;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.constraints.NotNull;

import org.apache.catalina.Pipeline;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.ModelAndView;

import com.vector.ui.commons.dto.module.ModuleDTO;
import com.vector.ui.commons.dto.workflow.WorkflowBotDTO;
import com.vector.ui.service.ModuleSettingService;
import com.vector.ui.service.WorkflowService;

import lombok.extern.slf4j.Slf4j;

@RestController
@Slf4j
@RequestMapping("/settings/")
public class WorkflowController extends BaseController {

    @Autowired
    private WorkflowService workflowService;

    @Autowired
    private ModuleSettingService moduleSettingService;

    private static final String REQUEST_PARAM_WORKFLOW = "pipelineId";
    private static final String REQUEST_PARAM_MODULE = "moduleId";

    @GetMapping("/pipeline")
    public ModelAndView getWorkflows(HttpServletRequest request, HttpServletResponse response) {
        UserDTO userDetails = getUserDetails();
        Long organizationId = userDetails.getOrganizationDetails().getId();

        log.info("Request received on pipeline controller, Getting all pipelines of organization: {}", organizationId);

        List<WorkflowBotDTO> workflows = workflowService.getWorkflowsByOrganizationId(organizationId);

        List<ModuleDTO> modules = moduleSettingService.getAllModulesByOrganizationId(organizationId);

        ModelAndView modelAndView = new ModelAndView("/settings/pipeline/pipelines");

        modelAndView.addObject("userDetails", userDetails);
        modelAndView.addObject("workflows", workflows);
        modelAndView.addObject("modulesList", modules);

        return modelAndView;
    }

    @PostMapping("/pipeline/new")
    public void createWorkflow(HttpServletRequest request, HttpServletResponse response, WorkflowBotDTO workflowBotDto) throws IOException {
        UserDTO userDetails = getUserDetails();
        Long orgId = userDetails.getOrganizationDetails().getId();
        log.info("Request recieved to create new workflow for Organization Id: {} and User Id: {} with WorkflowDTO: {} ", orgId,
                userDetails.getId(), workflowBotDto);
        workflowBotDto.setChannelType("TEST");
        WorkflowBotDTO newCreatedWorkflow = workflowService.createWorkflow(orgId, userDetails, workflowBotDto);
        if (Objects.isNull(newCreatedWorkflow)) {
            response.sendRedirect("/error?message=notworked");
        } else {
            response.sendRedirect("/settings/module/" + newCreatedWorkflow.getModuleId() + "/pipeline/" + newCreatedWorkflow.getId());
        }
    }

    @GetMapping("/module/{moduleId}/pipeline/{pipelineId}")
    public ModelAndView openWorkflow(HttpServletRequest request, HttpServletResponse response, @PathVariable("moduleId") Long moduleId,
            @PathVariable("pipelineId") Long workflowId) {

        @NotNull
        Long organizationId = getUserDetails().getOrganizationDetails().getId();

        log.info("Going to load integration.js for moduleId: {} with details workflowId: {} ", moduleId, workflowId);

        String integrationUrl = "/wb/clm/integration.js" + "?" + REQUEST_PARAM_WORKFLOW + "=" + workflowId + "&" + REQUEST_PARAM_MODULE
                + "=" + moduleId + "&" + "organizationId" + "=" + organizationId;

        List<ModuleDTO> modules = moduleSettingService.getAllModulesByOrganizationId(organizationId);

        ModelAndView modelAndView = new ModelAndView("/settings/pipeline/workflow");
        modelAndView.addObject("integrationUrl", integrationUrl);
        modelAndView.addObject("modulesList", modules);

        return modelAndView;
    }

    @PostMapping("/pipeline/update")
    public void updateWorkflow(HttpServletRequest request, HttpServletResponse response, WorkflowBotDTO workflowBotDTO) throws IOException {

        UserDTO userDetails = getUserDetails();
        workflowService.updateWorkflow(workflowBotDTO, userDetails);
        response.sendRedirect("/settings/pipeline");
    }

}
