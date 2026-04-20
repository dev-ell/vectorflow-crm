package com.vector.ui.controller;
import com.vector.ui.commons.dto.UserDTO;

import java.util.HashSet;
import java.util.List;
import java.util.Set;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.constraints.NotNull;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.servlet.ModelAndView;

import com.vector.ui.commons.dto.module.ModuleDTO;
import com.vector.ui.commons.dto.query.ModuleLinksPageDTO;
import com.vector.ui.commons.dto.query.SearchQuery;
import com.vector.ui.service.LinkModuleService;
import com.vector.ui.service.ModuleSettingService;
import com.vector.ui.service.VectorWebAPIService;

import lombok.extern.slf4j.Slf4j;

@Slf4j
@Controller
@RequestMapping("/settings/link-modules")
public class LinkModulesController extends BaseController {

    @Autowired
    private VectorWebAPIService vectorWebService;

    @Autowired
    private LinkModuleService linkModuleService;

    @Autowired
    private ModuleSettingService moduleSettingService;

    @GetMapping(value = "/{pageNum}")
    public ModelAndView getLinkModulesForFirstPage(HttpServletRequest request, HttpServletResponse response,
            @NotNull @PathVariable("pageNum") int pageNum) {
        UserDTO userDetails = getUserDetails();
        Long orgId = userDetails.getOrganizationDetails().getId();
        log.info("Fetching modules link for org id : {} for page number: {}", orgId, pageNum);
        ModelAndView modelAndView = new ModelAndView("/settings/linkModulesWrapper");

        SearchQuery queryObject = new SearchQuery();
        queryObject.setNumRecords(10);
        queryObject.setPageNumber(pageNum);
        ModuleLinksPageDTO templateModuleLinksObject = linkModuleService.getModuleLinkPageDTO(orgId, queryObject);
        List<ModuleDTO> modulesList = moduleSettingService.getAllModulesByOrganizationId(orgId);
        Set<Long> userIds = new HashSet<>();
        modulesList.forEach(module -> userIds.add(module.getUpdatedBy()));

        modelAndView.addObject("moduleLinkObjectsList", templateModuleLinksObject.getModuleLinks());
        modelAndView.addObject("moduleLinksCount", templateModuleLinksObject.getTotalModuleLinksCount());
        modelAndView.addObject("modulesList", modulesList);
        modelAndView.addObject("usersMap", vectorWebService.getUserDetailsByUserIds(userIds));
        modelAndView.addObject("orgId", orgId);
        return modelAndView;
    }

    @PostMapping(value = "/{pageNum}")
    public ModelAndView getLinkModulesByPageNumber(HttpServletRequest request, HttpServletResponse response,
            @NotNull @PathVariable("pageNum") int pageNum) {
        UserDTO userDetails = getUserDetails();
        Long orgId = userDetails.getOrganizationDetails().getId();
        log.info("Fetching modules link for org id : {} for page number: {}", orgId, pageNum);
        ModelAndView modelAndView = new ModelAndView("/settings/linkModules");

        SearchQuery queryObject = new SearchQuery();
        queryObject.setNumRecords(10);
        queryObject.setPageNumber(pageNum);
        ModuleLinksPageDTO templateModulePageDTO = linkModuleService.getModuleLinkPageDTO(orgId, queryObject);
        List<ModuleDTO> modulesList = moduleSettingService.getAllModulesByOrganizationId(orgId);
        Set<Long> userIds = new HashSet<>();
        modulesList.forEach(module -> userIds.add(module.getUpdatedBy()));

        modelAndView.addObject("moduleLinkObjectsList", templateModulePageDTO.getModuleLinks());
        modelAndView.addObject("moduleLinksCount", templateModulePageDTO.getTotalModuleLinksCount());
        modelAndView.addObject("modulesList", modulesList);
        modelAndView.addObject("usersMap", vectorWebService.getUserDetailsByUserIds(userIds));
        modelAndView.addObject("orgId", orgId);

        return modelAndView;
    }

}
