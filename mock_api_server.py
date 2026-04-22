from fastapi import FastAPI, Request, Query, Path
from typing import List, Dict, Optional, Any
from fastapi.middleware.cors import CORSMiddleware
import uvicorn
import json
from pydantic import BaseModel
from datetime import datetime

app = FastAPI(title="Vector CLM Mock API Server")

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- Mock Data ---

MOCK_MODULES = [
    {
        "id": 1,
        "label": "Leads",
        "type": "generic",
        "scope": "org",
        "referenceId": 1,
        "isSystemDefined": True,
        "position": 1,
        "updatedBy": 1,
        "permissions": {"1": [1, 2, 3, 4]}
    },
    {
        "id": 2,
        "label": "Deals",
        "type": "generic",
        "scope": "org",
        "referenceId": 1,
        "isSystemDefined": False,
        "position": 2,
        "updatedBy": 1,
        "permissions": {"1": [1, 2, 3, 4]}
    }
]

MOCK_FIELDS = {
    1: [
        {"id": 1, "label": "Lead Name", "fieldConf": {"type": "single_line"}, "virtualIdentifier": "lead_name", "position": 1, "isMandatory": True, "isSystemDefined": False},
        {"id": 2, "label": "Email", "fieldConf": {"type": "email"}, "virtualIdentifier": "email", "position": 2, "isMandatory": True, "isSystemDefined": False},
        {"id": 3, "label": "Phone", "fieldConf": {"type": "mobile"}, "virtualIdentifier": "phone", "position": 3, "isMandatory": False, "isSystemDefined": False},
        {"id": 4, "label": "Company", "fieldConf": {"type": "single_line"}, "virtualIdentifier": "company", "position": 4, "isMandatory": False, "isSystemDefined": False},
        {"id": 5, "label": "Source", "fieldConf": {"type": "pick_list", "listOfOptions": ["Web", "Phone", "Email", "Referral", "Campaign"]}, "virtualIdentifier": "source", "position": 5, "isMandatory": False, "isSystemDefined": False},
        {"id": 6, "label": "Status", "fieldConf": {"type": "pick_list", "listOfOptions": ["New", "In Progress", "Qualified", "Unqualified"]}, "virtualIdentifier": "status", "position": 6, "isMandatory": False, "isSystemDefined": False},
        {"id": 101, "label": "Created At", "fieldConf": {"type": "date_time"}, "virtualIdentifier": "createdAt", "position": 7, "isMandatory": False, "isSystemDefined": True},
        {"id": 102, "label": "Updated At", "fieldConf": {"type": "date_time"}, "virtualIdentifier": "updatedAt", "position": 8, "isMandatory": False, "isSystemDefined": True}
    ],
    2: [
        {"id": 7, "label": "Deal Value", "fieldConf": {"type": "decimal"}, "virtualIdentifier": "deal_value", "position": 1, "isMandatory": True, "isSystemDefined": False},
        {"id": 8, "label": "Stage", "fieldConf": {"type": "pick_list", "listOfOptions": ["Discovery", "Proposal", "Negotiation", "Closed Won", "Closed Lost"]}, "virtualIdentifier": "stage", "position": 2, "isMandatory": False, "isSystemDefined": False}
    ]
}

MOCK_LAYOUTS = {
    1: [
        {
            "id": 1, 
            "label": "Standard Lead Layout", 
            "type": "create", 
            "moduleId": 1,
            "isActive": True,
            "updatedBy": 1,
            "updatedAt": int(datetime.now().timestamp() * 1000),
            "sharedToRoles": [1, 2]
        },
        {
            "id": 2, 
            "label": "Lead Quick View", 
            "type": "view", 
            "moduleId": 1,
            "isActive": True,
            "updatedBy": 1,
            "updatedAt": int(datetime.now().timestamp() * 1000),
            "sharedToRoles": [1]
        }
    ],
    2: [
        {
            "id": 3, 
            "label": "Standard Deal Layout", 
            "type": "create", 
            "moduleId": 2,
            "isActive": True,
            "updatedBy": 1,
            "updatedAt": int(datetime.now().timestamp() * 1000),
            "sharedToRoles": [1, 2]
        }
    ]
}

