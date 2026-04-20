package com.vector.ui.conf.feign;
import com.vector.ui.commons.dto.IndustryType;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;

import com.vector.ui.commons.dto.module.DocumentImportJobDTO;
import com.vector.ui.commons.dto.module.DocumentImportJobDetails;
import com.vector.ui.commons.dto.module.DocumentImportRecordDetails;
import com.vector.ui.commons.dto.module.FieldDTO;
import com.vector.ui.commons.dto.module.FieldDependencyDTO;
import com.vector.ui.commons.dto.module.LayoutDTO;
import com.vector.ui.commons.dto.module.LayoutToFieldMappingDTO;
import com.vector.ui.commons.dto.module.ModuleDTO;
import com.vector.ui.commons.dto.module.ModuleDataAccessGroupDTO;
import com.vector.ui.commons.dto.module.ModuleDataAssignmentRuleDTO;
import com.vector.ui.commons.dto.module.ModuleLinkDTO;
import com.vector.ui.commons.dto.module.ModuleLinkRenderDTO;
import com.vector.ui.commons.dto.module.OrgMetaDataDTO;
import com.vector.ui.commons.dto.module.PageLayoutDTO;
import com.vector.ui.commons.dto.module.TagDTO;
import com.vector.ui.commons.dto.module.TemplateAuditLogDTO;
import com.vector.ui.commons.dto.module.TemplateUsageMappingDTO;
import com.vector.ui.commons.dto.module.data.ModuleDataDTO;
import com.vector.ui.commons.dto.module.data.TimelineEntryDTO;
import com.vector.ui.commons.dto.module.render.PageLayoutRenderDTO;
import com.vector.ui.commons.dto.org.OrganizationDto;
import com.vector.ui.commons.dto.query.ModuleLinksPageDTO;
import com.vector.ui.commons.dto.query.SearchQuery;
import com.vector.ui.commons.enums.ModuleType;
import com.vector.ui.commons.enums.RefType;
import com.vector.ui.commons.enums.TemplateCheckpoint;
import com.vector.ui.commons.enums.ViewType;
import com.vector.ui.commons.util.Mappings;
import com.vector.ui.conf.feign.conf.ApiServerFeignClientConfig;
import com.vector.ui.dto.TemplateDTO;
import com.vector.ui.dto.TemplateObject;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

@FeignClient(name = "clm-api-server", url = "http://localhost:8000", configuration = ApiServerFeignClientConfig.class, contextId = "clmApiClientV1")
public interface ApiServerFeignClient {

    @GetMapping(value = Mappings.ORG_METADATA, consumes = MediaType.APPLICATION_JSON_VALUE)
    public OrgMetaDataDTO getOrgMetaData(@PathVariable Long orgId);

    @PostMapping(value = Mappings.MODULES)
    public ResponseEntity<ModuleDTO> createModule(ModuleDTO moduleDTO);

