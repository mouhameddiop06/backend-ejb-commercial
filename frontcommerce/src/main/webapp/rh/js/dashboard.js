/**
 * Dashboard RH - Script principal
 * @author CommerceHub
 * @version 1.0
 */

// Vérifier l'authentification au chargement
document.addEventListener('DOMContentLoaded', async () => {
  requireAuth();
  
  // Charger les informations utilisateur
  loadUserInfo();
  
  // Charger les statistiques
  await loadDashboardStats();
  
  // Charger les données
  await Promise.all([
    loadEmployeesByPoste(),
    loadMonthlyLeaves(),
    loadRecentEmployees()
  ]);
});

/**
 * Charge les informations de l'utilisateur connecté
 */
function loadUserInfo() {
  const user = getCurrentUser();
  if (user) {
    document.getElementById('userName').textContent = `${user.prenom} ${user.nom}`;
    document.getElementById('userInitials').textContent = `${user.prenom[0]}${user.nom[0]}`;
  }
}

/**
 * Charge les statistiques du dashboard
 */
async function loadDashboardStats() {
  try {
    showLoader('totalEmployees');
    
    // Charger les employés
    const employees = await api.get('/hr/employers');
    document.getElementById('totalEmployees').textContent = formatNumber(employees.length);
    
    // Charger les contrats (simulé pour le moment)
    const contracts = await api.get('/hr/contrattravail');
    const activeContracts = contracts.filter(c => c.statutcontrat === 'ACTIF').length;
    document.getElementById('activeContracts').textContent = formatNumber(activeContracts);
    
    // Charger les congés
    const leaves = await api.get('/hr/conges');
    const pendingLeaves = leaves.filter(c => c.statutconge === 'EN_ATTENTE').length;
    document.getElementById('pendingLeaves').textContent = formatNumber(pendingLeaves);
    
    // Calculer la masse salariale (simulé)
    const salaries = await api.get('/hr/salaires');
    const totalSalary = salaries.reduce((sum, s) => sum + (s.montant || 0), 0);
    document.getElementById('totalSalary').textContent = formatCurrency(totalSalary);
    
  } catch (error) {
    console.error('Erreur chargement stats:', error);
    showNotification('Erreur lors du chargement des statistiques', 'error');
  }
}

/**
 * Charge la répartition des employés par poste
 */
async function loadEmployeesByPoste() {
  try {
    const container = document.getElementById('employeesByPoste');
    showLoader('employeesByPoste');
    
    // Charger les postes et employés
    const postes = await api.get('/hr/postes');
    const employees = await api.get('/hr/employers');
    
    if (postes.length === 0) {
      showEmpty('employeesByPoste', 'Aucun poste défini');
      return;
    }
    
    // Compter les employés par poste
    const posteStats = postes.map(poste => {
      const count = employees.filter(e => e.poste?.idposte === poste.idposte).length;
      return { poste, count };
    }).sort((a, b) => b.count - a.count).slice(0, 5);
    
    const total = employees.length;
    
    container.innerHTML = posteStats.map(stat => {
      const percentage = total > 0 ? (stat.count / total * 100).toFixed(1) : 0;
      return `
        <div class="flex items-center justify-between">
          <div class="flex-1">
            <div class="flex items-center justify-between mb-1">
              <span class="text-sm font-medium text-gray-700">${stat.poste.titre}</span>
              <span class="text-sm text-gray-500">${stat.count} (${percentage}%)</span>
            </div>
            <div class="w-full bg-gray-200 rounded-full h-2">
              <div class="bg-blue-600 h-2 rounded-full transition-all duration-300" style="width: ${percentage}%"></div>
            </div>
          </div>
        </div>
      `;
    }).join('');
    
  } catch (error) {
    console.error('Erreur chargement postes:', error);
    showError('employeesByPoste', 'Erreur lors du chargement');
  }
}

/**
 * Charge les congés du mois
 */