MOCK_WORKFLOW_STATES = {
    1: {1: "New", 2: "Contacted", 3: "Qualified"},
    2: {4: "Prospecting", 5: "Negotiation", 6: "Closed Won"}
}

def create_page_layout(moduleId: int, layoutId: int):
    fields = MOCK_FIELDS.get(moduleId, [])
    # Try to get label from MOCK_LAYOUTS if it exists
    layout_label = "Standard Layout"
    for l in MOCK_LAYOUTS.get(moduleId, []):
        if l["id"] == layoutId:
            layout_label = l["label"]
            break
            
    sections = [
        {
            "id": 1,
            "label": "Basic Information",
            "position": 1,
            "fields": fields
        }
    ]
    return {
        "id": layoutId,
        "moduleId": moduleId,
        "name": layout_label,
        "layout": {
            "label": layout_label,
            "sections": sections,
            "mandatoryFields": []
        },
        "unsedFields": [],
        "searchableFields": [],
        "totalFields": len(fields)
    }

@app.get("/api/v1/modules/{moduleId}/assignment-rule")
async def get_assignment_rules(moduleId: int):
    return [
        {
            "id": 1,
            "label": "Default Assignment Rule",
            "position": 1,
            "status": True,
            "updatedBy": 1,
            "updatedAt": int(datetime.now().timestamp() * 1000),
            "primaryAssignmentTechnique": None,
            "secondaryAssignmentTechnique": None
        }
    ]

@app.get("/api/v1/modules/{moduleId}/field-mappings")
async def get_field_mappings(moduleId: int):
    fields = MOCK_FIELDS.get(moduleId, [])
    mappings = []
    for i, field in enumerate(fields):
        mappings.append({
            "id": 1000 + field["id"],
            "layoutId": 1,
            "sectionId": 1,
            "virtualSectionId": "basic_info",
            "fieldId": field["id"],
            "virtualFieldId": field["virtualIdentifier"],
            "position": field["position"],
            "permissions": {"rw": [1, 2]},  # READ_WRITE for roles 1 (ADMIN) and 2 (USER)
            "isMandatory": field["isMandatory"],
            "isDeleted": False
        })
    return mappings

@app.get("/api/v1/field-dependencies/module/{moduleId}")
async def get_field_dependencies_by_module(moduleId: int):
    return []

@app.get("/api/v1/groups")
async def get_all_groups():
    return []

@app.get("/api/v1/import-history")
async def get_import_history(pageNum: int = 0, pageSize: int = 10):
    return {
        "count": 0,
        "documentImportJobs": []
    }

@app.post("/api/v1/module-links/{referenceId}/page")
async def get_module_links_page(referenceId: int, scope: str = "ORGANIZATION"):
    return {
        "moduleLinks": [],
        "totalModuleLinksCount": 0
    }

MOCK_DOCUMENTS = [
    {
        "id": "1",
        "name": "Contract_A.pdf",
        "status": "DRAFT",
        "stateId": 1,
        "moduleId": 1,
        "data": {
            "lead_name": "Alice Smith",
            "email": "alice@example.com",
            "phone": "9876543210",
            "company": "TechCorp",
            "source": "Web",
            "status": "New"
        },
        "updatedBy": 1,
        "orgId": 1,
        "ownerId": 1,
        "createdAt": int(datetime.now().timestamp() * 1000) - 86400000 * 2,
        "updatedAt": int(datetime.now().timestamp() * 1000) - 3600000,
        "hiddenFieldIds": [],
        "hiddenSectionIds": [],
        "mandatoryFieldIds": []
    },
    {
        "id": "2",
        "name": "Proposal_B.docx",
        "status": "APPROVED",
        "stateId": 2,
        "moduleId": 1,
        "data": {
            "lead_name": "Bob Johnson",
            "email": "bob@example.com",
            "phone": "9998887776",
            "company": "DesignStudio",
            "source": "Referral",
            "status": "Contacted"
        },
        "updatedBy": 1,
        "orgId": 1,
        "ownerId": 1,
        "createdAt": int(datetime.now().timestamp() * 1000) - 86400000 * 45,
        "updatedAt": int(datetime.now().timestamp() * 1000) - 86400000 * 5,
        "hiddenFieldIds": [],
        "hiddenSectionIds": [],
        "mandatoryFieldIds": []
    }
]

