package com.vector.ui.controller;
import com.vector.ui.commons.dto.UserDTO;

import java.io.IOException;
import java.security.Principal;
import java.util.List;

import jakarta.servlet.http.HttpServletResponse;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.servlet.ModelAndView;

import com.vector.ui.commons.dto.module.ModuleDTO;
import com.vector.ui.service.ModuleSettingService;
import com.vector.ui.util.Constants;

import lombok.extern.slf4j.Slf4j;

@Controller
@Slf4j
@RequestMapping("/analytics/manage-dashboards")
public class ManageDashboardController extends BaseController {

    @Autowired
    private ModuleSettingService moduleSettingService;

    @GetMapping
    public ModelAndView manageDashboards(HttpServletResponse response, Principal principal) throws IOException {

        UserDTO user = getUserDetails();
        Long orgId = user.getOrganizationDetails().getId();

        log.info("fetching dashboards page for userId: {}", user.getId());

        String integrationUrl = Constants.VECTORWEB_INTEGRATION_JS_URI + "?m=dashboard";

        List<ModuleDTO> modules = moduleSettingService.getAllModulesByOrganizationId(orgId);

        ModelAndView modelAndView = new ModelAndView("/analytics/manage-dashboards");
        modelAndView.addObject("integrationUrl", integrationUrl);
        modelAndView.addObject("modulesList", modules);

        return modelAndView;
    }
}