async function loadMonthlyLeaves() {
  try {
    const container = document.getElementById('monthlyLeaves');
    showLoader('monthlyLeaves');
    
    const leaves = await api.get('/hr/conges');
    
    // Filtrer les congés du mois en cours
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();
    
    const monthlyLeaves = leaves.filter(leave => {
      const leaveDate = new Date(leave.datedebut);
      return leaveDate.getMonth() === currentMonth && leaveDate.getFullYear() === currentYear;
    });
    
    if (monthlyLeaves.length === 0) {
      showEmpty('monthlyLeaves', 'Aucun congé ce mois');
      return;
    }
    
    // Grouper par statut
    const statuses = {
      'EN_ATTENTE': { label: 'En attente', color: 'yellow', count: 0 },
      'APPROUVE': { label: 'Approuvé', color: 'green', count: 0 },
      'REFUSE': { label: 'Refusé', color: 'red', count: 0 }
    };
    
    monthlyLeaves.forEach(leave => {
      const status = leave.statutconge || 'EN_ATTENTE';
      if (statuses[status]) {
        statuses[status].count++;
      }
    });
    
    container.innerHTML = Object.entries(statuses).map(([key, stat]) => {
      const percentage = monthlyLeaves.length > 0 ? (stat.count / monthlyLeaves.length * 100).toFixed(1) : 0;
      return `
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-2">
            <div class="w-3 h-3 rounded-full bg-${stat.color}-500"></div>
            <span class="text-sm text-gray-700">${stat.label}</span>
          </div>
          <div class="flex items-center gap-2">
            <span class="text-sm font-semibold text-gray-800">${stat.count}</span>
            <span class="text-xs text-gray-500">(${percentage}%)</span>
          </div>
        </div>
      `;
    }).join('');
    
  } catch (error) {
    console.error('Erreur chargement congés:', error);
    showError('monthlyLeaves', 'Erreur lors du chargement');
  }
}

/**
 * Charge les employés récents
 */
async function loadRecentEmployees() {
  try {
    const tbody = document.getElementById('recentEmployees');
    tbody.innerHTML = '<tr><td colspan="5" class="text-center py-4"><div class="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div></td></tr>';
    
    const employees = await api.get('/hr/employers');
    
    if (employees.length === 0) {
      tbody.innerHTML = '<tr><td colspan="5" class="text-center py-8 text-gray-500">Aucun employé</td></tr>';
      return;
    }
    
    // Prendre les 5 derniers employés
    const recentEmployees = employees.slice(-5).reverse();
    
    tbody.innerHTML = recentEmployees.map(employee => {
      const statusColors = {
        'ACTIF': 'bg-green-100 text-green-800',
        'INACTIF': 'bg-red-100 text-red-800',
        'SUSPENDU': 'bg-yellow-100 text-yellow-800'
      };
      
      const status = employee.personne?.etat || 'ACTIF';
      const statusClass = statusColors[status] || 'bg-gray-100 text-gray-800';
      
      return `
        <tr class="border-b border-gray-100 hover:bg-gray-50 transition">
          <td class="py-3 px-4">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-semibold">
                ${employee.personne?.prenom?.[0] || 'E'}${employee.personne?.nom?.[0] || 'E'}
              </div>
              <div>
                <p class="font-medium text-gray-800">${employee.personne?.prenom || ''} ${employee.personne?.nom || ''}</p>
                <p class="text-xs text-gray-500">${employee.matricule || '-'}</p>
              </div>
            </div>
          </td>
          <td class="py-3 px-4">
            <span class="text-sm text-gray-700">${employee.poste?.titre || '-'}</span>
          </td>
          <td class="py-3 px-4">
            <span class="text-sm text-gray-700">${employee.boutique?.nomboutique || '-'}</span>
          </td>
          <td class="py-3 px-4">
            <span class="px-3 py-1 rounded-full text-xs font-medium ${statusClass}">
              ${status}
            </span>
          </td>
          <td class="py-3 px-4">
            <div class="flex items-center gap-2">
              <button onclick="viewEmployee(${employee.idemployer})" class="text-blue-600 hover:text-blue-700 transition" title="Voir">
                <i class="fas fa-eye"></i>
              </button>
              <button onclick="editEmployee(${employee.idemployer})" class="text-green-600 hover:text-green-700 transition" title="Modifier">
                <i class="fas fa-edit"></i>
              </button>
            </div>
          </td>
        </tr>
      `;
    }).join('');
    
  } catch (error) {
    console.error('Erreur chargement employés:', error);
    const tbody = document.getElementById('recentEmployees');
    tbody.innerHTML = '<tr><td colspan="5" class="text-center py-8 text-red-600">Erreur lors du chargement</td></tr>';
  }
}

/**
 * Voir un employé
 */
function viewEmployee(id) {
  window.location.href = `/rh/employees.html?id=${id}&action=view`;
}

/**
 * Modifier un employé
 */
function editEmployee(id) {
  window.location.href = `/rh/employees.html?id=${id}&action=edit`;
}
