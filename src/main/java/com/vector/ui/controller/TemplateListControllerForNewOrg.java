package com.vector.ui.controller;
import com.vector.ui.commons.dto.IndustryType;
import com.vector.ui.commons.dto.UserDTO;

import java.io.IOException;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.servlet.ModelAndView;

import com.vector.ui.commons.dto.query.Filter;
import com.vector.ui.commons.dto.query.SearchQuery;
import com.vector.ui.commons.dto.query.Sort;
import com.vector.ui.commons.enums.OperatorType;
import com.vector.ui.commons.util.Mappings;
import com.vector.ui.conf.feign.ApiServerFeignClient;
import com.vector.ui.dto.TemplateDTO;
import com.vector.ui.dto.TemplateObject;
import com.vector.ui.service.TemplateService;
import com.vector.ui.service.VectorWebAPIService;
import com.vector.ui.util.Constants;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.extern.slf4j.Slf4j;

@Slf4j
@Controller
@RequestMapping(value = Mappings.TEMPLATE_LISTING)
public class TemplateListControllerForNewOrg extends BaseController {

    @Autowired
    private ApiServerFeignClient clmapiServerFeignClient;

    @Autowired
    private VectorWebAPIService vectorWebService;

    @Autowired
    private TemplateService templateService;


    @GetMapping
    public ModelAndView getTemplatesList(HttpServletRequest request, HttpServletResponse response) throws IOException {
        UserDTO userDetails = getUserDetails();
        if (userDetails.getRoles().stream().anyMatch(role -> ((role.getName().equals(Constants.GIRNAR_ADMIN)) || (userDetails.getEmail().equals(Constants.GIRNAR_ADMIN_EMAIL_ID))))) {
            response.sendRedirect("/templates");
        }
        log.info("Fetching templates list for new organisation setup with orgId: {}", userDetails.getOrganizationDetails().getId());

        SearchQuery queryObject = new SearchQuery();

        Sort sort = new Sort("label", "ASC");
        queryObject.setSort(sort);

        List<Filter> filters = new ArrayList<>();
        Filter filter = new Filter("label", OperatorType.EQUALS, 0l);
        filters.add(filter);
        queryObject.setFilters(filters);

        TemplateObject templateObject = clmapiServerFeignClient.getAllTemplatesByQuery(queryObject).getBody();

        ModelAndView modelAndView = new ModelAndView("/templatesListOrgSetup");
        List<TemplateDTO> templates = templateObject.getTemplates();
        Set<Long> userIds = new HashSet<>();
        templates.forEach(template -> userIds.add(template.getUpdatedBy()));
        List<IndustryType> industries = vectorWebService.getListOfIndustryTypes();
        Map<IndustryType, Long> industryToUsageCountMap = templateService.getIndustryToUsageCountMap(industries, templates);
        Map<Long, Long> templateUsageMap = templateService.getTemplateUsageMap();

        modelAndView.addObject("templateUsageMap", templateUsageMap);
        modelAndView.addObject("templates", templates);
        modelAndView.addObject("industries", industries);
        modelAndView.addObject("industryToUsageCountMap", industryToUsageCountMap);
        modelAndView.addObject("userDetails", userDetails);
        modelAndView.addObject("usersMap", vectorWebService.getUserDetailsByUserIds(userIds));
        modelAndView.addObject("userDetails", userDetails);
        modelAndView.addObject("orgDetails", Arrays.asList(userDetails.getOrganizationDetails()));

        return modelAndView;

    }
}
