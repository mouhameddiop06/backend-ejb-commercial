/**
 * Dashboard Dynamique - Script principal
 * @author CommerceHub
 * @version 1.0
 */

let currentModule = 'dashboard';

// Initialisation au chargement
document.addEventListener('DOMContentLoaded', () => {
  requireAuth();
  initDashboard();
});

/**
 * Initialise le dashboard
 */
function initDashboard() {
  loadUserInfo();
  buildDynamicNavigation();
  loadModule('dashboard');
}

/**
 * Charge les informations de l'utilisateur
 */
function loadUserInfo() {
  const user = getCurrentUser();
  if (!user) {
    window.location.href = '/frontcommerce/login.html';
    return;
  }
  
  // Afficher le nom
  document.getElementById('userName').textContent = `${user.prenom} ${user.nom}`;
  document.getElementById('userEmail').textContent = user.email || user.identifiant;
  document.getElementById('userInitials').textContent = `${user.prenom[0]}${user.nom[0]}`;
  
  // Afficher le rôle
  document.getElementById('userRoleLabel').textContent = getRoleLabel(user.role);
}

/**
 * Construit la navigation dynamique selon les permissions
 */
function buildDynamicNavigation() {
  const nav = document.getElementById('dynamicNav');
  const accessibleModules = getAccessibleModules();
  
  if (accessibleModules.length === 0) {
    nav.innerHTML = '<p class="text-sm text-gray-500 text-center py-4">Aucun module accessible</p>';
    return;
  }
  
  nav.innerHTML = accessibleModules.map(module => {
    const hasChildren = module.children && module.children.length > 0;
    const accessibleChildren = hasChildren ? getAccessibleChildren(module) : [];
    
    if (hasChildren && accessibleChildren.length > 0) {
      // Module avec sous-menus
      return `
        <div class="mb-2">
          <button 
            onclick="toggleSubmenu('${module.id}')" 
            class="sidebar-link flex items-center justify-between w-full px-4 py-3 rounded-lg text-gray-700 transition"
          >
            <div class="flex items-center gap-3">
              <i class="${module.icon} w-5"></i>
              <span>${module.label}</span>
            </div>
            <i class="fas fa-chevron-down text-xs transition-transform" id="chevron-${module.id}"></i>
          </button>
          <div id="submenu-${module.id}" class="hidden ml-8 mt-1 space-y-1">
            ${accessibleChildren.map(child => `
              <a 
                href="#" 
                onclick="loadModule('${child.id}'); return false;" 
                class="sidebar-link flex items-center gap-2 px-4 py-2 rounded-lg text-sm text-gray-600 hover:bg-gray-100 transition"
                data-module="${child.id}"
              >
                <i class="fas fa-circle text-xs"></i>
                <span>${child.label}</span>
              </a>
            `).join('')}
          </div>
        </div>
      `;
    } else {
      // Module simple
      return `
        <a 
          href="#" 
          onclick="loadModule('${module.id}'); return false;" 
          class="sidebar-link flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 transition"
          data-module="${module.id}"
        >
          <i class="${module.icon} w-5"></i>
          <span>${module.label}</span>
        </a>
      `;
    }
  }).join('');
  
  // Activer le module actuel
  updateActiveModule(currentModule);
}

/**
 * Toggle un sous-menu
 */
function toggleSubmenu(moduleId) {
  const submenu = document.getElementById(`submenu-${moduleId}`);
  const chevron = document.getElementById(`chevron-${moduleId}`);
  
  if (submenu.classList.contains('hidden')) {
    submenu.classList.remove('hidden');
    chevron.style.transform = 'rotate(180deg)';
  } else {
    submenu.classList.add('hidden');
    chevron.style.transform = 'rotate(0deg)';
  }
}

/**
 * Met à jour le module actif dans la navigation
 */
function updateActiveModule(moduleId) {
  // Retirer l'active de tous les liens
  document.querySelectorAll('.sidebar-link').forEach(link => {
    link.classList.remove('active');
  });
  
  // Ajouter l'active au module actuel
  const activeLink = document.querySelector(`[data-module="${moduleId}"]`);
  if (activeLink) {
    activeLink.classList.add('active');
  }
}

