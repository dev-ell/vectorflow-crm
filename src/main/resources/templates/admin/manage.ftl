<#include "/main.ftl">
<@mainFrame title="System Management">
<link rel="stylesheet" href="/css/admin/manage.css">
<!-- Bootstrap 4 for Modals -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@4.6.2/dist/css/bootstrap.min.css">
<script src="https://cdn.jsdelivr.net/npm/bootstrap@4.6.2/dist/js/bootstrap.bundle.min.js"></script>

<main class="wrapper-outer ${mainClass!'crm-main-wrapper super-admin-main'} zc-responsive-pages">
    <div class="main-inner tembbarspace">
        <div class="zc-pipelinetop suberadmintopbar">
            <div class="zc-pipeline">
                <div class="pipeline-left">
                    <div class="pipeline-title">
                        <h2 class="m-0">System Management</h2>
                    </div>
                    <p class="text-muted small">Configure and monitor users, organizations, and permissions.</p>
                </div>
                <div class="pipeline-right d-flex align-items-center">
                    <button class="zc-btn zc-btn-primary" onclick="handleGlobalAdd()">
                        <i class="fa fa-plus mr-2"></i> <span id="addBtnText">Add User</span>
                    </button>
                </div>
            </div>
        </div>

        <div class="zc-tabs-wrapper mt-4">
            <ul class="nav nav-tabs zc-nav-tabs admin-tabs" id="adminTabs" role="tablist">
                <li class="nav-item">
                    <a class="nav-link active" id="users-tab" data-toggle="tab" href="#users" role="tab">Users</a>
                </li>
                <li class="nav-item">
                    <a class="nav-link" id="orgs-tab" data-toggle="tab" href="#orgs" role="tab">Organizations</a>
                </li>
                <li class="nav-item">
                    <a class="nav-link" id="roles-tab" data-toggle="tab" href="#roles" role="tab">System Roles</a>
                </li>
                <li class="nav-item">
                    <a class="nav-link" id="orgRoles-tab" data-toggle="tab" href="#orgRoles" role="tab">Org Roles</a>
                </li>
                <li class="nav-item">
                    <a class="nav-link" id="permissions-tab" data-toggle="tab" href="#permissions" role="tab">Permissions</a>
                </li>
            </ul>
        </div>

            <div class="tab-content zc-tab-content mt-3" id="adminTabsContent">
                <!-- Users Tab -->
                <div class="tab-pane fade show active" id="users" role="tabpanel">
                    <div class="zc-table-outer published-table mt-0">
                        <div class="zc-table-box">
                            <div class="zc-table-top import-tabletop">
                                <div class="zc-tbleft">
                                    <h2 class="m-0">User Directory <span class="badge badge-primary badge-pill ml-2">${users?size}</span></h2>
                                </div>
                                <div class="zc-tbright">
                                    <div class="zc-multiactisearch">
                                        <div class="form-group searchbox mb-0 position-relative">
                                            <i class="fa fa-search position-absolute" style="left: 15px; top: 12px; color: #94a3b8;"></i>
                                            <input class="form-control" type="text" placeholder="Search users..." style="padding-left: 40px; border-radius: 12px;">
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="zc-tablewrap table-responsive">
                                <table class="hovertable zc-table table">
                                    <thead>
                                        <tr>
                                            <th>ID</th>
                                            <th>Full Name</th>
                                            <th>Email</th>
                                            <th>Mobile</th>
                                            <th>Status</th>
                                            <th>Reg Type</th>
                                            <th class="text-center">Verified?</th>
                                            <th>Org ID</th>
                                            <th class="text-right">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <#list users as user>
                                        <tr>
                                            <td><span class="tdname">${user.id!''}</span></td>
                                            <td><span class="tdname font-weight-bold text-dark">${user.fullName!''}</span></td>
                                            <td><span class="tdname text-gray">${user.email!''}</span></td>
                                            <td><span class="tdname">${user.mobile!user.username!'-'}</span></td>
                                            <td>
                                                <span class="badge badge-pill ${((user.status!'Active') == 'Active')?string('badge-soft-success', 'badge-soft-danger')}">
                                                    ${user.status!'Active'}
                                                </span>
                                            </td>
                                            <td><span class="tdname text-muted small">${user.registrationType!'-'}</span></td>
                                            <td class="text-center">
                                                <div class="d-flex justify-content-center align-items-center gap-3">
                                                    <i class="fa fa-mobile ${((user.mobileVerified!false))?string('text-success', 'text-light')}" style="font-size: 1.1rem;" title="${((user.mobileVerified!false))?string('Mobile Verified', 'Mobile Not Verified')}"></i>
                                                    <i class="fa fa-envelope-open ${((user.emailVerified!false))?string('text-success', 'text-light')}" style="font-size: 1.1rem;" title="${((user.emailVerified!false))?string('Email Verified', 'Email Not Verified')}"></i>
                                                </div>
                                            </td>
                                            <td><span class="tdname font-code">${user.defaultOrgId!'-'}</span></td>
                                            <td class="zc-actiontd">
                                                <div class="d-flex align-items-center justify-content-end">
                                                    <div class="actionouter">
                                                        <button onclick="viewUser(${user.id})" class="zc-btn zc-btn-sm zc-btn-primary mr-2" style="font-size: 11px; padding: 4px 10px;">View</button>
                                                    </div>
                                                    <div class="actionouter">
                                                        <a href="javascript:void(0)" onclick="editUser(${user.id})" class="zc-action-dots text-primary" title="Edit User">
                                                            <i class="fa fa-edit"></i>
                                                        </a>
                                                    </div>
                                                    <div class="actionouter">
                                                        <a href="javascript:void(0)" onclick="deleteUser(${user.id})" class="zc-action-dots text-danger" title="Delete User">
                                                            <i class="fa fa-trash"></i>
                                                        </a>
                                                    </div>
                                                </div>
                                            </td>
                                        </tr>
                                        </#list>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Orgs Tab -->
                <div class="tab-pane fade" id="orgs" role="tabpanel">
                    <div class="zc-table-outer published-table mt-0">
                        <div class="zc-table-box">
                            <div class="zc-table-top import-tabletop">
                                <div class="zc-tbleft">
                                    <h2>Organizations <span class="smalltext">(${orgs?size})</span></h2>
                                </div>
                            </div>
                            <div class="zc-tablewrap table-responsive">
                                <table class="hovertable zc-table table">
                                    <thead>
                                        <tr>
                                            <th>ID</th>
                                            <th>Name</th>
                                            <th>Industry</th>
                                            <th>Admin Email</th>
                                            <th class="text-right">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <#list orgs as org>
                                        <tr>
                                            <td><span class="tdname">${org.id!''}</span></td>
                                            <td><span class="tdname font-weight-bold">${org.name!''}</span></td>
                                            <td><span class="tdname">${org.industryName!''}</span></td>
                                            <td><span class="tdname">${org.adminEmail!''}</span></td>
                                            <td class="zc-actiontd text-right">
                                                <button class="zc-btn zc-btn-sm zc-btn-primary">View</button>
                                            </td>
                                        </tr>
                                        </#list>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Roles Tab -->
                <div class="tab-pane fade" id="roles" role="tabpanel">
                    <div class="zc-table-outer published-table mt-0">
                        <div class="zc-table-box">
                            <div class="zc-table-top import-tabletop">
                                <div class="zc-tbleft">
                                    <h2>System Roles <span class="smalltext">(${roles?size})</span></h2>
                                </div>
                            </div>
                            <div class="zc-tablewrap table-responsive">
                                <table class="hovertable zc-table table">
                                    <thead>
                                        <tr>
                                            <th>ID</th>
                                            <th>Role Name</th>
                                            <th>Description</th>
                                            <th class="text-right">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <#list roles as role>
                                        <tr>
                                            <td><span class="tdname">${role.id!''}</span></td>
                                            <td><span class="tdname font-weight-bold">${role.name!''}</span></td>
                                            <td><span class="tdname text-gray">${role.description!''}</span></td>
                                            <td class="zc-actiontd text-right">
                                                <button class="zc-btn zc-btn-sm zc-btn-primary">Manage</button>
                                            </td>
                                        </tr>
                                        </#list>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Org Roles Tab -->
                <div class="tab-pane fade" id="orgRoles" role="tabpanel">
                    <div class="zc-table-outer published-table mt-0">
                       <p class="p-4 text-center text-muted italic">Org roles management coming soon...</p>
                    </div>
                </div>

                <!-- Permissions Tab -->
                <div class="tab-pane fade" id="permissions" role="tabpanel">
                    <div class="zc-table-outer published-table mt-0">
                         <p class="p-4 text-center text-muted italic">System permissions management coming soon...</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
