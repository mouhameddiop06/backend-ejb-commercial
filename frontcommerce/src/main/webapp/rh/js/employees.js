/**
 * Gestion des Employés - Script principal
 * @author CommerceHub
 * @version 1.0
 */

let employees = [];
let filteredEmployees = [];
let currentPage = 1;
const itemsPerPage = 10;
let editingEmployeeId = null;

// Charger au démarrage
document.addEventListener('DOMContentLoaded', async () => {
  requireAuth();
  loadUserInfo();
  
  await Promise.all([
    loadEmployees(),
    loadPostes(),
    loadBoutiques(),
    loadProfiles()
  ]);
  
  setupEventListeners();
});

/**
 * Charge les informations utilisateur
 */
function loadUserInfo() {
  const user = getCurrentUser();
  if (user) {
    document.getElementById('userName').textContent = `${user.prenom} ${user.nom}`;
    document.getElementById('userInitials').textContent = `${user.prenom[0]}${user.nom[0]}`;
  }
}

/**
 * Configure les event listeners
 */
function setupEventListeners() {
  // Recherche
  const searchInput = document.getElementById('searchInput');
  searchInput.addEventListener('input', debounce(() => {
    filterEmployees();
  }, 300));
  
  // Filtres
  document.getElementById('posteFilter').addEventListener('change', filterEmployees);
  document.getElementById('boutiqueFilter').addEventListener('change', filterEmployees);
  
  // Formulaire
  document.getElementById('employeeForm').addEventListener('submit', handleSubmit);
}

/**
 * Charge la liste des employés
 */
async function loadEmployees() {
  try {
    const tbody = document.getElementById('employeesTableBody');
    tbody.innerHTML = '<tr><td colspan="7" class="text-center py-8"><div class="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600 mx-auto"></div></td></tr>';
    
    employees = await api.get('/hr/employers');
    filteredEmployees = [...employees];
    
    renderEmployees();
    
  } catch (error) {
    console.error('Erreur chargement employés:', error);
    showNotification('Erreur lors du chargement des employés', 'error');
    const tbody = document.getElementById('employeesTableBody');
    tbody.innerHTML = '<tr><td colspan="7" class="text-center py-8 text-red-600">Erreur lors du chargement</td></tr>';
  }
}

/**
 * Charge les postes pour les filtres et le formulaire
 */
async function loadPostes() {
  try {
    const postes = await api.get('/hr/postes');
    
    // Remplir le filtre
    const posteFilter = document.getElementById('posteFilter');
    posteFilter.innerHTML = '<option value="">Tous les postes</option>' +
      postes.map(p => `<option value="${p.idposte}">${p.titre}</option>`).join('');
    
    // Remplir le formulaire
    const posteSelect = document.getElementById('poste');
    posteSelect.innerHTML = '<option value="">Sélectionner un poste</option>' +
      postes.map(p => `<option value="${p.idposte}">${p.titre}</option>`).join('');
    
  } catch (error) {
    console.error('Erreur chargement postes:', error);
  }
}

/**
 * Charge les boutiques
 */
async function loadBoutiques() {
  try {
    const boutiques = await api.get('/pos/boutiques');
    
    // Remplir le filtre
    const boutiqueFilter = document.getElementById('boutiqueFilter');
    boutiqueFilter.innerHTML = '<option value="">Toutes les boutiques</option>' +
      boutiques.map(b => `<option value="${b.idboutique}">${b.nomboutique}</option>`).join('');
    
    // Remplir le formulaire
    const boutiqueSelect = document.getElementById('boutique');
    boutiqueSelect.innerHTML = '<option value="">Sélectionner une boutique</option>' +
      boutiques.map(b => `<option value="${b.idboutique}">${b.nomboutique}</option>`).join('');
    
  } catch (error) {
    console.error('Erreur chargement boutiques:', error);
  }
}

/**
 * Charge les profiles
 */
