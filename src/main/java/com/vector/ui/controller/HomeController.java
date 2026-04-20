package com.vector.ui.controller;

import java.io.IOException;
import java.security.Principal;
import java.util.List;

import jakarta.servlet.http.HttpServletResponse;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

import com.vector.ui.commons.dto.module.ModuleDTO;
import com.vector.ui.service.ModuleSettingService;

@Controller
public class HomeController extends BaseController {


    @Autowired
    private ModuleSettingService moduleSettingService;

    @GetMapping(value = "/")
    public void home(HttpServletResponse response, Principal principal) throws IOException {
        List<ModuleDTO> modulesList = moduleSettingService.getAllModulesByOrganizationId(getUserDetails().getOrganizationDetails().getId());
        if(!modulesList.isEmpty()){
            String locationToRedirect = "/module/" + modulesList.get(0).getId();
            response.sendRedirect(locationToRedirect);
        } else {
            response.sendRedirect("/settings/module");
        }
    }
}
