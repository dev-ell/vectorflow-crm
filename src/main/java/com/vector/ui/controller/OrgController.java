package com.vector.ui.controller;
import com.vector.ui.commons.dto.UserDTO;

import java.util.Objects;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.ModelAndView;

import com.vector.ui.commons.dto.org.OrganizationDto;
import com.vector.ui.commons.util.Mappings;
import com.vector.ui.service.OrgService;
import com.vector.ui.service.UserService;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;

@RestController
public class OrgController extends BaseController {

    @Autowired
    private OrgService orgService;

    @Autowired
    private UserService userService;

    @GetMapping(value = Mappings.Ui.ORG_CREATE)
    public ModelAndView getOrgCreationForm() {

        UserDTO userDetails = getUserDetails();

        ModelAndView modelAndView = new ModelAndView("/org/org_create");

        modelAndView.addObject("ROLE_TYPE", "user");
        modelAndView.addObject("userDetails", userDetails);
        modelAndView.addObject("orgCreationFormDto", new OrganizationDto());
        return modelAndView;
    }

    @PostMapping(value = Mappings.Ui.ORG_CREATE)
    public ModelAndView createOrg(HttpServletRequest request, HttpServletResponse response,
            @Valid @ModelAttribute OrganizationDto orgCreationFormDto, BindingResult bindingResult) throws Exception {

        UserDTO userDetails = getUserDetails();
        ModelAndView modelAndView = new ModelAndView("/org/org_create");

        orgCreationFormDto.setOwnerName(userDetails.getFullName());
        orgCreationFormDto.setOwnerId(userDetails.getId());

        if (bindingResult.hasErrors()) {
            return modelAndView;
        }
        OrganizationDto org = orgService.createOrg(orgCreationFormDto);
        if (Objects.isNull(org)) {
            return modelAndView;
        }

        Long defaultOrg = userService.setDefaultOrgOfUser(org.getId());

        if (Objects.nonNull(defaultOrg)) {
            response.sendRedirect("/");
        } else {
            response.sendError(500);
        }

        return null;
    }

}
