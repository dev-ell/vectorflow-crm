$(document).ready(function () {
    console.log("System Management JS Initialized");

    // Fix for broken tab navigation - Manual switching for reliability
    $('.admin-tabs .nav-link').on('click', function (e) {
        e.preventDefault();
        var target = $(this).attr('href');
        
        // Update URL hash without jumping
        if(history.pushState) {
            history.pushState(null, null, target);
        } else {
            location.hash = target;
        }

        // Switch tab links
        $('.admin-tabs .nav-link').removeClass('active');
        $(this).addClass('active');
        
        // Switch tab contents
        $('.tab-pane').removeClass('active show');
        $(target).addClass('active show');
        
        // Update button text
        var tabName = "User";
        if (target === "#orgs") tabName = "Organization";
        else if (target === "#roles") tabName = "Role";
        else if (target === "#orgRoles") tabName = "Org Role";
        else if (target === "#permissions") tabName = "Permission";
        updateAddBtn(tabName);
    });

    // Handle hash on load
    var hash = window.location.hash;
    if (hash) {
        $(`.admin-tabs .nav-link[href="${hash}"]`).click();
    }
});

// Update the global action button text
function updateAddBtn(type) {
    $('#addBtnText').text('Add ' + type);
}

// Global action handler
window.handleGlobalAdd = function() {
    console.log("Global Add Triggered");
    var activeTab = $('#adminTabs .nav-link.active').attr('href');
    console.log("Active Tab:", activeTab);
    
    if (activeTab === '#users') window.openUserModal();
    else if (activeTab === '#orgs') openOrgModal();
    else if (activeTab === '#roles') openRoleModal();
    else if (activeTab === '#orgRoles') openOrgRoleModal();
    else if (activeTab === '#permissions') openPermissionModal();
}

// User CRUD
window.openUserModal = function() {
    console.log("Global: Opening User Modal");
    $('#userForm')[0].reset();
    $('#userId').val('');
    $('#userModalLabel').text('Add User');
    $('#userModal').modal('show');
}

window.viewUser = function(id) {
    console.log("Global: View User Triggered for ID:", id);
    $.get(`/api/v1/admin/users/${id}`, function(user) {
        $('#viewUserFullName').text(user.fullName || '-');
        $('#viewUserEmail').text(user.email || '-');
        $('#viewUserMobile').text(user.mobile || '-');
        $('#viewUserStatus').text(user.status || 'Active').removeClass('badge-success badge-danger').addClass(user.status === 'Active' ? 'badge-success' : 'badge-danger');
        $('#viewUserRegistrationType').text(user.registrationType || '-');
        $('#viewUserDefaultOrgId').text(user.defaultOrgId || '-');
        $('#viewUserAddress').text(user.address || '-');
        
        $('#viewUserMobileVerified').css('opacity', user.mobileVerified ? '1' : '0.3');
        $('#viewUserEmailVerified').css('opacity', user.emailVerified ? '1' : '0.3');
        
        $('#editFromViewBtn').off('click').on('click', function() {
            $('#viewUserModal').modal('hide');
            window.editUser(id);
        });
        
        $('#viewUserModal').modal('show');
    });
}

window.editUser = function(id) {
    console.log("Global: Edit User Triggered for ID:", id);
    $.get(`/api/v1/admin/users/${id}`, function(user) {
        $('#userId').val(user.id);
        $('#userFullName').val(user.fullName);
        $('#userEmail').val(user.email);
        $('#userMobile').val(user.mobile);
        $('#userPassword').val(''); 
        $('#userStatus').val(user.status || 'Active');
        $('#userRegistrationType').val(user.registrationType || '');
        $('#userAddress').val(user.address || '');
        $('#userMobileVerified').prop('checked', !!user.mobileVerified);
        $('#userEmailVerified').prop('checked', !!user.emailVerified);
        $('#userDefaultOrgId').val(user.defaultOrgId || '');

        $('#userModalLabel').text('Edit User');
        $('#userModal').modal('show');
    });
}

