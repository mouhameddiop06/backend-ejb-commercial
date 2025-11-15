/**
 * Authentication Module - Gestion de l'authentification
 * @author CommerceHub
 * @version 1.0
 */

/**
 * Vérifie si l'utilisateur est authentifié
 */
function isAuthenticated() {
  const token = localStorage.getItem('authToken');
  if (!token) return false;
  
  // Vérifier si le token est expiré (JWT)
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    return payload.exp > Date.now() / 1000;
  } catch (e) {
    // Pour le moment, on accepte tout token (en attendant JWT)
    return true;
  }
}

/**
 * Obtient l'utilisateur connecté
 */
function getCurrentUser() {
  const userStr = localStorage.getItem('user');
  return userStr ? JSON.parse(userStr) : null;
}

/**
 * Obtient le token d'authentification
 */
function getAuthToken() {
  return localStorage.getItem('authToken');
}

/**
 * Obtient les permissions de l'utilisateur
 */
function getUserPermissions() {
  const permissionsStr = localStorage.getItem('permissions');
  return permissionsStr ? JSON.parse(permissionsStr) : [];
}

/**
 * Vérifie si l'utilisateur a une permission
 */
function hasPermission(permission) {
  const permissions = getUserPermissions();
  return permissions.includes(permission) || permissions.includes('*');
}

/**
 * Se déconnecter
 */
function logout() {
  localStorage.clear();
  window.location.href = '/login.html';
}

/**
 * Rediriger vers la page appropriée selon le rôle
 */
function redirectToDashboard() {
  const user = getCurrentUser();
  if (!user) {
    window.location.href = '/frontcommerce/login.html';
    return;
  }
  
  // Utiliser l'URL stockée lors du login
  const redirectUrl = localStorage.getItem('redirectUrl');
  if (redirectUrl) {
    window.location.href = redirectUrl;
    return;
  }
  
  // Fallback sur les routes par défaut
  const roleRoutes = {
    'SUPER_ADMIN': '/frontcommerce/admin/index.html',
    'GERANT': '/frontcommerce/gerant/index.html',
    'CAISSIER': '/frontcommerce/pos/index.html',
    'CLIENT': '/frontcommerce/client/index.html',
    'RH': '/frontcommerce/rh/index.html',
    'COMPTABLE': '/frontcommerce/finance/index.html',
    'GESTIONNAIRE_STOCK': '/frontcommerce/stock/index.html',
    'COLLABORATEUR': '/frontcommerce/collaborateur/index.html'
  };
  
  window.location.href = roleRoutes[user.role] || '/frontcommerce/unauthorized.html';
}

/**
 * Protéger une page (à appeler au chargement)
 */
function requireAuth() {
  if (!isAuthenticated()) {
    window.location.href = '/login.html';
  }
}

/**
 * Protéger une page avec une permission spécifique
 */
function requirePermission(permission) {
  if (!isAuthenticated()) {
    window.location.href = '/login.html';
    return;
  }
  
  if (!hasPermission(permission)) {
    window.location.href = '/unauthorized.html';
  }
}

/**
 * Comptes simulés pour chaque acteur
 */
