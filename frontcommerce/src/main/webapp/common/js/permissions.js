/**
 * Permissions System - Définition des modules et permissions
 * @author CommerceHub
 * @version 1.0
 */

/**
 * Configuration des modules disponibles avec leurs permissions requises
 */
const MODULES = {
  // Dashboard (accessible à tous)
  dashboard: {
    id: 'dashboard',
    label: 'Dashboard',
    icon: 'fas fa-chart-line',
    permission: null, // Accessible à tous
    route: 'dashboard',
    order: 1
  },
  
  // Gestion des Utilisateurs (Super Admin)
  users: {
    id: 'users',
    label: 'Utilisateurs',
    icon: 'fas fa-users-cog',
    permission: '*',
    route: 'users',
    order: 2,
    children: [
      { id: 'users-list', label: 'Liste', permission: '*' },
      { id: 'users-roles', label: 'Rôles', permission: '*' },
      { id: 'users-permissions', label: 'Permissions', permission: '*' }
    ]
  },
  
  // Gestion des Boutiques (Super Admin, Gérant)
  boutiques: {
    id: 'boutiques',
    label: 'Boutiques',
    icon: 'fas fa-store',
    permission: ['*', 'boutique:*', 'boutique:read'],
    route: 'boutiques',
    order: 3
  },
  
  // Point de Vente (Caissier, Gérant)
  pos: {
    id: 'pos',
    label: 'Point de Vente',
    icon: 'fas fa-cash-register',
    permission: ['*', 'vente:*', 'vente:read'],
    route: 'pos',
    order: 4,
    children: [
      { id: 'pos-vente', label: 'Nouvelle Vente', permission: ['*', 'vente:*', 'vente:create'] },
      { id: 'pos-ventes', label: 'Historique', permission: ['*', 'vente:*', 'vente:read'] },
      { id: 'pos-caisses', label: 'Caisses', permission: ['*', 'caisse:*', 'caisse:read'] },
      { id: 'pos-retours', label: 'Retours', permission: ['*', 'retour:*', 'retour:read'] }
    ]
  },
  
  // Inventaire (Gestionnaire Stock, Gérant)
  inventory: {
    id: 'inventory',
    label: 'Inventaire',
    icon: 'fas fa-boxes',
    permission: ['*', 'inventory:*', 'stock:*', 'stock:read'],
    route: 'inventory',
    order: 5,
    children: [
      { id: 'inventory-products', label: 'Produits', permission: ['*', 'inventory:*', 'produit:*', 'produit:read'] },
      { id: 'inventory-stock', label: 'Stock', permission: ['*', 'inventory:*', 'stock:*', 'stock:read'] },
      { id: 'inventory-catalogue', label: 'Catalogue', permission: ['*', 'inventory:*', 'catalogue:*', 'catalogue:read'] },
      { id: 'inventory-promotions', label: 'Promotions', permission: ['*', 'inventory:*', 'promotion:*', 'promotion:read'] }
    ]
  },
  
  // Ressources Humaines (RH)
  hr: {
    id: 'hr',
    label: 'Ressources Humaines',
    icon: 'fas fa-user-tie',
    permission: ['*', 'hr:*', 'employee:*', 'employee:read'],
    route: 'hr',
    order: 6,
    children: [
      { id: 'hr-employees', label: 'Employés', permission: ['*', 'hr:*', 'employee:*', 'employee:read'] },
      { id: 'hr-contrats', label: 'Contrats', permission: ['*', 'hr:*', 'contrat:*', 'contrat:read'] },
      { id: 'hr-salaires', label: 'Salaires', permission: ['*', 'hr:*', 'salaire:*', 'salaire:read'] },
      { id: 'hr-conges', label: 'Congés', permission: ['*', 'hr:*', 'conge:*', 'conge:read'] },
      { id: 'hr-penalites', label: 'Pénalités', permission: ['*', 'hr:*', 'penalite:*', 'penalite:read'] },
      { id: 'hr-postes', label: 'Postes', permission: ['*', 'hr:*', 'poste:*', 'poste:read'] }
    ]
  },
  
  // Finance (Comptable)
  finance: {
    id: 'finance',
    label: 'Finance',
    icon: 'fas fa-chart-pie',
    permission: ['*', 'finance:*', 'transaction:*', 'transaction:read'],
    route: 'finance',
    order: 7,
    children: [
      { id: 'finance-transactions', label: 'Transactions', permission: ['*', 'finance:*', 'transaction:*', 'transaction:read'] },
      { id: 'finance-rapports', label: 'Rapports', permission: ['*', 'finance:*', 'rapport:*', 'rapport:read'] },
      { id: 'finance-categories', label: 'Catégories', permission: ['*', 'finance:*', 'categorie:*', 'categorie:read'] }
    ]
  },
  
  // Clients
  clients: {
    id: 'clients',
    label: 'Clients',
    icon: 'fas fa-users',
    permission: ['*', 'client:*', 'client:read'],
    route: 'clients',
    order: 8
  },
  
  // Livraisons (Collaborateur)
  livraisons: {
    id: 'livraisons',
    label: 'Livraisons',
    icon: 'fas fa-truck',
    permission: ['*', 'livraison:*', 'livraison:read'],
    route: 'livraisons',
    order: 9
  },
  
  // Profil (accessible à tous)
  profile: {
    id: 'profile',
    label: 'Mon Profil',
    icon: 'fas fa-user-circle',
    permission: null, // Accessible à tous
    route: 'profile',
    order: 100
  }
};

