# Application Web - Gestion de Centre d'Appel (Procall)

## 📖 Description

Bienvenue sur le projet Procall, une application web conçue pour simuler et gérer les opérations d'un centre d'appel. Cette application permet de :

- **Suivre les demandes** des clients.
- **Assigner automatiquement** ces demandes aux conseillers disponibles.
- Offrir une interface distincte pour les **Administrateurs** (vue globale, création, statistiques) et les **Conseillers** (gestion de leurs propres tâches).

Ce projet a été développé pour démontrer la création d'une application complète ("full-stack") simple, en utilisant PHP pour la logique serveur et React pour une interface utilisateur interactive.

## ✨ Fonctionnalités Principales

- **Système de Rôles :**
  - 👤 **Admin :** Peut voir toutes les demandes, en créer de nouvelles (qui sont assignées automatiquement), et visualiser des graphiques sur l'activité du centre.
  - 🎧 **Conseiller :** Ne voit que les demandes qui lui sont assignées et peut en modifier le statut (Ouvert, En cours, Fermé).
- **Gestion des Demandes :**
  - Formulaire de création simple pour l'admin.
  - Assignation intelligente basée sur le conseiller ayant le moins de demandes "en cours".
  - Mise à jour du statut en temps réel par les conseillers.
- **Tableaux de Bord :**
  - 📈 **Admin :** Graphiques montrant la répartition des statuts, la charge par conseiller, et l'évolution quotidienne des demandes.
  - 📋 **Conseiller :** Interface claire listant ses tâches, avec des statistiques personnelles.
- **Authentification :** Système de connexion simple basé sur email/mot de passe et un token de session.

## 🛠️ Technologies Utilisées

- **Serveur (Backend) :**
  - Langage : PHP (scripts procéduraux)
  - Base de Données : MySQL / MariaDB
  - Interaction BDD : PDO (PHP Data Objects)
  - Serveur Web Local : Apache (via XAMPP)
- **Client (Frontend) :**
  - Bibliothèque : React (avec Vite pour le développement)
  - Communication API : `fetch` (via un module `api.js` simplifié)
  - Style : CSS Modules (pas de Tailwind CSS)
  - Graphiques : `chart.js` et `react-chartjs-2`
  - Icônes : `lucide-react`
- **Outils :**
  - Gestion BDD : phpMyAdmin
  - Gestionnaire de paquets JS : npm

## 🚀 Comment Lancer le Projet Localement (Pour Tester)

Ce guide est destiné à toute personne souhaitant tester l'application sur son propre ordinateur, même sans connaissances techniques approfondies.

**Logiciels Nécessaires (Prérequis) :**

