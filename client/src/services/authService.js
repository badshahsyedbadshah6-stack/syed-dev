// Even though no authentication required, keeping basic structure
class AuthService {
  getCurrentUser() {
    // Since no auth, return default user
    return {
      id: 'admin',
      name: 'Administrator',
      role: 'admin',
      isAuthenticated: true
    };
  }

  isAdmin() {
    return true; // Always admin since no auth
  }

  getUserRole() {
    return 'admin';
  }

  hasPermission(permission) {
    // Always has permission since no auth restrictions
    return true;
  }

  // Project management permissions
  canCreateProject() {
    return true;
  }

  canEditProject(projectId) {
    return true;
  }

  canDeleteProject(projectId) {
    return true;
  }

  canGenerateWebsite() {
    return true;
  }

  canAccessSettings() {
    return true;
  }
}

export default new AuthService();
