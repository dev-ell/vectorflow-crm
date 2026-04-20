package com.vector.ui.commons.util;
import com.vector.ui.commons.dto.OrgRole;

import lombok.experimental.UtilityClass;

@UtilityClass
public class Mappings {

    // TODO - "/api/v1/modules" -> "/api/core/v1/modules"
    // because eventually we are going to have multiple api sources, WorkflowBuilder
    // / reports / plans etc

    public static final String CORE_APIS = "/api/v1";

    // Org apis mappings
    public static final String ORGS = CORE_APIS + "/orgs";
    public static final String ORG_METADATA = ORGS + "/{orgId}/metadata";

    // Module apis mappings
    public static final String MODULES = CORE_APIS + "/modules";
    public static final String MODULE_LAYOUTS = MODULES + "/{moduleId}/layouts";
    public static final String MODULE_PAGE_LAYOUTS = MODULES + "/{moduleId}/page-layouts";
    public static final String MODULE_PAGE_LAYOUTS_BY_ID = MODULE_PAGE_LAYOUTS + "/{layoutId}";
    public static final String MODULE_LAYOUT_SECTIONS = MODULE_LAYOUTS + "/{layoutId}/sections";
    public static final String MODULE_LAYOUT_SECTIONS_ALL = MODULE_LAYOUTS + "/sections/all";
    public static final String MODULE_LAYOUT_FIELDS = MODULE_LAYOUTS + "/{layoutId}/fields";
    public static final String MODULE_LAYOUT_FIELD_MAPPINGS = MODULE_LAYOUTS + "/{layoutId}/field-mappings";
    public static final String GROUPS = CORE_APIS + "/groups";
    public static final String FIELD_DEPENDENCIES = CORE_APIS + "/field-dependencies";
    public static final String ASSIGNMENT_RULE = MODULES + "/{moduleId}/assignment-rule";

    public static final String TAGS = CORE_APIS + "/tags";
    public static final String MODULE_CARDS = CORE_APIS + "/module-card";

    public static final String ORG_SETUP = CORE_APIS + "/setup-org";

    public static final String DATA_APIS = "/api/data/v1";
    public static final String DATA_MODULES = DATA_APIS + "/modules";
    public static final String DATA_MODULES_LEADS = DATA_MODULES + "/{moduleId}";
    public static final String DOCUMENTS_FOR_MODULE_TYPE_SECTION = DATA_MODULES_LEADS + "/document/{sectionModuleId}";

    // template apis maapings
    public static final String TEMPLATE_APIS = CORE_APIS + "/templates";
    public static final String TEMPLATE_LIST_URL = TEMPLATE_APIS + "/list";
    public static final String TEMPLATE_DRAFT_LIST_URL = TEMPLATE_APIS + "/drafts/list";

    public static final String MODULE_LINKS = CORE_APIS + "/module-links";
    public static final String TEMPLATE_REVISION_HISTORY = TEMPLATE_APIS + "/{templateId}/revision-history";
    public static final String FILE_UPLOAD_S3_APIS = CORE_APIS + "/file-upload";

    // api/v1/Draft
    public static final String DRAFT = CORE_APIS + "/draft";

    // Draft Modules
    public static final String DRAFT_MODULES = DRAFT + "/modules";
    public static final String DRAFT_MODULES_BY_ID = DRAFT_MODULES + "/{moduleId}";
    public static final String DRAFT_MODULES_FIELDS = DRAFT_MODULES_BY_ID + "/fields";
    public static final String DRAFT_MODULES_FIELDS_BY_FIELD_TYPE = DRAFT_MODULES_BY_ID + "/field-by-type";
    public static final String DRAFT_MODULES_FIELDS_BY_FIELD_ID = DRAFT_MODULES_BY_ID + "/field/{fieldId}";
    public static final String DRAFT_MODULE_CARDS = DRAFT + "/module-card";