MOCK_WORKFLOWS = [
    {
        "id": 1,
        "name": "Lead Qualification Bot",
        "moduleName": "Leads",
        "channel_detail_id": 1,
        "organization_id": 1,
        "channel_type": "BOT",
        "is_deleted": False,
        "is_active": True,
        "description": "Qualifies new leads automatically",
        "createdBy": "Admin",
        "updatedBy": "Admin",
        "created_at": int(datetime.now().timestamp() * 1000),
        "updatedAt": int(datetime.now().timestamp() * 1000),
        "is_anchor": True,
        "test_mode_enabled": False,
        "publish_workflow": True,
        "use_workflow": True
    }
]

# --- Endpoints ---

@app.get("/api/v1/orgs/{orgId}/metadata")
async def get_org_metadata(orgId: int):
    return {"orgId": orgId, "orgName": "Vectorium", "domain": "v.ai", "industry": "TECH"}

@app.get("/api/v1/modules")
async def get_modules(scope: str = Query(None), referenceId: int = Query(None)):
    return MOCK_MODULES

@app.get("/api/v1/modules/{moduleId}")
async def get_module_by_id(moduleId: int):
    return next((m for m in MOCK_MODULES if m["id"] == moduleId), {"error": "Not Found"})

@app.get("/api/v1/modules/{moduleId}/layouts")
async def get_layouts(moduleId: int):
    return MOCK_LAYOUTS.get(moduleId, [])

@app.get("/api/v1/modules/{moduleId}/fields")
async def get_fields(moduleId: int, isSearchable: bool = Query(False)):
    return MOCK_FIELDS.get(moduleId, [])

@app.get("/api/v1/modules/{moduleId}/page-layouts/{layoutId}")
async def get_page_layout(moduleId: int, layoutId: int):
    return create_page_layout(moduleId, layoutId)

@app.get("/api/v1/modules/{moduleId}/page-layouts/{layoutId}/render")
async def get_page_layout_render(moduleId: int, layoutId: int):
    return create_page_layout(moduleId, layoutId)

@app.get("/api/v1/roles")
async def get_roles(organizationId: int = Query(...)):
    return {1: "ADMIN", 2: "USER"}

@app.get("/api/v1/workflow-states")
async def get_workflow_states_old(moduleId: int = Query(...), organizationId: str = Query(...)):
    states = MOCK_WORKFLOW_STATES.get(moduleId, {1: "Default"})
    return {str(sid): lbl for sid, lbl in states.items()}

@app.get("/api/v1/workflow/bot/states")
async def get_workflow_states_new(organizationId: str = Query(...), moduleId: int = Query(...)):
    states = MOCK_WORKFLOW_STATES.get(moduleId, {1: "Default"})
    return [{"id": sid, "bot_name": "Process", "node_name": lbl, "node_data": {"stateArgs": {"label": lbl}}} for sid, lbl in states.items()]

@app.get("/api/v1/workflow/encrypt/{organizationId}")
async def encrypt_org(organizationId: int):
    return {"statusCode": 200, "status": "SUCCESS", "result": f"encrypted_{organizationId}"}

@app.get("/api/v1/field-dependencies/by-layout/{layoutId}")
async def get_field_dependencies(layoutId: int):
    return []

@app.get("/api/v1/modules/{moduleId}/layouts/{layoutId}/fields")
async def get_fields_by_layout(moduleId: int, layoutId: int):
    return MOCK_FIELDS.get(moduleId, [])