window.saveUser = function() {
    var data = {
        id: $('#userId').val(),
        fullName: $('#userFullName').val(),
        email: $('#userEmail').val(),
        mobile: $('#userMobile').val(),
        password: $('#userPassword').val(),
        status: $('#userStatus').val(),
        registrationType: $('#userRegistrationType').val(),
        address: $('#userAddress').val(),
        mobileVerified: $('#userMobileVerified').is(':checked'),
        emailVerified: $('#userEmailVerified').is(':checked'),
        defaultOrgId: $('#userDefaultOrgId').val()
    };
    var type = data.id ? 'PUT' : 'POST';
    var url = data.id ? `/api/v1/admin/users/${data.id}` : '/api/v1/admin/users';

    $.ajax({
        url: url,
        type: type,
        contentType: 'application/json',
        data: JSON.stringify(data),
        success: function() {
            $('#userModal').modal('hide');
            location.reload();
        },
        error: function(err) {
            alert("Error saving user: " + err.responseText);
        }
    });
}

window.deleteUser = function(id) {
    if (confirm("Are you sure you want to delete this user?")) {
        $.ajax({
            url: `/api/v1/admin/users/${id}`,
            type: 'DELETE',
            success: function() {
                location.reload();
            },
            error: function(err) {
                alert("Error deleting user: " + err.responseText);
            }
        });
    }
}

// Org CRUD
window.openOrgModal = function() {
    $('#orgForm')[0].reset();
    $('#orgId').val('');
    $('#orgModal .modal-title').text('Add Organization');
    $('#orgModal').modal('show');
}

window.editOrg = function(id) {
    $.get(`/api/v1/admin/orgs/${id}`, function(org) {
        $('#orgId').val(org.id);
        $('#orgName').val(org.name);
        $('#orgEmail').val(org.email);
        $('#orgIndustry').val(org.industryName);
        $('#orgModal .modal-title').text('Edit Organization');
        $('#orgModal').modal('show');
    });
}

window.saveOrg = function() {
    var data = {
        id: $('#orgId').val(),
        name: $('#orgName').val(),
        email: $('#orgEmail').val(),
        industryName: $('#orgIndustry').val()
    };
    var type = data.id ? 'PUT' : 'POST';
    var url = data.id ? `/api/v1/admin/orgs/${data.id}` : '/api/v1/admin/orgs';

    $.ajax({
        url: url,
        type: type,
        contentType: 'application/json',
        data: JSON.stringify(data),
        success: function() {
            $('#orgModal').modal('hide');
            location.reload();
        },
        error: function(err) {
            alert("Error saving organization: " + err.responseText);
        }
    });
}

window.deleteOrg = function(id) {
    if (confirm("Are you sure you want to delete this organization?")) {
        $.ajax({
            url: `/api/v1/admin/orgs/${id}`,
            type: 'DELETE',
            success: function() {
                location.reload();
            },
            error: function(err) {
                alert("Error deleting organization: " + err.responseText);
            }
        });
    }
}

// Permission CRUD
window.openPermissionModal = function() {
    $('#permissionForm')[0].reset();
    $('#permId').val('');
    $('#permissionModal .modal-title').text('Add Permission');
    $('#permissionModal').modal('show');
}

window.editPermission = function(id) {
    $.get(`/api/v1/admin/permissions/${id}`, function(perm) {
        $('#permId').val(perm.id);
        $('#permName').val(perm.name);
        $('#permSlug').val(perm.slug);
        $('#permType').val(perm.type);
        $('#permissionModal .modal-title').text('Edit Permission');
        $('#permissionModal').modal('show');
    });
}

