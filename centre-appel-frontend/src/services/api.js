// Configuration API - MODIFIEZ L'URL SELON VOTRE CONFIGURATION
const API_URL = 'http://localhost/centre-appel/centre-appel-api';

const api = {
  async login(email, password) {
    const res = await fetch(`${API_URL}/login.php`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Erreur de connexion');
    return data;
  },
  
  async getDemandes(token) {
    const res = await fetch(`${API_URL}/get_demandes.php`, {
      headers: { 
        'Authorization': `Bearer ${token}`,
        'Accept': 'application/json'
      },
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Erreur de récupération');
    return data;
  },
  
  async createDemande(token, data) {
    const res = await fetch(`${API_URL}/create_demande.php`, {
      method: 'POST',
      headers: { 
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify(data),
    });
    const result = await res.json();
    if (!res.ok) throw new Error(result.error || 'Erreur de création');
    return result;
  },
  
// In api.js
async updateDemande(token, id, data) {
  // data should be { statut: 'new_status' }
  const res = await fetch(`${API_URL}/update_demande.php`, { // Remove '?id=' from URL
    method: 'POST', // Use POST instead of PUT
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    },
    body: JSON.stringify({
      _method: 'PUT', // Tell PHP we really want to do a PUT
      id: id,         // Send the ID in the body now
      statut: data.statut
    }),
  });
  const result = await res.json();
  if (!res.ok) throw new Error(result.error || 'Erreur de mise à jour');
  return result;
},
};

export default api;