/**
 * API Client - Gestionnaire centralisé des appels API REST
 * @author CommerceHub
 * @version 1.0
 */

const API_BASE_URL = '/backendEJB/api';

class APIClient {
  constructor() {
    this.baseURL = API_BASE_URL;
  }

  /**
   * Méthode générique pour faire des appels API
   */
  async request(endpoint, options = {}) {
    const token = localStorage.getItem('authToken');
    
    const config = {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(token && { 'Authorization': `Bearer ${token}` }),
        ...options.headers
      }
    };

    try {
      const response = await fetch(`${this.baseURL}${endpoint}`, config);
      
      // Gérer les erreurs HTTP
      if (!response.ok) {
        if (response.status === 401) {
          // Token expiré ou invalide
          this.handleUnauthorized();
          throw new Error('Session expirée. Veuillez vous reconnecter.');
        }
        if (response.status === 403) {
          throw new Error('Accès non autorisé.');
        }
        if (response.status === 404) {
          throw new Error('Ressource introuvable.');
        }
        
        // Essayer de parser le message d'erreur
        try {
          const errorData = await response.json();
          throw new Error(errorData.error || `Erreur API: ${response.status}`);
        } catch {
          throw new Error(`Erreur API: ${response.status}`);
        }
      }

      // Retourner la réponse JSON (ou vide pour 204)
      if (response.status === 204) {
        return null;
      }
      
      return await response.json();
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  }

  /**
   * Gérer l'expiration de session
   */
  handleUnauthorized() {
    localStorage.clear();
    window.location.href = '/login.html';
  }

  /**
   * Méthodes HTTP
   */
  get(endpoint) {
    return this.request(endpoint, { method: 'GET' });
  }

  post(endpoint, data) {
    return this.request(endpoint, {
      method: 'POST',
      body: JSON.stringify(data)
    });
  }

  put(endpoint, data) {
    return this.request(endpoint, {
      method: 'PUT',
      body: JSON.stringify(data)
    });
  }

  patch(endpoint, data) {
    return this.request(endpoint, {
      method: 'PATCH',
      body: JSON.stringify(data)
    });
  }

  delete(endpoint) {
    return this.request(endpoint, { method: 'DELETE' });
  }
}

// Instance globale
const api = new APIClient();

// Export pour utilisation dans d'autres modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { api, APIClient };
}
