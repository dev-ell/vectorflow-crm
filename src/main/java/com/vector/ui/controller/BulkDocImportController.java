package com.vector.ui.controller;
import com.vector.ui.commons.dto.UserDTO;

import java.util.Collections;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.servlet.ModelAndView;

import com.vector.ui.commons.dto.module.DocumentImportJobDTO;
import com.vector.ui.commons.dto.module.DocumentImportJobDetails;
import com.vector.ui.commons.dto.module.DocumentImportRecordDetails;
import com.vector.ui.commons.dto.module.ModuleDTO;
import com.vector.ui.commons.util.Mappings;
import com.vector.ui.conf.feign.ApiServerFeignClient;
import com.vector.ui.service.ModuleSettingService;
import com.vector.ui.service.VectorWebAPIService;
import com.vector.ui.service.comparator.ModuleComparatorByPosition;

import lombok.extern.slf4j.Slf4j;

@Slf4j
@Controller
@RequestMapping(Mappings.BULK_IMPORT_HISTORY)
public class BulkDocImportController extends BaseController {

    @Autowired
    private ModuleSettingService moduleSettingService;
    @Autowired
    private VectorWebAPIService vectorWebAPIService;

    @Autowired
    private ApiServerFeignClient clmapiServerFeignClient;

    @GetMapping
    public ModelAndView getAllBulkImports(@RequestParam(value = "pageNum", defaultValue = "0") int pageNum,
            @RequestParam(value = "pageSize", defaultValue = "10") int pageSize) {

        UserDTO userDetails = getUserDetails();
        List<ModuleDTO> modulesList = moduleSettingService.getAllModulesByOrganizationId(userDetails.getOrganizationDetails().getId());
        Set<Long> userIds = new HashSet<>();
        modulesList.forEach(module -> userIds.add(module.getUpdatedBy()));

        Collections.sort(modulesList, new ModuleComparatorByPosition());

        DocumentImportJobDetails allDocumentImportJobs = clmapiServerFeignClient.getAllDocumentImportJobs(pageNum, pageSize);
        ModelAndView modelAndView = new ModelAndView("/imports/importHistory");
        modelAndView.addObject("usersMap", vectorWebAPIService.getUserDetailsByUserIds(userIds));
        modelAndView.addObject("modulesList", modulesList);
        modelAndView.addObject("documentImportJobs", allDocumentImportJobs.getDocumentImportJobs());
        modelAndView.addObject("jobsCount", allDocumentImportJobs.getCount());

        return modelAndView;
    }

    @GetMapping("/{pageNum}")
    public ModelAndView getAllBulkImportsByPage(@PathVariable(value = "pageNum") int pageNum,
            @RequestParam(value = "pageSize", defaultValue = "10") int pageSize) {

        ModelAndView modelAndView = new ModelAndView("/imports/importHistoryTR");

        UserDTO userDetails = getUserDetails();
        List<ModuleDTO> modulesList = moduleSettingService.getAllModulesByOrganizationId(userDetails.getOrganizationDetails().getId());
        Set<Long> userIds = new HashSet<>();
        modulesList.forEach(module -> userIds.add(module.getUpdatedBy()));

        Collections.sort(modulesList, new ModuleComparatorByPosition());

        DocumentImportJobDetails allDocumentImportJobs = clmapiServerFeignClient.getAllDocumentImportJobs(pageNum, pageSize);
        modelAndView.addObject("usersMap", vectorWebAPIService.getUserDetailsByUserIds(userIds));
        modelAndView.addObject("modulesList", modulesList);
        modelAndView.addObject("documentImportJobs", allDocumentImportJobs.getDocumentImportJobs());

        return modelAndView;
    }

    @GetMapping(Mappings.BULK_IMPORT_HISTORY_BY_JOB_ID)
    public ModelAndView getAllBulkImportsRecords(@PathVariable("jobId") String jobId,
            @RequestParam(value = "pageNum", defaultValue = "0") int pageNum,
            @RequestParam(value = "pageSize", defaultValue = "10") int pageSize) {

        UserDTO userDetails = getUserDetails();
        List<ModuleDTO> modulesList = moduleSettingService.getAllModulesByOrganizationId(userDetails.getOrganizationDetails().getId());
        Set<Long> userIds = new HashSet<>();
        modulesList.forEach(module -> userIds.add(module.getUpdatedBy()));

        Collections.sort(modulesList, new ModuleComparatorByPosition());

        DocumentImportRecordDetails documentImportRecords = clmapiServerFeignClient.getAllDocumentImportRecords(jobId, pageNum, pageSize);
        DocumentImportJobDTO documentImportJob = clmapiServerFeignClient.getDocumentImportJobById(jobId);

        Collections.sort(documentImportRecords.getDocumentImportRecords(), (dto1, dto2) -> Long.compare(dto1.getRowId(), dto2.getRowId()));

        ModelAndView modelAndView = new ModelAndView("/imports/importHistoryLogs");
        modelAndView.addObject("usersMap", vectorWebAPIService.getUserDetailsByUserIds(userIds));
        modelAndView.addObject("modulesList", modulesList);
        modelAndView.addObject("documentImportJob", documentImportJob);
        modelAndView.addObject("documentImportRecords", documentImportRecords.getDocumentImportRecords());
        modelAndView.addObject("recordsCount", documentImportRecords.getCount());

        return modelAndView;
    }

    @GetMapping(Mappings.BULK_IMPORT_HISTORY_BY_JOB_ID + "/all/{pageNum}")
    public ModelAndView getBulkImportsRecordsByPage(@PathVariable("jobId") String jobId, @PathVariable(value = "pageNum") int pageNum,
            @RequestParam(value = "pageSize", defaultValue = "10") int pageSize) {

        DocumentImportRecordDetails documentImportRecords = clmapiServerFeignClient.getAllDocumentImportRecords(jobId, pageNum, pageSize);
        DocumentImportJobDTO documentImportJob = clmapiServerFeignClient.getDocumentImportJobById(jobId);

        Collections.sort(documentImportRecords.getDocumentImportRecords(), (dto1, dto2) -> Long.compare(dto1.getRowId(), dto2.getRowId()));

        ModelAndView modelAndView = new ModelAndView("/imports/importHistoryLogsTR");
        modelAndView.addObject("documentImportJob", documentImportJob);
        modelAndView.addObject("documentImportRecords", documentImportRecords.getDocumentImportRecords());

        return modelAndView;
    }

    @GetMapping(Mappings.BULK_IMPORT_HISTORY_BY_JOB_ID + "/failed-records/{pageNum}")
    public ModelAndView getErrorImportsRecordsByPage(@PathVariable("jobId") String jobId, @PathVariable(value = "pageNum") int pageNum,
            @RequestParam(value = "pageSize", defaultValue = "10") int pageSize) {

        DocumentImportRecordDetails importRecords = clmapiServerFeignClient.getErrorDocumentImportRecords(jobId, pageNum, pageSize);
        DocumentImportJobDTO importJob = clmapiServerFeignClient.getDocumentImportJobById(jobId);

        Collections.sort(importRecords.getDocumentImportRecords(), (dto1, dto2) -> Long.compare(dto1.getRowId(), dto2.getRowId()));

        ModelAndView modelAndView = new ModelAndView("/imports/importHistoryLogsTR");
        modelAndView.addObject("documentImportJob", importJob);
        modelAndView.addObject("documentImportRecords", importRecords.getDocumentImportRecords());

        return modelAndView;
    }

}
