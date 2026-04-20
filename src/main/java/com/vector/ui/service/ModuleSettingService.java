package com.vector.ui.service;
import com.vector.ui.commons.dto.IndustryType;

import java.util.ArrayList;
import java.util.Collections;
import java.util.HashMap;
import java.util.Iterator;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.SortedSet;
import java.util.TreeSet;
import java.util.stream.Collectors;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.util.CollectionUtils;

import com.vector.ui.commons.dto.module.FieldDTO;
import com.vector.ui.commons.dto.module.FieldDependencyDTO;
import com.vector.ui.commons.dto.module.LayoutDTO;
import com.vector.ui.commons.dto.module.LayoutToFieldMappingDTO;
import com.vector.ui.commons.dto.module.ModuleDTO;
import com.vector.ui.commons.dto.module.ModuleDataAssignmentRuleDTO;
import com.vector.ui.commons.dto.module.PageLayoutDTO;
import com.vector.ui.commons.dto.module.SectionDTO;
import com.vector.ui.commons.dto.module.render.LayoutRenderDTO;
import com.vector.ui.commons.dto.module.render.PageLayoutRenderDTO;
import com.vector.ui.commons.enums.ModuleType;
import com.vector.ui.commons.enums.RefType;
import com.vector.ui.conf.feign.ApiServerFeignClient;

import lombok.extern.slf4j.Slf4j;

@Slf4j
@Service
public class ModuleSettingService {

    @Autowired
    private ApiServerFeignClient apiServerFiegnClient;

    @Autowired
    private VectorWebAPIService vectorWebService;

    @Value("${vector.api.roles-by-orgid-productid}")
    private String apiUrl;

    public List<ModuleDTO> getAllModulesByOrganizationId(Long organizationId) {
        log.info("Request sent to API-SERVER to get all modules for organization id : {}", organizationId);
        try {
            List<ModuleDTO> modulesList = apiServerFiegnClient.getAllModules(RefType.ORGANIZATION, organizationId);

            log.info("Request Successfully COMPLETED to get all modules for organization id : {}, Response: {}", organizationId,
                    modulesList);

            return modulesList;

        } catch (Exception e) {
            log.error("Request FAILED to get all modules for organization id : {} with Exception: {}", organizationId, e);
        }

        return Collections.emptyList();

    }

    public List<FieldDTO> getAllFieldsByModuleId(@NotNull Long moduleId) {
        log.info("Fetching all Fields for module id : {}", moduleId);
        List<FieldDTO> fields = apiServerFiegnClient.getAllFieldsByModuleId(moduleId, false).getBody();
        removeSystemDefinedFields(fields);
        return fields;
    }

    public Map<Long, List<String>> getAllFieldsToLayoutMappings(@NotNull Long moduleId) {
        List<LayoutToFieldMappingDTO> fieldToLayoutsMapping = apiServerFiegnClient.getAllFieldToLayoutMapping(moduleId).getBody();
        if (Objects.nonNull(fieldToLayoutsMapping)) {
            HashMap<Long, List<String>> fieldLayoutsMap = new HashMap<>();
            List<LayoutDTO> layouts = getLayoutsForModuleId(moduleId);
            for (LayoutToFieldMappingDTO mapping : fieldToLayoutsMapping) {
                Long fieldId = mapping.getFieldId();
                Long layoutId = mapping.getLayoutId();
                for (LayoutDTO layout : layouts) {
                    if (layout.getId().equals(layoutId)) {
                        List<String> layoutsListByFieldId = fieldLayoutsMap.getOrDefault(fieldId, new ArrayList<>());
                        layoutsListByFieldId.add(layout.getLabel());
                        fieldLayoutsMap.put(fieldId, layoutsListByFieldId);
                        break;
                    }
                }
            }
            return fieldLayoutsMap;
        }
        return Map.of();
    }

    public Map<Long, String> getRolesByOrgId(Long orgId) {
        log.info("Fetching all roles for organization id : {}", orgId);
        return vectorWebService.getRolesByOrgIdAndProductId(orgId);
    }

    public Map<Long, String> getAllPermissionsByModuleType(ModuleType moduleType) {
        log.info("Fetching all roles for moduleType: {}", moduleType);
        return vectorWebService.getAllPermissionsByModuleType(moduleType);
    }

    public PageLayoutRenderDTO getPageLayoutById(Long moduleId, Long layoutId) {
        log.info("Fetching PageLayout for layout id : {}", layoutId);
        return apiServerFiegnClient.getPageLayoutById(moduleId, layoutId).getBody();
    }

