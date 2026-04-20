package com.vector.ui.controller;
import com.vector.ui.commons.dto.UserDTO;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.servlet.ModelAndView;

import com.vector.ui.commons.dto.module.ModuleDataAccessGroupDTO;
import com.vector.ui.service.comparator.ModuleDataAccessGroupsService;

import lombok.extern.slf4j.Slf4j;

@Slf4j
@Controller
@RequestMapping("/settings/manage-groups")
public class GroupSettingsController extends BaseController {

  @Autowired
  private ModuleDataAccessGroupsService manageGroupsService;

  @PostMapping(consumes = MediaType.APPLICATION_JSON_VALUE, produces = MediaType.APPLICATION_JSON_VALUE)
  public ModelAndView createGroup(@RequestBody ModuleDataAccessGroupDTO groupDTO) {
      UserDTO userDetails = getUserDetails();
    log.info("Creating new group for org id: {} with details: {}", userDetails.getOrganizationDetails().getId(), groupDTO);
    ModuleDataAccessGroupDTO group = manageGroupsService.createGroup(groupDTO);

    ModelAndView modelAndView = new ModelAndView("/settings/manageUsers/groupsListingRow");
    modelAndView.addObject("group", group);
    return modelAndView;

  }

  @DeleteMapping(value = "/{groupId}")
  public ResponseEntity<Object> deleteGroup(@PathVariable("groupId") Long groupId) {
      UserDTO user = getUserDetails();
    log.info("Deleting group with id: {} in orgId: {}", groupId, user.getOrganizationDetails().getId());
    manageGroupsService.deleteGroup(groupId);
    return ResponseEntity.ok(null);
  }

}