window.savePermission = function() {
    var data = {
        id: $('#permId').val(),
        name: $('#permName').val(),
        slug: $('#permSlug').val(),
        type: $('#permType').val()
    };
    var type = data.id ? 'PUT' : 'POST';
    var url = data.id ? `/api/v1/admin/permissions/${data.id}` : '/api/v1/admin/permissions';

    $.ajax({
        url: url,
        type: type,
        contentType: 'application/json',
        data: JSON.stringify(data),
        success: function() {
            $('#permissionModal').modal('hide');
            location.reload();
        },
        error: function(err) {
            alert("Error saving permission: " + err.responseText);
        }
    });
}

window.deletePermission = function(id) {
    if (confirm("Are you sure you want to delete this permission?")) {
        $.ajax({
            url: `/api/v1/admin/permissions/${id}`,
            type: 'DELETE',
            success: function() {
                location.reload();
            },
            error: function(err) {
                alert("Error deleting permission: " + err.responseText);
            }
        });
    }
}

// Stubs for roles as they need separate modals/forms
window.openRoleModal = function() {
    $('#roleForm')[0].reset();
    $('#roleIdInput').val('');
    $('#roleModal .modal-title').text('Add System Role');
    $('#roleModal').modal('show');
}

window.editRole = function(id) {
    $.get(`/api/v1/admin/roles/${id}`, function(role) {
        $('#roleIdInput').val(role.id);
        $('#roleName').val(role.name);
        $('#roleDesc').val(role.description);
        $('#roleModal .modal-title').text('Edit System Role');
        $('#roleModal').modal('show');
    });
}

window.saveRole = function() {
    var data = {
        id: $('#roleIdInput').val(),
        name: $('#roleName').val(),
        description: $('#roleDesc').val()
    };
    var type = data.id ? 'PUT' : 'POST';
    var url = data.id ? `/api/v1/admin/roles/${data.id}` : '/api/v1/admin/roles';

    $.ajax({
        url: url,
        type: type,
        contentType: 'application/json',
        data: JSON.stringify(data),
        success: function() {
            $('#roleModal').modal('hide');
            location.reload();
        },
        error: function(err) {
            alert("Error saving role: " + err.responseText);
        }
    });
}

window.deleteRole = function(id) {
    if (confirm("Are you sure you want to delete this system role?")) {
        $.ajax({
            url: `/api/v1/admin/roles/${id}`,
            type: 'DELETE',
            success: function() {
                location.reload();
            },
            error: function(err) {
                alert("Error deleting role: " + err.responseText);
            }
        });
    }
}

window.openOrgRoleModal = function() {
    $('#orgRoleForm')[0].reset();
    $('#orgRoleIdInput').val('');
    $('#orgRoleModal .modal-title').text('Add Organization Role');
    $('#orgRoleModal').modal('show');
}

window.editOrgRole = function(id) {
    $.get(`/api/v1/admin/org-roles/${id}`, function(role) {
        $('#orgRoleIdInput').val(role.id);
        $('#orgRoleName').val(role.name);
        $('#orgRoleOrgId').val(role.orgId);
        $('#orgRoleModal .modal-title').text('Edit Organization Role');
        $('#orgRoleModal').modal('show');
    });
}

window.saveOrgRole = function() {
    var data = {
        id: $('#orgRoleIdInput').val(),
        name: $('#orgRoleName').val(),
        orgId: $('#orgRoleOrgId').val()
    };
    var type = data.id ? 'PUT' : 'POST';
    var url = data.id ? `/api/v1/admin/org-roles/${data.id}` : '/api/v1/admin/org-roles';

    $.ajax({
        url: url,
        type: type,
        contentType: 'application/json',
        data: JSON.stringify(data),
        success: function() {
            $('#orgRoleModal').modal('hide');
            location.reload();
        },
        error: function(err) {
            alert("Error saving org role: " + err.responseText);
        }
    });
}

window.deleteOrgRole = function(id) {
    if (confirm("Are you sure you want to delete this organization role?")) {
        $.ajax({
            url: `/api/v1/admin/org-roles/${id}`,
            type: 'DELETE',
            success: function() {
                location.reload();
            },
            error: function(err) {
                alert("Error deleting org role: " + err.responseText);
            }
        });
    }
}


