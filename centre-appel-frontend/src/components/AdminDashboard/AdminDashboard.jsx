import React, { useState, useEffect, useMemo } from 'react';
import { AlertCircle, Phone, Users, Plus, LogOut, FileText } from 'lucide-react';
// Import Chart.js components and helpers
import { Bar, Line, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  PointElement,
  LineElement,
  ArcElement,
  TimeScale
} from 'chart.js';
import 'chartjs-adapter-date-fns'; // Import the date adapter
import { fr } from 'date-fns/locale'; // Import French locale if needed for dates

// Assurez-vous que le chemin vers api.js est correct
import api from '../../services/api';
import styles from './AdminDashboard.module.css';

// Register Chart.js components
ChartJS.register(
  CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend,
  PointElement, LineElement, ArcElement, TimeScale
);

function AdminDashboard({ user, token, onLogout }) {
  const [demandes, setDemandes] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({ sujet: '', description: '', client: '' });

  // Chart data states
  const [barChartData, setBarChartData] = useState(null);
  const [lineChartData, setLineChartData] = useState(null);
  const [doughnutChartData, setDoughnutChartData] = useState(null);

  useEffect(() => {
    // Wait for the token before loading data
    if (token) {
      loadDemandes();
    }
  }, [token]);

  // Process data for charts whenever demands change
  useEffect(() => {
    if (demandes.length > 0) {
      processChartData(demandes);
    } else {
      // Reset charts if no data
      setBarChartData(null);
      setLineChartData(null);
      setDoughnutChartData(null);
    }
  }, [demandes]);

  const loadDemandes = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await api.getDemandes(token);
      setDemandes(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || 'Erreur lors du chargement des demandes.');
      setDemandes([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await api.createDemande(token, formData);
      setFormData({ sujet: '', description: '', client: '' }); // Reset form
      setShowForm(false); // Hide form
      loadDemandes(); // Reload demands list
    } catch (err) {
      setError(err.message || 'Erreur lors de la création de la demande.');
    }
  };

  const getStatutLabel = (statut) => {
    if (statut === 'en_cours') return 'En cours';
    return statut ? statut.charAt(0).toUpperCase() + statut.slice(1) : ''; // Handle potential undefined status
  };

  // --- Data Processing for Charts ---
  const processChartData = (data) => {
    // 1. Doughnut Chart Data (Status Distribution)
    const statusCounts = data.reduce((acc, curr) => {
      acc[curr.statut] = (acc[curr.statut] || 0) + 1;
      return acc;
    }, {});
    const totalDemandes = data.length; // Total needed for percentage calculation
    setDoughnutChartData({
      labels: ['Ouvert', 'En cours', 'Fermé'],
      datasets: [{
        data: [
          statusCounts.ouvert || 0,
          statusCounts.en_cours || 0,
          statusCounts.ferme || 0
        ],
        backgroundColor: ['#60a5fa', '#facc15', '#4ade80'], // Blue, Yellow, Green
        hoverBackgroundColor: ['#3b82f6', '#eab308', '#22c55e'],
        borderWidth: 1, // Add a small border between segments
      }]
    });

    // 2. Line Chart Data (Demands per Day)
    const demandsPerDay = data.reduce((acc, curr) => {
      const date = curr.created_at?.split(' ')[0]; // Use safe navigation
      if (date) { // Process only if date is valid
        acc[date] = (acc[date] || 0) + 1;
      }
      return acc;
    }, {});
    const sortedDates = Object.keys(demandsPerDay).sort((a, b) => new Date(a) - new Date(b));
    setLineChartData({
      labels: sortedDates,
      datasets: [{
        label: 'Demandes Créées par Jour',
        data: sortedDates.map(date => demandsPerDay[date]),
        borderColor: '#4f46e5', // Indigo
        backgroundColor: 'rgba(79, 70, 229, 0.1)',
        fill: true,
        tension: 0.1
      }]
    });

    // 3. Bar Chart Data (Demands per Counselor/Status)
    const demandsByCounselor = data.reduce((acc, curr) => {
      const conseillerId = curr.conseiller?.id || 'non_assigne'; // Use safe navigation
      const conseillerName = curr.conseiller?.name || 'Non Assigné'; // Use safe navigation
      if (!acc[conseillerId]) {
        acc[conseillerId] = { name: conseillerName, ouvert: 0, en_cours: 0, ferme: 0 };
      }
      // Ensure the status exists and is a valid key before incrementing
      if (curr.statut && typeof acc[conseillerId][curr.statut] === 'number') {
         acc[conseillerId][curr.statut]++;
      }
      return acc;
    }, {});
    const counselorLabels = Object.values(demandsByCounselor).map(c => c.name);
    setBarChartData({
      labels: counselorLabels,
      datasets: [
        {
          label: 'Ouvert',
          data: Object.values(demandsByCounselor).map(c => c.ouvert),
          backgroundColor: '#60a5fa', // Blue
        },
        {
          label: 'En cours',
          data: Object.values(demandsByCounselor).map(c => c.en_cours),
          backgroundColor: '#facc15', // Yellow
        },
        {
          label: 'Fermé',
          data: Object.values(demandsByCounselor).map(c => c.ferme),
          backgroundColor: '#4ade80', // Green
        },
      ]
    });
  };

  // --- Chart Configuration Options ---
  // Memoize options to prevent unnecessary re-renders of charts
  const barChartOptions = useMemo(() => ({
    plugins: {
      title: { display: true, text: 'Demandes par Conseiller et Statut' },
      legend: { position: 'top' }
    },
    responsive: true,
    maintainAspectRatio: false,
    scales: { x: { stacked: true }, y: { stacked: true, beginAtZero: true } },
    barPercentage: 0.7,
    categoryPercentage: 0.8,
  }), []);

  const lineChartOptions = useMemo(() => ({
    plugins: {
      title: { display: true, text: 'Évolution des Demandes Créées' },
      legend: { display: false }
    },
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      x: {
        type: 'time',
        time: { unit: 'day', tooltipFormat: 'dd MMM yyyy', displayFormats: { day: 'dd/MM' } },
        adapters: { date: { locale: fr } },
        title: { display: true, text: 'Date de Création' }
      },
      y: {
        beginAtZero: true,
        title: { display: true, text: 'Nombre de Demandes' },
        ticks: { precision: 0 }
       }
    }
  }), []);

  const doughnutChartOptions = useMemo(() => ({
    plugins: {
      title: { display: true, text: 'Répartition des Statuts' },
      legend: { position: 'bottom' },
      // ✅ AJOUT : Configuration du Tooltip pour afficher les pourcentages
      tooltip: {
        callbacks: {
          label: function(context) {
            const label = context.label || '';
            const value = context.parsed || 0;
            const total = context.chart.data.datasets[0].data.reduce((a, b) => a + b, 0);
            const percentage = total > 0 ? ((value / total) * 100).toFixed(1) + '%' : '0%';
            return `${label}: ${value} (${percentage})`;
          }
        }
      }
    },
    responsive: true,
    maintainAspectRatio: false
  }), []);

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.headerContainer}>
          <div className={styles.headerTitle}>
            <Phone size={32} color="#4f46e5" />
            <div>
              <h1>Tableau de bord Admin</h1>
              <p>Bienvenue, {user?.name}</p> {/* Safe navigation */}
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
            <AlertCircle size={20} /> <span>{error}</span>
          </div>
        )}

        <div className={styles.actionsHeader}>
          <h2>Toutes les demandes ({demandes.length})</h2>
          <button onClick={() => setShowForm(!showForm)} className={styles.newButton}>
            <Plus size={20} style={{ marginRight: '0.5rem' }} />
            {showForm ? 'Annuler' : 'Nouvelle demande'}
          </button>
        </div>

        {showForm && (
          <div className={styles.formCard}>
            <h3 className={styles.formTitle}>Créer une nouvelle demande</h3>
            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.formGroup}>
                <label htmlFor="sujet">Sujet</label>
                <input
                  id="sujet" type="text" value={formData.sujet}
                  onChange={(e) => setFormData({...formData, sujet: e.target.value})}
                  className={styles.input} required
                />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="description">Description</label>
                <textarea
                  id="description" value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  className={styles.input} rows={4} required
                />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="client">Client</label>
                <input
                  id="client" type="text" value={formData.client}
                  onChange={(e) => setFormData({...formData, client: e.target.value})}
                  className={styles.input} required
                />
              </div>
              <div className={styles.formActions}>
                <button type="submit" className={styles.submitButton}>Créer</button>
                <button type="button" onClick={() => setShowForm(false)} className={styles.cancelButton}>Annuler</button>
              </div>
            </form>
          </div>
        )}

        {/* --- CHARTS SECTION --- */}
        {!loading && !error && demandes.length > 0 && (
          <div className={styles.chartsGrid}>
            <div className={styles.chartCard}>
              <h3>Répartition des Statuts</h3>
              {doughnutChartData && (
                <div className={styles.doughnutContainer}>
                   <Doughnut data={doughnutChartData} options={doughnutChartOptions} />
                 </div>
               )}
            </div>
            <div className={styles.chartCardLarge}>
              <h3>Demandes par Conseiller</h3>
              {barChartData && (
                <div className={styles.chartContainer}>
                  <Bar data={barChartData} options={barChartOptions} />
                </div>
              )}
            </div>
            <div className={styles.chartCardLarge}>
              <h3>Évolution Quotidienne</h3>
              {lineChartData && (
                <div className={styles.lineChartContainer}> {/* Utilise le conteneur spécifique plus haut */}
                  <Line data={lineChartData} options={lineChartOptions} />
                </div>
               )}
            </div>
          </div>
        )}
        {/* --- END CHARTS SECTION --- */}


        {loading ? (
          <div className={styles.loading}>
            <div className={styles.spinner}></div>
            <p>Chargement des demandes...</p>
          </div>
        ) : demandes.length === 0 && !showForm ? (
          <div className={styles.emptyState}>
            <FileText size={64} />
            <p>Aucune demande pour le moment</p>
          </div>
        ) : (
          demandes.length > 0 && (
            <div className={styles.tableContainer}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Sujet</th>
                    <th>Client</th>
                    <th>Conseiller</th>
                    <th>Statut</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {demandes.map((demande) => (
                    <tr key={demande.id}>
                      <td>#{demande.id}</td>
                      <td>{demande.sujet}</td>
                      <td>{demande.client}</td>
                      <td>{demande.conseiller ? demande.conseiller.name : <em>Non assigné</em>}</td>
                      <td>
                        <span className={`${styles.badge} ${demande.statut ? styles[demande.statut] : ''}`}>
                          {getStatutLabel(demande.statut)}
                        </span>
                      </td>
                      <td>{demande.created_at ? new Date(demande.created_at).toLocaleDateString('fr-FR') : 'N/A'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )
        )}
      </main>
    </div>
  );
}

export default AdminDashboard;