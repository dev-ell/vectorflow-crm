package com.vector.ui.service.comparator;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.vector.ui.commons.dto.module.ModuleDataAccessGroupDTO;
import com.vector.ui.commons.enums.OperatorType;
import com.vector.ui.commons.util.OperatorClassifierUtil;
import com.vector.ui.conf.feign.ApiServerFeignClient;

import lombok.extern.slf4j.Slf4j;

@Service
@Slf4j
public class ModuleDataAccessGroupsService {

  @Autowired
  private ApiServerFeignClient clmapiServerFeignClient;

  public ModuleDataAccessGroupDTO createGroup(ModuleDataAccessGroupDTO groupDTO) {
    ResponseEntity<ModuleDataAccessGroupDTO> response = clmapiServerFeignClient.createGroup(groupDTO);
    if (Objects.nonNull(response.getBody())) {
      return response.getBody();
    }
    log.warn("Could not create group with deatils: {}", groupDTO);
    return null;
  }

  public List<ModuleDataAccessGroupDTO> getAllGroupsByOrgId(Long orgId) {
    ResponseEntity<List<ModuleDataAccessGroupDTO>> response = clmapiServerFeignClient.getAllGroupsByOrgId();
    if (Objects.nonNull(response.getBody())) {
      return response.getBody();
    }
    throw new RuntimeException("Could not get groups for orgId: " + orgId);
  }

  public void deleteGroup(Long groupId) {
    clmapiServerFeignClient.deleteGroup(groupId);
  }

  public ModuleDataAccessGroupDTO getGroupById(Long groupId) {
    ResponseEntity<ModuleDataAccessGroupDTO> response = clmapiServerFeignClient.findGroupById(groupId);
    if (Objects.nonNull(response.getBody())) {
      return response.getBody();
    }
    throw new RuntimeException("could not get group with id: " + groupId);
  }

  public Map<String, List<OperatorType>> getOperatorsMap() {
    Map<String, List<OperatorType>> operatorsMap = new HashMap<>();

    List<OperatorType> standOperators = new ArrayList<>(OperatorClassifierUtil.getStandardOperators());
    standOperators.add(OperatorType.IS_EMPTY);
    standOperators.add(OperatorType.IS_NOT_EMPTY);

    List<OperatorType> numericOperators = new ArrayList<>(OperatorClassifierUtil.getNumericOperators());

    List<OperatorType> stringOperators = new ArrayList<>(OperatorClassifierUtil.getStringOperators());

    List<OperatorType> dateOperators = new ArrayList<>(OperatorClassifierUtil.getDateOperators());

    operatorsMap.put("standardOperators", standOperators);
    operatorsMap.put("numericOperators", numericOperators);
    operatorsMap.put("stringOperators", stringOperators);
    operatorsMap.put("dateOperators", dateOperators);

    return operatorsMap;
  }

}