1.  **XAMPP :** Un environnement de serveur local gratuit qui inclut Apache (serveur web) et MySQL (base de données).
    - Téléchargez et installez XAMPP depuis : [https://www.apachefriends.org/fr/index.html](https://www.apachefriends.org/fr/index.html)
    - Après installation, lancez le **Panneau de Contrôle XAMPP** et cliquez sur **"Start"** pour **Apache** et **MySQL**. Ils doivent devenir verts.
    -
2.  **Node.js et npm :** Nécessaires pour faire fonctionner la partie React (Frontend).
    - Téléchargez et installez Node.js (la version LTS est recommandée) depuis : [https://nodejs.org/](https://nodejs.org/) (npm est inclus).

**Instructions d'Installation Détaillées :**

1.  **Télécharger le Projet :**

    - Allez sur la page GitHub du projet : [https://github.com/SaadHADDADIDEV/call-center-web-application-.git](https://github.com/SaadHADDADIDEV/call-center-web-application-.git)
    - Cliquez sur le bouton vert **"< > Code"**, puis choisissez **"Download ZIP"**.
    - Extrayez le fichier ZIP téléchargé. Vous obtiendrez un dossier (par ex: `call-center-web-application--main`). Renommez-le simplement en `centre-appel`.

2.  **Installer le Backend (PHP & Base de Données) :**

    - Ouvrez l'explorateur de fichiers et naviguez jusqu'au dossier d'installation de XAMPP (généralement `C:/xampp/`).
    - Ouvrez le dossier **`htdocs`**.
    - **Copiez** le dossier `centre-appel-api` (qui se trouve dans le dossier `centre-appel` que vous avez extrait) et **collez-le** directement dans `htdocs`. Le chemin sera : `C:/xampp/htdocs/centre-appel-api`.
    - Ouvrez votre navigateur web et allez sur `http://localhost/phpmyadmin`.
    - Cliquez sur **"Bases de données"** en haut.
    - Dans le champ "Créer une base de données", tapez `centre_appel` et cliquez sur **"Créer"**.
    - Cliquez sur la base `centre_appel` qui vient d'apparaître dans la liste à gauche.
    - Cliquez sur l'onglet **"Importer"** en haut.
    - Cliquez sur **"Choisir un fichier"**. Naviguez jusqu'au dossier du projet (`centre-appel/centre-appel-api/`) et sélectionnez le fichier **`centre-appel-schema.sql`**.
    - Faites défiler vers le bas et cliquez sur **"Exécuter"**. Les tables (`users`, `demandes`, `sessions`) seront créées.
    - **Optionnel (Données de test) :** Pour ajouter des utilisateurs et des demandes d'exemple, cliquez à nouveau sur l'onglet **"SQL"** de la base `centre_appel`. Copiez et collez le contenu du script SQL de peuplement fourni [ci-dessous ou dans un fichier séparé - *Note: J'inclus un exemple ci-dessous*] et cliquez sur **"Exécuter"**.

      ```sql
      -- Script de peuplement simple (à copier dans l'onglet SQL)
      SET FOREIGN_KEY_CHECKS = 0; TRUNCATE TABLE demandes; TRUNCATE TABLE sessions; TRUNCATE TABLE users; SET FOREIGN_KEY_CHECKS = 1;
      INSERT INTO `users` (`id`, `name`, `email`, `password`, `role`) VALUES (1, 'Admin Principal', 'admin@test.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin'),(2, 'Conseiller Test', 'conseiller@test.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'conseiller');
      INSERT INTO `demandes` (`sujet`, `description`, `client`, `statut`, `conseiller_id`, `created_at`) VALUES ('Test Facture', 'Problème facturation Octobre.', 'Société Test', 'en_cours', 2, DATE_SUB(NOW(), INTERVAL 3 DAY)),('Info Produit', 'Détails sur le produit Y.', 'Client Lambda', 'ouvert', 2, DATE_SUB(NOW(), INTERVAL 1 DAY));
      ```

    - **Ouvrez `config.php`** avec un éditeur de texte (Bloc-notes, Notepad++, VS Code...).
    - Modifiez les lignes suivantes si nécessaire (normalement, pour XAMPP par défaut, c'est bon) :
      ```php
      define('DB_HOST', 'localhost');
      define('DB_NAME', 'centre_appel');
      define('DB_USER', 'root'); // Utilisateur MySQL par défaut de XAMPP
      define('DB_PASS', '');     // Mot de passe vide par défaut pour XAMPP
      ```
    - Enregistrez le fichier `config.php`.

3.  **Installer et Lancer le Frontend (React) :**

    - Ouvrez une **Invite de commandes** ou un **Terminal** sur votre ordinateur (Recherchez "cmd" ou "powershell" dans le menu Démarrer).
    - Naviguez jusqu'au dossier `centre-appel-frontend` qui se trouve dans le dossier `centre-appel` que vous avez extrait. Utilisez la commande `cd` (change directory). Exemple :
      ```bash
      cd C:\Users\[VotreNom]\Downloads\centre-appel\centre-appel-frontend
      ```
      _(Adaptez le chemin exact)_
    - Une fois dans le dossier `centre-appel-frontend`, tapez la commande suivante et appuyez sur Entrée :
      ```bash
      npm install
      ```
      _(Cela peut prendre quelques minutes, il télécharge les composants nécessaires à React)._
    - Quand l'installation est terminée, tapez la commande suivante pour démarrer l'application :
      ```bash
      npm run dev
      ```
    - Le terminal affichera quelque chose comme : `➜ Local: http://localhost:5173/`

4.  **Accéder à l'Application :**

    - Ouvrez votre navigateur web (Chrome, Firefox, Edge...).
    - Allez à l'adresse indiquée dans le terminal : **`http://localhost:5173`**.
    - La page de connexion de l'application devrait s'afficher ! 🎉

5.  **Se Connecter (si vous avez ajouté les données de test) :**
    - **Admin :**
      - Email : `admin@test.com`
      - Mot de passe : `password`
    - **Conseiller :**
      - Email : `amina.alami@test.com`
      - Mot de passe : `password`
      - Email : `mahdi.bennani@test.com`
      - Mot de passe : `password`
        ...

Vous pouvez maintenant naviguer et tester les différentes fonctionnalités de l'application !

## Auteur

- **Saad HADDADI**
- GitHub : [@SaadHADDADIDEV](https://github.com/SaadHADDADIDEV)

---

N'hésitez pas si vous avez d'autres questions !