@app.get("/api/v1/modules/{moduleId}/layouts/{layoutId}/fields/{userRoleId}")
async def get_fields_by_role(moduleId: int, layoutId: int, userRoleId: int):
    return MOCK_FIELDS.get(moduleId, [])

@app.get("/api/v1/tags")
async def get_tags():
    return []

@app.get("/api/v1/modules/{moduleId}/system-defined-fields")
async def get_system_fields(moduleId: int):
    return {}

@app.get("/api/v1/user/details/all")
async def get_all_users(orgId: int = Query(...)):
    return {"1": "Admin"}

@app.get("/api/data/v1/modules/{moduleId}")
async def get_module_data(moduleId: int, viewType: str = Query(None)):
    return MOCK_DOCUMENTS

@app.get("/api/v1/modules/get-target-modules/{moduleId}")
async def get_target_modules(moduleId: int):
    return MOCK_MODULES

@app.get("/api/v1/module-card")
async def get_module_card_fields(moduleId: int):
    fields = MOCK_FIELDS.get(moduleId, [])
    return {
        "used": fields,
        "unused": []
    }

@app.get("/api/v1/module-card/bold-field")
async def get_bold_field_id(moduleId: int):
    return 1

@app.get("/api/data/v1/modules/{moduleId}/count")
async def get_all_documents_by_module_id(moduleId: int):
    # Feign expects List<ModuleDataDTO>
    return MOCK_DOCUMENTS

@app.post("/api/data/v1/modules/{moduleId}/count")
async def get_all_documents_count_by_module_id(moduleId: int, request: Request):
    # Feign expects Long
    return len(MOCK_DOCUMENTS)

@app.get("/api/data/v1/modules/{moduleId}/{documentId}")
async def get_lead_by_id(moduleId: int, documentId: str):
    # Handle "funnel" or other special IDs gracefully
    if documentId == "funnel":
        return MOCK_DOCUMENTS[0] if MOCK_DOCUMENTS else {"error": "No Data"}
    
    doc = next((d for d in MOCK_DOCUMENTS if d["id"] == documentId), None)
    if not doc:
        # Fallback to avoid breaking UI if testing with random IDs
        return MOCK_DOCUMENTS[0] if MOCK_DOCUMENTS else {"error": "Not Found"}
    return doc

@app.get("/api/v1/workflow/bot")
async def get_workflows_by_org(organisationId: str):
    return {
        "statusCode": 200,
        "status": "SUCCESS",
        "timestamp": int(datetime.now().timestamp() * 1000),
        "result": {"bots": MOCK_WORKFLOWS}
    }

@app.get("/api/v1/workflow/bot/{pipelineId}")
async def get_workflow_by_id(pipelineId: int, organisationId: str):
    wf = next((w for w in MOCK_WORKFLOWS if w["id"] == pipelineId), None)
    return {
        "statusCode": 200,
        "status": "SUCCESS",
        "timestamp": int(datetime.now().timestamp() * 1000),
        "result": wf or MOCK_WORKFLOWS[0]
    }

@app.post("/api/v1/workflow/bot/new")
async def create_workflow(workflow: Dict[Any, Any]):
    new_wf = workflow.copy()
    new_wf["id"] = len(MOCK_WORKFLOWS) + 1
    MOCK_WORKFLOWS.append(new_wf)
    return new_wf

@app.put("/api/v1/workflow/bot")
async def update_workflow(workflow: Dict[Any, Any]):
    return {
        "statusCode": 200,
        "status": "SUCCESS",
        "timestamp": int(datetime.now().timestamp() * 1000),
        "result": workflow
    }

@app.get("/api/v1/workflow/bot/node/{pipelineId}")
async def get_workflow_nodes(pipelineId: int, organizationId: str, startDate: str, endDate: str):
    return {
        "statusCode": 200,
        "status": "SUCCESS",
        "timestamp": int(datetime.now().timestamp() * 1000),
        "result": []
    }

@app.get("/api/v1/workflow/state/{stateId}/transitions")
async def get_transitions(stateId: int, organizationId: str, moduleId: int, docId: str):
    return []

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