    // Draft layouts
    public static final String DRAFT_MODULE_LAYOUTS = DRAFT_MODULES + "/layouts";
    public static final String DRAFT_MODULE_LAYOUTS_BY_MODULE_ID = DRAFT_MODULES + "/{moduleId}/layouts";
    public static final String DRAFT_MODULE_LAYOUTS_BY_INDUSTRY_TYPE = DRAFT_MODULE_LAYOUTS_BY_MODULE_ID + "/by-industry";
    public static final String DRAFT_MODULE_PAGE_LAYOUTS = DRAFT_MODULES + "/{moduleId}/page-layouts";
    public static final String DRAFT_MODULE_PAGE_LAYOUTS_BY_ID = DRAFT_MODULE_PAGE_LAYOUTS + "/{layoutId}";
    public static final String DRAFT_MODULE_CLONE_AND_ADD_TO_TEMPLATE = DRAFT_MODULES + "/{cloneModuleId}/clone/{templateId}";

    public static final String TEMPLATE_LISTING = "/template-list";

    public static final String ORG_TO_TEMPLATE_USAGE_MAPPING = "/org-template-usage";

    public static final String DRAFT_MODULE_SEARCHABLE_FIELDS = "/api/v1/draft/modules/{moduleId}/fields/searchable";

    public static final String MODULE_DATA_TIMELINE = "/{documentId}/timeline";
    public static final String GET_TARGET_MODULES_LIST_FOR_SOURCE_MODULE = MODULES + "/get-target-modules/{sourceModuleId}";
    public static final String MODULE_DATA_PIPELINE_HISTORY = "/{documentId}/pipelineHistory";
    public static final String MODULE_DATA_DOCUMENTS_ATTACHED = "/{documentId}/documents-attachted";
    public static final String MODULE_DATA_ASSOCIATIONS = "/{documentId}/associations";

    public static final String BULK_IMPORT_HISTORY = "/import-history";
    public static final String BULK_IMPORT_HISTORY_BY_JOB_ID = "/{jobId}/records";
    public static final String BULK_IMPORT_PREFIX = CORE_APIS + "/import-history";
    public static final String API_DOCUMENT_IMPORT_HISTORY_BY_JOB_ID = "/{jobId}/records";
    public static final String DOCUMENT_IMPORT_JOB_DETAILS_BY_JOB_ID = "/{jobId}";

    public static final String SETTING_MANAGE_USER = "/settings/manage-user";

    public class User {
        public static final String USER_API = CORE_APIS + "/user";
        public static final String USER_LOGIN = USER_API + "/login";
        public static final String USER_SIGNUP = USER_API + "/signup";
        public static final String ORG_DEFAULT = USER_API + "/org/default";

    }

    public class OrgRole {
        public static final String ORG_ROLE = CORE_APIS + "/role/org";
        public static final String ASSIGN_ORG_ROLE = ORG_ROLE + "/assign";
        public static final String UNASSIGN_ORG_ROLE = ORG_ROLE + "/unassign";
    }

    public class Admin {
        public static final String BASE = CORE_APIS + "/admin";
        public static final String USERS = BASE + "/users";
        public static final String ORGS = BASE + "/orgs";
        public static final String ROLES = BASE + "/roles";
        public static final String ORG_ROLES = BASE + "/org-roles";
        public static final String PERMISSIONS = BASE + "/permissions";

        public static final String ASSIGN_PERMISSION_ROLE = BASE + "/assign-permission-role";
        public static final String ASSIGN_PERMISSION_USER = BASE + "/assign-permission-user";
        public static final String ASSIGN_ROLE_USER = BASE + "/assign-role-user";
        public static final String ASSIGN_ORG_ROLE_USER = BASE + "/assign-org-role-user";
    }

    public class Permission {
        public static final String PERMISSION_BASE = CORE_APIS + "/permission";
        public static final String ADD_PERMISSION = PERMISSION_BASE + "/add";
        public static final String REMOVE_PERMISSOIN = PERMISSION_BASE + "/remove";
    }

    public class Ui {
        public static final String ORG_CREATE = "/org/create";

        public class Template {

            public static final String ORG_SETUP = "/setup/{templateId}";

        }

        public static final String ADMIN_MANAGE = "/admin/manage";
    }

}
