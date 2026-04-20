package com.vector.ui.service;

import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.OutputStream;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Map.Entry;
import java.util.Objects;

import jakarta.validation.constraints.NotNull;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.vector.ui.commons.dto.IndustryType;
import com.vector.ui.commons.dto.OrgRole;
import com.vector.ui.commons.dto.UserDTO;
import com.vector.ui.commons.dto.module.FieldDTO;
import com.vector.ui.commons.dto.module.LayoutDTO;
import com.vector.ui.commons.dto.module.ModuleDTO;
import com.vector.ui.commons.dto.module.ModuleLinkDTO;
import com.vector.ui.commons.dto.module.TemplateUsageMappingDTO;
import com.vector.ui.commons.dto.module.TagDTO;
import com.vector.ui.commons.dto.module.TemplateAuditLogDTO;
import com.vector.ui.commons.dto.query.ModuleLinksPageDTO;
import com.vector.ui.commons.dto.query.SearchQuery;
import com.vector.ui.commons.dto.workflow.WorkflowBotDTO;
import com.vector.ui.commons.enums.RefType;
import com.vector.ui.commons.enums.TemplateCheckpoint;
import com.vector.ui.conf.feign.ApiServerFeignClient;
import com.vector.ui.dto.TemplateDTO;
import com.vector.ui.dto.TemplateObject;

import lombok.extern.slf4j.Slf4j;

@Slf4j
@Service
public class TemplateService {

    @Autowired
    private ApiServerFeignClient apiServerFiegnClient;

    @Autowired
    private VectorWebAPIService vectorWebService;

    public Map<String, Object> getAllTemplates() {
        log.info("Fetching list of templates");
        return apiServerFiegnClient.getAllTemplates().getBody();
    }

    public List<IndustryType> getIndustryTypes() {
        return vectorWebService.getListOfIndustryTypes();
    }

    public List<String> getListOfTeamSizes() {
        return vectorWebService.getListOfTeamSizes();
    }

    public List<ModuleDTO> getGlobalModules() {
        return apiServerFiegnClient.getAllModules(RefType.TEMPLATE, null);
    }

    public List<ModuleDTO> getTemplateModulesByTemplateId(Long templateId) {
        return apiServerFiegnClient.getModulesByTemplateId(templateId).getBody();
    }

    public List<OrgRole> getRolesByTemplateId(Long templateId) {
        List<Long> existingTemplateRoleIds = apiServerFiegnClient.getExistingTemplateRoles(templateId);
        return vectorWebService.getRoleDetailsByIds(existingTemplateRoleIds);

    }

    public List<OrgRole> getGlobalRoles() {
        return vectorWebService.getGlobalRoles();
    }

    public List<OrgRole> getDefaultTemplateRoles() {
        return vectorWebService.getDefaultTemplateRoles();
    }

    public Long createTemplate(TemplateDTO templateDto, UserDTO userDetails) {
        try {
            List<OrgRole> templateDefaultRoles = getDefaultTemplateRoles();
            List<Long> roleIdsList = new ArrayList<>();

            templateDefaultRoles.forEach(role -> {
                if (role.getName().equals("Administrator")) {
                    roleIdsList.add(role.getId());
                    return;
                }
            });

            templateDto.setRoles(roleIdsList);
            templateDto.setIconFile(null);

            log.info("Sending request to API-SERVER to create new template with Details: {}, by UserId: {}", templateDto,
                    userDetails.getId());
            Long templateId = apiServerFiegnClient.createTemplate(templateDto);
            log.info("Response recieved successfully created template with id: {}", templateId);
            return templateId;
        } catch (Exception e) {
            log.error("CAE while creating template with Details: {}, UserId: {}, Exception: {}", templateDto, userDetails.getId(), e);
            return null;
        }
    }

    public Long updateTemplate(Long templateId, TemplateDTO templateDto) {
        try {
            List<OrgRole> templateDefaultRoles = getDefaultTemplateRoles();
            List<Long> roleIdsList = new ArrayList<>();

            templateDefaultRoles.forEach(role -> {
                if (role.getName().equals("Administrator")) {
                    roleIdsList.add(role.getId());
                    return;
                }
            });

            templateDto.setRoles(roleIdsList);
            templateDto.setIconFile(null);

            apiServerFiegnClient.createTemplate(templateDto);
            log.info("Successfully created template with id: {}", templateId);
            return templateId;
        } catch (Exception e) {
            log.error("CAE while creating template with Details: {}, Exception: {}", templateDto, e);
            return null;
        }
    }

    public static File convertMultiPartFileToFile(MultipartFile multipartFile) throws IOException {
        File convertedFile = new File(multipartFile.getOriginalFilename());
        try (OutputStream outputStream = new FileOutputStream(convertedFile)) {
            outputStream.write(multipartFile.getBytes());
        }
        return convertedFile;
    }