</main>

<!-- Modals moved to root level for proper stacking context -->
<div class="modal fade" id="userModal" tabindex="-1" role="dialog" style="z-index: 1060;">
    <div class="modal-dialog modal-lg" role="document">
        <div class="modal-content">
            <div class="modal-header">
                <h5 class="modal-title" id="userModalLabel">Add/Edit User</h5>
                <button type="button" class="close" data-dismiss="modal"><span>&times;</span></button>
            </div>
            <div class="modal-body">
                <form id="userForm">
                    <input type="hidden" name="id" id="userId">
                    <div class="row">
                        <div class="col-md-6">
                            <div class="form-group zc-form-group">
                                <label>Full Name</label>
                                <input type="text" class="form-control" name="fullName" id="userFullName" required>
                            </div>
                        </div>
                        <div class="col-md-6">
                            <div class="form-group zc-form-group">
                                <label>Email</label>
                                <input type="email" class="form-control" name="email" id="userEmail" required>
                            </div>
                        </div>
                        <div class="col-md-6">
                            <div class="form-group zc-form-group">
                                <label>Mobile</label>
                                <input type="text" class="form-control" name="mobile" id="userMobile">
                            </div>
                        </div>
                        <div class="col-md-6">
                            <div class="form-group zc-form-group">
                                <label>Password</label>
                                <input type="password" class="form-control" name="password" id="userPassword">
                                <small class="text-muted">Leave blank to keep current password if editing</small>
                            </div>
                        </div>
                        <div class="col-md-6">
                            <div class="form-group zc-form-group">
                                <label>Status</label>
                                <select class="form-control" name="status" id="userStatus">
                                    <option value="Active">Active</option>
                                    <option value="Inactive">Inactive</option>
                                </select>
                            </div>
                        </div>
                        <div class="col-md-6">
                            <div class="form-group zc-form-group">
                                <label>Registration Type</label>
                                <input type="text" class="form-control" name="registrationType" id="userRegistrationType">
                            </div>
                        </div>
                        <div class="col-md-12">
                            <div class="form-group zc-form-group">
                                <label>Address</label>
                                <textarea class="form-control" name="address" id="userAddress" rows="2"></textarea>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
            <div class="modal-footer">
                <button type="button" class="zc-btn badge-light" data-dismiss="modal">Cancel</button>
                <button type="button" class="zc-btn zc-btn-primary" onclick="saveUser()">Save User</button>
            </div>
        </div>
    </div>