    @PostMapping(value = "/api/v1/modules/{moduleId}/layouts/by-industry", consumes = MediaType.APPLICATION_JSON_VALUE, produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<Long> createLayoutByIndustryType(@PathVariable Long moduleId);

    @PostMapping(value = Mappings.DRAFT_MODULE_LAYOUTS_BY_INDUSTRY_TYPE, consumes = MediaType.APPLICATION_JSON_VALUE, produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<Long> createDraftLayoutByIndustryType(@PathVariable Long moduleId);

    @PostMapping(value = "/api/v1/modules/{moduleId}/layouts/by-cloning", consumes = MediaType.APPLICATION_JSON_VALUE, produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<Long> createLayoutByCloning(@PathVariable Long moduleId, @RequestBody LayoutDTO layoutDTO);

    @GetMapping(value = Mappings.MODULES, consumes = MediaType.APPLICATION_JSON_VALUE)
    public List<ModuleDTO> getAllModules(@RequestParam("scope") RefType scope, @RequestParam(required = false) Long referenceId);

    @GetMapping(value = Mappings.DRAFT_MODULES, consumes = MediaType.APPLICATION_JSON_VALUE)
    public List<ModuleDTO> getAllDraftModules(@RequestParam("scope") RefType scope, @RequestParam(required = false) Long referenceId);

    @GetMapping(value = "/api/v1/modules/{moduleId}/layouts", consumes = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<List<LayoutDTO>> getAllLayoutsByModuleId(@PathVariable("moduleId") Long moduleId);

    @GetMapping(value = Mappings.DRAFT_MODULE_LAYOUTS_BY_MODULE_ID, consumes = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<List<LayoutDTO>> getDraftLayoutsForModuleId(@PathVariable("moduleId") Long moduleId);

    @GetMapping(value = "/api/v1/modules/{moduleId}/field-mappings", consumes = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<List<LayoutToFieldMappingDTO>> getAllFieldToLayoutMapping(@PathVariable Long moduleId);

    @GetMapping(value = "/api/v1/modules/{moduleId}/fields", consumes = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<List<FieldDTO>> getAllFieldsByModuleId(@PathVariable Long moduleId, @RequestParam boolean isSearchable);

    @GetMapping(value = "/api/v1/modules/{moduleId}/page-layouts/{layoutId}", consumes = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<PageLayoutRenderDTO> getPageLayoutById(@PathVariable("moduleId") Long moduleId,
            @PathVariable("layoutId") Long layoutId);

    @GetMapping(value = Mappings.DRAFT_MODULE_PAGE_LAYOUTS_BY_ID, consumes = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<PageLayoutRenderDTO> getDraftPageLayoutById(@PathVariable("moduleId") Long moduleId,
            @PathVariable("layoutId") Long layoutId);

    @GetMapping(value = "/api/v1/modules/{moduleId}", consumes = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<ModuleDTO> getModuleById(@PathVariable("moduleId") Long moduleId);

    @GetMapping(value = Mappings.DRAFT_MODULES_BY_ID, consumes = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<ModuleDTO> getDraftModuleById(@PathVariable("moduleId") Long moduleId);

    @GetMapping(value = "/api/v1/roles")
    public ResponseEntity<Map<Long, String>> getAllRolesByOrganizationId(@RequestParam Long organizationId);

    @GetMapping(value = "/api/v1/page-layout")
    public ResponseEntity<PageLayoutDTO> getPageLayoutTemplate(@RequestParam Long moduleId);

    @GetMapping(value = "/api/v1/workflow-states")
    public ResponseEntity<Map<Long, String>> getWorkflowStates(@RequestParam("moduleId") Long moduleId,
            @RequestParam("organizationId") String encryptOrganisationId);

    @GetMapping(value = "/api/v1/modules/type")
    public ResponseEntity<Long> getModuleIdByType(@RequestParam("moduleType") ModuleType moduleType);

    @GetMapping(value = "/api/v1/modules/{moduleId}/layouts/{layoutId}/fields")
    public ResponseEntity<List<FieldDTO>> getFieldsByLayoutId(@PathVariable("moduleId") Long moduleId,
            @PathVariable("layoutId") Long layoutId);

    @GetMapping(value = "/api/v1/modules/{moduleId}/layouts/{layoutId}/fields/{userRoleId}")
    public ResponseEntity<List<FieldDTO>> getFieldsByUserRoleId(@PathVariable Long moduleId, @PathVariable Long layoutId,
            @PathVariable Long userRoleId);

    @GetMapping(value = "/api/v1/modules/{moduleId}/layouts/{layoutId}")
    public ResponseEntity<LayoutDTO> getLayoutById(@PathVariable("moduleId") Long moduleId, @PathVariable("layoutId") Long layoutId);

    @GetMapping(value = "/api/v1/modules/{moduleId}/page-layouts/{layoutId}/render")
    public ResponseEntity<PageLayoutRenderDTO> getPageLayoutToRender(@PathVariable Long moduleId, @PathVariable Long layoutId);

    @GetMapping(value = "/api/v1/tags", consumes = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<List<TagDTO>> getAllTagsByOrgId();

    @GetMapping(value = "/api/v1/modules/{moduleId}/system-defined-fields", consumes = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<Map<String, String>> getAllSystemDefinedFieldsByModuleId(@PathVariable("moduleId") Long moduleId);

    @GetMapping("/api/v1/module-card")
    public ResponseEntity<HashMap<String, List<FieldDTO>>> getUsedAndUnusedFieldsMap(@RequestParam("moduleId") Long moduleId);

    @GetMapping(Mappings.DRAFT_MODULE_CARDS)
    public ResponseEntity<HashMap<String, List<FieldDTO>>> getUsedAndUnusedFieldsMapForTemplateModuleCard(
            @RequestParam("draftModuleId") Long draftModuleId);

    @GetMapping("/api/v1/module-card/bold-field")
    public ResponseEntity<Long> getBoldFieldId(@RequestParam Long moduleId);

    @GetMapping(Mappings.DRAFT_MODULE_CARDS + "/bold-field")
    public ResponseEntity<Long> getBoldFieldIdForDraftModule(@RequestParam Long moduleId);

    @GetMapping(value = "/api/v1/modules/{moduleId}/pipeline")
    public ResponseEntity<Long> getWorkflowIdByModuleId(@PathVariable("moduleId") Long moduleId);

    // Leads
    @GetMapping(value = Mappings.DATA_MODULES_LEADS)
    public ResponseEntity<List<ModuleDataDTO>> getAllLeadsByModuleId(@PathVariable("moduleId") Long moduleId,
            @RequestParam("viewType") ViewType viewType);

    // document count
    @GetMapping(value = Mappings.DATA_MODULES_LEADS + "/count")
    public List<ModuleDataDTO> getAllDocumentsByModuleId(@PathVariable("moduleId") Long moduleId);

    @PostMapping(value = Mappings.DATA_MODULES_LEADS + "/count")
    public Long getAllDocumentsCountByModuleId(@PathVariable("moduleId") Long moduleId, @RequestBody SearchQuery searchQuery);

    @GetMapping(value = Mappings.DATA_MODULES_LEADS + "/{leadId}")
    public ResponseEntity<ModuleDataDTO> getLeadById(@PathVariable("moduleId") Long moduleId, @PathVariable("leadId") String leadId);

    @PostMapping(value = Mappings.DATA_MODULES_LEADS + "/user/{userId}/create")
    public ModuleDataDTO createUserDocument(@PathVariable("moduleId") Long moduleId, @PathVariable("userId") String userId);

    @PostMapping(value = Mappings.DATA_MODULES_LEADS + "/all")
    public ResponseEntity<List<ModuleDataDTO>> getAllLeadsByModuleIdAndSearchQuery(@PathVariable("moduleId") Long moduleId,
            @RequestBody SearchQuery searchQuery);

    @PostMapping(value = Mappings.DATA_MODULES_LEADS + "/all-by-month")
    public ResponseEntity<Map<Long, Set<ModuleDataDTO>>> getAllLeadsByMonthInterval(@PathVariable("moduleId") Long moduleId,
            @RequestBody SearchQuery searchQuery);

    @PostMapping(value = Mappings.DATA_MODULES_LEADS + "/all-by-quarter")
    public ResponseEntity<Map<Long, Set<ModuleDataDTO>>> getAllLeadsByQuarterInterval(@PathVariable("moduleId") Long moduleId,
            @RequestBody SearchQuery searchQuery);

    // Templates
    @GetMapping(value = Mappings.TEMPLATE_APIS, produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<Map<String, Object>> getAllTemplates();

    @GetMapping(value = Mappings.TEMPLATE_APIS + "/{templateId}/modules")
    public ResponseEntity<List<ModuleDTO>> getModulesByTemplateId(@PathVariable("templateId") Long templateId);

    @GetMapping(value = Mappings.TEMPLATE_APIS + "/{templateId}/roles")
    public List<Long> getExistingTemplateRoles(@PathVariable("templateId") Long templateId);

    @PostMapping(value = Mappings.TEMPLATE_APIS)
    public Long createTemplate(@RequestBody TemplateDTO templateDto);

    @GetMapping(value = Mappings.TAGS + "/templates")
    public ResponseEntity<List<TagDTO>> getTagsForTemplates();

    @GetMapping(value = Mappings.TEMPLATE_APIS + "/{templateId}/validate")
    public ResponseEntity<Boolean> validateTemplateId(@PathVariable("templateId") Long templateId);

    @PostMapping(value = Mappings.TEMPLATE_APIS + "/{templateId}/roles/{roleId}")
    public boolean associateRolesWithTemplate(@PathVariable("templateId") Long templateId, @PathVariable("roleId") Long roleId);

    @PostMapping(value = Mappings.TEMPLATE_LIST_URL)
    public ResponseEntity<TemplateObject> getAllTemplatesByQuery(@RequestBody SearchQuery queryObject);

    @PostMapping(value = Mappings.TEMPLATE_DRAFT_LIST_URL)
    public TemplateObject getAllDraftTemplatesByQuery(@RequestBody SearchQuery queryObject);

    @PostMapping(value = Mappings.MODULES + "/module/layouts")
    public ResponseEntity<List<LayoutDTO>> getLayoutsByModuleIds(@RequestBody List<Long> moduleIds);

    @PostMapping(value = Mappings.DRAFT_MODULE_LAYOUTS)
    public ResponseEntity<List<LayoutDTO>> getDraftLayoutsByModuleIds(@RequestBody List<Long> moduleIds);

    @GetMapping(value = Mappings.TEMPLATE_APIS + "/{templateId}/checkpoint")
    public TemplateCheckpoint getTemplateCheckpoint(@PathVariable("templateId") Long templateId);

    @GetMapping(value = Mappings.TEMPLATE_APIS + "/{templateId}/assosiate-workflow")
    public Boolean associateWorkflowWithTemplate(@PathVariable("templateId") Long templateId, @RequestParam("workflowId") Long id);

    @GetMapping(value = Mappings.TEMPLATE_APIS + "/{templateId}")
    public TemplateDTO getTemplateById(@PathVariable("templateId") Long templateId);

    @GetMapping(value = Mappings.MODULE_LINKS + "/{referenceId}")
    public ResponseEntity<List<ModuleLinkDTO>> getAllModuleLinks(@RequestParam RefType scope, @PathVariable Long referenceId);

    @PostMapping(value = Mappings.MODULE_LINKS + "/{referenceId}/page")
    public ResponseEntity<ModuleLinksPageDTO> getModuleLinksPage(@RequestParam RefType scope, @PathVariable("referenceId") Long referenceId,
            @RequestBody @NotNull SearchQuery query);

    @GetMapping(value = Mappings.MODULES + "/{moduleId}/fields-by-type")
    public ResponseEntity<List<FieldDTO>> getAllFieldsByModuleIdAndFieldType(@PathVariable Long moduleId, @RequestParam String fieldType);

    @DeleteMapping(value = Mappings.TEMPLATE_APIS + "/{templateId}/role/{roleId}")
    public Boolean removeRoleFromTemplate(@PathVariable("templateId") Long templateId, @PathVariable("roleId") Long roleId);

    @GetMapping(value = Mappings.TEMPLATE_APIS + "/{templateId}/modules/save-draft")
    public Boolean saveModulesAsDraft(@PathVariable("templateId") Long templateId);

    @GetMapping(value = Mappings.TEMPLATE_REVISION_HISTORY)
    public ResponseEntity<List<TemplateAuditLogDTO>> getRevisionHistoryByTemplateId(@PathVariable("templateId") Long templateId);

    @GetMapping(value = Mappings.TEMPLATE_APIS + "/{templateId}/get-published-template")
    public ResponseEntity<TemplateDTO> getPublishedTemplateById(@PathVariable Long templateId);

    @GetMapping(value = Mappings.TEMPLATE_APIS + "/{templateId}/edit")
    public ResponseEntity<TemplateDTO> getTemplateInEditById(@PathVariable Long templateId);

    @GetMapping(value = Mappings.ORG_TO_TEMPLATE_USAGE_MAPPING)
    public ResponseEntity<List<TemplateUsageMappingDTO>> getTemplateUsageMap();

    @GetMapping(value = Mappings.DATA_MODULES_LEADS + Mappings.MODULE_DATA_TIMELINE)
    public List<TimelineEntryDTO> getTimelineActivity(@PathVariable("moduleId") Long moduleId,
            @PathVariable("documentId") String documentId, @RequestParam("pageNum") int pageNum,
            @RequestParam(defaultValue = "2", value = "pageSize") Integer pageSize);

    @GetMapping(value = Mappings.GET_TARGET_MODULES_LIST_FOR_SOURCE_MODULE)
    public ResponseEntity<List<ModuleDTO>> findTargetModulesToConvertFromSource(@PathVariable("sourceModuleId") Long sourceModuleId);

    @GetMapping(value = Mappings.DATA_MODULES_LEADS + "/all-by-ids")
    public ResponseEntity<List<ModuleDataDTO>> getAllDocumentsByIds(@PathVariable("moduleId") Long moduleId,
            @RequestParam("documentIds") List<String> documentIds);

    @GetMapping(value = Mappings.MODULE_LINKS)
    public ResponseEntity<List<ModuleLinkRenderDTO>> getModuleLinksBySourceAndTargetModule(
            @RequestParam("sourceModuleId") Long sourceModuleId, @RequestParam("targetModuleId") Long targetModuleId);

    @GetMapping(value = Mappings.BULK_IMPORT_PREFIX)
    public DocumentImportJobDetails getAllDocumentImportJobs(@RequestParam("pageNum") int pageNum, @RequestParam("pageSize") int pageSize);

    @GetMapping(value = Mappings.BULK_IMPORT_PREFIX + Mappings.DOCUMENT_IMPORT_JOB_DETAILS_BY_JOB_ID)
    public DocumentImportJobDTO getDocumentImportJobById(@PathVariable("jobId") String jobId);

    @GetMapping(value = Mappings.BULK_IMPORT_PREFIX + Mappings.API_DOCUMENT_IMPORT_HISTORY_BY_JOB_ID + "/all")
    public DocumentImportRecordDetails getAllDocumentImportRecords(@PathVariable("jobId") String jobId,
            @RequestParam("pageNum") int pageNum, @RequestParam("pageSize") int pageSize);

    @GetMapping(value = Mappings.BULK_IMPORT_PREFIX + Mappings.API_DOCUMENT_IMPORT_HISTORY_BY_JOB_ID + "/failed-records")
    public DocumentImportRecordDetails getErrorDocumentImportRecords(@PathVariable("jobId") String jobId,
            @RequestParam("pageNum") int pageNum, @RequestParam("pageSize") int pageSize);

    @PostMapping(value = Mappings.GROUPS)
    public ResponseEntity<ModuleDataAccessGroupDTO> createGroup(ModuleDataAccessGroupDTO groupDTO);

    @GetMapping(value = Mappings.GROUPS)
    public ResponseEntity<List<ModuleDataAccessGroupDTO>> getAllGroupsByOrgId();

    @DeleteMapping(value = Mappings.GROUPS + "/{groupId}")
    public void deleteGroup(@PathVariable("groupId") Long groupId);

    @GetMapping(value = Mappings.GROUPS + "/{groupId}")
    public ResponseEntity<ModuleDataAccessGroupDTO> findGroupById(@PathVariable("groupId") Long groupId);

    @GetMapping(value = Mappings.MODULES + "/get-fields-by-ref-id")
    public ResponseEntity<List<FieldDTO>> getFieldsByRefId();

    @GetMapping(value = Mappings.FIELD_DEPENDENCIES + "/module/{moduleId}")
    public ResponseEntity<List<FieldDependencyDTO>> getAllFieldDependenciesByModuleId(@PathVariable("moduleId") Long moduleId);

    @GetMapping(value = Mappings.FIELD_DEPENDENCIES + "/{dependencyId}")
    public ResponseEntity<FieldDependencyDTO> getFieldDependencyById(@Positive @NotNull @PathVariable Long dependencyId);

    @GetMapping(value = Mappings.FIELD_DEPENDENCIES)
    public ResponseEntity<FieldDependencyDTO> getFieldDependencyByChildFieldAndParentFieldIdAndLayoutId(
            @RequestParam("layoutId") Long layoutId, @RequestParam("parentFieldId") Long parentFieldId,
            @RequestParam("childFieldId") Long childFieldId);

    @GetMapping(value = Mappings.FIELD_DEPENDENCIES + "/by-layout/{layoutId}")
    public ResponseEntity<List<FieldDependencyDTO>> getAllFieldDependenciesByLayoutId(@PathVariable("layoutId") Long layoutId);

    @GetMapping(value = Mappings.ASSIGNMENT_RULE)
    public ResponseEntity<List<ModuleDataAssignmentRuleDTO>> getAssignmentRulesByModuleId(@PathVariable("moduleId") Long moduleId);

    @PostMapping(value = Mappings.ORG_SETUP + "/create")
    public ResponseEntity<OrganizationDto> createOrg(@RequestBody OrganizationDto orgCreationFormDto);

    @GetMapping(value = Mappings.ORG_SETUP + "/{templateId}")
    public void setupOrg(@PathVariable("templateId") Long templateId);

}