    public boolean associateRolesWithTemplate(Long templateId, Long roleId) {
        try {
            boolean isRoleAssosiated = apiServerFiegnClient.associateRolesWithTemplate(templateId, roleId);
            log.info("Successfully associated roles with templateId: {} with roleId: {}", templateId, roleId);
            return isRoleAssosiated;
        } catch (Exception e) {
            log.error("CAE while trying to associate role with template, templateId: {} and roleId: {}, Exception: {}", templateId, roleId,
                    e);
            return false;
        }
    }

    public OrgRole createRoleAndAssociateWithTemplate(UserDTO userDetails, OrgRole roleDTO, Long templateId) {
        OrgRole orgRole = new OrgRole();

        orgRole.setName(roleDTO.getName());
        orgRole.setDescription(roleDTO.getDescription());
        orgRole.setType("template");
        orgRole.setCreatedBy(userDetails.getId());
        orgRole.setOrgId(-1l);

        OrgRole role = vectorWebService.createRole(orgRole);

        try {
            boolean isRoleAssociationSuccess = apiServerFiegnClient.associateRolesWithTemplate(templateId, role.getId());
            log.info("Successfully associated role with template Id: {}", templateId);

            if (isRoleAssociationSuccess) {
                return role;
            }

        } catch (Exception e) {
            log.error("CAE while associating role with template Id: {}", e);
        }
        return null;
    }

    public List<TagDTO> getTagsForTemplates() {
        return apiServerFiegnClient.getTagsForTemplates().getBody();
    }

    public boolean isTemplateExist(Long templateId) {
        return apiServerFiegnClient.validateTemplateId(templateId).getBody();
    }

    public TemplateDTO getTemplateById(Long templateId) {
        return apiServerFiegnClient.getTemplateById(templateId);
    }

    public Boolean removeRoleFromTemplate(Long templateId, Long roleId) {
        return apiServerFiegnClient.removeRoleFromTemplate(templateId, roleId);
    }

    public Map<IndustryType, Long> getIndustryToUsageCountMap(List<IndustryType> industries, List<TemplateDTO> templates) {
        Map<IndustryType, Long> industryToUsageCountMap = new HashMap<>();
        for (IndustryType industry : industries) {
            industryToUsageCountMap.put(industry, 0l);
            for (TemplateDTO template : templates) {
                if (template.getIndustries().contains(industry.getId())) {
                    industryToUsageCountMap.put(industry, industryToUsageCountMap.getOrDefault(industry, 0l) + 1);
                }
            }
        }
        return industryToUsageCountMap;
    }

    public Map<Long, Long> getTemplateUsageMap() {
        try {
            List<TemplateUsageMappingDTO> mappings = apiServerFiegnClient.getTemplateUsageMap().getBody();

            Map<Long, Long> templateToUsageCountMap = new HashMap<>();

            for (TemplateUsageMappingDTO dto : mappings) {
                templateToUsageCountMap.put(dto.getTemplateId(), templateToUsageCountMap.getOrDefault(dto.getTemplateId(), 0l) + 1);
            }
            return templateToUsageCountMap;
        } catch (Exception e) {
            log.error("Some error occured while getting template usage map", e);
        }
        return Map.of();
    }

    public TemplateObject getAllTemplatesByQuery(SearchQuery queryObject) {
        try {
            log.info("Sending request to get all Templates by filter and sort SearchQuery: {}", queryObject);
            TemplateObject response = apiServerFiegnClient.getAllTemplatesByQuery(queryObject).getBody();
            log.info("Response recieved successfully to get all Templates by filter and sort SearchQuery: {}", queryObject);
            return response;

        } catch (Exception e) {
            log.error("CAE while getting all Templates by filter and sort SearchQuery: {} and Exception: {}", queryObject, e);
            return null;
        }
    }

    public TemplateObject getAllDraftTemplatesByQuery(SearchQuery queryObject) {
        try {
            log.info("Sending request to get all Draft Templates by pagination SearchQuery: {}", queryObject);
            TemplateObject response = apiServerFiegnClient.getAllDraftTemplatesByQuery(queryObject);
            log.info("Response recieved successfully to get all Draft Templates by pagination SearchQuery: {}", queryObject);
            return response;

        } catch (Exception e) {
            log.error("CAE while getting all Draft Templates by pagination SearchQuery: {} and Exception: {}", queryObject, e);
            return null;
        }
    }

    public Long createDefaultDraftLayoutForModuleInTemplate(@NotNull Long moduleId, Long templateId) {
        ResponseEntity<Long> respEntity = apiServerFiegnClient.createDraftLayoutByIndustryType(moduleId);

        if (!HttpStatus.OK.equals(respEntity.getStatusCode())) {
            log.error("CAE while creating default layout for moduleId: {} in template id: {}", moduleId, templateId);

            return null;
        }

        return respEntity.getBody();
    }

