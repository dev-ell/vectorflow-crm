package com.vector.ui.controller.admin;

import java.util.ArrayList;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

import com.vector.ui.commons.util.Mappings;
import com.vector.ui.controller.BaseController;
import com.vector.ui.service.ModuleSettingService;

import lombok.RequiredArgsConstructor;

@Controller
@RequiredArgsConstructor
public class AdminManageUIController extends BaseController {

    private final ModuleSettingService moduleSettingService;

    @GetMapping({Mappings.Ui.ADMIN_MANAGE, "/admin/page"})
    public String manage(Model model) {
        model.addAttribute("users", new ArrayList<>());
        model.addAttribute("orgs", new ArrayList<>());
        model.addAttribute("roles", new ArrayList<>());
        model.addAttribute("orgRoles", new ArrayList<>());
        model.addAttribute("permissions", new ArrayList<>());
        model.addAttribute("modulesList", moduleSettingService.getAllModulesByOrganizationId(getUserDetails().getOrganizationDetails().getId()));
        return "admin/manage";
    }
}
