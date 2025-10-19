import React, { useState, useEffect } from 'react';

// Importez vos composants de page
import LoginPage from './components/LoginPage/LoginPage';
import AdminDashboard from './components/AdminDashboard/AdminDashboard';
import ConseillerDashboard from './components/ConseillerDashboard/ConseillerDashboard';

function App() {
  // State pour stocker l'utilisateur connecté et son token
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [isLoading, setIsLoading] = useState(true); // Pour gérer l'état de chargement initial

  // Au chargement de l'application, on vérifie si des données sont dans le localStorage
  useEffect(() => {
    try {
      const storedUser = localStorage.getItem('user');
      const storedToken = localStorage.getItem('token');

      if (storedUser && storedToken) {
        setUser(JSON.parse(storedUser));
        setToken(storedToken);
      }
    } catch (error) {
      // Si les données sont corrompues, on nettoie
      localStorage.clear();
    } finally {
      setIsLoading(false); // Fin du chargement initial
    }
  }, []);

  // Fonction appelée par LoginPage lors d'une connexion réussie
  const handleLogin = (loggedInUser, authToken) => {
    setUser(loggedInUser);
    setToken(authToken);
    // On stocke les informations dans le localStorage pour la persistance
    localStorage.setItem('user', JSON.stringify(loggedInUser));
    localStorage.setItem('token', authToken);
  };

  // Fonction pour gérer la déconnexion
  const handleLogout = () => {
    setUser(null);
    setToken(null);
    // On nettoie le localStorage
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  };

  // Affiche un message de chargement pendant la vérification du localStorage
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p>Chargement de l'application...</p>
      </div>
    );
  }

  // Si aucun utilisateur n'est connecté, on affiche la page de connexion
  if (!user || !token) {
    return <LoginPage onLogin={handleLogin} />;
  }

  // Si un utilisateur est connecté, on affiche le tableau de bord correspondant à son rôle
  return (
    <div>
      {user.role === 'admin' ? (
        <AdminDashboard user={user} token={token} onLogout={handleLogout} />
      ) : (
        <ConseillerDashboard user={user} token={token} onLogout={handleLogout} />
      )}
    </div>
  );
}

export default App;