    public List<LayoutDTO> getLayoutsByModuleIds(List<Long> moduleIds) {
        return apiServerFiegnClient.getDraftLayoutsByModuleIds(moduleIds).getBody();
    }

    public TemplateCheckpoint getTemplateCheckpoint(Long templateId) {
        try {
            return apiServerFiegnClient.getTemplateCheckpoint(templateId);
        } catch (Exception e) {
            e.printStackTrace();
            return null;
        }
    }

    public boolean associateWorkflowWithTemplate(Long templateId, WorkflowBotDTO createdWorkflow) {

        try {
            return apiServerFiegnClient.associateWorkflowWithTemplate(templateId, createdWorkflow.getId());
        } catch (Exception e) {
            e.printStackTrace();
            return false;
        }

    }

    public Map<String, List<Long>> getModuleIdToSharedToRoleLabelMap(List<ModuleDTO> templateModules, Map<Long, String> permissionsMap,
            List<OrgRole> templateRoles) {
        Map<String, List<Long>> moduleIdToSharedToRoleIdMap = new HashMap<>();
        for (ModuleDTO module : templateModules) {
            Map<Long, List<Long>> modulePermissions = module.getPermissions();
            for (Entry<Long, List<Long>> entry : modulePermissions.entrySet()) {
                Long roleId = entry.getKey();
                List<Long> moduleRolePermissions = modulePermissions.get(roleId);
                for (Long permissionId : moduleRolePermissions) {
                    if (Objects.equals(permissionsMap.get(permissionId), "View")
                            || Objects.equals(permissionsMap.get(permissionId), "Create")
                            || Objects.equals(permissionsMap.get(permissionId), "Edit")) {
                        List<Long> roles = moduleIdToSharedToRoleIdMap.getOrDefault(module.getLabel(), new ArrayList<>());
                        roles.add(roleId);
                        moduleIdToSharedToRoleIdMap.put(module.getLabel(), roles);
                        break;
                    }
                }
            }
        }
        return moduleIdToSharedToRoleIdMap;
    }

    public List<ModuleLinkDTO> getAllModuleLinksForTemplate(@NotNull Long templateId) {
        return apiServerFiegnClient.getAllModuleLinks(RefType.TEMPLATE, templateId).getBody();
    }

    public ModuleLinksPageDTO getModuleLinkPage(@NotNull Long templateId, @NotNull SearchQuery queryObject) {
        log.info("Fetching list of module links for template id : {}", templateId);
        return apiServerFiegnClient.getModuleLinksPage(RefType.TEMPLATE, templateId, queryObject).getBody();
    }

    public List<FieldDTO> getAllFieldsByModuleIdAndFieldType(Long id, String fieldType) {
        log.info("Fetching fields by module id : {} and field type: {}", fieldType);
        return apiServerFiegnClient.getAllFieldsByModuleIdAndFieldType(id, fieldType).getBody();
    }

    public Boolean saveModulesAsDraft(Long templateId) {

        return apiServerFiegnClient.saveModulesAsDraft(templateId);
    }

    public Map<String, List<TemplateAuditLogDTO>> getRevisionHistoryByTemplateId(Long templateId) {
        List<TemplateAuditLogDTO> allLogs = apiServerFiegnClient.getRevisionHistoryByTemplateId(templateId).getBody();
        SimpleDateFormat dateFormat = new SimpleDateFormat("dd MMM, yyyy");
        Map<String, List<TemplateAuditLogDTO>> dateToLogsMap = new HashMap<>();
        for (TemplateAuditLogDTO log : allLogs) {
            Date updatedTime = log.getUpdatedAt();
            String date = dateFormat.format(updatedTime);
            List<TemplateAuditLogDTO> logs = dateToLogsMap.getOrDefault(date, new ArrayList<>());
            logs.add(log);
            dateToLogsMap.put(date, logs);
        }
        return dateToLogsMap;
    }

    public TemplateDTO getPublishedTemplateById(Long templateId) {
        return apiServerFiegnClient.getPublishedTemplateById(templateId).getBody();
    }

    public TemplateDTO getTemplateInEditById(Long templateId) {
        return apiServerFiegnClient.getTemplateInEditById(templateId).getBody();
    }

    public Map<String, List<FieldDTO>> getUsedAndUnusedFieldsMap(@NotNull Long moduleId) {
        return apiServerFiegnClient.getUsedAndUnusedFieldsMapForTemplateModuleCard(moduleId).getBody();
    }

    public Long getBoldFieldId(@NotNull Long moduleId) {
        return apiServerFiegnClient.getBoldFieldIdForDraftModule(moduleId).getBody();
    }

    public void setupOrg(Long templateId) {
        apiServerFiegnClient.setupOrg(templateId);
    }
}