async function loadProfiles() {
  try {
    const profiles = await api.get('/system/profiles');
    
    const profileSelect = document.getElementById('profile');
    profileSelect.innerHTML = '<option value="">Sélectionner un profile</option>' +
      profiles.map(p => `<option value="${p.idprofile}">${p.libelle}</option>`).join('');
    
  } catch (error) {
    console.error('Erreur chargement profiles:', error);
  }
}

/**
 * Filtre les employés
 */
function filterEmployees() {
  const searchTerm = document.getElementById('searchInput').value.toLowerCase();
  const posteId = document.getElementById('posteFilter').value;
  const boutiqueId = document.getElementById('boutiqueFilter').value;
  
  filteredEmployees = employees.filter(emp => {
    const matchSearch = !searchTerm || 
      (emp.personne?.nom?.toLowerCase().includes(searchTerm)) ||
      (emp.personne?.prenom?.toLowerCase().includes(searchTerm)) ||
      (emp.matricule?.toLowerCase().includes(searchTerm)) ||
      (emp.personne?.email?.toLowerCase().includes(searchTerm));
    
    const matchPoste = !posteId || emp.poste?.idposte == posteId;
    const matchBoutique = !boutiqueId || emp.boutique?.idboutique == boutiqueId;
    
    return matchSearch && matchPoste && matchBoutique;
  });
  
  currentPage = 1;
  renderEmployees();
}

/**
 * Réinitialise les filtres
 */
function resetFilters() {
  document.getElementById('searchInput').value = '';
  document.getElementById('posteFilter').value = '';
  document.getElementById('boutiqueFilter').value = '';
  filterEmployees();
}

/**
 * Affiche les employés
 */
function renderEmployees() {
  const tbody = document.getElementById('employeesTableBody');
  
  if (filteredEmployees.length === 0) {
    tbody.innerHTML = '<tr><td colspan="7" class="text-center py-12 text-gray-500">Aucun employé trouvé</td></tr>';
    updatePaginationInfo(0, 0, 0);
    return;
  }
  
  // Pagination
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, filteredEmployees.length);
  const pageEmployees = filteredEmployees.slice(startIndex, endIndex);
  
  tbody.innerHTML = pageEmployees.map(employee => {
    const statusColors = {
      'ACTIF': 'bg-green-100 text-green-800',
      'INACTIF': 'bg-red-100 text-red-800',
      'SUSPENDU': 'bg-yellow-100 text-yellow-800'
    };
    
    const status = 'ACTIF'; // Par défaut
    const statusClass = statusColors[status] || 'bg-gray-100 text-gray-800';
    
    return `
      <tr class="border-b border-gray-100 hover:bg-gray-50 transition">
        <td class="py-4 px-6">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-semibold">
              ${employee.personne?.prenom?.[0] || 'E'}${employee.personne?.nom?.[0] || 'E'}
            </div>
            <div>
              <p class="font-medium text-gray-800">${employee.personne?.prenom || ''} ${employee.personne?.nom || ''}</p>
              <p class="text-xs text-gray-500">${employee.personne?.email || '-'}</p>
            </div>
          </div>
        </td>
        <td class="py-4 px-6">
          <span class="text-sm text-gray-700 font-mono">${employee.matricule || '-'}</span>
        </td>
        <td class="py-4 px-6">
          <span class="text-sm text-gray-700">${employee.poste?.titre || '-'}</span>
        </td>
        <td class="py-4 px-6">
          <span class="text-sm text-gray-700">${employee.boutique?.nomboutique || '-'}</span>
        </td>
        <td class="py-4 px-6">
          <div class="text-sm text-gray-700">
            <div>${employee.personne?.telephone || '-'}</div>
          </div>
        </td>
        <td class="py-4 px-6">
          <span class="px-3 py-1 rounded-full text-xs font-medium ${statusClass}">
            ${status}
          </span>
        </td>
        <td class="py-4 px-6">
          <div class="flex items-center justify-center gap-2">
            <button onclick="viewEmployee(${employee.idemployer})" class="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition" title="Voir">
              <i class="fas fa-eye"></i>
            </button>
            <button onclick="editEmployee(${employee.idemployer})" class="p-2 text-green-600 hover:bg-green-50 rounded-lg transition" title="Modifier">
              <i class="fas fa-edit"></i>
            </button>
            <button onclick="deleteEmployee(${employee.idemployer})" class="p-2 text-red-600 hover:bg-red-50 rounded-lg transition" title="Supprimer">
              <i class="fas fa-trash"></i>
            </button>
          </div>
        </td>
      </tr>
    `;
  }).join('');
  
  updatePaginationInfo(startIndex + 1, endIndex, filteredEmployees.length);
  renderPagination();
}