    public PageLayoutRenderDTO getDraftPageLayoutById(Long moduleId, Long layoutId) {
        log.info("Fetching PageLayout for layout id : {}", layoutId);
        return apiServerFiegnClient.getDraftPageLayoutById(moduleId, layoutId).getBody();
    }

    public ModuleDTO getModuleById(Long moduleId) {
        log.info("Fetching module by id : {}", moduleId);
        return apiServerFiegnClient.getModuleById(moduleId).getBody();
    }

    public ModuleDTO getDraftModuleById(Long moduleId) {
        log.info("Fetching draft module by id : {}", moduleId);
        return apiServerFiegnClient.getDraftModuleById(moduleId).getBody();
    }

    public PageLayoutDTO getPageLayoutTemplate(Long moduleId) {
        log.info("Fetching Page Layout template for module Id : {}", moduleId);
        return apiServerFiegnClient.getPageLayoutTemplate(moduleId).getBody();
    }

    public List<LayoutDTO> getLayoutsForModuleId(@NotNull Long moduleId) {
        return apiServerFiegnClient.getAllLayoutsByModuleId(moduleId).getBody();
    }

    public List<LayoutDTO> getDraftLayoutsForModuleId(@NotNull Long moduleId) {
        return apiServerFiegnClient.getDraftLayoutsForModuleId(moduleId).getBody();
    }

    public Long createDefaultLayoutByIndustryType(@NotNull Long moduleId) {
        ResponseEntity<Long> respEntity = apiServerFiegnClient.createLayoutByIndustryType(moduleId);

        if (!HttpStatus.OK.equals(respEntity.getStatusCode())) {
            log.error("CAE while creating default layout for moduleId: {}", moduleId);

            // TODO - How do we want to handle the error here
            return null;
        }

        return respEntity.getBody();
    }

    public Long createLayoutByCloning(Long moduleId, LayoutDTO layoutDTO) {
        ResponseEntity<Long> respEntity = apiServerFiegnClient.createLayoutByCloning(moduleId, layoutDTO);

        if (!HttpStatus.OK.equals(respEntity.getStatusCode())) {
            log.error("CAE while cloning layoutId: {} for moduleId: {}", layoutDTO.getCloneLayoutId(), layoutDTO.getModuleId());

            // TODO - How do we want to handle the error here
            return null;
        }

        return respEntity.getBody();
    }

    public Long getModuleIdByType(ModuleType moduleType) {
        return apiServerFiegnClient.getModuleIdByType(moduleType).getBody();
    }

    public List<FieldDTO> getFieldsByLayoutId(Long moduleId, Long layoutId) {
        return apiServerFiegnClient.getFieldsByLayoutId(moduleId, layoutId).getBody();
    }

    public List<FieldDTO> getFieldsByUserRole(Long moduleId, Long layoutId, Long userRoleId) {
        return apiServerFiegnClient.getFieldsByUserRoleId(moduleId, layoutId, userRoleId).getBody();
    }

    public Map<Long, String> getRolesMapForLayout(Map<Long, String> rolesMap, LayoutRenderDTO layoutDTO) {

        Map<Long, String> sharedToRolesMap = new LinkedHashMap<>();

        if (!CollectionUtils.isEmpty(layoutDTO.getSharedToRoles())) {
            for (Long roleId : layoutDTO.getSharedToRoles()) {

                if (Objects.nonNull(rolesMap.get(roleId))) {
                    sharedToRolesMap.put(roleId, rolesMap.get(roleId));
                }
            }
        }

        return sharedToRolesMap;
    }

    public List<SectionDTO> getOrderedSectionsList(Map<Integer, String> sectionPositions, List<SectionDTO> sectionsList,
            List<FieldDTO> fieldsList, List<List<FieldDTO>> processedFieldsList) {

        List<SectionDTO> orderedSectionList = new ArrayList<>();

        SortedSet<Integer> sortedKeys = new TreeSet<>(sectionPositions.keySet());

        for (Integer key : sortedKeys) {
            // Key: position and value: sectionId
            Long sectionId = Long.parseLong(sectionPositions.get(key));
            for (SectionDTO section : sectionsList) {
                if (sectionId.equals(section.getId())) {
                    orderedSectionList.add(section);
                    // processedFieldsList.add(fieldListProcessor(fieldsList,
                    // section.getFieldPositions()));
                    break;
                }
            }
        }

        return orderedSectionList;
    }