</div>

<!-- View User Modal -->
<div class="modal fade" id="viewUserModal" tabindex="-1" role="dialog" style="z-index: 1060;">
    <div class="modal-dialog" role="document">
        <div class="modal-content">
            <div class="modal-header">
                <h5 class="modal-title">User Details</h5>
                <button type="button" class="close" data-dismiss="modal"><span>&times;</span></button>
            </div>
            <div class="modal-body">
                <div class="user-details-box p-3">
                    <div class="row mb-3">
                        <div class="col-4 text-muted small">Full Name</div>
                        <div class="col-8 font-weight-bold" id="viewUserFullName">-</div>
                    </div>
                    <div class="row mb-3">
                        <div class="col-4 text-muted small">Email</div>
                        <div class="col-8" id="viewUserEmail">-</div>
                    </div>
                    <div class="row mb-3">
                        <div class="col-4 text-muted small">Mobile</div>
                        <div class="col-8" id="viewUserMobile">-</div>
                    </div>
                    <div class="row mb-3">
                        <div class="col-4 text-muted small">Status</div>
                        <div class="col-8"><span class="badge" id="viewUserStatus">-</span></div>
                    </div>
                    <div class="row mb-3">
                        <div class="col-4 text-muted small">Reg Type</div>
                        <div class="col-8" id="viewUserRegistrationType">-</div>
                    </div>
                    <div class="row mb-3">
                        <div class="col-4 text-muted small">Default Org</div>
                        <div class="col-8 font-code" id="viewUserDefaultOrgId">-</div>
                    </div>
                    <div class="row mb-3">
                        <div class="col-4 text-muted small">Address</div>
                        <div class="col-8" id="viewUserAddress">-</div>
                    </div>
                    <div class="row pt-3 border-top mt-3">
                        <div class="col-6 text-center">
                            <i class="fa fa-mobile fa-2x mb-1 block" id="viewUserMobileVerified"></i>
                            <div class="small">Mobile Verified</div>
                        </div>
                        <div class="col-6 text-center">
                            <i class="fa fa-envelope-open fa-2x mb-1 block" id="viewUserEmailVerified"></i>
                            <div class="small">Email Verified</div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="modal-footer">
                <button type="button" id="editFromViewBtn" class="zc-btn zc-btn-primary">Edit User</button>
                <button type="button" class="zc-btn badge-light" data-dismiss="modal">Close</button>
            </div>
        </div>
    </div>
</div>

<script src="/js/admin/manage.js"></script>
</@mainFrame>