/**
 * Met à jour les informations de pagination
 */
function updatePaginationInfo(from, to, total) {
  document.getElementById('showingFrom').textContent = from;
  document.getElementById('showingTo').textContent = to;
  document.getElementById('totalEmployees').textContent = total;
}

/**
 * Affiche la pagination
 */
function renderPagination() {
  const totalPages = Math.ceil(filteredEmployees.length / itemsPerPage);
  const pagination = document.getElementById('pagination');
  
  if (totalPages <= 1) {
    pagination.innerHTML = '';
    return;
  }
  
  let html = '';
  
  // Bouton Précédent
  html += `
    <button onclick="changePage(${currentPage - 1})" ${currentPage === 1 ? 'disabled' : ''} 
      class="px-3 py-1 border border-gray-300 rounded-lg hover:bg-gray-100 transition disabled:opacity-50 disabled:cursor-not-allowed">
      <i class="fas fa-chevron-left"></i>
    </button>
  `;
  
  // Numéros de page
  for (let i = 1; i <= totalPages; i++) {
    if (i === 1 || i === totalPages || (i >= currentPage - 1 && i <= currentPage + 1)) {
      html += `
        <button onclick="changePage(${i})" 
          class="px-3 py-1 border ${i === currentPage ? 'bg-blue-600 text-white border-blue-600' : 'border-gray-300 hover:bg-gray-100'} rounded-lg transition">
          ${i}
        </button>
      `;
    } else if (i === currentPage - 2 || i === currentPage + 2) {
      html += '<span class="px-2">...</span>';
    }
  }
  
  // Bouton Suivant
  html += `
    <button onclick="changePage(${currentPage + 1})" ${currentPage === totalPages ? 'disabled' : ''} 
      class="px-3 py-1 border border-gray-300 rounded-lg hover:bg-gray-100 transition disabled:opacity-50 disabled:cursor-not-allowed">
      <i class="fas fa-chevron-right"></i>
    </button>
  `;
  
  pagination.innerHTML = html;
}

/**
 * Change de page
 */
function changePage(page) {
  const totalPages = Math.ceil(filteredEmployees.length / itemsPerPage);
  if (page < 1 || page > totalPages) return;
  
  currentPage = page;
  renderEmployees();
}

/**
 * Ouvre le modal d'ajout
 */
function openAddModal() {
  editingEmployeeId = null;
  document.getElementById('modalTitle').textContent = 'Nouvel Employé';
  document.getElementById('employeeForm').reset();
  document.getElementById('employeeModal').classList.remove('hidden');
  document.getElementById('employeeModal').classList.add('flex');
}

/**
 * Ferme le modal
 */
function closeModal() {
  document.getElementById('employeeModal').classList.add('hidden');
  document.getElementById('employeeModal').classList.remove('flex');
  editingEmployeeId = null;
}

/**
 * Voir un employé
 */
function viewEmployee(id) {
  const employee = employees.find(e => e.idemployer === id);
  if (!employee) return;
  
  // TODO: Implémenter une vue détaillée
  showNotification('Fonctionnalité en cours de développement', 'info');
}