const MOCK_USERS = {
  // Super Admin
  'superadmin': {
    password: 'admin123',
    user: {
      id: 1,
      nom: 'DIOP',
      prenom: 'Amadou',
      role: 'SUPER_ADMIN',
      identifiant: 'superadmin',
      email: 'admin@commercehub.sn'
    },
    permissions: ['*'], // Toutes les permissions
    redirectUrl: '/frontcommerce/welcome.html'
  },
  
  // Gérant de Boutique
  'gerant': {
    password: 'gerant123',
    user: {
      id: 2,
      nom: 'FALL',
      prenom: 'Fatou',
      role: 'GERANT',
      identifiant: 'gerant',
      email: 'gerant@commercehub.sn',
      boutique: 'Boutique Dakar Centre'
    },
    permissions: ['boutique:*', 'employee:read', 'stock:read', 'vente:read', 'caisse:*'],
    redirectUrl: '/frontcommerce/welcome.html'
  },
  
  // Caissier/Caissière
  'caissier': {
    password: 'caisse123',
    user: {
      id: 3,
      nom: 'NDIAYE',
      prenom: 'Aissatou',
      role: 'CAISSIER',
      identifiant: 'caissier',
      email: 'caissier@commercehub.sn',
      boutique: 'Boutique Dakar Centre',
      caisse: 'Caisse 01'
    },
    permissions: ['vente:*', 'paiement:*', 'facture:*', 'retour:*', 'stock:read'],
    redirectUrl: '/frontcommerce/welcome.html'
  },
  
  // Client
  'client': {
    password: 'client123',
    user: {
      id: 4,
      nom: 'SARR',
      prenom: 'Moussa',
      role: 'CLIENT',
      identifiant: 'client',
      email: 'client@example.com',
      telephone: '+221 77 123 45 67'
    },
    permissions: ['client:profile', 'client:orders', 'client:invoices'],
    redirectUrl: '/frontcommerce/welcome.html'
  },
  
  // Employé RH
  'rh': {
    password: 'rh123',
    user: {
      id: 5,
      nom: 'SECK',
      prenom: 'Mariama',
      role: 'RH',
      identifiant: 'rh',
      email: 'rh@commercehub.sn',
      departement: 'Ressources Humaines'
    },
    permissions: ['hr:*', 'employee:*', 'contrat:*', 'salaire:*', 'conge:*', 'penalite:*'],
    redirectUrl: '/frontcommerce/welcome.html'
  },
  
  // Comptable/Financier
  'comptable': {
    password: 'compta123',
    user: {
      id: 6,
      nom: 'BA',
      prenom: 'Ibrahima',
      role: 'COMPTABLE',
      identifiant: 'comptable',
      email: 'comptable@commercehub.sn',
      departement: 'Finance'
    },
    permissions: ['finance:*', 'transaction:*', 'rapport:*', 'validation:*'],
    redirectUrl: '/frontcommerce/welcome.html'
  },
  
  // Gestionnaire de Stock
  'stock': {
    password: 'stock123',
    user: {
      id: 7,
      nom: 'GUEYE',
      prenom: 'Ousmane',
      role: 'GESTIONNAIRE_STOCK',
      identifiant: 'stock',
      email: 'stock@commercehub.sn',
      departement: 'Inventaire'
    },
    permissions: ['inventory:*', 'stock:*', 'produit:*', 'catalogue:*', 'promotion:*'],
    redirectUrl: '/frontcommerce/welcome.html'
  },
  
  // Collaborateur (Livreur)
  'collaborateur': {
    password: 'collab123',
    user: {
      id: 8,
      nom: 'DIALLO',
      prenom: 'Mamadou',
      role: 'COLLABORATEUR',
      identifiant: 'collaborateur',
      email: 'collab@commercehub.sn',
      societe: 'Transport Express',
      fonction: 'Livreur'
    },
    permissions: ['livraison:read', 'livraison:update'],
    redirectUrl: '/frontcommerce/welcome.html'
  }
};

/**
 * Mock login avec comptes prédéfinis
 */
async function mockLogin(identifiant, motdepasse) {
  // Simuler un délai réseau
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Vérifier si l'utilisateur existe
      const mockAccount = MOCK_USERS[identifiant.toLowerCase()];
      
      if (!mockAccount) {
        reject(new Error('Identifiant incorrect'));
        return;
      }
      
      // Vérifier le mot de passe
      if (mockAccount.password !== motdepasse) {
        reject(new Error('Mot de passe incorrect'));
        return;
      }
      
      // Générer un token
      const mockToken = 'mock-jwt-token-' + Date.now();
      
      // Stocker dans localStorage
      localStorage.setItem('authToken', mockToken);
      localStorage.setItem('user', JSON.stringify(mockAccount.user));
      localStorage.setItem('permissions', JSON.stringify(mockAccount.permissions));
      localStorage.setItem('redirectUrl', mockAccount.redirectUrl);
      localStorage.setItem('loginTime', Date.now().toString());
      
      resolve({
        token: mockToken,
        user: mockAccount.user,
        permissions: mockAccount.permissions,
        redirectUrl: mockAccount.redirectUrl
      });
    }, 800); // Délai de 800ms pour simuler le réseau
  });
}

/**
 * Obtient tous les comptes disponibles (pour debug/demo)
 */
function getAvailableAccounts() {
  return Object.keys(MOCK_USERS).map(identifiant => ({
    identifiant: identifiant,
    password: MOCK_USERS[identifiant].password,
    role: MOCK_USERS[identifiant].user.role,
    nom: MOCK_USERS[identifiant].user.prenom + ' ' + MOCK_USERS[identifiant].user.nom
  }));
}

// Export pour utilisation dans d'autres modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    isAuthenticated,
    getCurrentUser,
    getAuthToken,
    getUserPermissions,
    hasPermission,
    logout,
    redirectToDashboard,
    requireAuth,
    requirePermission,
    mockLogin
  };
}