/**
 * Charge un module
 */
async function loadModule(moduleId) {
  currentModule = moduleId;
  updateActiveModule(moduleId);
  
  const mainContent = document.getElementById('mainContent');
  
  // Afficher un loader
  mainContent.innerHTML = `
    <div class="flex items-center justify-center h-full">
      <div class="text-center">
        <div class="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <p class="text-gray-600">Chargement du module...</p>
      </div>
    </div>
  `;
  
  // Simuler un délai de chargement
  await new Promise(resolve => setTimeout(resolve, 500));
  
  // Charger le contenu du module
  try {
    const content = await getModuleContent(moduleId);
    mainContent.innerHTML = content;
    
    // Mettre à jour le titre
    updatePageTitle(moduleId);
    
    // Initialiser le module si nécessaire
    initializeModule(moduleId);
    
  } catch (error) {
    console.error('Erreur chargement module:', error);
    mainContent.innerHTML = `
      <div class="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
        <i class="fas fa-exclamation-triangle text-4xl text-red-600 mb-4"></i>
        <h3 class="text-lg font-semibold text-red-800 mb-2">Erreur de chargement</h3>
        <p class="text-red-600">${error.message}</p>
      </div>
    `;
  }
}

/**
 * Met à jour le titre de la page
 */
function updatePageTitle(moduleId) {
  const module = MODULES[moduleId] || Object.values(MODULES).find(m => 
    m.children && m.children.some(c => c.id === moduleId)
  );
  
  if (module) {
    if (module.id === moduleId) {
      document.getElementById('pageTitle').textContent = module.label;
      document.getElementById('pageSubtitle').textContent = `Gestion ${module.label.toLowerCase()}`;
    } else {
      const child = module.children.find(c => c.id === moduleId);
      if (child) {
        document.getElementById('pageTitle').textContent = child.label;
        document.getElementById('pageSubtitle').textContent = `${module.label} > ${child.label}`;
      }
    }
  }
}

/**
 * Obtient le contenu HTML d'un module
 */
async function getModuleContent(moduleId) {
  // Ici, on peut charger le contenu depuis des fichiers séparés
  // ou le générer dynamiquement
  
  switch (moduleId) {
    case 'dashboard':
      return getDashboardContent();
    
    case 'hr-employees':
      return getHREmployeesContent();
    
    case 'inventory-products':
      return getInventoryProductsContent();
    
    case 'pos-vente':
      return getPOSVenteContent();
    
    default:
      return getDefaultModuleContent(moduleId);
  }
}

/**
 * Contenu du dashboard principal
 */
