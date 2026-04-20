from fastapi import FastAPI, Request, Query, Path
from typing import List, Dict, Optional, Any
import uvicorn
import json
from pydantic import BaseModel
from datetime import datetime

app = FastAPI(title="Vector CLM Mock API Server")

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
        {"id": 101, "label": "First Name", "virtualIdentifier": "first_name", "type": "SINGLE_LINE", "moduleId": 1, "isSystemDefined": False, "isMandatory": True, "position": 1},
        {"id": 102, "label": "Last Name", "virtualIdentifier": "last_name", "type": "SINGLE_LINE", "moduleId": 1, "isSystemDefined": False, "isMandatory": True, "position": 2},
        {"id": 103, "label": "Email", "virtualIdentifier": "email", "type": "EMAIL", "moduleId": 1, "isSystemDefined": False, "isMandatory": False, "position": 3},
        {"id": 104, "label": "Lead Status", "virtualIdentifier": "lead_status", "type": "PICKLIST", "moduleId": 1, "isSystemDefined": True, "isMandatory": True, "position": 4},
    ],
    2: [
        {"id": 301, "label": "Deal Name", "virtualIdentifier": "deal_name", "type": "SINGLE_LINE", "moduleId": 2, "isSystemDefined": False, "isMandatory": True, "position": 1},
        {"id": 302, "label": "Amount", "virtualIdentifier": "amount", "type": "CURRENCY", "moduleId": 2, "isSystemDefined": False, "isMandatory": True, "position": 2},
        {"id": 303, "label": "Stage", "virtualIdentifier": "stage", "type": "PICKLIST", "moduleId": 2, "isSystemDefined": True, "isMandatory": True, "position": 3},
    ]
}

MOCK_LAYOUTS = {
    1: [{"id": 201, "label": "Lead Standard Layout", "moduleId": 1, "isDefault": True, "isActive": True, "sharedToRoles": [1]}],
    2: [{"id": 202, "label": "Deal Standard Layout", "moduleId": 2, "isDefault": True, "isActive": True, "sharedToRoles": [1]}]
}

def create_page_layout(moduleId, layoutId):
    fields = MOCK_FIELDS.get(moduleId, [])
    return {
        "moduleId": moduleId,
        "layoutId": layoutId,
        "layout": {
            "id": layoutId,
            "name": f"Layout {layoutId}",
            "sections": [
                {
                    "id": layoutId * 10,
                    "label": "Basic Information",
                    "position": 1,
                    "fields": fields
                }
            ],
            "mandatoryFields": [str(f["id"]) for f in fields if f.get("isMandatory")]
        },
        "fields": fields
    }

MOCK_WORKFLOW_STATES = {
    1: {1: "New", 2: "Contacted", 3: "Qualified", 4: "Lost"},
    2: {10: "Discovery", 11: "Proposal", 12: "Negotiation", 13: "Closed Won", 14: "Closed Lost"}
}

MOCK_LEADS = [
    {
        "id": "doc_1",
        "moduleId": 1,
        "stateId": 1,
        "data": {"first_name": "Alice", "last_name": "Smith", "email": "alice@example.com", "lead_status": "New"},
        "createdBy": 1,
        "updatedBy": 1,
        "orgId": 1,
        "ownerId": 1,
        "createdAt": int(datetime.now().timestamp() * 1000),
        "updatedAt": int(datetime.now().timestamp() * 1000),
        "hiddenFieldIds": [],
        "hiddenSectionIds": [],
        "mandatoryFieldIds": []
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
    # This is for ApiServerFeignClient
    states = MOCK_WORKFLOW_STATES.get(moduleId, {1: "Default"})
    return {str(sid): lbl for sid, lbl in states.items()}

@app.get("/api/v1/workflow/bot/states")
async def get_workflow_states_new(organizationId: str = Query(...), moduleId: int = Query(...)):
    # This is for WorkflowBuilderFeignClient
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

@app.get("/api/v1/module-card")
async def get_module_card_fields(moduleId: int = Query(...)):
    fields = MOCK_FIELDS.get(moduleId, [])
    return {"used": fields, "unused": []}

@app.get("/api/v1/module-card/bold-field")
async def get_bold_field(moduleId: int = Query(...)):
    return 101

@app.get("/api/data/v1/modules/{moduleId}")
async def get_leads_by_module(moduleId: int, viewType: str = Query("default")):
    return [l for l in MOCK_LEADS if l["moduleId"] == moduleId]

@app.get("/api/data/v1/modules/{moduleId}/count")
async def get_leads_count(moduleId: int):
    return [l for l in MOCK_LEADS if l["moduleId"] == moduleId]

@app.get("/api/data/v1/modules/{moduleId}/{leadId}")
async def get_lead_by_id(moduleId: int, leadId: str):
    return next((l for l in MOCK_LEADS if l["id"] == leadId and l["moduleId"] == moduleId), {"error": "Not Found"})

@app.get("/api/v1/modules/get-target-modules/{sourceModuleId}")
async def get_target_modules(sourceModuleId: int):
    return []

@app.get("/api/v1/module-links")
async def get_module_links(sourceModuleId: int = Query(...), targetModuleId: int = Query(...)):
    return []

@app.get("/api/v1/user/details/all")
async def get_all_users(orgId: int = Query(...)):
    return {"1": "Admin"}

# Catch-all
@app.api_route("/{path:path}", methods=["GET", "POST", "PUT", "DELETE"])
async def catch_all(request: Request, path: str):
    print(f"DEBUG: Missing mock for {request.method} /{path}")
    if any(k in path for k in ["modules", "leads", "fields", "layouts", "dependencies", "tags", "roles", "states"]):
        return []
    return {}

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
