import React, { useState } from 'react';
import { AlertCircle, Phone } from 'lucide-react';
import api from '../../services/api';
import styles from './LoginPage.module.css'; // Importation du module CSS

function LoginPage({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const data = await api.login(email, password);
      if (data.token && data.user) {
        onLogin(data.user, data.token);
      } else {
        setError('Réponse invalide du serveur');
      }
    } catch (err) {
      setError(err.message || 'Erreur de connexion');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.header}>
          <div className={styles.iconWrapper}>
            <Phone color="white" size={32} />
          </div>
          <h1>Centre d'Appel</h1>
          <p>Connectez-vous à votre compte</p>
        </div>

        {error && (
          <div className={styles.error}>
            <AlertCircle size={20} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formGroup}>
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={styles.input}
              placeholder="votre@email.com"
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="password">Mot de passe</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={styles.input}
              placeholder="••••••••"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className={styles.submitButton}
          >
            {loading ? 'Connexion...' : 'Se connecter'}
          </button>
        </form>

        <div className={styles.testAccounts}>
          <p><strong>Comptes de test :</strong></p>
          <div>
            <p><span>Admin:</span> admin@test.com / password</p>
            <p><span>Conseiller:</span> conseiller@test.com / password</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;