/**
 * Vérifie si l'utilisateur a accès à un module
 */
function hasModuleAccess(modulePermission) {
  if (!modulePermission) return true; // Module accessible à tous
  
  const userPermissions = getUserPermissions();
  
  // Si l'utilisateur a la permission '*', il a accès à tout
  if (userPermissions.includes('*')) return true;
  
  // Si modulePermission est un tableau, vérifier si l'utilisateur a au moins une des permissions
  if (Array.isArray(modulePermission)) {
    return modulePermission.some(perm => userPermissions.includes(perm));
  }
  
  // Sinon, vérifier la permission unique
  return userPermissions.includes(modulePermission);
}

/**
 * Obtient les modules accessibles par l'utilisateur
 */
function getAccessibleModules() {
  return Object.values(MODULES)
    .filter(module => hasModuleAccess(module.permission))
    .sort((a, b) => a.order - b.order);
}

/**
 * Obtient les sous-modules accessibles d'un module
 */
function getAccessibleChildren(module) {
  if (!module.children) return [];
  
  return module.children.filter(child => hasModuleAccess(child.permission));
}

/**
 * Vérifie si l'utilisateur peut effectuer une action
 */
function canPerformAction(action) {
  const userPermissions = getUserPermissions();
  
  // Super admin peut tout faire
  if (userPermissions.includes('*')) return true;
  
  // Vérifier si l'utilisateur a la permission spécifique
  if (Array.isArray(action)) {
    return action.some(perm => userPermissions.includes(perm));
  }
  
  return userPermissions.includes(action);
}

/**
 * Obtient le label d'un rôle
 */
function getRoleLabel(role) {
  const labels = {
    'SUPER_ADMIN': 'Super Administrateur',
    'GERANT': 'Gérant de Boutique',
    'CAISSIER': 'Caissier/Caissière',
    'CLIENT': 'Client',
    'RH': 'Ressources Humaines',
    'COMPTABLE': 'Comptable',
    'GESTIONNAIRE_STOCK': 'Gestionnaire de Stock',
    'COLLABORATEUR': 'Collaborateur'
  };
  
  return labels[role] || role;
}

/**
 * Obtient la couleur d'un rôle
 */
function getRoleColor(role) {
  const colors = {
    'SUPER_ADMIN': 'red',
    'GERANT': 'purple',
    'CAISSIER': 'blue',
    'CLIENT': 'green',
    'RH': 'yellow',
    'COMPTABLE': 'orange',
    'GESTIONNAIRE_STOCK': 'teal',
    'COLLABORATEUR': 'indigo'
  };
  
  return colors[role] || 'gray';
}

// Export pour utilisation dans d'autres modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    MODULES,
    hasModuleAccess,
    getAccessibleModules,
    getAccessibleChildren,
    canPerformAction,
    getRoleLabel,
    getRoleColor
  };
}