/**
 * Modifier un employé
 */
async function editEmployee(id) {
  const employee = employees.find(e => e.idemployer === id);
  if (!employee) return;
  
  editingEmployeeId = id;
  document.getElementById('modalTitle').textContent = 'Modifier l\'Employé';
  
  // Remplir le formulaire
  document.getElementById('nom').value = employee.personne?.nom || '';
  document.getElementById('prenom').value = employee.personne?.prenom || '';
  document.getElementById('email').value = employee.personne?.email || '';
  document.getElementById('telephone').value = employee.personne?.telephone || '';
  document.getElementById('dateNaissance').value = employee.personne?.datenaissance || '';
  document.getElementById('adresse').value = employee.personne?.adresse || '';
  document.getElementById('matricule').value = employee.matricule || '';
  document.getElementById('poste').value = employee.poste?.idposte || '';
  document.getElementById('boutique').value = employee.boutique?.idboutique || '';
  document.getElementById('profile').value = employee.personne?.profile?.idprofile || '';
  
  document.getElementById('employeeModal').classList.remove('hidden');
  document.getElementById('employeeModal').classList.add('flex');
}

/**
 * Supprimer un employé
 */
function deleteEmployee(id) {
  const employee = employees.find(e => e.idemployer === id);
  if (!employee) return;
  
  confirmAction(
    `Êtes-vous sûr de vouloir supprimer l'employé ${employee.personne?.prenom} ${employee.personne?.nom} ?`,
    async () => {
      try {
        // TODO: Implémenter la suppression via API
        showNotification('Fonctionnalité de suppression en cours de développement', 'info');
        
      } catch (error) {
        console.error('Erreur suppression:', error);
        showNotification('Erreur lors de la suppression', 'error');
      }
    }
  );
}

/**
 * Gère la soumission du formulaire
 */
async function handleSubmit(e) {
  e.preventDefault();
  
  try {
    // Créer l'objet Personne
    const personneData = {
      nom: document.getElementById('nom').value,
      prenom: document.getElementById('prenom').value,
      email: document.getElementById('email').value,
      telephone: document.getElementById('telephone').value,
      datenaissance: document.getElementById('dateNaissance').value || null,
      adresse: document.getElementById('adresse').value,
      dateinscription: getTodayDate(),
      profile: {
        idprofile: parseInt(document.getElementById('profile').value)
      }
    };
    
    // Créer ou mettre à jour la personne
    let personne;
    if (editingEmployeeId) {
      const employee = employees.find(e => e.idemployer === editingEmployeeId);
      personneData.idpersonne = employee.personne.idpersonne;
      personne = await api.put(`/system/personnes/${personneData.idpersonne}`, personneData);
    } else {
      personne = await api.post('/system/personnes', personneData);
    }
    
    // Créer l'objet Employer
    const employerData = {
      matricule: document.getElementById('matricule').value,
      personne: {
        idpersonne: personne.idpersonne
      },
      poste: {
        idposte: parseInt(document.getElementById('poste').value)
      }
    };
    
    const boutiqueId = document.getElementById('boutique').value;
    if (boutiqueId) {
      employerData.boutique = {
        idboutique: parseInt(boutiqueId)
      };
    }
    
    // Créer ou mettre à jour l'employé
    if (editingEmployeeId) {
      employerData.idemployer = editingEmployeeId;
      employerData.idpersonne = personne.idpersonne;
      await api.put('/hr/employers', employerData);
      showNotification('Employé modifié avec succès', 'success');
    } else {
      await api.post('/hr/employers', employerData);
      showNotification('Employé créé avec succès', 'success');
    }
    
    closeModal();
    await loadEmployees();
    
  } catch (error) {
    console.error('Erreur sauvegarde:', error);
    showNotification(error.message || 'Erreur lors de la sauvegarde', 'error');
  }
}