    public List<FieldDTO> fieldListProcessor(List<FieldDTO> fieldsList, Map<Integer, String> fieldPositions) {
        // to prepare the list of field list as per the order to populate on UI

        List<FieldDTO> fieldDtoList = new ArrayList<>();

        SortedSet<Integer> sortedKeys = new TreeSet<>(fieldPositions.keySet());

        Iterator<Integer> keysItr = sortedKeys.iterator();
        int previousKey = keysItr.next();

        List<Integer> missingKeys = new ArrayList<>();

        while (keysItr.hasNext()) {
            int curKey = keysItr.next();
            if (curKey - previousKey != 1) {
                missingKeys.add(curKey - 1);
            }
            previousKey = curKey;
        }

        sortedKeys.addAll(missingKeys);

        for (Integer key : sortedKeys) {
            int fieldPos = -1;

            if (Objects.isNull(fieldPositions.get(key))) {
                fieldDtoList.add(new FieldDTO());
            } else {
                Long fieldId = Long.parseLong(fieldPositions.get(key));
                for (int j = 0; j < fieldsList.size(); j++) {

                    if (fieldId.equals(fieldsList.get(j).getId())) {
                        fieldDtoList.add(fieldsList.get(j));
                        fieldPos = j;
                        break;
                    }
                }
                // Preparing Unused field list: removing the fields that are found in the field
                // position map
                if (fieldPos != -1) {
                    fieldsList.remove(fieldPos);
                }
            }
        }

        return fieldDtoList;
    }

    public void removeSystemDefinedFields(List<FieldDTO> fieldsList) {

        Iterator<FieldDTO> fieldIterator = fieldsList.iterator();
        while (fieldIterator.hasNext()) {
            FieldDTO field = fieldIterator.next();
            if (Boolean.TRUE.equals(field.getIsSystemDefined())) {
                fieldIterator.remove();
            }
        }
    }

    public Map<Long, List<FieldDTO>> getModuleIdToFieldsMap(Long orgId) {
        ResponseEntity<List<FieldDTO>> response = apiServerFiegnClient.getFieldsByRefId();
        List<FieldDTO> fieldsByOrgId = response.getBody();
        if (Objects.nonNull(fieldsByOrgId)) {
            return fieldsByOrgId.stream().collect(Collectors.groupingBy(FieldDTO::getModuleId));
        }
        log.error("could not get fields for org id: {}", orgId);
        return Collections.emptyMap();
    }

    public List<FieldDependencyDTO> getAllFieldDependenciesByModuleId(@NotNull Long moduleId) {
        ResponseEntity<List<FieldDependencyDTO>> responseEntity = apiServerFiegnClient.getAllFieldDependenciesByModuleId(moduleId);
        if (Objects.nonNull(responseEntity)) {
            return responseEntity.getBody();
        }
        return Collections.emptyList();
    }

    public FieldDependencyDTO getFieldDependencyById(@Positive @NotNull Long dependencyId) {
        ResponseEntity<FieldDependencyDTO> responseEntity = apiServerFiegnClient.getFieldDependencyById(dependencyId);
        if (Objects.nonNull(responseEntity)) {
            return responseEntity.getBody();
        }
        return null;
    }

    public FieldDependencyDTO checkForCircularDependency(@Positive @NotNull Long childFieldId, @Positive @NotNull Long parentFieldId,
            @Positive @NotNull Long layoutId) {
        ResponseEntity<FieldDependencyDTO> responseEntity = apiServerFiegnClient
                .getFieldDependencyByChildFieldAndParentFieldIdAndLayoutId(childFieldId, parentFieldId, layoutId);
        if (Objects.nonNull(responseEntity)) {
            responseEntity.getBody();
        }
        return null;
    }

    public FieldDependencyDTO checkIfParentFieldExistsForAChildField(@Positive @NotNull Long childFieldId,
            @Positive @NotNull Long layoutId) {
        ResponseEntity<FieldDependencyDTO> responseEntity = apiServerFiegnClient
                .getFieldDependencyByChildFieldAndParentFieldIdAndLayoutId(childFieldId, null, layoutId);
        if (Objects.nonNull(responseEntity)) {
            responseEntity.getBody();
        }
        return null;
    }

    public List<FieldDependencyDTO> getAllFieldDependenciesByLayoutId(@Positive @NotNull Long layoutId) {
        ResponseEntity<List<FieldDependencyDTO>> responseEntity = apiServerFiegnClient.getAllFieldDependenciesByLayoutId(layoutId);
        if (Objects.nonNull(responseEntity)) {
            return responseEntity.getBody();
        }
        return Collections.emptyList();
    }

    public List<ModuleDataAssignmentRuleDTO> getAssignmentRulesByModuleId(Long moduleId) {
        ResponseEntity<List<ModuleDataAssignmentRuleDTO>> responseEntity = apiServerFiegnClient.getAssignmentRulesByModuleId(moduleId);
        if (Objects.nonNull(responseEntity)) {
            return responseEntity.getBody();
        }
        return Collections.emptyList();
    }
}