function getDashboardContent() {
  const user = getCurrentUser();
  
  return `
    <div class="space-y-6">
      <!-- Welcome Card -->
      <div class="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8 text-white">
        <h2 class="text-3xl font-bold mb-2">Bienvenue, ${user.prenom}!</h2>
        <p class="text-blue-100">Vous êtes connecté en tant que ${getRoleLabel(user.role)}</p>
      </div>
      
      <!-- Stats Cards -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        ${getAccessibleModules().slice(0, 4).map((module, index) => {
          const colors = ['blue', 'green', 'yellow', 'purple'];
          const color = colors[index % colors.length];
          return `
            <div class="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition cursor-pointer" onclick="loadModule('${module.id}')">
              <div class="flex items-center justify-between mb-4">
                <div class="w-12 h-12 bg-${color}-100 rounded-lg flex items-center justify-center">
                  <i class="${module.icon} text-2xl text-${color}-600"></i>
                </div>
                <i class="fas fa-arrow-right text-gray-400"></i>
              </div>
              <h3 class="text-lg font-semibold text-gray-800">${module.label}</h3>
              <p class="text-sm text-gray-500 mt-1">Accéder au module</p>
            </div>
          `;
        }).join('')}
      </div>
      
      <!-- Quick Actions -->
      <div class="bg-white rounded-xl shadow-sm p-6">
        <h3 class="text-lg font-semibold text-gray-800 mb-4">Actions Rapides</h3>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
          ${getQuickActions().map(action => `
            <button onclick="loadModule('${action.module}')" class="p-4 border border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition text-center">
              <i class="${action.icon} text-2xl text-blue-600 mb-2"></i>
              <p class="text-sm font-medium text-gray-800">${action.label}</p>
            </button>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

/**
 * Obtient les actions rapides selon les permissions
 */
function getQuickActions() {
  const actions = [];
  
  if (canPerformAction(['*', 'vente:*', 'vente:create'])) {
    actions.push({ label: 'Nouvelle Vente', icon: 'fas fa-plus-circle', module: 'pos-vente' });
  }
  
  if (canPerformAction(['*', 'employee:*', 'employee:create'])) {
    actions.push({ label: 'Nouvel Employé', icon: 'fas fa-user-plus', module: 'hr-employees' });
  }
  
  if (canPerformAction(['*', 'produit:*', 'produit:create'])) {
    actions.push({ label: 'Nouveau Produit', icon: 'fas fa-box', module: 'inventory-products' });
  }
  
  if (canPerformAction(['*', 'client:*', 'client:create'])) {
    actions.push({ label: 'Nouveau Client', icon: 'fas fa-user-tag', module: 'clients' });
  }
  
  return actions.slice(0, 4); // Max 4 actions
}

/**
 * Contenu par défaut pour un module
 */
function getDefaultModuleContent(moduleId) {
  return `
    <div class="bg-white rounded-xl shadow-sm p-8 text-center">
      <i class="fas fa-tools text-6xl text-gray-300 mb-4"></i>
      <h3 class="text-2xl font-bold text-gray-800 mb-2">Module en construction</h3>
      <p class="text-gray-600 mb-6">Le module <strong>${moduleId}</strong> est en cours de développement.</p>
      <button onclick="loadModule('dashboard')" class="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
        <i class="fas fa-home mr-2"></i>Retour au Dashboard
      </button>
    </div>
  `;
}

/**
 * Contenu RH - Employés
 */
function getHREmployeesContent() {
  return `
    <div class="space-y-6">
      <div class="flex items-center justify-between">
        <h3 class="text-xl font-semibold text-gray-800">Gestion des Employés</h3>
        <button onclick="alert('Fonctionnalité en cours de développement')" class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
          <i class="fas fa-plus mr-2"></i>Nouvel Employé
        </button>
      </div>
      
      <div class="bg-white rounded-xl shadow-sm p-6">
        <p class="text-gray-600">Module RH Employés - Interface complète à venir</p>
        <p class="text-sm text-gray-500 mt-2">Ce module utilisera l'API: <code class="bg-gray-100 px-2 py-1 rounded">/hr/employers</code></p>
      </div>
    </div>
  `;
}

/**
 * Contenu Inventaire - Produits
 */
function getInventoryProductsContent() {
  return `
    <div class="space-y-6">
      <div class="flex items-center justify-between">
        <h3 class="text-xl font-semibold text-gray-800">Gestion des Produits</h3>
        <button onclick="alert('Fonctionnalité en cours de développement')" class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
          <i class="fas fa-plus mr-2"></i>Nouveau Produit
        </button>
      </div>
      
      <div class="bg-white rounded-xl shadow-sm p-6">
        <p class="text-gray-600">Module Inventaire Produits - Interface complète à venir</p>
        <p class="text-sm text-gray-500 mt-2">Ce module utilisera l'API: <code class="bg-gray-100 px-2 py-1 rounded">/inventory/produits</code></p>
      </div>
    </div>
  `;
}

/**
 * Contenu POS - Nouvelle Vente
 */
function getPOSVenteContent() {
  return `
    <div class="space-y-6">
      <h3 class="text-xl font-semibold text-gray-800">Nouvelle Vente</h3>
      
      <div class="bg-white rounded-xl shadow-sm p-6">
        <p class="text-gray-600">Interface Point de Vente - À venir</p>
        <p class="text-sm text-gray-500 mt-2">Ce module utilisera l'API: <code class="bg-gray-100 px-2 py-1 rounded">/pos/ventes</code></p>
      </div>
    </div>
  `;
}

/**
 * Initialise un module spécifique (si nécessaire)
 */
function initializeModule(moduleId) {
  // Ici, on peut initialiser des fonctionnalités spécifiques au module
  console.log(`Module ${moduleId} initialisé`);
}
