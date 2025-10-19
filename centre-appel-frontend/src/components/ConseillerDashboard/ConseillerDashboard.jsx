import React, { useState, useEffect } from 'react';
import { AlertCircle, Phone, Users, LogOut, FileText } from 'lucide-react';
import api from '../../services/api';
import styles from './ConseillerDashboard.module.css'; // Assurez-vous d'importer votre module CSS

function ConseillerDashboard({ user, token, onLogout }) {
  const [demandes, setDemandes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // ✅ CORRECTION APPLIQUÉE ICI
  // Le useEffect se déclenchera maintenant uniquement lorsque le 'token' sera disponible.
  useEffect(() => {
    if (token) {
      loadDemandes();
    }
  }, [token]);

  const loadDemandes = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await api.getDemandes(token);
      setDemandes(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message);
      setDemandes([]);
    } finally {
      setLoading(false);
    }
  };

  const handleStatutChange = async (id, newStatut) => {
    setError('');
    try {
      // On envoie bien un objet { statut: newStatut } comme attendu par l'API
      await api.updateDemande(token, id, { statut: newStatut });
      // On recharge la liste pour voir le changement
      loadDemandes();
    } catch (err) {
      setError(err.message);
    }
  };

  const stats = {
    total: demandes.length,
    enCours: demandes.filter(d => d.statut === 'en_cours').length,
    ouvert: demandes.filter(d => d.statut === 'ouvert').length,
    ferme: demandes.filter(d => d.statut === 'ferme').length,
  };

  const getStatutLabel = (statut) => {
    if (statut === 'en_cours') return 'En cours';
    return statut.charAt(0).toUpperCase() + statut.slice(1);
  };

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.headerContainer}>
          <div className={styles.headerTitle}>
            <Phone size={32} color="#4f46e5" />
            <div>
              <h1>Mes Demandes</h1>
              <p>Bienvenue, {user.name}</p>
            </div>
          </div>
          <button onClick={onLogout} className={styles.logoutButton}>
            <LogOut size={20} style={{ marginRight: '0.5rem' }} />
            Déconnexion
          </button>
        </div>
      </header>

      <main className={styles.main}>
        {error && (
          <div className={styles.error}>
            <AlertCircle size={20} />
            <span>{error}</span>
          </div>
        )}

        <div className={styles.statsGrid}>
          {/* Cartes de statistiques... */}
        </div>

        {loading ? (
          <div className={styles.loading}>
            <div className={styles.spinner}></div>
            <p>Chargement des demandes...</p>
          </div>
        ) : demandes.length === 0 ? (
          <div className={styles.emptyState}>
            <FileText size={64} />
            <p>Aucune demande assignée pour le moment</p>
          </div>
        ) : (
          <div className={styles.demandesGrid}>
            {demandes.map((demande) => (
              <div key={demande.id} className={styles.demandeCard}>
                <div className={styles.cardHeader}>
                  <div className={styles.cardInfo}>
                    <h3>{demande.sujet}</h3>
                    <p className={styles.cardDescription}>{demande.description}</p>
                    <div className={styles.cardClientInfo}>
                      <Users size={16} />
                      <span>Client: {demande.client}</span>
                    </div>
                  </div>
                  <span className={`${styles.badge} ${styles[demande.statut]}`}>
                    {getStatutLabel(demande.statut)}
                  </span>
                </div>
                
                <div className={styles.cardActions}>
                  <label>Changer le statut</label>
                  <div className={styles.actionButtons}>
                    <button
                      onClick={() => handleStatutChange(demande.id, 'ouvert')}
                      disabled={demande.statut === 'ouvert'}
                      className={styles.actionButton}
                    >
                      Ouvert
                    </button>
                    <button
                      onClick={() => handleStatutChange(demande.id, 'en_cours')}
                      disabled={demande.statut === 'en_cours'}
                      className={styles.actionButton}
                    >
                      En cours
                    </button>
                    <button
                      onClick={() => handleStatutChange(demande.id, 'ferme')}
                      disabled={demande.statut === 'ferme'}
                      className={styles.actionButton}
                    >
                      Fermé
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default ConseillerDashboard;